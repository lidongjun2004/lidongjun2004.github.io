---
title: "第三讲 · 知识抽取总论：从数据到三元组"
description: "梳理三类数据源、NER/RE/EE 三大核心任务与 MUC/ACE/KBP 评测演进，亲手演算关系数据库到 RDF 的 Direct Mapping、R2RML 与 OBDA 虚拟图谱机制"
date: 2026-06-25
updated: 2026-12-03
tags: ["AI"]
---

第二讲我们定好了知识在图谱里的“标准长相”——不管是语义网的 RDF 三元组，还是图数据库的属性图。紧接着摆在工程面前的第二个真问题是：**百亿条三元组从哪来？总不能靠几个研究生坐在电脑前一条条手敲吧？**

现实世界里的原始数据像未经提炼的矿石一样散落在各处：企业内部躺着几百张 MySQL 业务表，维基百科和电商网站挂着几千万个 HTML 详情页，新闻客户端和学术期刊每天还在涌出数不清的纯文本报道。**知识抽取（Knowledge Extraction，源于自然语言处理中的信息抽取 Information Extraction, IE）**扮演的就是“自动化采矿冶炼厂”的角色——从不同来源、不同结构化程度的数据中，自动提炼出实体、概念、属性与语义关系，浇铸成标准化的知识图谱事实。

这一讲作为整个抽取模块（第 3～6 讲）的总纲，前半部分帮大家搭起“**三类数据源 × 三大核心子任务 × 三代权威评测**”的全局坐标系，后半部分直接解决难度最低、工业投产最快的第一类矿石：**怎么把现成的结构化关系数据库（RDB）无损映射成 RDF 知识图谱（D2R 与 OBDA）**。

---

## 一、三类数据源与三大抽取子任务

### 1.1 按结构化程度切分的三类原始数据源

不同数据源的规整程度天差地别，决定了我们后续三讲必须分别采用完全不同的抽取武器：

| 数据源类型 | 结构特征 | 典型代表 | 抽取难度 | 核心技术路线（对应讲次） |
| --- | --- | --- | --- | --- |
| **结构化数据** | 拥有预定义的严格表结构（Schema），字段类型与主外键约束明确 | 关系型数据库（MySQL / Oracle）、已有链接数据 | 低 | **D2R 映射**（Direct Mapping / R2RML / OBDA，本讲第 3 节） |
| **半结构化数据** | 无全局刚性表结构，但自带标签树或局部视觉排版规律（自描述，结构与内容混杂） | 百科 Infobox、HTML 网页列表、Web Table、JSON / XML | 中 | **包装器（Wrapper）**、DOM 树归纳、网络表阐释（第 4 讲） |
| **非结构化数据** | 完全自由的自然语言流或多媒体信号，无预定义字段边界 | 新闻正文、病历记录、论文 PDF、音视频文本 | 高 | **序列标注与深度 NLP / LLM**：NER、RE、EE（第 5–6 讲） |

### 1.2 知识抽取的三大核心子任务（必考概念链）

面对一段自然语言文本，比如这句新闻：**“王思聪是万达集团董事长王健林的独子；昨日万达集团在北京发布了新一代商业管理平台。”** 机器是怎么一步步把它拆成结构化知识的？按信息颗粒度由小到大，标准流水线包含三个子任务：

1. **命名实体识别（Named Entity Recognition, NER）**：最底层的“找名词积木”任务。从原始文本序列中定位出具有特定意义的实体提及边界，并归入预定义类别（人物、组织机构、地点、时间、金额等）。
   - 对上面那句话，NER 先框出：`王思聪 [人物]`、`万达集团 [组织]`、`王健林 [人物]`、`昨日 [时间]`、`北京 [地点]`。
2. **关系抽取（Relation Extraction, RE）**：在识别出实体的基础上，判断**实体对 $(e_1, e_2)$ 之间是否存在某种预定义语义关系**，连接成二元事实三元组。工程实现既可以拆成两步走（先二分类判断“有无关系”，再对有关系的实体对做多分类判别具体关系名），也可以一步到位（把 `NA / No_Relation` 当作一个特殊类别直接做多分类）。
   - 对上面识别出的实体对，RE 抽取出：`(王思聪, 父子关系, 王健林)`、`(王健林, 就职董事长, 万达集团)`。
