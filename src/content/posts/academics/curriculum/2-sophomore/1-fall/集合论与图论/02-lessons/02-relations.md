---
title: "第 2 讲 · 关系"
description: "对齐北航尹宝林教材关系右复合约定，拆解五大性质的空真陷阱、Warshall 闭包算法与复合顺序，吃透等价商集划分与偏序哈斯图八大极值概念"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

上一讲我们造出了笛卡尔积 $X \times Y$，它把两个集合里所有可能的配对一网打尽。但在现实建模中，“所有可能的配对”并没有提供信息，**真正承载结构信息的是“哪些配对满足某种特定联系”**——比如哪些整数能整除哪些整数、哪些课程是哪些课程的先修课、社交网络里谁关注了谁。

集合论处理“关系”的方式非常干脆：不纠结日常语言里“父子”“朋友”“小于”的具体字面意思，直接把所有满足关系的有序偶收进一个集合里。**关系就是有序偶构成的集合**。

## 二元关系的三种表示与复合方向约定

设 $X, Y$ 是集合，$X \times Y$ 的任意子集 $R \subseteq X \times Y$ 都称为从 $X$ 到 $Y$ 的**二元关系**（当 $X = Y$ 时称为 **$X$ 上的二元关系**）。若 $\langle x, y \rangle \in R$，也简记作 $xRy$。

- **定义域与值域**：分别收集有序偶中实际出场过的第一元和第二元：
  $$
  \operatorname{dom}(R) = \{x \mid \exists y (\langle x, y \rangle \in R)\}, \qquad \operatorname{ran}(R) = \{y \mid \exists x (\langle x, y \rangle \in R)\}
  $$
- **$X$ 上的三个特殊关系**：**空关系** $\varnothing$（谁跟谁都没关系）、**恒等关系** $I_X = \{\langle x, x \rangle \mid x \in X\}$（只跟自己有关系）、**全域关系** $U_X = X \times X$（任意两点都有关系）。若 $|X| = n$，因为 $|X \times X| = n^2$，所以 $X$ 上共有 $|\mathcal{P}(X \times X)| = 2^{n^2}$ 个不同的二元关系。

当 $X = \{x_1, x_2, \dots, x_n\}$ 是有限集时，除了集合枚举，我们还有两把直观武器：

1. **关系矩阵 $M_R = (m_{ij})_{n \times n}$**：若 $\langle x_i, x_j \rangle \in R$，令 $m_{ij} = 1$，否则令 $m_{ij} = 0$。
2. **关系图 $G_R$**：把 $x_1, \dots, x_n$ 画成顶点，若 $\langle x_i, x_j \rangle \in R$，就从 $x_i$ 向 $x_j$ 画一条有向弧（$i = j$ 时画自环）。

### 关系复合与逆关系：紧盯北航教材的“右复合”约定

关系除了能做集合的并、交、差、补运算，还有两个专属运算：**逆关系**与**复合关系**。

逆关系很简单，把所有箭头掉头即可：$R^{-1} = \{\langle y, x \rangle \mid \langle x, y \rangle \in R\}$，对应关系矩阵直接转置 $M_{R^{-1}} = M_R^\mathsf{T}$。

**但关系复合 $R \circ S$ 的先后顺序，是国内不同离散数学教材最大的记号分水岭，刷外校题或看网课时极易栽跟头！**

在北航课程使用的**尹宝林《离散数学（第 3 版）》及马宇晴老师课件**中，一般二元关系的复合统一定义为**右复合（正向顺序：先走左边的 $R$，再走右边的 $S$）**：

$$
R \circ S = \{\langle x, z \rangle \mid \exists y (\langle x, y \rangle \in R \land \langle y, z \rangle \in S)\}
$$

（注：部分外校教材如屈婉玲版采用左复合，含义刚好相反；此外到第 3 讲写**函数复合** $g \circ f(x) = g(f(x))$ 时，为了照顾内层函数贴近自变量 $x$ 的传统写法，函数复合是先算右边的 $f$ 再算左边的 $g$。做题时务必看清当前算的是“二元关系复合”还是“函数复合”！）

右复合有一个极大的计算优势：**复合顺序与矩阵相乘顺序完全一致**！设 $R \subseteq X \times Y$、$S \subseteq Y \times Z$，它们的关系矩阵做**布尔矩阵乘法**（普通乘法中的加法 $+$ 换成逻辑或 $\lor$，即 $1 + 1 = 1$，乘法 $\cdot$ 换成逻辑与 $\land$），直接就有：

$$
M_{R \circ S} = M_R \odot M_S, \qquad (M_{R \circ S})_{ik} = \bigvee_{j=1}^m (m_{ij}^{(R)} \land m_{jk}^{(S)})
$$

我们拿教材第六章习题 8 的具体数字算一遍：设 $X = \{0, 1, 2, 3\}$，关系 $R_1 = \{\langle 0,0\rangle, \langle 0,1\rangle, \langle 1,2\rangle, \langle 2,1\rangle, \langle 2,3\rangle\}$，$R_2 = \{\langle 2,0\rangle, \langle 3,1\rangle\}$。

