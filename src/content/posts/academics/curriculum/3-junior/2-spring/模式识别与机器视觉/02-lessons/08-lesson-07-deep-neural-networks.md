---
title: "第七讲 · 深度神经网络：反向传播、CNN 与 Transformer"
description: "从多层感知机反向传播与正则化出发，完整拆解 CNN 卷积参数量、输出尺寸、空洞/转置卷积与感受野递推，再打通 RNN 瓶颈到缩放点积自注意力的数学机制"
date: 2026-08-22
updated: 2026-12-03
tags: ["AI", "数学"]
---

从这一讲开始，我们从上半场的“传统统计模式识别”跨入下半场的“深度机器视觉”。在传统模式识别流水线里，特征提取（比如手工设计边缘算子或 PCA）和分类器（比如 SVM）是分开的两截：如果前端抽出来的特征丢了关键语义，后端分类器再精妙也无从补救。

深度学习把“抽特征”和“做判别”融进同一个可微复合函数里，直接输入原始像素矩阵或序列，靠反向传播让数据自己决定每一层该提取什么表征。本讲把现代视觉的三大网络底座——**多层神经网络训练机制、卷积神经网络（CNN）与 Transformer 自注意力机制**——从公式到数字算例一次拆透。

![典型 CNN 从卷积和采样逐步得到全局分类结果](/images/pattern-recognition-vision/cnn-architecture.png)

---

## 一、多层神经网络：激活函数、反向传播与正则化

### 1. 为什么没有非线性激活函数，叠一百层也白搭

第一讲我们看到单层感知机连二维异或（XOR）都切不开。很自然的想法是把多层线性变换串起来：第一层算 $\mathbf{h} = \mathbf{W}_1 \mathbf{x} + \mathbf{b}_1$，第二层算 $\mathbf{z} = \mathbf{W}_2 \mathbf{h} + \mathbf{b}_2$。但如果中间不加任何非线性操作，直接把第一式代入第二式：

$$
\mathbf{z} = \mathbf{W}_2(\mathbf{W}_1 \mathbf{x} + \mathbf{b}_1) + \mathbf{b}_2 = (\underbrace{\mathbf{W}_2 \mathbf{W}_1}_{\tilde{\mathbf{W}}})\mathbf{x} + (\underbrace{\mathbf{W}_2 \mathbf{b}_1 + \mathbf{b}_2}_{\tilde{\mathbf{b}}})
$$

两个矩阵相乘还是一个矩阵！**无论堆叠一百层还是一千层纯线性层，合并展开后永远等价于单层线性分类器，决策面依然只能是一张平坦的超平面**。只有每做完一次仿射变换就套一层逐元素**非线性激活函数** $\sigma(\cdot)$，网络才能把原空间反复折叠变换，逼近任意复杂的非线性分类边界（万能近似定理）。

课程常考三代激活函数的演进因果：

- **Sigmoid** $\sigma(z) = \frac{1}{1 + e^{-z}} \in (0, 1)$ 与 **Tanh** $\tanh(z) = \frac{e^z - e^{-z}}{e^z + e^{-z}} \in (-1, 1)$：早期标配，但硬伤是**两端饱和导致梯度消失**——以 Sigmoid 为例，其导数 $\sigma'(z) = \sigma(z)(1 - \sigma(z))$ 在 $z=0$ 处最大也只有 $\frac{1}{4} = 0.25$；当 $\lvert z \rvert > 5$ 进入饱和区时导数趋近 $0$。反向传播每穿过一层就要连乘一次 $\le 0.25$ 的因子，传过 $10$ 层后梯度至少衰减 $0.25^{10} < 10^{-6}$ 倍，浅层权重几乎无法更新！此外指数运算慢，且 Sigmoid 输出恒正（非零均值）会导致权重梯度同号走锯齿折线。
- **ReLU（修正线性单元）**：$\operatorname{ReLU}(z) = \max(0, z)$。正半轴导数恒等于 **$1$**（无指数开销，且彻底消除了正区间的连乘梯度衰减），负半轴直接置 $0$ 提供稀疏非线性。它的隐患叫 **Dead ReLU（神经元死亡）**：若学习率过大把偏置更新成很大的负数，某神经元对所有训练样本输入 $z < 0$，前向输出恒 $0$、反向导数也恒 $0$，该神经元从此停止更新。
- **Leaky ReLU** $\max(\alpha z, z)$（负半轴保留小斜率如 $\alpha = 0.01$ 救活负区间梯度）与 **GELU**（高斯误差线性单元，Transformer / ViT 标配平滑激活）。

