---
title: "第十讲 · 知识表示学习与推理基础"
description: "从离散图谱的效率与稀疏瓶颈切入，手算推演 TransE 平移打分、合页损失梯度、Bernoulli 负采样与 Filter 评测指标，串联路径规则与多模态增强 KGE"
date: 2026-06-25
updated: 2026-12-03
tags: ["AI", "作业"]
---

第九讲我们学了两条符号与拓扑推理路线：AMIE 挖逻辑规则精确可解释，PRA 跑随机游走能抓多跳路径。可一旦图谱规模上到千万实体、十亿条边，这两套离散方法就会同时撞上**两个瓶颈**：

1. **计算效率受限**：每次查两个实体有没有潜在关系，都得在图拓扑上做多跳子图搜索或随机游走，时间复杂度高，难以直接利用 GPU 做稠密矩阵并行加速；
2. **数据稀疏与符号隔离**：图谱里的节点度数服从长尾幂律分布——绝大多数长尾冷门实体只有 1～2 条边，既凑不出闭合的霍恩规则，也走不通多跳路径。更根本的是，在离散符号空间里，`北京` 是编号 `#1024`，`上海` 是编号 `#2048`，`菠萝` 是编号 `#4096`，两两正交点积全为 $0$，机器单看符号不知道“北京和上海都是中国直辖市，比菠萝近得多”。

回想我们在第五讲做 NLP 时是怎么解决单词符号孤岛的——用 **Word2Vec** 把每个词变成一个几百维的稠密实数向量。2013 年前后，研究者把同样的思想引入知识图谱，发展出**知识图谱嵌入（Knowledge Graph Embedding, KGE，也称知识表示学习 KRL）**：把离散的实体 $h, t$ 和关系 $r$ 全部映射到低维连续向量空间 $\mathbb{R}^d$（如 $d = 50 \sim 200$），用一个可微**打分函数（Scoring Function）**衡量任意候选三元组 $(h, r, t)$ 成立的可能性。

这一讲结合 **2026 春期末压轴第七大题** 与 **本课第二次编程作业（OpenKE TransE on FB15K-237）**，把 KGE 的四大流派、TransE 几何直觉与梯度更新、负采样机制、链接预测 `Raw / Filter` 指标以及多源信息增强讲清楚。

---

## 一、KGE 四大模型流派全景坐标

在展开具体公式前，先把整个 KGE 家族按底层数学算子排成**四大类别**（期末简答“请阐述 KGE 的概念与主要方法类别”可直接按这四类组织）：

| 模型大类 | 核心数学操作 | 经典代表模型 | 突出特点与取舍 |
| --- | --- | --- | --- |
| **1. 平移距离模型**（Translation-based） | 把关系看作向量空间中的几何变换（平移或旋转），用**距离范数**衡量合理性 | **TransE**、TransH、TransR、TransD、**RotatE**、HAKE | 参数少、几何直觉清晰、训练扩展性好，是考试核心重点 |
| **2. 语义匹配 / 张量分解**（Tensor Factorization） | 把整张 KG 看作三维二值张量 $\mathcal{X} \in \{0,1\}^{\lvert E \rvert \times \lvert R \rvert \times \lvert E \rvert}$，用**双线性内积**分解重构 | **RESCAL**、DistMult、HolE、**ComplEx**、SimplE | 乘法交互捕捉潜在语义匹配，全矩阵（RESCAL）参数多，对角化后极轻量 |
| **3. 深度神经网络模型**（Neural Network-based） | 用多层感知机、二维卷积或预训练 Transformer 对 $(h, r, t)$ 做非线性编码打分 | **NTN**（神经张量网）、ConvE、ConvKB、**KG-BERT** | 非线性拟合与融合文本能力强；但 NTN 参数重，KG-BERT 逐对过编码器难以扩展到大图 |
| **4. 图神经网络模型**（GNN-based） | 先用关系感知的消息传递聚合多跳邻居拓扑更新实体表征，再接解码器打分 | **R-GCN**、CompGCN、KGAT、KBAT | 显式编码局部多跳子图拓扑结构（第 11 讲拆解消息传递公式） |

