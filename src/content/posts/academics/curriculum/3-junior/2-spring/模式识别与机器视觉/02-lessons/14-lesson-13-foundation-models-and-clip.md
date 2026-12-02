---
title: "第十三讲 · 视觉基础大模型：对比学习、CLIP 与参数高效微调 PEFT"
description: "从无标注自监督对比学习与 InfoNCE 损失出发，手算 CLIP 对称图文对比矩阵与零样本开放词表分类，再深入对比 Prompt Tuning、Adapter 与 LoRA 低秩微调参数算账"
date: 2026-08-22
updated: 2026-12-03
tags: ["AI", "数学"]
---

传统监督视觉模型（如在 ImageNet 上训练的 ResNet 或 ViT）在实际应用中面临两道瓶颈：

第一是**人工标注成本高且受困于闭集分类**：训练 $1000$ 类分类器需要人工逐张标注百万图片；且输出层分类头 $\mathbf{W} \in \mathbb{R}^{D \times 1000}$ 一旦训完固定，遇到训练词表之外的第 $1001$ 类新物体就完全无法识别。

第二是**大模型全量微调开销巨大**：在预训练大模型基础上使用下游任务数据继续训练以适配任务的过程称为**微调（Fine-Tuning，2026 春填空第 10 题考点）**。面对百亿参数大模型，若每个下游任务都做全参数微调并独立存储一份完整权重副本，显存与存储成本极高。

本讲串联解决这两大瓶颈的三项核心技术：**自监督对比学习（无标注学视觉表征）$\to$ CLIP 跨模态图文对齐（开放词表零样本分类）$\to$ PEFT 参数高效微调（冻结主干低成本适配）**。

---

## 一、自监督对比学习与 InfoNCE 损失

### 1. 不靠人工标签构造正负样本对

面对海量无标签图片，**对比学习（Contrastive Learning，代表模型 SimCLR、MoCo）**的核心思想是：**在低维嵌入空间中，拉近相似的正样本对（Positive Pair），推远不相似的负样本对（Negative Pairs）**。

正负样本直接通过**随机数据增强（Data Augmentation）**自动生成：

1. 对同一张原始图像 $\mathbf{x}_i$ 独立施加两次随机增强（如随机裁剪、水平翻转、颜色抖动），得到的两个视图仍表达同一语义主体，构成**正样本对**；同一批次（或特征队列）内其余不同图像生成的视图均作为**负样本**；
2. 经编码器（CNN 或 ViT）提取特征并做 $L_2$ 单位归一化，使向量内积 $\mathbf{q} \cdot \mathbf{k}$ 直接等于余弦相似度。

### 2. InfoNCE 损失公式与温度系数 $\tau$

设查询样本为 $\mathbf{q}_i$，其正样本为 $\mathbf{k}_i^+$，全部 $N$ 个候选样本（含 $1$ 正 $N-1$ 负）为 $\{\mathbf{k}_1, \dots, \mathbf{k}_N\}$，对比损失采用 **InfoNCE Loss**：

$$
\mathcal{L}_{\text{InfoNCE}} = -\frac{1}{N}\sum_{i=1}^N \ln \frac{\exp(\mathbf{q}_i \cdot \mathbf{k}_i^+ / \tau)}{\sum_{j=1}^N \exp(\mathbf{q}_i \cdot \mathbf{k}_j / \tau)}
$$

其数学本质是 **$N$ 分类 Softmax 交叉熵损失**——促使查询样本与正样本的相似度在所有候选中最高。公式中的 **$\tau > 0$ 为温度系数（Temperature）**，用于调节分布平滑度与困难负样本关注度：$\tau$ 较小时会放大相似度差异，重点推开与正样本最易混淆的困难负样本（过小则训练不稳定）；$\tau$ 较大时分布趋于平缓。

---

## 二、CLIP：4 亿图文跨模态对齐与零样本开放词表分类

2021 年 OpenAI 提出的 **CLIP（Contrastive Language-Image Pre-training）** 利用互联网上天然存在的 **4 亿对（WIT 数据集）图像-文本配对数据**，把图像与自然语言直接对齐到同一个多模态向量空间。

![CLIP 把图像和文本编码到同一个语义空间](/images/pattern-recognition-vision/clip-shared-space.png)

### 1. 双编码器架构与 $N \times N$ 对称对比矩阵

CLIP 包含两个并行的编码器：**图像编码器**（ResNet 或 ViT）与**文本编码器**（Transformer），各自经过线性投影层并做 $L_2$ 归一化，输出同维度的单位向量 $\mathbf{I}_i, \mathbf{T}_i \in \mathbb{R}^d$。