3. **事件抽取（Event Extraction, EE）**：很多现实动态行为（如企业并购、恐怖袭击、产品发布、地震灾害）同时牵扯时间、地点、施事者、受事者好几个要素，单靠二元关系很难一次说清，这就需要上升到多元结构的**事件抽取**。

期末试卷和复习提问表非常喜欢考**事件抽取的四个核心术语辨析**，我们直接拿后半句“昨日万达集团在北京发布了新一代商业管理平台”对号入座：

| 标准术语 | 英文对照 | 精确定义 | 句中对应实例 |
| --- | --- | --- | --- |
| **事件描述** | Event Mention | 完整叙述该事件发生的词组或句子片段 | “昨日万达集团在北京发布了新一代商业管理平台” |
| **事件触发词** | Event Trigger | 最能明确标志该类事件发生的**核心谓词（多为动词或动名词）** | `发布`（触发“产品发布”类事件） |
| **事件论元 / 元素** | Event Argument | 参与该事件的具体实体、时间或数值对象 | `万达集团`、`昨日`、`北京`、`新一代商业管理平台` |
| **论元语义角色** | Argument Role | 每个事件元素在该事件框架中所扮演的具体槽位职责 | 发布方=`万达集团`，时间=`昨日`，地点=`北京`，发布产品=`新一代商业管理平台` |

**特别留心一个高频概念陷阱**：**触发词（Trigger）不等于实体（Entity）**！触发词通常是动词或名词化的动作（如“收购”、“地震”、“夺冠”、“发布”），负责回答“发生了什么类型的事”；而事件元素（Argument）才是具体的人、机构、地点或时间，负责填满这件事的各个角色槽位。

---

## 二、三大国际权威评测与网页数据采集前置

### 2.1 MUC $\to$ ACE $\to$ TAC-KBP：评测怎么推着技术往前走

信息抽取领域的任务定义和 F1 评价指标并不是某篇论文拍脑袋定的，而是由美国国防高级研究计划局（DARPA）与国家标准与技术研究院（NIST）连续三十多年组织的三大国际评测一步步定型的。选择题看到英文缩写要能立刻对上时代与贡献：

| 评测名称 | 举办年代 | 历史定位与核心考核任务 | 一句话记忆锚点 |
| --- | --- | --- | --- |
| **MUC**（Message Understanding Conference） | 1987–1998 | 信息抽取的开山鼻祖。首次正式定义了 **Named Entity（命名实体）**与共指消解任务，确立了 Precision / Recall / F1 评测体系（当时受限领域 NER 的 F1 已逼近 90%） | **MUC 起家**：定下 NER 与 F1 标准 |
| **ACE**（Automatic Content Extraction） | 1999–2008 | 将抽取体系系统化扩展为三大支柱：① **实体检测与跟踪**（人/组织/设施/地缘政治实体 GPE/位置 5 大类）；② **关系检测与表征**（5 大类 24 子类）；③ **事件检测与表征**（交互/移动/转移/创建/销毁 5 大类） | **ACE 拓展**：成型“实体—关系—事件”三件套 |
| **KBP**（TAC Knowledge Base Population） | 2009 至今 | 从“单篇文档抽完就扔”升级为**把抽取结果真正塞进大规模知识库**！核心考三大任务：① **实体发现与链接（Entity Linking）**；② **槽填充（Slot Filling，补全实体的缺失属性）**；③ **跨文档事件跟踪** | **KBP 填库**：打通单篇文本到知识图谱的最后一公里 |

### 2.2 网页数据采集基础（Web 爬虫四步流水线）

在抽半结构化百科或网页新闻之前，得先把网页抓到本地。课程简要梳理了标准爬虫的四步流程：

