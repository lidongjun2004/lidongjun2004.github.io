---
title: "第 1 讲 · 集合"
description: "从罗素悖论引出公理集合论直觉，厘清属于与包含的层级边界，掌握幂集、广义并交、容斥原理及库拉托夫斯基有序偶唯一性证明"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

刚接触离散数学时，我们很容易觉得“集合”不过是高中数学里写几个大括号的老熟人。但只要追问两个问题，直觉就会立刻卡壳：第一，任意写出一句带变量的描述，都能合法地圈出一个集合吗？第二，集合明明规定元素“无序且互异”，即 $\{x, y\} = \{y, x\}$，那后面的二元关系、函数坐标和有向图里讲究先后顺序的“有序偶” $\langle x, y \rangle$，怎么只靠大括号无中生有地造出来？

这一讲我们就把这两块地基打牢，同时把期末卷第一道必考题最爱设伏的空集、幂集嵌套计数和集合恒等式证明套路一次理清。

## 罗素悖论与公理集合论的边界

在朴素集合论中，我们习惯用两种方式表示集合：

- **外延法（枚举法）**：直接列出所有元素，例如 $A = \{1, 2, 3\}$。集合中的元素满足**无序性**（$\{1,2\} = \{2,1\}$）和**互异性**（多重写法 $\{1, 1, 2\}$ 与 $\{1, 2\}$ 表示同一个二元集）。
- **内涵法（抽象法）**：给出元素满足的谓词性质 $\psi(x)$，写成 $A = \{x \mid \psi(x)\}$。

朴素集合论曾默认一条“无限制概括原则”（教材定义 5.1 的抽象原则）：只要给定一个明确的谓词性质 $\psi(x)$，就能唯一确定集合 $\{x \mid \psi(x)\}$，使得对任意对象 $x$ 都有 $x \in A \iff \psi(x)$。

1902 年，罗素（Russell）只用了一个极短的性质 $\psi(x) := (x \notin x)$，就把这条看似天经地义的原则击穿了。假设允许无条件定义集合：

$$
B = \{x \mid x \notin x\}
$$

也就是“由所有不属于自身的集合组成的集合”（通俗版就是“只给所有不给自己刮脸的人刮脸的理发师”）。现在我们拿 $B$ 自己去测一下它属不属于 $B$：

1. 若 $B \in B$，按照 $B$ 的入集条件，它必须满足性质 $B \notin B$，矛盾；
2. 若 $B \notin B$，那它恰好符合 $B$ 的入集条件，于是又推出 $B \in B$，同样矛盾。

无论肯定还是否定都会导出 $P \leftrightarrow \neg P$ 的逻辑崩溃。问题出在哪里？出在“什么都往里装、没有任何边界限制的概括”太狂野了。

现代公理化集合论（**ZFC 公理系统**）用两条核心思想堵住了这个漏洞：

- **分离公理模式（Specification）取代无限制概括**：你不能凭空对着整个宇宙喊一句 $\{x \mid \psi(x)\}$，而必须**先给定一个已经合法存在的集合 $U$（论域）**，再从 $U$ 里面筛选满足性质的元素，写成 $A = \{x \in U \mid \psi(x)\}$。此时如果再令 $B = \{x \in U \mid x \notin x\}$，代入 $x = B$ 得到的是 $B \in B \iff (B \in U \land B \notin B)$。只要 $B \notin U$，左右两边同为假，悖论当场消失——它反而严格证明了“包罗万象的绝对全集不存在”，我们在具体问题里说的全集 $U$ 都是针对当前讨论范围划定的相对论域。
- **正则公理（Regularity）**：禁止无穷属于链 $\cdots \in x_2 \in x_1$，直接排除了 $x \in x$ 这种自我吞噬的病态集合。

## 属于与包含的层级拆解及幂集计数

在集合论中，“集合”与“属于（$\in$）”是最底层的原始概念，其余关系都是由 $\in$ 加上一阶逻辑量词导出的：

