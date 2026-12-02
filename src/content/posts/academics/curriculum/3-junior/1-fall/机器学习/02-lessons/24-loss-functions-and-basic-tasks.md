---
title: "第二十二讲 · 损失函数设计、概率统计根源与基础自编码器"
description: "以极大似然与 KL 散度统一推导多分类 Softmax+CE、Log-Sum-Exp 数值稳定技巧、温度系数 T、多标签 BCE、回归 L2/L1/Huber 损失及自编码器重构"
date: 2026-08-23
updated: 2026-12-03
tags: ["AI", "数学"]
---

搭好网络主干之后，初学者常在最后一步“输出层配什么激活函数、选什么损失函数”上踩坑：有人在 PyTorch 的 `nn.CrossEntropyLoss` 前面多套了一层 `Softmax` 导致训练难以收敛；有人做“一张图同时打多个属性标签”时错用多分类 Softmax 把准确率卡死；还有人在含大量离群噪点的回归数据上只用均方误差（MSE）被异常点拽偏。

黄雷老师在《损失函数》与《自编码器》两讲课件中给出了清晰的设计主线：**输出层激活与损失函数是由“目标变量条件概率分布的极大似然估计（MLE）”共同决定的配套组合**。这一讲我们把信息论交叉熵、数值防溢出技巧、**2025 秋期末简答第 5(5) 问的温度系数 $T$**、分类与回归五大损失选型，以及无监督重构自编码器（AE）一次理清。

---

## 一、信息论桥梁：为什么最小化交叉熵等价于极大似然与最小化 KL 散度

设样本 $x$ 的真实条件标签分布为 $p(y \mid x)$，神经网络参数 $\theta$ 预测出的条件分布为 $q_\theta(y \mid x)$。回顾课件的信息论度量（对离散分布求和）：

1. **真实分布自身的香农熵**：$H(p) = -\sum_y p(y) \ln p(y)$（与模型参数 $\theta$ 无关的客观常数）；
2. **真实分布与预测分布之间的交叉熵（Cross-Entropy）**：

   $$
   H(p, q_\theta) = -\sum_{y} p(y) \ln q_\theta(y)
   $$

3. **KL 散度（相对熵）**：衡量用预测分布 $q_\theta$ 近似真实分布 $p$ 的差异：

   $$
   D_{\mathrm{KL}}(p \parallel q_\theta) = \sum_{y} p(y) \ln \frac{p(y)}{q_\theta(y)} = \underbrace{-\sum_{y} p(y) \ln q_\theta(y)}_{H(p, q_\theta)} - \underbrace{\left(-\sum_{y} p(y) \ln p(y)\right)}_{H(p),\ \text{与 }\theta\text{ 无关}}
   $$

看最右边这个等式 $H(p, q_\theta) = H(p) + D_{\mathrm{KL}}(p \parallel q_\theta)$。因为第一项 $H(p)$ 不含可学习参数 $\theta$，所以在优化参数 $\theta$ 时：**最小化交叉熵损失 $\min_\theta H(p, q_\theta)$ 等价于最小化预测分布与真实分布的 KL 散度 $\min_\theta D_{\mathrm{KL}}(p \parallel q_\theta)$**。
当训练标签是确定性的单类别真值 $y = c^*$ 时，经验真实分布是 **one-hot 分布**（仅 $p(c^*) = 1$，其余 $C-1$ 项全为 $0$），代入交叉熵只剩一项：$H(p, q_\theta) = -\ln q_\theta(c^* \mid x)$——这恰是第四讲的**负对数似然（Negative Log-Likelihood, NLL）**。

---

## 二、分类任务：多分类（Softmax+CE）、数值稳定技巧与多标签（Sigmoid+BCE）

### 1. 互斥单标签多分类：裸 Logits + Softmax + 负对数似然

当 $C$ 个类别互斥（一张手写数字图只能是 `0~9` 中的唯一一个，服从 Categorical 分布）时，网络最后一层线性层直接输出实数向量 $z = [z_1, \dots, z_C]^\top \in \mathbb{R}^C$（称为 **Logits**，**不加激活函数**），通过 Softmax 映射为和为 $1$ 的正概率分布，再取真类 $y \in \{1,\dots,C\}$ 处的负对数：

$$
\hat{p}_k = \frac{e^{z_k}}{\sum_{j=1}^{C} e^{z_j}}, \qquad \ell_{\text{CE}}(z, y) = -\ln \hat{p}_y = -z_y + \ln \sum_{j=1}^{C} e^{z_j}
$$

