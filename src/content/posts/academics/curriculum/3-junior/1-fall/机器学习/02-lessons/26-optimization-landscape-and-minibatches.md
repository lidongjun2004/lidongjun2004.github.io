---
title: "第二十四讲 · 非凸损失地形、Hessian 曲率、鞍点与小批量随机优化"
description: "用二阶泰勒展开与 Hessian 特征值剖析高维损失地形中的局部极小、鞍点与病态峡谷震荡，讲透 Mini-batch 梯度方差、步数换算及大批量线性缩放法则"
date: 2026-08-23
updated: 2026-12-03
tags: ["AI", "数学"]
---

训练线性回归或逻辑回归时，损失函数是一个凸碗（Convex Bowl），梯度变成 $\mathbf{0}$ 的地方就是全局最低谷。一旦进入多层深度神经网络，参数空间维度动辄数百万，损失曲面变成起伏交错的**高维非凸地形（Non-convex Landscape）**。

在高维非凸优化中，有两个违反三维直觉的事实：大家常担心的“坏局部极小值（Local Minimum）”在百万维空间里其实占比极低，真正遍地都是、拖慢收敛的是**鞍点（Saddle Points）**和**病态狭长峡谷（Ill-conditioned Ravines）**；同时，为什么明明算得起更大批次的梯度，保留适度的小批量（Mini-batch）随机梯度噪声有时反而泛化更好？这一讲我们结合黄雷老师《网络训练与优化》课件，用二阶 Hessian 矩阵和随机梯度统计方差把这笔账算清。

---

## 一、二阶泰勒展开与 Hessian 驻点判据

为什么多层神经网络的损失函数必然是非凸的？只看一个两层网络 $f(x) = v_1 \sigma(w_1^\top x) + v_2 \sigma(w_2^\top x)$，只要把第 1 号和第 2 号隐藏神经元的权重整套互换 $(w_1, v_1) \leftrightarrow (w_2, v_2)$，网络输入输出行为完全不变（**置换对称性**）。如果有 $d$ 个隐藏节点，参数空间里至少存在 $d!$ 个等价的最优谷底，连接两个分离谷底的线段中间隆起山脊，自然不是凸函数。

当优化器走到某处一阶梯度等于零向量 **$\nabla \mathcal{L}(\theta^*) = \mathbf{0}$**（称为**驻点 / 临界点 Critical Point**）时，判断脚下是谷底、山峰还是马鞍口需要看**二阶泰勒展开**。

记二阶偏导数构成的实对称矩阵为 **海森矩阵（Hessian Matrix）$H = \nabla^2 \mathcal{L}(\theta^*) \in \mathbb{R}^{P \times P}$**（其中 $H_{ij} = \frac{\partial^2 \mathcal{L}}{\partial \theta_i \partial \theta_j}$）。在驻点 $\theta^*$ 附近给一个微小位移 $\Delta\theta$，一次项 $\nabla \mathcal{L}(\theta^*)^\top \Delta\theta = 0$ 消失，函数变化由二次型主导：

$$
\mathcal{L}(\theta^* + \Delta\theta) \approx \mathcal{L}(\theta^*) + \frac{1}{2} \Delta\theta^\top H \Delta\theta
$$

实对称矩阵 $H$ 可正交对角化为 $H = \sum_{i=1}^P \lambda_i u_i u_i^\top$，沿第 $i$ 个单位特征向量方向移动 $\Delta\theta = \epsilon u_i$ 时，变化量就是 $\frac{1}{2}\lambda_i \epsilon^2$——**特征值 $\lambda_i$ 的正负号和大小，直接刻画了损失曲面沿主轴方向 $u_i$ 是向上弯（正曲率）还是向下塌（负曲率），以及弯曲的陡峭程度**。四类驻点判据如下：

1. **$H$ 正定（全部特征值 $\lambda_i > 0$）**：往任何方向走损失都上升 $\implies$ **严格局部极小点（Local Minimum）**；
2. **$H$ 负定（全部特征值 $\lambda_i < 0$）**：往任何方向走损失都下降 $\implies$ **严格局部极大点（Local Maximum）**；
3. **$H$ 不定（特征值既有正数 $\lambda_+ > 0$，又有负数 $\lambda_- < 0$）**：沿某些方向看是谷底、沿垂直方向看却是山脊顶点 $\implies$ **鞍点（Saddle Point）**；
4. **半正定/半负定含零特征值（$\lambda_i = 0$）**：该方向二阶平坦退化（如 $f(x) = x^3$ 在 $x=0$ 处 $f'(0)=f''(0)=0$），需看更高阶导数。

