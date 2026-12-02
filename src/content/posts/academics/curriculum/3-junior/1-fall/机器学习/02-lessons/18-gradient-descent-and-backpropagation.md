---
title: "第十六讲 · 梯度下降、矩阵反向传播与对抗样本"
description: "用一阶泰勒与柯西不等式证明负梯度最速下降性质，推导矩阵线性层反向传播形状对齐三公式与 Softmax+CE 极简梯度，并打通输入梯度 FGSM 对抗攻击"
date: 2026-08-23
updated: 2026-12-03
tags: ["AI", "数学"]
---

第九讲我们拿标量连线推导了单神经元的反向传播，可一旦用 Python 编写本课深度学习大作业里的自定义线性层 `MyLinear`，传进 `backward(grad_output)` 的直接是一整块二维矩阵 $G \in \mathbb{R}^{B \times d_{\text{out}}}$。到底该写 $X^\top G$ 还是 $G X^\top$？偏置梯度该沿第 0 维求和还是第 1 维求和？

这一讲我们把这套矩阵求导规则彻底理清：**先证清为什么负梯度是局部下降最快的方向，再用计算图局部门拆解链式法则，最后掌握靠“维度对齐”迅速写出矩阵反向求导顺序的方法**，并看看如果不改权重、反而顺着输入梯度微调图像像素，是怎么造出欺骗神经网络的**对抗样本（Adversarial Examples）**的。

---

## 一、为什么沿着“负梯度”方向走：一阶泰勒与柯西不等式证明

设可微损失函数为 $\mathcal{L}(\theta)$（如本课梯度下降作业优化的二维 Beale 函数 $f(x_1, x_2) = (1.5 - x_1 + x_1 x_2)^2 + (2.25 - x_1 + x_1 x_2^2)^2 + (2.625 - x_1 + x_1 x_2^3)^2$，全局最小点在 $(3, 0.5)$）。站在当前参数点 $\theta$，我们沿某个单位方向向量 $u$（满足 $\lVert u \rVert_2 = 1$）迈出极小的一步 $\eta > 0$ 到新位置 $\theta + \eta u$。选哪个方向 $u$ 能让函数值下降最快？

把 $\mathcal{L}(\theta + \eta u)$ 在 $\theta$ 处作一阶泰勒展开（当步长 $\eta \to 0^+$ 时，高阶无穷小 $o(\eta)$ 忽略）：

$$
\mathcal{L}(\theta + \eta u) - \mathcal{L}(\theta) \approx \eta\, \nabla \mathcal{L}(\theta)^\top u
$$

要让左边的变化量尽可能小（负得最多），等价于最小化内积 $\nabla \mathcal{L}(\theta)^\top u$。由第二讲学过的 **Cauchy-Schwarz 不等式**（或内积夹角公式 $\nabla \mathcal{L}^\top u = \lVert \nabla \mathcal{L} \rVert_2 \lVert u \rVert_2 \cos \phi$，其中 $\lVert u \rVert_2 = 1$）：

$$
-\lVert \nabla \mathcal{L}(\theta) \rVert_2 \le \nabla \mathcal{L}(\theta)^\top u \le +\lVert \nabla \mathcal{L}(\theta) \rVert_2
$$

- 当夹角 $\phi = 0^\circ$（即 $u = +\frac{\nabla \mathcal{L}}{\lVert \nabla \mathcal{L} \rVert_2}$）时，内积达到最大值 $+\lVert \nabla \mathcal{L} \rVert_2$，**正梯度方向是局部最速上升方向**（且垂直于当前等高线切面）；
- 当夹角 $\phi = 180^\circ$（即 **$u^* = -\frac{\nabla \mathcal{L}}{\lVert \nabla \mathcal{L} \rVert_2}$**）时，内积达到最小值 $-\lVert \nabla \mathcal{L} \rVert_2$，**负梯度方向是局部欧氏度量下的最速下降方向**。

于是参数更新公式写为 $\theta_{t+1} = \theta_t - \eta \nabla \mathcal{L}(\theta_t)$。注意一阶泰勒近似成立的前提是**步长 $\eta$ 足够小**。如果学习率 $\eta$ 设得过大（2025 秋期末选择题第 2 题原题），一步跨过山谷对面更陡的位置，下一步梯度更大弹得更高，**模型就会剧烈震荡且难以收敛，甚至发散到 `NaN`**。

