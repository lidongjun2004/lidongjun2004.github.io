---
title: "第八讲 · 图像分类演进：从经典 CNN 到 ViT 与 Swin Transformer"
description: "梳理图像分类从 VGG 小核堆叠、ResNet 残差捷径到 Vision Transformer 序列化的架构跃迁，精算 ViT Token 维度、归纳偏置差异与 Swin 移位窗口计算复杂度"
date: 2026-08-22
updated: 2026-12-03
tags: ["AI", "数学"]
---

图像分类是机器视觉下游任务的主干道（Backbone）：输入一张 $H \times W \times 3$ 的图像，从预定义的类别集合里选出正确的语义标签。这件事对人眼很直观，对机器却横亘着**语义鸿沟（Semantic Gap）**——同一只猫蹲在阴影里、被沙发挡住一半、或者换个俯拍视角，底层那十几万个像素数值早已大幅改变。

手工规则无法覆盖无穷无尽的光照与姿态变化，现代视觉走的是数据驱动架构演进路线：从 2012–2015 年依靠卷积先验的**经典 CNN 家族（AlexNet / VGG / GoogLeNet / ResNet）**，到 2020 年抛弃卷积、把图片当句子处理的 **Vision Transformer（ViT）**，再到 2021 年把卷积的“多尺度金字塔 + 局部窗口”重新融进 Transformer 的 **Swin Transformer**。

---

## 一、经典 CNN 骨干的两次关键设计跃迁

在进入 ViT 之前，我们先提炼经典 CNN 演进中最核心的两个工程算账方法（也是课程大作业论文研读的核心考点）：

### 1. VGGNet 的小卷积核堆叠定律：为什么三个 $3 \times 3$ 优于一个 $7 \times 7$

2012 年的 AlexNet 第一层用了 $11 \times 11$ 的大卷积核提取大范围特征，紧接着 2014 年牛津大学的 **VGGNet** 做出了标准化设计：**全网抛弃大核，统一采用最小的 $3 \times 3$ 卷积核（步长 $1$）层层堆叠**。

套用上一讲的感受野公式验证：两层连续的 $3 \times 3$ 卷积（$S=1$），顶层感受野是 $1 + (3-1) + (3-1) = 5 \times 5$；三层连续的 $3 \times 3$ 卷积，顶层感受野正好是 $7 \times 7$！既然能看到一样大的输入区域，拆成多层小核好在哪里？假设输入输出通道数均为 $C$（忽略偏置），直接比参数量：

- **单层 $7 \times 7$ 卷积参数量**：$7 \times 7 \times C \times C = 49 C^2$（仅经过 $1$ 次 ReLU 非线性激活）；
- **三层 $3 \times 3$ 卷积总参数量**：$3 \times (3 \times 3 \times C \times C) = 27 C^2$（经过了 **$3$ 次** ReLU 非线性激活）！

在保持 $7 \times 7$ 感受野不变的前提下，**参数量直接减少了 $\frac{49 - 27}{49} \approx 45\%$，同时非线性表达能力增加了两倍**！（同理，两层 $3 \times 3$ 参数量为 $18C^2 < 25C^2$；而 GoogLeNet / Inception 则进一步用 **$1 \times 1$ 卷积**先跨通道降低特征图通道数做“瓶颈降维 Bottleneck”，再接 $3 \times 3$ 卷积，进一步大幅压缩运算量。）

### 2. ResNet 残差连接：为什么 56 层普通网络反而输给 20 层网络

既然越深特征越抽象，把 VGG 硬叠到 $56$ 层是不是更强？实验发现：$56$ 层普通网络的**训练误差和测试误差竟然同时比 $20$ 层网络更高**！注意这不是过拟合（过拟合是训练误差极低、测试误差高），何恺明将其命名为**网络退化（Degradation）问题**——深层非线性层要想学出一个“恒等映射 $H(\mathbf{x}) = \mathbf{x}$”非常困难，梯度在几十层连乘中也极易衰减。