- **子集（包含）**：$A \subseteq B \iff \forall x (x \in A \to x \in B)$；
- **相等（外延公理）**：$A = B \iff \forall x (x \in A \leftrightarrow x \in B) \iff (A \subseteq B \land B \subseteq A)$；
- **真子集（真包含）**：$A \subset B \iff (A \subseteq B \land A \neq B) \iff \forall x (x \in A \to x \in B) \land \exists y (y \in B \land y \notin A)$。

初学者最容易在嵌套大括号里晕头转向，混淆 $\in$ 和 $\subseteq$。记住一个机械判别动作——**剥壳法**：

1. 判断 $x \in B$：把右边的集合 $B$ **剥掉最外层的一对大括号**，看逗号分隔出来的顶层元素里，有没有和左边的 $x$ 长得一模一样的项。
2. 判断 $A \subseteq B$：把左边的 $A$ **也剥掉最外层的一对大括号**，如果 $A$ 里面空无一物（即 $A = \varnothing$），直接判真；否则把剥出来的每一个元素逐个拿去测它是否 $\in B$。

我们拿**空集 $\varnothing$**（教材与部分真题中也印作 $\Phi$）来做最小测试：

- 空集不含任何元素，即 $\forall x (x \notin \varnothing)$。为什么对任意集合 $A$ 都有 $\varnothing \subseteq A$？按定义展开：$\forall x (x \in \varnothing \to x \in A)$。由于蕴涵式的前件 $x \in \varnothing$ 恒为假，整个蕴涵式恒为真（逻辑上的**前件为假恒真**，后面第 2 讲判空关系性质时还会遇到它），同时这也保证了空集唯一（若 $\varnothing_1, \varnothing_2$ 都是空集，则 $\varnothing_1 \subseteq \varnothing_2$ 且 $\varnothing_2 \subseteq \varnothing_1$，故 $\varnothing_1 = \varnothing_2$）。
- **空集 $\varnothing$ 与单元集 $\{\varnothing\}$ 绝不相等**：$\varnothing$ 是空盒子，元素个数 $|\varnothing| = 0$；$\{\varnothing\}$ 是装着一个空盒子的外盒，剥掉最外层括号能看到唯一元素 $\varnothing$，因此 $|\{\varnothing\}| = 1$，且 $\varnothing \in \{\varnothing\}$、$\varnothing \subseteq \{\varnothing\}$ 同时成立！

把集合 $A$ 的所有子集收集起来，就得到 $A$ 的**幂集**，记作 $\mathcal{P}(A)$（尹宝林教材与马宇晴课件中也常记作 $\rho(A)$，有限集的基数记作 $|A|$ 或 $\#A$）：

$$
\mathcal{P}(A) = \{X \mid X \subseteq A\}, \qquad X \in \mathcal{P}(A) \iff X \subseteq A
$$

如果 $|A| = n$，为什么 $|\mathcal{P}(A)| = 2^n$？给 $A = \{a_1, a_2, \dots, a_n\}$ 的元素排好序，构造一个子集 $X \subseteq A$ 时，每个元素 $a_i$ 都面临“选入 $X$（记为 $1$）”或“不选入 $X$（记为 $0$）”两种独立决策。这相当于把每个子集唯一编码为一个 $n$ 位二进制串：

| 十进制序号 | 二进制编码 $(c, b, a)$ | 对应 $A = \{a, b, c\}$ 的子集 |
| :---: | :---: | :---: |
| 0 | `000` | $\varnothing$ |
| 1 | `001` | $\{a\}$ |
| 2 | `010` | $\{b\}$ |
| 3 | `011` | $\{a, b\}$ |
| 4 | `100` | $\{c\}$ |
| 5 | `101` | $\{a, c\}$ |
| 6 | `110` | $\{b, c\}$ |
| 7 | `111` | $\{a, b, c\}$ |

套入空集的幂集递推，每一层元素个数都在指数级翻倍：

- $|\varnothing| = 0$；
- $|\mathcal{P}(\varnothing)| = |\{\varnothing\}| = 2^0 = 1$；
- $|\mathcal{P}(\mathcal{P}(\varnothing))| = |\{\varnothing, \{\varnothing\}\}| = 2^1 = 2$；
- $|\mathcal{P}(\mathcal{P}(\mathcal{P}(\varnothing)))| = |\{\varnothing, \{\varnothing\}, \{\{\varnothing\}\}, \{\varnothing, \{\varnothing\}\}\}| = 2^2 = 4$。