1. **获取目标种子 URL**：确定待采集站点的入口链接队列并遵守 `robots.txt` 协议；
2. **发起 HTTP 请求**：常用 `GET`（请求读取页面资源，参数拼在 URL 查询串）或 `POST`（向服务端提交表单或 JSON 请求体），在请求头（Headers）中携带 `User-Agent`、`Host`、`Cookie` 等上下文；
3. **接收并解析 HTTP 响应**：先看状态码（`200` 成功、`301` 永久重定向、`404` 资源不存在、`502` 网关错误），再从响应体 HTML 源码中提取目标节点。常用三类解析工具对比：
   - **XPath（如 `lxml`）**：底层 C 语言实现，**解析速度最快**，支持按路径层级、属性甚至文本内容精准定位（如 `//div[@class="infobox"]//tr`），但语法稍显繁琐；
   - **BeautifulSoup（BS4）**：纯 Python 封装，API 极其友好易上手，适合快速原型开发，但大批量解析时性能偏弱；
   - **PyQuery**：复刻前端 jQuery 的 CSS Selector 语法，适合熟悉前端 DOM 选择器的开发者。
4. **持久化存储**：将提取结果按需存入 CSV/JSON 文件、MySQL/PostgreSQL 关系表或对象存储。

---

## 三、面向结构化数据的知识抽取（D2R）：从关系表到 RDF 图

现在我们进入本讲真正的硬核重头戏：企业手里现成有一套关系型数据库（RDB），怎么把它变成 RDF 知识图谱？这项技术统称为 **D2R（Database to RDF，或 RDB2RDF）**。

### 3.1 五个基础映射对应关系（必背抓手）

把一张二维关系表翻译成一张有向图，本质上是在两套概念体系之间建立一一映射。这**五个对应关系**是所有 D2R 工具的共同起点：

| 关系型数据库（RDB）元素 | 映射到的 RDF / OWL 本体元素 | 直观解释 |
| --- | --- | --- |
| **数据库表（Table）** | **RDF / OWL 类（Class）** | 一张 `EMP`（雇员表）对应本体里的 `雇员` 概念类 |
| **表的列 / 字段（Column）** | **RDF 属性 / 谓词（Property）** | 表头 `ENAME`、`JOB` 对应实体发出的属性边名称 |
| **表的每一行记录（Row）** | **具体资源 / 实例（Resource / Instance）** | 表里的每一行代表一个独立的雇员实体节点（分配唯一 IRI） |
| **普通单元格值（Cell Value）** | **属性字面量值（Literal Property Value）** | 单元格里的 `"SMITH"`、`"CLERK"` 成为属性边指向的字面量宾语 |
| **外键约束（Foreign Key）** | **资源间对象关系引用（ObjectProperty Reference）** | 指向另一张表主键的外键，直接变成连接两个实例节点的有向边！ |

2012 年，W3C RDB2RDF 工作组正式发布了两项互补的国际标准：**Direct Mapping（DM，直接映射）**与 **R2RML（RDB to RDF Mapping Language，自定义映射语言）**。光背“DM 自动死板、R2RML 灵活可定制”太抽象，我们直接拿牛广林老师课件里的经典双表实例，从头到尾手算一遍它们各自生成的每一条三元组！

### 3.2 Direct Mapping（直接映射）：零配置自动转换与手算规则

假设公司数据库（基础命名空间前缀设为 `http://example.com/db/`）里有两张关联表——部门表 `DEPT` 和雇员表 `EMP`（注意我特意在雇员表第二行放了一个 `NULL` 值来演示边界规则）：

**表 1：部门表 `DEPT`（主键 `DEPTNO`）**

| `DEPTNO` (PK) | `DNAME` | `LOC` |
| --- | --- | --- |
| 10 | APPSERVER | NEW YORK |

**表 2：雇员表 `EMP`（主键 `EMPNO`，外键 `DEPTNO` 引用 `DEPT(DEPTNO)`）**

| `EMPNO` (PK) | `ENAME` | `JOB` | `DEPTNO` (FK $\to$ `DEPT.DEPTNO`) |
| --- | --- | --- | --- |
| 7369 | SMITH | CLERK | 10 |
| 7499 | ALLEN | `NULL` | 10 |

**Direct Mapping（DM）**不需要人工写任何配置文件，它直接读取数据库的表名、列名、主外键元数据，按以下**四条死规则**拼接 IRI 并吐出 RDF 三元组：

