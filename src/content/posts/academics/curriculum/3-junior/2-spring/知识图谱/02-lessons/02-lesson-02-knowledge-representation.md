---
title: "第二讲 · 知识表示：从符号、本体到语义网"
description: "从经典符号表示法的瓶颈推演描述逻辑 ALC、本体五元组、RDF/RDFS/OWL 语义网技术栈与工业界属性图模型，拆解两套图模型的底层取舍"
date: 2026-06-25
updated: 2026-12-03
tags: ["AI"]
---

第一讲我们确立了目标：要把世界万物和规律装进机器，支撑多跳关联检索与自动推理。但计算机底层只认识二进制比特和内存结构，它既听不懂人类的散文，也不会自己领悟词语背后的潜台词。**知识表示（Knowledge Representation, KR）**要干的活，就是设计一套**符号化（Symbolization）与形式化（Formalization）**的编码规则，把人类知识翻译成机器既能无歧义存储、又能按确定算法推导新结论的数据结构。

这一讲概念密度极大——从一阶谓词逻辑、语义网络、产生式、框架，一路讲到描述逻辑、本体、RDF/RDFS/OWL 和属性图。如果把它们当成十几个孤立名词硬背，不出三天就会混成一团浆糊。最省力的读法是盯住一条贯穿始终的核心矛盾：**表达能力（能写出多复杂的知识）与计算可判定性/工程效率（机器能不能在有限时间内推出来）之间的拉锯战**。每一代新表示法的诞生，都是为了修补上一代方法踩中的大坑。

---

## 一、早期四大符号表示流派：每一次演进都在补什么坑

### 1.1 一阶谓词逻辑（FOPL）：足够严密，但组织松散且不可判定

1930 年代成熟的一阶谓词逻辑（First-Order Predicate Logic）是数理逻辑的皇冠，由**个体词**（常量如 `姚明`、`上海`，或变量 $x, y$）、**谓词**（一元谓词刻画性质如 $\text{BasketballPlayer}(x)$，多元谓词刻画关系如 $\text{BornIn}(x, y)$）以及**量词与逻辑联结词**（$\forall, \exists, \neg, \land, \lor, \rightarrow$）构成。

比如“所有出生于上海的人都是中国人”，用 FOPL 可以滴水不漏地写成：

$$
\forall x \, \big(\text{Person}(x) \land \text{BornIn}(x, \text{Shanghai}) \rightarrow \text{Chinese}(x)\big)
$$

FOPL 的优势是**形式极其严密、演绎推理绝对保真、表达能力极强**。但一旦拿它去建百万级规模的知识库，三个致命短板立刻显现：

1. **知识组织扁平零散**：所有公式平铺在一个大池子里，关于“姚明”的几十条性质散落在不同谓词公式中，缺乏以对象为中心的聚合结构；
2. **无法原生表达不确定性与默认例外**：逻辑真值非黑即白（True / False），很难直接刻画“85% 概率成立”或“鸟通常会飞，但鸵鸟例外”；
3. **计算复杂度灾难（半可判定性）**：无限制的量词嵌套会导致归结推理陷入组合爆炸，当一个命题不成立时，通用一阶逻辑推理机甚至可能永远停不下来。

### 1.2 语义网络（Semantic Network）：直观好懂，但语义含糊会推错

为了解决 FOPL 组织松散的问题，1966 年心理学家 Quillian 模仿人类联想记忆提出了**语义网络**：直接用有向图里的节点表示概念或对象，用带标签的边（`is-a`、`part-of`、`has`、`can`）把相关知识聚拢在节点周围。

可读性瞬间拉满了，但它紧接着栽在了**缺乏严格形式化语义**上。看一个课堂经典翻车反例：

```text
鸵鸟 ──is-a──> 鸟 ──can──> 飞
姚明 ──is-a──> 鸟类摄影爱好者（假设）
```

在早期的语义网络里，同一条 `is-a` 边有时表示“子类包含”（$\text{Ostrich} \subseteq \text{Bird}$），有时表示“个体属于类”（$x \in C$），而且边没有规定严格的量词约束。如果推理程序粗暴地沿着 `is-a` 传递所有属性，就会从 `鸵鸟 is-a 鸟` 和 `鸟 can 飞` 推出错误的“鸵鸟会飞”；更糟的是，它无法像逻辑公式那样表达“否定（不是）”、“析取（或者）”和“至多有 1 个配偶”这类精确约束。

### 1.3 产生式系统（Production System）：专家系统的引擎与正反向推理

1934 年 Post 提出的产生式规则以 `IF P THEN Q`（前件条件 $\to$ 后件结论/动作）描述因果经验，后来成为 1970 年代医疗专家系统（如 MYCIN）的核心骨架。与 FOPL 相比，产生式天然支持挂载**置信度因子（Certainty Factor）**来处理不确定知识，例如：

```text
事实四元组：(手机A, 特性, 防水, 0.9)
不确定规则：IF (x 导演电影 y) ∧ (x 国籍是 英国) THEN (y 语言是 英语) [置信度 0.8]
```

一个完整的产生式系统由**综合数据库**（存放已知事实和中间推导结果）、**规则库**和**推理机**三大部件组成。推理机在运行时有两种经典搜索方向，期末常考二者的适用场景区分：

