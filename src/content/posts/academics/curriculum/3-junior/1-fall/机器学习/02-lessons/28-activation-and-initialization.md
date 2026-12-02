---
title: "第二十六讲 · 激活函数演进与保持方差稳定的权重初始化（Xavier 与 Kaiming）"
description: "剖析 Sigmoid 梯度消失与非零中心锯齿更新缺陷，梳理 ReLU/Dead ReLU/GELU 家族，并从跨层方差守恒严格推导 Xavier 与 Kaiming 初始化公式"
date: 2026-08-23
updated: 2026-12-03
tags: ["AI", "数学"]
---

2010 年以前，堆一个 8 层不含特殊技巧的普通前馈神经网络，开始训练后常会发生两件事之一：要么前两轮损失不动、浅层权重梯度全是 `0.000000`（激活/梯度消失）；要么第一轮还没跑完就跳出 `NaN`（激活/梯度爆炸）。

黄雷老师在《基础模块》课件开篇指出了训练深层网络的核心要求：**“Control the distribution（控制每一层隐藏激活与反向梯度的数值分布尺度）”**。守住这条线的头两道关卡，一是把处处衰减梯度的饱和激活函数换成非饱和激活家族（ReLU / GELU），二是在开始训练前，用统计方差传播算准每层初始权重的标准差（**Xavier 与 Kaiming 初始化**）。这一讲完整覆盖 **2025 秋期末简答第 5(1)(2)(3) 问原题**，把激活函数的锯齿更新现象和方差守恒公式一步步推出来。

---

## 一、激活函数演进：从 Sigmoid 三大缺陷到 ReLU 与 GELU

我们在第九讲已经证过：没有非线性激活函数，任意深度的线性层连乘都会坍缩成单个矩阵 $W_{\text{eff}} = W_L \cdots W_1$（真题 5(1) 问）。接下来要问：**同样是提供非线性，为什么现代深层网络的主干隐藏层普遍用 ReLU 和 GELU 替代了早期的 Sigmoid？**

### 1. Sigmoid 的三个缺陷（含课件重点“非零中心锯齿路径”）

回顾 $\sigma(x) = \frac{1}{1 + e^{-x}}$ 及其自表示导数 $\sigma'(x) = \sigma(x)(1 - \sigma(x))$（真题 5(2) 问）：

1. **双侧饱和引发深层梯度消失**：当净输入绝对值较大（如 $x > 5$ 或 $x < -5$）落入两端平坦饱和区时，$\sigma(x) \to 1$ 或 $0$，导数 $\sigma'(x) \to 0$；**即使在中心点 $x = 0$ 处，导数峰值也只有 $\sigma'(0) = 0.5 \times 0.5 = 0.25$**。反向传播每穿过一层 Sigmoid 至少打二五折，连过 10 层就是 $0.25^{10} < 10^{-6}$，浅层参数收不到有效梯度。
2. **输出恒正、非零中心（Not Zero-centered）引发权重梯度同号锯齿震荡**：
   黄雷老师课件（引自 CS231n）专门分析了这一现象：因为上一层 Sigmoid 的激活输出向量 $a = [a_1, \dots, a_d]^\top \in (0, 1)^d$ **所有分量恒严格为正数（$a_i > 0$）**。考察下一层某个神经元净输入 $z = \sum_{i=1}^d w_i a_i + b$ 对自身权重向量的梯度：

   $$
   \frac{\partial \mathcal{L}}{\partial w_i} = \underbrace{\frac{\partial \mathcal{L}}{\partial z}}_{\text{同一个标量 }\delta} \cdot \underbrace{a_i}_{> 0\ \forall i}
   $$

   对于同一个神经元手里的全部 $d$ 个权重 $w_1, \dots, w_d$，因为所有 $a_i > 0$，**当 $\delta > 0$ 时全体权重梯度全为正（集体同时减小）；当 $\delta < 0$ 时全体权重梯度全为负（集体同时增大）**。假如真实最优权重需要“把 $w_1$ 调大、同时把 $w_2$ 调小”（第四象限方向），单步更新无法走出正负混合方向，只能在第一象限和第三象限之间走低效的 **Z 字锯齿折线（Zig-zag Path）**。
