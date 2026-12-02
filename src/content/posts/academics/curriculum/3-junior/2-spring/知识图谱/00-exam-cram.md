---
title: "速成 · 知识图谱"
description: "按表示、抽取、融合、存储检索、推理与下游应用全生命周期串联北航知识图谱核心考点，汇总公式判据、模型对比、2026 春真题手算套路与自测实战"
date: 2026-06-25
updated: 2026-12-03
tags: ["速成", "AI", "真题"]
---

北航《知识图谱》课程考核由**平时成绩（10%，含 BiLSTM-CRF 与 TransE 两次编程作业）+ 项目制大作业（30%）+ 期末闭卷考试（60%）**构成。复盘整套课件与 2026 春期末真题，卷面分值结构清晰：20 道单选考概念定性与模型特征，五到六道大题紧扣**基础架构辨析、语义网技术栈、Cypher 图查询编写、包装器与 BiLSTM-CRF 抽取机制、AMIE 闭式规则挖掘与置信度计算、以及 TransE/RotatE 表示学习与多源信息增强**。

这份速成讲义沿着一张知识图谱**“怎么写 $\to$ 怎么挖 $\to$ 怎么合 $\to$ 怎么存查 $\to$ 怎么推 $\to$ 怎么用”**的工程生命周期，把散落在 12 讲里的跨章衔接关系、核心对比表、公式证明与固定解题步骤浓缩在一起，方便考前快速检索与查漏补缺。

---

## 一、全局鸟瞰：12 讲是怎么咬合成一条完整链路的

整门课围绕一个核心工程问题展开：**把多源异构原始数据（关系表、网页、纯文本）转化成显式的有向图 $(h, r, t)$，用符号逻辑和低维向量双引擎补全未知边，最后对外提供问答、推荐与检索增强服务**。

```text
[第1–2讲 知识表示：规定知识怎么编码给机器]
  ├─ 符号路线：FOPL → 语义网络/产生式/框架 → 描述逻辑 ALC (TBox/ABox) → 本体五元组
  ├─ 标准模型：语义网栈 (URI → RDF 三元组 → RDFS → OWL → SPARQL) vs 工业属性图 (Neo4j/Cypher)
  └─ 向量伏笔：分布式表示学习 KGE (低维稠密向量，衔接第 10–11 讲)
        ↓
[第3–6讲 知识抽取：从三类原始数据中挖出候选三元组]
  ├─ 结构化关系库 (第3讲)：5 个映射对应 → Direct Mapping (自动/跳过 NULL) vs R2RML (可定制) vs OBDA (Ontop 虚拟图)
  ├─ 半结构化网页 (第4讲)：DBpedia 12 类信息 | 包装器 3 方法 (手工/归纳/无监督) | 网络表阐释 + PageRank 消歧
  └─ 非结构化文本 (第5–6讲)：BIO 序列标注 + BiLSTM-CRF (Viterbi 解码) | RE 流水线 vs CasRel/TPLinker 联合抽取
                             远程监督降噪 (PCNN + 句子注意力) | 5 大 NER 前沿 + SLM 过滤 & LLM 重排
        ↓
[第7讲 知识融合：消除多源异构，合并等价概念与实例]
  ├─ 本体层映射：语言层 4 异构 vs 模型层 2 异构 | Bigram Dice & Jaccard | 不动点相似度传播 (Fixpoint)
  └─ 实例层融合：实体消歧 (同名不同义) vs 共指消解/对齐 (异名同义) | TF-IDF 余弦 | 分块 VMI & OAG (LSH+HGAT) | 真值发现
        ↓
[第8讲 存储与检索：大规模三元组怎么落盘、怎么高效查询]
  ├─ 关系表存 RDF 四方案：三元组表 (自连接慢) / 水平表 (稀疏 NULL) / 属性表 / 垂直划分 (未知谓词慢)
  ├─ 专用原生引擎：RDF-3X 六重排列索引 (SPO..OPS) vs Neo4j 免索引邻接 O(1) 指针跳转
  └─ 图查询语言：SPARQL (7 要素 + OPTIONAL) vs Cypher (MATCH-WHERE-WITH-RETURN)
        ↓
[第9–11讲 知识推理与补全：在开放世界假设 (OWA) 下发现隐含边]
  ├─ 符号与路径推理 (第9讲)：5 类逻辑推理 (含不确定统计推理) | AMIE 闭式规则挖掘 & PCA 置信度 | PRA / RL / ToG
  └─ 知识表示学习 (第10–11讲)：TransE (h+r≈t) → TransH/R/D (解 1-N) → ComplEx/RotatE (复数解对称/反对称/逆/复合)
                               HAKE/Poincaré (层次树) | R-GCN/CompGCN | 6 类外部信息增强 & EngineKG | 归纳式 GraIL
        ↓
[第12讲 下游知识服务与应用 (注意：属于应用层，不属于构建步骤)]
  └─ KBQA 三路线 (模板 TBSL / 语义解析 SP / 深度嵌入——无聚类难答时序) | 可解释推荐 (RippleNet/PGPR) | KVQA | GraphRAG
```