### 二维鞍点手算与高维空间的概率解释

拿马鞍面函数 $f(x, y) = x^2 - y^2$ 算一遍：

- 求一阶梯度：$\nabla f = [2x,\ -2y]^\top = \mathbf{0} \implies$ 唯一驻点在原点 $(0, 0)$；
- 求二阶 Hessian 矩阵：

  $$
  H = \begin{bmatrix} \frac{\partial^2 f}{\partial x^2} & \frac{\partial^2 f}{\partial x \partial y} \\ \frac{\partial^2 f}{\partial y \partial x} & \frac{\partial^2 f}{\partial y^2} \end{bmatrix} = \begin{bmatrix} 2 & 0 \\ 0 & -2 \end{bmatrix}
  $$

- 特征值为 $\lambda_1 = +2 > 0$（沿 $x$ 轴向上弯）、$\lambda_2 = -2 < 0$（沿 $y$ 轴向下塌），一正一负，原点是标准**鞍点**。

**为什么高维参数空间里驻点绝大多数是鞍点而非坏局部极小值？**
在高损失区域遇到驻点 $\nabla \mathcal{L} = \mathbf{0}$ 时，设每个主方向曲率特征值为正或为负的概率各约 $\frac{1}{2}$。要想成为困死优化器的“高海拔局部极小值”，必须**全部 $P = 1,000,000$ 个特征值同时全为正数**，概率约为 $\left(\frac{1}{2}\right)^{10^6} \approx 0$。绝大多数高损失驻点都带有负曲率逃生下坡出口（即鞍点）；只是在鞍点周边的平坦高原上一阶梯度接近 $\mathbf{0}$，确定性梯度下降移动极慢，而小批量随机梯度噪声和下一讲的**动量（Momentum）惯性**有助于快速越过鞍点（2025 秋期末选择题第 1D 选项考点）。

---

## 二、病态条件数与锯齿震荡（Zig-zag）

即使没有鞍点，普通梯度下降在狭长山谷里也会收敛极慢。考察正定二次凸函数 $f(x_1, x_2) = \frac{1}{2}(x_1^2 + 50 x_2^2)$（等高线是长短轴比 $\sqrt{50}:1$ 的狭长椭圆）：

它的 Hessian 矩阵是 $H = \mathrm{diag}(1, 50)$，最大曲率 $\lambda_{\max} = 50$（陡峭山壁 $x_2$ 方向），最小曲率 $\lambda_{\min} = 1$（平缓谷底河道 $x_1$ 方向），两者之比称为 **Hessian 条件数 $\kappa = \frac{\lambda_{\max}}{\lambda_{\min}} = 50 \gg 1$**。

为了不在陡峭的 $x_2$ 方向发散，一步更新 $x_2^{(t+1)} = (1 - \eta \lambda_{\max}) x_2^{(t)}$ 必须满足 $\lvert 1 - \eta \lambda_{\max} \rvert < 1$，即**最大稳定学习率受限于最陡方向：$\eta < \frac{2}{\lambda_{\max}} = \frac{2}{50} = 0.04$**。
一旦把 $\eta$ 压到 $0.035$：

- 在陡峭的 $x_2$ 方向乘子是 $1 - 0.035\times 50 = -0.75$，参数在两侧山壁之间正负交替**来回锯齿震荡（Zig-zag）**；
- 在通往最优解的平缓 $x_1$ 方向，每步只推进 $3.5\%$（乘子 $0.965$）。

理解了这幅“两侧撞墙、谷底慢爬”的几何图像，下一讲学习 Momentum 和 Adam 的改进机制就顺理成章了。

---

## 三、小批量（Mini-batch）训练：统计方差、步数换算与泛化权衡

设总训练集有 $N$ 个样本，全量经验风险为 $\mathcal{L}(\theta) = \frac{1}{N}\sum_{i=1}^N \ell_i(\theta)$。每步随机抽 $B$ 个样本算小批量梯度：

