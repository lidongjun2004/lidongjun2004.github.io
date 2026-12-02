---
title: "第五讲 · 非结构化知识抽取：NER、关系与事件"
description: "从 BIO 序列标注出发，手算推演 BiLSTM-CRF 发射转移打分与 Viterbi 解码，对比流水线与 CasRel/TPLinker 联合关系抽取、远程监督降噪及事件抽取"
date: 2026-06-25
updated: 2026-12-03
tags: ["AI"]
---

前两讲我们把规整的关系表和带 HTML 标签的网页表格都收编了。但人类沉淀下来的绝大部分高价值知识——医学期刊里的药物不良反应、裁判文书里的涉案人物关系、财经研报里的产业链上下游、还有我们本课第一次编程作业处理的中文个人简历——全都躺在没有任何标签分隔的**纯自然语言文本（非结构化数据）**里。

从自由流淌的字词序列中精准抠出结构化三元组，是知识图谱构建里技术含量最高、也最容易出简答与计算综合题的核心模块。这一讲我们沿着 **NER（把实体框出来）$\to$ RE（把关系连起来）$\to$ EE（把多元事件装进槽位）** 依次推进，把本课第一次编程作业亲手实现的 **BiLSTM-CRF** 从数学公式到 Viterbi 解码每一步掰开揉碎算清楚，再看清关系抽取怎么从流水线一步步演化到消除曝光偏差的指针与握手联合抽取模型。

---

## 一、命名实体识别（NER）：从规则、统计 CRF 到 BiLSTM-CRF

### 1.1 为什么要把“框实体”转化成序列标注（BIO / BIOES）

给机器一句简历文本：**“高勇毕业于北航”**（共 7 个汉字：$\mathbf{x} = (x_1, \dots, x_7)$），我们要找出 `高勇 [人名 PER]` 和 `北航 [机构 ORG]`。怎么让分类模型既指出实体类型、又切准左右边界？

最经典的建模转化是**序列标注（Sequence Labeling）**：给句子里的每一个字发一张标签牌，用前缀字母区分这个字在实体里的位置。考场必背三套标注体系：

- **IO 体系**：只分 `I-X`（实体内部）和 `O`（非实体外部）。致命缺陷是**当两个同类型实体紧挨着出现时切不开边界**（比如“北航清华联合培养”会变成一串连续的 `I-ORG`，分不清是一个长机构还是两个机构）。
- **BIO 体系（工业与本课作业最常用）**：`B-X`（Begin，实体首字）、`I-X`（Inside，实体非首字内部）、`O`（Outside，非实体字）。若共有 $K$ 类实体，总标签数就是 $2K + 1$（比如我们第一次作业的 **ResumeNER** 数据集包含 `NAME, CONT, RACE, TITLE, EDU, ORG, PRO, LOC` 共 8 类实体，对应 $2 \times 8 + 1 = 17$ 个标签）。
- **BIOES 体系（也称 BMES）**：进一步细分边界特征，`B-X` 首字、`I-X` 中间字、`E-X` 尾字（End）、`S-X` **单字独立成实体（Single）**、`O` 外部。总标签数为 $4K + 1$，边界信号更显式，常在小规模精细任务上略优于 BIO。

按 BIO 体系，刚才那句 7 字文本的金标准标签序列就是：

$$
\begin{array}{ccccccc}
\text{高} & \text{勇} & \text{毕} & \text{业} & \text{于} & \text{北} & \text{航} \\
\texttt{B-PER} & \texttt{I-PER} & \texttt{O} & \texttt{O} & \texttt{O} & \texttt{B-ORG} & \texttt{I-ORG}
\end{array}
$$

### 1.2 从词典规则、HMM 到线性链条件随机场（CRF）

NER 技术走过了四代演进：**早期词典与正则规则（1950s–1990s，窄领域准但移植性极差）$\to$ 传统统计机器学习（HMM / MEMM / CRF，依赖专家手工构造词性、首字母大写、姓氏词典等特征模板）$\to$ 深度神经网络（BiLSTM-CRF / BERT-CRF，端到端自动表征）$\to$ 预训练与大模型少样本抽取**。

在统计学习阶段，期末常问：**为什么做 NER 时，线性链条件随机场（Linear-Chain CRF）全面优于隐马尔可夫模型（HMM）？** 核心在于两点数学本质差异：

1. **生成式 vs 判别式**：HMM 是**生成式模型**，对联合分布 $P(\mathbf{x}, \mathbf{y}) = \prod_i P(y_i \mid y_{i-1}) P(x_i \mid y_i)$ 建模；而 CRF 是**判别式模型**，直接对条件概率 $P(\mathbf{y} \mid \mathbf{x})$ 建模，不需要把参数浪费在拟合输入句子 $\mathbf{x}$ 本身的生成概率上。
2. **观测独立性假设束缚 vs 任意上下文特征**：HMM 强行假设当前观测字 $x_i$ 只依赖当前隐状态 $y_i$，你没法在判断 $x_i$ 时同时参考前一个词的词性、后一个词是不是“大学”以及该词首字母是否大写（一旦硬塞重叠特征就会违背独立性假设）；而 CRF 抛弃了观测独立性假设，允许特征函数 $f_k(y_{i-1}, y_i, \mathbf{x}, i)$ 自由访问**整句输入 $\mathbf{x}$ 的任意上下文窗口**，并在整条链上做全局归一化：