---

## 二、跨章核心概念辨析与模型对比总表（选择 & 简答直击）

### 2.1 基础概念、双层架构与数据库边界（第 1 讲）

- **四层认知递进**：**信号**（物理传感器载体）$\to$ **数据**（离散原始字面量，如 `"2.26"`）$\to$ **信息**（带语境解释的数据，如“姚明身高 2.26 米”）$\to$ **知识**（经验证正确、可指导推理的规律与事实）。
- **两层逻辑结构与三类边**（2026 春简答原题）：
  - **概念层（模式层 / Schema / TBox）**：由抽象类、本体与公理约束组成，是图谱骨架；概念之间用 `Subclass`（`subClassOf`）连接；
  - **实例层（数据层 / Data / ABox）**：由具体实体与事实三元组 $(h, r, t)$ 组成；实例与概念之间用 `Type`（`Instance Of`）连接，实例与实例（或字面量）之间用 `Relation` 连接。
- **开放世界假设（OWA） vs 封闭世界假设（CWA）**（2026 春选择第 8 题）：关系数据库默认 CWA（未查到即为假 `False`）；知识图谱默认 **OWA（未显式记载仅代表未知 `Unknown`，而非错误）**。
- **知识图谱 vs 关系型数据库 vs 传统知识工程**：
  - 对比传统知识工程：从“专家手工小规模写规则、重纯逻辑演绎”转向“自动化大规模抽取、容忍局部噪声、服务搜索问答推荐”；
  - 对比关系型数据库（2026 春简答原题）：关系库用预定义二维表存结构化事务数据，靠主外键 `JOIN` 表关联，缺乏显式语义与推理；知识图谱用有向图直接把关系存为边，模式灵活，内置本体层级与多跳推理。**注意：知识图谱不能替代关系型数据库的 OLTP 事务存储，而是架在数据之上的语义关联层**。
- **典型项目速记锚点**：**WordNet**（同义词集 Synset 词典）、**ConceptNet**（开放日常常识）、**DBpedia**（抽取 Wikipedia Infobox）、**YAGO**（WordNet 层级 + Wiki 分类融合）、**Freebase**（早期商业众包，Google 收购）、**Wikidata**（最大多语言统一 Q-ID 众包库）、**NELL**（CMU 持续自动网页挖掘）、**Schema.org / cnSchema**（OpenKG 中文本体标准）。

### 2.2 符号知识表示、语义网技术栈与属性图（第 2 & 8 讲）

- **描述逻辑 $\mathcal{ALC}$ 核心点**：一阶谓词逻辑的**可判定子集**（OWL 逻辑底座）。注意全称限制 $\forall R.C$ 的**空真现象**——若个体没有任何 $R$ 出边，也自动满足 $\forall R.C$，表达“既有连接又全属 $C$”需合取存在限制写成 $\exists R.\top \sqcap \forall R.C$。四大推理任务：概念可满足性、概念包含（Subsumption）、实例检测、一致性检测。
- **本体五元组**：$\mathcal{O} = \langle C(\text{概念}), R(\text{关系}), F/A(\text{函数或属性}), A_{\text{axiom}}(\text{公理}), I(\text{实例}) \rangle$，核心特征是**共享、概念化、明确、形式化**。
- **语义网四项核心技术职责**（2026 春简答原题）：
  1. **RDF**：基础事实数据模型，用主—谓—宾三元组构成有向图（主语不可为字面量，谓词只能是 IRI）；
  2. **RDFS**：轻量模式词汇，提供 `Class`、`type`、`subClassOf`、`subPropertyOf`、`domain`（推主语类型）、`range`（推宾语类型）；
  3. **OWL**：基于描述逻辑的强本体语言，补齐类不相交（`disjointWith`）、属性对称/传递/函数性/互逆、基数约束与个体等价（`sameAs`）。子语言阶梯：$\text{OWL Lite} \subset \text{OWL DL} \subset \text{OWL Full}$（其中 OWL DL 可判定、OWL Full 不可判定），现行标准 **OWL 2 DL** 基于 $\mathcal{SROIQ}(\mathbf{D})$ 可判定；
  4. **SPARQL**：面向 RDF 图的声明式子图模式匹配查询语言。
- **RDF 图 vs 属性图必考对比**（2026 春选择第 9 题 & 简答高频）：