先认识一下后两类的早期代表公式，方便与平移族对照：

- **RESCAL（张量分解代表，ICML 2011）**：每个实体是向量 $\mathbf{h}, \mathbf{t} \in \mathbb{R}^d$，每种关系是一个满秩矩阵 $\mathbf{M}_r \in \mathbb{R}^{d \times d}$，打分函数为双线性二次型 $f_r(h, t) = \mathbf{h}^\top \mathbf{M}_r \mathbf{t}$（越正越可能成立，捕捉实体所有维度间的两两交互，但每个关系占 $d^2$ 参数易过拟合）；
- **NTN（神经张量网络，NeurIPS 2013）**：把三维张量 $\mathcal{W}_r \in \mathbb{R}^{d \times d \times k}$ 与拼接线性层送入双曲正切激活函数：$f_r(h, t) = \mathbf{u}_r^\top \tanh\big(\mathbf{h}^\top \mathcal{W}_r^{[1:k]} \mathbf{t} + \mathbf{V}_r [\mathbf{h}; \mathbf{t}] + \mathbf{b}_r\big)$，表达力强但训练开销大。

---

## 二、TransE 拆解：平移直觉、合页损失、手算梯度与归一化

### 2.1 灵感来源：词向量平移不变量 $\to \mathbf{h} + \mathbf{r} \approx \mathbf{t}$

2013 年 Mikolov 在 Word2Vec 词向量空间里观察到线性类比现象：

$$
\mathbf{v}(\text{中国}) - \mathbf{v}(\text{北京}) \approx \mathbf{v}(\text{法国}) - \mathbf{v}(\text{巴黎}) \iff \mathbf{v}(\text{北京}) + \mathbf{r}_{\text{首都属于}} \approx \mathbf{v}(\text{中国})
$$

Bordes 等人据此提出了 **TransE（Translating Embeddings，NeurIPS 2013）**：把头实体、关系、尾实体都嵌入到同一个实数空间 $\mathbb{R}^d$ 中；如果三元组 $(h, r, t)$ 是成立的真实事实，那么**把头实体向量 $\mathbf{h}$ 顺着关系向量 $\mathbf{r}$ 平移过去，终点应该尽可能贴近尾实体向量 $\mathbf{t}$**。

![TransE 把关系解释为头实体到尾实体的平移](/images/knowledge-graph/transe-translation.png)

因此，TransE 定义**距离能量函数（不相似度，越小越好）**为 $\mathbf{h} + \mathbf{r}$ 到 $\mathbf{t}$ 的 $L_1$ 曼哈顿距离或 $L_2$ 欧氏距离（答卷时注明“距离能量越小代表三元组越合理”，或加负号定义评分函数 $f_r(h, t) = -E(h, r, t)$）：

$$
E(h, r, t) = \lVert \mathbf{h} + \mathbf{r} - \mathbf{t} \rVert_{L_1 / L_2}
$$

### 2.2 为什么要配 Margin-based Ranking Loss 与实体 $L_2$ 归一化

如果只拿图谱里的正样本集 $T$ 去最小化 $\sum_{(h,r,t) \in T} \lVert \mathbf{h} + \mathbf{r} - \mathbf{t} \rVert$，会发生什么？模型只要把所有实体向量 $\mathbf{e}$ 和所有关系向量 $\mathbf{r}$ **全部设为全零向量 $\mathbf{0}$**，损失瞬间变成 $0 = \lVert \mathbf{0} + \mathbf{0} - \mathbf{0} \rVert$，退化为无意义的平凡坍缩解。

为了防止坍缩，TransE 同时引入了**两项机制**：