### 2. Softmax 交叉熵损失与链式法则反向传播手算

做 $C$ 类分类时，网络最后一层输出未归一化的原始打分向量（Logits）$\mathbf{z} = [z_1, \dots, z_C]^{\mathsf{T}}$，经 **Softmax** 转化为非负且和为 $1$ 的预测概率分布，并用**交叉熵损失（Cross-Entropy Loss，实质即真实标签条件分布的负对数似然 MLE）**度量误差（设真实类别下标为 $y$，独热向量 $y_k = \mathbb{I}(k = y)$）：

$$
p_k = \frac{e^{z_k}}{\sum_{j=1}^C e^{z_j}}, \qquad L = -\sum_{k=1}^C y_k \ln p_k = -\ln p_y
$$

对任意第 $k$ 个打分 $z_k$ 求偏导（将 $\ln p_y = z_y - \ln\sum_j e^{z_j}$ 展开求导），得到极为简洁的误差梯度：

$$
\frac{\partial L}{\partial z_k} = p_k - y_k
$$

预测概率减去真实 $0/1$ 标签就是误差梯度！我们拿一个**双层极简标量网络**亲手走完一轮前向传播与**反向传播（Backpropagation）**：设输入 $x = 2$，真实目标 $t = 1$，第一层 $z_1 = w_1 x$（初值 $w_1 = 0.5$），经 $\operatorname{ReLU}$ 得 $h = \max(0, z_1)$，第二层预测 $\hat{y} = w_2 h$（初值 $w_2 = 2$），平方损失 $L = \frac{1}{2}(\hat{y} - t)^2$，学习率 $\eta = 0.1$：

- **前向计算（缓存各节点中间值）**：$z_1 = 0.5 \times 2 = 1.0 > 0 \implies h = \operatorname{ReLU}(1.0) = 1.0 \implies \hat{y} = 2 \times 1.0 = 2.0 \implies L = \frac{1}{2}(2.0 - 1.0)^2 = 0.5$；
- **反向链式求导（从损失端往回逐层乘局部导数）**：
  - 顶层误差信号：$\frac{\partial L}{\partial \hat{y}} = \hat{y} - t = 2.0 - 1.0 = 1.0$；
  - 对 $w_2$ 的梯度：$\frac{\partial L}{\partial w_2} = \frac{\partial L}{\partial \hat{y}} \cdot \frac{\partial \hat{y}}{\partial w_2} = 1.0 \times h = 1.0$；
  - 反传回隐层 $h$ 再穿过 ReLU（因 $z_1 = 1.0 > 0$，局部导数 $\operatorname{ReLU}'(1.0) = 1$）：$\frac{\partial L}{\partial z_1} = \frac{\partial L}{\partial \hat{y}} \cdot w_2 \cdot 1 = 1.0 \times 2 \times 1 = 2.0$；
  - 对 $w_1$ 的梯度：$\frac{\partial L}{\partial w_1} = \frac{\partial L}{\partial z_1} \cdot x = 2.0 \times 2 = 4.0$；
- **梯度下降更新**：$w_1^{\text{new}} = 0.5 - 0.1 \times 4.0 = 0.1$，$w_2^{\text{new}} = 2.0 - 0.1 \times 1.0 = 1.9$（代回验算新预测 $\hat{y}^{\text{new}} = 1.9 \times (0.1 \times 2) = 0.38$，损失从 $0.5$ 降到了 $0.1922$）。

### 3. 正则化与归一化防崩机制

深层网络参数动辄上千万，为了防止死记硬背训练集噪声，常用三类稳定与抗过拟合机制：

