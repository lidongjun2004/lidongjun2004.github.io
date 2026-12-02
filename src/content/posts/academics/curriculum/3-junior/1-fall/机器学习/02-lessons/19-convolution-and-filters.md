---
title: "第十七讲 · 卷积运算、图像滤波器与多通道卷积层"
description: "从全连接参数灾难引出局部连接与权重共享，手算二维离散滤波、通用步幅填充膨胀尺寸公式、三维多通道卷积参数量以及 1x1 与深度可分离卷积"
date: 2026-08-23
updated: 2026-12-03
tags: ["AI", "数学"]
---

第十五讲小练里我们算过一笔账：把一张 $224 \times 224 \times 3$ 照片拉直喂给只有 $1024$ 个隐藏节点的全连接层，单这一层就要学 **1.54 亿个参数**。其实识别图里的猫耳朵，并不需要拿左上角第 $(1,1)$ 号像素去跟右下角第 $(224,224)$ 号像素算加权关系——图像信息天然具有**局部相关性（Locality）**；而且猫耳朵出现在左上角还是挪到右下角，检测边缘特征用的应当是同一组滤波器——视觉特征天然具有**空间位置无关性（Stationarity）**。

把“**每个神经元只看局部一小块窗口（局部连接）**”和“**整张图所有空间位置共用同一组窗口权重（参数共享）**”结合起来，就构成了**卷积神经网络（CNN）**的核心模块——**卷积层（Convolutional Layer）**。这一讲直接对应 **2025 秋期末简答题第 3(1) 问原题**，我们把卷积与互相关的区别、手工滤波器滑窗手算、通用空间输出尺寸公式，以及**多通道三维卷积可学习参数量**算清楚。

---

## 一、离散卷积 vs 互相关，以及固定手工滤波器的作用

信号与系统课里的标准二维离散**数学卷积（Convolution）** $(I * K)(i, j) = \sum_m \sum_n I(i - m, j - n) K(m, n)$，在滑窗相乘之前要把核矩阵 $K$ 先上下翻转再左右翻转（旋转 $180^\circ$），目的是满足卷积交换律 $I * K = K * I$。

而在 PyTorch、TensorFlow 等深度学习框架的 `Conv2d` 实现里，底层实际执行的是**不翻转核**的**二维互相关（Cross-Correlation）**：把 $K_h \times K_w$ 的窗口直接扣在输入矩阵对应块上，逐元素相乘再求和：

$$
Y(i, j) = (I \star K)(i, j) = \sum_{u=0}^{K_h - 1} \sum_{v=0}^{K_w - 1} I(i + u,\ j + v) \cdot K(u, v) + b
$$

为什么不翻转也叫“卷积层”且不影响表达能力？因为神经网络里的核参数 $K$ 是随机初始化后从数据里学出来的——如果最优数学卷积核是 $W$，不翻转的互相关训练完自然就会学出旋转 $180^\circ$ 后的 $\mathrm{rot180}(W)$，两者一一对应。

在让网络自己学滤波器之前，先看三个传统图像处理里的固定 $3 \times 3$ 核，理解“滤波器 = 局部模板匹配器”的物理意义：

1. **均值平滑核** $\frac{1}{9}\begin{bmatrix}1&1&1\\1&1&1\\1&1&1\end{bmatrix}$：把九宫格灰度求平均，抑制高频噪点但会让边缘变模糊（低通滤波）；
2. **Sobel 垂直边缘检测核** $\begin{bmatrix}-1&0&+1\\-2&0&+2\\-1&0&+1\end{bmatrix}$：右列减左列求水平梯度。滑过颜色均匀的区域时，左右相抵输出为 $0$；一旦滑过“左暗右亮”的垂直边界线，就会输出显著的正响应（转置后即为水平边缘检测核）；
3. **Laplacian 锐化核** $\begin{bmatrix}0&-1&0\\-1&+4&-1\\0&-1&0\end{bmatrix}$（对应第 13 讲四邻域图拉普拉斯算子 $Lf$）：中间像素的 $4$ 倍减去上下左右四个邻居，突出突变点与轮廓。

### 完整二维滑窗手算（$4 \times 4$ 输入配 $3 \times 3$ 核）

设单通道 $4 \times 4$ 输入图像 $I = \begin{bmatrix} 1 & 2 & 0 & 1 \\ 0 & 1 & 2 & 1 \\ 1 & 0 & 1 & 0 \\ 2 & 1 & 0 & 1 \end{bmatrix}$，互相关核 $K = \begin{bmatrix} 1 & 0 & -1 \\ 1 & 0 & -1 \\ 1 & 0 & -1 \end{bmatrix}$（无填充 $P=0$，步幅 $S=1$，偏置 $b=0$）。窗口横向放 2 个位置、纵向放 2 个位置，输出 $2 \times 2$ 矩阵：

