---
title: "第 3 讲 · 线性组合、基、坐标与秩"
description: "把线性方程组翻译成向量组合语言，讲透线性无关、向量组等价、极大线性无关组回取原列的算法，以及基变换与坐标变换公式为何反向相乘。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

在上一讲里，我们一直把矩阵 $A$ 横着看——每一行是一个限制条件（方程）。现在我们把视角旋转 $90^\circ$，把 $A = (\boldsymbol{\alpha}_1,\ \boldsymbol{\alpha}_2,\ \dots,\ \boldsymbol{\alpha}_n)$ **竖着按列拆开**，原本的矩阵方程 $A\boldsymbol{x} = \boldsymbol{b}$ 瞬间变成了另一副模样：

$$
x_1\boldsymbol{\alpha}_1 + x_2\boldsymbol{\alpha}_2 + \cdots + x_n\boldsymbol{\alpha}_n = \boldsymbol{b}.
$$

这一变，代数消元立刻有了鲜活的动作含义：手里有 $n$ 个基础积木向量 $\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_n$，能不能按某种比例 $x_1,\dots,x_n$ 拼出目标向量 $\boldsymbol{b}$？如果能拼出来，配方是不是唯一的？这堆积木里有没有多余的废料？线性组合、线性无关、极大无关组、秩、基与坐标，全都是围绕这几个问题长出来的概念。

## 一、线性组合、线性表出与向量组等价

### 1. 线性表出就是非齐次方程组有解

设 $\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_s$ 是数域 $F$（如有理数域 $\mathbb{Q}$、实数域 $\mathbb{R}$ 或复数域 $\mathbb{C}$，即含 $0,1$ 且对加减乘除封闭的数集）上的 $n$ 维向量。形如 $k_1\boldsymbol{\alpha}_1 + \cdots + k_s\boldsymbol{\alpha}_s$ 的表达式称为向量组的一个**线性组合**；所有线性组合构成的集合称为该向量组的**张成空间**（生成子空间），记作 $L(\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_s)$ 或 $\operatorname{span}\{\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_s\}$。

如果存在一组数 $k_1,\dots,k_s$ 使得 $\boldsymbol{\beta} = k_1\boldsymbol{\alpha}_1 + \cdots + k_s\boldsymbol{\alpha}_s$，就称向量 $\boldsymbol{\beta}$ **可由向量组 $\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_s$ 线性表出**。对照上一讲的增广矩阵秩判据，语言翻译一步到位：

$$
\boldsymbol{\beta}\text{ 可由 }\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_s\text{ 线性表出} \iff A\boldsymbol{x}=\boldsymbol{\beta}\text{ 有解} \iff r(\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_s) = r(\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_s,\boldsymbol{\beta}).
$$

### 2. 向量组之间的线性表出与等价

从“单个向量”推广到“一组向量”：若向量组 $(B): \boldsymbol{\beta}_1,\dots,\boldsymbol{\beta}_t$ 中的每一个向量都能由向量组 $(A): \boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_s$ 线性表出，把每一列的组合系数拼成一个 $s\times t$ 系数矩阵 $C$，就写成极其整洁的矩阵等式 $B = AC$。它在增广矩阵上的充要条件是同时求解 $t$ 个同系数矩阵的方程组 $[A \mid B]$ 均无矛盾行，即 $r(A) = r([A \mid B])$。

如果向量组 $(A)$ 与向量组 $(B)$ **能够互相线性表出**，就称这两个向量组**等价**（满足反身性、对称性、传递性）。从几何上看，两个向量组等价，当且仅当**它们张成的是完全同一个子空间**：$\operatorname{span}(A) = \operatorname{span}(B)$，在秩上的充要条件是双等号

$$
(A)\text{ 与 }(B)\text{ 等价} \iff r(A) = r(B) = r([A \mid B]).
$$

这里必须敲响期末判断题的头号警钟：**“两个向量组的秩相等”绝不等于“两个向量组等价”**！
比如在三维空间 $\mathbb{R}^3$ 里，向量组 $(A): (1,0,0)^T$ 的秩是 $1$（张成 $x$ 轴），向量组 $(B): (0,1,0)^T$ 的秩也是 $1$（张成 $y$ 轴），但 $x$ 轴和 $y$ 轴根本不是同一条直线，谁也表不出谁！只有当**已知 $(B)$ 可由 $(A)$ 线性表出（保证了 $r([A\mid B])=r(A)$），同时又满足 $r(A)=r(B)$** 时，两边才真正等价（2025 秋期中证明大题第五题考的就是这条定理）。另外，等价的两个向量组所含**向量的个数可以不同**，例如 $\{(1,0)^T, (2,0)^T\}$ 与 $\{(1,0)^T\}$ 等价。

## 二、线性相关与线性无关：到底有没有冗余向量

### 1. 本质定义与齐次方程转化

给你三个三维向量 $\boldsymbol{\alpha}_1=(1,0,0)^T$，$\boldsymbol{\alpha}_2=(0,1,0)^T$，$\boldsymbol{\alpha}_3=(2,3,0)^T$。前两个向量已经张满了整个 $xOy$ 平面，第三个向量 $\boldsymbol{\alpha}_3 = 2\boldsymbol{\alpha}_1 + 3\boldsymbol{\alpha}_2$ 根本没有开拓出 $z$ 方向的新维度，完全是前两个拼出来的“冗余复读机”。