- 求 $R_1 \circ R_2$（先走 $R_1$，再走 $R_2$）：在 $R_1$ 的第二元里找能接上 $R_2$ 第一元（$2$ 或 $3$）的搭桥点——$\langle 1, 2 \rangle \in R_1$ 接 $\langle 2, 0 \rangle \in R_2$ 得 $\langle 1, 0 \rangle$；$\langle 2, 3 \rangle \in R_1$ 接 $\langle 3, 1 \rangle \in R_2$ 得 $\langle 2, 1 \rangle$。故 $R_1 \circ R_2 = \{\langle 1, 0 \rangle, \langle 2, 1 \rangle\}$。
- 求 $R_2 \circ R_1$（先走 $R_2$，再走 $R_1$）：$\langle 2, 0 \rangle \in R_2$ 接 $\langle 0, 0 \rangle, \langle 0, 1 \rangle \in R_1$ 得 $\langle 2, 0 \rangle, \langle 2, 1 \rangle$；$\langle 3, 1 \rangle \in R_2$ 接 $\langle 1, 2 \rangle \in R_1$ 得 $\langle 3, 2 \rangle$。故 $R_2 \circ R_1 = \{\langle 2, 0 \rangle, \langle 2, 1 \rangle, \langle 3, 2 \rangle\}$。显然 $R_1 \circ R_2 \neq R_2 \circ R_1$，复合不满足交换律。

在 $X$ 上定义关系的 $n$ 次幂：$R^0 = I_X$，$R^{n+1} = R^n \circ R$。它的图论含义非常直观：**$\langle x, y \rangle \in R^n$ 当且仅当在关系图上存在从 $x$ 到 $y$ 恰好走 $n$ 步的有向通路**。

逆与复合满足以下核心运算律：

- **穿脱鞋袜律（逆转次序）**：$(R_1 \circ R_2)^{-1} = R_2^{-1} \circ R_1^{-1}$（从终点倒着往回走，必须先退回 $R_2$ 再退回 $R_1$）；
- **结合律**：$(R_1 \circ R_2) \circ R_3 = R_1 \circ (R_2 \circ R_3)$，由此保证 $R^m \circ R^n = R^{m+n}$；
- **对并集完美分配，对交集仅单向包含**：
  $$
  R_1 \circ (R_2 \cup R_3) = (R_1 \circ R_2) \cup (R_1 \circ R_3), \qquad R_1 \circ (R_2 \cap R_3) \subseteq (R_1 \circ R_2) \cap (R_1 \circ R_3)
  $$
  为什么交集不能取等？设 $R_1 = \{\langle a, b_1 \rangle, \langle a, b_2 \rangle\}$，$R_2 = \{\langle b_1, c \rangle\}$，$R_3 = \{\langle b_2, c \rangle\}$。此时 $R_2 \cap R_3 = \varnothing$，左式为空；但右式中 $a$ 经由不同的跳板 $b_1$ 和 $b_2$ 分别在 $R_1 \circ R_2$ 和 $R_1 \circ R_3$ 中都到达了 $c$，右式为 $\{\langle a, c \rangle\} \neq \varnothing$！

## 五大性质判据与“前件为假恒真”陷阱

对于集合 $X$ 上的二元关系 $R$，五个核心性质贯穿整门课。千万不要靠日常汉语字面意思去猜（比如把“反对称”误解成“不对称”），必须同时掌握它们的**一阶逻辑定义、矩阵特征、关系图特征与集合代数充要条件**：

| 性质 | 逻辑定义（$\forall x,y,z \in X$） | 关系矩阵 $M_R$ 特征 | 关系图 $G_R$ 特征 | 集合代数充要条件 |
| :--- | :--- | :--- | :--- | :--- |
| **自反** | $\langle x, x \rangle \in R$ | 主对角线全为 $1$ | 每个顶点都有自环 | $I_X \subseteq R$（即 $R \cup I_X = R$） |
| **反自反** | $\langle x, x \rangle \notin R$ | 主对角线全为 $0$ | 每个顶点都无自环 | $R \cap I_X = \varnothing$ |
| **对称** | $\langle x, y \rangle \in R \to \langle y, x \rangle \in R$ | 对称阵 $M_R^\mathsf{T} = M_R$ | 异点间有弧必成对双向 | $R = R^{-1}$ |
| **反对称** | $\langle x, y \rangle \in R \land \langle y, x \rangle \in R \to x = y$ | 若 $i \neq j$，则 $m_{ij} \cdot m_{ji} = 0$ | **不同顶点间**绝无双向弧（自环随意） | $R \cap R^{-1} \subseteq I_X$ |
| **传递** | $\langle x, y \rangle \in R \land \langle y, z \rangle \in R \to \langle x, z \rangle \in R$ | $M_R \odot M_R \le M_R$ | 凡两步可达必有一步直达弧 | $R \circ R \subseteq R$（即 $R^2 \subseteq R$） |

这里藏着考场上失分率最高的三大逻辑陷阱：

1. **既非自反也非反自反、既对称又反对称都存在**！
   - 若 $X = \{1, 2\}$，$R = \{\langle 1, 1 \rangle\}$，主对角线一个 $1$ 一个 $0$，它**既不自反也不反自反**。
   - 恒等关系 $I_X = \{\langle 1, 1 \rangle, \langle 2, 2 \rangle\}$ 没有不同点之间的弧，所以它**既是对称的，也是反对称的**！实数上的 $\le$ 允许 $x \le x$，但不同数之间绝不会同时 $x \le y$ 且 $y \le x$，所以 $\le$ 是反对称关系。