2015 年 **ResNet（残差网络）** 在每两三层卷积外面搭了一条不带参数的**恒等快捷连接（Shortcut / Skip Connection）**，让卷积层改学目标映射与输入之间的**残差 $\mathcal{F}(\mathbf{x}) = H(\mathbf{x}) - \mathbf{x}$**，输出变为：

$$
\mathbf{y} = \mathcal{F}(\mathbf{x}, \{\mathbf{W}_i\}) + \mathbf{x}
$$

它一举将网络深度推上百层的数学原因有两点：

1. **恒等退路低成本**：如果深层模块属于冗余，优化器只需将卷积权重 $\mathbf{W}_i$ 压向 $0$，立刻得到 $\mathcal{F}(\mathbf{x}) = \mathbf{0} \implies \mathbf{y} = \mathbf{x}$，深层网络训练精度保底不低于浅层网络；
2. **反向传播梯度直通车**：对输入 $\mathbf{x}$ 求链式导数：

$$
\frac{\partial L}{\partial \mathbf{x}} = \frac{\partial L}{\partial \mathbf{y}} \cdot \frac{\partial \mathbf{y}}{\partial \mathbf{x}} = \frac{\partial L}{\partial \mathbf{y}} \left( \mathbf{I} + \frac{\partial \mathcal{F}}{\partial \mathbf{x}} \right)
$$

括号里多出了一个固定的单位阵 $\mathbf{I}$！即便中间某层导数 $\frac{\partial \mathcal{F}}{\partial \mathbf{x}}$ 很小，顶层的误差梯度 $\frac{\partial L}{\partial \mathbf{y}}$ 依然能顺着 $+\mathbf{I}$ 直接传回浅层（后续 Transformer、ViT、Swin 全部沿用了这一残差结构）。

---

## 二、Vision Transformer（ViT）：把一张图片切成序列来读

2020 年 Dosovitskiy 等人发表 *An Image is Worth 16×16 Words*，提出：不用卷积核提取特征，能否把 NLP 标准 Transformer Encoder 直接搬来做图像分类？

如果把一张 $224 \times 224$ 的图片里每个像素当成一个 Token，序列长度就是 $N = 224 \times 224 = 50{,}176$，自注意力矩阵大小 $N^2 \approx 2.5 \times 10^9$，显存无法承受。**ViT** 的做法是：**把图片按网格切成互不重叠的 $16 \times 16$ 小方块（Patch），每一小块当成一个“视觉词元”！**

![图像被切成 patch 后形成 token 序列](/images/pattern-recognition-vision/vit-patch-sequence.png)

### 1. ViT 五步完整流水线与标准维度算账（2026 春解答第 4 题必考）

以 **ViT-Base** 处理一张输入尺寸为 $H \times W \times C = 224 \times 224 \times 3$、块大小 $P = 16$、隐藏嵌入维度 $D = 768$ 的图片为例，逐一核对每步张量形状：

- **第 1 步：图像分块与展平（Patch Partition & Flatten）**。把 $224 \times 224 \times 3$ 规则切成 $16 \times 16$ 不重叠小块，共切出：

$$
N = \frac{H}{P} \times \frac{W}{P} = \frac{224}{16} \times \frac{224}{16} = 14 \times 14 = 196 \text{ 个 Patch}
$$

每个彩色小块拉平成一维向量，长度为 $P^2 C = 16 \times 16 \times 3 = 768$ 维，拼成矩阵 $\mathbf{X}_p \in \mathbb{R}^{196 \times 768}$。