- **正向推理（Forward Chaining，数据驱动 / 自底向上）**：从综合数据库里已有的初始事实出发，逐轮扫描规则库，只要某条规则的 `IF` 前件全部被满足就触发（若同时触发多条规则，由推理机按优先级做**冲突消解**），把 `THEN` 后件作为新事实写回综合数据库，直到推出目标或不再产生新事实。适合**已知一批观测症状，求所有可能结论**的场景。
- **反向推理（Backward Chaining，目标驱动 / 自顶向下）**：先立一个待验证的假设目标（如“动物 A 是猎豹吗？”），去规则库里找后件为“猎豹”的规则，将其前件拆解为子目标（“是哺乳动物吗？是食肉动物吗？有暗斑点吗？”），递归回溯直到所有子目标都在初始事实库里得到核实。适合**目标明确、初始无关事实极多**的验证场景。

产生式模块化好、可解释性强，但它依然不擅长表达概念之间的层级继承骨架，而且当规则库膨胀到上万条时，每轮模式匹配与冲突消解的效率会急剧下降。

### 1.4 框架表示法（Frame）：给知识装上“面向对象模板”与默认改写

1975 年图灵奖得主 Minsky 提出了**框架（Frame）**——如果用程序员熟悉的语言类比，框架几乎就是面向对象编程里 `Class` 与 `Object` 的鼻祖。一个框架由**框架名**、若干**槽（Slot，对应属性名）**以及每个槽下的**侧面（Facet，规定值类型、默认值、取值范围或计算过程）**组成：

```text
框架名：鸟类
  上位框架 (AKO): 动物
  槽 1：翅膀  ── [值: 2只 | 继承规则: 严格继承]
  槽 2：飞行能力 ── [默认值: 能飞 | 值类型: 布尔]

子框架名：鸵鸟
  上位框架 (AKO): 鸟类
  槽 2：飞行能力 ── [值: 不能飞 (覆盖父框架默认值!)]
```

看到了吗？框架用**默认继承 + 子类局部重写（Override）**优雅地修补了刚才语义网络里“鸵鸟会飞”的漏洞！不过框架自己仍然只是一套启发式数据结构，缺少像数理逻辑那样公认的模型论语义，不同系统对多重继承冲突的解释各行其是。

---

## 二、描述逻辑 $\mathcal{ALC}$ 与本体：在表达力与可判定性之间走钢丝

### 2.1 为什么要引入描述逻辑（Description Logic, DL）

走到 1980 年代，研究者终于看清了破局方向：一阶谓词逻辑太自由导致不可判定，语义网络和框架有结构却没严格逻辑语义；那我们能不能**把语义网络/框架的层级结构拿过来，赋予它严格的一阶逻辑模型论语义，同时故意砍掉自由函数符号和任意元数谓词，只保留一元谓词（概念）和二元谓词（角色），裁出一个保证在有限步内停机可判定的逻辑子集**？

这就是**描述逻辑（DL）**——现代 Web 本体语言 OWL 的直接数学底座。

### 2.2 最基础的完备描述逻辑 $\mathcal{ALC}$：语法与集合论几何含义

在描述逻辑家族中，$\mathcal{ALC}$（*Attributive Language with Complements*）是最核心的基准语言。理解它的窍门是：**永远在脑海里画韦恩图（集合论解释 $\mathcal{I} = (\Delta^{\mathcal{I}}, \cdot^{\mathcal{I}})$）**，其中 $\Delta^{\mathcal{I}}$ 是论域中所有个体的全集：

- **原子概念（Atomic Concept）** $A$：解释为论域的一个子集 $A^{\mathcal{I}} \subseteq \Delta^{\mathcal{I}}$，比如 $\text{Person}$、$\text{Course}$（对应一阶逻辑的一元谓词 $A(x)$）；
- **原子角色（Atomic Role）** $R$：解释为个体对的二元关系子集 $R^{\mathcal{I}} \subseteq \Delta^{\mathcal{I}} \times \Delta^{\mathcal{I}}$，比如 $\text{hasChild}$、$\text{teaches}$（对应二元谓词 $R(x, y)$）；
- **个体名（Individual）** $a, b$：解释为论域中的具体元素 $a^{\mathcal{I}}, b^{\mathcal{I}} \in \Delta^{\mathcal{I}}$。

$\mathcal{ALC}$ 允许用 5 个**构造算子**像拼乐高一样把简单概念拼成复杂概念。我们把每个算子的符号、集合论语义和自然语言例子摆在同一张表里拆穿它：