2. **“蕴涵前件为假恒真”下的极端关系判定（必背试金石）**：
   注意看表格：自反和反自反没有蕴涵前件（只要 $X \neq \varnothing$ 就要逐点实查主对角线），而**对称、反对称、传递全都是条件蕴涵式 $P \to Q$**！一旦根本找不到满足前件 $P$ 的元素对，蕴涵式自动恒真！
   - **非空集合 $X \neq \varnothing$ 上的空关系 $R = \varnothing$**：因为 $X$ 里有元素但没自环，所以**不自反**、**反自反**；又因为 $R$ 里一条边都没有，对称、反对称、传递的前件永远为假，所以它**同时具有反自反、对称、反对称、传递性**！（注：它是偏序吗？不是，因为缺自反性；它是等价关系吗？也不是，同样缺自反性！）
   - **空集 $X = \varnothing$ 上的空关系 $R = \varnothing$**：连 $\forall x \in X$ 的前件 $x \in \varnothing$ 都恒为假，所以空集上的空关系**五大性质全满贯（既自反又反自反、既对称又反对称且传递）**！
   - **单边关系 $X = \{1, 2, 3\}, R = \{\langle 1, 2 \rangle\}$**：它是**传递的**！因为找不到任何 $\langle 2, z \rangle \in R$ 能跟 $\langle 1, 2 \rangle$ 拼成两步通路，前件 $\langle x, y \rangle \in R \land \langle y, z \rangle \in R$ 恒假！但若改成 $R' = \{\langle 1, 2 \rangle, \langle 2, 1 \rangle\}$，立刻拼出 $1 \to 2 \to 1$ 却缺少自环 $\langle 1, 1 \rangle$，传递性当场破裂！
3. **性质在集合与关系运算下的保持性**（教材定理与 2022 期末第 4 题考点）：
   - **交运算 $R_1 \cap R_2$ 最稳健**：五大性质对交集**全部保持**！因此两个等价关系的交仍是等价关系，两个偏序的交仍是偏序。
   - **并运算 $R_1 \cup R_2$ 最挑剔**：保持自反、反自反、对称，但**不保持反对称**（$\{\langle 1,2\rangle\} \cup \{\langle 2,1\rangle\}$ 撞出双向弧），**也不保持传递**（$\{\langle 1,2\rangle\} \cup \{\langle 2,3\rangle\}$ 缺了 $\langle 1,3\rangle$）！
   - **逆运算 $R^{-1}$**：五大性质全部原样保持。

**思考与小练 1**：设集合 $X = \{1, 2, 3\}$，判断以下三个关系分别具有五大性质中的哪几条，并求 $R_2 \circ R_3$（按北航右复合约定）：
$R_1 = \{\langle 1, 1 \rangle\}$；$R_2 = \{\langle 1, 2 \rangle, \langle 2, 2 \rangle\}$；$R_3 = \{\langle 1, 2 \rangle, \langle 2, 3 \rangle, \langle 1, 3 \rangle, \langle 2, 1 \rangle\}$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先看对角线 $\langle 1,1\rangle, \langle 2,2\rangle, \langle 3,3\rangle$ 判自反/反自反；再看异点双向弧判对称/反对称；最后算 $R \circ R$ 是否掉出 $R$ 外判传递（教材第六章习题 4 改编）。

**完整解答**：

1. **$R_1 = \{\langle 1, 1 \rangle\}$**：**对称、反对称、传递**（既不自反也不反自反，因为有 $\langle 1,1\rangle$ 但缺 $\langle 2,2\rangle, \langle 3,3\rangle$；$R_1 \circ R_1 = \{\langle 1,1\rangle\} \subseteq R_1$，故传递）。
2. **$R_2 = \{\langle 1, 2 \rangle, \langle 2, 2 \rangle\}$**：**反对称、传递**（既不自反也不反自反；因有 $\langle 1,2\rangle$ 无 $\langle 2,1\rangle$ 故不对称但反对称；两步组合只有 $1\to 2\to 2$ 得 $\langle 1,2\rangle \in R_2$ 及 $2\to 2\to 2$ 得 $\langle 2,2\rangle \in R_2$，故传递）。
3. **$R_3 = \{\langle 1, 2 \rangle, \langle 2, 3 \rangle, \langle 1, 3 \rangle, \langle 2, 1 \rangle\}$**：仅具有**反自反性**！
   - 无任何自环 $\implies$ 反自反；
   - 有 $\langle 1,3\rangle$ 无 $\langle 3,1\rangle \implies$ 不对称；有双向弧 $\langle 1,2\rangle, \langle 2,1\rangle \implies$ 不反对称；
   - **极易漏看的传递性反例**：虽然 $1\to 2\to 3$ 有 $\langle 1,3\rangle$，但别忘了回路 **$1 \to 2 \to 1$ 要求 $\langle 1,1\rangle \in R_3$**（以及 $2\to 1\to 2$ 要求 $\langle 2,2\rangle$）！因为 $\langle 1,1\rangle \notin R_3$，所以 $R_3$ **不传递**！
4. **计算右复合 $R_2 \circ R_3$**：先走 $R_2$ 再走 $R_3$：
   - $\langle 1, 2 \rangle \in R_2$ 接 $\langle 2, 3 \rangle, \langle 2, 1 \rangle \in R_3 \implies \langle 1, 3 \rangle, \langle 1, 1 \rangle$；
   - $\langle 2, 2 \rangle \in R_2$ 接 $\langle 2, 3 \rangle, \langle 2, 1 \rangle \in R_3 \implies \langle 2, 3 \rangle, \langle 2, 1 \rangle$。
   故 $R_2 \circ R_3 = \{\langle 1, 1 \rangle, \langle 1, 3 \rangle, \langle 2, 1 \rangle, \langle 2, 3 \rangle\}$。

**易错提醒**：手查传递性时，最容易只盯着三个不同点 $x \to y \to z$ 看，却漏掉了双向边 $x \leftrightarrow y$ 自己绕回来产生的 $x \to y \to x$，它强制要求两端必须有自环 $\langle x, x \rangle$ 和 $\langle y, y \rangle$！用矩阵布尔平方 $M_R \odot M_R$ 检查就绝不会漏。

</details>

## 闭包构造、Warshall 算法与复合闭包次序