- **第 2 步：线性块嵌入（Linear Patch Embedding）**：用可学习矩阵 $\mathbf{E} \in \mathbb{R}^{(P^2 C) \times D}$ 把每个展平块线性投影成 $D = 768$ 维 Token 向量（工程实现上等价于核大小 $16 \times 16$、步长 $S = 16$、输出通道 $768$ 的卷积层）。
- **第 3 步：拼接可学习分类标记 `[CLS]` Token**：在 $196$ 个图像块序列的最前端拼入一个可学习向量 $\mathbf{x}_{\text{class}} \in \mathbb{R}^{1 \times 768}$，用来在后续各层自注意力中汇聚全图语义。此时序列总长度变为 **$N + 1 = 196 + 1 = 197$**，形状为 $197 \times 768$。
- **第 4 步：叠加位置编码（Position Embedding）**：因自注意力不区分排列顺序，需逐元素加上可学习的绝对位置编码矩阵 $\mathbf{E}_{\text{pos}} \in \mathbb{R}^{197 \times 768}$（默认采用 1D 位置编码，实验效果与 2D 位置编码相近）：

$$
\mathbf{Z}_0 = \bigl[ \mathbf{x}_{\text{class}};\; \mathbf{x}_p^1 \mathbf{E};\; \dots;\; \mathbf{x}_p^N \mathbf{E} \bigr] + \mathbf{E}_{\text{pos}} \in \mathbb{R}^{197 \times 768}
$$

- **第 5 步：送入 $L$ 层标准 Transformer Encoder 并取 `[CLS]` 分类**。ViT 只用 Encoder，每层采用 **Pre-Norm** 顺序（先过 LayerNorm 再进多头自注意力/MLP，外接残差）：

$$
\mathbf{Z}'_l = \operatorname{MSA}(\operatorname{LN}(\mathbf{Z}_{l-1})) + \mathbf{Z}_{l-1}, \qquad \mathbf{Z}_l = \operatorname{MLP}(\operatorname{LN}(\mathbf{Z}'_l)) + \mathbf{Z}'_l
$$

（MLP 维度变化为 $768 \to 3072 \to 768$，全程序列形状保持 $197 \times 768$ 不变。）经过第 $L = 12$ 层后，抽出第 $0$ 号位（`[CLS]` Token）的输出向量 $\mathbf{z}_L^0 \in \mathbb{R}^{768}$，经 LayerNorm 与 MLP 分类头输出各类别得分。

### 2. 归纳偏置与数据规模定律（本章核心辨析考点）

为什么在中等规模的 ImageNet-1K（约 128 万张图）上从头训练时，ViT 的准确率略低于同等规模的 ResNet；而在超大规模 JFT-300M（3 亿张图）上预训练再迁移后，ViT 却反超了 CNN？

原因在于两者的**归纳偏置（Inductive Bias，即网络结构对输入数据内置的先验假设）**强弱不同：

- **CNN 内置强视觉归纳偏置**：局部连接与权重共享把**局部性（Locality）**和**平移等变性（Translation Equivariance）**固定在结构里。中等规模数据下，这些先验大幅缩小搜索空间，收敛快、不易过拟合；
- **ViT 视觉归纳偏置极弱**：切块之后第 $1$ 层就做全图自注意力，连空间邻接关系都要从数据里靠位置编码自己学出来。先验弱意味着中等数据集上更容易过拟合（吃数据）；但当训练数据足够庞大（或借助 **DeiT** 知识蒸馏、**MAE** 随机遮盖 $75\%$ Patch 重建自监督预训练）时，ViT 不受局部窗口束缚，从第 $1$ 层起就具备**全局感受野**，对局部遮挡和分布偏移更稳健。

---

## 三、Swin Transformer：多尺度金字塔与移位窗口自注意力

把 ViT 直接拿去做第九讲**图像分割**或第十讲**目标检测**时，会遇到两个突出障碍：

1. **单一低分辨率特征**：视觉物体尺度跨度极大，检测和分割依赖由细到粗的多尺度特征金字塔；而 ViT 全程固定 $14 \times 14$（$16$ 倍下采样）单一尺度，丢失细粒度边缘；
2. **高分辨率下二次方复杂度爆炸**：检测与分割输入图像常达 $1024 \times 1024$，若改切 $4 \times 4$ 小块，Token 总数 $N = 65{,}536$，全局注意力 $O(N^2)$ 计算量不可承受。

**Swin Transformer** 用两项结构设计分别解决了这两个障碍：