移项写成 $2\boldsymbol{\alpha}_1 + 3\boldsymbol{\alpha}_2 - 1\boldsymbol{\alpha}_3 = \boldsymbol{0}$，我们就抓住了冗余的代数特征——**不用把系数全取 $0$，就能让它们互相抵消成零向量**！

- **线性相关**：存在**不全为零**的数 $k_1,\dots,k_s$，使得 $k_1\boldsymbol{\alpha}_1 + \cdots + k_s\boldsymbol{\alpha}_s = \boldsymbol{0}$；
- **线性无关**：只有当 $k_1 = k_2 = \cdots = k_s = 0$ 时，等式 $k_1\boldsymbol{\alpha}_1 + \cdots + k_s\boldsymbol{\alpha}_s = \boldsymbol{0}$ 才成立。

把向量按列排成矩阵 $A = (\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_s)$，判定立即化归为第 2 讲的齐次方程组：

$$
\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_s\text{ 线性无关} \iff A\boldsymbol{x} = \boldsymbol{0}\text{ 只有零解} \iff r(A) = s\text{（列满秩）}.
$$

$$
\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_s\text{ 线性相关} \iff A\boldsymbol{x} = \boldsymbol{0}\text{ 有非零解} \iff r(A) < s.
$$

特别地，当向量个数 $s$ 恰好等于维数 $n$（$A$ 为 $n$ 阶方阵）时，线性无关等价于 $\det(A) \neq 0$；当**向量个数超过维数（$s > n$，例如在 $\mathbb{R}^3$ 里任取 $4$ 个向量）**时，因为 $r(A) \le n < s$，**必定线性相关**！

### 2. 五条必考相关性定理与唯一表出桥接

围绕“有没有冗余”，下面五条结论是选择题和证明题的常客：

1. **相关表出定理**：向量组 $\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_s\ (s\ge 2)$ 线性相关的充要条件是其中**至少有一个**向量可由其余 $s-1$ 个向量线性表出。（注意：只能保证“存在某一个”，**不能说每一个**都能由其余表出！例如 $\boldsymbol{\alpha}_1=(1,0)^T,\ \boldsymbol{\alpha}_2=(2,0)^T,\ \boldsymbol{\alpha}_3=(0,1)^T$ 整体相关，但 $\boldsymbol{\alpha}_3$ 绝不能由前两个表出。）
2. **局部与整体**：部分组相关 $\implies$ 整体组必相关（含零向量的向量组必相关）；逆否命题：**整体组无关 $\implies$ 它的任意非空部分组必无关**。
3. **维度截断与延拓**：若一列短向量线性无关，在每个向量末尾添上新分量变成更长的向量，**添长后依然线性无关**（因为原方程组已迫使 $k_i=0$，多加几个方程更只有零解）；反之，若长向量组线性相关，截短后依然线性相关。
4. **添加向量唯一表示定理（高频母题）**：若 $\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_r$ 线性无关，而添上 $\boldsymbol{\beta}$ 后 $\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_r,\boldsymbol{\beta}$ 线性相关，则 **$\boldsymbol{\beta}$ 必可由 $\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_r$ 线性表出，且表示方式唯一**。
   为什么一定能除过去？在 $k_1\boldsymbol{\alpha}_1+\cdots+k_r\boldsymbol{\alpha}_r+k\boldsymbol{\beta}=\boldsymbol{0}$（系数不全为零）中，假如 $k=0$，剩下的 $k_1,\dots,k_r$ 就必须不全为零，这与 $\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_r$ 线性无关矛盾！所以 **$k$ 绝对不可能等于 $0$**，放心同除以 $-k$ 就表出了 $\boldsymbol{\beta}$。

5. **以少表多必相关（秩的核心压制不等式）**：若线性无关向量组 $(I): \boldsymbol{\beta}_1,\dots,\boldsymbol{\beta}_s$ 可由向量组 $(II): \boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_t$ 线性表出，则必有 **$s \le t$**！换句话说，$t$ 个向量无论怎么组合，最多只能撑起 $t$ 个独立方向，如果你硬拿它们造出了多于 $t$ 个向量，造出来的这批向量必定线性相关。

### 3. 抽象向量组线性无关证明的固定三步法

考试遇到“已知 $\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_n$ 线性无关，判断或证明由它们组合出的新向量组 $\boldsymbol{\beta}_1,\dots,\boldsymbol{\beta}_n$ 是否线性无关”时，**永远不要用文字绕圈子**，按固定三步写：

1. **设零组合**：设存在常数 $k_1,\dots,k_n$ 使得 $k_1\boldsymbol{\beta}_1 + \cdots + k_n\boldsymbol{\beta}_n = \boldsymbol{0}$（或利用矩阵写法：写出 $\boldsymbol{B} = \boldsymbol{A}C$，于是 $\boldsymbol{B}\boldsymbol{k}=\boldsymbol{0} \iff \boldsymbol{A}(C\boldsymbol{k})=\boldsymbol{0}$）；
2. **用原组无关消去 $\boldsymbol{A}$**：因为 $\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_n$ 线性无关（$\boldsymbol{A}\boldsymbol{y}=\boldsymbol{0}$ 只有零解），直接剥掉外层的 $\boldsymbol{A}$，化归为数字系数矩阵方程 **$C\boldsymbol{k} = \boldsymbol{0}$**；
3. **算系数矩阵 $C$ 的秩或行列式**：若 $C$ 为方阵且 $\det(C) \neq 0$（或一般情形 $r(C) = s$），则 $\boldsymbol{k} = \boldsymbol{0}$，新向量组线性无关；若 $\det(C) = 0$，则新向量组线性相关！