| 构造名称 | $\mathcal{ALC}$ 记号 | 模型论集合解释 $(\cdot)^{\mathcal{I}}$ | 对应一阶逻辑公式 | 直观例子与极易踩坑点 |
| --- | --- | --- | --- | --- |
| **顶概念 / 底概念** | $\top \ / \ \bot$ | 全集 $\Delta^{\mathcal{I}} \ / \ \varnothing$ | $\text{True} \ / \ \text{False}$ | $\top$ 代表万物（OWL 中的 `owl:Thing`），$\bot$ 代表空集 |
| **概念否定** | $\neg C$ | $\Delta^{\mathcal{I}} \setminus C^{\mathcal{I}}$ | $\neg C(x)$ | $\neg \text{Male}$（非男性个体集合） |
| **概念合取（交）** | $C \sqcap D$ | $C^{\mathcal{I}} \cap D^{\mathcal{I}}$ | $C(x) \land D(x)$ | $\text{Woman} \sqcap \text{Professor}$（既是女性又是教授的人） |
| **概念析取（并）** | $C \sqcup D$ | $C^{\mathcal{I}} \cup D^{\mathcal{I}}$ | $C(x) \lor D(x)$ | $\text{Father} \sqcup \text{Mother}$（父亲或母亲） |
| **存在量词限制** | $\exists R.C$ | $\{x \in \Delta^{\mathcal{I}} \mid \exists y.\, (x, y) \in R^{\mathcal{I}} \land y \in C^{\mathcal{I}}\}$ | $\exists y \,(R(x, y) \land C(y))$ | $\exists \text{hasChild}.\text{Doctor}$：**至少有一个孩子，且那个孩子是医生**的人 |
| **全称量词限制** | $\forall R.C$ | $\{x \in \Delta^{\mathcal{I}} \mid \forall y.\, (x, y) \in R^{\mathcal{I}} \rightarrow y \in C^{\mathcal{I}}\}$ | $\forall y \,(R(x, y) \rightarrow C(y))$ | $\forall \text{hasChild}.\text{Doctor}$：**只要有孩子，所有孩子都是医生**的人（注意：**压根没有孩子的人也满足该式**，因为蕴含前件为假时整式恒真！） |

如果在 $\mathcal{ALC}$ 之上继续加装角色传递性（$\mathcal{S}$）、角色层级（$\mathcal{H}$）、枚举标称（$\mathcal{O}$）、逆角色（$\mathcal{I}$）和合格数量限制如 $\ge 2\,\text{hasChild}.\text{Person}$（$\mathcal{Q}$），就得到了支撑现代 OWL 2 标准的高阶描述逻辑 $\mathcal{SROIQ}(\mathbf{D})$。

### 2.3 TBox 与 ABox 知识库及四大标准推理任务

一个完整的描述逻辑知识库 $\mathcal{K} = (\mathcal{T}, \mathcal{A})$ 严格切分为两个盒子，恰好与第一讲的知识图谱双层结构一一对应：

1. **TBox（Terminological Box，术语公理集 $\leftrightarrow$ 概念层/模式层）**：规定概念与角色之间的包含（$C \sqsubseteq D$，读作 $C$ 是 $D$ 的子概念，语义为 $C^{\mathcal{I}} \subseteq D^{\mathcal{I}}$）与等价（$C \equiv D$，即 $C \sqsubseteq D$ 且 $D \sqsubseteq C$）。
2. **ABox（Assertional Box，断言公理集 $\leftrightarrow$ 实例层/数据层）**：记录具体个体的概念归属断言 $C(a)$（个体 $a$ 属于类 $C$）和角色关系断言 $R(a, b)$（个体 $a$ 与 $b$ 具有关系 $R$）。

让我们亲手推演一个微型描述逻辑知识库：

$$
\begin{aligned}
\mathcal{T} &= \{ \text{Mother} \equiv \text{Woman} \sqcap \exists \text{hasChild}.\text{Person},\quad \text{Woman} \sqsubseteq \text{Person},\quad \text{Man} \sqsubseteq \neg \text{Woman} \} \\
\mathcal{A} &= \{ \text{Woman}(\text{Alice}),\quad \text{hasChild}(\text{Alice}, \text{Bob}),\quad \text{Woman}(\text{Bob}),\quad \text{Man}(\text{Charlie}) \}
\end{aligned}
$$

描述逻辑推理机（通常基于 Tableau 表运算算法）在 $\mathcal{K}$ 上自动执行四项核心推理任务：

1. **概念可满足性检测（Satisfiability）**：判断概念 $C$ 在 $\mathcal{T}$ 下能否拥有至少一个实例（即是否存在模型使 $C^{\mathcal{I}} \neq \varnothing$）。例如检测 $C = \text{Man} \sqcap \text{Mother}$，展开定义得 $\text{Man} \sqcap \text{Woman} \sqcap \exists \text{hasChild}.\text{Person}$，结合 $\text{Man} \sqsubseteq \neg \text{Woman}$ 推出 $C^{\mathcal{I}} \subseteq \neg \text{Woman}^{\mathcal{I}} \cap \text{Woman}^{\mathcal{I}} = \varnothing$，故不可满足。
2. **概念包含检测（Subsumption）**：判断 $C \sqsubseteq D$ 是否恒成立。例如由 $\text{Mother}$ 定义与 $\text{Woman} \sqsubseteq \text{Person}$，自动推出 $\text{Mother} \sqsubseteq \text{Person}$（自动构建分类树）。
3. **实例检测（Instance Checking）**：判断个体 $a$ 是否属于概念 $C$（即 $\mathcal{K} \models C(a)$）。在上面的 $\mathcal{A}$ 中：由 $\text{Woman}(\text{Bob})$ 和 $\text{Woman} \sqsubseteq \text{Person}$ 先推出 $\text{Person}(\text{Bob})$；再结合 $\text{hasChild}(\text{Alice}, \text{Bob})$ 得到 $(\exists \text{hasChild}.\text{Person})(\text{Alice})$；最后与 $\text{Woman}(\text{Alice})$ 合取，自动推导出原本未显式写入的结论 $\text{Mother}(\text{Alice})$！
4. **一致性检测（Consistency）**：判断整个 $\mathcal{K} = (\mathcal{T}, \mathcal{A})$ 是否自相矛盾。如果有人误往 $\mathcal{A}$ 里再插入一条 $\text{Man}(\text{Alice})$，就会触发 $\text{Woman}(\text{Alice})$ 与 $\neg \text{Woman}(\text{Alice})$ 冲突，推理机报错拦截。