![Swin Transformer 的分层结构](/images/pattern-recognition-vision/swin-transformer-architecture.png)

### 1. 设计一：4×4 细切块 + Patch Merging 构筑多尺度金字塔

模仿 CNN“空间逐级减半、通道逐级翻倍”的金字塔层次（以 $224 \times 224 \times 3$ 输入、Swin-Tiny 基础通道 $C = 96$ 为例）：

- **Stage 1**：先用 **Patch Partition** 按 **$4 \times 4$** 细粒度切块，特征图空间尺寸为 $56 \times 56$，每块展平 $4 \times 4 \times 3 = 48$ 维，经 **Linear Embedding** 投影为 $56 \times 56 \times 96$；
- **Stage 2 ~ Stage 4（Patch Merging 下采样）**：每进入下一个 Stage 前执行一次 **Patch Merging**——把空间上每 $2 \times 2$ 相邻的 $4$ 个 Patch 沿通道维拼接（分辨率减半为 $\frac{H}{2} \times \frac{W}{2}$，通道变为 $4C$），经 LayerNorm 后用线性层将通道从 $4C$ 降到 **$2C$**。四个 Stage 的特征图演化为：

$$
56 \times 56 \times 96 \;\longrightarrow\; 28 \times 28 \times 192 \;\longrightarrow\; 14 \times 14 \times 384 \;\longrightarrow\; 7 \times 7 \times 768
$$

下采样倍率恰好为 $4\times, 8\times, 16\times, 32\times$，与 ResNet 一致，可直接作为通用骨干接入 FPN、Mask R-CNN 等密集预测框架。

### 2. 设计二：窗口注意力（W-MSA）降复杂度，移位窗口（SW-MSA）跨窗交互

面对 Stage 1 的 $56 \times 56 = 3136$ 个 Token，Swin 不对全图算自注意力，而是把特征图均匀划成互不重叠的 $M \times M$ 局部窗口（默认 $M = 7$，每窗 $49$ 个 Token），只在每个窗口内部独立算自注意力——称为 **W-MSA（Window Multi-head Self-Attention）**。

对比一张 $h \times w$ 个 Token、通道数为 $C$ 的特征图上全局 MSA 与局部 W-MSA 的计算复杂度：

- 生成 $\mathbf{Q}, \mathbf{K}, \mathbf{V}$ 与输出投影 $\mathbf{W}_O$ 共 $4$ 次线性变换，两者相同，均为 $4hwC^2$；
- 全局 MSA 算 $(hw) \times (hw)$ 注意力矩阵乘加为 $2(hw)^2 C$；W-MSA 共 $\frac{hw}{M^2}$ 个窗口，每窗内部注意力开销 $2(M^2)^2 C$，相乘后得 $2M^2 hw C$：

$$
\Omega(\text{MSA}) = 4hwC^2 + 2(hw)^2 C \qquad \text{vs.} \qquad \Omega(\text{W-MSA}) = 4hwC^2 + 2M^2 hw C
$$

**当窗口边长 $M = 7$ 固定时，W-MSA 的计算复杂度关于图像块总数 $hw$ 从二次方降到了严格线性的 $O(hw)$！** 代入 Stage 1 数字（$h=w=56, hw=3136, C=96, M=7$）核算：全局 MSA 约为 $0.116\text{G} + 1.888\text{G} = 2.00\text{ GFLOPs}$，而 W-MSA 仅为 $0.116\text{G} + 0.0295\text{G} = 0.145\text{ GFLOPs}$，节省超过 $92\%$ 的算力！

为了打破不重叠窗口之间的信息隔绝，Swin 在紧邻的下一层立即改用 **SW-MSA（Shifted Window MSA，移位窗口自注意力）**：把窗口网格整体向右下平移半个窗口距离（$\lfloor M/2 \rfloor = 3$ 个块），让上一层分属相邻不同窗口的边缘块进入同一个新窗口交流信息。因此 **W-MSA 与 SW-MSA 始终成对交替堆叠**（每个 Stage 的 Block 数均为偶数）。同时 Swin 在注意力打分内引入可学习的二维**相对位置偏置矩阵** $\mathbf{B} \in \mathbb{R}^{M^2 \times M^2}$：