举个一眼看穿的例子（2021 秋期末真题）：设 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4$ 线性无关，问 $\boldsymbol{\beta}_1=\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2,\ \boldsymbol{\beta}_2=\boldsymbol{\alpha}_2+\boldsymbol{\alpha}_3,\ \boldsymbol{\beta}_3=\boldsymbol{\alpha}_3+\boldsymbol{\alpha}_4,\ \boldsymbol{\beta}_4=\boldsymbol{\alpha}_4+\boldsymbol{\alpha}_1$ 是否线性无关？
写出 $(\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3,\boldsymbol{\beta}_4) = (\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4) C$，其中

$$
C = \begin{pmatrix}
1 & 0 & 0 & 1 \\
1 & 1 & 0 & 0 \\
0 & 1 & 1 & 0 \\
0 & 0 & 1 & 1
\end{pmatrix}, \qquad \det(C) = 1\cdot 1 + (-1)^{4+1}\cdot 1\cdot 1 = 1 - 1 = 0!
$$

（事实上 $\boldsymbol{\beta}_1 - \boldsymbol{\beta}_2 + \boldsymbol{\beta}_3 - \boldsymbol{\beta}_4 = \boldsymbol{0}$。）偶数个首尾循环相加行列式为 $0$（线性相关），奇数个首尾循环相加（比如 $3$ 个）行列式为 $1+1=2\neq 0$（线性无关），用 $C$ 一算永不出错。

**思考与小练 1**（2024 秋期末真题）：设向量 $\boldsymbol{\beta}$ 可由向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\dots,\boldsymbol{\alpha}_m$ 线性表示，但**不能**由向量组 $(I): \boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\dots,\boldsymbol{\alpha}_{m-1}$ 线性表示。记向量组 $(II): \boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\dots,\boldsymbol{\alpha}_{m-1},\boldsymbol{\beta}$，试判断 $\boldsymbol{\alpha}_m$ 能否由 $(I)$ 线性表示？能否由 $(II)$ 线性表示？并严格证明你的结论。（提示：把 $\boldsymbol{\beta}$ 用 $\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_m$ 表出的等式写出来，盯住 $\boldsymbol{\alpha}_m$ 前面的系数 $k_m$ 能不能等于 $0$。）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：题设没有假定 $\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_{m-1}$ 线性无关，不能乱套无关条件，但“$\boldsymbol{\beta}$ 不能由前 $m-1$ 个表出”这一否定条件直接锁死了组合式里 $\boldsymbol{\alpha}_m$ 的系数非零，反过来用反证法也能看穿 $\boldsymbol{\alpha}_m$ 与 $(I)$ 的关系。

**完整解答**：

结论：**$\boldsymbol{\alpha}_m$ 不能由 $(I)$ 线性表示，但可由 $(II)$ 线性表示**。证明如下：

**（1）证 $\boldsymbol{\alpha}_m$ 不能由 $(I)$ 线性表示（反证法）**：

由已知存在实数 $k_1,\dots,k_{m-1},k_m$，使得

$$
\boldsymbol{\beta} = k_1\boldsymbol{\alpha}_1 + \cdots + k_{m-1}\boldsymbol{\alpha}_{m-1} + k_m\boldsymbol{\alpha}_m.
$$

假设 $\boldsymbol{\alpha}_m$ 能由 $(I)$ 线性表示，即 $\boldsymbol{\alpha}_m = c_1\boldsymbol{\alpha}_1 + \cdots + c_{m-1}\boldsymbol{\alpha}_{m-1}$，将其代入上式消去 $\boldsymbol{\alpha}_m$，得

$$
\boldsymbol{\beta} = (k_1 + k_mc_1)\boldsymbol{\alpha}_1 + \cdots + (k_{m-1} + k_mc_{m-1})\boldsymbol{\alpha}_{m-1},
$$

这意味着 $\boldsymbol{\beta}$ 可由 $(I)$ 线性表示，与题设矛盾！故 $\boldsymbol{\alpha}_m$ 不能由 $(I)$ 线性表示。

**（2）证 $\boldsymbol{\alpha}_m$ 可由 $(II)$ 线性表示**：

回到等式 $\boldsymbol{\beta} = k_1\boldsymbol{\alpha}_1 + \cdots + k_{m-1}\boldsymbol{\alpha}_{m-1} + k_m\boldsymbol{\alpha}_m$。若 $k_m = 0$，则该式直接退化为 $\boldsymbol{\beta} = k_1\boldsymbol{\alpha}_1 + \cdots + k_{m-1}\boldsymbol{\alpha}_{m-1}$，再次与“$\boldsymbol{\beta}$ 不能由 $(I)$ 线性表示”矛盾！
因此必有 **$k_m \neq 0$**。将等式移项并两边同除以 $k_m$，即得