---

## 二、标量计算图与三大基础门路由直觉

复杂复合函数求导都可以拆成一张有向无环**计算图（Computational Graph）**。每个基础运算节点不需要知道整张大图长多深，只需要记住自己前向时的输入值算出**本地偏导（Local Gradient）**，等反向传播时后面节点把**上游梯度（Upstream Gradient）$\frac{\partial \mathcal{L}}{\partial z}$** 递过来，两者相乘就得出**下游梯度（Downstream Gradient）**继续往前传：

$$
\frac{\partial \mathcal{L}}{\partial x} = \underbrace{\frac{\partial \mathcal{L}}{\partial z}}_{\text{上游传回}} \cdot \underbrace{\frac{\partial z}{\partial x}}_{\text{本地偏导}}
$$

（若变量 $x$ 在前向时分叉流向了两个不同节点 $z_1, z_2$，反向时根据多元微积分全导数法则，**各分支传回来的梯度在分叉点直接相加**：$\frac{\partial \mathcal{L}}{\partial x} = \frac{\partial \mathcal{L}}{\partial z_1}\frac{\partial z_1}{\partial x} + \frac{\partial \mathcal{L}}{\partial z_2}\frac{\partial z_2}{\partial x}$。）

黄雷与邓岳老师课件归纳了计算图中最常见的**三种门电路角色**：

1. **加法门 $z = x + y$（梯度原样分发器 Distributor）**：因为 $\frac{\partial z}{\partial x} = 1,\ \frac{\partial z}{\partial y} = 1$，上游传来梯度 $g$，左支分到 $g$、右支也原封不动分到 $g$（第 28 讲 ResNet 的残差加法 $y = F(x) + x$ 正是利用加法门把梯度无损传回浅层）；
2. **乘法门 $z = x \cdot y$（输入互换放大器 Switcher）**：因为 $\frac{\partial z}{\partial x} = y,\ \frac{\partial z}{\partial y} = x$，给 $x$ 的梯度是 $g \cdot y$，给 $y$ 的梯度是 $g \cdot x$（这也解释了：一要缓存前向激活值 $x, y$ 占显存；二若某个输入特征量级高达 $1000$，另一个权重的梯度就会被放大 $1000$ 倍）；
3. **取最大门 $z = \max(x, y)$（胜者通吃路由器 Router）**：前向时谁大选谁（如 $x > y$），本地偏导 $\frac{\partial z}{\partial x} = 1,\ \frac{\partial z}{\partial y} = 0$；反向时上游梯度 $g$ 全额分给较大的 $x$，较小的 $y$ 分到 $0$（ReLU $\max(0, x)$ 和最大池化 Max Pooling 均属此类）。

**标量计算图手算**：算 $f(x, y, z) = (x + y) z$ 在 $(x = -2,\ y = 5,\ z = -4)$ 处的梯度。
前向：令中间和 $q = x + y = -2 + 5 = 3$，输出 $f = q \cdot z = 3 \times (-4) = -12$。
反向：起点 $\frac{\partial f}{\partial f} = 1$；过乘法门 $f = qz$ 互换输入得 $\frac{\partial f}{\partial z} = q \cdot 1 = 3$，$\frac{\partial f}{\partial q} = z \cdot 1 = -4$；再过加法门 $q = x + y$ 原样分发得 $\frac{\partial f}{\partial x} = -4,\ \frac{\partial f}{\partial y} = -4$。

---

## 三、矩阵反向传播核心三公式与“形状对齐法则”

现在把标量升级到二维批次矩阵层（即本课大作业 Task 1 手写 `MyLinear` 的核心代码）。
设标量总损失为 $\mathcal{L} \in \mathbb{R}$。规定**同形梯度约定**：标量 $\mathcal{L}$ 对任意形状矩阵 $M \in \mathbb{R}^{r \times c}$ 的梯度矩阵 $\frac{\partial \mathcal{L}}{\partial M}$，其**行数和列数与 $M$ 本身完全一致**（第 $(i,j)$ 个元素就是偏导 $\frac{\partial \mathcal{L}}{\partial M_{ij}}$，便于直接写 `M -= lr * grad_M`）。

考察标准全连接层前向方程（批大小 $B$，输入维 $d_{\text{in}}$，输出维 $d_{\text{out}}$）：