![CLIP 用相似度矩阵拉高配对图文、压低错误组合](/images/pattern-recognition-vision/clip-contrastive-training.png)

每个训练批次输入 $N$ 个配对图文，计算全部两两余弦相似度拼成 **$N \times N$ 相似度矩阵** $S_{ij} = \mathbf{I}_i \cdot \mathbf{T}_j$：

- **主对角线上的 $N$ 个元素 $(i, i)$**：原始配对的图文，作为**正样本对**（拉高相似度）；
- **非对角线上的 $N^2 - N$ 个元素 $(i, j)\ (i \ne j)$**：错位组合，全部作为**负样本对**（压低相似度）。

分别沿行方向（图搜文 $\mathcal{L}_{I \to T}$）与列方向（文搜图 $\mathcal{L}_{T \to I}$）计算 InfoNCE 交叉熵损失再取平均（其中温度参数 $\tau$ 在 CLIP 中设为**可学习标量参数**）。

### 2. 具体数字手算：$N = 2$ 图文批次完整计算 CLIP 对称损失

设批次大小 $N = 2$，当前温度系数 $\tau = 0.5$（除以 $\tau$ 即乘以 $2$），两组已单位化的图文向量分别为：

- 第 1 对：$\mathbf{I}_1 = [1, 0]^{\mathsf{T}}$，$\mathbf{T}_1 = [0.8, 0.6]^{\mathsf{T}}$；
- 第 2 对：$\mathbf{I}_2 = [0, 1]^{\mathsf{T}}$，$\mathbf{T}_2 = [0, 1]^{\mathsf{T}}$。

- **第 1 步：计算 $2 \times 2$ 余弦相似度矩阵 $\mathbf{S}$ 与缩放打分矩阵 $\mathbf{Z} = \mathbf{S} / \tau$**：

$$
\mathbf{S} = \begin{pmatrix} 0.8 & 0 \\ 0.6 & 1.0 \end{pmatrix} \xrightarrow{\div 0.5} \mathbf{Z} = \begin{pmatrix} 1.6 & 0 \\ 1.2 & 2.0 \end{pmatrix}
$$

- **第 2 步：按行算“图找文”损失 $\mathcal{L}_{I \to T}$**：
  - 第 1 行：$-\ln\frac{e^{1.6}}{e^{1.6} + e^0} \approx 0.184$；第 2 行：$-\ln\frac{e^{2.0}}{e^{1.2} + e^{2.0}} \approx 0.371$ $\implies \mathcal{L}_{I \to T} = 0.2775$；
- **第 3 步：按列算“文找图”损失 $\mathcal{L}_{T \to I}$**：
  - 第 1 列：$-\ln\frac{e^{1.6}}{e^{1.6} + e^{1.2}} \approx 0.513$；第 2 列：$-\ln\frac{e^{2.0}}{e^0 + e^{2.0}} \approx 0.127$ $\implies \mathcal{L}_{T \to I} = 0.3200$；
- **第 4 步：对称平均总损失**：$\mathcal{L}_{\text{CLIP}} = \frac{0.2775 + 0.3200}{2} = \mathbf{0.2988}$。

### 3. Zero-Shot 零样本分类流程与局限（2026 春选择第 10 题直考）

![CLIP 用文本提示构造开放词表分类器](/images/pattern-recognition-vision/clip-zero-shot.png)

CLIP 实现 **Zero-Shot 分类的核心依据是图像特征与文本特征在共享嵌入空间中的相似度对齐**，具体执行四步：

1. **构造文本提示**：将下游候选类别名填入提示模板（如 `a photo of a {class}`，消除孤立单词的多义性并对齐预训练图说句式）；
2. **提取文本特征**：送入文本编码器得到各类别的归一化文本向量 $\{\mathbf{w}_1, \dots, \mathbf{w}_C\}$；
3. **提取图像特征**：待测图像送入图像编码器得到归一化图像向量 $\mathbf{x}$；
4. **计算余弦相似度判类**：计算 $\mathbf{x} \cdot \mathbf{w}_c$，**选择相似度最高的文本所对应的类别作为预测输出**（支持任意开放词表新类别）。

**CLIP 的局限性**：① 在高度分布外（OOD）或抽象计数任务上较弱（例如在手写数字 MNIST 上零样本准确率仅约 $88\%$）；② 推理效果依赖手工设计的 Prompt 模板；③ 图文双塔仅靠顶层**简单点乘**交互，缺乏细粒度跨模态深度融合。

---

## 三、参数高效微调 PEFT：冻结主干低成本适配