如果手头的关系 $R$ 不满足自反、对称或传递性，而我们又希望在不丢掉原有关系的前提下，**花最少的代价补上最少的有序偶**让它获得该性质，得到的就是**闭包（Closure）**。

严格定义上，$R$ 关于性质 $P$ 的闭包 $R'$ 必须同时满足三条：(1) $R'$ 具有性质 $P$；(2) $R \subseteq R'$（包含原关系）；(3) 若任意具有性质 $P$ 的关系 $R''$ 满足 $R \subseteq R''$，则必有 $R' \subseteq R''$（**最小性**）。

集合 $X$（设 $|X| = n$）上的三大闭包公式如下：

- **自反闭包**：$r(R) = R \cup I_X$（主对角线全刷成 $1$）；
- **对称闭包**：$s(R) = R \cup R^{-1}$（矩阵变成 $M_R \lor M_R^\mathsf{T}$，所有单向弧补成双向）；
- **传递闭包**：$t(R) = \bigcup_{k=1}^{\infty} R^k$。当 $|X| = n$ 有限时，**只需算到 $n$ 次幂**：
  $$
  t(R) = R \cup R^2 \cup R^3 \cup \cdots \cup R^n
  $$
  为什么不用算 $R^{n+1}$？因为如果从 $x$ 到 $y$ 有一条长度 $k > n$ 的有向通路，途中经过 $k+1 \ge n+2$ 个顶点。哪怕起点和终点相同，由鸽巢原理也必定有某个顶点重复出现，构成一个有向圈；把这段圈直接剪掉，就能把通路缩短到长度 $\le n$（注意：当 $x \neq y$ 时最短通路长度 $\le n-1$；但当 **$x = y$ 求回路**时，一个穿过全部 $n$ 个顶点的单向大环 $1 \to 2 \to \cdots \to n \to 1$ 恰好需要 **$n$ 步**才能让 $\langle 1, 1 \rangle$ 出现！所以传递闭包必须加到 $R^n$，不能只加到 $R^{n-1}$！）。

### Warshall 算法：三步手算传递闭包矩阵

直接算 $M_R^2, M_R^3, \dots, M_R^n$ 需要做 $O(n^4)$ 次运算，手算 $4 \times 4$ 矩阵都很痛苦。**Warshall 算法**用动态规划思想把复杂度降到了 $O(n^3)$，手算更是快准稳：

依次枚举顶点 $k = 1, 2, \dots, n$ 作为允许借道的“中转站”，在矩阵 $W$ 上原地迭代更新：

1. 在当前矩阵第 $k$ **列**中找出所有为 $1$ 的行号 $i_1, i_2, \dots$（这些点能走到 $k$）；
2. 在当前矩阵第 $k$ **行**中找出所有为 $1$ 的列号 $j_1, j_2, \dots$（$k$ 能走到这些点）；
3. 把所有交叉位置 $(i_p, j_q)$ 全部填成 $1$（即把第 $k$ 行逻辑或加到每一个 $w_{ik}=1$ 的第 $i$ 行上：$R_i \leftarrow R_i \lor R_k$）。

看一个 $3 \times 3$ 最小算例：设 $X = \{1, 2, 3\}$，$R = \{\langle 1, 2 \rangle, \langle 2, 3 \rangle, \langle 3, 1 \rangle\}$，初始矩阵 $W^{(0)}$ 为：

$$
W^{(0)} = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}
$$

- **$k = 1$**：第 $1$ 列只有第 $3$ 行为 $1$，第 $1$ 行只有第 $2$ 列为 $1$ $\implies$ 补 $(3, 2) = 1$（即第 $3$ 行或上第 $1$ 行）；
- **$k = 2$**：此时第 $2$ 列中第 $1, 3$ 行为 $1$，第 $2$ 行中第 $3$ 列为 $1$ $\implies$ 补 $(1, 3) = 1, (3, 3) = 1$；
- **$k = 3$**：此时第 $3$ 列全为 $1$（第 $1, 2, 3$ 行均为 $1$），第 $3$ 行已全为 $1$（$(3,1),(3,2),(3,3)$ 均为 $1$）$\implies$ 全部交叉位变 $1$，最终 $M_{t(R)}$ 为全 $1$ 矩阵！

### 复合闭包的先后顺序：为什么 $st(R) \neq ts(R)$？

如果我们想把一个普通关系 $R$ 扩充成**包含 $R$ 的最小等价关系**（同时具备自反、对称、传递），该按什么顺序套 $r, s, t$？教材与课件给出了三条铁律：

$$
sr(R) = rs(R), \qquad tr(R) = rt(R), \qquad st(R) \subseteq ts(R)
$$

前两条等式说明自反闭包 $r$ 放哪儿都行（补自环不会破坏对称性和传递性）。**唯独对称闭包 $s$ 和传递闭包 $t$ 的顺序绝不能颠倒**！

拿马宇晴课件上的经典反例看：$X = \{1, 2, 3\}$，$R = \{\langle 1, 2 \rangle, \langle 3, 2 \rangle\}$（两条箭头面对面撞向 $2$）。

- **先传递再对称 $s(t(R))$**：$R$ 里根本没有首尾相接的两步弧，所以 $t(R) = R$ 原地不动！接着取对称闭包得 $s(t(R)) = \{\langle 1, 2 \rangle, \langle 2, 1 \rangle, \langle 3, 2 \rangle, \langle 2, 3 \rangle\}$。检查一下：现在有了 $1 \to 2 \to 3$，里面却**没有 $\langle 1, 3 \rangle$ 也没有自环**！**对称操作补出来的反向弧，联手破坏了原本的传递性**！
- **先对称再传递 $t(s(R))$**：先把单向边全变双向得 $s(R) = \{\langle 1, 2 \rangle, \langle 2, 1 \rangle, \langle 3, 2 \rangle, \langle 2, 3 \rangle\}$，再做传递闭包把所有连通点对（含自身回路 $\langle 1,1\rangle, \langle 2,2\rangle, \langle 3,3\rangle$）一网打尽，得全域关系 $U_X$，且对称关系的传递闭包依然保持对称！