| 维度 | RDF 图（语义网标准） | 属性图（图数据库工业主流，如 Neo4j） |
| --- | --- | --- |
| **点/边内部属性** | **无**（给边加时间/金额修饰必须新增空白节点/中间节点拆分） | **原生支持键值对属性**（节点 4 性质 + 边 5 性质） |
| **标准与标识** | W3C 国际标准，全局 URI 易于跨源开放融合 | 厂商事实主导（Neo4j），库内整数 ID |
| **查询与推理** | **SPARQL** 查询；原生支持 RDFS/OWL 强逻辑推理 | **Cypher** 查询；内置逻辑推理弱，侧重高速局部图遍历 |

### 2.3 三类数据源知识抽取核心对比（第 3–6 讲）

- **三大子任务与三大评测**：**NER（识别实体边界与类别）$\to$ RE（实体对语义关系分类）$\to$ EE（触发词 Trigger + 论元 Argument + 角色 Role，注意触发词多为动词，不等于实体）**；评测演进：**MUC**（定下 NER 与 F1）$\to$ **ACE**（实体/关系/事件三支柱）$\to$ **TAC-KBP**（实体链接 + 槽填充填库）。
- **结构化抽取（D2R）**：5 个对应（**表$\to$类、列$\to$属性、行$\to$实例、单元格$\to$字面值、外键$\to$对象引用边**）。**Direct Mapping** 全自动固定规则（**不为 `NULL` 生成三元组**）；**R2RML** 用逻辑表（支持 SQL 视图）+ 主语/谓宾映射定制本体词汇；**OBDA（基于本体的数据访问）** 不搬迁数据，动态把 SPARQL 重写为 SQL（四大工具里 **D2RQ** 开源但不支持推理，Mastro/Ultrawrap 商业支持推理，**Ontop** 开源支持推理且纯虚拟 RDF 图不导出物理文件）。
- **半结构化抽取**：DBpedia 12 类信息中 **Infobox** 给核心属性、**Categories** 构本体层级、**Redirects** 助共指消解、**Disambiguation** 助实体消歧、**Pagelinks** 含实体关联。**包装器三大方法**（2026 春简答原题）：**手工写 XPath**（准但难维护）vs **包装器归纳**（有监督标注样本泛化 XPath，快但跨站弱）vs **无监督自动抽取**（聚类重复 DOM 结构，零标注但精度较低）。
- **非结构化抽取与前沿**：
  - **BiLSTM-CRF 三步职责**（2026 春简答原题）：① **分布式嵌入层**将字词映射为稠密语义向量；② **双向 LSTM 层**拼接前向与后向隐状态捕捉左右完整上下文，线性投影输出各标签发射分数；③ **CRF 层**引入可学习的标签转移矩阵约束相邻标签合法性，用前向算法算配分函数训练、用 **Viterbi 算法**求全局最高分合法序列（避免 `B-PER → I-ORG` 非法跳转）。
  - **RE 流水线 vs 联合抽取 vs 远程监督**：流水线有**误差级联传播**且难解重叠三元组（SEO / EPO）；**CasRel** 将关系视为头到尾的级联二元指针函数解重叠，**TPLinker** 用单阶段上三角握手矩阵消除曝光偏差；**远程监督**假设“图谱有关系的实体对在所有共现句中均表达该关系”，主要缺陷是**引入大量错误标签噪声**（2026 春选择第 19 题），靠 **PCNN 分段池化 + 多示例句子级注意力（APCNNs）** 降噪。
  - **五大 NER 前沿与 LLM 反直觉结论**：Few/Zero-Shot（用类别自然语言描述匹配如 SpanNER）、Continual（ExtendNER 冻结旧教师做 KL 知识蒸馏防灾难性遗忘）、Nested（**由内向外**多层标注或双仿射 Span 矩阵）、Cross-Domain（DAPT 领域自适应预训练）、Multi-Modal（UMT 视觉引导，且 `BERT-CRF > 纯 BERT > BiLSTM-CRF`）。**LLM 抽取实验结论**：*LLM 不是好的直接少样本抽取器（5–10 shot 后微调 SLM 反超且快百倍），但却是困难样本的优秀重排器*——采用 **Filter-then-Rerank**（SLM 按最大概率筛出低置信难句并保留 Top-$N$ 候选，改写成选择题交给 LLM 重排）。

### 2.4 知识融合与图数据库存储（第 7–8 讲）