$$
P(\mathbf{y} \mid \mathbf{x}) = \frac{\exp\left(\sum_{i=1}^{n} \sum_{k} w_k f_k(y_{i-1}, y_i, \mathbf{x}, i)\right)}{\sum_{\mathbf{y}' \in \mathcal{Y}(\mathbf{x})} \exp\left(\sum_{i=1}^{n} \sum_{k} w_k f_k(y'_{i-1}, y'_i, \mathbf{x}, i)\right)}
$$

---

## 二、BiLSTM-CRF 深度拆解：三步架构、损失函数与 Viterbi 手算

传统 CRF 虽然解决了标签依赖，但还得靠人工写几百条特征模板。2015 年起成为序列标注经典基线的 **BiLSTM-CRF**，把深度学习的自动上下文编码和 CRF 的结构化标签约束拼在了一起。这也是 **2026 春期末第五大题第 2 小问**与**本课第 1 次编程作业**的核心主角。

![BiLSTM-CRF 实体识别架构](/images/knowledge-graph/bilstm-crf-architecture.png)

### 2.1 三阶段计算流水线（期末必背答题骨架）

1. **第 1 步：输入词/字符的分布式表示（Embedding 层）**
   将离散字词 ID 查表映射为低维稠密实值向量 $\mathbf{e}_i \in \mathbb{R}^{d_e}$（可使用 **Word2Vec** 的 CBOW“上下文预测中心词”或 Skip-gram“中心词预测上下文”预训练词向量，也可随机初始化随任务端到端微调），让语义相近的字在向量空间中自动靠拢。
2. **第 2 步：双向长短期记忆上下文编码（BiLSTM 层 + 线性映射）**
   单向 LSTM 通过**遗忘门、输入门、输出门**和线性传递的细胞状态 $\mathbf{c}_t$ 缓解长距离梯度消失，但只能看到左边历史。BiLSTM 同时运行前向 $\overrightarrow{\text{LSTM}}$（从左读到右得 $\overrightarrow{\mathbf{h}}_i$）和后向 $\overleftarrow{\text{LSTM}}$（从右读到左得 $\overleftarrow{\mathbf{h}}_i$），将两者拼接 $\mathbf{h}_i = [\overrightarrow{\mathbf{h}}_i ; \overleftarrow{\mathbf{h}}_i] \in \mathbb{R}^{d_h}$——这样第 $i$ 个字的特征向量同时融合了左右两侧完整语境！接着经过一层全连接线性层 $\mathbf{P}_i = \mathbf{W}\mathbf{h}_i + \mathbf{b} \in \mathbb{R}^M$（$M$ 为标签总数），输出第 $i$ 个字在各个标签上的**发射分数（Emission Score）** $P_{i, y_i}$。
3. **第 3 步：线性链 CRF 全局约束解码（CRF 层）**
   **为什么不能在 BiLSTM 后面直接套 Softmax 逐字独立取最大值？** 因为逐字独立分类彼此“不通气”——第 1 个字可能算出来 `B-PER` 最高，第 2 个字却算出来 `I-ORG` 最高，拼出 `B-PER → I-ORG` 或 `O → I-PER` 这种在 BIO 语法下**完全非法的畸形序列**！
   为此 CRF 层额外维护一个可学习的**标签转移分数矩阵 $\mathbf{A} \in \mathbb{R}^{(M+2) \times (M+2)}$**，其中 $A_{u, v}$ 表示从前一位置标签 $u$ 跳转到当前位置标签 $v$ 的合理性打分（模型在训练中会自动把 $A_{\texttt{B-PER}, \texttt{I-ORG}}$ 和 $A_{\texttt{O}, \texttt{I-PER}}$ 学成很大的负数惩罚项！）。

这样，给定输入序列 $\mathbf{x}$，任意一条候选标签路径 $\mathbf{y} = (y_1, y_2, \dots, y_n)$ 的**整句路径总得分**就等于“**所有位置的发射分数之和 + 所有相邻步的转移分数之和**”（含句首 $\texttt{START}=y_0$ 与句尾 $\texttt{END}=y_{n+1}$）：

$$
\text{Score}(\mathbf{x}, \mathbf{y}) = \sum_{i=1}^{n} P_{i, y_i} + \sum_{i=0}^{n} A_{y_i, y_{i+1}}
$$

训练时，我们最大化真实金标准路径 $\mathbf{y}^*$ 在所有 $M^n$ 条可能路径中的对数似然，等价于最小化**负对数似然损失（Negative Log-Likelihood）**：

$$
\mathcal{L}(\mathbf{x}, \mathbf{y}^*) = -\log P(\mathbf{y}^* \mid \mathbf{x}) = \underbrace{\log \sum_{\mathbf{y}' \in \mathcal{Y}(\mathbf{x})} \exp\big(\text{Score}(\mathbf{x}, \mathbf{y}')\big)}_{\text{配分函数 } \log Z(\mathbf{x}) \ (\text{前向动态规划 } O(nM^2))} - \underbrace{\text{Score}(\mathbf{x}, \mathbf{y}^*)}_{\text{金标准路径得分}}
$$

### 2.2 亲手算一遍：3 个字的发射 + 转移矩阵与 Viterbi 最优解码

光看公式容易眼花，我们用一个精简的 3 字短句 $\mathbf{x} = (\text{高}, \text{勇}, \text{说})$（长度 $n=3$）和 3 个简化标签集合 $\{\texttt{B-PER}, \texttt{I-PER}, \texttt{O}\}$（$M=3$），把“为什么单独看 BiLSTM 会判错，加上 CRF 转移矩阵并用 **Viterbi 动态规划**就能救回来”一步步算出具体数字！

假设 BiLSTM 线性层输出的**发射分数矩阵 $P$** 如下（故意让第 2 个字“勇”的发射分在 `O` 上略高于 `I-PER`，模拟局部歧义）：

| 位置与字符 | $\texttt{B-PER}$ | $\texttt{I-PER}$ | $\texttt{O}$ | 若无 CRF 逐字硬取 argmax |
| --- | --- | --- | --- | --- |
| $i=1$（高） | **$3.0$** | $-1.0$ | $1.0$ | $\texttt{B-PER}$ |
| $i=2$（勇） | $0.5$ | $2.0$ | **$2.4$** | $\texttt{O}$（把人名腰斩了！） |
| $i=3$（说） | $-1.0$ | $-2.0$ | **$3.5$** | $\texttt{O}$ |

再看 CRF 层学到的**标签转移矩阵 $A_{u \to v}$**（行是上一标签 $u$，列是当前标签 $v$；为简洁设句尾转移均为 $0$）：

| 上一标签 $u \ \backslash \ $ 当前标签 $v$ | $\texttt{B-PER}$ | $\texttt{I-PER}$ | $\texttt{O}$ | 物理直觉解读 |
| --- | --- | --- | --- | --- |
| $\texttt{START}$（句首启动） | $1.0$ | $-10.0$ | $1.0$ | 句首绝不允许直接出 $\texttt{I-PER}$ |
| $\texttt{B-PER}$ | $-1.0$ | **$2.5$** | $0.2$ | 中文单字名少，$\texttt{B-PER} \to \texttt{I-PER}$ 强鼓励！ |
| $\texttt{I-PER}$ | $-1.0$ | $1.0$ | $1.5$ | 人名内部延续或正常收尾到 $\texttt{O}$ |
| $\texttt{O}$ | $1.0$ | $-10.0$ | $1.5$ | $\texttt{O} \to \texttt{I-PER}$ 严重违背 BIO 语法，重罚 $-10$！ |

现在启动 **Viterbi 动态规划解码**！设 $\delta_i(v)$ 表示走到第 $i$ 个字且第 $i$ 个字取标签 $v$ 的**历史最优路径累积得分**，$\psi_i(v)$ 记录该最优路径在第 $i-1$ 个字是从哪个标签跳过来的（回溯指针）：

1. **第 1 步（$i=1$，“高”）：句首转移 + 发射分** $\delta_1(v) = A_{\texttt{START}, v} + P_{1, v}$
   - $\delta_1(\texttt{B-PER}) = 1.0 + 3.0 = \mathbf{4.0}$
   - $\delta_1(\texttt{I-PER}) = -10.0 + (-1.0) = -11.0$
   - $\delta_1(\texttt{O}) = 1.0 + 1.0 = 2.0$
2. **第 2 步（$i=2$，“勇”）：状态转移递推** $\delta_2(v) = \max_{u} [\delta_1(u) + A_{u, v}] + P_{2, v}$
   - 若“勇”取 $\texttt{B-PER}$：$\max(4.0 - 1.0,\ -11.0 - 1.0,\ 2.0 + 1.0) + 0.5 = 3.0 + 0.5 = 3.5$；
   - 若“勇”取 $\texttt{I-PER}$：$\max(\mathbf{4.0 + 2.5},\ -11.0 + 1.0,\ 2.0 - 10.0) + 2.0 = 6.5 + 2.0 = \mathbf{8.5}$，最优前驱指针 $\psi_2(\texttt{I-PER}) = \texttt{B-PER}$！
   - 若“勇”取 $\texttt{O}$：$\max(4.0 + 0.2,\ -11.0 + 1.5,\ 2.0 + 1.5) + 2.4 = 4.2 + 2.4 = 6.6$，指针 $\psi_2(\texttt{O}) = \texttt{B-PER}$。
   （看这里！虽然“勇”单字发射分上 $\texttt{O}$ 的 $2.4$ 比 $\texttt{I-PER}$ 的 $2.0$ 高了 $0.4$ 分，但因为前一个字是 $\texttt{B-PER}$，转移分 $A_{\texttt{B-PER}, \texttt{I-PER}}=2.5$ 远高于 $A_{\texttt{B-PER}, \texttt{O}}=0.2$，全局累积下来 $\texttt{I-PER}$ 以 **$8.5$ 比 $6.6$** 逆转胜出！）
3. **第 3 步（$i=3$，“说”）：递推到句尾** $\delta_3(v) = \max_{u} [\delta_2(u) + A_{u, v}] + P_{3, v}$
   - 若“说”取 $\texttt{B-PER}$：$\max(3.5 - 1.0,\ 8.5 - 1.0,\ 6.6 + 1.0) + (-1.0) = 7.6 - 1.0 = 6.6$；
   - 若“说”取 $\texttt{I-PER}$：$\max(3.5 + 1.0,\ 8.5 + 1.0,\ 6.6 - 10.0) + (-2.0) = 9.5 - 2.0 = 7.5$；
   - 若“说”取 $\texttt{O}$：$\max(3.5 + 0.2,\ \mathbf{8.5 + 1.5},\ 6.6 + 1.5) + 3.5 = 10.0 + 3.5 = \mathbf{13.5}$，最优前驱指针 $\psi_3(\texttt{O}) = \texttt{I-PER}$！
4. **第 4 步：从句尾最大分倒推回溯（Backtracking）**
   终点最高分为 $\delta_3(\texttt{O}) = 13.5 \implies y_3^* = \texttt{O}$；查指针 $y_2^* = \psi_3(\texttt{O}) = \texttt{I-PER}$；再查指针 $y_1^* = \psi_2(\texttt{I-PER}) = \texttt{B-PER}$。最终解码输出 $(\texttt{B-PER}, \texttt{I-PER}, \texttt{O})$，精准框出人名“高勇”！

### 2.3 本课第 1 次作业实战印证：手写 PyTorch 向量化 CRF 核心片段

在本课第 1 次编程作业（ResumeNER 中文简历实体识别，17 个 BIO 标签，3821 条训练句）中，我们不依赖第三方库，仅用十几行张量广播就写出了上述前向配分算法与 Viterbi 解码，在测试集上跑出了 **实体级严格匹配 F1 = $0.9316$**（Precision $0.9276$，Recall $0.9356$）。核心前向与解码逻辑对照刚才的手算公式一目了然：

```python
# emissions: (seq_len, batch, num_tags), transitions: (num_tags, num_tags)
def forward_partition(emissions, transitions, start_trans, end_trans, mask):
    score = start_trans + emissions[0]                     # (batch, num_tags) 对应 δ_1
    for i in range(1, emissions.size(0)):
        # 广播相加: (batch, M, 1) + (M, M) + (batch, 1, M) -> (batch, M, M)
        next_score = score.unsqueeze(2) + transitions + emissions[i].unsqueeze(1)
        # 前向算法求配分函数用 logsumexp；若把这一行换成 .max(dim=1) 就是 Viterbi 解码！
        next_score = torch.logsumexp(next_score, dim=1)    # (batch, num_tags)
        score = torch.where(mask[i].unsqueeze(1), next_score, score)
    return torch.logsumexp(score + end_trans, dim=1)       # 返回每个句子的 log Z(x)
```

注意作业评估时的一个工程标准：NER 不用“逐字准确率（Token Accuracy）”做主指标（因为句子里大半都是 `O`，全猜 `O` 准确率也有 $70\%+$），而使用 `seqeval` 算**实体级严格匹配 F1**——只有实体的**起止边界和类别标签全部对上**，才算预测对 1 个实体。

---

## 三、关系抽取（RE）：从流水线、联合指针网络到远程监督降噪

框出了实体之后，下一步是抽实体间的语义关系 $(h, r, t)$。课程将其归纳为三大路线：**手工模板匹配**（如 `[X] 与妻子 [Y]`，快但难泛化）、**有监督深度学习**（分流水线与联合抽取两大阵营）以及**弱监督远程监督**。

### 3.1 流水线方法（Pipeline）的三大痛点

早期的深度关系抽取走**先 NER、再对每对抽出的实体做关系分类**的两阶段流水线：

- **CR-CNN（2015）**：将每个词的词向量与**相对两个目标实体的位置向量（Position Embedding）**拼接，经卷积层、最大池化得到句向量，用分类排名损失区分关系；
- **Attention-BiLSTM（ACL 2016）**：在 BiLSTM 隐状态上加词级注意力权重，自动高亮像“独子”、“创立”这类决定关系的关键词后送入 Softmax。

流水线结构清晰，但在真实复杂语料上会撞上三个结构性硬伤：

1. **误差级联传播（Error Propagation）**：第一步 NER 一旦漏抽或切偏了一个字的边界，第二步 RE 连正确的输入实体对都拿不到；
2. **无关实体对冗余与交互缺失**：一句含 6 个实体的新闻会两两组合出 $A_6^2 = 30$ 个候选对，其中 28 对都是 `No_Relation` 负样本，且 RE 阶段收集到的关系约束无法反过来帮 NER 修正实体类型；
3. **重叠三元组（Overlapping Triplets）失效**：同一句话里常常出现**单实体重叠（SEO）**（如“乔布斯创立了苹果和皮克斯”共享头实体）甚至**实体对重叠（EPO）**（如“乔布斯出生于美国并定居美国”同一对实体同时具有 `出生地` 和 `居住地` 两种关系；又如“编剧兼导演”）。传统单标签分类器在 EPO 上直接卡壳。

### 3.2 联合抽取（Joint Extraction）：从参数共享到 CasRel 与 TPLinker

为了根治误差传播与重叠三元组问题，学术界提出了在同一个模型里联合解码实体与关系的方案：

- **早期共享编码路线（Miwa & Bansal, ACL 2016）**：底层共享词嵌入与序列层 BiLSTM，上层一边做序列标注抽实体，一边沿句法**依存分析树（Dependency Subtree）**跑树形 BiLSTM 抽关系，联合相加两部分损失反向传播。
- **级联二元指针网络 CasRel（ACL 2020）**：换了一个数学视角——不再把关系 $r$ 当成离散标签去分类，而是把关系建模成**将头实体映射为尾实体的函数 $f_r(h) \to t$**！
  1. **第 1 层（头实体指针标注器）**：在 BERT 编码向量上挂两个二分类指针头（Start 指针和 End 指针，各输出长度 $n$ 的 $0/1$ 概率向量），找出句中所有可能的头实体跨度 $h$；
  2. **第 2 层（关系特定尾实体指针标注器）**：融合某个抽出的头实体向量 $\mathbf{v}_h$ 后，为全部 $\lvert R \rvert$ 种关系**各自并行挂一对独立的尾实体 Start / End 二元指针**！
  - 看它怎么解决重叠问题：如果 `(乔布斯, 创立, 苹果)` 和 `(乔布斯, 创立, 皮克斯)` 共存（SEO），在 $h=\text{乔布斯}$ 条件下，`创立` 关系对应的尾指针只需在“苹果”和“皮克斯”两处同时亮起 $1$；如果同一实体对有两种关系（EPO），`出生地` 和 `居住地` 两行指针各自独立亮起 $1$，互不干扰！
- **单阶段握手标记矩阵 TPLinker（COLING 2020）**：CasRel 虽然能解重叠关系，但它先抽 $h$ 再抽 $t$ 仍是两步条件解码，存在训练时喂真实 $h$、推理时喂预测 $h$ 的**曝光偏差（Exposure Bias）**。TPLinker 干脆把整句话长度为 $n$ 的所有词对 $(i, j)$（满足 $i \le j$，共 $\frac{n(n+1)}{2}$ 个格子）拍扁成一张上三角**握手矩阵（Handshaking Tagging Matrix）**，一次性做单阶段并行预测：
  - **EH-to-ET（Entity Head to Entity Tail）**矩阵：在格子 $(i, j)$ 标 $1$ 表示从词 $i$ 到词 $j$ 是一个完整实体（顺手连嵌套实体也一并解决了）；
  - 每种关系 $r$ 配备两张对齐矩阵：**SH-to-OH**（头实体的首字对尾实体的首字）和 **ST-to-OT**（头实体的尾字对尾实体的尾字）。
  - 解码时，只要发现某对实体跨度 $(h_{\text{start}}, h_{\text{end}})$ 与 $(t_{\text{start}}, t_{\text{end}})$ 在关系 $r$ 下既满足首字握手（SH-to-OH = 1）又满足尾字握手（ST-to-OT = 1），就拼出三元组 $(h, r, t)$——**单次前向传播一步出结果，无曝光偏差**。

### 3.3 弱监督路线：远程监督（Distant Supervision）与多示例注意力降噪

有监督联合模型再强，换一个新行业还是得人工标几万句语料。2009 年 Mintz 提出了考场出镜率极高的**远程监督（Distant Supervision）**，其**核心假设**必须吃透：

> **远程监督假设**：如果两个实体 $(e_1, e_2)$ 在已有知识图谱中存在关系 $r$，那么外部非结构化语料库里**凡是同时包含 $e_1$ 和 $e_2$ 的所有句子，都表达了这种关系 $r$**。

这个假设能快速自动回标出上百万条训练语料，但它的副作用在 2026 春期末选择题第 19 题直接考到了——**自动构造的训练集里会混入大量错误标签噪声（Wrong Labeling Problem）**！比如图谱里有 `(乔布斯, 创始人, 苹果公司)`，可新闻里写的是“乔布斯昨天在苹果公司总部发表了演讲”甚至“乔布斯曾在 1985 年被迫离开苹果公司”，这两句话根本没表达“创始人”关系，却被贴上了 `创始人` 正标签！

怎么在含噪句子堆里降噪？经典方案 **PCNN + Selective Attention（APCNNs）** 采用了两步策略：

1. **分段最大池化卷积（PCNN, Piecewise CNN）**：一句含两个实体 $e_1, e_2$ 的话，天然被这两个实体位置切成了**左、中、右三段**（例如 `[左段] 乔布斯 [中段: 是] 苹果公司 [右段: 的创始人]`）。普通全局最大池化一把抹平了结构位置，而 PCNN 在卷积特征图的三段上**分别独立做最大池化再拼接**，精准保留两个实体内外的局部句法信号。
2. **多示例学习（Multi-Instance Learning）与句子级选择性注意力**：不再要求包里的每一句话都表达关系 $r$，而是把包含同一实体对 $(e_1, e_2)$ 的所有 $m$ 个句子打成一个**样例包（Bag）** $B = \{s_1, \dots, s_m\}$，放宽假设为“**包里至少有一句话真正表达了关系 $r$**”。计算每个句向量 $\mathbf{s}_k$ 与目标关系查询向量 $\mathbf{q}_r$ 的匹配度打分 $e_k = \mathbf{s}_k^\top \mathbf{q}_r$，用 Softmax 算出注意力权重 $\alpha_k = \frac{\exp(e_k)}{\sum_j \exp(e_j)}$，加权求和得到整包表征 $\mathbf{b} = \sum_{k=1}^m \alpha_k \mathbf{s}_k$——真正表达“创立”的句子拿到高权重 $\alpha_k \approx 0.9$，讲“发表演讲”的噪声句权重自动趋近于 $0$，噪声就这样被软性过滤掉了。

---

## 四、事件抽取（EE）：动态多池化 DMCNN 与图联合抽取

把二元关系再往上推一步就是多元**事件抽取**，标准拆分为两个子任务：① **触发词识别与事件类型分类**；② **论元识别与语义角色分类**。同样有流水线与联合两条路线：

- **流水线代表 DMCNN（Dynamic Multi-pooling CNN，ACL 2015）**：如果一句新闻里有多个候选论元，全局只取一个最大值会把不同论元的局部线索混在一起。DMCNN 在第一阶段抽触发词、第二阶段抽论元时，根据当前**触发词和候选论元在句中的动态位置**把卷积输出切分成三段分别做最大池化（动态多池化），大幅提升了同句多论元角色区分度。后续如 **MOGANED** 引入多阶句法图注意力聚合，ACL 2020 的隐式论元检测（BERT + Biaffine + Head-to-Span）则进一步把跨句散落的事件要素抓回来。
- **联合事件抽取（如基于句法依存树 GCN 的联合模型，EMNLP 2018）**：利用句法依存边在 GCN 中一步拉近触发词与远距离论元的跳数，让触发词分类层与论元角色分类层共享底层图节点表征并同步解码，消除“触发词判偏导致论元全错”的流水线误差积累。

---

**思考与小练 1（Viterbi 局部 vs 全局辨析与手算）**：在前面第 2.2 节的 3 字短句 $\mathbf{x}=(\text{高},\text{勇},\text{说})$ 算例中，请直接利用给出的发射矩阵 $P$ 和转移矩阵 $A$，手算出贪心路径 $\mathbf{y}_{\text{greedy}} = (\texttt{B-PER}, \texttt{O}, \texttt{O})$ 的整句总得分 $\text{Score}(\mathbf{x}, \mathbf{y}_{\text{greedy}})$，并与 Viterbi 解出的全局最优路径 $\mathbf{y}^* = (\texttt{B-PER}, \texttt{I-PER}, \texttt{O})$ 总得分 $13.5$ 对比。如果有人把第 1 个字误标成 $\texttt{O}$、第 2 个字标成 $\texttt{I-PER}$、第 3 个字标成 $\texttt{O}$，这条非法路径 $\mathbf{y}_{\text{illegal}} = (\texttt{O}, \texttt{I-PER}, \texttt{O})$ 的总得分又是多少？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：严格套用整句打分公式 $\text{Score}(\mathbf{x}, \mathbf{y}) = A_{\texttt{START}, y_1} + P_{1, y_1} + A_{y_1, y_2} + P_{2, y_2} + A_{y_2, y_3} + P_{3, y_3}$（句尾转移已设为 $0$），逐项代数字相加。

**完整解答**：

1. **贪心路径 $\mathbf{y}_{\text{greedy}} = (\texttt{B-PER}, \texttt{O}, \texttt{O})$ 的总得分**：

   $$
   \begin{aligned}
   \text{Score}(\mathbf{x}, \mathbf{y}_{\text{greedy}}) &= A_{\texttt{START}, \texttt{B-PER}} + P_{1, \texttt{B-PER}} + A_{\texttt{B-PER}, \texttt{O}} + P_{2, \texttt{O}} + A_{\texttt{O}, \texttt{O}} + P_{3, \texttt{O}} \\
   &= 1.0 + 3.0 + 0.2 + 2.4 + 1.5 + 3.5 = \mathbf{11.6}
   \end{aligned}
   $$

   对比全局最优路径 $\mathbf{y}^* = (\texttt{B-PER}, \texttt{I-PER}, \texttt{O})$ 的得分 **$13.5$**，贪心路径虽然在第 2 个字发射分多赚了 $0.4$ 分，但在转移项上输掉了 $(2.5 - 0.2) = 2.3$ 分，总分落后 $1.9$ 分被淘汰。
2. **语法非法路径 $\mathbf{y}_{\text{illegal}} = (\texttt{O}, \texttt{I-PER}, \texttt{O})$ 的总得分**：

   $$
   \begin{aligned}
   \text{Score}(\mathbf{x}, \mathbf{y}_{\text{illegal}}) &= A_{\texttt{START}, \texttt{O}} + P_{1, \texttt{O}} + A_{\texttt{O}, \texttt{I-PER}} + P_{2, \texttt{I-PER}} + A_{\texttt{I-PER}, \texttt{O}} + P_{3, \texttt{O}} \\
   &= 1.0 + 1.0 + (-10.0) + 2.0 + 1.5 + 3.5 = \mathbf{-1.0}
   \end{aligned}
   $$

   由于触发了 $A_{\texttt{O}, \texttt{I-PER}} = -10.0$ 的强语法惩罚，整句得分跌至 $-1.0$，在解码竞争中直接出局。

**易错提醒**：手算 CRF 路径总分时最容易漏掉**句首启动转移项 $A_{\texttt{START}, y_1}$**！没有这一项，模型就拦不住句子第 1 个字直接冒出 $\texttt{I-ORG}$ 的非法开头。

</details>

**思考与小练 2（重叠关系抽取方案设计）**：给定娱乐新闻句子：“周杰伦作词并演唱了《稻香》，方文山作词了《青花瓷》。”（1）请写出这句话中包含的全部 `(人物, 关系, 歌曲)` 三元组，并指出它同时包含哪两类重叠三元组现象（Normal / SEO / EPO）？（2）为什么传统“先 BIO 抽实体，再对实体对过单标签 Softmax 分类”的流水线模型在这句话上一定会漏抽？CasRel 是怎么解决它的？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先把三元组全列出来，看有没有“同一个实体参与多个三元组（SEO）”以及“同一对头尾实体之间同时存在多条不同关系边（EPO）”。

**完整解答**：

1. **包含的 3 条三元组与重叠类型**：
   - $t_1 = (\text{周杰伦},\ \text{作词},\ \text{稻香})$
   - $t_2 = (\text{周杰伦},\ \text{演唱},\ \text{稻香})$
   - $t_3 = (\text{方文山},\ \text{作词},\ \text{青花瓷})$
   其中 $t_1$ 与 $t_2$ 共享完全相同的头尾实体对 $(\text{周杰伦}, \text{稻香})$ 却承载两条不同关系，属于典型的 **EPO（EntityPairOverlap，实体对重叠）**（同时也伴随单实体重叠 **SEO**）。
2. **传统单标签 Softmax 流水线必然漏抽的原因**：
   Softmax 归一化强制所有关系类别的概率之和为 $1$（互斥多分类），对固定实体对 $(\text{周杰伦}, \text{稻香})$ 只能输出概率最高的那**唯一一个**类别（要么判成 `作词`，要么判成 `演唱`），天生最多只能召回 $t_1, t_2$ 中的一条！
3. **CasRel 的解法**：
   CasRel 先用头指针定位出头实体 $h = \text{周杰伦}$，随后在融合 $\mathbf{v}_{\text{周杰伦}}$ 的上下文表征上，为 `作词` 和 `演唱` 两种关系**各自独立运行一组 Sigmoid 二分类起止指针**（互不抢占概率和）：`作词` 行的尾指针在“稻香”首尾标 $1$，`演唱` 行的尾指针也在“稻香”首尾标 $1$，一次就把 $t_1$ 和 $t_2$ 完整双双抽出。

**易错提醒**：如果只是改用多标签 Sigmoid 代替流水线末尾的 Softmax，虽能缓解 EPO，但仍躲不开流水线 NER 边界切错的**误差级联传播**，联合指针/握手架构才是治本方案。

</details>

**思考与小练 3（2026 春期末真题串联）**：远程监督关系抽取为了省去人工标注，依赖的核心假设是什么？假设现有知识图谱存有 `(马斯克, CEO, 特斯拉)`，语料库检索出包含这两个实体的 3 句话：

- $s_1$：“特斯拉首席执行官马斯克宣布新款车型降价。”
- $s_2$：“马斯克昨天驾驶一辆红色特斯拉驶入发射场。”
- $s_3$：“早年马斯克向初创期的特斯拉注资了数百万美元。”

请指出哪几句属于远程监督引入的噪声样本，并简述 APCNNs（PCNN + 句子级注意力）是如何防止模型被这些噪声带偏的。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：逐句检查字面语义是否真正在陈述“马斯克担任特斯拉 CEO”；再按“样例打包（多示例学习）+ 分段卷积池化 + 选择性注意力赋权”三步串起降噪机制。

**完整解答**：

1. **远程监督核心假设**：若两个实体在知识图谱中具有某种关系 $r$，则外部文本中所有同时提及这两个实体的句子均表达了该关系 $r$。
2. **噪声样本判定**：只有 $s_1$（含明确指示词“首席执行官”）真实表达了 `CEO` 关系；**$s_2$（仅表达驾驶某品牌车辆）与 $s_3$（表达投资行为而非 CEO 职务）均属于错误的假阳性噪声标签样本**。
3. **APCNNs 降噪机制**：
   - 将同一实体对 $(\text{马斯克}, \text{特斯拉})$ 命中的 $\{s_1, s_2, s_3\}$ 组成一个**句子包（Bag）**，采用多示例学习假设（包内至少有一句表达 `CEO` 关系即可）；
   - 先用 **PCNN（分段最大池化卷积）** 按两个实体位置切分左、中、右三段提取局部句法向量 $\mathbf{s}_1, \mathbf{s}_2, \mathbf{s}_3$；
   - 再引入针对目标关系 `CEO` 的**句子级选择性注意力（Selective Attention）**，计算各句与 `CEO` 关系向量的内积相似度并归一化为权重 $\alpha_1, \alpha_2, \alpha_3$：含“首席执行官”强特征的 $s_1$ 获得接近 $1$ 的高权重，而讲“驾驶”和“注资”的 $s_2, s_3$ 权重趋近于 $0$，加权聚合后的包特征向量主要由干净样本 $s_1$ 主导，从而屏蔽噪声句子干扰。

**易错提醒**：写 PCNN 的创新点时，一定要点出“**按两个实体位置将句子动态切分为三段分别做最大池化**”，这正是它叫 Piecewise（分段）而非普通 CNN 的得分眼。

</details>

**思考与小练 4（编程作业排错实战）**：在实现第一次作业 BiLSTM-CRF 的训练循环时，某同学发现模型训练到第 3 个 epoch 时，负对数似然损失 `loss = forward_partition - gold_score` 突然变成了**负数**（比如 `-15.4`），随后梯度爆炸发散！请从数学定义出发检查：$\log \sum_{\mathbf{y}'} \exp(\text{Score}(\mathbf{x}, \mathbf{y}')) - \text{Score}(\mathbf{x}, \mathbf{y}^*)$ 在理论上可能小于 $0$ 吗？结合变长句子 Batch Padding 机制，最可能是什么代码 Bug 导致了 `loss < 0`？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：真实金标准路径 $\mathbf{y}^*$ 本身就是所有可能路径集合 $\mathcal{Y}(\mathbf{x})$ 里的其中一条！总和怎么可能比自己的某一项还小？一旦发生，一定是分子和分母处理的序列长度/掩码不一致！