- **$L_2$ 正则化（Weight Decay 权重衰减）**：总损失加上 $\frac{\lambda}{2}\lVert \mathbf{W} \rVert_F^2$，求导后每次更新令权重先缩水 $(1 - \eta\lambda)\mathbf{W}$，抑制个别权重畸形过大；
- **Dropout（随机失活）**：训练时每个前向步以概率 $p$ 随机把隐层神经元输出抹零（再除以 $1-p$ 做 Inverted Dropout 保持期望幅值不变），测试时全员开启——迫使神经元不能互相依赖搞共适应（Co-adaptation），相当于隐式训练了多个子网络的集成；
- **归一化层（BatchNorm vs LayerNorm）**：CNN 标配 **Batch Normalization（BN）**，沿 `(N, H, W)` 跨样本对每个通道做零均值单位方差归一化；序列长度不定或小 Batch 的 Transformer 标配 **Layer Normalization（LN）**，在**单个样本内部**跨所有特征维度做归一化，不依赖 Batch 大小。

---

## 二、卷积神经网络（CNN）：砍掉冗余参数的三大视觉先验

### 1. 为什么不能把图像直接喂给全连接网络

算一笔简单的账：一张很小的 $100 \times 100$ 彩色 RGB 图片，拉平成向量有 $100 \times 100 \times 3 = 30{,}000$ 个像素输入。如果第一层全连接隐藏层放 $1000$ 个神经元，单这一层的权重矩阵就有：

$$
30{,}000 \times 1000 = 3 \times 10^7
$$

若是高清 $1000 \times 1000$ 图片，第一层直接飙到三十亿参数，显存撑爆，而且拉平向量彻底破坏了像素之间的二维邻接结构。CNN 依据自然图像的三条物理先验（**归纳偏置**）砍掉了冗余连接：

1. **空间局部性（Locality $\to$ 局部连接）**：识别“鸟嘴”或“桌角”不需要同时看左上角的天空和右下角的草地，只需看 $3 \times 3$ 或 $5 \times 5$ 的局部邻域窗口；
2. **平移等变性（Translation Equivariance $\to$ 权重共享）**：鸟嘴出现在画面左上角和出现在右下角，底层边缘特征是一样的！直接拿**同一个滤波器（Filter / 卷积核）滑遍全图共享同一组权重**；
3. **局部平移不变性（下采样鲁棒 $\to$ 池化层）**：对特征图做适度空间降采样，既成倍压缩后续特征图分辨率，又对微小像素位移保持输出稳定。

### 2. 卷积层维度、参数量与输出尺寸必考公式

设输入特征图张量形状为 $H \times W \times C_{\mathrm{in}}$，本层配置 $C_{\mathrm{out}}$ 个空间尺寸为 $K_h \times K_w$ 的卷积核：

- **卷积核维度铁律**：每一个卷积核都必须同时穿透全部输入通道做三维内积再加一个标量偏置 $b$，所以单个核的形状是 $K_h \times K_w \times C_{\mathrm{in}}$；共有 $C_{\mathrm{out}}$ 个核，故整层权重是一个**四维张量** $K_h \times K_w \times C_{\mathrm{in}} \times C_{\mathrm{out}}$，每个核扫出一张二维特征图，拼起来正好得到 $C_{\mathrm{out}}$ 个输出通道！
- **卷积层可学习参数量公式（必考，注意与输入图宽高 $H, W$ 完全无关！）**：

$$
\text{Params} = (K_h \times K_w \times C_{\mathrm{in}} + 1) \times C_{\mathrm{out}}
$$

（若关闭偏置 `bias=False` 则去掉 $+1$。对比刚才 $100 \times 100 \times 3$ 的图：用 $16$ 个 $3 \times 3$ 卷积核提取特征，参数量仅仅是 $(3 \times 3 \times 3 + 1) \times 16 = 448$ 个！）

- **输出特征图空间尺寸公式（2025/2026 春真题必考）**：设原边长为 $H$，边缘补零填充（Padding）为 $P$，核边长为 $K$，滑动步长（Stride）为 $S$，则输出边长为：

$$
H_{\mathrm{out}} = \left\lfloor \frac{H + 2P - K}{S} \right\rfloor + 1
$$