- **两层异构切分**：**语言层异构**（语法、逻辑、元语、表达能力）vs **模型层/本体层异构**（概念化不匹配：分类视角/详略范围不同；解释不匹配：同义词、多义词、字段格式不同）。
- **消歧 vs 共指 vs 链接 vs 对齐**：**实体消歧**解多义（同名不同义，1 名 $\to$ 选 1 实体）；**共指消解**解同义（异名同义，多名 $\to$ 合 1 实体）；**实体链接**将文本提及连回图谱节点；**实体对齐**跨两个独立图谱找等价实体（如亿级学术图谱 **OAG** 用 LSTM 配会议、**LSH 分桶 + CNN** 配论文、**HGAT 异构图注意力**配重名学者；清华 **VMI** 用倒排索引与名称/邻居/描述三向量分块降复杂度）。
- **四类 RDB 存储方案 vs 原生图引擎**：三元组表受限于多跳**自连接开销**；水平表受限于列数上限与大量 `NULL`；属性表折中但跨类仍慢；垂直划分按谓词建两列表零空值，但受限于**未知谓词变量 `?p` 全库扫表**。原生 RDF 库靠字典压缩 + **RDF-3X 六重 B+ 树索引（`SPO/SOP/PSO/POS/OSP/OPS`）** 把任意模式变成最左前缀范围读；原生属性图 **Neo4j** 靠**免索引邻接**物理定长记录指针实现单步 $O(1)$ 遍历。

### 2.5 知识推理、KGE 模型矩阵与下游应用（第 9–12 讲）

- **五大推理分类**：演绎（一般$\to$个体必然真）、归纳泛化（样本$\to$整体）、**统计推理**（群体统计概率$\to$个体，**2026 春简答“不确定知识推理采用的方法”标准答案**）、溯因（结果现象+规则$\to$猜最佳解释）、类比（相似个体横向迁移）。三大 KG 推理流派：基于规则、基于路径、基于距离/表示学习（“基于数据推理”为干扰项）。
- **KGE 核心模型打分与关系模式能力总表**（核心证明：TransE 在 1-N 下迫使 $\mathbf{t}_1=\mathbf{t}_2$、在对称下迫使 $\mathbf{r}=\mathbf{0}$；DistMult 因实数乘法交换律恒对称 $f_r(h,t)=f_r(t,h)$ 无法建模反对称）：

| 模型 | 空间 | 评分/能量核心公式 | 对称 | 反对称 | 逆关系 | 复合 | 1-N 映射 | 核心设计抓手 |
| --- | --- | --- | :---: | :---: | :---: | :---: | :---: | --- |
| **TransE** | $\mathbb{R}^d$ | $\lVert \mathbf{h} + \mathbf{r} - \mathbf{t} \rVert$ | $\times$ | $\checkmark$ | $\checkmark$ | $\checkmark$ | $\times$ | 向量平移不变量，实体单位球归一化 |
| **TransH** | $\mathbb{R}^d$ | $\lVert \mathbf{h}_\perp + \mathbf{d}_r - \mathbf{t}_\perp \rVert,\ \mathbf{h}_\perp = \mathbf{h} - \mathbf{w}_r^\top\mathbf{h}\mathbf{w}_r$ | $\checkmark$ | $\checkmark$ | $\checkmark$ | $\times$ | $\checkmark$ | 每关系一超平面法向投影（单关系 $2d$ 参数） |
| **TransR / D** | $\mathbb{R}^d \to \mathbb{R}^k$ | $\lVert \mathbf{M}_{rh}\mathbf{h} + \mathbf{r} - \mathbf{M}_{rt}\mathbf{t} \rVert$ | $\checkmark$ | $\checkmark$ | $\checkmark$ | $\times$ | $\checkmark$ | TransR 满矩阵 $O(kd)$；**TransD 外积 $\mathbf{r}_p\mathbf{h}_p^\top+\mathbf{I}$ 降参** |
| **RESCAL / DistMult** | $\mathbb{R}^d$ | $\mathbf{h}^\top \mathbf{M}_r \mathbf{t}$ / $\langle \mathbf{h}, \mathbf{r}, \mathbf{t} \rangle$ | $\checkmark$ | RESCAL $\checkmark$；DistMult $\times$ | $\times$ | $\times$ | $\checkmark$ | 张量分解双线性内积，DistMult 对角化完全对称 |
| **ComplEx** | $\mathbb{C}^d$ | $\text{Re}(\langle \mathbf{h}, \mathbf{r}, \bar{\mathbf{t}} \rangle)$ | $\checkmark$ | $\checkmark$ | $\checkmark$ | $\times$ | $\checkmark$ | 尾实体取**复共轭**，虚部交叉项打破交换律 |
| **RotatE** | $\mathbb{C}^d$ | $\lVert \mathbf{h} \circ \mathbf{r} - \mathbf{t} \rVert \ (\lvert r_i \rvert = 1)$ | $\checkmark$ | $\checkmark$ | $\checkmark$ | $\checkmark$ | 局部 | **复平面单位模长旋转**，同时覆盖 4 种模式 |
| **Poincaré / HAKE** | 双曲 / 极坐标 | 庞加莱距离 / 模长 $\rho$ + 相角 $\phi$ | HAKE $\checkmark$ | $\checkmark$ | $\checkmark$ | $\checkmark$ | $\checkmark$ | Poincaré 专攻上位分类树；**HAKE 模长表层级、相角表语义** |
| **R-GCN / CompGCN** | 图邻域 $\mathbb{R}^d$ | $\sigma(\sum_r \sum_{j\in\mathcal{N}_i^r} \frac{1}{c_{i,r}}\mathbf{W}_r \mathbf{h}_j + \mathbf{W}_0 \mathbf{h}_i)$ | 视解码器 | 视解码器 | $\checkmark$ | 局部 | $\checkmark$ | 基分解防参数过多；CompGCN 将边向量组合进消息传递 |