**思考与小练 1**：判断以下 6 个式子哪些成立（改编自北航 2022 秋期末真题第 1 题，提示：严格执行“剥掉最外层一对大括号比对顶层元素”，切勿隔层认亲）：
(1) $d \in \{a, b, c, \{d\}\}$；(2) $\{\varnothing\} \subseteq \{\varnothing, \{\varnothing\}\}$；(3) $\{\varnothing\} \subseteq \{\{\varnothing, \{\varnothing\}\}\}$；(4) $\{\{\varnothing\}\} \subseteq \{\varnothing, \{\varnothing\}\}$；(5) $\{\{\varnothing\}\} \subseteq \{\varnothing, \{\varnothing, \{\varnothing\}\}\}$；(6) 求集合 $S = \{\varnothing, \{a\}, \{\varnothing\}, \{a, a\}\}$ 的幂集元素个数 $|\mathcal{P}(S)|$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先去重化简集合中的重复项，再对 $\in$ 剥右边一层括号，对 $\subseteq$ 两边各剥一层括号后逐个核对成员关系。

**完整解答**：

1. **(1) 不成立**：右端集合剥掉最外层括号后有 4 个元素：$a, b, c, \{d\}$。$\{d\}$ 在里面，但裸元素 $d$ 不在里面。
2. **(2) 成立**：左端 $\{\varnothing\}$ 剥壳后只有唯一元素 $\varnothing$；右端剥壳后含 $\varnothing$ 和 $\{\varnothing\}$，显然 $\varnothing$ 在右端顶层元素中。
3. **(3) 不成立**：右端是一个**单元集**，剥壳后只有一个元素 $\{\varnothing, \{\varnothing\}\}$，并无顶层元素 $\varnothing$。
4. **(4) 成立**：左端 $\{\{\varnothing\}\}$ 剥壳后唯一元素是 $\{\varnothing\}$；右端剥壳后恰好含有 $\{\varnothing\}$。
5. **(5) 不成立**：右端剥壳后只有两个元素：$\varnothing$ 与 $\{\varnothing, \{\varnothing\}\}$。左端剥出来的 $\{\varnothing\}$ 被锁在右端第二个元素的内部，不在顶层，故不成立。
6. **(6) $|\mathcal{P}(S)| = 8$**：注意互异性陷阱！在 $S$ 中，$\{a, a\} = \{a\}$，所以 4 个写法里 $\{a\}$ 重复了一次，实际互异元素只有 $\varnothing$、$\{a\}$、$\{\varnothing\}$ 共 3 个（注意 $\varnothing \neq \{\varnothing\}$）。因此 $|S| = 3$，$|\mathcal{P}(S)| = 2^3 = 8$。

**易错提醒**：遇到求幂集或子集个数题，第一步永远是**按外延相等消去重复元素**（比如教材习题中 $\{\{1,2\}, \{2,1,1\}\}$ 化简后其实是单元集 $\{\{1,2\}\}$，只有 2 个子集）。

</details>

## 集合运算、恒等式证明套路与广义并交

把命题逻辑联结词套在属于谓词上，就得到了五种基本集合运算（全集记为 $U$，补集记为 $\overline{A}$ 或教材中的 $\sim A$，对称差记为 $A \oplus B$ 或教材中的 $A + B$）：

| 集合运算 | 符号记法 | 命题逻辑定义（对任意 $x \in U$） | 核心代数化简式 |
| :--- | :---: | :--- | :--- |
| 并集 | $A \cup B$ | $(x \in A) \lor (x \in B)$ | 交换、结合、幂等 |
| 交集 | $A \cap B$ | $(x \in A) \land (x \in B)$ | 对 $\cup$ 双向分配 |
| 差集 | $A - B$ | $(x \in A) \land (x \notin B)$ | $A - B = A \cap \overline{B}$（去差化交补！） |
| 补集 | $\overline{A}$（或 $\sim A$） | $\neg(x \in A)$ | 德摩根律：$\overline{A \cup B} = \overline{A} \cap \overline{B}$，$\overline{A \cap B} = \overline{A} \cup \overline{B}$ |
| 对称差 | $A \oplus B$（或 $A + B$） | $(x \in A) \veebar (x \in B)$ | $(A - B) \cup (B - A) = (A \cup B) - (A \cap B)$ |