### 2.4 本体（Ontology）的定义与五元组

有了描述逻辑打底，**本体**在计算机科学里的经典定义（Studer, 1998）就非常好懂了：**本体是共享概念模型的明确的形式化规范说明**（四要素缺一不可：**共享**代表领域共识、**概念化**代表抽象建模、**明确**代表术语约束无二义、**形式化**代表机器可读可推理）。

在课程标准记号中，一个领域本体写成**五元组**（部分教材记作 $(C, R, F, A, I)$ 或 $(C, R, I, A, X)$，答卷时写清每个字母含义即可满分）：

$$
\mathcal{O} = \langle C,\ R,\ F(\text{或 } A_{\text{attr}}),\ A_{\text{axiom}},\ I \rangle
$$

其中 $C$ 为概念（类）集，$R$ 为二元或多元关系集，$F$（或属性集 $A_{\text{attr}}$）为特殊映射函数/属性集，$A_{\text{axiom}}$ 为永真公理约束集，$I$ 为具体实例集。常见关系除了刚才见过的 `subClassOf`（`kind-of`）和 `instance-of`，还有刻画整体与部件的 `part-of`（如 `发动机 part-of 汽车`）以及刻画特征归属的 `attribute-of`。

**思考与小练 1**：在描述逻辑 $\mathcal{ALC}$ 中，设原子概念 $\text{Professor}$（教授）、$\text{Course}$（课程）、$\text{GradCourse}$（研究生课），原子角色 $\text{teaches}$（讲授）。请分别用 $\mathcal{ALC}$ 公式写出：（1）“至少讲授一门研究生课的教授”；（2）“所讲授的全部课程都是研究生课（且至少讲授一门课）的教授”。如果把第（2）问括号里的条件漏掉，只写成 $\text{Professor} \sqcap \forall \text{teaches}.\text{GradCourse}$，会把哪类不该算进来的人误判进去？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：存在量词 $\exists R.C$ 保证“真有一条边连过去”，全称量词 $\forall R.C$ 只约束“一旦有边连过去，终点必须在 $C$ 里”，不保证边的存在性。

**完整解答**：

1. “至少讲授一门研究生课的教授”：

   $
   \text{Professor} \sqcap \exists \text{teaches}.\text{GradCourse}
   $

2. “所讲授的全部课程都是研究生课，且至少讲授一门课的教授”：

   $
   \text{Professor} \sqcap \forall \text{teaches}.\text{GradCourse} \sqcap \exists \text{teaches}.\top
   $

   其中 $\exists \text{teaches}.\top$ 也可写作 $\exists \text{teaches}.\text{Course}$，只要角色值域限定在课程即可。

3. **漏掉存在限制的后果**：如果只写 $\text{Professor} \sqcap \forall \text{teaches}.\text{GradCourse}$，那么**本学期纯做科研、一门课都没教的教授**也会满足这个公式！因为对不教任何课的个体 $x$，不存在任何 $y$ 使得 $(x, y) \in \text{teaches}^{\mathcal{I}}$，一阶逻辑蕴含式 $\forall y\,(\text{teaches}(x, y) \rightarrow \text{GradCourse}(y))$ 的前件恒假，整条蕴含式发生**空真（Vacuous Truth）**。

**易错提醒**：$\forall R.C$ 的“空真陷阱”是描述逻辑与 OWL 本体建模最经典的坑，要求“既有连接、又全部属于某类”时，必须把 $\exists R.\top$ 与 $\forall R.C$ 合取起来用。

</details>

---

## 三、W3C 语义网技术栈：RDF、RDFS 与 OWL 怎么层层咬合

理论上的描述逻辑和本体怎么放到真实的互联网上交换存储？Tim Berners-Lee 领导 W3C 设计了著名的**语义网技术栈（Semantic Web Cake）**。2026 春期末简答题第三大题第 1 小问直接要求分别阐述这几层的功能：

![语义网技术栈](/images/knowledge-graph/semantic-web-stack.png)

我们自底向上把每一层到底干什么剥清楚：

1. **标识与字符层（URI / IRI + Unicode）**：解决“重名怎么办”。用全局唯一的统一资源标识符（URI，支持中文等国际化字符时称 IRI）给每个实体、概念和关系发一张全球身份证。比如苹果公司是 `http://example.org/entity/Apple_Inc`，水果苹果是 `http://example.org/entity/Apple_Fruit`，名字再像也不会撞车。
2. **语法序列化层（XML / Turtle / N-Triples / JSON-LD）**：规定三元组落成文本文件时怎么打括号、怎么写前缀缩写。
3. **事实数据模型层（RDF）**：用主—谓—宾三元组把事实连成有向图。
4. **轻量模式层（RDFS）**：在 RDF 上定义类、子类、子属性以及属性的定义域和值域。
5. **强本体逻辑层（OWL）**：把描述逻辑公理搬上语义网，表达不相交、对称、传递、函数性与基数限制，支撑严格自动推理。
6. **图查询层（SPARQL）**：语义网上的“SQL”，用带变量的三元组子图模式去匹配查询 RDF 图（第八讲详细展开）。