- **六类外部增强信息**（2026 春压轴简答原题）：① 多跳路径（**PTransE**）；② 逻辑规则与迭代互增强（KALE / **RPJE** / **EngineKG** 四冲程循环）；③ 实体类型与层次（**TKRL** / AutoETER）；④ 高层常识（**CAKE** 指导负采样）；⑤ 实体文本描述（**DKRL** 解零度新实体冷启动）；⑥ 视觉图像多模态（**IKRL**）。另有面向测试集全新未见实体的**归纳式推理（GraIL 封闭子图拓扑）**。
- **KBQA 三路线与推荐/GraphRAG**（第 12 讲）：
  - **模板法（TBSL）**：语言学解析生模板 $\to$ WordNet 槽位实例化 $\to$ **类型一致性检查**排序，快且准但模板维护重；
  - **语义解析法（SP）**：问句转逻辑表达式再转 SPARQL/Cypher，**擅长多跳、计数比较与时序复杂问题**；
  - **深度学习法（KEQA / EmbedKGQA）**：免人工模板规则，但**通常不包含显式聚类（集合聚合）操作，时序性与统计比较问题难以回答**（时序专用需结合 TwiRGCN / CRONKGQA / TempoQR / GenTKGQA）；
  - **推荐系统**（2026 春选择第 10 题）：利用多跳实体关系**提升推荐多样性与可解释性**（RippleNet 水波纹传播、PGPR 强化学习路径理由）；**GraphRAG** 用子图路径检索或 Text-to-Cypher 弥补传统切片向量 RAG 跨文档断链局限。

---

## 三、考场必拿分公式清单与七大题型固定操作套路

1. **套路 1：Direct Mapping 关系表转三元组手算**
   - 第 1 步拼主语：`<前缀/表名/主键列名=主键值>`（无主键表用空白节点 `_:b`）；
   - 第 2 步扫普通列：谓词 `<前缀/表名#列名>`，**遇到单元格为 `NULL` 直接跳过，不生成三元组**；
   - 第 3 步连外键：谓词 `<前缀/表名#ref-外键列>`，**宾语必须写成被引用表那一行实体的主语 IRI**。
2. **套路 2：Bigram 字符串 Dice 与 Jaccard 系数手算**
   - 先把长 $L$ 的单词按相邻双字符切成集合 $S, T$（**集合自动去重**），数清 $\lvert S \rvert, \lvert T \rvert$ 与公共元素个数 $\lvert S \cap T \rvert$，算并集 $\lvert S \cup T \rvert = \lvert S \rvert + \lvert T \rvert - \lvert S \cap T \rvert$：

     $$
     \text{Dice}(S, T) = \frac{2\lvert S \cap T \rvert}{\lvert S \rvert + \lvert T \rvert}, \qquad \text{Jaccard}(S, T) = \frac{\lvert S \cap T \rvert}{\lvert S \cup T \rvert}
     $$

3. **套路 3：PageRank 与 TF-IDF 余弦相似度**
   - PageRank 阻尼公式：$\text{PR}^{(t+1)}(u) = \frac{1-d}{N} + d \sum_{v \in B_u} \frac{\text{PR}^{(t)}(v)}{L(v)}$；遇到出度 $L(v)=0$ 的**死胡同节点**，将其 $\text{PR}$ 值按 $\frac{1}{N}$ 均分补给全图所有节点，算完核验 $\sum_u \text{PR}(u) = 1$。
   - TF-IDF 8 步：分词 $\to$ 列词表 $\to$ $\text{TF}$ $\to$ $\text{IDF}=\log\frac{N}{\text{df}(t)}$ $\to$ 乘积选 Top-$K$ 关键词 $\to$ 构词频向量 $\to$ $\cos\theta = \frac{\vec{A}\cdot\vec{B}}{\lVert\vec{A}\rVert\lVert\vec{B}\rVert}$。
