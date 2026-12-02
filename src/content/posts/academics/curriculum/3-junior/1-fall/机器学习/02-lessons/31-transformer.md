---
title: "第二十九讲 · Transformer、预训练语言模型（BERT / GPT）与 Vision Transformer"
description: "从缩放点积自注意力方差证明与小矩阵手算出发，拆解多头注意力、正余弦/RoPE 位置编码、因果掩码、Encoder-Decoder 结构及 BERT、GPT 与 ViT 全景"
date: 2026-08-23
updated: 2026-12-03
tags: ["AI", "数学"]
---

第 19、20 讲的 RNN 和 LSTM 处理序列时受限于一条顺序依赖：**第 $t$ 个词的隐藏状态 $h_t$ 必须等第 $t-1$ 个词算完才能计算**。这意味着训练长文本时无法在序列长度维度上并行利用 GPU 算力；而且相隔几百个词的两个位置要交互信息，仍需经过漫长的 $O(T)$ 串行传递路径。

2017 年 Vaswani 等人在《Attention Is All You Need》中提出 **Transformer**：**完全去掉循环结构与卷积，让序列中任意两个位置直接通过内积打分一步交换信息**。任意两词之间的信息传递路径长度缩短为常数 **$O(1)$**，并且整段序列所有位置在训练时可以通过矩阵乘法**完全并行计算**。这一讲融合邓岳老师《大语言模型基础》课件与 **2025 秋期末简答第 5(5)(6) 题考点**，把缩放点积自注意力的方差推导、矩阵手算、多头拆分、位置编码、因果掩码，以及三大基座路线（BERT / GPT / ViT）完整串通。

---

## 一、输入准备与缩放点积自注意力（Scaled Dot-Product Attention）

一段原始文本（如课件例子 `"两 颗 青 苹 果"` 共 $T = 5$ 个 Token）进入模型前，先经子词分词器（如 **BPE**，Byte Pair Encoding）切分为词表整数索引，再从词嵌入参数表 $E \in \mathbb{R}^{\lvert V \rvert \times d}$ 中查出静态词向量 $e_t$。静态词表里的“苹果”在“苹果电脑”和“吃苹果”中查出的是同一个向量；要让每个词融合上下文变成动态表征，核心模块就是**自注意力（Self-Attention）**。

把长度为 $T$、隐藏维度为 $d$（常记为 $d_{\text{model}}$）的输入序列按行堆成矩阵 $X \in \mathbb{R}^{T \times d}$。用三个独立的可学习投影矩阵 $W_Q \in \mathbb{R}^{d \times d_k}$、$W_K \in \mathbb{R}^{d \times d_k}$、$W_V \in \mathbb{R}^{d \times d_v}$，同时为每个位置生成三种角色向量：

$$
Q = X W_Q \in \mathbb{R}^{T \times d_k}, \qquad K = X W_K \in \mathbb{R}^{T \times d_k}, \qquad V = X W_V \in \mathbb{R}^{T \times d_v}
$$

- **Query（查询向量 $q_i$）**：当前第 $i$ 个位置用于寻找所需上下文信息的查询特征；
- **Key（键向量 $k_j$）**：各位置 $j$ 用于与 Query 计算匹配相关度的索引特征；
- **Value（值向量 $v_j$）**：各位置 $j$ 提供给输出加权汇总的内容特征。

用矩阵乘法 $Q K^\top \in \mathbb{R}^{T \times T}$ 一步算出全部 $T \times T$ 对位置之间的相关性点积分数，除以缩放因子 $\sqrt{d_k}$，按行套 **Softmax** 变成非负且每行和等于 $1$ 的注意力权重矩阵 $A \in \mathbb{R}^{T \times T}$，最后左乘 $V$ 对各位置的 Value 做加权求和，就得到**自注意力核心公式**（真题 三-5(5) 必考默写）：

$$
\mathrm{Attention}(Q, K, V) = \mathrm{Softmax}\!\left( \frac{Q K^\top}{\sqrt{d_k}} \right) V
$$

（公式中 **Softmax 的作用**：将任意实数范围的相关性点积分数按行归一化为非负且总和为 $1$ 的概率分布权重，从而对 Value 向量进行稳定的凸组合加权汇总，并引入可微的非线性选择机制。）