因此，求包含 $R$ 的最小等价关系（即等价闭包），**必须把传递闭包 $t$ 放在对称闭包 $s$ 的外层**，一步到位公式为 **$tsr(R)$**（或 $trs(R)$、$rts(R)$）。

**思考与小练 2**：设集合 $X = \{a, b, c\}$ 上的关系 $R = \{\langle a, b \rangle, \langle b, c \rangle\}$。
(1) 分别写出 $s(t(R))$ 和 $t(s(R))$，验证 $s(t(R)) \subset t(s(R))$；
(2) 严格证明：若关系 $S$ 是对称的，则它的传递闭包 $t(S)$ 必然也是对称的（这正是 $tsr(R)$ 必为等价关系的理论根基）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第 (1) 问顺着有向边一步步补边；第 (2) 问利用 $t(S) = \bigcup_{k=1}^{\infty} S^k$，通过对步数 $k$ 归纳（或直接用穿脱鞋袜律 $(S^k)^{-1} = (S^{-1})^k$）证明 $(t(S))^{-1} = t(S)$。

**完整解答**：

**(1)** 对 $R = \{\langle a, b \rangle, \langle b, c \rangle\}$：

- 先算 $t(R) = \{\langle a, b \rangle, \langle b, c \rangle, \langle a, c \rangle\}$，再取对称得：
  $$
  s(t(R)) = \{\langle a, b \rangle, \langle b, a \rangle, \langle b, c \rangle, \langle c, b \rangle, \langle a, c \rangle, \langle c, a \rangle\}
  $$
  （共 6 个元素，缺了三个自环 $\langle a,a\rangle, \langle b,b\rangle, \langle c,c\rangle$，而 $\langle a,b\rangle$ 与 $\langle b,a\rangle$ 复合要求 $\langle a,a\rangle$，故不传递！）
- 先算 $s(R) = \{\langle a, b \rangle, \langle b, a \rangle, \langle b, c \rangle, \langle c, b \rangle\}$（无向链 $a - b - c$），再取传递闭包，任意两点均可通过大于等于 1 步到达（包括来回走两步回到自身），故：
  $$
  t(s(R)) = X \times X
  $$
  （共 9 个元素），显然 $s(t(R)) \subset t(s(R))$。

**(2) 证明**：因为 $S$ 是对称的，所以 $S^{-1} = S$。我们先对正整数 $k \ge 1$ 用数学归纳法证 $(S^k)^{-1} = S^k$：

- 当 $k = 1$ 时，$(S^1)^{-1} = S^{-1} = S = S^1$，成立；
- 假设 $k = m$ 时 $(S^m)^{-1} = S^m$ 成立，则当 $k = m + 1$ 时，由逆关系对复合的穿脱鞋袜律：
  $$
  (S^{m+1})^{-1} = (S^m \circ S)^{-1} = S^{-1} \circ (S^m)^{-1} = S \circ S^m = S^{m+1}
  $$
  故对一切 $k \ge 1$ 都有 $(S^k)^{-1} = S^k$（即每个 $S^k$ 都是对称的）。

现任取 $\langle x, y \rangle \in t(S) = \bigcup_{k=1}^{\infty} S^k$，必存在某个正整数 $k \ge 1$ 使得 $\langle x, y \rangle \in S^k$。由 $S^k$ 对称知 $\langle y, x \rangle \in S^k \subseteq \bigcup_{k=1}^{\infty} S^k = t(S)$。因此 $t(S)$ 是对称的。

**易错提醒**：别以为“只要最后套上 $r$ 补齐自环，$r(s(t(R)))$ 就传递了”——在刚才的反例 $R = \{\langle 1,2\rangle, \langle 3,2\rangle\}$ 中，就算补齐自环，$r(s(t(R)))$ 里依然没有 $\langle 1,3\rangle$，照样不传递！记住唯一正确次序是 $t$ 在 $s$ 外面。

</details>

## 等价关系、商集划分与第二类 Stirling 数

在非空集合 $X$ 上，同时满足**自反、对称、传递**的关系 $R$ 称为**等价关系**（常记作 $\sim$）。等价关系的本质作用，是把“在某个标准下没区别的元素”打包归类。

对任意 $x \in X$，定义 $x$ 关于 $R$ 的**等价类**为：

$$
[x]_R = \{y \in X \mid xRy\}
$$

等价类具有三条铁打的性质（证明全靠自反、对称、传递三步连招）：

1. **非空覆盖性**：$\forall x \in X$，因自反性 $xRx$，故 $x \in [x]_R \neq \varnothing$，从而 $\bigcup_{x \in X} [x]_R = X$；
2. **代表元可换性**：$xRy \iff [x]_R = [y]_R$；
3. **非此即彼性（要么全等，要么不交）**：若 $(x, y) \notin R$，则 $[x]_R \cap [y]_R = \varnothing$（反证：若存在公共元 $z \in [x]_R \cap [y]_R$，则 $xRz$ 且 $yRz$，由对称和传递推出 $xRy$，矛盾！）。

把所有互不相同的等价类收集成一个集合族，称为 $X$ 关于 $R$ 的**商集（Quotient Set）**，记作 $X / R = \{[x]_R \mid x \in X\}$。