- 左上 $(0,0)$：左列和 $(1+0+1)$ 减右列和 $(0+2+1) = 2 - 3 = -1$；
- 右上 $(0,1)$：第 2 列和 $(2+1+0)$ 减第 4 列和 $(1+1+0) = 3 - 2 = +1$；
- 左下 $(1,0)$：$(0+1+2) - (2+1+0) = 3 - 3 = 0$；
- 右下 $(1,1)$：$(1+0+1) - (1+0+1) = 2 - 2 = 0$。
输出特征图为 $\begin{bmatrix} -1 & 1 \\ 0 & 0 \end{bmatrix}$。

---

## 二、填充（Padding）、步幅（Stride）、空洞率与输出尺寸公式

刚才 $4 \times 4$ 的图滑完一圈变成了 $2 \times 2$。如果不做干预，连过十层 $3 \times 3$ 卷积图像就会急剧缩小；而且角落像素只被窗口扫过 1 次，中心像素却被扫过 9 次，边缘信息受损。为此卷积层引入三个空间超参数：

- **零填充（Zero Padding）$P$**：在输入特征图上下左右四条外框各补 $P$ 圈数值为 $0$ 的像素（补完后有效高宽变成 $H_{\text{in}} + 2P$ 与 $W_{\text{in}} + 2P$）：
  - **Valid 卷积（$P = 0$）**：不补零，尺寸自然收缩；
  - **Same 卷积（当步幅 $S = 1$、奇数核宽 $K$ 时，取 $P = \frac{K - 1}{2}$）**：例如 $3 \times 3$ 核配 $P = 1$、$5 \times 5$ 核配 $P = 2$，输出空间尺寸 $H_{\text{out}} = H_{\text{in}}$ **保持不变**；
- **步幅（Stride）$S$**：滑窗每次横向或纵向移动的像素格数（取 $S = 2$ 时窗口隔一格跳一次，输出高宽降采样缩小约一半）；
- **空洞膨胀率（Dilation）$d \ge 1$**：标准卷积 $d = 1$；空洞卷积在核元素之间每隔 $d - 1$ 个像素插空采样，不增加参数就把 $K \times K$ 核的等效覆盖跨度撑大为 **$K_{\text{eff}} = d(K - 1) + 1$**。

设输入高宽为 $H_{\text{in}} \times W_{\text{in}}$，输出特征图空间尺寸通用公式（向下取整 $\lfloor \cdot \rfloor$ 处理边界不足一个窗口的情况）为：

$$
H_{\text{out}} = \left\lfloor \frac{H_{\text{in}} + 2P - K_{\text{eff}}}{S} \right\rfloor + 1, \qquad \text{普通卷积 }(d=1):\ \ H_{\text{out}} = \left\lfloor \frac{H_{\text{in}} + 2P - K}{S} \right\rfloor + 1
$$

（宽度 $W_{\text{out}}$ 同理把 $H_{\text{in}}$ 换成 $W_{\text{in}}$。）

---

## 三、多通道三维卷积机制与参数量公式（真题 三-3(1) 原题）

计算 CNN 参数量最容易漏掉的一步是**忘了乘输入通道数 $C_{\text{in}}$**。请记住下面两条三维对应规则：

当输入包含 $C_{\text{in}}$ 个通道的特征图张量 $X \in \mathbb{R}^{C_{\text{in}} \times H_{\text{in}} \times W_{\text{in}}}$（比如彩色原图 $C_{\text{in}} = 3$，或者中间层特征图 $C_{\text{in}} = 8$）时：

1. **单个卷积核是一块三维张量**：它的平面大小虽然写着 $K_h \times K_w$，但它的**深度严格等于输入通道数 $C_{\text{in}}$**，即单个卷积核的真实形状是 **$C_{\text{in}} \times K_h \times K_w$**。它在空间位置 $(i, j)$ 处把全部 $C_{\text{in}}$ 层通道各自的 $K_h \times K_w$ 乘积结果**全部加在一起压成 1 个标量**，再加上**属于这个卷积核的 1 个标量偏置 $b_m$**，产出的结果只是输出里的 **1 个通道平面**；
2. **输出通道数 $C_{\text{out}}$ 等于独立三维卷积核的个数**：设该层配置了 $C_{\text{out}}$ 个不同的卷积核，整个卷积层的四维权重张量形状就是 $(C_{\text{out}}, C_{\text{in}}, K_h, K_w)$，偏置向量长度为 $C_{\text{out}}$：

$$
Y_m(i, j) = \sum_{c=1}^{C_{\text{in}}} \sum_{u=0}^{K_h - 1} \sum_{v=0}^{K_w - 1} X_c(S\cdot i + u,\ S\cdot j + v)\, W_{m, c, u, v} + b_m, \qquad m = 1, \dots, C_{\text{out}}
$$