$$
\boldsymbol{\alpha}_m = -\frac{k_1}{k_m}\boldsymbol{\alpha}_1 - \cdots - \frac{k_{m-1}}{k_m}\boldsymbol{\alpha}_{m-1} + \frac{1}{k_m}\boldsymbol{\beta},
$$

故 $\boldsymbol{\alpha}_m$ 可由向量组 $(II)$ 线性表示。

**易错提醒**：证明“不能线性表出”这类否定命题时，正面说不清楚就果断用**反证法**（设它能表出，代入传导推出矛盾）；而要把一个向量从组合等式里单独解出来，在两边同除它的系数之前，**必须先写出两句话证明该系数不等于 $0$**，否则在阅卷中必扣逻辑分。

</details>

## 三、极大线性无关组与秩：为什么必须回原矩阵取列

### 1. 极大线性无关组与向量组的秩

面对一堆有冗余的向量组 $S = \{\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_s\}$（不全为零），我们想挑出一批“骨干代表”——称为**极大线性无关组**，它满足两条：

1. 这批骨干向量自己**线性无关**（内部零冗余）；
2. 原向量组 $S$ 里的每一个向量都能由这批骨干线性表出（外部零遗漏，即骨干组与原向量组 $S$ 等价）。

一个向量组的极大线性无关组通常不唯一（比如共线的 $(1,0)^T$ 和 $(2,0)^T$ 选谁当代表都行），但利用刚才的“以少表多必相关”定理（两组极大无关组能互相线性表出，设个数分别为 $r_1, r_2$，则 $r_1 \le r_2$ 且 $r_2 \le r_1 \implies r_1 = r_2$），**同一个向量组的所有极大线性无关组所含向量的个数完全相同**！这个不变量就称为**向量组的秩**，记作 $\operatorname{rank}(S)$ 或 $r(\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_s)$（规定全零向量组的秩为 $0$）。

### 2. 初等行变换求极大无关组的底层原理与标准流程

给定几个具体的列向量 $\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_s$，怎么在考场上一次性算出它的秩、挑出一组极大线性无关组、并且把其余冗余向量全部用极大无关组精确表出来？

**核心算法只有一句话：把列向量按列排成矩阵 $A = (\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_s)$，只做初等行变换化为简化行阶梯形 RREF $R = (\boldsymbol{r}_1,\dots,\boldsymbol{r}_s)$，主元所在的列号回原矩阵 $A$ 挑出来的原向量就是极大无关组，且 RREF 非主元列上的数字原封不动就是组合系数！**

很多初学者背下了这句口诀，却不明白：**行变换明明把每一列的数字全都改得面目全非了，凭什么 $R$ 里的列关系和原矩阵 $A$ 里的列关系一模一样？**

我们用上一讲的同解定理两行就拆穿它：因为 $R$ 是由 $A$ 只做初等行变换得来的，齐次方程组 $A\boldsymbol{x} = \boldsymbol{0}$ 与 $R\boldsymbol{x} = \boldsymbol{0}$ **拥有完全相同的解集**！把两个方程组按列展开对照：

$$
x_1\boldsymbol{\alpha}_1 + x_2\boldsymbol{\alpha}_2 + \cdots + x_s\boldsymbol{\alpha}_s = \boldsymbol{0} \iff x_1\boldsymbol{r}_1 + x_2\boldsymbol{r}_2 + \cdots + x_s\boldsymbol{r}_s = \boldsymbol{0}.
$$

看到了吗？任何一组能让 $R$ 的某几列凑出零向量的系数 $(x_1,\dots,x_s)$，放回原矩阵 $A$ 里**用完全相同的系数**也分毫不差地凑出零向量！

### 3. 完整算例与致命反例对比

求下列 4 维列向量组的秩、一个极大线性无关组，并将其余向量用极大无关组线性表示：

$$
\boldsymbol{\alpha}_1 = \begin{pmatrix} 1 \\ 2 \\ -1 \\ 1 \end{pmatrix}, \quad
\boldsymbol{\alpha}_2 = \begin{pmatrix} 2 \\ 4 \\ -2 \\ 2 \end{pmatrix}, \quad
\boldsymbol{\alpha}_3 = \begin{pmatrix} 1 \\ 3 \\ 0 \\ 2 \end{pmatrix}, \quad
\boldsymbol{\alpha}_4 = \begin{pmatrix} 3 \\ 7 \\ -2 \\ 4 \end{pmatrix}.
$$

拼成矩阵 $A = (\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4)$，**只做初等行变换**化为 RREF：

$$
A = \begin{pmatrix}
1 & 2 & 1 & 3 \\
2 & 4 & 3 & 7 \\
-1 & -2 & 0 & -2 \\
1 & 2 & 2 & 4
\end{pmatrix}
\xrightarrow[R_3+R_1,\ R_4-R_1]{R_2-2R_1}
\begin{pmatrix}
1 & 2 & 1 & 3 \\
0 & 0 & 1 & 1 \\
0 & 0 & 1 & 1 \\
0 & 0 & 1 & 1
\end{pmatrix}
\xrightarrow[R_3-R_2,\ R_4-R_2]{R_1-R_2}
\begin{pmatrix}
1 & 2 & 0 & 2 \\
0 & 0 & 1 & 1 \\
0 & 0 & 0 & 0 \\
0 & 0 & 0 & 0
\end{pmatrix} = R.
$$