最常用的“等尺寸卷积（Same Padding）”组合是 **$K = 3, S = 1, P = 1$**，代入得 $\lfloor(H + 2 - 3)/1\rfloor + 1 = H$，分辨率保持不变。顺带澄清一个概念辨析题：严格信号处理里的数学卷积需要先将核矩阵旋转 $180^\circ$ 再滑窗相乘求和，而深度学习框架里**不翻转直接对应位置点积**，严格名字叫**二维互相关（Cross-Correlation）**——因为核权重是随机初始化后从数据中学出来的，翻不翻转等价于学出中心对称的另一组权重，表征能力完全一致。

### 3. 池化、空洞卷积、转置卷积与感受野递推手算

- **池化层（Pooling，2026 春填空第 6 题直考）**：常用两种下采样方法是**最大池化（Max Pooling，取窗口内最大值，保留最显著边缘纹理响应）**与**平均池化（Average Pooling，取窗口内均值，平滑汇总全局背景）**。常见配置 $K = 2, S = 2, P = 0$ 直接把宽高各砍半，且**池化层拥有 $0$ 个可学习参数**。
- **空洞卷积（Dilated / Atrous Convolution）**：在标准 $K \times K$ 核相邻元素之间塞入 $D - 1$ 个零空隙（膨胀率 $D \ge 1$，$D=1$ 为普通卷积），参数量不增加、特征图分辨率也不缩小，却把等效核尺寸撑大到了：

$$
K' = K + (K - 1)(D - 1)
$$

（例如 $3 \times 3$ 核取膨胀率 $D = 2$，等效于 $3 + 2 \times 1 = 5 \times 5$ 的视野，第九讲语义分割 DeepLab 就靠它保分辨率扩视野。）

- **转置卷积（Transposed Convolution，2026 春选择第 8 题直考）**：常用于**上采样、放大特征图空间分辨率**（如语义分割 FCN / U-Net 解码器恢复原图尺寸、GAN 生成器从低维特征生成高分辨率图像）。它不是把普通卷积矩阵求数学逆，而是把低分辨率输入的每个标量值乘上整个卷积核铺到高分辨率画布上，**重叠格子把贡献相加**，输出尺寸为 $H_{\mathrm{out}} = (H_{\mathrm{in}} - 1)S - 2P + K$。手算验证：输入 $2 \times 2$ 矩阵 $\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$，核 $2 \times 2$ 全 $1$ 矩阵 $\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$，取 $S = 1, P = 0$，四个块在 $3 \times 3$ 画布上错位叠加：

$$
\begin{pmatrix} 1 & 1 & 0 \\ 1 & 1 & 0 \\ 0 & 0 & 0 \end{pmatrix} + \begin{pmatrix} 0 & 2 & 2 \\ 0 & 2 & 2 \\ 0 & 0 & 0 \end{pmatrix} + \begin{pmatrix} 0 & 0 & 0 \\ 3 & 3 & 0 \\ 3 & 3 & 0 \end{pmatrix} + \begin{pmatrix} 0 & 0 & 0 \\ 0 & 4 & 4 \\ 0 & 4 & 4 \end{pmatrix} = \begin{pmatrix} 1 & 3 & 2 \\ 4 & 10 & 6 \\ 3 & 7 & 4 \end{pmatrix}
$$

- **感受野（Receptive Field）递推手算**：第 $l$ 层特征图上的一个像素点，往回追溯能“看”到原始输入图像上多大一块正方形区域？设 $RF_0 = 1$，第 $l$ 层核大小（空洞卷积则代入 $K'_l$）为 $K_l$、步长为 $S_l$，则递推公式为：

$$
RF_l = RF_{l-1} + (K_l - 1) \prod_{i=1}^{l-1} S_i
$$

手算一个经典 3 层串：输入图 $\xrightarrow{\text{Conv } 3\times 3, S=1}$ 第 1 层 $RF_1 = 1 + (3-1)\times 1 = 3$；$\xrightarrow{\text{MaxPool } 2\times 2, S=2}$ 第 2 层 $RF_2 = 3 + (2-1)\times 1 = 4$；$\xrightarrow{\text{Conv } 3\times 3, S=1}$ 第 3 层（此时前面累积步长乘积 $1 \times 2 = 2$）$RF_3 = 4 + (3-1)\times 2 = 8$！池化把步长翻倍后，后面每一层卷积的感受野扩张速度也跟着翻倍。