$$
Z = X W + \mathbf{1}_B b^\top, \qquad X \in \mathbb{R}^{B \times d_{\text{in}}},\quad W \in \mathbb{R}^{d_{\text{in}} \times d_{\text{out}}},\quad b \in \mathbb{R}^{d_{\text{out}}},\quad Z \in \mathbb{R}^{B \times d_{\text{out}}}
$$

已知后一层传回来了上游梯度矩阵 $G \triangleq \frac{\partial \mathcal{L}}{\partial Z} \in \mathbb{R}^{B \times d_{\text{out}}}$，求 $\frac{\partial \mathcal{L}}{\partial W}$、$\frac{\partial \mathcal{L}}{\partial X}$ 和 $\frac{\partial \mathcal{L}}{\partial b}$：

1. **逐元素求导验证**：按矩阵乘定义 $Z_{n, k} = \sum_{j=1}^{d_{\text{in}}} X_{n, j} W_{j, k} + b_k$。
   - 对 $W_{j, k}$ 求偏导（参与了全部 $B$ 个样本第 $k$ 列的运算，按多分支相加）：

     $$
     \frac{\partial \mathcal{L}}{\partial W_{j, k}} = \sum_{n=1}^{B} \frac{\partial \mathcal{L}}{\partial Z_{n, k}} \frac{\partial Z_{n, k}}{\partial W_{j, k}} = \sum_{n=1}^{B} G_{n, k} X_{n, j} = \sum_{n=1}^{B} (X^\top)_{j, n} G_{n, k} = (X^\top G)_{j, k}
     $$

   - 对 $X_{n, j}$ 求偏导（连向当前样本全部 $d_{\text{out}}$ 个输出列）：

     $$
     \frac{\partial \mathcal{L}}{\partial X_{n, j}} = \sum_{k=1}^{d_{\text{out}}} G_{n, k} W_{j, k} = \sum_{k=1}^{d_{\text{out}}} G_{n, k} (W^\top)_{k, j} = (G W^\top)_{n, j}
     $$

   - 对 $b_k$ 求偏导（偏置在全部 $B$ 个样本行上被广播相加了 $B$ 次，故反向时**沿样本行维度 $B$ 求和**）：

     $$
     \frac{\partial \mathcal{L}}{\partial b_k} = \sum_{n=1}^{B} G_{n, k} \cdot 1
     $$

2. **汇总为三条矩阵梯度公式**：

   $$
   \frac{\partial \mathcal{L}}{\partial W} = X^\top G, \qquad \frac{\partial \mathcal{L}}{\partial X} = G W^\top, \qquad \frac{\partial \mathcal{L}}{\partial b} = G^\top \mathbf{1}_B
   $$

   **维度对齐核验法**：想要凑出跟 $W\ (d_{\text{in}} \times d_{\text{out}})$ 一样的形状，手里只有 $X\ (B \times d_{\text{in}})$ 和 $G\ (B \times d_{\text{out}})$，消掉公共维度 $B$ 的唯一合法矩阵乘写法就是 $(d_{\text{in}} \times B) \times (B \times d_{\text{out}}) = X^\top G$；同理要凑 $X\ (B \times d_{\text{in}})$ 消掉 $d_{\text{out}}$，唯一合法写法就是 $(B \times d_{\text{out}}) \times (d_{\text{out}} \times d_{\text{in}}) = G W^\top$。

### Softmax + 交叉熵损失的合并梯度

若网络最后一层输出 $C$ 类得分向量 $z = [z_1, \dots, z_C]^\top$，过 Softmax 得概率 $\hat{p}_k = \frac{e^{z_k}}{\sum_{m=1}^C e^{z_m}}$，再与真实类别的 one-hot 标签 $y = [y_1, \dots, y_C]^\top$（仅真类 $c^*$ 处 $y_{c^*}=1$，其余为 $0$）算交叉熵损失 $\ell = -\sum_{m=1}^C y_m \ln \hat{p}_m = -\ln \hat{p}_{c^*}$。直接把 $\ln \hat{p}_{c^*} = z_{c^*} - \ln \sum_{m=1}^C e^{z_m}$ 代进去对第 $k$ 个得分 $z_k$ 求偏导：

$$
\frac{\partial \ell}{\partial z_k} = \frac{\partial}{\partial z_k} \left( -z_{c^*} + \ln \sum_{m=1}^{C} e^{z_m} \right) = -\mathbb{I}(k = c^*) + \frac{e^{z_k}}{\sum_{m=1}^{C} e^{z_m}} = \hat{p}_k - y_k
$$