直接从 $R$ 读出全部结果：

1. **向量组的秩**：非零行共 $2$ 行，故 $r(\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4) = 2$；
2. **极大线性无关组**：主元落在**第 $1$ 列和第 $3$ 列**，回到**原矩阵 $A$** 取出第 $1, 3$ 列，得极大线性无关组为 $\boldsymbol{\alpha}_1, \boldsymbol{\alpha}_3$；
3. **其余向量的线性表出**：在 $R$ 中，第 $1, 3$ 列是标准单位向量 $\boldsymbol{e}_1=(1,0,0,0)^T$ 和 $\boldsymbol{e}_2=(0,1,0,0)^T$，第 $2$ 列是 $(2,0,0,0)^T = 2\boldsymbol{e}_1 + 0\boldsymbol{e}_2$，第 $4$ 列是 $(2,1,0,0)^T = 2\boldsymbol{e}_1 + 1\boldsymbol{e}_2$。由列关系完全保持不变，原向量直接照抄系数（**注意这里不用变号**，因为 $\boldsymbol{r}_4 = 2\boldsymbol{r}_1 + \boldsymbol{r}_3$ 已经在等号两边了！）：

$$
\boldsymbol{\alpha}_2 = 2\boldsymbol{\alpha}_1, \qquad \boldsymbol{\alpha}_4 = 2\boldsymbol{\alpha}_1 + \boldsymbol{\alpha}_3.
$$

心算验一下：$2(1,2,-1,1)^T + (1,3,0,2)^T = (3,7,-2,4)^T = \boldsymbol{\alpha}_4$，分毫不差！

**致命反例警告**：

- 如果你图省事，直接把 RREF 里的主元列 $(1,0,0,0)^T, (0,1,0,0)^T$ 抄下来当成原向量组的极大无关组，就全错了——原向量的第 3、4 分量根本不全是 $0$，$(1,0,0,0)^T$ 压根不在 $\operatorname{span}\{\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_4\}$ 里！**行变换保的是列与列之间的比例配方，不保列向量本身的子空间位置**。
- 如果题目给的是**行向量**，也不要做列变换，统一转置竖写成列向量按同一套流程做行变换，脑子只记一套肌肉记忆最不容易乱。

**思考与小练 2**：设三维空间中的四个向量为 $\boldsymbol{\alpha}_1=(1,-1,2)^T$，$\boldsymbol{\alpha}_2=(2,-1,5)^T$，$\boldsymbol{\alpha}_3=(-1,2,-1)^T$，$\boldsymbol{\alpha}_4=(3,0,9)^T$。求该向量组的秩与一个极大线性无关组，并将其余向量用该极大线性无关组线性表出。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：按列拼成 $3\times 4$ 矩阵，全程只做初等行变换化到简化行阶梯形 RREF，定位主元列号回原矩阵取列，再直接读取非主元列的纵向数字作为表出系数。

**完整解答**：

构造矩阵 $A=(\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4)$ 并做初等行变换：

$$
A = \begin{pmatrix}
1 & 2 & -1 & 3 \\
-1 & -1 & 2 & 0 \\
2 & 5 & -1 & 9
\end{pmatrix}
\xrightarrow[R_3 - 2R_1]{R_2 + R_1}
\begin{pmatrix}
1 & 2 & -1 & 3 \\
0 & 1 & 1 & 3 \\
0 & 1 & 1 & 3
\end{pmatrix}
\xrightarrow[R_1 - 2R_2]{R_3 - R_2}
\begin{pmatrix}
1 & 0 & -3 & -3 \\
0 & 1 & 1 & 3 \\
0 & 0 & 0 & 0
\end{pmatrix}.
$$

1. 非零行数为 $2$，故向量组的秩为 $r = 2$；
2. 主元位于第 $1, 2$ 列，回原矩阵取列，得 $\boldsymbol{\alpha}_1, \boldsymbol{\alpha}_2$ 为一个极大线性无关组；
3. 由 RREF 第 $3$ 列 $(-3,1,0)^T$ 与第 $4$ 列 $(-3,3,0)^T$，直接读出线性表出式：

$$
\boldsymbol{\alpha}_3 = -3\boldsymbol{\alpha}_1 + \boldsymbol{\alpha}_2, \qquad \boldsymbol{\alpha}_4 = -3\boldsymbol{\alpha}_1 + 3\boldsymbol{\alpha}_2.
$$

（验算：$-3(1,-1,2)^T + (2,-1,5)^T = (-1,2,-1)^T = \boldsymbol{\alpha}_3$；$-3(1,-1,2)^T + 3(2,-1,5)^T = (3,0,9)^T = \boldsymbol{\alpha}_4$，完全正确。）

**易错提醒**：区分清楚“读极大无关组表出系数”与第 2 讲“读齐次方程组基础解系”的符号差异：表出式是 $\boldsymbol{\alpha}_3 = -3\boldsymbol{\alpha}_1 + \boldsymbol{\alpha}_2$（不用变号），移到同一边就变成 $-3\boldsymbol{\alpha}_1 + \boldsymbol{\alpha}_2 - \boldsymbol{\alpha}_3 = \boldsymbol{0}$，即基础解系向量 $(-3, 1, -1, 0)^T$ 或 $(3, -1, 1, 0)^T$（移项变号）。两者说的其实是同一个等式！