---

## 三、从 RNN 序列瓶颈到 Transformer 自注意力机制

### 1. RNN 为什么在长序列和并行硬件上受限

处理机器翻译或图像描述生成（Image Captioning）等序列任务时，循环神经网络（RNN）靠维护一个随时间步传递的**隐状态向量** $\mathbf{h}_t = \tanh(\mathbf{W}_{hh}\mathbf{h}_{t-1} + \mathbf{W}_{xh}\mathbf{x}_t + \mathbf{b}_h)$ 当“记忆状态”。即便升级到带细胞状态与遗忘/输入/输出三门的 **LSTM**，它依然面临两个结构瓶颈：

1. **串行接力阻塞并行**：要算第 $t$ 步的 $\mathbf{h}_t$，必须等待第 $t-1$ 步的 $\mathbf{h}_{t-1}$ 先算完，GPU 无法在时间步维度并行计算；
2. **固定上下文瓶颈与远距离损耗**：传统 Encoder-Decoder 把整句几百个词塞进最后一个固定长度向量 $\mathbf{c} = \mathbf{h}_T$ 里传给解码器，长句前端信息严重丢失。

**Attention 机制**打破了这个固定瓶颈：保留全部词状态 $\{\mathbf{h}_1, \dots, \mathbf{h}_T\}$，Decoder 每吐出一个词时，拿当前状态 $\mathbf{s}_{t-1}$ 跟每个 $\mathbf{h}_i$ 算相关性打分 $e_{t,i} \to$ 经 Softmax 归一化为权重 $a_{t,i} \to$ 动态加权求和取出当前专属上下文 $\mathbf{c}_t = \sum_{i=1}^T a_{t,i}\mathbf{h}_i$。紧接着 2017 年 Vaswani 等人彻底去掉了底层的 RNN，让输入序列自己跟自己算全局注意力，提出了 **Transformer**。

### 2. 缩放点积自注意力（2026 春选择第 9 题与解答第 4 题必考）

给定长度为 $N$、特征维度为 $d_{\text{model}}$ 的输入 Token 矩阵 $\mathbf{X} \in \mathbb{R}^{N \times d_{\text{model}}}$，**自注意力（Self-Attention）**通过三个可学习的线性投影矩阵 $\mathbf{W}_Q, \mathbf{W}_K \in \mathbb{R}^{d_{\text{model}} \times d_k}$ 和 $\mathbf{W}_V \in \mathbb{R}^{d_{\text{model}} \times d_v}$，让每个 Token 同时生成三个向量：

$$
\mathbf{Q} = \mathbf{X}\mathbf{W}_Q, \qquad \mathbf{K} = \mathbf{X}\mathbf{W}_K, \qquad \mathbf{V} = \mathbf{X}\mathbf{W}_V
$$

- **Query（查询向量 $\mathbf{q}_i$）**：第 $i$ 个位置发出的检索提问；
- **Key（键向量 $\mathbf{k}_j$）**：第 $j$ 个位置用于被匹配的索引标签（**计算两个 Token 匹配程度时，正是拿 Query 与 Key 做内积**）；
- **Value（值向量 $\mathbf{v}_j$）**：匹配后第 $j$ 个位置真正被加权提取的内容特征。

矩阵形式的**缩放点积注意力（Scaled Dot-Product Attention）**公式为：

$$
\operatorname{Attention}(\mathbf{Q}, \mathbf{K}, \mathbf{V}) = \operatorname{softmax}\!\left( \frac{\mathbf{Q}\mathbf{K}^{\mathsf{T}}}{\sqrt{d_k}} \right) \mathbf{V}
$$

**必考追问：为什么要除以缩放因子 $\sqrt{d_k}$？** 假设 $\mathbf{q}$ 和 $\mathbf{k}$ 的各个分量相互独立，且均值为 $0$、方差为 $1$。那么它们的点积 $q \cdot k = \sum_{m=1}^{d_k} q_m k_m$ 是 $d_k$ 个独立零均值、方差为 $1$ 的随机变量之和：