$$
g_B(\theta) = \frac{1}{B} \sum_{i \in \mathcal{B}} \nabla \ell_i(\theta)
$$

记单样本梯度的总体均值为真梯度 $\mu_g = \nabla \mathcal{L}(\theta)$、单样本梯度协方差为 $\Sigma_g$，则小批量梯度满足两条统计性质：

1. **无偏性**：$\mathbb{E}[g_B(\theta)] = \nabla \mathcal{L}(\theta)$（即使取单样本 $B = 1$，期望方向依然指向全量真实梯度）；
2. **梯度噪声方差与批大小 $B$ 成反比**：

   $$
   \mathrm{Cov}(g_B) = \frac{1}{B} \Sigma_g
   $$

### 1. Epoch、Batch Size 与 Iteration（Step）换算

- **Batch Size（$B$）**：单次前向反向算一次梯度喂入的样本数；
- **Iteration / Step**：调用一次 `optimizer.step()` **更新一次模型权重**算 1 个 Step；
- **Epoch（训练轮次）**：把**整个训练集全部 $N$ 个样本完整遍历一遍**算 1 个 Epoch。跑满 $E$ 个 Epoch 的总参数更新步数为：

$$
\text{Steps per Epoch} = \left\lceil \frac{N}{B} \right\rceil \quad (\text{若丢弃末尾不足整批则为 }\lfloor N/B \rfloor), \qquad \text{Total Steps} = E \times \text{Steps per Epoch}
$$

**Shuffle 规则**：每个新 Epoch 开始前，**必须把训练集样本顺序随机打乱（`shuffle=True`）**。如果数据原本按类别排好序而不打乱，连续几十个 Batch 全是同一类别，会导致梯度方向剧烈偏摆。

### 2. 小 Batch vs 大 Batch 的权衡与“线性缩放法则”

- **硬件并行吞吐**：$B = 1$ 时无法利用 GPU 矩阵运算单元并行度；把 $B$ 提升到 $64 \sim 512$ 组成稠密矩阵乘，权重从显存读一次复用于 $B$ 个样本，吞吐量大幅提升。
- **泛化表现（尖锐极小 vs 平坦极小）**：固定 Epoch 数时，若 $B$ 过大（如数万），每个 Epoch 的参数更新步数大幅减少，且缺少随机梯度噪声，参数容易就近落入曲率陡峭的**尖锐极小值（Sharp Minimum）**；适度的小 Batch 自带梯度噪声，有助于跳出尖坑落入对分布偏移更稳健的**平坦极小值（Flat Minimum）**。
- **批大小与学习率的耦合——线性缩放法则（Linear Scaling Rule，Goyal et al.）**：
  原来小批连走 $k$ 步，若局部梯度近似为 $g$，参数总位移约为 $-k\eta g$；合并成 $kB$ 大批后**只走 1 步**，要想在相同 Epoch 数内保持同量级的参数更新总位移，**当 Batch Size 乘以 $k$ 倍时，基础学习率 $\eta$ 通常同步乘以 $k$ 倍**（配合前几个 Epoch 的学习率线性预热 Warmup 保证初期稳定）。

---

## 四、实战引导题

**思考与小练 1**：给定二元函数 $f(x, y) = x^3 - 3x + y^2$。
（1）求出该函数所有的驻点（临界点 $\nabla f = \mathbf{0}$）；
（2）计算海森矩阵 $H(x, y) = \nabla^2 f(x, y)$，利用特征值正负判定每个驻点分别是局部极小点、局部极大点还是鞍点。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：令 $\frac{\partial f}{\partial x} = 3x^2 - 3 = 0$ 与 $\frac{\partial f}{\partial y} = 2y = 0$ 找出两个驻点，分别代入对角海森矩阵 $\mathrm{diag}(6x,\ 2)$。

**完整解答**：

1. **求解全部驻点**：
   $\nabla f(x, y) = \begin{bmatrix} 3x^2 - 3 \\ 2y \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix} \implies x = \pm 1,\ y = 0$。共有两个驻点：$P_1 = (1, 0)$ 与 $P_2 = (-1, 0)$。
