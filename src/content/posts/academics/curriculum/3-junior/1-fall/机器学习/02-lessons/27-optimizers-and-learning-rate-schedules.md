---
title: "第二十五讲 · 现代优化器演进（Momentum、Adam、AdamW）与学习率调度"
description: "针对病态峡谷震荡与各维尺度差异，从 SGD 推导 Momentum、AdaGrad、RMSProp 到 Adam 偏差修正手算，厘清 L2 正则与 AdamW 解耦权重衰减及预热余弦调度"
date: 2026-08-23
updated: 2026-12-03
tags: ["AI", "数学"]
---

上一讲我们诊断出了普通小批量随机梯度下降（SGD）在深度网络损失地形里的两大顽疾：一是在病态狭长峡谷里，垂直山壁方向梯度正负交替导致剧烈锯齿横跳，顺谷底方向却推进缓慢；二是几百万个参数分处嵌入层、浅层卷积和顶部分类头，各维梯度的数量级可能相差成百上千倍，拿同一个全局标量学习率 $\eta$ 去乘所有维度难以兼顾。

现代深度学习优化器的演进过程，就是分别给 SGD 装上两个部件的过程：**装上历史梯度一阶指数移动平均（Momentum）缓解锯齿震荡和鞍点停滞；再装上梯度平方二阶指数移动平均（RMSProp）给每个参数自动定制步长缩放；两者结合再加上初期偏差修正就成了工业界主力 Adam / AdamW**。这一讲我们把整条公式演进链、为什么 Adam 前几步必须做偏差修正、为什么在 Adam 里 $L_2$ 正则不等于权重衰减，以及 Warmup + 余弦退火学习率曲线推清楚。

---

## 一、Momentum（动量法）：给梯度加上物理惯性

记第 $t$ 步在当前参数 $\theta_{t-1}$ 处算出的小批量梯度为 $g_t = \nabla_\theta \mathcal{L}_B(\theta_{t-1})$。普通 SGD 没有记忆，每步只看脚下瞬时斜率 $\theta_t = \theta_{t-1} - \eta g_t$。

**经典动量法（Heavy Ball Momentum，Polyak 1964）** 模仿一颗有质量的铁球滚下山坡：引入速度状态向量 $m_t$（初始 $m_0 = \mathbf{0}$，动量衰减系数常取 $\beta = 0.9$），每一步把历史速度按 $\beta$ 保留下来并叠加上当前梯度：

$$
m_t = \beta m_{t-1} + g_t \quad (\text{或指数移动平均写法 } m_t = \beta m_{t-1} + (1 - \beta) g_t), \qquad \theta_t = \theta_{t-1} - \eta m_t
$$

把递推式展开成 $m_t = \sum_{k=1}^t \beta^{t-k} g_k$，就能看清动量在狭长峡谷和鞍点上起到的三个作用：

1. **抑制垂直山壁锯齿横跳**：在陡峭山壁方向，相邻两步梯度一正一负（$+10, -10, +10, \dots$），加进 $m_t$ 里正负相互抵消，横跳振幅迅速减小；
2. **沿谷底同向加速**：在平缓河道方向，每步梯度虽然小但符号持续同向（$+0.5, +0.5, \dots$），无穷等比级数累加起来终态速度会放大到 $\frac{1}{1 - \beta} = \frac{1}{1 - 0.9} = \mathbf{10}$ **倍**；
3. **靠历史惯性冲过平坦鞍点与浅坑**：刚滑到梯度 $\nabla \mathcal{L} \approx \mathbf{0}$ 的鞍点高原时，虽然当前步 $g_t = \mathbf{0}$，但铁球身上还带着 $0.9 m_{t-1} \ne \mathbf{0}$ 的历史速度，能推着参数滑出鞍点区域（2025 秋期末选择题第 1D 题考点）。

（变体 **Nesterov 动量 NAG** 则先按惯性滑去暂态位置 $\tilde{\theta} = \theta_{t-1} - \eta \beta m_{t-1}$，**跑到前方落脚点 $\tilde{\theta}$ 处去算超前梯度** $\nabla \mathcal{L}(\tilde{\theta})$——若前方已经撞上对面山坡，提前看到反向梯度就能及时减速减少过冲。）

---

## 二、自适应步长演进：AdaGrad $\to$ RMSProp $\to$ Adam 偏差修正手算

动量改善了方向震荡，但没解决“稀疏词向量几百步才收到一次微弱梯度，而高频层每步梯度很大”的各维尺度差异。按元素自适应调整步长的三代改进如下：

### 1. AdaGrad（Duchi et al., 2011）—— 累计全部历史平方梯度