在考试中做集合证明题，不要拿文氏图（Venn 图）当证明依据——文氏图只能帮你在草稿纸上猜结论或找反例。正规证明有三条固定路线：

1. **代数恒等变形法（最快）**：一旦看到差集 $A - B$，立刻用 **$A - B = A \cap \overline{B}$** 消掉减号，再配合德摩根律、分配律、吸收律（$A \cup (A \cap B) = A$，$A \cap (A \cup B) = A$）和零律/同一律推进。
2. **包含等价转换法（定理 5.11）**：以下四个命题完全等价，做充要条件题时随手互换：
   $$
   A \subseteq B \iff A \cup B = B \iff A \cap B = A \iff A - B = \varnothing
   $$
3. **任取元素逻辑演算法（兜底通法）**：当式子里混有**幂集 $\mathcal{P}(\cdot)$**、**广义并交**或**笛卡尔积**，普通集合吸收律够不着时，老老实实写“任取 $X \in \text{左式}$”，一路用 $\iff$ 或 $\implies$ 翻译到 $X \in \text{右式}$。

特别留意幂集对交、并运算的不对称表现：

- **幂集完美保持交运算**：$\mathcal{P}(A \cap B) = \mathcal{P}(A) \cap \mathcal{P}(B)$。因为 $X \subseteq A \cap B \iff (X \subseteq A \land X \subseteq B)$。
- **幂集对并运算只有单向包含**：$\mathcal{P}(A) \cup \mathcal{P}(B) \subseteq \mathcal{P}(A \cup B)$，反向一般不成立！取最小反例 $A = \{1\}, B = \{2\}$，子集 $X = \{1, 2\} \in \mathcal{P}(A \cup B)$，但 $X$ 既不是 $A$ 的子集也不是 $B$ 的子集，所以不在 $\mathcal{P}(A) \cup \mathcal{P}(B)$ 中。

当我们要把无穷多个或一族集合并起来、交起来时，就需要引入**集合族** $\mathcal{A}$（元素本身也是集合的集合）上的**广义并**与**广义交**：

$$
\bigcup \mathcal{A} = \{x \mid \exists S (S \in \mathcal{A} \land x \in S)\}
$$

$$
\bigcap \mathcal{A} = \{x \mid \forall S (S \in \mathcal{A} \to x \in S)\} \quad (\mathcal{A} \neq \varnothing)
$$

广义并干的活就像**把 $\mathcal{A}$ 里面所有成员集合的大括号全部敲碎，把里面的元素倒进同一个池子里**；广义交则是**只留下在每一个成员集合里都全勤出现的元素**。拿具体集合族 $\mathcal{A} = \{\{1, 2\}, \{2, 3\}, \{2, 4\}\}$ 试算：

- $\bigcup \mathcal{A} = \{1, 2\} \cup \{2, 3\} \cup \{2, 4\} = \{1, 2, 3, 4\}$；
- $\bigcap \mathcal{A} = \{1, 2\} \cap \{2, 3\} \cap \{2, 4\} = \{2\}$。

但要注意两个高频边界：

1. 若集合族中含有空集 $\varnothing$（例如 $\mathcal{B} = \{\{1, 2\}, \varnothing\}$），广义并照常合并得 $\bigcup \mathcal{B} = \{1, 2\}$，而广义交一旦撞上 $\varnothing$ 立刻清零：$\bigcap \mathcal{B} = \varnothing$。
2. 对任意集合 $A$，它的幂集再取广义并恰好还原自身：$\bigcup \mathcal{P}(A) = A$（因为 $A$ 本身就在 $\mathcal{P}(A)$ 里，且其他子集元素都不超出 $A$）；而 $\bigcap \mathcal{P}(A) = \varnothing$（因为 $\varnothing \in \mathcal{P}(A)$）。另外，若 $\mathcal{A} = \varnothing$（空族），$\bigcup \varnothing = \varnothing$，而无全集约束时 $\bigcap \varnothing$ 因全称蕴涵空真会把宇宙万物都收进来，在 ZFC 中无意义，因此定义广义交时总要求 $\mathcal{A} \neq \varnothing$（或限定在固定全集 $U$ 内使 $\bigcap \varnothing = U$）。