1. **行主语 IRI 规则**：$\text{BasePrefix} + \text{表名} + \text{"/"} + \text{主键列名} + \text{"="} + \text{主键值}$（部分课件简写为斜杠分隔 `<.../EMP/EMPNO/7369>` 或 W3C 规范记法 `<.../EMP/EMPNO=7369>`，原理完全一致：由**前缀 + 表名 + 主键名 + 主键值**四部分唯一锁定这一行）；若某张表没有主键，DM 会为每一行自动生成一个**空白节点 `_:b`** 作为主语。
2. **普通列谓词 IRI 规则**：$\text{BasePrefix} + \text{表名} + \text{"\#"} + \text{列名}$，例如 `<http://example.com/db/EMP#ENAME>`。
3. **外键列谓词与宾语规则**：外键谓词记为 $\text{BasePrefix} + \text{表名} + \text{"\#ref-"} + \text{外键列名}$，**它的宾语不再是数字字面量 `10`，而是被引用行的主语 IRI `<http://example.com/db/DEPT/DEPTNO=10>`**！这样就把两张孤立的表真正连成了一张跨实体有向图（注：同时也会保留外键列本身的字面量三元组）。
4. **`NULL` 空值铁律（必考细节）**：**Direct Mapping 绝不为值为 `NULL` 的单元格生成任何三元组**！这与开放世界假设高度一致——数据库里的 `NULL` 代表未知或缺失，直接在图里省略这条边即可，绝不能生成宾语为字符串 `"NULL"` 的脏三元组。

按上述规则，上面两张表经 Direct Mapping 自动生成的完整 Turtle 结果如下：

```turtle
@base <http://example.com/db/> .
@prefix rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#> .

# 部门表第 1 行生成的三元组
<DEPT/DEPTNO=10> rdf:type     <DEPT> ;
                 <DEPT#DEPTNO> 10 ;
                 <DEPT#DNAME>  "APPSERVER" ;
                 <DEPT#LOC>    "NEW YORK" .

# 雇员表第 1 行 (7369 SMITH) 生成的三元组（注意外键直接指向部门资源 IRI！）
<EMP/EMPNO=7369> rdf:type          <EMP> ;
                 <EMP#EMPNO>       7369 ;
                 <EMP#ENAME>       "SMITH" ;
                 <EMP#JOB>         "CLERK" ;
                 <EMP#DEPTNO>      10 ;
                 <EMP#ref-DEPTNO>  <DEPT/DEPTNO=10> .

# 雇员表第 2 行 (7499 ALLEN)：JOB 为 NULL，直接跳过不生成 <EMP#JOB> 三元组！
<EMP/EMPNO=7499> rdf:type          <EMP> ;
                 <EMP#EMPNO>       7499 ;
                 <EMP#ENAME>       "ALLEN" ;
                 <EMP#DEPTNO>      10 ;
                 <EMP#ref-DEPTNO>  <DEPT/DEPTNO=10> .
```

### 3.3 R2RML 自定义映射语言：把遗留表名洗成标准领域本体

看完上面 DM 的输出，它的优缺点一目了然：优点是**全自动、零人工干预**；缺点是**生成的类名和属性名完全被数据库历史遗留的缩写绑架了**！如果老数据库里的表名叫 `T_HR_01`、列名叫 `F_NM`，DM 吐出来的全都是没人看得懂的 `<T_HR_01#F_NM>`，根本没法跟行业标准本体（比如 `foaf:Person`、`foaf:name`）对接，也没法先做 SQL 多表连接或字段清洗再转图谱。

为此 W3C 制定了 **R2RML**——让工程师用一份也是 RDF Turtle 格式的映射配置文件，自己拍板“哪张表（或哪条 SQL 查询结果）怎么变成什么样格式的三元组”。

![R2RML 从关系表到 RDF 的映射结构](/images/knowledge-graph/r2rml-mapping-example.png)

R2RML 的核心骨架由两大组件拼成：