整条向量写出来就是 **$\nabla_z \ell = \hat{p} - y$**（若损失对批次 $B$ 取了平均 $\frac{1}{B}$，则上游矩阵 $G = \frac{1}{B}(\hat{P} - Y)$）。

---

## 四、对输入像素求梯度：显著性可视化与对抗样本（FGSM）

正常训练时，我们固定输入图片 $x$ 不动，顺着 $-\nabla_\theta \mathcal{L}(x, y; \theta)$ 改权重 $\theta$ 来压低损失。
反过来：**把已经训好的网络权重 $\theta$ 固定不动，对输入图片像素 $x$ 本身求梯度 $\nabla_x \mathcal{L}(x, y; \theta)$**，有两个重要用途：

1. **显著性图（Saliency Map）**：取 $\lvert \nabla_x \mathcal{L} \rvert$ 画出来，梯度绝对值大的像素位置就是微小扰动即会显著改变分类得分的敏感区域，可用于诊断模型关注点；
2. **对抗样本生成（Adversarial Examples，Goodfellow 2015）**：顺着输入**正梯度方向**给原图 $x$ 加上一层人眼难以分辨的微小扰动（如无穷范数上限 $\epsilon = \frac{2}{255}$，每个像素最多只改 $\pm 2$ 个灰度级），推高真类 $y$ 的损失从而诱导模型误判。单步攻击公式称为 **快速梯度符号法（FGSM）**：

$$
x_{\text{adv}} = x + \epsilon \cdot \mathrm{sign}\big(\nabla_x \mathcal{L}(x, y; \theta)\big)
$$

为什么每个像素只改 $\pm 0.007$ 人眼看不出变化，网络却以极高置信度误判？Goodfellow 指出这是因为**高维空间的线性累加效应**：设一层线性内积 $w^\top x_{\text{adv}} = w^\top x + \epsilon w^\top \mathrm{sign}(w) = w^\top x + \epsilon \lVert w \rVert_1$。假设输入有 $d = 300000$ 个像素，每个权重平均幅值为 $0.1$，扰动 $\epsilon = 0.01$，三十万个微小的同向推力累加在一起，就能产生 $0.01 \times 300000 \times 0.1 = \mathbf{300}$ 的激活偏移，足以越过分类边界。

---

## 五、实战引导题

**思考与小练 1**：给定课程梯度下降作业中的二维 Beale 函数 $f(x_1, x_2) = (1.5 - x_1 + x_1 x_2)^2 + (2.25 - x_1 + x_1 x_2^2)^2 + (2.625 - x_1 + x_1 x_2^3)^2$。记三个括号中间变量为 $a = 1.5 - x_1 + x_1 x_2$，$b = 2.25 - x_1 + x_1 x_2^2$，$c = 2.625 - x_1 + x_1 x_2^3$。
（1）写出梯度 $\frac{\partial f}{\partial x_1}$ 与 $\frac{\partial f}{\partial x_2}$ 关于 $a, b, c$ 的解析表达式；
（2）手算初始点 $(x_1, x_2) = (1.0, 1.0)$ 处的梯度向量 $\nabla f(1, 1)$，并解释为什么在这一步 $x_1$ 分量不动而 $x_2$ 分量显著减小。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：利用链式法则对 $a^2 + b^2 + c^2$ 求偏导，再把 $x_1 = 1, x_2 = 1$ 代入算 $a, b, c$ 的具体数字。

**完整解答**：

1. **梯度解析式**：

   $$
   \frac{\partial f}{\partial x_1} = 2a(-1 + x_2) + 2b(-1 + x_2^2) + 2c(-1 + x_2^3)
   $$

   $$
   \frac{\partial f}{\partial x_2} = 2a(x_1) + 2b(2x_1 x_2) + 2c(3x_1 x_2^2)
   $$