**思考与小练 2**：设 $A, B$ 为任意集合（北航 2022 秋期末真题第 2 题 + 教材第 5 章综合）：
(1) 给出 $A - B = B$ 成立的最简充要条件，并严格证明；
(2) 给出 $A - B = B - A$ 成立的最简充要条件，并严格证明；
(3) 令 $A = \{\{\varnothing\}, \{\{\varnothing\}\}\}$，求 $\bigcup \mathcal{P}(A)$ 与 $\bigcup A$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第 (1)(2) 问观察差集自带的“天然不相交性”——$A - B$ 里的元素绝不在 $B$ 里！两个本该不相交的集合居然相等，唯一可能是它们同为空集。第 (3) 问分清剥哪一层壳。

**完整解答**：

**(1)** 充要条件是 **$A = B = \varnothing$**。

- **充分性**：若 $A = B = \varnothing$，则 $A - B = \varnothing - \varnothing = \varnothing = B$，等式成立。
- **必要性**：由差集定义，恒有 $(A - B) \cap B = (A \cap \overline{B}) \cap B = \varnothing$。既然已知 $A - B = B$，将左式的 $A - B$ 换为 $B$，得 $B \cap B = \varnothing$，即 $B = \varnothing$。再代回原式得 $A - \varnothing = \varnothing$，而 $A - \varnothing = A$，故 $A = \varnothing$。综上 $A = B = \varnothing$。

**(2)** 充要条件是 **$A = B$**。

- **充分性**：若 $A = B$，则 $A - B = \varnothing$ 且 $B - A = \varnothing$，故 $A - B = B - A$。
- **必要性**：恒有 $(A - B) \cap (B - A) = (A \cap \overline{B}) \cap (B \cap \overline{A}) = \varnothing$。若 $A - B = B - A$，将该相等集合代入自身交集，得 $(A - B) \cap (A - B) = \varnothing$，故 $A - B = \varnothing$，同理 $B - A = \varnothing$。由定理 5.11，$A - B = \varnothing \implies A \subseteq B$，且 $B - A = \varnothing \implies B \subseteq A$，故 $A = B$。

**(3)** 对 $A = \{\{\varnothing\}, \{\{\varnothing\}\}\}$：

- 求 $\bigcup \mathcal{P}(A)$：直接用性质 $\bigcup \mathcal{P}(A) = A = \{\{\varnothing\}, \{\{\varnothing\}\}\}$；
- 求 $\bigcup A$：把 $A$ 里面的两个成员集合 $\{\varnothing\}$ 与 $\{\{\varnothing\}\}$ 做并集，得 $\{\varnothing\} \cup \{\{\varnothing\}\} = \{\varnothing, \{\varnothing\}\}$。看清两者差了一层大括号！

**易错提醒**：做 $A - B = B$ 时，千万别凭实数减法直觉写成 $A = 2B$ 或只写 $A \subseteq B$，集合差没有“两倍”运算，不相交集合相等必为空集是最犀利的突破口。

</details>

## 容斥原理与极值构造

当两个有限集 $A, B$ 不相交（$A \cap B = \varnothing$）时，$|A \cup B| = |A| + |B|$。一旦它们有重叠，直接相加就会把公共部分 $A \cap B$ 算两次，必须扣掉一次。推广到 $n$ 个有限集 $A_1, A_2, \dots, A_n$，就得到**包含—排斥原理（容斥原理）**：