**完整解答**：

1. **数学不可能性证明**：
   因为金标准路径 $\mathbf{y}^* \in \mathcal{Y}(\mathbf{x})$，且指数函数恒正（$\exp(\cdot) > 0$），所以必有：

   $$
   \sum_{\mathbf{y}' \in \mathcal{Y}(\mathbf{x})} \exp\big(\text{Score}(\mathbf{x}, \mathbf{y}')\big) = \exp\big(\text{Score}(\mathbf{x}, \mathbf{y}^*)\big) + \sum_{\mathbf{y}' \neq \mathbf{y}^*} \exp\big(\text{Score}(\mathbf{x}, \mathbf{y}')\big) > \exp\big(\text{Score}(\mathbf{x}, \mathbf{y}^*)\big)
   $$

   两边取单调递增的 $\log$，必然恒有 $\log Z(\mathbf{x}) - \text{Score}(\mathbf{x}, \mathbf{y}^*) > 0$！因此在正确实现下，CRF 的负对数似然损失**绝对不可能小于 0**。
2. **最典型的工程 Bug 根源（`mask` 掩码漏乘或句尾位置错位）**：
   在一个 Batch 内长短句做 Padding 补齐后，如果在计算 `gold_score` 时**忘记在 Padding 位置乘以布尔掩码 `mask[i]`**（或者 `end_transitions` 取成了整个补齐张量最后一列 `tags[-1]` 而不是每句话真实有效末尾 `tags[seq_ends]`），当网络把 Padding 位置标签的发射分或转移分学成正数时，`gold_score` 多加了一截本不该算进去的 Padding 正分数，而 `forward_partition` 里用 `torch.where(mask[i], ...)` 正确冻结了 Padding 步，就会出现 `gold_score > forward_partition`，导致 `loss < 0` 并在反向传播中把该分数往正无穷推高。

**易错提醒**：手写序列模型时，“`loss` 严格非负”是最好的单元测试断言——只要看到 CRF NLL 出现负数，第一时间去查 `mask` 在分子 `_score_sentence` 和分母 `_forward_alg` 里的对齐以及 `end_transitions` 的索引位置。

</details>