1. **逻辑表（Logical Table）**：数据源输入，既可以直接指定一张物理基表（`rr:tableName "EMP"`），也可以直接写一条任意复杂的 **SQL 视图查询（`rr:sqlQuery`）**（做过滤、计算拼接列都不在话下）。
2. **三元组映射（Triples Map）**：规定怎么把逻辑表的每一行变成一组三元组，内部包含：
   - **1 个主语映射（`rr:subjectMap`）**：用字符串模板（如 `http://data.example.com/employee/{EMPNO}`）构造干净的主语 IRI，并用 `rr:class` 绑定到目标领域本体的标准类（如 `ex:Employee`）；
   - **若干个谓语—宾语映射（`rr:predicateObjectMap`）**：把自定义的本体属性（如 `ex:name`、`ex:department`）映射到具体数据列 `rr:column`，或者通过 `rr:joinCondition`（声明父子表的连接键 `DEPTNO`）关联到另一个 Triples Map 的主语节点。

看一段精简可核对的 R2RML 映射片段，对比刚才死板的 DM，立刻就能体会什么叫“可定制”：

```turtle
@prefix rr: <http://www.w3.org/ns/r2rml#> .
@prefix ex: <http://example.com/ontology#> .

<#EmpTriplesMap>
    rr:logicalTable [ rr:tableName "EMP" ] ;
    rr:subjectMap [
        rr:template "http://example.com/resource/employee/{EMPNO}" ;
        rr:class ex:Employee
    ] ;
    rr:predicateObjectMap [
        rr:predicate ex:fullName ;
        rr:objectMap [ rr:column "ENAME" ]
    ] ;
    rr:predicateObjectMap [
        rr:predicate ex:worksIn ;
        rr:objectMap [
            rr:parentTriplesMap <#DeptTriplesMap> ;
            rr:joinCondition [ rr:child "DEPTNO" ; rr:parent "DEPTNO" ]
        ]
    ] .
```

经这段 R2RML 转换后，7369 号员工就变成了语义清晰的行业标准三元组：`<.../employee/7369> rdf:type ex:Employee ; ex:fullName "SMITH" ; ex:worksIn <.../department/10> .`

---

## 四、OBDA 虚拟知识图谱与四大主流 D2R 工具对比

### 4.1 如果库里有 100 TB 实时交易数据，每次都导出成 RDF 文件吗

设想一家银行的 Oracle 核心库有 100 TB 存量数据，而且每秒钟还有上万笔新交易写入。如果我们走离线批处理（ETL）把整库导出成一份静态的 RDF 三元组文件再灌进图数据库，存储空间直接翻倍，导完那一刻数据就已经过期了。

为了解决“既想要知识图谱的本体语义推理和 SPARQL 统一查询，又不想搬迁复制底层关系数据库”的痛点，学术界与工业界提出了 **OBDA（Ontology-Based Data Access，基于本体的数据访问，近年也称 Virtual Knowledge Graph 虚拟知识图谱）**范式。

OBDA 的底层运转机制像一个实时查询编译器，分四步原地执行：

```text
用户发出 SPARQL 图查询 (面向高层本体概念，如查“所有教研人员的所属机构”)
  ↓ [第 1 步：结合 OWL/RDFS 本体公理做查询扩展，如把“教研人员”展开为“教授 ∪ 研究员”]
展开后的 SPARQL 子查询族
  ↓ [第 2 步：读取 R2RML 映射规则，将三元组图模式实时重写 (Query Rewriting) 为等价 SQL 语句]
优化后的标准 SQL 查询 (SELECT ... FROM EMP JOIN DEPT ON ...)
  ↓ [第 3 步：下推到底层 MySQL / Oracle / PostgreSQL 关系引擎原生执行]
关系表结果行集
  ↓ [第 4 步：按 R2RML 模板即时包装成 RDF 绑定结果返回给上层客户端]
```

全程**零数据搬迁、零冗余副本、查询永远读到关系库最新鲜的实时事务状态**。

### 4.2 四大 D2R / OBDA 代表工具横向对比（期末选择题常客）

牛广林老师课件专门列了一张对比表考察 **D2RQ、Mastro、Ultrawrap、Ontop** 四个系统的差异，尤其要注意谁支持本体推理、谁开源、谁只构建虚拟图谱而不导出物理 RDF：