反过来，如果把非空集合 $X$ 切分成若干个非空子集构成的族 $\pi = \{A_1, A_2, \dots\}$，满足：(1) 每个 $A_i \neq \varnothing$；(2) 两两不相交 $A_i \cap A_j = \varnothing\ (i \neq j)$；(3) 并集覆盖全集 $\bigcup A_i = X$，就称 $\pi$ 是 $X$ 的一个**划分（Partition）**。

**商集与划分一一对应定理**：$X$ 上的每一个等价关系 $R$，其商集 $X/R$ 都是 $X$ 的一个划分；反之，$X$ 的每一个划分 $\pi$，按“$xRy \iff x$ 与 $y$ 落在同一个划分块 $A_i$ 内”定义的关系 $R = \bigcup_{A_i \in \pi} (A_i \times A_i)$ 必是等价关系（关系图表现为若干个互不相连的完全图团块）。

由此立刻解决了常考计数题：**$n$ 元集合 $X$ 上一共有多少个不同的等价关系？** 答案就等于 $X$ 的不同划分总数！

我们引入组合数学中的**第二类 Stirling 数 $S(n, k)$**，表示把 $n$ 个不同元素划分成 **$k$ 个非空无序块**的方案数：

- 边界条件：$S(n, 1) = 1$（全装一块），$S(n, n) = 1$（一人一块）；当 $k > n$ 或 $k < 1\ (n \ge 1)$ 时 $S(n, k) = 0$。
- **递推公式**（盯住第 $n$ 个新元素怎么放）：
  $$
  S(n, k) = S(n - 1, k - 1) + k \cdot S(n - 1, k)
  $$
  解释：要么让第 $n$ 个元素自己独占一个新块，前 $n-1$ 个元素分 $k-1$ 块，有 $S(n-1, k-1)$ 种；要么前 $n-1$ 个元素已经分好了 $k$ 个无序块，第 $n$ 个元素挑其中一块钻进去，有 $k \cdot S(n-1, k)$ 种。

把所有块数求和，就得到 $n$ 元集上的等价关系总数（即 **Bell 数 $B_n$**）：

$$
B_n = \sum_{k=1}^n S(n, k)
$$

背熟前四项在填空选择里能省大把时间：

- $n = 1$：$B_1 = 1$；
- $n = 2$：$S(2,1)+S(2,2) = 1 + 1 = 2$；
- $n = 3$：$S(3,1)+S(3,2)+S(3,3) = 1 + 3 + 1 = 5$；
- $n = 4$：$S(4,1)+S(4,2)+S(4,3)+S(4,4) = 1 + 7 + 6 + 1 = 15$。

**思考与小练 3**：
(1) 设正整数有序偶集合 $\mathbb{Z}^+ \times \mathbb{Z}^+$ 上定义关系 $\langle x, y \rangle R \langle u, v \rangle \iff xv = yu$（教材第六章习题 26），证明 $R$ 是等价关系，并说明商集 $(\mathbb{Z}^+ \times \mathbb{Z}^+) / R$ 的直观数学含义；
(2) 设 $|X| = 4$，问 $X$ 上恰好有 $2$ 个等价类的等价关系共有多少个？其中含有的有序偶个数可能为多少？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第 (1) 问把 $xv = yu$ 看作分数通分 $\frac{x}{y} = \frac{u}{v}$，证传递性时注意正整数非零可安全消去中间项；第 (2) 问求 $S(4, 2)$，并按分块大小是 `3+1` 还是 `2+2` 算有序偶个数 $|A_1|^2 + |A_2|^2$。

**完整解答**：

**(1) 证明**：

- **自反性**：对任意 $\langle x, y \rangle \in \mathbb{Z}^+ \times \mathbb{Z}^+$，因乘法交换律有 $xy = yx$，故 $\langle x, y \rangle R \langle x, y \rangle$。
- **对称性**：若 $\langle x, y \rangle R \langle u, v \rangle$，则 $xv = yu$，即 $uy = vx$，故 $\langle u, v \rangle R \langle x, y \rangle$。
- **传递性**：若 $\langle x, y \rangle R \langle u, v \rangle$ 且 $\langle u, v \rangle R \langle s, t \rangle$，则 $xv = yu$ 且 $ut = vs$。将第一式两边同乘 $t$ 得 $xvt = yut$，把 $ut = vs$ 代入右端得 $xvt = yvs$。因为 $v \in \mathbb{Z}^+$ 必有 $v \neq 0$，两边消去 $v$ 得 $xt = ys$，即 $\langle x, y \rangle R \langle s, t \rangle$。

故 $R$ 是等价关系。每个等价类 $[\langle x, y \rangle]_R$ 把所有比值相等的有序对（如 $\langle 1,2\rangle, \langle 2,4\rangle, \langle 3,6\rangle, \dots$）归为一类，因此商集 $(\mathbb{Z}^+ \times \mathbb{Z}^+)/R$ 正是从正整数严格构造**正有理数集 $\mathbb{Q}^+$** 的标准方式！

**(2)** 恰好划分为 $2$ 个等价类的方案数为 $S(4, 2) = S(3, 1) + 2 S(3, 2) = 1 + 2 \times 3 = 7$ 个。分两类形状：

- **形状 `3 + 1`**（共 $\binom{4}{3} = 4$ 个划分，如 $\{\{a,b,c\}, \{d\}\}$）：每个等价类内部构成完全关系 $A_i \times A_i$，故有序偶个数为 $3^2 + 1^2 = 10$ 个；
- **形状 `2 + 2`**（共 $\frac{1}{2}\binom{4}{2} = 3$ 个划分，如 $\{\{a,b\}, \{c,d\}\}$）：有序偶个数为 $2^2 + 2^2 = 8$ 个。