**一步三分类手算体验**：设三类输出 Logits 为 $z = [2.0,\ 1.0,\ 0.0]^\top$，真实类别为第 1 类（$y = 1$）。
算指数：$e^2 \approx 7.389,\ e^1 \approx 2.718,\ e^0 = 1.000$，分母总和 $= 11.107$；预测概率 $\hat{p} \approx [0.665,\ 0.245,\ 0.090]^\top$；单样本交叉熵损失 $\ell = -\ln(0.665) \approx \mathbf{0.408}$（启动训练第 1 步常做的 **Sanity Check**：随机均匀初始化的 $C$ 分类网络，初始第 1 步 Loss 应当在 $-\ln(1/C) = \ln C$ 附近，如 10 分类约为 $\ln 10 \approx 2.302$）。

### 2. Log-Sum-Exp 平移不变性与防溢出实现

如果网络某步输出了 $z = [1000,\ 999,\ 998]^\top$，直接算 $e^{1000}$ 在 32 位浮点数（上限约 $e^{88.7} \approx 3.4 \times 10^{38}$）里会直接上溢成 `inf`，`inf / inf` 变成 `NaN` 导致训练中断。

利用 **Softmax 对常数平移不变** 的代数性质：令最大值 $M = \max_{1 \le j \le C} z_j$，给分子分母同乘 $e^{-M}$（等价于每个 Logit 先减去最大值 $M$，使最大的指数变成安全的 $e^0 = 1$，其余全在 $(0, 1]$ 内不会上溢）：

$$
\frac{e^{z_k - M}}{\sum_{j=1}^{C} e^{z_j - M}} = \frac{e^{z_k}}{e^M \sum_j e^{z_j - M}} = \frac{e^{z_k}}{\sum_{j=1}^{C} e^{z_j}}, \qquad \ell_{\text{CE}}(z, y) = -z_y + M + \ln \sum_{j=1}^{C} e^{z_j - M}
$$

为了保证数值稳定性，PyTorch 的 **`nn.CrossEntropyLoss()` 内部已经合并内置了 `LogSoftmax` + `NLLLoss`**。因此喂给 `CrossEntropyLoss` 的必须是**未经过 Softmax 的裸 Logits**（如果自己先调了一次 `F.softmax(z)` 再喂进去，等于重复套了两层 Softmax，导致梯度饱和难以训练）。

### 3. 温度系数 $T$ 如何控制 Softmax 尖锐度（2025 秋期末 三-5(5) 原题）

在知识蒸馏与大模型采样中，常在指数上引入正的**温度系数 $T > 0$**：

$$
\mathrm{Softmax}_T(z_i) = \frac{\exp(z_i / T)}{\sum_{j=1}^{C} \exp(z_j / T)}
$$

温度 $T$ 对输出分布**尖锐度（Sharpness / 熵）**的控制规律如下：

- **当温度降低 $T \to 0^+$（低温冷却）**：原始得分微小的差距被除以 $T$ 放大，最大得分项占据几乎全部指数权重，输出概率分布变得**尖锐（低熵、高置信度）**，极限情况下退化为非 $0$ 即 $1$ 的 **one-hot 硬最大值（argmax）分布**；
- **当温度升高 $T \to +\infty$（高温加热）**：所有 $z_j / T \to 0 \implies \exp(z_j / T) \to 1$，各类别得分差异被抹平，输出概率分布变得**平坦柔和（高熵）**，极限情况下退化为每个类别均为 $\frac{1}{C}$ 的**均匀分布**（$T = 1$ 时即为标准 Softmax）。

### 4. 二分类与多标签分类：独立 Sigmoid + 二元交叉熵（BCE）

- **标准二分类**：只需输出 **1 个标量 Logit $z \in \mathbb{R}$**，套 Sigmoid 得正类概率 $\hat{p} = \sigma(z)$，配数值稳定版 `BCEWithLogitsLoss`：$\ell(z, y) = \max(z, 0) - z y + \ln(1 + e^{-\lvert z \rvert})$；
- **多标签分类（Multi-label Classification）**：例如给一首歌同时打上“摇滚、欢快、英文”多个非互斥标签（标签向量 $y \in \{0, 1\}^K$ 可能同时有多个 $1$，也可能全为 $0$）。此时**不能用 Softmax**（Softmax 强迫所有类概率和为 $1$），应当将其视为 **$K$ 个相互独立的二分类伯努利分布**，输出 $K$ 个 Logits 各自独立过 **Sigmoid**，将 $K$ 项二元交叉熵相加：$\mathcal{L} = -\sum_{k=1}^K \big[y_k \ln \sigma(z_k) + (1 - y_k)\ln(1 - \sigma(z_k))\big]$。