$$
\operatorname{Attention}(\mathbf{Q}, \mathbf{K}, \mathbf{V}) = \operatorname{Softmax}\!\left( \frac{\mathbf{Q}\mathbf{K}^{\mathsf{T}}}{\sqrt{d}} + \mathbf{B} \right) \mathbf{V}
$$

---

## 四、ViT 与 Swin Transformer 核心对比表

| 对比维度 | Vision Transformer（ViT） | Swin Transformer |
| --- | --- | --- |
| **切块与特征尺度** | 粗切 $16 \times 16$，全程维持单一低分辨率（柱状结构） | 细切 $4 \times 4$，经 Patch Merging 构建 $4/8/16/32$ 倍多尺度金字塔 |
| **注意力范围** | 每层均对全图所有 Token 做全局自注意力 | 局限在 $M \times M$ 窗口内，靠 **W-MSA 与 SW-MSA 成对交替**跨窗交互 |
| **相对图像大小复杂度** | **二次方 $O((HW)^2)$**，高分辨率下算力显存受限 | **线性 $O(HW)$**，支持高分辨率密集预测 |
| **位置信息注入方式** | 输入端一次性叠加 1D 绝对位置编码 | 每层注意力打分内加可学习 2D **相对位置偏置 $\mathbf{B}$** |
| **适用任务定位** | 图像分类、图文多模态编码器（如 CLIP） | 分类、目标检测、图像分割通用视觉骨干 |

---

**思考与小练 1（ViT 序列长度与高分辨率微调计算）**：某预训练 ViT-Base 模型的 Patch 大小固定为 $P = 16$，嵌入维度 $D = 768$。预训练时输入图像为 $224 \times 224 \times 3$；下游微调时将输入分辨率提高到 $384 \times 384 \times 3$。（1）计算微调时送入 Transformer Encoder 的 Token 序列总长度（含 `[CLS]` Token）；（2）线性投影矩阵 $\mathbf{E}$ 和 Transformer 各层注意力/MLP 权重矩阵的尺寸是否需要改变？哪一个参数张量形状不匹配、该如何处理？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：抓住 Patch 边长 $P = 16$ 没变！先算每个小块展平维度变没变，再看 Transformer 权重矩阵形状只依赖通道维 $D$ 还是依赖序列长度 $N$，最后检查位置编码 $\mathbf{E}_{\text{pos}}$ 的形状。

**完整解答**：

1. **新序列总长度**：Patch 个数变为 $N' = \frac{384}{16} \times \frac{384}{16} = 24 \times 24 = 576$ 个；拼上 $1$ 个 `[CLS]` Token 后，序列总长度为 **$576 + 1 = 577$**（输入张量形状为 $577 \times 768$）。
2. **权重复用与位置编码插值**：
   - 由于 $P = 16$ 未变，每个块展平仍是 $16 \times 16 \times 3 = 768$ 维，因此投影矩阵 $\mathbf{E} \in \mathbb{R}^{768 \times 768}$ 以及所有 Transformer 层的 $\mathbf{W}_Q, \mathbf{W}_K, \mathbf{W}_V, \text{MLP}$ 权重（仅与 $D=768$ 有关）**尺寸完全不变，可直接原样加载复用**；
   - **唯一尺寸不匹配的是可学习位置编码 $\mathbf{E}_{\text{pos}}$**：预训练只有 $1 + 14 \times 14 = 197$ 行，微调需要 $1 + 24 \times 24 = 577$ 行。标准做法是保留 `[CLS]` 位置向量不动，将其余 $196$ 个位置向量还原成 $14 \times 14$ 网格做**二维双三次插值（2D Interpolation）**放大成 $24 \times 24 = 576$ 个向量即可。