3. **超越函数 $\exp(-x)$ 计算开销较高**。

（升级一步的 **$\tanh(x) \in (-1, 1)$** 把输出修成了**零中心**，消除了第 2 条同号锯齿缺陷，且原点最大导数提到了 $1$；但它依然存在两端饱和导数归零的第 1 条缺陷。）

### 2. ReLU 及其变体家族（真题 三-5(3) 原题要点）

2012 年 AlexNet 采用的**整流线性单元（Rectified Linear Unit, ReLU）**定义为：

$$
\mathrm{ReLU}(x) = \max(0, x) = \begin{cases} x, & x > 0 \\ 0, & x \le 0 \end{cases}, \qquad \mathrm{ReLU}'(x) = \begin{cases} 1, & x > 0 \\ 0, & x < 0 \end{cases}
$$

（在折点 $x = 0$ 处次梯度常约定取 $0$。）**相比于 Sigmoid，ReLU 在解决深层梯度消失及加速训练上的优势（真题 3 分要点）**：

- **正半轴不饱和，导数恒等于 $1$**：只要神经元处于激活态（$x > 0$），反向传播经过它时局部导数恒为 $1$，误差梯度可以跨多层顺畅回传而不发生连乘衰减；
- **计算速度快**：只需一次阈值比较，无指数与除法运算，在深层视觉网络上收敛速度显著快于 Sigmoid / Tanh；
- **具有激活稀疏性**。

ReLU 的局限在于输出非零中心，以及 **Dead ReLU（神经元永久死亡）问题**——如果在某步过大的学习率冲击（或不当的负偏置初始化）下，某个神经元的权重更新幅度过大，使得**训练集中全部样本**算出来的净输入都掉进了负半轴 $w^\top x + b < 0$，那么它的前向输出恒为 $0$，反向流经它的梯度也恒为 $0$，后续迭代再也无法恢复激活。

常见改进版本包括：

- **Leaky ReLU / PReLU**：给负半轴留一条微小斜率 $f(x) = \max(\alpha x, x)$（Leaky ReLU 固定 $\alpha = 0.01$，PReLU 把 $\alpha$ 当可学习参数），保证 $x < 0$ 时仍有非零梯度 $\alpha$；
- **ELU**：负半轴用平滑指数 $\alpha(e^x - 1)$，使激活均值靠近零中心；
- **GELU（高斯误差线性单元，BERT / GPT / ViT 等 Transformer 常用）**：按输入大于正态随机变量的累积概率 $\Phi(x)$ 做平滑软门控：$\mathrm{GELU}(x) = x \cdot \Phi(x)$，处处光滑可导（现代 Llama 等大模型在 FFN 中常使用带门控乘积的 **SwiGLU**）。

---

## 二、为什么随机初始化方差偏离一点，50 层网络就会失稳

如果直接拿标准正态分布 $W_{ij} \sim \mathcal{N}(0, 1^2)$ 随机初始化深层网络会怎样？

算一笔跨层方差账就能看清。考察无偏置（$b=0$ 初始化）的一层线性映射 $z_j = \sum_{i=1}^{n_{\text{in}}} w_{ij} x_i$（其中 $n_{\text{in}}$ 为该层输入扇入维度 `fan_in`）。假设各输入分量 $x_i$ 相互独立、零均值 $\mathbb{E}[x_i] = 0$、同方差 $\mathrm{Var}(x)$；权重 $w_{ij}$ 相互独立且与 $x_i$ 独立、零均值 $\mathbb{E}[w_{ij}] = 0$、同方差 $\mathrm{Var}(W)$。

利用独立零均值乘积方差公式 $\mathrm{Var}(w x) = \mathbb{E}[w^2 x^2] - (\mathbb{E}[w]\mathbb{E}[x])^2 = \mathbb{E}[w^2]\mathbb{E}[x^2] = \mathrm{Var}(W)\mathrm{Var}(x)$，把 $n_{\text{in}}$ 项独立同分布乘积加起来，得到**跨层方差放大方程**：