### 3.1 RDF 数据模型、序列化格式与多元关系“中间节点”拆解

**RDF（Resource Description Framework，资源描述框架）**由三要素构成：**资源（Resource，用 IRI 标识）**、**属性/谓词（Property，只能是 IRI）**和**陈述（Statement，即一条 `(Subject, Predicate, Object)` 三元组）**。注意一个严格语法边界：

- **主语（Subject）**：可以是 IRI 资源或**空白节点（Blank Node，记作 `_:b1`，代表存在某个未命名的匿名资源）**，**绝不能是字面量**；
- **谓词（Predicate）**：**只能是 IRI 资源**；
- **宾语（Object）**：可以是 IRI 资源、空白节点，也可以是**字面量（Literal，如带语言标签的 `"北京航空航天大学"@zh` 或带数据类型的 `"2.26"^^xsd:decimal`）**。

同一组事实，在工程中最常用 **Turtle（简洁易读）** 格式书写。看下面这段完整的 RDF + RDFS 例子：

```turtle
@prefix ex:   <http://example.org/buaa#> .
@prefix rdf:  <http://www.w3.org/1999/02/22-rdf-syntax-ns#> .
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
@prefix xsd:  <http://www.w3.org/2001/XMLSchema#> .

# 1. RDFS 模式层定义（概念与属性约束）
ex:Faculty       rdfs:subClassOf   ex:Person .
ex:AdvisorOf     rdfs:subPropertyOf ex:ColleagueOrMentorOf .
ex:teaches       rdfs:domain       ex:Faculty ;
                 rdfs:range        ex:Course .

# 2. RDF 实例层事实（注意分号 ; 表示共用主语，句号 . 结束陈述）
ex:ProfNiu       ex:teaches        ex:KG2026 ;
                 ex:AdvisorOf      ex:StudentLi ;
                 rdfs:label        "牛老师"@zh .
```

顺着上面这段 Turtle 代码，我们直接把 **RDFS 五大核心推理原语**怎么干活算一遍：

- 因为 `ex:teaches rdfs:domain ex:Faculty`（定义域约束：凡是能发出 `teaches` 边的主语必属 `Faculty` 类）且 `ex:ProfNiu ex:teaches ex:KG2026`，RDFS 推理机立刻推出：`ex:ProfNiu rdf:type ex:Faculty`；
- 同理，由 `rdfs:range ex:Course`（值域约束：凡是被 `teaches` 指向的宾语必属 `Course` 类），自动推出：`ex:KG2026 rdf:type ex:Course`；
- 再结合 `ex:Faculty rdfs:subClassOf ex:Person`（子类传递），继续推出：`ex:ProfNiu rdf:type ex:Person`；
- 由 `ex:AdvisorOf rdfs:subPropertyOf ex:ColleagueOrMentorOf`（子属性继承），从 `ex:ProfNiu ex:AdvisorOf ex:StudentLi` 自动推出：`ex:ProfNiu ex:ColleagueOrMentorOf ex:StudentLi`。

![RDF 电商商品表示与推理示例](/images/knowledge-graph/rdf-ecommerce-example.png)

到这里你会遇到一个非常扎心的问题：**RDF 边本身是光秃秃的一个谓词 IRI，不能直接往边上挂键值对属性**！如果我想表达“姚明在 **2002 年至 2011 年期间** 效力于休斯顿火箭队”，或者“姚明的身高数值是 `2.26`、单位是 `米`”，二元三元组怎么装得下三元、四元信息？

RDF 的标准解法是引入**空白节点（Blank Node）或事件/度量中间节点（N-ary Relation / Reification）**，把一条带修饰的边拆成一簇二元边：

```turtle
# 用空白节点 _:career1 把“效力时间段”挂在中间事件节点上
ex:YaoMing   ex:hasCareer    _:career1 .
_:career1    ex:team         ex:HoustonRockets ;
             ex:startYear    "2002"^^xsd:gYear ;
             ex:endYear      "2011"^^xsd:gYear .
```

记住这个拆法——期末对比 RDF 和属性图时，“**RDF 节点和边不能直接挂键值对属性，附加修饰信息必须新增中间节点拆分**”是头号采分点。

### 3.2 OWL 本体语言：补齐 RDFS 写不出来的逻辑约束

光有 RDFS 的 `subClassOf` 和 `domain/range` 还远远不够。比如你想规定“男性和女性两个类不能有交集”、“配偶关系是对称的”、“每个人至多有一个亲生母亲”，RDFS 完全无能为力。为此 W3C 推出了基于描述逻辑的 **OWL（Web Ontology Language）**。

早期 OWL 1 按表达力与可判定性的权衡划分为三个递进子语言（$\text{OWL Lite} \subset \text{OWL DL} \subset \text{OWL Full}$），加上现行标准 OWL 2，构成了期末必背的四档体系：