$$
E[q \cdot k] = 0, \qquad \operatorname{Var}(q \cdot k) = \sum_{m=1}^{d_k} 1 = d_k
$$

当维度较大（例如 $d_k = 64$ 或 $512$）时，点积数值的标准差放大到了 $\sqrt{d_k}$，部分内积绝对值极大；送进 $\operatorname{softmax}$ 后分布变得极度尖锐（近似 one-hot），落入 **Softmax 梯度接近 $0$ 的饱和区**，导致梯度消失！**除以 $\sqrt{d_k}$ 正好把点积的方差拉回 $1$**，保证训练初期梯度平稳传导。

### 3. 具体数字手算：2 个 Token 跑完一遍 Self-Attention

设序列有 $N = 2$ 个 Token，$d_k = d_v = 2$，投影后得到：

$$
\mathbf{Q} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}, \qquad \mathbf{K} = \begin{pmatrix} 1 & 0 \\ 1 & 0 \end{pmatrix}, \qquad \mathbf{V} = \begin{pmatrix} 2 & 0 \\ 0 & 4 \end{pmatrix}
$$

- **算缩放相关性打分矩阵**：$\mathbf{Q}\mathbf{K}^{\mathsf{T}} = \begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix}$，除以 $\sqrt{2}$ 得 $\begin{pmatrix} 1/\sqrt{2} & 1/\sqrt{2} \\ 0 & 0 \end{pmatrix}$；
- **逐行做 Softmax**：第 1 行两数相等，归一化后为 $(0.5, 0.5)$；第 2 行两数同为 $0$（$e^0 = 1$），归一化后也为 $(0.5, 0.5)$，故注意力矩阵 $\mathbf{A} = \begin{pmatrix} 0.5 & 0.5 \\ 0.5 & 0.5 \end{pmatrix}$；
- **对 $\mathbf{V}$ 加权汇聚输出**：$\mathbf{Y} = \mathbf{A}\mathbf{V} = \begin{pmatrix} 0.5 & 0.5 \\ 0.5 & 0.5 \end{pmatrix}\begin{pmatrix} 2 & 0 \\ 0 & 4 \end{pmatrix} = \begin{pmatrix} 1 & 2 \\ 1 & 2 \end{pmatrix}$。

### 4. 位置编码、多头注意力与 Encoder-Decoder 全貌

- **置换等变性与位置编码（Positional Encoding）**：如果打乱输入矩阵 $\mathbf{X}$ 的行顺序，纯自注意力的输出也只是对应行跟着调换位置，本身**不包含任何先后顺序信息**。为了注入语序或图像块空间坐标，必须在进入第一层前给输入加上正余弦或可学习的**位置编码向量**：$\mathbf{Z}_0 = \mathbf{X} + \mathbf{P}$。
- **多头自注意力（Multi-Head Attention, MHA）**：并行设 $h$ 个独立的注意力头（通常每个头维度 $d_k = d_{\text{model}} / h$），让不同头在不同子空间同时捕获多类依赖关系，最后拼接乘输出矩阵：$\operatorname{MHA}(\mathbf{X}) = \operatorname{Concat}(\text{head}_1, \dots, \text{head}_h)\mathbf{W}_O$。
- **Transformer 结构分工**：**Encoder Block** 由 `MHA -> Add & LayerNorm -> FFN -> Add & LayerNorm` 堆叠而成，支持双向全局感知（BERT 和 ViT 只用 Encoder）；**Decoder Block** 则包含防偷看未来词的下三角掩码自注意力（**Masked Self-Attention**）以及拿解码状态作 $\mathbf{Q}$、编码器输出作 $\mathbf{K}, \mathbf{V}$ 的**交叉注意力（Cross-Attention）**。

---

## 四、CNN、RNN 与 Transformer 核心特性总表

| 架构 | 归纳偏置（先验假设） | 能否并行训练 | 任意两点最大交互路径长度 | 主要计算瓶颈 |
| --- | --- | --- | --- | --- |
| **CNN** | 强（局部性 + 空间平移等变性） | 能 | 需堆叠多层逐步扩大感受野 | 大核或高通道卷积乘加 |
| **RNN / LSTM** | 时间顺序马尔可夫递推 | **不能**（时间步严格串行） | $O(N)$（首尾相隔 $N$ 步，易遗忘） | 串行等待延迟与长程梯度衰减 |
| **Transformer** | 极弱（需显式加位置编码） | **能**（全序列矩阵并行） | **$O(1)$**（第 1 层任意两位置一步直连） | 全局注意力矩阵 **$O(N^2)$** 显存与算力 |