**易错提醒**：Swin 使用窗口内相对位置偏置 $\mathbf{B} \in \mathbb{R}^{M^2 \times M^2}$，只要窗口大小 $M=7$ 不变，改变输入图像分辨率只会改变窗口个数，连位置偏置表都无需插值。

</details>

**思考与小练 2（Swin Patch Merging 机制与参数量手算）**：在 Swin Transformer 从 Stage 1 进入 Stage 2 时，输入特征图尺寸为 $56 \times 56 \times 96$。执行一次 Patch Merging 操作后：（1）写出拼接后、线性层降维前的中间张量形状，以及线性层降维后的输出张量形状；（2）忽略 LayerNorm 参数与偏置，计算这一个 Patch Merging 线性层的参数量。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：按 Patch Merging 三步顺序计算：$2 \times 2$ 空间邻域采样合并到通道维（高除以 $2$、宽除以 $2$、通道乘以 $4$）$\to$ LayerNorm $\to$ 线性全连接把通道从 $4C$ 压成 $2C$。

**完整解答**：

1. **张量形状变化**：
   - 在 $56 \times 56$ 平面上每 $2 \times 2$ 个相邻位置拼到通道维，空间尺寸减半为 $28 \times 28$，通道数翻 $4$ 倍为 $96 \times 4 = 384$，**拼接后中间形状为 $28 \times 28 \times 384$**；
   - 经线性降维层（$4C \to 2C$，即 $384 \to 192$），**最终输出形状为 $28 \times 28 \times 192$**（实现空间减半、通道翻倍）。
2. **线性层参数量**：该线性层输入维度 $384$、输出维度 $192$（对所有 $28 \times 28$ 个位置共享），无偏置时参数量为：

$$
384 \times 192 = 73{,}728 \text{ 个参数}
$$

**易错提醒**：不要把 Patch Merging 混淆成无参数的池化操作——它包含一个可学习的 $4C \times 2C$ 线性投影层和一层 LayerNorm。

</details>

**思考与小练 3（架构辨析：为什么每个 Swin Stage 的 Block 层数必须是偶数，以及 ResNet 残差连接解决的是过拟合还是退化）**：（1）Swin Transformer 各阶段的层数配置（如 `[2, 2, 6, 2]`）清一色全是偶数，若某 Stage 只放 $1$ 层 Block 会有什么缺陷？（2）56 层普通 CNN 的训练误差高于 20 层普通 CNN，这属于过拟合吗？ResNet 残差连接从前向和反向两个角度如何化解它？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第（1）问思考单层 W-MSA 有没有跨窗口连接；第（2）问区分“训练误差变差（优化退化）”与“训练误差好但测试差（过拟合）”。

**完整解答**：

1. **Swin 层数必偶的原因**：单个 W-MSA 只在固定的 $M \times M$ 封闭窗口内算自注意力，不同窗口之间完全隔绝；必须紧跟一层移位半窗的 **SW-MSA** 才能把相邻窗口边界的块划入同一新窗口完成跨窗信息融合。若只放 $1$ 层，窗口之间互不通信，故必须按 `(W-MSA, SW-MSA)` 成对配置为偶数层。
2. **退化而非过拟合**：训练误差本身反升属于**网络退化（优化困难）**而非过拟合。ResNet 通过 $\mathbf{y} = \mathcal{F}(\mathbf{x}) + \mathbf{x}$，前向让网络只需把权重推向 $0$ 就能轻松拟合恒等映射，反向在链式求导 $\frac{\partial L}{\partial \mathbf{x}} = \frac{\partial L}{\partial \mathbf{y}}(\mathbf{I} + \frac{\partial \mathcal{F}}{\partial \mathbf{x}})$ 中提供了 $+\mathbf{I}$ 的无损梯度直通捷径。

**易错提醒**：考试简答题切忌写“ResNet 残差连接是为了防止过拟合”——残差连接解决的是**深层网络训练不动（梯度弥散与退化）**，抗过拟合靠的是权重衰减、Dropout 和数据增强。

</details>