| 子语言层级 | 底层描述逻辑 | 表达能力 | 计算可判定性 | 工程定位与边界 |
| --- | --- | --- | --- | --- |
| **OWL Lite** | $\mathcal{SHIF}(\mathbf{D})$ | 最弱 | 可判定（复杂度最低） | 仅支持简单分类层级与 $0/1$ 基数约束 |
| **OWL DL** | $\mathcal{SHOIN}(\mathbf{D})$ | 强 | **完全可判定** | 保留完整描述逻辑推理保证（要求类、个体、属性严格分家） |
| **OWL Full** | 无限制 RDF 超集 | 最强 | **不可判定** | 允许把一个类同时当个体用（元建模），牺牲推理停机保证换极致自由 |
| **OWL 2 DL** | $\mathcal{SROIQ}(\mathbf{D})$ | 很强 | **完全可判定** | 现行工业与学术主流标准，支持属性链复合公理等特性 |

OWL 最常考的四组核心构造公理及推理效果如下（配 **HermiT**、**Pellet**、**FaCT++** 等推理机执行）：

1. **类的等价与不相交**：`owl:equivalentClass`（两类外延相等）、`owl:disjointWith`（如 `ex:Male owl:disjointWith ex:Female`，一旦某实例同时归入两类立即判不一致）。
2. **属性代数特征**：
   - `owl:SymmetricProperty`（对称性）：若 $(x, r, y)$ 则自动推出 $(y, r, x)$，如 `配偶`、`同学`；
   - `owl:TransitiveProperty`（传递性）：若 $(x, r, y)$ 且 $(y, r, z)$ 则推出 $(x, r, z)$，如 `位于区域`、`祖先`；
   - `owl:FunctionalProperty`（函数性/唯一值）：对同一个主语 $x$，若 $(x, r, y_1)$ 且 $(x, r, y_2)$，则推出 $y_1 = y_2$（如 `亲生母亲`、`身份证号`）；反之 `owl:InverseFunctionalProperty` 由宾语唯一决定主语；
   - `owl:inverseOf`（互逆关系）：若 $r_1$ 与 $r_2$ 互逆，由 `(牛老师, 讲授, 知识图谱)` 直接推出 `(知识图谱, 被讲授于, 牛老师)`。
3. **基数约束（Cardinality）**：`owl:minCardinality`、`owl:maxCardinality`、`owl:cardinality`，精确限制某属性连接对象的最少/最多数量。
4. **个体等价与不等价及枚举类**：`owl:sameAs`（跨图谱实体对齐的核心词汇，声明两个不同 URI 指向同一现实实体）、`owl:differentFrom`、`owl:oneOf`（通过穷举成员定义封闭类，如大洲集合）。

---

## 四、工业界的主力数据模型：属性图（Property Graph）与大一统对比

### 4.1 为什么图数据库偏爱属性图

当互联网大厂用图谱做金融反欺诈或社交推荐时，每条转账边上都带着“转账金额、交易时间戳、终端 IP、手续费”七八个属性。如果硬按 RDF 的规矩把每一笔转账都拆成五六个空白节点和边，整张图的边数会瞬间暴涨五倍，遍历跳数也翻倍。

因此，以 **Neo4j**、JanusGraph、NebulaGraph 为代表的工业界图数据库普遍采用**属性图（Property Graph）**模型。在课程第八讲与期末串讲中，属性图的严格构成被归纳为**“节点 4 条性质 + 边 5 条性质”**：

- **节点（Node）的 4 个特征**：① 拥有全局唯一标识符 ID；② 拥有一组出边；③ 拥有一组入边；④ 拥有一组**键值对属性集合（Key-Value Properties）**，且可打上一个或多个类型标签（Label，如 `:Person:Teacher`）。
- **边（Relationship）的 5 个特征**：① 拥有全局唯一标识符 ID；② 有明确的**起始节点（头节点）**；③ 有明确的**结束节点（尾节点）**；④ 有明确的**关系类型标签（Type）**与方向；⑤ 边本身也可以直接挂载一组**键值对属性集合**。

刚才在 RDF 里要绕空白节点才能写出来的“姚明 2002–2011 效力火箭队”，在属性图的 Cypher 语法里一行就直白落地：

```cypher
(yao:Player {name: "姚明", height: 2.26})-[:PLAYED_FOR {startYear: 2002, endYear: 2011}]->(rockets:Team {name: "休斯顿火箭"})
```

### 4.2 属性图 vs RDF 图（期末必考核心对比）

| 对比维度 | RDF 图（语义网路线） | 属性图（图数据库路线） |
| --- | --- | --- |
| **节点与边能否直接挂属性** | **不能**。边只是谓词 IRI；给边加属性必须引入空白节点/重化节点拆分 | **原生支持**。节点和边内部都直接携带任意键值对属性字典 |
| **全局标识与跨库融合** | 采用全球唯一 URI/IRI，跨组织发布与多源知识库合并极其自然 | 内部整数 ID 仅在单库有效，更聚焦企业内部循环业务系统 |
| **标准化程度** | W3C 国际统一标准（RDF / RDFS / OWL / SPARQL 全套规范） | 长期由厂商事实主导（Neo4j Cypher / Gremlin，近年才推出 ISO GQL 标准） |
| **内置语义推理能力** | **强**，原生衔接 RDFS 与 OWL 描述逻辑推理机 | **弱**，引擎专注高效图遍历与模式匹配，逻辑规则需上层业务或插件实现 |
| **标准查询语言** | **SPARQL** | **Cypher**（及 Gremlin / GQL） |
| **典型存储系统与场景** | Apache Jena、RDF4J、Virtuoso、AllegroGraph；多用于开放百科、政府出版、医药本体 | Neo4j、JanusGraph、OrientDB；多用于金融风控、社交网络、企业级推荐与业务检索 |