$$
\left\lvert \bigcup_{i=1}^n A_i \right\rvert = \sum_{i=1}^n |A_i| - \sum_{1 \le i < j \le n} |A_i \cap A_j| + \sum_{1 \le i < j < k \le n} |A_i \cap A_j \cap A_k| - \cdots + (-1)^{n+1} |A_1 \cap A_2 \cap \cdots \cap A_n|
$$

为什么奇加偶减刚好不重不漏？我们可以追踪任意一个元素 $x \in \bigcup_{i=1}^n A_i$ 被算了多少次。假设 $x$ 恰好属于其中 $m$ 个集合（$1 \le m \le n$），那么：

- 在单集合求和 $\sum |A_i|$ 中，$x$ 贡献了 $\binom{m}{1}$ 次；
- 在两两交集求和 $\sum |A_i \cap A_j|$ 中，$x$ 贡献了 $\binom{m}{2}$ 次；
- 依此类推，直到 $m$ 重交集贡献 $\binom{m}{m}$ 次（超过 $m$ 重的交集不含 $x$，贡献为 $0$）。

于是 $x$ 在右端被计入的总次数为：

$$
\binom{m}{1} - \binom{m}{2} + \binom{m}{3} - \cdots + (-1)^{m+1} \binom{m}{m} = 1 - \sum_{r=0}^m (-1)^r \binom{m}{r} = 1 - (1 - 1)^m = 1
$$

每个在并集里的元素都稳稳当当被算了恰好 $1$ 次！在考试中，容斥原理不仅用来代数字算人数，还常结合不等式放缩求“最少需要多少元素”的极值问题。

**思考与小练 3**：（北航 2022 秋期末真题第 3 题）某门课每次期末考试从题库抽取恰好 20 道题，规定每次考试与前 2 年每次考试重复的题目均不超过 6 道（例如 2022 年卷与 2021 年卷至多重复 6 题，与 2020 年卷也至多重复 6 题）。请问该题库**最少**需要有多少道题？提示：不仅要用三集合容斥放缩出下界，还要具体构造出三套题验证下界确实能取到！

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：取连续三年的试卷集合 $A_1, A_2, A_3$，已知 $|A_i| = 20$，且任意两套之间交集 $|A_1 \cap A_2| \le 6$、$|A_2 \cap A_3| \le 6$、$|A_1 \cap A_3| \le 6$。用三集合容斥公式估计 $|A_1 \cup A_2 \cup A_3|$ 的最小值，再检查所有不等号取等条件能否同时实现。

**完整解答**：

设 2020、2021、2022 连续三年的考题集合分别为 $A_1, A_2, A_3$，题库总集为 $U$，则 $A_1 \cup A_2 \cup A_3 \subseteq U$。由题意，$|A_1| = |A_2| = |A_3| = 20$，且对任意 $1 \le i < j \le 3$ 有 $|A_i \cap A_j| \le 6$。

由三集合容斥原理及 $|A_1 \cap A_2 \cap A_3| \ge 0$：

$$
\begin{aligned}
|U| \ge |A_1 \cup A_2 \cup A_3| &= |A_1| + |A_2| + |A_3| - |A_1 \cap A_2| - |A_1 \cap A_3| - |A_2 \cap A_3| + |A_1 \cap A_2 \cap A_3| \\
&\ge 20 + 20 + 20 - 6 - 6 - 6 + 0 = 42
\end{aligned}
$$

下面构造 42 道题的题库 $U = \{1, 2, \dots, 42\}$ 证明下界可达（关键是让两两交集都取满 6 道，且三者公共交集为 $\varnothing$，并且第 4 年往后可以周期循环复用）：

- 第 $3k+1$ 年考卷 $A_1 = \{1, \dots, 6\} \cup \{7, \dots, 12\} \cup \{13, \dots, 20\}$（共 $6+6+8=20$ 题）；
- 第 $3k+2$ 年考卷 $A_2 = \{1, \dots, 6\} \cup \{21, \dots, 26\} \cup \{27, \dots, 34\}$（共 $6+6+8=20$ 题）；
- 第 $3k+3$ 年考卷 $A_3 = \{7, \dots, 12\} \cup \{21, \dots, 26\} \cup \{35, \dots, 42\}$（共 $6+6+8=20$ 题）。