</details>

## 四、基、坐标与过渡矩阵：为什么两个公式“反着乘”

### 1. 基、维数与坐标

把“极大线性无关组”放到整个线性空间 $V$ 上，就得到了**基（Basis）**的定义：若向量组 $\boldsymbol{\varepsilon}_1,\dots,\boldsymbol{\varepsilon}_n \in V$ 既**线性无关**，又能**线性表出 $V$ 中任意向量**，就称它是 $V$ 的一组基；基所含向量的个数 $n$ 称为空间 $V$ 的**维数**，记作 $\dim V = n$。

在 $n$ 维线性空间 $V$ 里，**只要确认了维数是 $n$，任意 $n$ 个线性无关的向量就自动构成 $V$ 的一组基**（不用再去验证生成性，因为任取 $\boldsymbol{v}\in V$，这 $n+1$ 个向量必相关，由唯一添加定理立得 $\boldsymbol{v}$ 可被这 $n$ 个基向量唯一线性表出）。展开式

$$
\boldsymbol{v} = x_1\boldsymbol{\varepsilon}_1 + x_2\boldsymbol{\varepsilon}_2 + \cdots + x_n\boldsymbol{\varepsilon}_n = (\boldsymbol{\varepsilon}_1,\dots,\boldsymbol{\varepsilon}_n)\begin{pmatrix} x_1 \\ \vdots \\ x_n \end{pmatrix}
$$

中的有序系数列 $\boldsymbol{x} = (x_1,x_2,\dots,x_n)^T$ 就称为向量 $\boldsymbol{v}$ 在基 $\boldsymbol{\varepsilon}_1,\dots,\boldsymbol{\varepsilon}_n$ 下的**坐标**。

注意：即使面对的不是普通列向量，而是 $2\times 2$ 矩阵空间 $\mathbb{R}^{2\times 2}$ 或多项式空间 $\mathbb{R}[x]_2$，求坐标也完全一回事！例如在 2024 秋期末填空题中，已知 $E_1=\begin{pmatrix}1&0\\0&0\end{pmatrix},\ E_2=\begin{pmatrix}1&0\\1&0\end{pmatrix},\ E_3=\begin{pmatrix}1&1\\0&0\end{pmatrix},\ E_4=\begin{pmatrix}1&0\\0&1\end{pmatrix}$ 是 $\mathbb{R}^{2\times 2}$ 的一组基，求 $M=\begin{pmatrix}1&2\\0&3\end{pmatrix}$ 在该基下的坐标：直接设 $M = x_1E_1 + x_2E_2 + x_3E_3 + x_4E_4 = \begin{pmatrix}x_1+x_2+x_3 & x_3\\ x_2 & x_4\end{pmatrix}$，逐个位置对照元素得 $x_3=2,\ x_2=0,\ x_4=3,\ x_1=1-0-2=-1$，坐标就是 $(-1, 0, 2, 3)^T$。

### 2. 过渡矩阵与坐标变换：为什么新基右乘 $P$，坐标却左乘 $P^{-1}$

在同一个空间 $V$ 中，从旧基 $(\boldsymbol{\varepsilon}_1,\dots,\boldsymbol{\varepsilon}_n)$ 换到新基 $(\boldsymbol{\eta}_1,\dots,\boldsymbol{\eta}_n)$，把每个新基向量 $\boldsymbol{\eta}_j$ 在旧基下的坐标列排成第 $j$ 列，就拼成了一个 $n$ 阶矩阵 $P$：

$$
(\boldsymbol{\eta}_1,\ \boldsymbol{\eta}_2,\ \dots,\ \boldsymbol{\eta}_n) = (\boldsymbol{\varepsilon}_1,\ \boldsymbol{\varepsilon}_2,\ \dots,\ \boldsymbol{\varepsilon}_n) P.
$$

这个矩阵 $P$ 称为从旧基 $\{\boldsymbol{\varepsilon}_i\}$ 到新基 $\{\boldsymbol{\eta}_i\}$ 的**过渡矩阵**（由于新基线性无关，$P$ **必然是可逆矩阵**）。

现在问题来了：空间里站着同一个客观不动的向量 $\boldsymbol{v}$，它在旧基下的坐标是 $\boldsymbol{x}$，在新基下的坐标是 $\boldsymbol{y}$。既然基是 $\text{新基} = \text{旧基} \cdot P$，为什么坐标不是 $\boldsymbol{y} = P\boldsymbol{x}$，反而是反过来的？

先想一个生活直觉：同一根木棍长 $2$ 米（旧基单位是 $1$ 米，旧坐标 $x=2$），现在你把尺子的刻度单位拉长成原来的 $2$ 倍（新基 $= \text{旧基}\times 2$，即 $P=2$，每格代表 $2$ 米），再用新尺子去量同一根木棍，读数（新坐标 $y$）变成了 $1$！**尺子乘以 $P$ 变大，坐标读数必须乘以 $P^{-1}$ 缩小，两者乘起来才能抵消回原来那根木棍**。

写成矩阵推导更是只有一行等式，考场上花三秒钟现推永远不会写反：