### 4.3 全章知识表示方法全景速查与表示学习伏笔

走到这里，符号主义的知识表示工具箱已经全部亮出来了。但无论是 RDF 还是属性图，只要停留在离散符号层面，每个实体本质上还是一个孤立的 one-hot 编号：机器单看编号无法算出“北京”和“上海”在语义上有多相近，也没法把离散三元组直接可微地塞进深度神经网络。

于是 2013 年 **TransE** 横空出世，开启了**知识表示学习（KRL / KGE）**：把实体和关系映射到低维连续向量空间 $\mathbb{R}^d$，让成立的三元组满足向量平移 $\mathbf{h} + \mathbf{r} \approx \mathbf{t}$（我们将在第 10、11 讲彻底推透这一大族模型）。最后用一张全景对比表收拢本讲全部表示流派：

| 表示方法 | 核心结构形式 | 突出优势 | 关键局限 | 典型适用场景 |
| --- | --- | --- | --- | --- |
| **一阶谓词逻辑** | 谓词公式 + 量词 | 语义绝对严密、通用演绎保真 | 组织松散、无不确定性、高阶推理不可判定 | 数学定理证明、小规模严格验证 |
| **语义网络** | 概念节点 + 语义边 | 直观易懂、符合人类联想记忆 | 缺乏形式化公理语义，易产生错误继承 | 早期自然语言理解与教学示意 |
| **产生式系统** | `IF P THEN Q` 规则 + 置信度 | 模块化易增删、支持不确定性与正反向推理 | 规则库大时匹配冲突消解慢、难表层次骨架 | 医疗诊断与工业故障排查专家系统 |
| **框架（Frame）** | 槽（Slot）+ 侧面（Facet） | 对象聚合度高、支持默认继承与例外覆盖 | 缺乏严格的数理逻辑语义标准 | 对话槽位填充、结构化对象模板 |
| **描述逻辑（DL）** | 概念/角色构造算子 + TBox/ABox | 一阶逻辑的可判定子集，形式化语义严密 | 表达力受二元角色限制，难表连续概率 | OWL 本体自动分类与一致性校验 |
| **RDF / RDFS** | `(S, P, O)` 有向图 + 轻量模式 | W3C 全球统一标准，跨源开放互联极佳 | 边无内部属性（多元关系需加中间节点）、约束弱 | 开放链接数据交换、百科图谱发布 |
| **OWL** | RDF 底座 + 描述逻辑公理 | 支持对称、传递、不相交、基数等强语义推理 | 大规模实例下完整 DL 推理计算开销极高 | 生物医学（SNOMED CT）等严谨领域本体 |
| **属性图** | 带标签属性节点 + 带属性有向边 | 建模紧凑自然，工业界多跳图遍历极快 | 缺少内置本体逻辑推理机，跨库全局对齐弱 | 企业级图数据库（Neo4j）、金融风控 |
| **分布式表示（KGE）** | 低维稠密实数/复数向量 | 消除符号稀疏鸿沟，矩阵运算极快且无缝融 DL | 向量维度缺乏符号级确定性可解释性 | 大规模链接预测、知识增强推荐与问答 |

**思考与小练 2**：设一个 RDFS + OWL 小型知识库包含以下 4 条模式公理与 2 条实例事实：

- 公理 1：`ex:marries rdf:type owl:SymmetricProperty`
- 公理 2：`ex:ancestorOf rdf:type owl:TransitiveProperty`
- 公理 3：`ex:teaches rdfs:domain ex:Teacher`
- 公理 4：`ex:Teacher rdfs:subClassOf ex:Staff`
- 事实 A：`ex:Alice ex:marries ex:Bob`
- 事实 B：`ex:Bob ex:teaches ex:Math101`

请一步步写出推理机能够从中自动推导出的全部新增实例级结论，并注明每一步用到了哪条公理。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：逐条核对实例事实触发了哪些属性特征公理（对称/传递）或 RDFS 定义域、子类传递规则。

**完整解答**：

1. 由**事实 A** `ex:Alice ex:marries ex:Bob` 与**公理 1**（`owl:SymmetricProperty` 对称属性）：
   自动推出新关系三元组：`ex:Bob ex:marries ex:Alice`。
2. 由**事实 B** `ex:Bob ex:teaches ex:Math101` 与**公理 3**（`rdfs:domain` 定义域约束，凡发出 `ex:teaches` 边的主语必属于 `ex:Teacher`）：
   自动推出新类型断言：`ex:Bob rdf:type ex:Teacher`。
3. 由上一步推出的 `ex:Bob rdf:type ex:Teacher` 与**公理 4**（`rdfs:subClassOf` 子类包含）：
   自动推出上位类型断言：`ex:Bob rdf:type ex:Staff`。