4. **套路 4：BiLSTM-CRF 整句打分与 Viterbi 解码**
   - 整句得分（勿漏句首 $A_{\texttt{START}, y_1}$）：$\text{Score}(\mathbf{x}, \mathbf{y}) = \sum_{i=1}^n P_{i, y_i} + \sum_{i=0}^n A_{y_i, y_{i+1}}$，训练最小化负对数似然 $\log \sum_{\mathbf{y}'} \exp(\text{Score}(\mathbf{x}, \mathbf{y}')) - \text{Score}(\mathbf{x}, \mathbf{y}^*)$；
   - Viterbi 递推：$\delta_i(v) = \max_u [\delta_{i-1}(u) + A_{u, v}] + P_{i, v}$，记好回溯指针 $\psi_i(v)$ 从句尾倒推。
5. **套路 5：Cypher “同时满足多个关联目标”防坑模板（2026 春第四大题原题）**
   - 严禁写 `WHERE c.name = 'A' AND c.name = 'B'`（恒为空集）。标准写法：

     ```cypher
     MATCH (u {name: '北京航空航天大学'})-[:二级单位]->(d)-[:开设]->(c)
     WHERE c.name IN ['知识图谱', '人工智能导论']
     WITH d, count(DISTINCT c) AS cnt
     WHERE cnt = 2
     RETURN d.name
     ```

6. **套路 6：AMIE 闭式霍恩规则挖掘与置信度计算（2026 春第六大题原题）**
   - 搜索 3 算子（加悬挂原子、加闭合原子、加实例化原子）+ 2 剪枝（$\text{hc} \ge 0.01$、置信度递增）；
   - **闭式核验**：写完规则数每个变量出现次数——**任何变量只出现 1 次即非闭式规则**；
   - 指标对比：支持度 $\text{supp} = \#(\text{body} \land \text{head})$；头覆盖度 $\text{hc} = \frac{\text{supp}}{\#(\text{head})}$；标准置信度 $\text{conf}_{\text{std}} = \frac{\text{supp}}{\#(\text{body})}$；**PCA 置信度**分母只统计主语 $x$ 在图谱中至少已有一条 $r(x, y')$ 记录的体部实例。