2. **在 $(1, 1)$ 处数值手算**：
   代入 $x_1 = 1, x_2 = 1$：由于 $-1 + 1 = 0,\ -1 + 1^2 = 0,\ -1 + 1^3 = 0$，三个括号分别为 $a = 1.5,\ b = 2.25,\ c = 2.625$。
   - $\frac{\partial f}{\partial x_1}\big|_{(1,1)} = 2(1.5)(0) + 2(2.25)(0) + 2(2.625)(0) = \mathbf{0}$；
   - $\frac{\partial f}{\partial x_2}\big|_{(1,1)} = 2(1.5)(1) + 2(2.25)(2) + 2(2.625)(3) = 3 + 9 + 15.75 = \mathbf{27.75}$。
   因此在第 1 步迭代中，$\nabla f(1, 1) = [0,\ 27.75]^\top$，参数 $x_1$ 保持 $1.0$ 不变，而 $x_2$ 沿负梯度方向显著减小（例如学习率 $\eta=0.01$ 时一步变为 $1 - 0.2775 = 0.7225$）；随后一旦 $x_2 \ne 1$，第 2 步起 $\frac{\partial f}{\partial x_1}$ 非零，两者开始协同逼近全局最小点 $(3, 0.5)$。

</details>

**思考与小练 2**：设单样本输入 $x = [1, 2]^\top$，真实类别为第 1 类（one-hot 标签 $y = [1, 0]^\top$）。通过一层无偏置线性分类器 $z = W^\top x$（其中 $W = \begin{bmatrix} 0 & 0 \\ 1 & 1 \end{bmatrix} \in \mathbb{R}^{2 \times 2}$）后接 Softmax 与交叉熵损失 $\ell$。请手算前向概率 $\hat{p}$、损失值 $\ell$ 以及权重梯度矩阵 $\frac{\partial \ell}{\partial W}$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先算 $z = W^\top x$，过 Softmax 得 $\hat{p}$，套公式 $g = \frac{\partial \ell}{\partial z} = \hat{p} - y$，最后用外积 $\frac{\partial \ell}{\partial W} = x g^\top$。

**完整解答**：

1. **前向计算**：
   $z = W^\top x = \begin{bmatrix} 0 & 1 \\ 0 & 1 \end{bmatrix} \begin{bmatrix} 1 \\ 2 \end{bmatrix} = \begin{bmatrix} 2 \\ 2 \end{bmatrix}$。
   过 Softmax：两类得分相等，$\hat{p} = \begin{bmatrix} e^2 / (e^2 + e^2) \\ e^2 / (e^2 + e^2) \end{bmatrix} = \begin{bmatrix} 0.5 \\ 0.5 \end{bmatrix}$，损失 $\ell = -\ln(0.5) = \ln 2 \approx 0.693$。
2. **反向传播**：
   对得分 $z$ 的梯度：$g = \hat{p} - y = \begin{bmatrix} 0.5 \\ 0.5 \end{bmatrix} - \begin{bmatrix} 1 \\ 0 \end{bmatrix} = \begin{bmatrix} -0.5 \\ 0.5 \end{bmatrix}$。
   对权重矩阵 $W \in \mathbb{R}^{2 \times 2}$ 的梯度（单样本行向量记号 $z^\top = x^\top W \implies \frac{\partial \ell}{\partial W} = x g^\top$）：

   $$
   \frac{\partial \ell}{\partial W} = \begin{bmatrix} 1 \\ 2 \end{bmatrix} \begin{bmatrix} -0.5 & 0.5 \end{bmatrix} = \begin{bmatrix} -0.5 & 0.5 \\ -1.0 & 1.0 \end{bmatrix}
   $$

   更新 $W \leftarrow W - \eta \frac{\partial \ell}{\partial W}$ 会增大第 1 列权重（推高真类 1 得分）、减小第 2 列权重（压低假类 2 得分）。

</details>

**思考与小练 3**：在写两层 ReLU 网络 `H = max(0, X @ W1 + b1)` 的反向传播代码时，如果上游传给了激活后矩阵 `H` 的梯度 `grad_H`（形状 $B \times d_1$），怎么用一行逐元素掩码运算求出对激活前净输入 `U1 = X @ W1 + b1` 的梯度 `grad_U1`？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：回忆 ReLU 本地导数：凡是前向时 $U_{1, ij} > 0$ 的位置导数为 $1$，其余位置导数为 $0$。

**完整解答**：

逐元素哈达玛积（Hadamard Product $\odot$）：

$$
\mathrm{grad\_U1} = \mathrm{grad\_H} \odot \mathbb{I}(U_1 > 0)
$$

写成 NumPy / PyTorch 代码即 `grad_U1 = grad_H * (U1 > 0)`。凡是前向未激活的神经元，反向传播梯度一律截断为 $0$。

</details>