维护一个累加器 $v_t = v_{t-1} + g_t \odot g_t = \sum_{\tau=1}^t g_\tau^2$（按元素平方），更新时给学习率除以平方根（加极小常数 $\epsilon = 10^{-8}$ 防除零）：

$$
\theta_t = \theta_{t-1} - \frac{\eta}{\sqrt{v_t} + \epsilon} \odot g_t
$$

- **优点**：平时梯度大的参数分母 $\sqrt{v_t}$ 大，有效步长自动缩小；罕见稀疏特征平时梯度为 $0$，一旦出现分母很小，能迈出大步充分学习。
- **缺陷（非凸深度网络过早停止）**：因为 $g_\tau^2 \ge 0$ 只增不减，训练几万步后分母 $v_t$ 单调膨胀到很大数值，导致有效学习率 $\frac{\eta}{\sqrt{v_t}} \to 0$ **过早衰减归零**，模型尚未到达优质谷底就停止更新。

### 2. RMSProp（Hinton, 2012）—— 改用指数移动平均遗忘远古梯度

修补 AdaGrad 步长归零只需把“累加全部历史”换成带衰减率 $\beta_2 \in (0, 1)$（常取 $0.99$ 或 $0.999$）的**指数移动平均（EMA）**：

$$
v_t = \beta_2 v_{t-1} + (1 - \beta_2)\, g_t \odot g_t, \qquad \theta_t = \theta_{t-1} - \frac{\eta}{\sqrt{v_t} + \epsilon} \odot g_t
$$

现在 $v_t$ 只统计最近约 $\frac{1}{1 - \beta_2}$ 步以内的局部梯度均方根尺度，远古大梯度随指数衰减被遗忘，进入平缓区后 $v_t$ 能自动减小恢复步长。

### 3. Adam（Kingma & Ba, 2014）—— Momentum + RMSProp + 初期偏差修正

把一阶动量 EMA（系数 $\beta_1 = 0.9$）和二阶平方梯度 EMA（系数 $\beta_2 = 0.999$）合在一起，就得到了 **Adam（Adaptive Moment Estimation）** 的完整五步公式（初始 $m_0 = \mathbf{0},\ v_0 = \mathbf{0}$，时间步从 $t = 1$ 开始计数）：

$$
\begin{aligned}
m_t &= \beta_1 m_{t-1} + (1 - \beta_1) g_t \\
v_t &= \beta_2 v_{t-1} + (1 - \beta_2) g_t \odot g_t \\
\hat{m}_t &= \frac{m_t}{1 - \beta_1^t}, \qquad \hat{v}_t = \frac{v_t}{1 - \beta_2^t} \\
\theta_t &= \theta_{t-1} - \eta \frac{\hat{m}_t}{\sqrt{\hat{v}_t} + \epsilon}
\end{aligned}
$$

### 为什么第 3 行的偏差修正除以 $1 - \beta^t$ 不可省略

我们拿 **$t = 1$（训练第 1 步）** 代入默认超参 $\beta_1 = 0.9,\ \beta_2 = 0.999$ 算一遍数字就清楚了。假设某标量参数第 1 步真实梯度是 $g_1 = 2.0$：

- 因为 $m_0 = 0, v_0 = 0$，第 1 步算出来未修正的 $m_1 = 0.1 \times 2.0 = 0.2$，而 $v_1 = 0.001 \times 4.0 = \mathbf{0.004}$（比真实平方 $4.0$ 低估了一千倍）。
- **如果省掉偏差修正**直接拿 $m_1 / \sqrt{v_1}$ 更新：$\frac{0.2}{\sqrt{0.004}} = \frac{0.2}{0.0632} \approx \mathbf{3.16}$——步长在初期被异常放大了三倍多（若 $\beta_2 = 0.9999$ 更是放大十倍，易引发初期震荡发散）。
- **加上偏差修正**（平稳假设 $\mathbb{E}[g_\tau^2] = \sigma^2$ 下，$\mathbb{E}[v_t] = (1 - \beta_2)\sum_{\tau=1}^t \beta_2^{t-\tau} \sigma^2 = (1 - \beta_2^t)\sigma^2$，除以 $1 - \beta_2^t$ 才能恢复无偏期望 $\mathbb{E}[\hat{v}_t] = \sigma^2$）：
  $\hat{m}_1 = \frac{0.2}{1 - 0.9^1} = \mathbf{2.0}$，$\hat{v}_1 = \frac{0.004}{1 - 0.999^1} = \mathbf{4.0}$。
  代入更新比值：$\frac{\hat{m}_1}{\sqrt{\hat{v}_1}} = \frac{2.0}{\sqrt{4.0}} = \mathbf{+1.0} = \mathrm{sign}(g_1)$。第 1 步稳健迈出 $-\eta \cdot \mathrm{sign}(g_1)$，而到了几千步后 $t \to \infty$，$\beta_1^t \to 0,\ \beta_2^t \to 0$，分母 $1 - \beta^t \to 1$ 自动退场。