由此写出**多通道卷积层可学习参数量公式**（注意参数量**与输入图像高宽 $H_{\text{in}}, W_{\text{in}}$ 无关**，只取决于核尺寸与进出通道数）：

$$
\text{Params}_{\text{Conv}} = C_{\text{out}} \times \big( C_{\text{in}} \times K_h \times K_w + \underbrace{1}_{\text{若带 Bias}} \big)
$$

（若明确告知无偏置 `bias=False`，则括号内不加 $1$，即 $C_{\text{out}} C_{\text{in}} K_h K_w$；而前向浮点乘加量 MACs 则要乘上输出特征图的空间像素总数：$H_{\text{out}} \times W_{\text{out}} \times C_{\text{out}} \times C_{\text{in}} \times K_h \times K_w$。）

### 2025 秋期末真题第 三-3(1) 题完整演算

题干：输入特征图尺寸为 $64 \times 64 \times 8$（即 $H_{\text{in}}=64, W_{\text{in}}=64, C_{\text{in}}=8$）。卷积层含 $32$ 个卷积核（即 $C_{\text{out}} = 32$），每个核大小为 $3 \times 3$，步长 $S = 1$，无填充 $P = 0$，且每个核都包含偏置项（Bias）。求输出特征图尺寸与可学习参数总数：

- **输出尺寸**：$H_{\text{out}} = W_{\text{out}} = \lfloor \frac{64 + 2\times 0 - 3}{1} \rfloor + 1 = 61 + 1 = 62$，输出通道数等于核个数 $32$，故输出特征图尺寸为 **$62 \times 62 \times 32$**；
- **可学习参数总数**：每个卷积核含 $8 \times 3 \times 3 = 72$ 个权重加 $1$ 个偏置共 $73$ 个参数；$32$ 个卷积核合计 **$32 \times (8 \times 3 \times 3 + 1) = 32 \times 73 = 2336$ 个参数**。

---

## 四、两个重要变体：$1 \times 1$ 逐点卷积与深度可分离卷积

1. **$1 \times 1$ 卷积（Pointwise Convolution，Inception / ResNet 组件）**：
   虽然空间窗口只有 $1 \times 1$，但它沿着通道维度是 **$C_{\text{in}} \times 1 \times 1$** 的向量。它在每个像素坐标 $(i, j)$ 处独立地对 $C_{\text{in}}$ 个通道做一次全连接线性组合：既能自由**升维或瓶颈降维改变通道数**（比如把 $256$ 通道压成 $64$ 通道节省算力），接上 ReLU 还能增加跨通道非线性交互；
2. **深度可分离卷积（Depthwise Separable Convolution，MobileNet 轻量化核心）**：
   普通卷积同时做“空间滤波”和“跨通道融合”，参数量是 $C_{\text{out}} C_{\text{in}} K^2$（不计偏置）。深度可分离卷积将其拆成串联的两步：
   - **第 1 步深度卷积（Depthwise Conv）**：每个输入通道**只配专属的 1 个单层 $K \times K$ 核**在自身通道内滑窗，互不跨通道相加。输入 $C_{\text{in}}$ 通道输出还是 $C_{\text{in}}$ 通道，参数量仅为 **$C_{\text{in}} K^2$**；
   - **第 2 步逐点卷积（Pointwise $1 \times 1$ Conv）**：再用 $C_{\text{out}}$ 个 $1 \times 1 \times C_{\text{in}}$ 核把刚才各通道的特征线性混合成 $C_{\text{out}}$ 通道，参数量为 **$C_{\text{in}} C_{\text{out}}$**。
   两步总参数量与普通卷积的比值为：

   $$
   \frac{C_{\text{in}} K^2 + C_{\text{in}} C_{\text{out}}}{C_{\text{out}} C_{\text{in}} K^2} = \frac{1}{C_{\text{out}}} + \frac{1}{K^2}
   $$

   当使用标准 $3 \times 3$ 核（$K^2 = 9$）且输出通道 $C_{\text{out}} = 256$ 时，比值约为 $\frac{1}{256} + \frac{1}{9} \approx \frac{1}{8.7}$——**参数量和计算量双双缩减近九成**。

---

## 五、实战引导题