核验交集：$|A_1 \cap A_2| = |\{1,\dots,6\}| = 6$，$|A_1 \cap A_3| = |\{7,\dots,12\}| = 6$，$|A_2 \cap A_3| = |\{21,\dots,26\}| = 6$，且 $A_1, A_2, A_3$ 按 3 年周期循环使用即可满足任意年份与前两年重复题数均不超过 6 道。因此题库最少需要 **42** 道题。

**易错提醒**：凡是问“最少/最多多少”的极值题，只写不等式放缩只能拿一半分数！因为放缩可能过松（例如如果题目改成只有 10 道题而两两交集不超过 6 道，$|A_1 \cap A_2 \cap A_3|$ 就不可能取到 $0$），必须给出显式构造才能坐实极值。

</details>

## 有序偶的库拉托夫斯基定义与笛卡尔积

回到开篇的第二个问题：普通集合 $\{x, y\}$ 不分先后，当 $x \neq y$ 时 $\{x, y\} = \{y, x\}$；当 $x = y$ 时 $\{x, x\} = \{x\}$ 甚至连“有两个位置”的信息都丢了。而我们要表达平面坐标、数据库记录或有向边时，必须让对象满足**有序偶唯一性特征**：

$$
\langle x, y \rangle = \langle u, v \rangle \iff (x = u) \land (y = v)
$$

1921 年，波兰数学家**库拉托夫斯基（Kuratowski）**给出了一个极其精巧的纯集合定义：

$$
\langle x, y \rangle := \{\{x\}, \{x, y\}\}
$$

它的妙处在于**用集合的包含不对称性编码了先后顺序**：第一元 $x$ 被单独放进单元集 $\{x\}$，同时在两个成员集合里都出现；第二元 $y$ 只在二元集 $\{x, y\}$ 里露面。我们亲手把唯一性定理证一遍，看看为什么连 $x = y$ 的退化情形也滴水不漏：

**定理**：$\{\{x\}, \{x, y\}\} = \{\{u\}, \{u, v\}\} \iff x = u \land y = v$。

**证明**：充分性显然。下证必要性，设 $\{\{x\}, \{x, y\}\} = \{\{u\}, \{u, v\}\}$，按 $x$ 与 $y$ 是否相等分两种情况讨论：

1. **情况一：$x = y$**。此时左端退化为 $\{\{x\}, \{x, x\}\} = \{\{x\}\}$，是一个**单元集**。既然左右两集合相等，右端 $\{\{u\}, \{u, v\}\}$ 也只能含有一个元素，必有 $\{u\} = \{u, v\} = \{x\}$。由 $\{u\} = \{x\}$ 得 $u = x$；再由 $v \in \{u, v\} = \{x\}$ 得 $v = x$。于是 $x = u$ 且 $y = x = v$。
2. **情况二：$x \neq y$**。此时 $\{x\} \neq \{x, y\}$，左端含有**两个不同元素**，故右端也有两个不同元素，即 $u \neq v$（从而 $\{u\}$ 是单元集，$\{u, v\}$ 是真正的二元集）。左端唯一的单元集 $\{x\}$ 只能等于右端唯一的单元集 $\{u\}$，故 $x = u$；左端唯一的二元集 $\{x, y\}$ 只能等于右端唯一的二元集 $\{u, v\} = \{x, v\}$。因为 $y \in \{x, y\} = \{x, v\}$ 且已知 $y \neq x$，只能有 $y = v$。

两种情况均推出 $x = u \land y = v$，证毕！

有了严格的有序偶，两个集合 $A$ 与 $B$ 的**笛卡尔积（Cartesian Product）**就水到渠成地定义为：

$$
A \times B = \{\langle x, y \rangle \mid x \in A \land y \in B\}
$$

对于有限集，$|A \times B| = |A| \cdot |B|$。使用笛卡尔积时牢记三条铁律：