---

## 三、为什么在 Adam 里 $L_2$ 正则不等于权重衰减（AdamW）

训练现代 Transformer 和视觉骨干时，标准选择是 Loshchilov & Hutter（2019）提出的 **AdamW（Adam with Decoupled Weight Decay）** 而非原版 `Adam`。原因在于：“在损失函数后面加 $\frac{\lambda}{2}\lVert \theta \rVert_2^2$（$L_2$ 正则化）”和“每步更新直接把权重乘 $(1 - \eta\lambda)$ 往零收缩（权重衰减 Weight Decay）”只在普通 SGD 下等价：

1. **在普通 SGD 中，两者严格等价**：
   设带 $L_2$ 正则的总损失为 $\tilde{\mathcal{L}}(\theta) = \mathcal{L}(\theta) + \frac{\lambda}{2}\lVert \theta \rVert_2^2$，求梯度得 $\tilde{g}_t = g_t + \lambda \theta_{t-1}$。代入 SGD：

   $$
   \theta_t = \theta_{t-1} - \eta (g_t + \lambda \theta_{t-1}) = (1 - \eta\lambda)\theta_{t-1} - \eta g_t
   $$

2. **在自适应优化器（Adam / RMSProp）中，两者不再等价**：
   如果把 $L_2$ 正则梯度 $\lambda \theta_{t-1}$ 混进 $\tilde{g}_t = g_t + \lambda \theta_{t-1}$ 一起喂给 Adam，分母 $\hat{v}_t$ 也会将其累加进去，最后在权重上的实际正则项变成了：

   $$
   -\eta \frac{\lambda \theta_{t-1}}{\sqrt{\hat{v}_t} + \epsilon}
   $$

   这导致**历史梯度大（$\sqrt{\hat{v}_t}$ 大）的参数，受到的正则惩罚反而被分母除得很小；历史梯度小的参数反而被重罚**，正则强度与损失梯度尺度耦合在了一起。
   **AdamW** 的改进做法是：**把权重衰减从梯度计算（$m_t, v_t$）中解耦剥离出来**，$m_t, v_t$ 只统计纯数据损失梯度 $g_t$，最后更新参数时单独给每个权重统一乘一次比例收缩：

   $$
   \theta_t = (1 - \eta \lambda)\,\theta_{t-1} - \eta \frac{\hat{m}_t}{\sqrt{\hat{v}_t} + \epsilon}
   $$

---

## 四、学习率调度（LR Schedules）：Warmup 预热与余弦退火

固定单一学习率从头跑到尾往往不够理想：初期步长太大容易把随机初始化的网络训崩，后期步长不降又会在极小点附近受小批量噪声干扰波动。现代常用配置是 **“前期线性预热（Linear Warmup） + 中后期余弦退火衰减（Cosine Annealing）”**：

1. **线性预热（Linear Warmup，前 $T_w$ 步）**：从接近 $0$ 随步数 $t$ 线性爬升至峰值学习率 $\eta_{\max}$：$\eta_t = \eta_{\max} \cdot \frac{t}{T_w}\ (1 \le t \le T_w)$。**核心作用**：训练最开始的几十步，Adam 的二阶矩方差估计 $v_t$ 刚起步，统计方差较大，且深层随机权重尚未对齐；先用小步长热身几百步让 $v_t$ 稳定统计量、避开初期剧烈梯度尖峰，再进入峰值步长。
2. **余弦退火（Cosine Annealing，$T_w < t \le T_{\max}$）**：沿着半个余弦波平滑地从 $\eta_{\max}$ 降到保底值 $\eta_{\min}$：

   $$
   \eta_t = \eta_{\min} + \frac{1}{2}(\eta_{\max} - \eta_{\min}) \left( 1 + \cos\!\left( \frac{t - T_w}{T_{\max} - T_w} \pi \right) \right)
   $$

---

## 五、实战引导题

**思考与小练 1**：设某标量参数初始值 $\theta_0 = 10.0$，使用 **AdamW** 优化器更新，超参数设为：学习率 $\eta = 0.1$，$\beta_1 = 0.9$，$\beta_2 = 0.99$，极小常数 $\epsilon = 0$，解耦权重衰减系数 $\lambda = 0.1$。若第 $1$ 步测得纯数据损失梯度为 $g_1 = -5.0$，请手算 $m_1, v_1, \hat{m}_1, \hat{v}_1$ 以及更新后的参数值 $\theta_1$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先算一阶、二阶矩并分别除以 $(1 - 0.9) = 0.1$ 和 $(1 - 0.99) = 0.01$ 做偏差修正，最后按解耦公式 $\theta_1 = (1 - \eta\lambda)\theta_0 - \eta \frac{\hat{m}_1}{\sqrt{\hat{v}_1}}$ 合成。