4. 注意**公理 2**（`ex:ancestorOf` 传递性）由于当前 ABox 中没有任何 `ex:ancestorOf` 事实输入，不会凭空触发新实例结论。

**易错提醒**：很多初学者看到 `ex:Alice ex:marries ex:Bob` 和 `ex:Bob rdf:type ex:Teacher`，会凭生活直觉乱推 `ex:Alice` 也是老师，或者误把 `domain` 当成校验报错器。记住在 OWA + RDFS 下，`rdfs:domain` **是正向类型推导规则而非类型检查报错**——哪怕此前没声明 Bob 是老师，只要他教了课，系统就自动给他推上 `ex:Teacher` 标签！

</details>

**思考与小练 3**：我们要把一条电商业务事实——“用户 `U101` 在 `2026-05-20` 以 `299` 元的价格购买了商品 `Item88`，并给出了 `5` 星评价”——分别存入 **Neo4j 属性图**与标准 **RDF 三元组库**。请分别写出对应的 Cypher 表示和 Turtle（RDF）表示，并解释为什么在频繁按交易时间与评分过滤查询时属性图更占便宜。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：属性图直接把时间、价格、评分塞进 `BOUGHT` 边的属性字典；RDF 不能给边挂属性，必须把“这一次购买行为”抽成一个独立的中间节点（或空白节点）。

**完整解答**：

1. **属性图（Cypher）表示**（仅需 2 个实体节点、1 条带属性的有向边）：

   ```cypher
   (u:User {id: "U101"})-[:BOUGHT {date: "2026-05-20", price: 299, rating: 5}]->(i:Item {id: "Item88"})
   ```

2. **RDF 图（Turtle）表示**（必须引入购买事件中间节点 `_:order1` 或 `ex:Order_001`，拆成 5 条三元组）：

   ```turtle
   ex:U101    ex:placedOrder  _:order1 .
   _:order1   ex:boughtItem   ex:Item88 ;
              ex:orderDate    "2026-05-20"^^xsd:date ;
              ex:price        299 ;
              ex:rating       5 .
   ```

3. **工程性能差异原因**：在属性图中，`U101` 到 `Item88` 只有 1 跳边，交易时间与评分紧挨在边的属性槽里顺序读取即可过滤；而在 RDF 图中，原本的 1 跳关系被迫膨胀成 2 跳路径加 3 条字面量分支边，查询时需要做多次三元组自连接（Join）把同一个 `_:order1` 的 5 条属性重新拼回来，内存占用与连接开销都显著增加。

**易错提醒**：在 RDF 里千万不要写成 `ex:U101 ex:bought ex:Item88` 然后另起一行 `ex:bought ex:price 299`！后者是在给**整个 `ex:bought` 谓词本身**赋值（变成全网所有购买行为都是 299 元），而不是给 U101 买 Item88 这一次具体购买赋值。

</details>

**思考与小练 4（2026 春期末真题变式）**：为什么说“OWL Full 表达能力最强，但在工程推理中反而往往优先选用 OWL DL（或 OWL 2 DL）”？如果一个动物识别专家系统已经收集到“某待测动物有毛发、吃肉、毛色黄褐、身上有黑色条纹”，请问推理机采用正向推理还是反向推理更自然？若改问“能否确认这只待测动物是猎豹”，又该选哪种推理方向？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第一问紧扣“表达力 vs 算法可判定性（能否保证有限步终止）”；第二问紧扣“初始事实找未知结论（数据驱动）”与“固定目标验条件（目标驱动）”。

**完整解答**：

1. **OWL DL 优先于 OWL Full 的原因**：OWL Full 取消了对类、属性、个体界限的限制，虽然自由度最高，但导致底层逻辑丧失了**计算可判定性（Undecidable）**，任何通用推理机都无法保证对任意输入在有限时间内停机并给出完备正确的推理结果；而 OWL DL（及 OWL 2 DL）严格对应可判定描述逻辑（$\mathcal{SHOIN}(\mathbf{D})$ / $\mathcal{SROIQ}(\mathbf{D})$），在提供丰富本体公理（不相交、传递、基数限制等）的同时，数学上保证了 HermiT、Pellet 等推理机一定能在有限步内算出确定答案。
2. **产生式推理方向选择**：
   - 已知一批观测特征（有毛发、吃肉、黄褐、黑条纹）去推导它到底是什么动物（未知最终目标，可能是老虎），适合采用**正向推理（数据驱动，自底向上）**：由已知特征依次触发 `有毛发 -> 哺乳动物`、`吃肉 -> 食肉动物`，最终命中 `哺乳动物 ∧ 食肉动物 ∧ 黄褐 ∧ 黑条纹 -> 老虎`。
   - 若预先锁定了待核实假设“确认它是不是猎豹”，适合采用**反向推理（目标驱动，自顶向下）**：从目标 `猎豹` 反向查规则前件，拆解出子目标 `暗斑点` 等逐一去事实库核验，一旦发现事实库里是“黑条纹”而非“暗斑点”，立刻剪枝返回否定结论，避免触发大量无关动物（如鸟类、鱼类）的冗余规则。

**易错提醒**：正向推理与反向推理没有绝对优劣之分，答题时一定要把“数据驱动/自底向上”和“目标驱动/自顶向下”两组标准对应词写全。

</details>