### 为什么要除以 $\sqrt{d_k}$ 的方差推导

假设查询向量 $q \in \mathbb{R}^{d_k}$ 和键向量 $k \in \mathbb{R}^{d_k}$ 的各个分量相互独立，均满足零均值 $\mathbb{E}[q_m] = \mathbb{E}[k_m] = 0$、单位方差 $\mathrm{Var}(q_m) = \mathrm{Var}(k_m) = 1$。计算点积 $s = q^\top k = \sum_{m=1}^{d_k} q_m k_m$ 的期望和方差：

- 期望：$\mathbb{E}[s] = \sum_{m=1}^{d_k} \mathbb{E}[q_m]\mathbb{E}[k_m] = 0$；
- 方差：$\mathrm{Var}(s) = \sum_{m=1}^{d_k} \mathrm{Var}(q_m k_m) = \sum_{m=1}^{d_k} 1 \times 1 = \mathbf{d_k}$（标准差为 $\sqrt{d_k}$）。

当头维度较大（例如 $d_k = 64$ 或 $128$）时，未缩放的点积标准差达 $8 \sim 11.3$，不同位置打分差距悬殊，送进 Softmax 后最大值权重逼近 $1$、其余逼近 $0$，**落入 Softmax 极端饱和区导致梯度趋近于 $0$（梯度消失）**。除以 **$\sqrt{d_k}$** 后，$\mathrm{Var}\!\left(\frac{q^\top k}{\sqrt{d_k}}\right) = \frac{d_k}{(\sqrt{d_k})^2} = \mathbf{1}$，使输入 Softmax 的分数方差稳定在 $1$。

---

## 二、完整小矩阵数值手算：跑通两 Token 自注意力

设序列长 $T = 2$，投影后维度 $d_k = d_v = 4$（缩放因子 $\sqrt{d_k} = \sqrt{4} = 2$）。已知投影算出的 $Q, K, V$ 矩阵分别为：

$$
Q = \begin{bmatrix} 2 & 0 & 0 & 0 \\ 0 & 2 & 0 & 0 \end{bmatrix}, \qquad K = \begin{bmatrix} 2 & 0 & 0 & 0 \\ 2 & 2 & 0 & 0 \end{bmatrix}, \qquad V = \begin{bmatrix} 1 & 0 \\ 0 & 3 \end{bmatrix}
$$

按三步算出输出矩阵 $H = \mathrm{Attention}(Q, K, V)$：

1. **算缩放点积矩阵 $S = \frac{Q K^\top}{\sqrt{d_k}}$**：
   $Q K^\top = \begin{bmatrix} 2 & 0 & 0 & 0 \\ 0 & 2 & 0 & 0 \end{bmatrix} \begin{bmatrix} 2 & 2 \\ 0 & 2 \\ 0 & 0 \\ 0 & 0 \end{bmatrix} = \begin{bmatrix} 4 & 4 \\ 0 & 4 \end{bmatrix}$，除以 $\sqrt{4} = 2$ 得 $S = \begin{bmatrix} 2 & 2 \\ 0 & 2 \end{bmatrix}$。
2. **按行（Row-wise，每行对应一个查询位置）过 Softmax 得权重矩阵 $A$**：
   - 第 1 行 $[2,\ 2]$：两数相等，权重平分 $[0.5,\ 0.5]$；
   - 第 2 行 $[0,\ 2]$：$\frac{e^0}{e^0 + e^2} \approx 0.119,\ \frac{e^2}{e^0 + e^2} \approx 0.881$；

   $$
   A = \mathrm{Softmax}(S) \approx \begin{bmatrix} 0.500 & 0.500 \\ 0.119 & 0.881 \end{bmatrix}
   $$

3. **加权汇总 Value 得新表征 $H = A V$**：

   $$
   H = \begin{bmatrix} 0.500 & 0.500 \\ 0.119 & 0.881 \end{bmatrix} \begin{bmatrix} 1 & 0 \\ 0 & 3 \end{bmatrix} = \begin{bmatrix} 0.500 & 1.500 \\ 0.119 & 2.643 \end{bmatrix}
   $$

---

## 三、多头注意力（MHA）、因果掩码（Causal Mask）与位置编码

### 1. 多头注意力（Multi-Head Attention）与参数量核算