**思考与小练 1**：设某二维卷积层输入特征图空间尺寸为 $H_{\text{in}} \times W_{\text{in}} = 32 \times 32$。分别计算以下三种配置下的输出空间尺寸 $H_{\text{out}} \times W_{\text{out}}$：
（1）普通卷积核 $5 \times 5$，填充 $P = 2$，步幅 $S = 1$；
（2）普通卷积核 $4 \times 4$，填充 $P = 1$，步幅 $S = 2$；
（3）空洞卷积核 $3 \times 3$，膨胀率 $d = 2$，填充 $P = 2$，步幅 $S = 1$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：（1）（2）套 $\lfloor \frac{32 + 2P - K}{S} \rfloor + 1$；（3）先算空洞等效核宽 $K_{\text{eff}} = d(K - 1) + 1 = 2(3 - 1) + 1 = 5$ 再套同一公式。

**完整解答**：

1. **配置（1）**：$\lfloor \frac{32 + 4 - 5}{1} \rfloor + 1 = 31 + 1 = 32 \implies \mathbf{32 \times 32}$（标准 $5\times 5$ Same 卷积）；
2. **配置（2）**：$\lfloor \frac{32 + 2 - 4}{2} \rfloor + 1 = \lfloor \frac{30}{2} \rfloor + 1 = 15 + 1 = 16 \implies \mathbf{16 \times 16}$（减半下采样）；
3. **配置（3）**：$3 \times 3$ 核在膨胀率 $d = 2$ 下中间各空 1 格，等效跨度 $K_{\text{eff}} = 2 \times (3 - 1) + 1 = 5$。代入得 $\lfloor \frac{32 + 4 - 5}{1} \rfloor + 1 = 32 \implies \mathbf{32 \times 32}$（只用 $9$ 个参数就获得了 $5 \times 5$ 跨度且保持分辨率不变）。

</details>

**思考与小练 2**：如果把本讲开头那个 $224 \times 224 \times 3$ 的输入图像，改为接一个 ResNet 首层标准卷积（$64$ 个 $7 \times 7$ 卷积核，步幅 $S = 2$，填充 $P = 3$，无偏置 `bias=False`），请计算该卷积层的输出特征图三维尺寸、可学习参数总数以及前向传播的总乘加次数（MACs）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先算输出高宽 $\lfloor \frac{224 + 6 - 7}{2} \rfloor + 1$，参数量为 $64 \times 3 \times 7 \times 7$，MACs 再乘输出高宽像素数 $H_{\text{out}} W_{\text{out}}$。

**完整解答**：

1. **输出特征图尺寸**：$H_{\text{out}} = W_{\text{out}} = \left\lfloor \frac{224 + 2\times 3 - 7}{2} \right\rfloor + 1 = \lfloor \frac{223}{2} \rfloor + 1 = 111 + 1 = 112$，通道数为 $64$，即 **$112 \times 112 \times 64$**；
2. **可学习参数总数**（无偏置）：$64 \times (3 \times 7 \times 7) = 64 \times 147 = \mathbf{9,408}$ **个参数**（相比全连接的 $1.54$ 亿个参数缩小了一万六千多倍）；
3. **前向总乘加次数（MACs）**：每个输出空间位置算一次 $9408$ 次乘加，共有 $112 \times 112 = 12544$ 个空间位置，总计 $12544 \times 9408 \approx \mathbf{1.18 \times 10^8}$ **MACs**。

</details>

**思考与小练 3**：分组卷积（Grouped Convolution，AlexNet 与 ResNeXt 组件）将输入通道 $C_{\text{in}}$ 和输出通道 $C_{\text{out}}$ 均等分成 $G$ 个互不相通的小组（每组输入 $\frac{C_{\text{in}}}{G}$ 通道、输出 $\frac{C_{\text{out}}}{G}$ 通道），组内独立做 $K \times K$ 卷积后再把 $G$ 组输出通道拼回 $C_{\text{out}}$。请问分组卷积的参数量（忽略偏置）是普通卷积的几分之几？当组数 $G$ 取什么特殊值时，分组卷积恰好退化为深度卷积（Depthwise Conv）？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先算 1 个组内部的参数量 $\frac{C_{\text{out}}}{G} \times \frac{C_{\text{in}}}{G} \times K^2$，再乘上总组数 $G$。

**完整解答**：

1. **参数量缩减比例**：单个分组的参数量为 $\left(\frac{C_{\text{out}}}{G}\right) \left(\frac{C_{\text{in}}}{G}\right) K^2$，$G$ 个组加起来总参数量为：

   $$
   G \times \frac{C_{\text{out}} C_{\text{in}} K^2}{G^2} = \frac{1}{G} C_{\text{out}} C_{\text{in}} K^2
   $$

   即分组卷积的参数量（及计算量）缩减为普通卷积的 **$\frac{1}{G}$**。
2. **退化边界**：当 $C_{\text{out}} = C_{\text{in}}$ 且把组数取到最大 **$G = C_{\text{in}}$**（每一组只含 1 个输入通道和 1 个输出通道）时，分组卷积严格退化为**深度卷积（Depthwise Convolution）**。

</details>