**易错提醒**：在整数集 $\mathbb{Z} \times \mathbb{Z}$ 上若允许第二元为 $0$，$xv = yu$ **不再是等价关系**！因为 $\langle 1, 0 \rangle R \langle 0, 0 \rangle$ 且 $\langle 0, 0 \rangle R \langle 0, 1 \rangle$ 都成立（$0=0$），但 $\langle 1, 0 \rangle$ 与 $\langle 0, 1 \rangle$ 有 $1 \times 1 \neq 0 \times 0$，传递性因无法消去 $v = 0$ 而失效！

</details>

## 偏序关系、哈斯图与八大极值概念同图对比

如果把等价关系里的“对称性”换成“反对称性”，即同时满足**自反、反对称、传递**，我们就得到了刻画先后次序与层级依赖的**偏序关系**，常记作 $\preceq$，称 $\langle X, \preceq \rangle$ 为**偏序集**。典型例子有：实数上的小于等于 $\langle \mathbb{R}, \le \rangle$、幂集上的集合包含 $\langle \mathcal{P}(A), \subseteq \rangle$、正整数集上的整除关系 $\langle \mathbb{Z}^+, \mid \rangle$（注意：整除在全体整数 $\mathbb{Z}$ 上不是偏序，因为 $2 \mid -2$ 且 $-2 \mid 2$ 但 $2 \neq -2$，违反反对称性！）。

（顺带区分：满足**反自反、反对称、传递**的关系如真包含 $\subset$、严格小于 $<$ 称为**严格偏序**，它因为不自反，不属于偏序关系。）

为什么叫“偏”序？因为在偏序集里，任意抓两个元素 $x, y$，未必分得出大小（例如整除关系下 $2$ 和 $3$ 谁也不整除谁，称为**不可比**；若 $x \preceq y$ 或 $y \preceq x$ 至少成立其一，才称为**可比**）。

- **全序（线序，Total Order）**：若偏序集 $\langle X, \preceq \rangle$ 中**任意两个元素都可比**，则称为全序集（哈斯图退化成一条竖直单链）。
- **良序（Well-Ordering）**：若偏序集 $\langle X, \preceq \rangle$ 的**每一个非空子集都有最小元**，则称为良序集。
  注意良序与全序的强弱关系：**良序必是全序**（任取两点构成二元子集 $\{x, y\}$，它有最小元就意味着 $x \preceq y$ 或 $y \preceq x$，故任意两点可比）；**但全序未必是良序**！只在**有限集**上“全序 $\iff$ 良序”；一旦到了无穷集，像整数集 $\langle \mathbb{Z}, \le \rangle$（本身没有最小元）或实数集 $\langle \mathbb{R}^+, \le \rangle$（开区间子集 $(0, 1)$ 没有最小元）都是全序集，却全都不是良序集！唯有自然数集 $\langle \mathbb{N}, \le \rangle$ 是最经典的良序集。

### 哈斯图（Hasse Diagram）与八大极值/界概念一张图吃透

偏序关系自带自环和传递冗余边，全画出来一团乱麻。**哈斯图**通过三步精简把层级骨架亮出来：

1. **去自环**：偏序默认自反，所有顶点的自环一律不画；
2. **去传递边**：只保留“紧挨着覆盖”的关系（若 $x \prec y$ 且不存在 $z$ 使 $x \prec z \prec y$，才连边；凡能绕道折线到达的长跨度边全部擦掉）；
3. **省箭头（下小上大）**：把较小的元素画在下方、较大的元素画在上方，所有线段默认从下往上读，省去箭头。

初学者最头疼偏序集里的 **8 个极值与界概念**：极小元、极大元、最小元、最大元（这四个针对整个偏序集或子集内部而言），以及针对子集 $B \subseteq X$ 的上界、下界、上确界（最小上界 $\sup B$）、下确界（最大下界 $\inf B$）。

我们直接在整除偏序集 $X = \{2, 3, 4, 6, 12, 18\}$（偏序 $a \preceq b \iff a \mid b$）上画出哈斯图，用具体数字把这 8 个概念对号入座：

```text
      12      18       <-- 顶层（上方无更高元素）
      |  \   /
      4    6           <-- 中层（4|12；6|12 且 6|18）
       \  / \
        2    3         <-- 底层（2|4, 2|6；3|6）
```

先看整个偏序集 $X$ 内部的四个元（核心区分：**“极”字看局部有没有人挡路，可以有多个；“最”字要求统领全局所有元素，若存在必唯一！**）：

| 概念 | 严格逻辑定义（在 $X$ 中） | 哈斯图判别口诀 | 在 $X = \{2,3,4,6,12,18\}$ 中的结果 |
| :--- | :--- | :--- | :--- |
| **极小元** | $\neg \exists x \in X (x \neq a \land x \preceq a)$ | 往下走再无连线（所有底层点） | **$2, 3$**（有限非空偏序集必存在极小元！） |
| **极大元** | $\neg \exists x \in X (x \neq b \land b \preceq x)$ | 往上走再无连线（所有顶层点） | **$12, 18$**（有限非空偏序集必存在极大元！） |
| **最小元** | $\forall x \in X (a \preceq x)$ | 从它出发能一路向上走到**每一个**点 | **无**！（底层的 $2$ 走不到 $3$，$3$ 走不到 $2,4$；一旦极小元不止一个，最小元必不存在！） |
| **最大元** | $\forall x \in X (x \preceq b)$ | **每一个**点都能一路向上汇合到它 | **无**！（顶层有 $12, 18$ 两个山头，故最大元不存在！） |

（注：反过来，在无穷偏序集里，“极小元唯一”**并不能**推出它是最小元！例如在 $\mathbb{N} \cup \{\dots, -3, -2, -1\}$ 上把 $0$ 单独拉出来与负整数不可比，则 $0$ 是唯一的极小元，但负整数无限下降且不大于等于 $0$，仍无最小元。只有在**有限偏序集**中，唯一的极小元才必是最小元。）