$$
\boldsymbol{v} = (\boldsymbol{\varepsilon}_1,\dots,\boldsymbol{\varepsilon}_n)\boldsymbol{x} = (\boldsymbol{\eta}_1,\dots,\boldsymbol{\eta}_n)\boldsymbol{y} = (\boldsymbol{\varepsilon}_1,\dots,\boldsymbol{\varepsilon}_n)P\boldsymbol{y}.
$$

因为向量在旧基下的坐标表示是唯一的，对比左右两端的系数列，立刻同时拿到两个方向的**坐标变换公式**：

$$
\boldsymbol{x} = P\boldsymbol{y} \qquad \Longleftrightarrow \qquad \boldsymbol{y} = P^{-1}\boldsymbol{x}.
$$

**实战速算技巧：怎么快速求 $\mathbb{R}^n$ 中一般旧基 $A=(\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_n)$ 到一般新基 $B=(\boldsymbol{\beta}_1,\dots,\boldsymbol{\beta}_n)$ 的过渡矩阵 $P$？**
由定义 $B = AP$，左乘 $A^{-1}$ 即得 $P = A^{-1}B$！因此根本不用单独求 $A^{-1}$，直接把两个基拼成 $n\times 2n$ 矩阵 $[A \mid B]$ 做初等行变换，当左半边化成单位阵 $I$ 时，右半边自动就是过渡矩阵 $P$：

$$
[A \mid B] \xrightarrow{\text{初等行变换}} [I \mid A^{-1}B] = [I \mid P].
$$

### 3. 顺藤摸瓜：线性变换在不同基下的矩阵 $B = P^{-1}AP$

既然向量换基满足 $\boldsymbol{x} = P\boldsymbol{y}$，那空间上的一个**线性变换** $\mathcal{A}: V \to V$（满足 $\mathcal{A}(\boldsymbol{u}+\boldsymbol{v})=\mathcal{A}(\boldsymbol{u})+\mathcal{A}(\boldsymbol{v})$ 且 $\mathcal{A}(k\boldsymbol{u})=k\mathcal{A}(\boldsymbol{u})$）在换基时矩阵怎么变？

规定线性变换 $\mathcal{A}$ 在基 $\{\boldsymbol{\varepsilon}_i\}$ 下的矩阵 $A$ 由像的坐标按列排成：

$$
(\mathcal{A}(\boldsymbol{\varepsilon}_1),\dots,\mathcal{A}(\boldsymbol{\varepsilon}_n)) = (\boldsymbol{\varepsilon}_1,\dots,\boldsymbol{\varepsilon}_n) A.
$$

此时若 $\boldsymbol{v}$ 的坐标为 $\boldsymbol{x}$，则变换后向量 $\mathcal{A}(\boldsymbol{v})$ 的坐标就是 $A\boldsymbol{x}$。现在换用新基 $(\boldsymbol{\eta}_1,\dots,\boldsymbol{\eta}_n) = (\boldsymbol{\varepsilon}_1,\dots,\boldsymbol{\varepsilon}_n)P$，利用 $\mathcal{A}$ 保持线性组合直接往下算：

$$
\begin{aligned}
(\mathcal{A}(\boldsymbol{\eta}_1),\dots,\mathcal{A}(\boldsymbol{\eta}_n)) &= \mathcal{A}\bigl((\boldsymbol{\varepsilon}_1,\dots,\boldsymbol{\varepsilon}_n)P\bigr) = (\mathcal{A}(\boldsymbol{\varepsilon}_1),\dots,\mathcal{A}(\boldsymbol{\varepsilon}_n)) P \\
&= (\boldsymbol{\varepsilon}_1,\dots,\boldsymbol{\varepsilon}_n) AP = (\boldsymbol{\eta}_1,\dots,\boldsymbol{\eta}_n) P^{-1}AP.
\end{aligned}
$$

于是 $\mathcal{A}$ 在新基下的矩阵 $B = P^{-1}AP$！这就是第 8 讲“相似矩阵”的真正几何出身：两个矩阵相似，说的就是它们其实是**同一个线性变换在两组不同基下的化身**。

**思考与小练 3**（融合 2022/2024 秋期末真题）：
（1）在 $\mathbb{R}^2$ 中，求从旧基 $\boldsymbol{\alpha}_1=(1,1)^T,\ \boldsymbol{\alpha}_2=(1,2)^T$ 到新基 $\boldsymbol{\beta}_1=(1,2)^T,\ \boldsymbol{\beta}_2=(3,4)^T$ 的过渡矩阵 $P$，并求向量 $\boldsymbol{v}=(4,5)^T$ 在这两组基下的坐标 $\boldsymbol{x}$ 与 $\boldsymbol{y}$；
（2）设三维线性空间 $V$ 的线性变换 $\mathcal{A}$ 在基 $\boldsymbol{\varepsilon}_1,\boldsymbol{\varepsilon}_2,\boldsymbol{\varepsilon}_3$ 下的矩阵为 $A = (a_{ij})_{3\times 3}$，求 $\mathcal{A}$ 在新基 $\boldsymbol{\eta}_1 = \boldsymbol{\varepsilon}_1 + \boldsymbol{\varepsilon}_2,\ \boldsymbol{\eta}_2 = \boldsymbol{\varepsilon}_2,\ \boldsymbol{\eta}_3 = \boldsymbol{\varepsilon}_3$ 下的矩阵 $B$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第（1）问直接拼成 $[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2 \mid \boldsymbol{\beta}_1,\boldsymbol{\beta}_2 \mid \boldsymbol{v}]$ 做一次行变换，能同时拿到过渡矩阵 $P$ 和旧坐标 $\boldsymbol{x}$！第（2）问写出 $(\boldsymbol{\eta}_1,\boldsymbol{\eta}_2,\boldsymbol{\eta}_3)=(\boldsymbol{\varepsilon}_1,\boldsymbol{\varepsilon}_2,\boldsymbol{\varepsilon}_3)P$ 读出上三角初等矩阵 $P$，再算 $P^{-1}AP$（等价于对 $A$ 做一次初等行变换加一次初等列变换）。