2. **计算 Hessian 矩阵并分类判别**：

   $$
   H(x, y) = \begin{bmatrix} 6x & 0 \\ 0 & 2 \end{bmatrix}
   $$

   - 在点 $P_1 = (1, 0)$ 处：$H(1, 0) = \begin{bmatrix} 6 & 0 \\ 0 & 2 \end{bmatrix}$，两个特征值为 $\lambda_1 = 6 > 0,\ \lambda_2 = 2 > 0$（正定），故 $(1, 0)$ 是**严格局部极小点**（极小值 $f(1,0) = -2$）；
   - 在点 $P_2 = (-1, 0)$ 处：$H(-1, 0) = \begin{bmatrix} -6 & 0 \\ 0 & 2 \end{bmatrix}$，两个特征值为 $\lambda_1 = -6 < 0,\ \lambda_2 = +2 > 0$（一正一负，不定矩阵），故 $(-1, 0)$ 是**鞍点**。

</details>

**思考与小练 2**：推导一维二次函数 $f(\theta) = \frac{1}{2} a \theta^2\ (a > 0)$ 在固定学习率梯度下降 $\theta_{t+1} = \theta_t - \eta f'(\theta_t)$ 下收敛到最优解 $\theta^* = 0$ 的步长充要条件 $0 < \eta < \frac{2}{a}$，并指出取什么学习率时能一步直达谷底、取什么范围时会正负交替震荡收敛。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：代入 $f'(\theta_t) = a\theta_t$ 写出通项公式 $\theta_t = (1 - \eta a)^t \theta_0$，对等比数列公比 $q = 1 - \eta a$ 分类讨论。

**完整解答**：

由 $f'(\theta_t) = a\theta_t$，递推式为 $\theta_{t+1} = (1 - \eta a)\theta_t \implies \theta_t = (1 - \eta a)^t \theta_0$。
对任意非零初值 $\theta_0 \ne 0$，要使 $\lim_{t \to \infty} \theta_t = 0$，充要条件是公比绝对值严格小于 $1$：

$$
\lvert 1 - \eta a \rvert < 1 \iff -1 < 1 - \eta a < 1 \iff 0 < \eta a < 2 \iff 0 < \eta < \frac{2}{a}
$$

细分公比区间：

- **$0 < \eta < \frac{1}{a}$**：公比 $0 < 1 - \eta a < 1$，从同侧单调逼近 $0$；
- **$\eta = \frac{1}{a}$（等于曲率倒数，即牛顿法步长 $H^{-1}g$）**：公比 $= 0$，$\theta_1 = 0$ **一步到达谷底**；
- **$\frac{1}{a} < \eta < \frac{2}{a}$**：公比 $-1 < 1 - \eta a < 0$，每步跨过谷底正负变号，呈**阻尼交替震荡收敛**；
- **$\eta = \frac{2}{a}$**：公比 $= -1$，在 $\pm \theta_0$ 两端等幅震荡不收敛；**$\eta > \frac{2}{a}$** 则幅值指数放大发散。

</details>

**思考与小练 3**：本课深度学习大作业在 MNIST 数据集（训练集共 $N = 60,000$ 张图片）上训练 6 层 MLP 共 `20 epochs`。
（1）当设置 `batch_size = 64`（不丢弃末尾不足整批的余数样本，`drop_last=False`）时，1 个 Epoch 包含多少个 Iteration（参数更新步）？跑完 20 个 Epoch 模型权重总共更新了多少次？
（2）最后一个不完整的余数 Batch 里实际包含多少张图片？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：用带余除法算 $60000 \div 64$ 的商和余数，向上取整得每轮步数。

**完整解答**：

1. 计算 $60000 \div 64$：$64 \times 937 = 59968$，余数为 $60000 - 59968 = 32$。
   因为 `drop_last=False` 保留末尾余数批，故 1 个 Epoch 包含 $\lceil \frac{60000}{64} \rceil = 937 + 1 = \mathbf{938}$ **个 Iterations**；
   跑满 20 个 Epoch 总共更新权重 $20 \times 938 = \mathbf{18,760}$ **次**。
2. 最后一个余数 Batch 包含 **$32$ 张图片**（这也是损失函数默认采用 `reduction='mean'` 按当前批实际张数求平均，而非 `sum` 求和的原因——若用 `sum`，末尾只有一半样本的 Batch 梯度模长会缩水一半）。

</details>