| 工具系统 | 能否物理导出全量 RDF | 是否内置本体推理 | 开源与商业属性 | 核心架构亮点与记忆抓手 |
| --- | --- | --- | --- | --- |
| **D2RQ** | 能（支持 `dump-rdf`） | **否（不支持推理）** | **开源**（DERI 与惠普维护） | 最老牌轻量级工具，自带 D2R Server 把 SPARQL 重写为 SQL，部分兼容 R2RML |
| **Mastro** | 能 | **是**（内置 DL 推理机） | 商业闭源 | 经典 OBDA 系统，核心带推理机完成本体分类、一致性检查与查询重写 |
| **Ultrawrap** | 能 | **是** | 商业闭源 | 拆分为编译器与服务器，利用关系库物化视图优化使 **SPARQL 查询速度逼近原生 SQL** |
| **Ontop** | **否（纯虚拟 RDF 图）** | **是**（支持 OWL 2 QL） | **GitHub 开源主流** | 当前最活跃的开源 OBDA 标杆（输入层/核心翻译优化层/API 层/应用层四层架构），**动态翻译 SPARQL $\to$ SQL** |

---

**思考与小练 1**：阅读下面这句科技财经新闻：“2026 年 3 月，字节跳动在深圳以 15 亿元收购了某芯片初创公司。”请分别写出从这句话中做 **NER（命名实体识别）**、**RE（关系抽取）**和 **EE（事件抽取：指出触发词、事件类型及各论元角色）**各自应当提取出的结构化结果。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：NER 只管切出带类别的实体词块；RE 提取成对实体之间的静态/结果二元关系；EE 先抓核心动作动词作触发词，再把谁、何时、何地、花多少钱买了谁填进角色槽。

**完整解答**：

1. **命名实体识别（NER）**：
   - `2026 年 3 月`（时间 DATE）
   - `字节跳动`（组织机构 ORG）
   - `深圳`（地点 LOC / GPE）
   - `15 亿元`（金额 MONEY）
   - `某芯片初创公司`（组织机构提及）
2. **关系抽取（RE）**：
   - `(字节跳动, 收购/母公司, 某芯片初创公司)`
3. **事件抽取（EE）**：
   - **事件触发词（Trigger）**：`收购`（动词，注意它不是命名实体！）
   - **事件类型（Event Type）**：商业并购 / 所有权转移（ACE 中的 `Transfer-Ownership`）
   - **事件元素与语义角色（Arguments & Roles）**：
     - 收购方（Buyer / Agent）：`字节跳动`
     - 被收购标的（Artifact / Target）：`某芯片初创公司`
     - 时间（Time）：`2026 年 3 月`
     - 地点（Place）：`深圳`
     - 交易金额（Price / Money）：`15 亿元`

**易错提醒**：对比 RE 和 EE 的输出就能直观看出为什么有了二元关系抽取还需要事件抽取——单独一条二元边 `(字节跳动, 收购, 某芯片公司)` 挂不上“15 亿元”、“深圳”、“2026 年 3 月”这些同属这一次并购事件的上下文要素，只有事件框架能把多元论元完整聚拢在一起。

</details>

**思考与小练 2（Direct Mapping 手算必练）**：设有如下两张课程管理关系表（基础前缀 `http://buaa.edu.cn/db/`）：

- 表 `TEACHER`（主键 `TID`）：有一行 `(TID=101, TNAME="牛广林", OFFICE=NULL)`
- 表 `COURSE`（主键 `CID`，外键 `TID` 引用 `TEACHER(TID)`）：有一行 `(CID="CS302", CNAME="知识图谱", TID=101)`

请严格按照 W3C Direct Mapping（DM）规则，手写出 `TEACHER` 表这一行生成的全部三元组（包括 `rdf:type`），以及 `COURSE` 表这一行因外键生成的跨表引用三元组。请问两行一共生成了多少条三元组？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先拼主语 IRI（表名+主键名+主键值），再逐列拼谓词 IRI；遇到 `OFFICE=NULL` 严格跳过；遇到外键 `TID` 既保留原列字面量三元组，又额外生成一条 `#ref-TID` 指向 `TEACHER` 行主语 IRI 的对象关系三元组。