1. **空集零律**：$A \times \varnothing = \varnothing \times A = \varnothing$；反之，若 $A \times B = \varnothing$，则 $A = \varnothing$ 或 $B = \varnothing$。
2. **不满足交换律与结合律**：当 $A, B$ 非空且 $A \neq B$ 时，$A \times B \neq B \times A$；一般地 $(A \times B) \times C \neq A \times (B \times C)$（前者元素形如 $\langle \langle x, y \rangle, z \rangle$，后者形如 $\langle x, \langle y, z \rangle \rangle$，$n$ 重有序偶通常递归定义为 $\langle x_1, \dots, x_n \rangle = \langle \langle x_1, \dots, x_{n-1} \rangle, x_n \rangle$）。
3. **对并、交、差运算满足左右分配律**：
   $$
   A \times (B \cup C) = (A \times B) \cup (A \times C), \quad A \times (B \cap C) = (A \times B) \cap (A \times C), \quad A \times (B - C) = (A \times B) - (A \times C)
   $$
   注意**笛卡尔积没有无条件消去律**：若 $A \times B = A \times C$，必须补上前提 **$A \neq \varnothing$** 才能推出 $B = C$！否则取 $A = \varnothing, B = \{1\}, C = \{2\}$，两边同为 $\varnothing$ 却有 $B \neq C$。

**思考与小练 4**：设 $A, B, C, D$ 为集合。
(1) 判断命题“$(A \cup B) \times (C \cup D) = (A \times C) \cup (B \times D)$”是否恒成立？若不成立请举出最小反例，并写出正确的展开式；
(2) 在互异元素 $1, 2$ 上，$\langle 1, 2 \rangle$ 的库拉托夫斯基展开式里共有几个元素？一般地，对任意 $\langle x, y \rangle$，它的广义并 $\bigcup \langle x, y \rangle$ 和广义交 $\bigcap \langle x, y \rangle$ 分别等于什么？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第 (1) 问想想乘法公式 $(a+b)(c+d)$ 展开有几项，少了哪两项交叉项；第 (2) 问直接把 $\langle x, y \rangle = \{\{x\}, \{x, y\}\}$ 代入广义并与广义交的定义计算。

**完整解答**：

**(1) 不恒成立**（仅左包右，缺了两项交叉积！）。

- **最小反例**：取 $A = \{1\}, B = \{2\}, C = \{3\}, D = \{4\}$。
  左端 $(A \cup B) \times (C \cup D) = \{1, 2\} \times \{3, 4\} = \{\langle 1,3\rangle, \langle 1,4\rangle, \langle 2,3\rangle, \langle 2,4\rangle\}$（4 个元素）；
  右端 $(A \times C) \cup (B \times D) = \{\langle 1,3\rangle, \langle 2,4\rangle\}$（仅 2 个元素，漏了 $\langle 1,4\rangle$ 和 $\langle 2,3\rangle$）。
- **正确展开式**：连续使用两次分配律，共有四项：
  $$
  (A \cup B) \times (C \cup D) = (A \times C) \cup (A \times D) \cup (B \times C) \cup (B \times D)
  $$

**(2)** 按库拉托夫斯基定义：

- $\langle 1, 2 \rangle = \{\{1\}, \{1, 2\}\}$，由于 $\{1\} \neq \{1, 2\}$，它含有 **2** 个元素。
- 对任意 $\langle x, y \rangle = \{\{x\}, \{x, y\}\}$：
  $$
  \bigcup \langle x, y \rangle = \{x\} \cup \{x, y\} = \{x, y\}
  $$
  $$
  \bigcap \langle x, y \rangle = \{x\} \cap \{x, y\} = \{x\}
  $$
  你看，这其实给出了从集合 $\langle x, y \rangle$ 中用纯集合运算“解码”提取第一元 $x$（即 $\bigcap \langle x, y \rangle$ 的唯一元素）的统一公式！

**易错提醒**：交运算可以跨两维直接合并——$(A \cap B) \times (C \cap D) = (A \times C) \cap (B \times D)$ **是恒成立的**（因为“$x \in A \land x \in B \land y \in C \land y \in D$”全是合取 $\land$，可任意重排），唯独并运算 $\cup$ 跨两维展开必须保留全部四项交叉积！

</details>