**PEFT（Parameter-Efficient Fine-Tuning）** 的核心原则是：**冻结预训练大模型的绝大部分主体参数，仅引入或训练 $0.1\% \sim 1\%$ 的极少量参数适配下游任务**，大幅降低显存与多任务存储开销并缓解灾难性遗忘。

### 1. Prompt Tuning（提示微调）

不同于人工编写离散自然语言词的 **Hard Prompt**，**Prompt Tuning** 冻结整个模型，仅在输入端拼接一组**可训练的连续高维向量（Soft Prompts）** $\mathbf{P} \in \mathbb{R}^{m \times D}$，反向传播只更新这组软提示向量，多任务只需分别保存极小的向量文件。

### 2. Adapter Tuning（适配器微调）

在冻结的 Transformer 各层内部**串联插入**小型沙漏状**瓶颈模块（Bottleneck）**：先用下投影将维度从 $d$ 压至低维 $m \ll d$ $\to$ 经过非线性激活函数（ReLU/GELU）$\to$ 用上投影还原回 $d$ 维并加上**残差连接**。缺点是由于串联了非线性层无法与原矩阵合并，上线部署会**增加推理延迟**。

### 3. LoRA（Low-Rank Adaptation，低秩适配）

基于微调时权重变化量具有极低“内在秩”的洞察，**LoRA** 冻结原始权重矩阵 $\mathbf{W}_0 \in \mathbb{R}^{d \times k}$，在旁路并联两个极窄低秩矩阵的乘积模拟权重增量 $\Delta \mathbf{W} = \mathbf{B}\mathbf{A}$（其中 $\mathbf{B} \in \mathbb{R}^{d \times r},\; \mathbf{A} \in \mathbb{R}^{r \times k}$，秩 **$r \ll \min(d, k)$**）：

![LoRA 用两个低秩矩阵表示原权重的更新量](/images/pattern-recognition-vision/lora-low-rank-update.png)

$$
\mathbf{h} = \mathbf{W}_0 \mathbf{x} + \frac{\alpha}{r}\,\mathbf{B}\mathbf{A}\mathbf{x}
$$

掌握 LoRA 的两个必考核心特性：

1. **不对称初始化机制**：**$\mathbf{A}$ 采用高斯随机初始化，$\mathbf{B}$ 采用全零初始化（$\mathbf{B} = \mathbf{0}$）**。这既保证了训练第 $0$ 步时 $\Delta \mathbf{W} = \mathbf{B}\mathbf{A} = \mathbf{0}$ 不破坏预训练原始输出，又避免了 $\mathbf{A}, \mathbf{B}$ 同时为零导致的鞍点零梯度死锁；
2. **重参数化合并实现零推理延迟（相对 Adapter 的核心优势）**：由于旁路不含非线性激活函数，训练完成后可直接离线合并权重 **$\mathbf{W}' = \mathbf{W}_0 + \frac{\alpha}{r}\mathbf{B}\mathbf{A}$**，上线推理时计算图与原模型完全相同，**不产生任何额外推理延迟**！
3. **参数量压缩手算**：对 $4096 \times 4096$ 的权重矩阵（原参数量 $16{,}777{,}216$），取秩 $r = 8$ 时 LoRA 仅需训练 $2 \times 4096 \times 8 = 65{,}536$ 个参数，仅占原矩阵的 **$0.39\%$**。

---

## 四、全量微调与三大 PEFT 方法对比表

| 微调方案 | 可训练参数占比 | 插入方式 | 是否增加上线推理延迟 | 适用场景与特点 |
| --- | --- | --- | --- | --- |
| **全量微调** | $100\%$ | 解锁全部层权重 | 否 | 单一重度任务且算力充裕；多任务存储昂贵 |
| **Prompt Tuning** | $< 0.1\%$ | 输入端拼接连续 Soft Prompt | 轻微（序列增长 $m$） | 超大模型极轻量引导，单任务权重仅 KB 级 |
| **Adapter Tuning** | $0.5\% \sim 8\%$ | Transformer 层内串联瓶颈模块 | **是**（增加串行计算层） | 多任务模块化切换，但有额外推理延迟 |
| **LoRA** | **$0.1\% \sim 1\%$** | 权重旁并联低秩分解 $\Delta\mathbf{W} = \mathbf{B}\mathbf{A}$ | **否（合并回 $\mathbf{W}_0$ 零延迟）** | 极低显存且零推理开销，大模型微调主流方案 |

---