**完整解答**：

1. **未修正一阶与二阶矩**（$m_0 = 0, v_0 = 0$）：
   $m_1 = 0.9(0) + (1 - 0.9)(-5.0) = -0.5$；
   $v_1 = 0.99(0) + (1 - 0.99)(-5.0)^2 = 0.01 \times 25 = 0.25$。
2. **第 $t = 1$ 步偏差修正**：
   $\hat{m}_1 = \frac{-0.5}{1 - 0.9^1} = \frac{-0.5}{0.1} = -5.0$；
   $\hat{v}_1 = \frac{0.25}{1 - 0.99^1} = \frac{0.25}{0.01} = 25.0$。
3. **AdamW 解耦参数更新**：
   自适应梯度步为 $-\eta \frac{\hat{m}_1}{\sqrt{\hat{v}_1}} = -0.1 \times \frac{-5.0}{\sqrt{25.0}} = -0.1 \times (-1.0) = +0.1$；
   权重衰减收缩项为 $(1 - \eta\lambda)\theta_0 = (1 - 0.1 \times 0.1) \times 10.0 = 0.99 \times 10.0 = 9.9$；
   合并得 **$\theta_1 = 9.9 + 0.1 = 10.0$**。

</details>

**思考与小练 2**：在余弦退火调度器（无预热 $T_w = 0$）中，设最大训练步数 $T_{\max} = 1000$，初始最高学习率 $\eta_{\max} = 10^{-3}$，末尾最低学习率 $\eta_{\min} = 10^{-5}$。请手算在（1）训练刚好过半 $t = 500$ 步、（2）训练四分之一 $t = 250$ 步时的学习率数值。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：直接把 $\frac{500}{1000}\pi = \frac{\pi}{2}$（$\cos = 0$）和 $\frac{250}{1000}\pi = \frac{\pi}{4}$（$\cos = \frac{\sqrt{2}}{2} \approx 0.7071$）代入余弦公式。

**完整解答**：

1. **半程点 $t = 500$**：$\cos(\frac{500}{1000}\pi) = \cos(\frac{\pi}{2}) = 0$，恰取最高与最低的正中间算术均值：

   $$
   \eta_{500} = 10^{-5} + \frac{1}{2}(10^{-3} - 10^{-5})(1 + 0) = \frac{100 + 1}{2} \times 10^{-5} = \mathbf{5.05 \times 10^{-4}}
   $$

2. **四分之一程 $t = 250$**：$\cos(\frac{\pi}{4}) = \frac{\sqrt{2}}{2} \approx 0.7071$：

   $$
   \eta_{250} = 10^{-5} + 0.5 \times 9.9 \times 10^{-4} \times (1 + 0.7071) \approx 10^{-5} + 8.45 \times 10^{-4} = \mathbf{8.55 \times 10^{-4}}
   $$

</details>

**思考与小练 3**：观察 Adam 的更新量 $\Delta\theta_t = -\eta \frac{\hat{m}_t}{\sqrt{\hat{v}_t} + \epsilon}$（忽略微小的 $\epsilon$）：如果我们把损失函数 $\mathcal{L}(\theta)$ 整体乘上一个正常数 $c = 100$（变成 $100 \mathcal{L}(\theta)$，所有梯度 $g_t$ 全部放大 $100$ 倍），请问普通 SGD 和 Adam 的单步参数更新量 $\Delta\theta_t$ 分别会变成原来的多少倍？这体现了 Adam 的什么性质？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：把 $g_t \leftarrow 100 g_t$ 同时代进分子 $\hat{m}_t$ 和分母 $\sqrt{\hat{v}_t}$ 约分。

**完整解答**：

- **普通 SGD**：$\Delta\theta_t = -\eta (100 g_t)$，更新步长直接**放大 $100$ 倍**；
- **Adam（$\epsilon \to 0$）**：所有历史梯度乘 $c = 100$ 后，线性分子 $\hat{m}_t$ 乘上 $100$，二阶平方矩 $\hat{v}_t$ 乘上 $100^2 = 10000$，开根号后分母 $\sqrt{\hat{v}_t}$ **也乘上 $100$**。分子分母的 $100$ 约消，$\Delta\theta_t$ **变成原来的 $1$ 倍（保持不变）**。
这体现了 Adam 的**梯度重缩放不变性（Scale Invariance to Gradients）**——无论损失函数乘什么正比例系数，或者不同网络层的梯度模长相差多少倍，Adam 都能把每维单步更新幅度稳定在学习率 $\eta$ 的量级附近。

</details>