$$
\mathrm{Var}(z_j) = \sum_{i=1}^{n_{\text{in}}} \mathrm{Var}(w_{ij} x_i) = n_{\text{in}} \cdot \mathrm{Var}(W) \cdot \mathrm{Var}(x)
$$

假设每层宽度是 $n_{\text{in}} = 500$：

- 如果用标准正态 $\mathrm{Var}(W) = 1$：仅过 1 层方差就放大 $500$ 倍，过 30 层变成 $500^{30} \approx 10^{81}$，直接溢出为 `NaN`（若接 Sigmoid/Tanh 则第 1 层神经元净输入全部落入极端饱和区）；
- 如果设得过小 $\sigma_W = 0.01 \implies \mathrm{Var}(W) = 0.0001$：每过 1 层方差乘以 $500 \times 0.0001 = 0.05$，连过 20 层方差缩成 $0.05^{20} \approx 10^{-26}$，深层激活与反向权重梯度全部趋于 $0$。

因此**权重初始化的目标是合理设定 $\mathrm{Var}(W)$，让信号在前向传播和反向传播过程中各层方差保持稳定（放大比例为 $1$）**。

---

## 三、推导 Xavier（Glorot）初始化与 Kaiming（He）初始化

### 1. Xavier / Glorot 初始化（2010，针对线性 / Tanh / Sigmoid 等近似零中心对称激活）

当激活函数在原点附近近似恒等线性（如 $\tanh(0) = 0,\ \tanh'(0) = 1$，小信号下 $a \approx z \implies \mathrm{Var}(a_l) \approx \mathrm{Var}(z_l)$）时：

- **保持前向激活方差稳定**（$\mathrm{Var}(z_l) = \mathrm{Var}(x_{l-1})$）：令 $n_{\text{in}} \mathrm{Var}(W) = 1 \implies \mathrm{Var}(W) = \frac{1}{n_{\text{in}}}$（单看前向也称 LeCun 初始化）；
- **保持反向梯度方差稳定**：反向传播 $\delta_{l-1} = W^\top \delta_l$ 是把后一层的 **$n_{\text{out}}$**（扇出维度 `fan_out`）个梯度加回来，$\mathrm{Var}(\delta_{l-1}) = n_{\text{out}} \mathrm{Var}(W) \mathrm{Var}(\delta_l)$，令 $n_{\text{out}} \mathrm{Var}(W) = 1 \implies \mathrm{Var}(W) = \frac{1}{n_{\text{out}}}$。

当 $n_{\text{in}} \ne n_{\text{out}}$ 时，Glorot 和 Bengio 取调和平均折中，得到 **Xavier 初始化方差条件**：

$$
\mathrm{Var}(W) = \frac{2}{n_{\text{in}} + n_{\text{out}}}
$$

落地到两种采样分布（均匀分布 $U[-a, a]$ 的方差为 $\mathrm{Var}(U) = \frac{(2a)^2}{12} = \frac{a^2}{3}$，令 $\frac{a^2}{3} = \frac{2}{n_{\text{in}} + n_{\text{out}}}$ 反解出 $a$，根号里的 **$6$** 就是 $2 \times 3$ 乘出来的）：

- **Xavier 正态分布**：$W_{ij} \sim \mathcal{N}\!\left(0,\ \sigma^2 = \frac{2}{n_{\text{in}} + n_{\text{out}}}\right)$；
- **Xavier 均匀分布**：$W_{ij} \sim U\!\left[-\sqrt{\frac{6}{n_{\text{in}} + n_{\text{out}}}},\ +\sqrt{\frac{6}{n_{\text{in}} + n_{\text{out}}}}\right]$。

### 2. Kaiming / He 初始化（2015，针对 ReLU 砍半效应）

为什么把 Xavier 初始化直接用于 30 层深的 **ReLU** 网络，信号依然会逐层衰减？
原因在于 **ReLU 把所有小于 $0$ 的负半轴净输入截成了 $0$**。