**完整解答**：

（1）把旧基 $A$、新基 $B$ 和向量 $\boldsymbol{v}$ 并排拼在一起做初等行变换：

$$
[A \mid B \mid \boldsymbol{v}] = \left[\begin{array}{cc|cc|c}
1 & 1 & 1 & 3 & 4 \\
1 & 2 & 2 & 4 & 5
\end{array}\right]
\xrightarrow{R_2 - R_1}
\left[\begin{array}{cc|cc|c}
1 & 1 & 1 & 3 & 4 \\
0 & 1 & 1 & 1 & 1
\end{array}\right]
\xrightarrow{R_1 - R_2}
\left[\begin{array}{cc|cc|c}
1 & 0 & 0 & 2 & 3 \\
0 & 1 & 1 & 1 & 1
\end{array}\right].
$$

直接从后两栏读出：

- 过渡矩阵 $P = A^{-1}B = \begin{pmatrix} 0 & 2 \\ 1 & 1 \end{pmatrix}$；
- $\boldsymbol{v}$ 在旧基下的坐标 $\boldsymbol{x} = A^{-1}\boldsymbol{v} = \begin{pmatrix} 3 \\ 1 \end{pmatrix}$（验算：$3(1,1)^T + 1(1,2)^T = (4,5)^T$）。

再由坐标变换公式 $\boldsymbol{y} = P^{-1}\boldsymbol{x}$，二阶矩阵求逆得 $P^{-1} = -\dfrac{1}{2}\begin{pmatrix} 1 & -2 \\ -1 & 0 \end{pmatrix} = \begin{pmatrix} -\frac{1}{2} & 1 \\ \frac{1}{2} & 0 \end{pmatrix}$，故新坐标为

$$
\boldsymbol{y} = \begin{pmatrix} -\frac{1}{2} & 1 \\ \frac{1}{2} & 0 \end{pmatrix}\begin{pmatrix} 3 \\ 1 \end{pmatrix} = \begin{pmatrix} -\frac{1}{2} \\ \frac{3}{2} \end{pmatrix}.
$$

（验算：$-\frac{1}{2}(1,2)^T + \frac{3}{2}(3,4)^T = (4,5)^T$，完全吻合！）

（2）将新基按列用旧基表出：

$$
(\boldsymbol{\eta}_1,\boldsymbol{\eta}_2,\boldsymbol{\eta}_3) = (\boldsymbol{\varepsilon}_1+\boldsymbol{\varepsilon}_2,\ \boldsymbol{\varepsilon}_2,\ \boldsymbol{\varepsilon}_3) = (\boldsymbol{\varepsilon}_1,\boldsymbol{\varepsilon}_2,\boldsymbol{\varepsilon}_3)\begin{pmatrix} 1 & 0 & 0 \\ 1 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix},
$$

故过渡矩阵为 $P = \begin{pmatrix} 1 & 0 & 0 \\ 1 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$，其逆矩阵只需将倍加元变号：$P^{-1} = \begin{pmatrix} 1 & 0 & 0 \\ -1 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$。

于是 $\mathcal{A}$ 在新基下的矩阵为

$$
\begin{aligned}
B = P^{-1}AP &= \begin{pmatrix} 1 & 0 & 0 \\ -1 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}
\begin{pmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{pmatrix}
\begin{pmatrix} 1 & 0 & 0 \\ 1 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix} \\[6pt]
&= \begin{pmatrix}
a_{11} + a_{12} & a_{12} & a_{13} \\
(a_{21}-a_{11}) + (a_{22}-a_{12}) & a_{22}-a_{12} & a_{23}-a_{13} \\
a_{31} + a_{32} & a_{32} & a_{33}
\end{pmatrix}.
\end{aligned}
$$

**易错提醒**：写过渡矩阵 $P$ 时，**每一个新基向量在旧基下的坐标是竖着填成 $P$ 的一列，而不是横着填成一行**！很多同学在 $\boldsymbol{\eta}_1 = \boldsymbol{\varepsilon}_1 + \boldsymbol{\varepsilon}_2$ 时顺手把 $1$ 填在 $(1,2)$ 位置，导致 $P$ 被写成了它的转置 $P^T$。写完务必核对等式 $(\boldsymbol{\eta}_1,\boldsymbol{\eta}_2,\boldsymbol{\eta}_3) = (\boldsymbol{\varepsilon}_1,\boldsymbol{\varepsilon}_2,\boldsymbol{\varepsilon}_3)P$ 的第 1 列乘积是否正确。

</details>