一句长句里往往同时存在代词指代、主谓一致、修饰搭配等多种语义关系。单组注意力权重会把不同关系平均在一起。
**多头注意力**将总隐藏维 $d$ 均分为 $h$ 个独立的子空间头（每头维度 $d_k = d_v = d / h$，例如 $d = 512,\ h = 8 \implies d_k = 64$），$h$ 个头各自独立算完注意力 $H_m = \mathrm{Attention}(X W_Q^{(m)}, X W_K^{(m)}, X W_V^{(m)}) \in \mathbb{R}^{T \times d_k}$ 后按列拼接回 $T \times d$，最后右乘输出融合矩阵 $W_O \in \mathbb{R}^{d \times d}$：

$$
\mathrm{MHA}(X) = \mathrm{Concat}(H_1, H_2, \dots, H_h)\, W_O
$$

**参数量核算**：$h$ 个头的 $W_Q^{(m)}$ 拼起来就是一个 $d \times (h d_k) = d \times d$ 矩阵；同理 $W_K, W_V, W_O$ 各为 $d \times d$，因此**在 $h d_k = d$ 设定下，无论分成多少个头 $h$，标准自注意力层的总权重参数量恒等于 $4 d^2$**（不含偏置；现代大模型如 Llama 3 采用分组查询注意力 **GQA**，让每 4 个 Query 头共享同一组 K/V 头，减少自回归生成时缓存历史键值的 **KV Cache** 显存占用）。

### 2. 因果掩码（Causal Mask）：屏蔽未来信息

训练 GPT 等自回归解码器语言模型时，整句话一次性并行送入网络预测每个位置的下一个词。为了防止第 $i$ 个位置在预测第 $i+1$ 个词时偷看右侧未来位置 $j > i$ 的内容，在 Softmax **之前**给缩放分数矩阵 $S$ 加上一个上三角全为 **$-\infty$**、主对角及下三角全为 $0$ 的**因果掩码矩阵 $M$**：

$$
A = \mathrm{Softmax}\!\left( \frac{Q K^\top}{\sqrt{d_k}} + M \right), \qquad M_{ij} = \begin{cases} 0, & j \le i\ (\text{保留当前及历史}) \\ -\infty, & j > i\ (\text{屏蔽未来}) \end{cases}
$$

由于 $\exp(-\infty) = 0$，所有未来列 $j > i$ 的注意力权重被精确置为 $0$，左侧合法位置权重自动归一化为行和等于 $1$。

### 3. 位置编码（Positional Encoding）

如果不加位置信息，把输入矩阵 $X$ 的任意两行对调（左乘置换矩阵 $P$），自注意力输出仅仅做相同的行对调 $P\,\mathrm{Attention}(Q,K,V)$——**纯自注意力层具有置换等变性，无法区分词的先后顺序**。

为了让模型感知词序，需要在输入词嵌入上加入位置向量 $x_t = e_t + p_t$：

- **可学习位置嵌入**：维护一张最大长度 $L_{\max} \times d$ 的参数表按位置 $t$ 查表；
- **固定正余弦位置编码**（Vaswani 原论文与邓岳老师课件第 18 页公式，无需训练参数）：对位置 $t \in \{0,\dots,T-1\}$ 和维度下标 $i \in \{0,\dots,d/2-1\}$，偶数维用正弦、奇数维用余弦：

  $$
  PE(t, 2i) = \sin\!\left(\frac{t}{10000^{2i / d}}\right), \qquad PE(t, 2i + 1) = \cos\!\left(\frac{t}{10000^{2i / d}}\right)
  $$

  （由三角和差公式，$PE(t + k)$ 可表示为 $PE(t)$ 的固定线性变换，便于捕捉相对位置；现代大模型常采用对 $q_t, k_s$ 施加复平面旋转使内积直接编码相对距离 $t - s$ 的**旋转位置编码 RoPE**。）

---

## 四、完整架构组装与三大预训练基座（BERT / GPT / ViT）

将多头注意力与**逐位置前馈网络（Position-wise FFN**：对每个 Token 独立施加相同的两层 MLP，如 $d \to 4d \to d$，参数量 $8d^2$；注意力负责**跨位置汇总上下文**，FFN 负责**单位置非线性特征变换**）通过 **残差连接 + LayerNorm** 组合，构成一个标准 **Transformer Block**（现代大模型普遍采用 **Pre-Norm** 结构）：