**思考与小练 1（LoRA 参数量与临界秩手算）**：在微调某视觉大模型的线性投影层 $\mathbf{W}_0 \in \mathbb{R}^{1024 \times 2048}$（不含偏置）时，挂载秩为 $r = 16$ 的 LoRA 旁路 $\Delta \mathbf{W} = \mathbf{B}\mathbf{A}$。（1）写出矩阵 $\mathbf{B}$ 和 $\mathbf{A}$ 的维度，计算 LoRA 可训练参数总数及占原矩阵参数量的百分比；（2）若盲目调大秩 $r$，当 $r$ 超过多少时 LoRA 参数量反而超过原矩阵 $\mathbf{W}_0$？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：对 $d \times k = 1024 \times 2048$ 矩阵，LoRA 参数总数为 $(d + k)r$；解不等式 $(d + k)r > dk$ 即得临界秩。

**完整解答**：

1. **维度与参数占比**：$\mathbf{B} \in \mathbb{R}^{1024 \times 16}$，$\mathbf{A} \in \mathbb{R}^{16 \times 2048}$；原矩阵参数量为 $1024 \times 2048 = 2{,}097{,}152$，LoRA 参数量为 $(1024 + 2048) \times 16 = \mathbf{49{,}152}$，占比为 $\frac{49{,}152}{2{,}097{,}152} = \frac{3}{128} \approx \mathbf{2.34\%}$。
2. **反超临界秩**：由 $3072 r > 2{,}097{,}152$ 解得 $r > \frac{2048}{3} \approx 682.67$，即当 $r \ge 683$ 时拆成两个矩阵反而比原矩阵参数更多。故实际应用总取 $r \ll \min(d, k)$。

**易错提醒**：非方阵（$d \ne k$）的 LoRA 参数量务必按 $(d + k)r$ 计算，切勿套用方阵的 $2dr$。

</details>

**思考与小练 2（2026 春真题延伸：CLIP 零样本分类手算推理）**：设 CLIP 将图文映射到三维单位球面。待测图片经图像编码器得到单位向量 $\mathbf{x} = [0.6, 0.8, 0]^{\mathsf{T}}$；三个新类别提示词经文本编码器得到的单位向量分别为 $\mathbf{w}_{\text{猫}} = [0, 1, 0]^{\mathsf{T}}$、$\mathbf{w}_{\text{狗}} = [0.8, 0.6, 0]^{\mathsf{T}}$、$\mathbf{w}_{\text{兔}} = [0, 0, 1]^{\mathsf{T}}$。求测试图与三类的余弦相似度、零样本预测类别，并简述其无需重新训练分类头的依据。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：单位向量的余弦相似度直接等于向量内积 $\mathbf{x} \cdot \mathbf{w}_c$。

**完整解答**：

1. **余弦相似度计算**：$s_{\text{猫}} = 0.80$，$s_{\text{狗}} = 0.6 \times 0.8 + 0.8 \times 0.6 = \mathbf{0.96}$，$s_{\text{兔}} = 0.00$；
2. **判决与依据**：因 $s_{\text{狗}} = 0.96$ 最大，零样本预测为**“狗”**。依据在于 CLIP 已通过大规模图文对比学习把视觉与语言映射到了**同一个对齐的特征空间**，新类别名经文本编码器实时生成的向量直接充当线性分类权重模板。

**易错提醒**：若原始输出向量尚未做单位长度归一化，计算相似度前必须先除以各自的 $L_2$ 范数。

</details>

**思考与小练 3（对比学习崩塌与 PEFT 合并机制辨析）**：（1）在 SimCLR 对比学习中，如果关闭所有随机数据增强（把同一张原图一字不改复制两份当正样本对），编码器学出的特征为什么会失效？（2）为什么 Adapter 无法像 LoRA 一样在部署前合并回原权重消除推理延迟？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第（1）问思考网络能否靠死记单个像素颜色完成配对；第（2）问观察 Adapter 内部是否夹有非线性激活函数。

**完整解答**：

1. **关闭数据增强引发捷径解**：两视图完全相同时，网络无需理解高层语义，只需提取角落像素值或颜色直方图即可在正样本对上拿满分（Shortcut Collapse），学出的表征无法泛化到下游语义任务；
2. **Adapter 不可合并的原因**：Adapter 在下投影和上投影之间包含 ReLU/GELU **非线性激活函数**且串联在主路中，非线性变换在代数上无法合并进前后的线性权重矩阵；而 LoRA 旁路 $\frac{\alpha}{r}\mathbf{B}\mathbf{A}$ 是纯线性矩阵乘且与 $\mathbf{W}_0$ 并联相加，可直接离线相加合并。

**易错提醒**：区分清楚 Hard Prompt（人工编写的离散词元文本）与 Prompt Tuning 中的 Soft Prompt（冻结模型后在嵌入层前端通过梯度下降学出的连续浮点向量）。

</details>