设上一层净输入 $z_{l-1}$ 服从关于 $0$ 对称的零均值分布，经过激活 $x_l = \max(0, z_{l-1})$ 后，负半轴归零，二阶矩恰好减半：

$$
\mathbb{E}[x_l^2] = \mathbb{E}\big[\max(0, z_{l-1})^2\big] = \frac{1}{2} \mathbb{E}[z_{l-1}^2] = \frac{1}{2} \mathrm{Var}(z_{l-1})
$$

下一层净输入 $z_l = \sum_{i=1}^{n_{\text{in}}} w_{l,i} x_{l,i}$ 因 $\mathbb{E}[w_{l,i}] = 0$ 依然满足零均值 $\mathbb{E}[z_l] = 0$，其方差为 $\mathrm{Var}(z_l) = \mathbb{E}[z_l^2] = n_{\text{in}} \mathrm{Var}(W_l) \mathbb{E}[x_l^2]$。代入 $\mathbb{E}[x_l^2] = \frac{1}{2}\mathrm{Var}(z_{l-1})$：

$$
\mathrm{Var}(z_l) = n_{\text{in}} \cdot \mathrm{Var}(W_l) \cdot \left(\frac{1}{2}\mathrm{Var}(z_{l-1})\right) = \frac{1}{2} n_{\text{in}} \mathrm{Var}(W_l)\, \mathrm{Var}(z_{l-1})
$$

如果按 Xavier 取 $\mathrm{Var}(W) = \frac{1}{n_{\text{in}}}$，每过一层 ReLU 方差就减半乘以 $\frac{1}{2}$，$30$ 层后缩成 $2^{-30} \approx 10^{-9}$。为了抵消 ReLU 截掉的一半能量，必须把权重方差**翻倍为 $\frac{2}{n_{\text{in}}}$**——这就是现代 ReLU / CNN 网络默认的 **Kaiming（He）初始化**：

$$
\mathrm{Var}(W) = \frac{2}{n_{\text{in}}} \implies \text{正态: }\mathcal{N}\!\left(0,\ \frac{2}{n_{\text{in}}}\right),\qquad \text{均匀: }U\!\left[-\sqrt{\frac{6}{n_{\text{in}}}},\ +\sqrt{\frac{6}{n_{\text{in}}}}\right]
$$

（注：对于卷积层 $(C_{\text{out}}, C_{\text{in}}, K_h, K_w)$，每个输出像素由 $C_{\text{in}} \times K_h \times K_w$ 个乘积相加而成，因此卷积层的扇入维度 **`fan_in` 等于 $n_{\text{in}} = C_{\text{in}} K_h K_w$**；此外在循环网络 $W_{hh}$ 中常使用满足 $W^\top W = I$ 所有奇异值恒为 $1$ 的**正交初始化 Orthogonal Initialization**。）

---

## 四、实战引导题

**思考与小练 1**：设某全连接隐藏层输入维度 $n_{\text{in}} = 600$，输出维度 $n_{\text{out}} = 200$。
（1）若后接 $\tanh$ 激活函数采用 **Xavier 均匀分布初始化** $U[-a, a]$，求边界 $a$ 的数值；
（2）若后接 $\mathrm{ReLU}$ 激活函数采用 **Kaiming（fan_in 模式）正态分布初始化** $\mathcal{N}(0, \sigma^2)$，求标准差 $\sigma$ 的数值。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：（1）套 $a = \sqrt{\frac{6}{600 + 200}}$；（2）套 $\sigma = \sqrt{\frac{2}{600}}$。

**完整解答**：

1. **Xavier 均匀分布边界 $a$**：

   $$
   a = \sqrt{\frac{6}{n_{\text{in}} + n_{\text{out}}}} = \sqrt{\frac{6}{600 + 200}} = \sqrt{\frac{6}{800}} = \sqrt{\frac{3}{400}} = \frac{\sqrt{3}}{20} \approx \mathbf{0.0866}
   $$