$$
H = X + \mathrm{MHA}\big(\mathrm{LN}(X)\big), \qquad Y = H + \mathrm{FFN}\big(\mathrm{LN}(H)\big)
$$

（在原版机器翻译 Encoder-Decoder 架构中，解码器每个 Block 中间还包含一层 **交叉注意力 Cross-Attention**：其中 **Query 来自解码器当前隐藏表示，Key 和 Value 来自编码器最终输出矩阵**，用于对齐源语言信息；而前沿超大规模模型如 DeepSeek 常将稠密 FFN 替换为每次仅路由激活少数专家子网络的**稀疏混合专家 MoE** 以扩大知识容量并控制单 Token 计算量。）

主流预训练架构路线对比如下：

| 架构路线 | 典型代表模型 | 注意力可见性 | 预训练核心任务 | 典型应用场景 |
| --- | --- | --- | --- | --- |
| **Encoder-only** | **BERT**、RoBERTa | **双向全可见**（无因果掩码） | **掩码语言模型（MLM）**：随机遮盖 $15\%$ Token 为 `[MASK]`，利用双向上下文还原 | 文本分类、序列标注、语义向量检索 |
| **Decoder-only** | **GPT 系列**、**Llama**、DeepSeek | **单向因果掩码**（只看过去） | **自回归下一词预测（Next-Token Prediction）** | 对话生成、代码编写、推理与通用大语言模型 |
| **Encoder-Decoder** | 原版 Transformer、**T5** | 编码器双向 + 解码器因果 + 交叉注意力 | 序列到序列生成或跨度掩码重构 | 机器翻译、结构化文本转换 |
| **视觉序列化** | **Vision Transformer (ViT)** | 双向全局注意力 | 图像分类或掩码图像块重建（MAE） | 将 $H \times W \times C$ 图像切成不重叠的 **$P \times P$ 图像块（Patches，如 $224\times 224$ 切成 $14\times 14 = 196$ 个 $16\times 16$ 块）**，每块展平线性投影为 Token，拼上可学习 `[CLS]` Token 与位置嵌入送入 Transformer Encoder |

**计算复杂度对比**：对序列长度 $T$、隐藏维度 $d$，计算 $Q K^\top$ 和 $A V$ 的时间复杂度为 **$O(T^2 d)$**，注意力矩阵显存为 **$O(T^2)$**；而线性投影与 FFN 复杂度为 **$O(T d^2)$**。当进入长上下文场景（$T \gg d$）时，自注意力关于长度的 **$O(T^2)$ 二次方复杂度**成为主要计算与显存瓶颈。

---

## 五、实战引导题

**思考与小练 1**：核对邓岳老师《大语言模型基础》课件第 35 页的完整张量形状追踪题：设输入序列含 $T = 5$ 个 Token，模型隐藏维度 $d = 8$，多头注意力共设 $h = 2$ 个头（每头维度 $d_k = d_v = 4$），FFN 中间扩维至 $d_{\text{ff}} = 32$，词表大小 $\lvert V \rvert = 1000$（单样本省略批维度 $B$，忽略偏置）。
（1）依次写出以下张量的二维形状：词嵌入参数表 $E$、输入矩阵 $X$、单个头的 $Q_1$、单个头的注意力权重矩阵 $A_1$、双头拼接输出 $\mathrm{Concat}(H_1, H_2)$、最终词表输出 Logits；
（2）计算 **1 个完整 Transformer Block**（含 1 个 MHA 层 + 1 个两层 FFN，暂不计 LN 参数）共有多少个权重参数？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：按矩阵乘法维度一步步传递；单层 Block 权重参数套 $\text{MHA}(4d^2) + \text{FFN}(2 \times d \times d_{\text{ff}})$。

**完整解答**：