---

**思考与小练 1（2025/2026 春真题高频：CNN 尺寸、参数量与感受野连环手算）**：一张输入尺寸为 $64 \times 64 \times 3$ 的彩色图片依次流经如下三层网络：

- `Conv1`：$32$ 个 $5 \times 5$ 卷积核，步长 $S = 1$，填充 $P = 2$（含偏置），接 ReLU；
- `Pool1`：$2 \times 2$ 最大池化，步长 $S = 2$，填充 $P = 0$；
- `Conv2`：$64$ 个 $3 \times 3$ 空洞卷积核，膨胀率 $D = 2$，步长 $S = 1$，填充 $P = 2$（含偏置）。

请计算：（1）每一层输出特征图的空间尺寸与通道数；（2）这三层各自的可学习参数个数；（3）`Conv2` 输出特征图上单个神经元在原始 $64 \times 64$ 输入图上的感受野边长。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：遇到 `Conv2` 空洞卷积（$K=3, D=2$），先算出它的等效核边长 $K'_2 = 3 + (3-1)(2-1) = 5$！算输出尺寸和感受野时把 $K'_2 = 5$ 代进去，但算参数量时仍然是真实的 $3 \times 3 = 9$ 个权重（空洞里填的是固定 $0$，不是可学习参数）！

**完整解答**：

1. **逐层输出特征图形状**：
   - `Conv1`：$H_1 = \lfloor\frac{64 + 2 \times 2 - 5}{1}\rfloor + 1 = 64$，输出形状为 **$64 \times 64 \times 32$**；
   - `Pool1`：$H_2 = \lfloor\frac{64 + 0 - 2}{2}\rfloor + 1 = 32$，通道数不变，输出形状为 **$32 \times 32 \times 32$**；
   - `Conv2`：膨胀率 $D=2$ 的 $3 \times 3$ 核等效跨度为 $K'_2 = 3 + (3-1)(2-1) = 5$，故 $H_3 = \lfloor\frac{32 + 2 \times 2 - 5}{1}\rfloor + 1 = 32$，输出形状为 **$32 \times 32 \times 64$**。
2. **逐层可学习参数量**：
   - `Conv1`：$(5 \times 5 \times 3 + 1) \times 32 = 76 \times 32 = 2{,}432$ 个；
   - `Pool1`：**$0$ 个**（池化无参数）；
   - `Conv2`：空洞不增加参数，仍按 $3 \times 3$ 算：$(3 \times 3 \times 32 + 1) \times 64 = 289 \times 64 = 18{,}496$ 个。
3. **感受野递推（初值 $RF_0 = 1$）**：
   - `Conv1` 后：$RF_1 = 1 + (5 - 1) \times 1 = 5$（累积步长 $1$）；
   - `Pool1` 后：$RF_2 = 5 + (2 - 1) \times 1 = 6$（更新累积步长为 $1 \times 2 = 2$）；
   - `Conv2` 后（代入等效核跨度 $K'_2 = 5$）：$RF_3 = 6 + (5 - 1) \times 2 = 14$，即感受野为 **$14 \times 14$**。

**易错提醒**：空洞卷积**算输出分辨率与感受野用等效核 $K'$，算参数量与乘加次数用原核 $K$**，切勿混淆。

</details>

**思考与小练 2（对称性陷阱：为什么神经网络权重绝不能全部初始化为 0）**：线性回归或逻辑回归把权重全部初始化为 $0$ 照样能正常梯度下降收敛；如果把一个含 $100$ 个隐藏层神经元的多层全连接网络（或 Transformer 多头注意力的所有头）权重全部初始化为相同的常数 $0$，反向传播训练会发生什么问题？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：假设第 1 层第 $1$ 号神经元和第 $2$ 号神经元的权重行向量完全相同，看它们前向算出的激活值是否相同，再看反向传播分给它们的梯度是否相同。