7. **套路 7：TransE 损失、RotatE 相位与链接预测 Filter 指标**
   - 合页损失：$\mathcal{L} = \sum_{(h,r,t)\in T}\sum_{(h',r,t')\in T'} \max\big(0,\ \gamma + E(h,r,t) - E(h',r,t')\big)$；Bernoulli 换头概率 $\frac{\text{tph}}{\text{tph}+\text{hpt}}$；
   - RotatE 四模式相位约束：对称 $\theta = 0\text{ 或 }\pi$；反对称 $\theta \neq 0, \pi$；逆关系 $\theta_2 = -\theta_1$；复合 $\theta_3 = \theta_1 + \theta_2$；
   - `Filter` 排名：按距离升序排好后，**划掉排在当前测试真答案前面的其他已知真三元组**再数名次，代入 $\text{MR} = \frac{1}{Q}\sum \text{rank}_i$、$\text{MRR} = \frac{1}{Q}\sum \frac{1}{\text{rank}_i}$、$\text{Hits@}K = \frac{1}{Q}\sum \mathbb{I}(\text{rank}_i \le K)$。

---

## 四、跨章节全真综合自测题（考前闭卷练手）

**综合自测 1（表示 + 存储 + 查询跨章串联）**：某科研图谱需要表达事实：“张教授在 2024 年主持了国家级项目 `P901`（经费 `300` 万元），同时指导博士生李明和王芳，且李明与王芳均选修了《知识图谱》与《深度学习》两门课。”

1. 若分别采用 **RDF 图**与 **Neo4j 属性图**建模“张教授在 2024 年主持项目 `P901`”，两者在边属性处理上有何结构差异？
2. 在属性图中（设节点统一用 `name` 存名称，指导边为 `:指导`，选课边为 `:选修`），请写出一条 Cypher 查询：找出张教授指导的所有**同时选修了《知识图谱》和《深度学习》**的学生姓名。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第一问点明 RDF 无边属性需引中间节点拆分，属性图直接挂在边字典上；第二问套用 `IN + WITH count(DISTINCT c) = 2` 模板。

**完整解答**：

1. **建模结构差异**：
   - **属性图**原生支持边属性，仅需 `(张教授)-[:主持 {year: 2024}]->(P901 {funding: 300})` 1 条带属性有向边即可直接表达；
   - **RDF 图**的谓词边不能直接携带键值对属性，必须引入代表该次主持行为的**空白节点/中间节点 `_:lead1`**，拆分为 `(张教授, hasRole, _:lead1)`、`(_:lead1, project, P901)`、`(_:lead1, year, 2024)` 多条二元三元组。
2. **Cypher 查询代码**：

   ```cypher
   MATCH (:Professor {name: '张教授'})-[:指导]->(stu)-[:选修]->(c)
   WHERE c.name IN ['知识图谱', '深度学习']
   WITH stu, count(DISTINCT c) AS courseCnt
   WHERE courseCnt = 2
   RETURN stu.name AS 学生姓名
   ```

**易错提醒**：`WITH` 子句起到 SQL 中 `GROUP BY stu` 的作用，后面的过滤直接写 `WHERE courseCnt = 2`。

</details>

**综合自测 2（抽取 + 融合手算串联）**：从两家医药网页抽取药品信息：

1. 页面一用 BiLSTM-CRF 识别短句 `“服阿司匹林”`，若模型去掉顶层 CRF 直接对 BiLSTM 线性输出逐字取最大，为什么可能输出 `O → B-DRUG → I-ORG → I-DRUG → E-DRUG` 这种非法标签？若改用大模型配合小模型抽复杂不良反应关系，推荐的 **Filter-then-Rerank** 流程怎么运行？
2. 页面一抽出药名拼写为 `ibuprofen`（9 个字母），页面二错拼为 `ibuprofn`（8 个字母）。请按 **Bigram 二元字符集**手算出两者的 **Dice 系数** 与 **Jaccard 系数**。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第一问紧扣发射独立无相邻标签转移惩罚 + 小模型置信度过滤与大模型选择题重排；第二问切出 8 个与 7 个无重复二元组求交并比。

**完整解答**：

1. **序列标注与大模型协同机制**：
   - 去掉 CRF 后，各字发射分数彼此条件独立，缺乏标签转移矩阵 $A_{u,v}$ 对非法跨类跳转（如 `B-DRUG → I-ORG`）施加负分惩罚；加上 CRF 并经 Viterbi 全局解码即可杜绝此类语法非法序列。
   - **Filter-then-Rerank**：先用微调小模型（SLM）全量推理，高置信样本直接输出；对最大概率低于阈值的困难样本，保留 SLM 排名前 $N$ 的候选关系组装成多项选择题 Prompt 交由 LLM 重排裁决。
2. **Bigram 相似度手算**：
   - $S(\texttt{ibuprofen}) = \{\texttt{ib}, \texttt{bu}, \texttt{up}, \texttt{pr}, \texttt{ro}, \texttt{of}, \texttt{fe}, \texttt{en}\}$，$\lvert S \rvert = 8$；
   - $T(\texttt{ibuprofn}) = \{\texttt{ib}, \texttt{bu}, \texttt{up}, \texttt{pr}, \texttt{ro}, \texttt{of}, \texttt{fn}\}$，$\lvert T \rvert = 7$；
   - 交集 $S \cap T = \{\texttt{ib}, \texttt{bu}, \texttt{up}, \texttt{pr}, \texttt{ro}, \texttt{of}\}$，$\lvert S \cap T \rvert = 6$；并集大小 $\lvert S \cup T \rvert = 8 + 7 - 6 = 9$；
   - $\text{Dice} = \frac{2 \times 6}{8 + 7} = \frac{12}{15} = \mathbf{0.800}$；$\text{Jaccard} = \frac{6}{9} = \frac{2}{3} \approx \mathbf{0.667}$。

**易错提醒**：数完 Bigram 元素个数先用“无重复对时元素数 = 字符串长度 $- 1$”（$9-1=8,\ 8-1=7$）快速核验是否有漏切。

</details>

**综合自测 3（AMIE 规则挖掘 + PCA 置信度真题级手算）**：设有局部企业控制知识图谱包含以下全部已知三元组：

- 控股与子公司边：`owns(G1, C1)`, `subsidiaryOf(C1, G1)`；`owns(G2, C2)`, `subsidiaryOf(C2, G2)`；`subsidiaryOf(C3, G3)`（**图谱中没有任何关于 `G3` 的 `owns(G3, ?)` 记录**）；`owns(G4, C99)`，`subsidiaryOf(C4, G4)`（`G4` 控股的是 `C99`，未写控股 `C4`）。

1. 请写出一条以 `owns(A, B)` 为规则头、利用 `subsidiaryOf` 构成的**闭式霍恩规则** $R$。
2. 请在该图谱上精确手算出规则 $R$ 的**支持度 $\text{supp}(R)$**、**规则头覆盖度 $\text{hc}(R)$**、**标准置信度 $\text{conf}_{\text{std}}(R)$** 与 **PCA 置信度 $\text{conf}_{\text{pca}}(R)$**。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先写出互逆闭式规则 $\text{owns}(A, B) \leftarrow \text{subsidiaryOf}(B, A)$，列出满足体部的 4 对绑定 $(G_1, C_1), (G_2, C_2), (G_3, C_3), (G_4, C_4)$，留心 $G_3$ 无任何 `owns` 边（PCA 剔除）而 $G_4$ 有 `owns(G4, C99)`（PCA 保留在分母中）。

**完整解答**：

1. **闭式霍恩规则**：

   $$
   R:\quad \text{owns}(A, B) \leftarrow \text{subsidiaryOf}(B, A)
   $$

   变量 $A, B$ 均出现 2 次，连通且闭式。
2. **四大评估指标手算**：
   - 满足体部 `subsidiaryOf(B, A)` 的 $(A, B)$ 实例对共有 **4 对**：$(G_1, C_1), (G_2, C_2), (G_3, C_3), (G_4, C_4)$，故 $\#(\text{body}) = 4$；
   - 同时满足规则头 `owns(A, B)` 的有 $(G_1, C_1)$ 和 $(G_2, C_2)$ 共 **2 对**，故**支持度** $\text{supp}(R) = \mathbf{2}$；
   - 全图中 `owns` 关系总共有 3 条事实（`G1→C1, G2→C2, G4→C99`），故**头覆盖度** $\text{hc}(R) = \frac{2}{3} \approx \mathbf{0.667}$；
   - **标准置信度**：$\text{conf}_{\text{std}}(R) = \frac{2}{4} = \mathbf{0.500}$；
   - **PCA 置信度**：检查 4 个主语谁存在至少一条 `owns(A, B')` 记录——$G_1, G_2$ 存在（正例），$G_4$ 存在 `owns(G4, C99)`（计入 PCA 分母作反例），**$G_3$ 无任何 `owns` 记录（未知缺失，从 PCA 分母剔除）**，故 PCA 分母为 $3$：

     $$
     \text{conf}_{\text{pca}}(R) = \frac{2}{3} \approx \mathbf{0.667}
     $$

**易错提醒**：将 $G_3$（完全未知 $\to$ PCA 不算反例）和 $G_4$（已有其他 `owns` 记录 $\to$ 局部完备假设生效，计入反例）对照理解，就能彻底掌握 PCA 置信度。

</details>

**综合自测 4（KGE 证明 + 链接预测 + 下游 KBQA 压轴串联）**：

1. 请用代数方程简明证明：**为什么标准 TransE 无法建模非平凡对称关系（如 `朋友`），而 RotatE 可以？**
2. 若在医疗图谱上除了三元组外，还拥有“药品层级分类树”和“药品说明书长文本”，应分别引入哪两类知识表示增强思路提升长尾新药预测效果？在构建医院问诊系统回答 *“2025 年以来本院不良反应通报次数最少的降压药是哪一款？”* 时，为什么不能只用纯深度学习嵌入问答模型？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第一问写两行联立方程推 $\mathbf{r}=\mathbf{0}$ vs 复旋转 $r_k = e^{\mathrm{i}\pi} = -1$；第二问对应 TKRL（层次类型）+ DKRL（文本描述），并指出深度学习 KBQA 缺乏显式集合聚合计数与时序比较操作。

**完整解答**：

1. **对称关系代数证明对比**：
   - 在 **TransE** 中，若对称关系 $(h, r, t)$ 与 $(t, r, h)$（$h \neq t$）同时精确成立，则 $\mathbf{h} + \mathbf{r} = \mathbf{t}$ 且 $\mathbf{t} + \mathbf{r} = \mathbf{h}$，两式相加得 $2\mathbf{r} = \mathbf{0} \implies \mathbf{r} = \mathbf{0}$，进而迫使不同实体坍缩为同一点 $\mathbf{h} = \mathbf{t}$，产生矛盾；
   - 在 **RotatE** 中，$\mathbf{t} = \mathbf{h} \circ \mathbf{r}$ 且 $\mathbf{h} = \mathbf{t} \circ \mathbf{r} \implies \mathbf{r}^2 = \mathbf{1}$，只需令各维旋转相位角取 **$\theta_{r, k} = \pi$**（即 $r_k = e^{\mathrm{i}\pi} = -1$），此时 $\mathbf{t} = -\mathbf{h} \neq \mathbf{h}$，两次半周旋转回到自身且两个实体向量保持中心对称不重合。
2. **多源增强与医疗 KBQA 选型**：
   - 引入**层次类型增强（如 TKRL）**编码药品分类树投影约束，引入**文本描述增强（如 DKRL）**编码说明书文本使零样本新药直接获得语义嵌入；
   - 该问诊问题同时包含**时间区间过滤（`>= 2025`）**、**分组计数（`COUNT`）**与**最小值排序（`ORDER BY ASC LIMIT 1`）**，纯深度学习向量匹配方法不包含显式集合聚类/聚合与比较操作，无法可靠回答此类时序统计问题，应采用**语义解析（Semantic Parsing / Text-to-Cypher）**或模板方法转化为精确图数据库查询执行。

**易错提醒**：遇到“为什么某模型受限、换谁能解”的问法，先写出两行代数方程推导，再总结几何直觉，逻辑链最扎实。

</details>