**完整解答**：

设 `@base <http://buaa.edu.cn/db/> .`：

1. **`TEACHER` 表第 1 行生成的三元组**（共 **3 条**，因为 `OFFICE` 为 `NULL` 不生成三元组）：

   ```turtle
   <TEACHER/TID=101> rdf:type        <TEACHER> ;
                     <TEACHER#TID>   101 ;
                     <TEACHER#TNAME> "牛广林" .
   ```

2. **`COURSE` 表第 1 行生成的全部三元组**（共 **5 条**，含 1 条 `rdf:type`、3 条列字面量与 **1 条外键引用三元组**）：

   ```turtle
   <COURSE/CID=CS302> rdf:type          <COURSE> ;
                      <COURSE#CID>      "CS302" ;
                      <COURSE#CNAME>    "知识图谱" ;
                      <COURSE#TID>      101 ;
                      <COURSE#ref-TID>  <TEACHER/TID=101> .
   ```

   其中专门因外键生成的跨表对象引用三元组为：
   `<http://buaa.edu.cn/db/COURSE/CID=CS302> <http://buaa.edu.cn/db/COURSE#ref-TID> <http://buaa.edu.cn/db/TEACHER/TID=101> .`

3. **总条数核验**：$3 + 5 = 8$ 条（若按简化课件不计外键原值字面量则为 $3 + 4 = 7$ 条，考试作答时把每条明列出来并注明“`OFFICE` 值为 `NULL` 故不生成对应三元组”即可稳拿满分）。

**易错提醒**：最常丢分的两个细节：① 把 `OFFICE=NULL` 写成了 `<TEACHER#OFFICE> "NULL"`；② 把外键三元组的宾语写成了数字 `101`，忘了外键的使命是连接被引用表的那一行资源 IRI `<TEACHER/TID=101>`。

</details>

**思考与小练 3**：某政务大数据局管理着十几个委办局实时更新的 PostgreSQL 人口与企业法人数据库（数据严禁导出脱敏域外），同时又希望能基于统一的政务本体用 SPARQL 做跨部门关联查询与子类推理。在 D2RQ、Mastro、Ultrawrap、Ontop 四个工具中，如果你要求采用**免费开源方案且同时满足“不导出物理 RDF、支持本体推理”**，唯一合适的选型是哪一个？请简述它处理一条 SPARQL 查询时的核心工作流。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：对照四大工具特性矩阵逐一筛除：D2RQ 不支持推理；Mastro 与 Ultrawrap 是商业闭源软件；Ontop 开源、支持推理且专为虚拟 RDF 图（OBDA）设计。

**完整解答**：

1. **唯一符合要求的工具选型**：**Ontop**（D2RQ 无内置本体推理能力；Mastro 和 Ultrawrap 虽支持推理但属于商业闭源软件）。
2. **Ontop（OBDA 范式）处理 SPARQL 查询的核心工作流**：
   - Ontop 不把底层 PostgreSQL 数据物理导出为静态三元组，而是通过 **R2RML 映射文件 + 政务 OWL 本体**在逻辑上暴露一张**虚拟 RDF 图（Virtual RDF Graph）**；
   - 当上层业务发起 SPARQL 查询时，Ontop 核心层先利用政务本体公理（如子类 `subClassOf`、子属性）对查询条件做语义展开，随后依据 R2RML 映射规则将展开后的 SPARQL 图模式**实时翻译并优化为等价的 SQL 查询语句**；
   - 将 SQL 下推至原政务 PostgreSQL 数据库就地执行，最后把返回的二维结果集动态封装为 SPARQL 变量绑定格式返回给调用方，既满足了数据不落盘出域的合规要求，又实现了实时语义推理查询。

**易错提醒**：区分 D2RQ 和 Ontop 时，尽管 D2R Server 也能即时把 SPARQL 转 SQL，但 **D2RQ 不具备 OWL 本体推理能力**，遇到需要结合本体层级做隐式知识召回的政务/医疗场景必须选支持 OBDA 推理的 Ontop。

</details>