再看子集 $B \subseteq X$ 在母集 $X$ 中的四个“界”（**特别注意：上界、下界、上确界、下确界在全集 $X$ 里找，可以属于 $B$，也可以不属于 $B$！**）：

- **上界**：$u \in X$ 满足 $\forall b \in B (b \preceq u)$（站在 $B$ 所有元素的头顶上方）；
- **上确界（最小上界 $\sup B$）**：$B$ 的**全体上界所构成子集的最小元**（若全体上界没有最小元，哪怕有极小元，上确界也不存在！）；
- **下界**：$l \in X$ 满足 $\forall b \in B (l \preceq b)$（垫在 $B$ 所有元素的脚底下）；
- **下确界（最大下界 $\inf B$）**：$B$ 的**全体下界所构成子集的最大元**。

在同一张图 $X = \{2, 3, 4, 6, 12, 18\}$ 上对比三个不同子集 $B$，所有边界情况一览无余：

1. 取 **$B_1 = \{2, 3\}$**：
   - 上界：能同时被 $2$ 和 $3$ 整除的 $X$ 中元素有 **$6, 12, 18$**；在这些上界 $\{6, 12, 18\}$ 里，$6 \mid 12$ 且 $6 \mid 18$，$6$ 是最小元，故**上确界为 $6$**（不在 $B_1$ 内！）；
   - 下界：$X$ 里没有 $1$，找不到同时整除 $2$ 和 $3$ 的元素 $\implies$ **无下界，也无下确界**。
2. 取 **$B_2 = \{4, 6\}$**：
   - 上界：能同时被 $4$ 和 $6$ 整除的只有 **$12$** $\implies$ **上确界为 $12$**；
   - 下界：能同时整除 $4$ 和 $6$ 的只有 **$2$** $\implies$ **下确界为 $2$**。
3. 取 **蝴蝶结偏序集**（底层 $a, b$ 都连向顶层 $c, d$，即 $a \prec c, a \prec d, b \prec c, b \prec d$，中间无交叉点）：
   - 此时子集 $B = \{a, b\}$ 的上界集合是 $\{c, d\}$。但是 **$c$ 和 $d$ 互不可比**，上界集 $\{c, d\}$ 有两个极小元却**没有最小元**！所以此时 $B$ **有上界（$c, d$），但没有上确界**！

**思考与小练 4**：给定集合 $A = \{1, 2, 3, 4, 6, 8, 12, 24\}$ 上的整除偏序关系 $\langle A, \mid \rangle$（教材第六章习题 18）。
(1) 说明哈斯图的分层连边结构，求整个偏序集 $A$ 的极小元、最小元、极大元、最大元；
(2) 求子集 $B_1 = \{4, 6, 8\}$ 和 $B_2 = \{2, 3, 6\}$ 在 $A$ 中的所有上界、下界、上确界和下确界。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：按素因数幂次和（$1 \to 2,3 \to 4,6 \to 8,12 \to 24$）分层写出直接覆盖边，整除偏序集里两个数的下确界和上确界往往与最大公约数 $\gcd$、最小公倍数 $\operatorname{lcm}$ 是否落在 $A$ 内紧密相关！

**完整解答**：

**(1) 哈斯图结构与全局极值**：

- 分 5 层由下至上连边：
  - 第 1 层：$\{1\}$，向上连 $2, 3$；
  - 第 2 层：$\{2, 3\}$，其中 $2$ 向上连 $4, 6$，$3$ 向上连 $6$；
  - 第 3 层：$\{4, 6\}$，其中 $4$ 向上连 $8, 12$，$6$ 向上连 $12$；
  - 第 4 层：$\{8, 12\}$，$8$ 和 $12$ 均向上连 $24$；
  - 第 5 层：$\{24\}$。
- 全局极值：因为 $1$ 整除 $A$ 中一切数，所有数又都整除 $24$，所以：
  - **极小元 = 最小元 = $1$**；
  - **极大元 = 最大元 = $24$**。

**(2) 子集的界与确界**：

- 对 **$B_1 = \{4, 6, 8\}$**：
  - 上界：需被 $\operatorname{lcm}(4, 6, 8) = 24$ 整除，在 $A$ 中只有 **$24$** $\implies$ **上确界为 $24$**；
  - 下界：需整除 $\gcd(4, 6, 8) = 2$，在 $A$ 中有 **$1, 2$**；因为 $1 \mid 2$，下界集的最大元为 $2$ $\implies$ **下确界为 $2$**。
- 对 **$B_2 = \{2, 3, 6\}$**：
  - 上界：需同时被 $2, 3, 6$ 整除（即 $6$ 的倍数），在 $A$ 中有 **$6, 12, 24$**；其中最小元为 $6$ $\implies$ **上确界为 $6$**（注意 $6 \in B_2$ 本身就是 $B_2$ 的最大元，当子集自身有最大元时，其上确界必等于该最大元！）；
  - 下界：需同时整除 $2, 3, 6$，在 $A$ 中只有 **$1$** $\implies$ **下确界为 $1$**。

**易错提醒**：只有在“$A$ 对 $\gcd$ 和 $\operatorname{lcm}$ 封闭”（例如 $24$ 的**全体**正因子集合，此时构成格）时，上确界才直接等于 $\operatorname{lcm}$；如果题目故意从 $A$ 中挖掉了 $6$ 或 $24$（如正文例题挖掉了 $1$ 和 $36$），千万不能不查元素是否在 $A$ 里就直接写 $\operatorname{lcm}$！

</details>