---

## 三、回归任务损失对比（$L_2$ vs $L_1$ vs Smooth $L_1$ / Huber）与基础自编码器

当目标 $y \in \mathbb{R}$ 为连续实数时，输出层**不加有界激活函数**（保持纯线性输出 $\hat{y} = w^\top h + b \in (-\infty, +\infty)$）。记预测残差 $r = \hat{y} - y$，三种主流回归损失对比如下：

| 损失函数 | 公式定义 | 对应噪声概率假设 | 对预测值求导 $\frac{\partial \ell}{\partial \hat{y}}$ | 优缺点与适用场景 |
| --- | --- | --- | --- | --- |
| **$L_2$ 损失（MSE）** | $\frac{1}{2}(\hat{y} - y)^2$ | **高斯分布噪声** $\mathcal{N}(\hat{y}, \sigma^2)$ | $\hat{y} - y$（随误差增大线性膨胀；靠近 $0$ 时自动变小收敛稳） | 处处光滑易优化；但平方项会把**离群异常点（Outliers）**损失放大，梯度易受异常点干扰 |
| **$L_1$ 损失（MAE）** | $\lvert \hat{y} - y \rvert$ | **拉普拉斯分布噪声** $\mathrm{Laplace}(\hat{y}, b)$ | $\mathrm{sign}(\hat{y} - y) \in \{-1, +1\}$（梯度幅值恒为 $1$） | **对异常离群值鲁棒**（对应条件中位数估计）；但在 $r=0$ 处不可导，接近最优解时恒定步长易产生小幅震荡 |
| **Huber / Smooth $L_1$** | $\begin{cases} \frac{1}{2\delta}r^2, & \lvert r \rvert < \delta \\ \lvert r \rvert - \frac{1}{2}\delta, & \lvert r \rvert \ge \delta \end{cases}$ | 高斯核心 + 拉普拉斯重尾 | $\lvert r \rvert < \delta$ 时为线性 $\frac{r}{\delta}$；$\lvert r \rvert \ge \delta$ 时截断为 $\pm 1$ | **兼顾两者优点**：大误差处线性增长防离群梯度爆炸，零点附近抛物线光滑收敛（目标检测边框回归常用） |

### 无监督重构：自编码器（Autoencoder, AE）

如果没有外部人工标签 $y$，直接**拿输入 $x \in \mathbb{R}^d$ 自身充当重构目标**，让网络先通过编码器 $h = f_\phi(x) \in \mathbb{R}^p$ 把高维数据压缩到窄**瓶颈层（Bottleneck，$p < d$）**，再通过解码器 $\hat{x} = g_\theta(h) \in \mathbb{R}^d$ 复原，最小化重构损失 $\mathcal{L}_{\text{AE}} = \frac{1}{N}\sum_{i=1}^N \lVert x_i - g_\theta(f_\phi(x_i)) \rVert_2^2$——这就是黄雷老师课件介绍的**欠完备自编码器（Undercomplete Autoencoder）**。

- 如果编码器和解码器都是**不加非线性激活的纯线性矩阵**，最小化 MSE 重构误差学出来的 $p$ 维隐藏子空间**与第 13 讲的无监督 PCA 主成分子空间等价**；换上多层非线性编码/解码器后，AE 就成为非线性降维模型；
- 若隐藏层宽度 $p \ge d$（过完备），网络容易直接学出恒等映射 $\hat{x} = x$；此时可对隐藏激活加 $L_1$ 惩罚构成**稀疏自编码器**，或先把输入图片加噪变成 $\tilde{x} = x + \epsilon$ 喂入、强迫输出复原**干净原图 $x$**（即 $\lVert x - g_\theta(f_\phi(\tilde{x})) \rVert_2^2$），构成**去噪自编码器（Denoising Autoencoder, DAE）**。

---

## 四、实战引导题

**思考与小练 1**：给定二分类 Logits 为 $[z_1, z_2]$（套 2 类 Softmax + 交叉熵）与单输出 Logit $z$（套 Sigmoid + 二元交叉熵）。试从代数上严格证明：**令 $z = z_1 - z_2$ 时，两类 Softmax 算出的第 1 类概率严格等于单输出 Sigmoid 算出的概率 $\sigma(z_1 - z_2)$**。这说明二分类写 2 个输出头相比写 1 个输出头有什么冗余？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：给两类 Softmax 分式 $\frac{e^{z_1}}{e^{z_1} + e^{z_2}}$ 的分子和分母同时乘上 $e^{-z_1}$。