2. **Kaiming 正态分布标准差 $\sigma$**：

   $$
   \sigma = \sqrt{\frac{2}{n_{\text{in}}}} = \sqrt{\frac{2}{600}} = \sqrt{\frac{1}{300}} = \frac{1}{10\sqrt{3}} \approx \mathbf{0.0577}
   $$

</details>

**思考与小练 2**：如果网络采用的是带负斜率的 **Leaky ReLU** 激活函数 $f(z) = \max(\alpha z, z)\ (\alpha \ge 0)$，试推导保持前向方差跨层守恒 $\mathrm{Var}(z_l) = \mathrm{Var}(z_{l-1})$ 所需的广义 Kaiming 权重方差公式 $\mathrm{Var}(W)$（关于 $n_{\text{in}}$ 和 $\alpha$ 的函数），并代入 $\alpha = 0$（普通 ReLU）和 $\alpha = 1$（纯线性）验证两端边界。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：对称零均值分布 $z_{l-1}$ 在正半轴贡献 $\frac{1}{2}\mathrm{Var}(z_{l-1})$，在负半轴乘上 $\alpha$ 平方后贡献 $\frac{1}{2}\alpha^2 \mathrm{Var}(z_{l-1})$，加起来令 $n_{\text{in}}\mathrm{Var}(W)$ 倍乘积等于 $1$。

**完整解答**：

因 $z_{l-1}$ 分布关于 $0$ 对称：

$$
\mathbb{E}[x_l^2] = \int_0^{+\infty} z^2 p(z)\,\mathrm{d}z + \int_{-\infty}^0 (\alpha z)^2 p(z)\,\mathrm{d}z = \frac{1}{2}\mathrm{Var}(z_{l-1}) + \frac{\alpha^2}{2}\mathrm{Var}(z_{l-1}) = \frac{1 + \alpha^2}{2} \mathrm{Var}(z_{l-1})
$$

代入 $\mathrm{Var}(z_l) = n_{\text{in}} \mathrm{Var}(W) \mathbb{E}[x_l^2] = n_{\text{in}} \mathrm{Var}(W) \frac{1 + \alpha^2}{2} \mathrm{Var}(z_{l-1})$，令放大倍数为 $1$，即得广义公式：

$$
\mathrm{Var}(W) = \frac{2}{(1 + \alpha^2)\, n_{\text{in}}}
$$

**双端点自检**：代入 $\alpha = 0$ 得 $\frac{2}{n_{\text{in}}}$（标准 ReLU Kaiming 公式）；代入 $\alpha = 1$ 得 $\frac{2}{2 n_{\text{in}}} = \frac{1}{n_{\text{in}}}$（纯线性前向方差公式）。

</details>

**思考与小练 3**：某同学写了一个 $3 \times 3$ 二维卷积层 `Conv2d(in_channels=64, out_channels=128, kernel_size=3)` 后接 ReLU，手写 Kaiming 正态初始化时误把 `fan_in` 代成了输入通道数 $64$（即设 $\mathrm{Var}(W) = \frac{2}{64}$），请问经过这一层卷积+ReLU 后，激活方差实际上被放大了多少倍？正确的标准差 $\sigma$ 应该是多少？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：卷积层每个输出像素是由 $64 \times 3 \times 3 = 576$ 个独立乘积加出来的。

**完整解答**：

1. 卷积层的真实扇入维度是 $n_{\text{in}} = C_{\text{in}} \times K_h \times K_w = 64 \times 3 \times 3 = 576$。若误取 $\mathrm{Var}(W) = \frac{2}{64}$，单层方差放大倍数为 $\frac{1}{2} \times 576 \times \frac{2}{64} = \frac{576}{64} = \mathbf{9}$ **倍**（连过 10 层就会放大 $9^{10} \approx 3.5 \times 10^9$ 倍导致溢出）；
2. 正确的 Kaiming 正态标准差应为 $\sigma = \sqrt{\frac{2}{576}} = \frac{1}{\sqrt{288}} = \frac{1}{12\sqrt{2}} \approx \mathbf{0.0417}$。

</details>