**完整解答**：

会发生**对称性死锁（Symmetry Problem）**：

1. 若所有权重初始化为 $0$，在反向传播链式法则 $\frac{\partial L}{\partial \mathbf{z}_1} = \mathbf{W}_2^{\mathsf{T}}\frac{\partial L}{\partial \mathbf{z}_2}$ 中，因 $\mathbf{W}_2 = \mathbf{0}$，第一层收到的反传梯度直接全变成 $\mathbf{0}$，无法有效更新；
2. 即便全部初始化为同一个非零常数 $c \ne 0$，同一隐藏层全部 $100$ 个神经元接收完全相同的输入、执行完全相同的运算，前向激活值 $h_1 = h_2 = \dots = h_{100}$ 全相等，反向求得的梯度 $\nabla_{\mathbf{w}_1} L = \dots = \nabla_{\mathbf{w}_{100}} L$ 也每一轮都完全相同！训练到底这 $100$ 个神经元学出来的权重依然彼此克隆，整层宽度 $100$ 退化成了**仅仅 $1$ 个神经元**，丧失了多特征/多头分工表达能力。因此神经网络必须用随机初始化打破对称性。

**易错提醒**：第十三讲学 LoRA 低秩微调 $\Delta \mathbf{W} = \mathbf{B}\mathbf{A}$ 时，LoRA 把 $\mathbf{B}$ 全零初始化以保证起步 $\Delta\mathbf{W}=\mathbf{0}$，但 **$\mathbf{A}$ 必须高斯随机初始化**，绝不能两个都置零，道理完全相通。

</details>

**思考与小练 3（Transformer 掩码自注意力计算实战）**：在自回归解码器（Decoder）中处理长度为 $3$ 的序列时，假设尚未加掩码前算得的缩放点积打分矩阵 $\mathbf{S} = \frac{\mathbf{Q}\mathbf{K}^{\mathsf{T}}}{\sqrt{d_k}} = \begin{pmatrix} 0 & 5 & 9 \\ 0 & 0 & 8 \\ 0 & 0 & 0 \end{pmatrix}$。请对 $\mathbf{S}$ 施加因果下三角掩码（Causal Mask，禁止第 $i$ 个位置关注任何 $j > i$ 的未来位置），写出掩码后的打分矩阵以及经过逐行 $\operatorname{softmax}$ 后的注意力权重矩阵 $\mathbf{A}$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：要在 $\operatorname{softmax}$ 之后让未来位置 $j > i$ 的权重严格等于 $0$，在进入 $\operatorname{softmax}$ **之前**应该把上三角元素替换成 $0$ 还是 $-\infty$？注意 $e^0 = 1 \ne 0$，只有 $e^{-\infty} = 0$！

**完整解答**：

因果掩码是将主对角线上方（$j > i$）的所有未来位置打分置为 **$-\infty$**：

$$
\mathbf{S}_{\text{masked}} = \begin{pmatrix} 0 & -\infty & -\infty \\ 0 & 0 & -\infty \\ 0 & 0 & 0 \end{pmatrix}
$$

利用 $e^0 = 1$ 与 $\lim_{z \to -\infty} e^z = 0$，逐行做 Softmax 归一化：

- 第 1 行：$\bigl(\frac{1}{1+0+0}, 0, 0\bigr) = (1, 0, 0)$；
- 第 2 行：$\bigl(\frac{1}{1+1+0}, \frac{1}{2}, 0\bigr) = (0.5, 0.5, 0)$；
- 第 3 行：$\bigl(\frac{1}{3}, \frac{1}{3}, \frac{1}{3}\bigr)$。

最终因果注意力权重矩阵为：

$$
\mathbf{A} = \begin{pmatrix} 1 & 0 & 0 \\ 0.5 & 0.5 & 0 \\ 1/3 & 1/3 & 1/3 \end{pmatrix}
$$

**易错提醒**：千万别答“把上三角元素乘以 $0$ 置零”！在进入 Softmax 前置零会变成 $e^0 = 1$ 照样分走大量注意力权重，**必须在 Softmax 之前置为 $-\infty$（代码中常填 `-1e9`）**。

</details>