1. **最大间隔排序损失（Margin-based Ranking Loss / 合页损失 Hinge Loss）**：每取一条正例 $(h, r, t) \in T$，配套采样一条被破坏的负例 $(h', r, t') \in T'$，要求**负例的距离至少比正例的距离大出一个安全间隔超参数 $\gamma > 0$**（即 $E(h', r, t') - E(h, r, t) \ge \gamma$，一旦拉开超过 $\gamma$ 损失即归零）：

   $$
   \mathcal{L} = \sum_{(h, r, t) \in T} \sum_{(h', r, t') \in T'} \max\big(0,\ \gamma + E(h, r, t) - E(h', r, t')\big)
   $$

2. **每轮实体向量单位球面约束（$\lVert \mathbf{e} \rVert_2 = 1$ 归一化）**：如果只加间隔 $\gamma$ 而不限制实体向量的模长，优化器会把所有向量的坐标同乘 $100$ 倍——原本正例距离 $0.2$、负例距离 $0.3$（只差 $0.1 < \gamma=1.0$），同乘 $100$ 倍后正例距离 $20$、负例距离 $30$，差值变成 $10 > \gamma$，损失白白归零，相对几何分布却毫无改善。因此 TransE 强制将所有实体嵌入归一化到单位超球面 $\mathbf{e} \leftarrow \frac{\mathbf{e}}{\lVert \mathbf{e} \rVert_2}$，堵住靠放大尺度混过间隔约束的路径。

### 2.3 二维最小算例：亲手算一步 TransE 损失与梯度更新

给定一组二维（$d=2$）具体向量，采用平方 $L_2$ 能量 $E(h,r,t) = \lVert \mathbf{h} + \mathbf{r} - \mathbf{t} \rVert_2^2$、间隔 $\gamma = 1.0$、学习率 $\eta = 0.1$，算清一次反向传播如何移动向量：

- 设正例三元组 $(h, r, t)$ 当前向量为：$\mathbf{h} = [1.0,\ 0.0]^\top$，$\mathbf{r} = [0.0,\ 1.0]^\top$，$\mathbf{t} = [0.6,\ 0.8]^\top$；
- 替换尾实体构造负例 $(h, r, t')$：$\mathbf{t}' = [0.8,\ 0.6]^\top$。
- **第 1 步（算正负例能量与合页损失）**：
  - 正例残差 $\boldsymbol{\delta}_+ = \mathbf{h} + \mathbf{r} - \mathbf{t} = [1.0 - 0.6,\ 1.0 - 0.8]^\top = [0.4,\ 0.2]^\top \implies E_+ = 0.4^2 + 0.2^2 = \mathbf{0.20}$；
  - 负例残差 $\boldsymbol{\delta}_- = \mathbf{h} + \mathbf{r} - \mathbf{t}' = [1.0 - 0.8,\ 1.0 - 0.6]^\top = [0.2,\ 0.4]^\top \implies E_- = 0.2^2 + 0.4^2 = \mathbf{0.20}$；
  - 合页损失：$\mathcal{L} = \max(0,\ 1.0 + 0.20 - 0.20) = \mathbf{1.00} > 0$（正负例尚未拉开，触发梯度更新）。
- **第 2 步（求偏导算梯度方向）**：当 $\mathcal{L} > 0$ 时，$\mathcal{L} = \gamma + \lVert \mathbf{h} + \mathbf{r} - \mathbf{t} \rVert_2^2 - \lVert \mathbf{h} + \mathbf{r} - \mathbf{t}' \rVert_2^2$：
  - 对正尾 $\mathbf{t}$ 求梯度：$\nabla_{\mathbf{t}} \mathcal{L} = -2(\mathbf{h} + \mathbf{r} - \mathbf{t}) = -2\boldsymbol{\delta}_+ = [-0.8,\ -0.4]^\top$；
  - 对负尾 $\mathbf{t}'$ 求梯度：$\nabla_{\mathbf{t}'} \mathcal{L} = +2(\mathbf{h} + \mathbf{r} - \mathbf{t}') = +2\boldsymbol{\delta}_- = [0.4,\ 0.8]^\top$；
  - 对共享的 $\mathbf{h}$ 和 $\mathbf{r}$ 求梯度：$\nabla_{\mathbf{h}} \mathcal{L} = \nabla_{\mathbf{r}} \mathcal{L} = 2\boldsymbol{\delta}_+ - 2\boldsymbol{\delta}_- = 2(\mathbf{t}' - \mathbf{t}) = [0.4,\ -0.4]^\top$。
- **第 3 步（执行一步 SGD $\theta \leftarrow \theta - \eta \nabla_\theta \mathcal{L}$ 验算效果）**：
  - $\mathbf{t}_{\text{new}} = [0.6,\ 0.8]^\top - 0.1 \times [-0.8,\ -0.4]^\top = [0.68,\ 0.84]^\top$（**向平移目标 $[1, 1]^\top$ 靠拢**）；
  - $\mathbf{t}'_{\text{new}} = [0.8,\ 0.6]^\top - 0.1 \times [0.4,\ 0.8]^\top = [0.76,\ 0.52]^\top$（**被推离平移目标 $[1, 1]^\top$**）。

---

## 三、负采样策略精解与链接预测评测（真题 + 第 2 次作业复盘）

### 3.1 负采样的意义、缺陷与 Bernoulli / 常识负采样（2026 春期末压轴题）

2026 春期末第七大题第 1 小问直接提问：**“负采样的意义和方法分别是什么？”**

- **负采样的意义**：知识图谱只显式存储成立的正三元组，缺少现成负样本。负采样通过替换正例 $(h, r, t)$ 的头实体得到 $(h', r, t)$ 或替换尾实体得到 $(h, r, t')$，构造对比负样本，使模型学习区分真实事实与错误组合的边界。
- **朴素均匀随机替换（Uniform Negative Sampling）的两类缺陷**：
  1. **假阴性冲突（False Negative）**：在遇到一对多（1-N）或多对一（N-1）关系时尤为严重。比如正例是 `(鲁迅, 性别, 男)`（典型的 N-1 关系），如果以 $50\%$ 概率去随机替换头实体，很容易抽中 `(巴金, 性别, 男)`——这实际上也是真事实，若训练集刚好未收录就会造成错误惩罚；
  2. **低质量简单负样本（Uninformative Negatives）**：随机抽一个实体替换 `(鲁迅, 出生于, 绍兴)` 的尾实体，大概率抽到 `(鲁迅, 出生于, iPhone)` 这种实体类型明显不匹配的样本，模型无需精细学习即可区分，训练后期几乎不提供有效梯度。
- **三类高质量负采样方案（本课第二次作业即启用 `bern` 伯努利采样）**：
  1. **Bernoulli（伯努利）采样（TransH 提出）**：先统计每种关系 $r$ 平均每个头实体连接几个尾实体（记为 $\text{tph}$，tail per head），以及平均每个尾实体连接几个头实体（记为 $\text{hpt}$，head per tail）：
     - 以概率 $p_{\text{replace\_head}} = \frac{\text{tph}}{\text{tph} + \text{hpt}}$ 替换头实体，以概率 $p_{\text{replace\_tail}} = \frac{\text{hpt}}{\text{tph} + \text{hpt}}$ 替换尾实体。
     - 对 `(人, 性别, 男)` 这种 N-1 关系，$\text{tph} = 1$，$\text{hpt} = 10000$，替换头实体的概率仅为 $\frac{1}{10001} \approx 0$，**以 $99.99\%$ 的概率去替换唯一确定的尾实体**，显著降低假阴性概率；
  2. **类型约束与常识引导负采样（如 CAKE, ACL 2022）**：利用本体概念层或自动抽取的常识约束，只在**符合关系值域类型（如同样属于 `城市`）**的候选池里采样高混淆度负例；
  3. **自对抗负采样（Self-Adversarial Negative Sampling，RotatE 提出）**：按当前模型对各个候选负例打出的分数做温度 Softmax 赋权，让当前最难区分的困难负样本获得更大的梯度权重。

### 3.2 链接预测三大指标（MR / MRR / Hits@K）与 Raw vs Filter 机制

标准测试任务**链接预测（Link Prediction）**：对测试集里每条真三元组 $(h, r, t)$，先把尾实体挖空成 $(h, r, ?)$，把全图所有 $\lvert E \rvert$ 个实体依次填入算能量分并升序排列，记下真答案 $t$ 的名次 $\text{rank}_i^{\text{tail}}$；再挖空头实体 $(?, r, t)$ 测出 $\text{rank}_i^{\text{head}}$（总查询数为 $Q$）。汇总三个必背指标：

$$
\text{MR} = \frac{1}{Q} \sum_{i=1}^{Q} \text{rank}_i \ (\text{越小越好}), \qquad \text{MRR} = \frac{1}{Q} \sum_{i=1}^{Q} \frac{1}{\text{rank}_i} \ (\text{越大越好}), \qquad \text{Hits@}K = \frac{1}{Q} \sum_{i=1}^{Q} \mathbb{I}(\text{rank}_i \le K) \ (\text{越大越好})
$$

**为什么评测一律以 `Filter`（过滤设置）而非 `Raw`（原始设置）为主？** 看一个直观例子：假设测试三元组是 `(中国, 有直辖市, 上海)`，训练集里本来就已经存着 `(中国, 有直辖市, 北京)` 和 `(中国, 有直辖市, 天津)`。好模型给候选尾实体算出的距离排序是：

```text
第 1 名: 北京 (0.11, 训练集已知真事实)
第 2 名: 天津 (0.12, 训练集已知真事实)
第 3 名: 上海 (0.13, 当前测试目标)
第 4 名: 纽约 (0.85, 真错例)
```

- 在 **`Raw` 设置**下：直接数名次，`上海` 排在第 **3** 名，因为把同样正确的北京、天津排在前面反而丢了 `Hits@1`；
- 在 **`Filter` 设置**下：数名次前，先把排在 `上海` 前面的、且在**训练/验证/测试集中已知为真的其他同查询三元组**（`北京`、`天津`）从榜单里过滤掉，过滤后 `上海` 在未知候选中排在 **第 1 名**（$\text{rank}_{\text{filter}} = 1$）。

在**本课第 2 次编程作业**中，基于清华开源的 **OpenKE** 平台在 **FB15K-237**（14,541 实体，237 关系，去除了原 FB15K 的逆关系测试泄漏）上训练 TransE（`dim=200, L1, margin=5.0, bern`），实测数据对比如下：

| 评测设置 | 预测方向 | MRR ($\uparrow$) | MR ($\downarrow$) | Hits@10 ($\uparrow$) | Hits@1 ($\uparrow$) |
| --- | --- | ---: | ---: | ---: | ---: |
| `Raw` | 头尾平均 | 0.1689 | 363.23 | 0.3225 | 0.0943 |
| `Filter` | 仅预测头实体 `(?, r, t)` | 0.1856 | 313.26 | 0.3540 | 0.1022 |
| `Filter` | 仅预测尾实体 `(h, r, ?)` | **0.3825** | **138.54** | **0.5885** | **0.2744** |
| **`Filter`** | **头尾平均（主指标）** | **0.2840** | **225.90** | **0.4713** | **0.1883** |

可以看到预测尾实体（`Hits@10 = 58.85%`）显著高于预测头实体（`35.40%`）：因为自然知识图谱中关系多为**多对一（N-1）**（如 `国籍`、`出生地`、`性别`），给定头实体猜唯一的尾实体歧义很小，而反过来给定国家或性别去猜某一个具体人物竞争候选极多。

---

## 四、突破孤立三元组：六类外部信息增强 KGE（2026 春期末压轴第 2 问）

纯 TransE 只利用单跳三元组结构，忽略了图谱内外的多跳路径、逻辑规则、类型树、文本简介和图片。**2026 春期末第七大题第 2 小问**直接考察：“除三元组外，还可以利用哪些信息增强知识图谱表示学习的效果？”我们把课件第 10 讲的**六类增强信息**归纳如下：

1. **多跳关系路径信息（代表：PTransE, EMNLP 2015）**
   若 $h$ 到 $t$ 之间存在高可靠多跳路径 $p = (r_1 \to r_2)$（如 `出生于 → 所在国`），PTransE 通过**向量相加**（$\mathbf{p} = \mathbf{r}_1 + \mathbf{r}_2$）、逐元素相乘或 **RNN** 将路径编码为复合向量 $\mathbf{p}$，增强无直接边相连实体间的语义联系。
2. **符号逻辑规则与迭代互增强（代表：KALE / RUGE / RPJE / EngineKG）**
   - **RPJE（AAAI 2020）**：融合三元组打分、路径打分与 AMIE 挖出的规则关系对约束（实验表明规则置信度阈值取 $0.7\sim 0.8$、最大路径长度取 $2$ 时效果最佳）；
   - **EngineKG（四冲程发动机式互增强机制）**：构建“**进气（输入种子规则与 KG 学习增强嵌入）$\to$ 压缩（高维符号映射至低维向量）$\to$ 扩张（利用嵌入与路径指导挖掘更多新规则）$\to$ 排气（过滤低质量规则更新规则集）**”的双向迭代架构，在 FB15K-237 上将 MRR 提升至 $0.555$。
3. **实体层次类型约束（代表：TKRL, IJCAI 2016；AutoETER）**
   同一实体在不同关系下侧重不同类型侧面（如姚明既是 `运动员` 又是 `人物`）。**TKRL（Type-embodied KRL）**用层次递归矩阵编码概念分类树，让头尾实体先经过符合当前关系域约束的类型投影矩阵 $\mathbf{M}_{r_h}\mathbf{h}, \mathbf{M}_{r_t}\mathbf{t}$ 再做平移。
4. **高层概念常识信息（代表：CAKE, ACL 2022）**
   从实例与概念自动抽取出紧凑的常识框架，训练时过滤违背常识的无效负样本、指导高质量负采样，推理时执行由粗到细的两阶段过滤。
5. **实体自然语言文本描述（代表：DKRL, AAAI 2016；KG-BERT）**
   针对无现存三元组连边的冷启动新实体，**DKRL** 用 **CNN 编码百科摘要文本**得到描述向量 $\mathbf{e}_d$ 与结构向量 $\mathbf{e}_s$ 联合训练，使训练时未见过的零样本新实体仅凭一段文字简介即可生成嵌入参与链接预测。
6. **图像等多模态视觉特征（代表：IKRL, IJCAI 2017）**
   提取实体配图的深度视觉特征投影到实体空间，补充纯结构拓扑缺失的视觉外观语义。

---

**思考与小练 1（Bernoulli 负采样概率手算）**：在某电影知识图谱中，关系 $r = \texttt{导演国家}$（如 `(张艺谋, 导演国家, 中国)`）共有 $990$ 条训练三元组，涉及 $990$ 位不同的导演（每人仅对应 1 个国家）和 $10$ 个不同的国家（平均每个国家有 $99$ 位导演）。（1）请计算该关系的 $\text{tph}$（平均每头尾数）和 $\text{hpt}$（平均每尾头数）；（2）若采用 **Bernoulli 负采样**破坏正例 `(张艺谋, 导演国家, 中国)`，选择**替换头实体**与**替换尾实体**的概率分别是多少？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先算 $\text{tph} = 990 / 990 = 1$，$\text{hpt} = 990 / 10 = 99$，再代入伯努利概率公式 $\frac{\text{tph}}{\text{tph}+\text{hpt}}$ 和 $\frac{\text{hpt}}{\text{tph}+\text{hpt}}$。

**完整解答**：

1. **计算 $\text{tph}$ 与 $\text{hpt}$**：
   - 每个头实体（导演）平均连接的尾实体（国家）数：$\text{tph} = \frac{990}{990} = \mathbf{1}$；
   - 每个尾实体（国家）平均连接的头实体（导演）数：$\text{hpt} = \frac{990}{10} = \mathbf{99}$（多对一 N-1 关系）。
2. **Bernoulli 替换概率**：
   - 替换头实体（导演）的概率：$P(\text{替换头}) = \frac{\text{tph}}{\text{tph} + \text{hpt}} = \frac{1}{1 + 99} = \mathbf{0.01 \ (1\%)}$；
   - 替换尾实体（国家）的概率：$P(\text{替换尾}) = \frac{\text{hpt}}{\text{tph} + \text{hpt}} = \frac{99}{1 + 99} = \mathbf{0.99 \ (99\%)}$。
   以 $99\%$ 概率去替换唯一确定的尾实体，避免了替换头实体时高概率抽到其他同国籍导演而引入假阴性噪声。

**易错提醒**：直觉验算口诀——**哪一端连接的实体越密集（“多”的一端），替换它的概率就越小**；N-1 关系头多尾少，因此主要替换尾实体。

</details>

**思考与小练 2（MR / MRR / Hits@K 与 Raw vs Filter 手算）**：一个微型知识图谱共有 5 个实体 $\{e_1, e_2, e_3, e_4, e_5\}$。已知训练集中已存在正三元组 $(e_1, r, e_2)$ 和 $(e_1, r, e_4)$。现在对**测试集正三元组 $(e_1, r, e_3)$** 做尾实体链接预测 $(e_1, r, ?)$，TransE 给全部 5 个候选尾实体算出的距离 $E(e_1, r, e_i)$（距离越小排名越靠前）依次为：
$E(e_2) = 0.2,\quad E(e_5) = 0.5,\quad E(e_4) = 0.6,\quad E(e_3) = 0.8,\quad E(e_1) = 1.9$。
另已知反方向头实体预测 $(?, r, e_3)$ 在 Raw 和 Filter 下的排名均为第 $2$ 名。
请手算出：（1）尾实体预测中目标 $e_3$ 的 **Raw 排名**与 **Filter 排名**分别是第几名？（2）综合这一次头预测和一次尾预测（共 $Q=2$ 次查询），在 **Filter 设置**下的 `MR`、`MRR`、`Hits@1` 和 `Hits@3` 各是多少？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先把 5 个候选按距离从小到大排成一队：$e_2 (0.2) < e_5 (0.5) < e_4 (0.6) < \mathbf{e_3 (0.8)} < e_1 (1.9)$；数出 Raw 名次后，划掉排在 $e_3$ 前面且已知为真的 $e_2, e_4$，剩下的位置就是 Filter 名次。

**完整解答**：

1. **尾预测目标 $e_3$ 的 Raw 与 Filter 排名**：
   - 按距离升序排列全集：$[e_2,\ e_5,\ e_4,\ \mathbf{e_3},\ e_1]$，故 **Raw 排名** $\text{rank}_{\text{raw}}^{\text{tail}} = \mathbf{4}$；
   - 排在 $e_3$ 前面的三个实体中，$(e_1, r, e_2)$ 和 $(e_1, r, e_4)$ 是训练集中已知存在的真实三元组，在 Filter 协议下剔除（$e_5$ 不是已知真三元组，保留），过滤后榜单变为 $[e_5,\ \mathbf{e_3},\ e_1]$，故 **Filter 排名** $\text{rank}_{\text{filter}}^{\text{tail}} = \mathbf{2}$。
2. **汇总 $Q=2$ 次查询（$\text{rank}_1 = 2,\ \text{rank}_2 = 2$）计算 Filter 指标**：
   - $\text{MR} = \frac{2 + 2}{2} = \mathbf{2.0}$；
   - $\text{MRR} = \frac{1}{2}\left(\frac{1}{2} + \frac{1}{2}\right) = \mathbf{0.50}$；
   - $\text{Hits@1} = \frac{1}{2}\big(\mathbb{I}(2 \le 1) + \mathbb{I}(2 \le 1)\big) = \mathbf{0.0}$；
   - $\text{Hits@3} = \frac{1}{2}\big(\mathbb{I}(2 \le 3) + \mathbb{I}(2 \le 3)\big) = \mathbf{1.0}$。

**易错提醒**：Filter 只过滤**除当前待测目标以外的其他已知真事实**，错误干扰项（如本题的 $e_5$）必须保留在前面计入真实排名。

</details>

**思考与小练 3（冷启动新实体推理方案选型）**：某电商知识图谱每天都会上架 1 万件全新的数码商品，刚上架时这些新商品尚未产生任何关联三元组，只有商家填写的一段 200 字商品参数描述和一张商品主图。如果此时直接用标准 **TransE** 给新商品做链接预测，为什么会失效？结合本讲第 4 节，应该选用哪两个代表模型解决这个冷启动问题？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：标准 TransE 的实体向量完全依赖包含它的训练三元组更新，零条三元组意味着只有未经训练的随机初始化向量；需引入文本描述编码（DKRL）与图像编码（IKRL）。

**完整解答**：

1. **标准 TransE 失效原因**：TransE 采用直推式查表嵌入，每个实体的语义坐标完全依赖训练阶段参与三元组损失反向传播学得；对于没有任何现存三元组连边的零度新商品，TransE 只能给出随机初始化向量，无法进行有效预测。
2. **多源信息增强方案**：
   - 引入 **DKRL（Description-embodied KRL）**：用文本编码器直接读取新商品的 200 字参数描述，实时映射生成文本侧实体嵌入 $\mathbf{e}_d$；
   - 引入 **IKRL（Image-embodied KRL）**：提取新商品主图的视觉特征投影得到视觉侧嵌入 $\mathbf{e}_v$；
   利用文本与图像特征直接生成新商品在嵌入空间中的坐标 $\mathbf{h}_{\text{new}}$，即可代入距离函数完成零样本冷启动预测。

**易错提醒**：记清 **DKRL（Description 文本描述）**、**TKRL（Type 层次类型）**、**IKRL（Image 图像多模态）** 三个缩写与对应模态，简答题举例清晰直观。

</details>

**思考与小练 4**：为什么在训练 TransE 的合页损失 $\max(0, \gamma + \lVert \mathbf{h} + \mathbf{r} - \mathbf{t} \rVert_2 - \lVert \mathbf{h}' + \mathbf{r} - \mathbf{t}' \rVert_2)$ 时，每轮迭代对**实体嵌入 $\mathbf{e}$** 执行归一化 $\lVert \mathbf{e} \rVert_2 = 1$，但**不对关系嵌入 $\mathbf{r}$ 强制归一化为模长 $1$**？如果把所有关系向量 $\mathbf{r}$ 的模长也都锁死为 $1$，会带来什么限制？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：实体限制在单位球面上已经锚定了空间尺度；再考虑复合关系 $\mathbf{r}_1 + \mathbf{r}_2 = \mathbf{r}_3$ 的长度关系。

**完整解答**：

1. **只归一化实体即可防止尺度作弊**：一旦所有实体向量都被约束在半径为 $1$ 的单位超球面上（$\lVert \mathbf{h} \rVert_2 = \lVert \mathbf{t} \rVert_2 = 1$），任意两实体间距离上界固定为 $2$，优化器已无法通过同比例放大实体与关系模长来规避间隔约束 $\gamma$。
2. **不对关系 $\mathbf{r}$ 锁死模长 $1$ 的原因**：在复合关系 $r_3 = r_1 \circ r_2$（如 $\mathbf{r}_{\text{祖父}} \approx \mathbf{r}_{\text{父亲}} + \mathbf{r}_{\text{父亲}} = 2\mathbf{r}_{\text{父亲}}$）中，两步同向平移合成的总位移模长是单步位移的 $2$ 倍；若强行将所有关系模长都锁死为 $1$，就无法同时满足 $\mathbf{r}_1 + \mathbf{r}_2 = \mathbf{r}_3$ 的共线复合约束。

**易错提醒**：注意与第 11 讲 **RotatE** 区分——RotatE 在复平面做乘法旋转，为了保证纯旋转无缩放，RotatE 恰好**要求关系每个复分量的模长严格等于 $1$（$\lvert r_i \rvert = 1$）**。

</details>