**完整解答**：

直接作分式恒等变形：

$$
P(y = 1 \mid x) = \frac{e^{z_1}}{e^{z_1} + e^{z_2}} = \frac{e^{z_1} \cdot e^{-z_1}}{(e^{z_1} + e^{z_2}) \cdot e^{-z_1}} = \frac{1}{1 + e^{-(z_1 - z_2)}} = \sigma(z_1 - z_2)
$$

若 $z_1 = w_1^\top h + b_1,\ z_2 = w_2^\top h + b_2$，则预测结果**只取决于两组权重之差** $w = w_1 - w_2$ 与 $b = b_1 - b_2$。双头写法多出了一倍冗余自由度（给 $w_1, w_2$ 同时加上任意向量 $u$ 预测概率保持不变）。

</details>

**思考与小练 2**：设固定两类 Logits 为 $z = [2.0,\ 0.0]^\top$。请分别手算在三种不同温度系数 **（1）$T = 2.0$**、**（2）$T = 1.0$**、**（3）$T = 0.5$** 下带温度 Softmax 输出的概率向量 $[p_1, p_2]^\top$（保留三位小数，已知 $e \approx 2.718,\ e^2 \approx 7.389,\ e^4 \approx 54.598$）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：分别算 $z / T$ 得到 $[1, 0]$、$[2, 0]$、$[4, 0]$，再代入 $\frac{e^{\Delta}}{e^{\Delta} + 1}$。

**完整解答**：

1. **高温 $T = 2.0$**：$z / T = [1.0,\ 0.0]^\top \implies p_1 = \frac{e^1}{e^1 + 1} \approx \frac{2.718}{3.718} \approx \mathbf{0.731}$，$p_2 \approx \mathbf{0.269}$（分布较平缓）；
2. **常温 $T = 1.0$**：$z / T = [2.0,\ 0.0]^\top \implies p_1 = \frac{e^2}{e^2 + 1} \approx \frac{7.389}{8.389} \approx \mathbf{0.881}$，$p_2 \approx \mathbf{0.119}$；
3. **低温 $T = 0.5$**：$z / T = [4.0,\ 0.0]^\top \implies p_1 = \frac{e^4}{e^4 + 1} \approx \frac{54.598}{55.598} \approx \mathbf{0.982}$，$p_2 \approx \mathbf{0.018}$（分布变尖锐，逼近 $[1, 0]$）。

</details>

**思考与小练 3**：设某回归批次有 3 个样本，真实值为 $y = [2,\ 2,\ 100]^\top$（其中第 3 个样本 $100$ 是传感器故障录错的极端离群点），若用一个常数预测值 $\hat{y} = c$ 最小化全批次总损失，请问：
（1）最小化 **$L_2$ 均方误差** $\sum_{i=1}^3 (c - y_i)^2$ 求出的最优预测 $c^*_{L_2}$ 是多少？
（2）最小化 **$L_1$ 绝对误差** $\sum_{i=1}^3 \lvert c - y_i \rvert$ 求出的最优预测 $c^*_{L_1}$ 又是多少？哪一个扛住了离群点污染？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：对 $L_2$ 求导令 $\sum 2(c - y_i) = 0$ 得样本**算术均值**；对 $L_1$ 求次梯度令左右正负号个数平衡得样本**中位数**。

**完整解答**：

1. **$L_2$ 最小解（样本均值）**：
   $c^*_{L_2} = \frac{2 + 2 + 100}{3} = \frac{104}{3} \approx \mathbf{34.67}$——正常值是 $2$，却被单个异常点 $100$ 拉到了 $34.67$；
2. **$L_1$ 最小解（样本中位数）**：
   将 $\{2, 2, 100\}$ 排序，中间第 2 个数是 **$c^*_{L_1} = 2$**（此时总 $L_1$ 损失为 $0 + 0 + 98 = 98$；若把 $c$ 往右挪 $\delta > 0$，左边两个 $2$ 共涨 $+2\delta$，右边 $100$ 只降 $-\delta$，净增 $+\delta > 0$）。即使异常点变成 $10^9$，$L_1$ 最优预测依然停在 **$2$** 上。

</details>