1. **全链路张量形状表**：
   - 词嵌入参数表 $E$：**$1000 \times 8$**；
   - 输入表示矩阵 $X$：**$5 \times 8$**；
   - 单个头的查询矩阵 $Q_1 = X W_Q^{(1)}$：$(5 \times 8) \cdot (8 \times 4) = \mathbf{5 \times 4}$；
   - 单个头的注意力权重矩阵 $A_1$：$(5 \times 4) \cdot (4 \times 5) = \mathbf{5 \times 5}$（注意是 $T \times T$ 而非 $d_k \times d_k$）；
   - 双头拼接 $\mathrm{Concat}(H_1, H_2)$：两个 $5 \times 4$ 横向拼回 **$5 \times 8$**；
   - 最终词表输出 Logits：$(5 \times 8) \cdot (8 \times 1000) = \mathbf{5 \times 1000}$。
2. **单层 Block 权重参数量**（无偏置）：
   - MHA 四组投影（$W_Q, W_K, W_V, W_O$）：$4 \times (8 \times 8) = 256$ 个；
   - FFN 两层线性（$8 \to 32 \to 8$）：$8 \times 32 + 32 \times 8 = 512$ 个；
   - 合计：$256 + 512 = \mathbf{768}$ **个权重参数**（通用公式：标准 $d_{\text{ff}} = 4d$ 时，单层 Transformer Block 核心权重数恒为 $4d^2 + 8d^2 = \mathbf{12 d^2}$）。

</details>

**思考与小练 2**：设一张 RGB 图像分辨率为 $224 \times 224 \times 3$，送入标准 **ViT-Base** 模型：设定图像块（Patch）边长为 $P = 16$（不重叠切块），隐藏嵌入维度 $d = 768$，并在序列开头额外拼接 1 个可学习的分类汇总 `[CLS]` Token。
（1）这张图片一共被切成了多少个图像 Patch？喂进 Transformer Encoder 的总序列长度 $T$ 是多少？
（2）将每个 Patch 展平后线性投影到 $768$ 维的 Patch Embedding 层（含偏置）共有多少个可学习参数？为什么说这一步在数学上等价于一个特定参数的二维卷积层 `Conv2d`？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：（1）高宽各切 $224 / 16 = 14$ 块，加 1 个 `[CLS]` 得总长；（2）单个彩色块展平维度是 $16 \times 16 \times 3 = 768$。

**完整解答**：

1. **Patch 个数与序列总长**：
   $N_{\text{patches}} = \frac{224}{16} \times \frac{224}{16} = 14 \times 14 = \mathbf{196}$ **个图像块**；
   加上开头 1 个 `[CLS]` Token，进入编码器的总序列长度为 $T = 196 + 1 = \mathbf{197}$（可学习绝对位置嵌入表形状也是 $197 \times 768$）。
2. **投影层参数量与卷积等价性**：
   每个 $16 \times 16 \times 3$ 彩色块展平长度为 $768$ 维，线性投影到 $768$ 维（带偏置）的参数量为 $(768 + 1) \times 768 = \mathbf{590,592}$ 个。
   由于对不重叠的 $16 \times 16$ 块逐块做相同权重的线性内积，在代码实现中一行 `nn.Conv2d(in_channels=3, out_channels=768, kernel_size=16, stride=16)` **在数学和参数上与“切块展平再过 Linear”完全恒等**。

</details>

**思考与小练 3**：横向对比 **CNN**、**RNN（LSTM）** 与 **Transformer（Self-Attention）** 处理长度为 $T$、特征维为 $d$（CNN 核宽为 $K$）的序列时的三项指标：（1）训练期时间维度能否并行计算？（2）首尾两个远距位置交互所需经过的最短网络路径长度是多少？（3）单层计算复杂度分别是多少？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：对照 Vaswani 原论文 Table 1 核对串并行依赖、最大跳数与矩阵乘次数。

**完整解答**：

- **训练并行度**：**RNN 为 $O(T)$ 顺序步（无法在时间轴并行）**；而 **CNN 与 Transformer 均为 $O(1)$ 顺序步（全序列完全并行）**。
- **首尾远距依赖的最短交互路径长度**：**Transformer 为 $O(1)$**（任意两位置一步点积直连）；**RNN 为 $O(T)$**（需串行传递 $T$ 步）；普通步幅为 1 的 **CNN 为 $O(T / K)$**（空洞卷积可缩至 $O(\log_K T)$）。
- **单层计算时间复杂度**：**Transformer 自注意力为 $O(T^2 d)$**；**RNN 为 $O(T d^2)$**；**一维卷积为 $O(K T d^2)$**。

</details>
