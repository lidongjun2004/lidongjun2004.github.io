---
title: "第 6 讲 · 矩阵运算、逆、初等矩阵与秩不等式"
description: "用列组合、行组合与秩一外积三种视角拆解矩阵乘法，打通初等矩阵、伴随矩阵恒等式链、分块求逆，并系统梳理 Sylvester 与 Frobenius 等矩阵秩不等式的证明抓手。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

如果只把矩阵当成装数字的格子，规定 $(AB)_{ij} = \sum_{k=1}^n a_{ik}b_{kj}$ 就会显得莫名其妙——为什么加法是对应位置相加，乘法偏偏要“左边横着走、右边竖着走”？

在第 3 讲末尾我们已经看到了真相：矩阵的本质是**线性变换**。设 $\boldsymbol{y} = B\boldsymbol{x}$ 做第一次变换，$\boldsymbol{z} = A\boldsymbol{y}$ 接着做第二次变换，把 $\boldsymbol{y}$ 代进去复合起来就是 $\boldsymbol{z} = A(B\boldsymbol{x}) = (AB)\boldsymbol{x}$。只有把 $A_{m\times n}$ 的列数与 $B_{n\times p}$ 的行数对上（内维相等留外维，结果是 $m\times p$），两次变换才能严丝合缝地接力下去。一旦站在“变换与分块切片”的高度看矩阵，整章的初等矩阵、伴随矩阵、分块求逆和秩不等式全都会变成顺理成章的推论。

## 一、矩阵乘法的三种整体视角与高次幂求法

### 1. 跳出单格计算：列视角、行视角与秩一外积视角

设 $A$ 为 $m\times n$ 矩阵，$B$ 为 $n\times p$ 矩阵。除了传统的“第 $i$ 行点乘第 $j$ 列”算单个元素外，做证明题和结构化计算必须熟练切换以下**三种整体切片视角**：

**视角 1：右按列切（列组合视角）**。设 $B = (\boldsymbol{b}_1,\ \boldsymbol{b}_2,\ \dots,\ \boldsymbol{b}_p)$，则

$$
AB = A(\boldsymbol{b}_1,\ \boldsymbol{b}_2,\ \dots,\ \boldsymbol{b}_p) = (A\boldsymbol{b}_1,\ A\boldsymbol{b}_2,\ \dots,\ A\boldsymbol{b}_p).
$$

每一列 $A\boldsymbol{b}_j$ 都是用 $\boldsymbol{b}_j$ 当配方系数对 **$A$ 的各列做线性组合**！结论脱口而出：$AB$ 的所有列向量都能由 $A$ 的列向量线性表出，故列秩 $r(AB) \le r(A)$。

**视角 2：左按行切（行组合视角）**。设 $A$ 的各行为 $\boldsymbol{\alpha}_1^T, \dots, \boldsymbol{\alpha}_m^T$，则 $AB$ 的第 $i$ 行 $\boldsymbol{\alpha}_i^T B$ 是用 $\boldsymbol{\alpha}_i^T$ 当系数对 **$B$ 的各行做线性组合**！同样立得行秩 $r(AB) \le r(B)$。

**视角 3：左按列切、右按行切（秩一外积展开视角）**。把 $A = (\boldsymbol{c}_1,\dots,\boldsymbol{c}_n)$ 切成 $n$ 列，把 $B = \begin{pmatrix}\boldsymbol{r}_1^T\\\vdots\\\boldsymbol{r}_n^T\end{pmatrix}$ 切成 $n$ 行，则 $AB$ 等于 $n$ 个**秩至多为 $1$ 的列乘行矩阵**之和：

$$
AB = \boldsymbol{c}_1\boldsymbol{r}_1^T + \boldsymbol{c}_2\boldsymbol{r}_2^T + \cdots + \boldsymbol{c}_n\boldsymbol{r}_n^T.
$$

### 2. 考场求方阵高次幂 $A^k$ 的两大初等武器

期末试卷几乎每年都有一道求 $A^{2024}$ 或 $A^n$ 的计算题。除了第 8 讲的相似对角化之外，有两类高频矩阵根本不用求特征向量，直接靠乘法结合律和二项式就能秒杀：

- **武器一：秩一矩阵“结合律缩内积”法**

若非零方阵 $A$ 的各行（各列）成比例，即 $r(A)=1$，它必可拆成一个列向量 $\boldsymbol{u}$ 乘一个行向量 $\boldsymbol{v}^T$：$A = \boldsymbol{u}\boldsymbol{v}^T$。记实数标量 $c = \boldsymbol{v}^T\boldsymbol{u} = \operatorname{tr}(A)$（恰好等于 $A$ 主对角线元素之和！），利用乘法结合律把括号往中间挪：

$$
A^2 = (\boldsymbol{u}\boldsymbol{v}^T)(\boldsymbol{u}\boldsymbol{v}^T) = \boldsymbol{u}(\boldsymbol{v}^T\boldsymbol{u})\boldsymbol{v}^T = c(\boldsymbol{u}\boldsymbol{v}^T) = cA \implies A^k = c^{k-1}A \quad (k \ge 1).
$$

例如 2021 秋期末真题：求 $A = \begin{pmatrix}1&1&1\\2&2&2\\3&3&3\end{pmatrix}^{2021}$。直接拆成 $\boldsymbol{u}=(1,2,3)^T,\ \boldsymbol{v}^T=(1,1,1)$，标量 $c = \operatorname{tr}(A) = 1+2+3 = 6$，一行写出 $A^{2021} = 6^{2020}A$！
（再延展一步：若是形如 $(A + dI)^k$ 且 $r(A)=1$，也只需用二项式展开结合 $A^m = c^{m-1}A$ 求和即可。）

- **武器二：对角加幂零分裂（二项式截断法）**

注意一般矩阵 $A,B$ **不可交换**，所以 $(A+B)^k$ **不能**随便套二项式定理！但单位阵的倍数 $aI$ 与任何矩阵 $N$ 都可交换（$(aI)N = N(aI)$）。如果能把矩阵拆成 $A = aI + N$，其中 $N$ 是严格上（下）三角矩阵（对 $3$ 阶严格上三角阵必有 **$N^3 = O$**！），二项式展开到前两三项就全部归零截断了！
看 2023 秋期中 10 分解答题：求 $A = \begin{pmatrix}1&1&1\\0&1&1\\0&0&1\end{pmatrix}^n$。
拆成 $A = I + N$，其中 $N = \begin{pmatrix}0&1&1\\0&0&1\\0&0&0\end{pmatrix}$。心算幂次：

$$
N^2 = \begin{pmatrix}0&0&1\\0&0&0\\0&0&0\end{pmatrix}, \qquad N^3 = O \implies N^m = O \ (m \ge 3).
$$

因 $I$ 与 $N$ 可交换，对任意正整数 $n$（约定 $\binom{1}{2}=0$）直接展开：

$$
A^n = (I + N)^n = I + \binom{n}{1}N + \binom{n}{2}N^2 = \begin{pmatrix}1&0&0\\0&1&0\\0&0&1\end{pmatrix} + n\begin{pmatrix}0&1&1\\0&0&1\\0&0&0\end{pmatrix} + \frac{n(n-1)}{2}\begin{pmatrix}0&0&1\\0&0&0\\0&0&0\end{pmatrix} = \begin{pmatrix} 1 & n & \frac{n(n+1)}{2} \\ 0 & 1 & n \\ 0 & 0 & 1 \end{pmatrix}.
$$

代入 $n=1, 2$ 验算右上角：$\frac{1\times 2}{2}=1$，$\frac{2\times 3}{2}=3$（手算 $A^2$ 右上角也是 $1+1+1=3$），稳稳满分。

### 3. 矩阵运算的三条铁律与特殊矩阵性质

1. **乘法不可交换、有零因子、不可随意消去**：
   - 一般 $AB \neq BA$，因此 $(A+B)(A-B) = A^2 - AB + BA - B^2$，只有当 $AB=BA$ 时才等于 $A^2-B^2$；（推论：与**所有** $n$ 阶方阵都可交换的矩阵只能是数量矩阵 $kI$，而不仅仅是单位阵 $I$！2021 期末判断第 5 题陷阱。）
   - $AB = O$ **推不出** $A = O$ 或 $B = O$；$AB = AC$ 且 $A\neq O$ 也**推不出** $B = C$——只有当 $A$ 可逆（或 $A$ 列满秩，左乘伪逆消去；对称地，若 $BC=O$ 且 $C$ 行满秩，则 $B=O$）时才能消去；
   - $(AB)^k \neq A^kB^k$，但首尾重排结合律很好用：$(AB)^k = A(BA)^{k-1}B$！
2. **转置、对称与反对称矩阵**：
   - 穿脱衣法则：$(AB)^T = B^TA^T$；若 $A,B$ 均为同阶对称阵（$A^T=A,\ B^T=B$），则 $(AB)^T = B^TA^T = BA$，故 **$AB$ 仍为对称矩阵 $\iff AB = BA$**！
   - 若 $A$ 为**反对称矩阵**（$A^T = -A$），则主对角元全为 $0$（$a_{ii}=-a_{ii}\implies a_{ii}=0$）；当阶数 $n$ 为奇数时，$|A|=|A^T|=|-A|=(-1)^n|A|=-|A| \implies |A|=0$；且对任意 $n$ 维列向量 $\boldsymbol{x}$，标量 $s = \boldsymbol{x}^TA\boldsymbol{x}$ 满足 $s = s^T = \boldsymbol{x}^TA^T\boldsymbol{x} = -\boldsymbol{x}^TA\boldsymbol{x} = -s \implies \boldsymbol{x}^TA\boldsymbol{x} \equiv 0$！
3. **方阵的迹**：$\operatorname{tr}(A) = \sum_{i=1}^n a_{ii}$ 满足线性性，且只要 $AB$ 与 $BA$ 都有定义（哪怕 $A$ 是 $m\times n$、$B$ 是 $n\times m$），恒有 **$\operatorname{tr}(AB) = \operatorname{tr}(BA)$**（展开两边都是 $\sum_{i,k} a_{ik}b_{ki}$）。

## 二、初等矩阵、逆矩阵与伴随矩阵恒等式链

### 1. 初等矩阵：为什么左乘是行变换、右乘是列变换

对单位矩阵 $I$ 只做**一次**初等变换得到的矩阵称为**初等矩阵**，共三类（记号以北航课件为准）：

- $E(i,j)$：对调 $I$ 的第 $i,j$ 行（也是对调第 $i,j$ 列），满足 $\det E(i,j) = -1$，$E(i,j)^{-1} = E(i,j)$；
- $E(i(k))\ (k\neq 0)$：第 $i$ 行乘以非零数 $k$，满足 $\det E(i(k)) = k$，$E(i(k))^{-1} = E(i(1/k))$；
- $E(i,j(k))$：将第 $j$ 行的 $k$ 倍加到第 $i$ 行（即在 $(i,j)$ 位置多出一个 $k$；**注意同时它也等于把第 $i$ 列的 $k$ 倍加到第 $j$ 列**！），满足 $\det E(i,j(k)) = 1$，$E(i,j(k))^{-1} = E(i,j(-k))$。

回想刚才的“行组合视角”和“列组合视角”：左乘 $EA$ 是拿 $E$ 的行去组合 $A$ 的各行，所以**左乘初等矩阵等于对 $A$ 做同一次初等行变换**；右乘 $AE$ 是拿 $E$ 的列去组合 $A$ 的各列，所以**右乘初等矩阵等于对 $A$ 做同一次初等列变换**（口诀：**左行右列**）。

需要注意先后顺序：若先对 $A$ 做行变换 $E_1$，再做行变换 $E_2$，是从左边一层层往外包，结果是 $E_2(E_1A) = E_2E_1A$；若做列变换 $F_1$ 后再做列变换 $F_2$，则是往右边一层层追加，结果是 $(AF_1)F_2 = AF_1F_2$！

### 2. 可逆性、矩阵方程与伴随矩阵 $A^*$ 全家桶

对于 $n$ 阶方阵 $A$，若存在方阵 $B$ 使 $AB = BA = I$，则称 $A$ 可逆，记 $B = A^{-1}$。（重要简化定理：**对方阵而言，单侧逆自动就是双侧逆**！只要验证了 $AB = I$，因为 $|A||B|=1\implies |A|\neq 0$，左乘 $A^{-1}$ 右乘 $A$ 就自动推出 $BA = I$！由此若 $ABCD = I$，把 $A$ 视作一个整体、$BCD$ 视作它的右逆，立刻翻转得 $BCDA = I$！）

**考场防扣分红线**：

1. 在证明或计算中写下 $A^{-1}$ 之前，**必须先验证并写明 $\det(A) \neq 0$（或证明 $A$ 可逆）**；
2. 解矩阵方程如 $AX = A + 2X$（2023 秋期末计算题）时，移项提公因式**绝不能写成 $(A - 2)X = A$**（矩阵减实数无意义！），必须补上单位阵写成 **$(A - 2I)X = A$**，算出 $|A-2I|\neq 0$ 后再用初等行变换 $[A-2I \mid A] \xrightarrow{\text{行变换}} [I \mid (A-2I)^{-1}A]$ 一口算出 $X$；若是右乘方程 $XA = B$，两边取转置化成 $A^TX^T = B^T$ 用同一套行变换求 $X^T$ 最不容易出错。

再看每年必考的**伴随矩阵 $A^*$**：把 $A$ 每个元素的代数余子式 $A_{ij}$ 算出来后，**先转置再排阵**（第 $i$ 行第 $j$ 列放的是 **$A_{ji}$** 而不是 $A_{ij}$！）：

$$
A^* = \begin{pmatrix}
A_{11} & A_{21} & \cdots & A_{n1} \\
A_{12} & A_{22} & \cdots & A_{n2} \\
\vdots & \vdots & & \vdots \\
A_{1n} & A_{2n} & \cdots & A_{nn}
\end{pmatrix}.
$$

正因为放的是转置后的 $A_{ji}$，用第 5 讲的异行代数余子式乘积和为零公式一乘，就得到了**对一切 $n$ 阶方阵（哪怕 $|A|=0$ 不可逆！）无条件恒成立的母公式**：

$$
A A^* = A^* A = |A| I.
$$

考场上所有关于 $A^*$ 的变态嵌套题，全都不需要死背，当场拿 $A^* = |A|A^{-1}$（当 $|A|\neq 0$ 时；若 $|A|=0$ 可用极限扰动或秩讨论验证）三秒钟现推（下设 $n \ge 2$）：

- **行列式**：$AA^* = |A|I$ 两边取行列式得 $|A||A^*| = |A|^n \implies$ **$|A^*| = |A|^{n-1}$**（对 $|A|=0$ 也成立：此时 $A^*$ 不可逆故 $|A^*|=0=0^{n-1}$）；
- **数乘伴随（高频大坑！）**：当 $k\neq 0, |A|\neq 0$ 时，$(kA)^* = |kA|(kA)^{-1} = (k^n|A|)\cdot(k^{-1}A^{-1}) = k^{n-1}(|A|A^{-1}) =$ **$k^{n-1}A^*$**！（每个 $n-1$ 阶余子式只提出 $k^{n-1}$，千万别写成 $k^n A^*$！）；
- **逆、转置与乘积**：$(A^T)^* = (A^*)^T$；可逆时 $(A^*)^{-1} = (A^{-1})^* = \dfrac{1}{|A|}A$，且 $(AB)^* = B^*A^*$（顺序同样反转）；
- **二次伴随**：当 $|A|\neq 0$ 时，$(A^*)^* = |A^*|(A^*)^{-1} = |A|^{n-1} \cdot \left(\dfrac{1}{|A|}A\right) =$ **$|A|^{n-2}A$**！（特别留意：当 **$n = 2$** 时指数 $n-2=0$，不论 $|A|$ 等不等于 $0$ 恒有 $(A^*)^* = A$；当 $n \ge 3$ 且 $|A|=0$ 时，因 $r(A^*)\le 1 \le n-2$，故 $(A^*)^* = O = 0^{n-2}A$，因此 $(A^*)^* = |A|^{n-2}A$ 对 $n\ge 3$ 的一切方阵恒成立！）
- **伴随矩阵的秩 $\operatorname{rank}(A^*)$ 三段铁律**：

$$
\operatorname{rank}(A^*) = \begin{cases}
n, & \operatorname{rank}(A) = n, \\
1, & \operatorname{rank}(A) = n - 1, \\
0, & \operatorname{rank}(A) \le n - 2.
\end{cases}
$$

为什么 $r(A) = n - 1$ 时 $r(A^*)$ 精准等于 $1$？两头夹逼即可：一方面，$r(A) = n - 1$ 意味着 $A$ 中至少有一个 $n-1$ 阶子式不为 $0$，即 $A^*$ 至少有一个元素非零，故 $r(A^*) \ge 1$；另一方面，此时 $|A| = 0$，母公式变成 **$AA^* = O$**，由下文即将证明的零乘积秩不等式 $r(A) + r(A^*) \le n$，代入 $r(A)=n-1$ 得 $r(A^*) \le 1$！上下一夹，$r(A^*) = 1$！而当 $r(A)\le n-2$ 时所有 $n-1$ 阶子式全为 $0$，$A^*=O$，秩自然为 $0$。

**思考与小练 1**（融合 2023 秋期末与 2025 秋期中真题）：
（1）设 $A = \begin{pmatrix}0&3&3\\1&1&0\\-1&2&3\end{pmatrix}$，且矩阵 $X$ 满足 $AX = A + 2X$，求矩阵 $X$；
（2）设 $A$ 是 $3$ 阶可逆矩阵且 $|A| = \dfrac{1}{4}$，求行列式 $|(2A)^*|$ 的值；若另有 $3$ 阶矩阵 $B = \begin{pmatrix}2&2&3\\1&1&2\\3&2&1\end{pmatrix}$，求 $(B^*)^*$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第（1）问先移项写成 $(A-2I)X = A$，拼成 $[A-2I \mid A]$ 做初等行变换，既能验证左半块可化为单位阵（即可逆），又能同步在右半块读出 $X$；第（2）问注意 $n=3$，套用 $(kA)^* = k^{n-1}A^*$ 后再取 $3$ 阶行列式，千万分清两次指数分别是 $n-1$ 还是 $n$！

**完整解答**：

（1）将原方程移项整理为 $(A - 2I)X = A$，其中 $A - 2I = \begin{pmatrix}-2&3&3\\1&-1&0\\-1&2&1\end{pmatrix}$。构造增广矩阵 $[A-2I \mid A]$ 做初等行变换：

$$
\begin{aligned}
[A-2I \mid A] &= \left[\begin{array}{ccc|ccc}
-2 & 3 & 3 & 0 & 3 & 3 \\
1 & -1 & 0 & 1 & 1 & 0 \\
-1 & 2 & 1 & -1 & 2 & 3
\end{array}\right]
\xrightarrow{R_1 \leftrightarrow R_2}
\left[\begin{array}{ccc|ccc}
1 & -1 & 0 & 1 & 1 & 0 \\
-2 & 3 & 3 & 0 & 3 & 3 \\
-1 & 2 & 1 & -1 & 2 & 3
\end{array}\right] \\[6pt]
&\xrightarrow[R_3 + R_1]{R_2 + 2R_1}
\left[\begin{array}{ccc|ccc}
1 & -1 & 0 & 1 & 1 & 0 \\
0 & 1 & 3 & 2 & 5 & 3 \\
0 & 1 & 1 & 0 & 3 & 3
\end{array}\right]
\xrightarrow[R_3 - R_2]{R_1 + R_2}
\left[\begin{array}{ccc|ccc}
1 & 0 & 3 & 3 & 6 & 3 \\
0 & 1 & 3 & 2 & 5 & 3 \\
0 & 0 & -2 & -2 & -2 & 0
\end{array}\right] \\[6pt]
&\xrightarrow{-\frac{1}{2}R_3}
\left[\begin{array}{ccc|ccc}
1 & 0 & 3 & 3 & 6 & 3 \\
0 & 1 & 3 & 2 & 5 & 3 \\
0 & 0 & 1 & 1 & 1 & 0
\end{array}\right]
\xrightarrow[R_2 - 3R_3]{R_1 - 3R_3}
\left[\begin{array}{ccc|ccc}
1 & 0 & 0 & 0 & 3 & 3 \\
0 & 1 & 0 & -1 & 2 & 3 \\
0 & 0 & 1 & 1 & 1 & 0
\end{array}\right].
\end{aligned}
$$

左半块成功化为 $I$，说明 $A-2I$ 可逆，且右半块给出唯一解

$$
X = (A - 2I)^{-1}A = \begin{pmatrix} 0 & 3 & 3 \\ -1 & 2 & 3 \\ 1 & 1 & 0 \end{pmatrix}.
$$

（快速验算：检查 $AX - 2X$ 的第一行：$A$ 第一行 $(0,3,3)$ 乘 $X$ 得 $(0, 9, 9)$，减去 $2(0,3,3)$ 恰好得 $(0,3,3)$，即 $A$ 的第一行，准确无误！）

（2）对于 $3$ 阶方阵 $A$，可以直接把 $(2A)$ 视作整体套用 $|M^*| = |M|^{3-1} = |M|^2$：

$$
|(2A)^*| = |2A|^2 = (2^3 |A|)^2 = \left(8 \times \frac{1}{4}\right)^2 = 2^2 = 4.
$$

（若分步算：$(2A)^* = 2^{3-1}A^* = 4A^*$，再取 $3$ 阶行列式得 $|4A^*| = 4^3 |A^*| = 64 |A|^2 = 64 \times \frac{1}{16} = 4$，结果一致，但把 $2A$ 看作整体先套 $|M^*|=|M|^{n-1}$ 明显更不容易算错指数！）

对于 $3$ 阶矩阵 $B$，应用公式 $(B^*)^* = |B|^{3-2}B = |B|B$。先算 $|B|$（$R_1 - 2R_2$）：

$$
|B| = \begin{vmatrix} 2&2&3\\1&1&2\\3&2&1 \end{vmatrix} = \begin{vmatrix} 0&0&-1\\1&1&2\\3&2&1 \end{vmatrix} = (-1)\cdot(-1)^{1+3}\begin{vmatrix} 1&1\\3&2 \end{vmatrix} = -1\cdot(2-3) = 1.
$$

故 $(B^*)^* = 1 \cdot B = \begin{pmatrix} 2&2&3\\1&1&2\\3&2&1 \end{pmatrix}$。

**易错提醒**：算 $|(kA)^*|$ 时，整体法 $|(kA)^*| = |kA|^{n-1} = (k^n|A|)^{n-1} = k^{n(n-1)}|A|^{n-1}$ 比先拆 $(kA)^*$ 少拐一道弯，强烈推荐考场优先用整体法。

</details>

## 三、分块矩阵求逆规律

当一个 $4\times 4$ 或更高阶矩阵由规整的 $2\times 2$ 子块和零块拼成时，直接硬做行变换太慢，用**分块矩阵求逆**两步就能写出结果（下设方阵子块 $A, B$ 均可逆）：

### 1. 主对角与副对角分块（切记副对角上下对调）

主对角分块直接逐块求逆：$\begin{pmatrix} A & O \\ O & B \end{pmatrix}^{-1} = \begin{pmatrix} A^{-1} & O \\ O & B^{-1} \end{pmatrix}$；而**副对角分块求逆后上下两块位置必须对调**：

$$
\begin{pmatrix} O & A \\ B & O \end{pmatrix}^{-1} = \begin{pmatrix} O & B^{-1} \\ A^{-1} & O \end{pmatrix}.
$$

为什么 $A^{-1}$ 跑到了左下角、$B^{-1}$ 跑到了右上角？乘回去看一眼：$\begin{pmatrix} O & A \\ B & O \end{pmatrix}\begin{pmatrix} O & B^{-1} \\ A^{-1} & O \end{pmatrix} = \begin{pmatrix} AA^{-1} & O \\ O & BB^{-1} \end{pmatrix} = \begin{pmatrix} I & O \\ O & I \end{pmatrix}$！如果你不换位置写成 $\begin{pmatrix} O & A^{-1} \\ B^{-1} & O \end{pmatrix}$，乘出来是 $AB^{-1}$，连尺寸都可能对不上！

### 2. 分块上下三角矩阵（考场三秒待定法）

比如求下三角分块 $M = \begin{pmatrix} A & O \\ C & B \end{pmatrix}$ 的逆。直接设 $M^{-1} = \begin{pmatrix} X & O \\ Y & Z \end{pmatrix}$，由 $MM^{-1} = I$ 乘出来对比三个块：

- 左上块：$AX = I \implies X = A^{-1}$；
- 右下块：$BZ = I \implies Z = B^{-1}$；
- 左下块：$CX + BY = O \implies BY = -CA^{-1} \implies$ **$Y = -B^{-1}CA^{-1}$**！

同理上三角分块：

$$
\begin{pmatrix} A & O \\ C & B \end{pmatrix}^{-1} = \begin{pmatrix} A^{-1} & O \\ -B^{-1}CA^{-1} & B^{-1} \end{pmatrix}, \qquad
\begin{pmatrix} A & C \\ O & B \end{pmatrix}^{-1} = \begin{pmatrix} A^{-1} & -A^{-1}CB^{-1} \\ O & B^{-1} \end{pmatrix}.
$$

配合二阶矩阵口算求逆公式 $\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1} = \dfrac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$（主对调、副变号、除行列式），任何 $4\times 4$ 分块求逆都能在半分钟内搞定。

## 四、矩阵秩的核心等式与不等式全集（含证明抓手）

在矩阵中任取 $k$ 行 $k$ 列交叉处的元素构成的 $k$ 阶行列式称为 $k$ 阶子式；非零子式的最高阶数就是矩阵的秩 $r(A)$，且恒有 **$r(A) = \text{行秩} = \text{列秩}$**。任意 $m\times n$ 矩阵 $A$ 经过初等行、列变换都等价于唯一的**等价标准形** $PAQ = \begin{pmatrix} I_r & O \\ O & O \end{pmatrix}$（同型矩阵 $A$ 与 $B$ 等价 $\iff r(A) = r(B)$）。

期末试卷里的秩不等式选择、判断与压轴证明题，全部浓缩在下面这**八条核心公式及其标准证明抓手**中：

| 编号 | 核心秩等式 / 不等式 | 成立前提与证明核心抓手 |
| --- | --- | --- |
| 1 | $0 \le r(A_{m\times n}) \le \min(m,n)$，$r(A^T) = r(A)$ | 子式阶数不超过行列数；转置不改子式非零性 |
| 2 | 若 $P, Q$ 可逆，则 $r(PAQ) = r(A)$，$r(PA) = r(A) = r(AQ)$ | 可逆阵是初等矩阵乘积，初等行、列变换均不改变秩 |
| 3 | $\lvert r(A)-r(B) \rvert \le r(A\pm B) \le r(A)+r(B)$ | $A+B$ 的列由 $(A\mid B)$ 各列线性表出：$r(A+B) \le r([A\mid B]) \le r(A)+r(B)$ |
| 4 | $r\begin{pmatrix}A&O\\O&B\end{pmatrix} = r(A)+r(B)$，$r\begin{pmatrix}A&C\\O&B\end{pmatrix} \ge r(A)+r(B)$ | 化 $A,B$ 为等价标准形后，用 $I_{r(A)}, I_{r(B)}$ 无法消掉对方主元（但未必能消净 $C$ 右下角） |
| 5 | $r(AB) \le \min\{r(A),\ r(B)\}$（推论：$m>n$ 时 $\det(A_{m\times n}B_{n\times m}) = 0$） | 列组合视角 $r(AB)\le r(A)$，行组合视角 $r(AB)\le r(B)$；$m>n$ 时 $r(AB)\le n < m$ 故不满秩 |
| 6 | **零乘积与 Sylvester 不等式**：对 $A_{m\times n}, B_{n\times p}$，有 $r(AB) \ge r(A)+r(B)-n$；特别地 **$AB = O \implies r(A)+r(B) \le n$** | 见下方“零空间包含抓手”与分块消元证明 |
| 7 | **Frobenius 不等式**：$r(ABC) \ge r(AB) + r(BC) - r(B)$ | 分块矩阵 $\begin{pmatrix}ABC&O\\O&B\end{pmatrix}$ 初等变换化三角分块法 |
| 8 | **实矩阵格拉姆同秩**：对任意**实**矩阵 $A$，$A^TA\boldsymbol{x}=\boldsymbol{0}$ 与 $A\boldsymbol{x}=\boldsymbol{0}$ 同解，故 **$r(A^TA) = r(A) = r(AA^T)$** | 内积长度非负性 $(A\boldsymbol{x})^T(A\boldsymbol{x})=\lVert A\boldsymbol{x}\rVert^2=0\iff A\boldsymbol{x}=\boldsymbol{0}$ |

我们把第 6、7、8 这三条最常出大题的**证明桥接步骤**完整摆在台面上，考场上直接照此书写：

### 抓手 A：三句话证出 $AB = O \implies r(A) + r(B) \le n$

设 $A$ 为 $m\times n$ 矩阵，$B = (\boldsymbol{b}_1,\dots,\boldsymbol{b}_p)$ 为 $n\times p$ 矩阵。

1. 由列组合视角，$AB = (A\boldsymbol{b}_1,\dots,A\boldsymbol{b}_p) = O$ 表明 **$B$ 的每一个列向量 $\boldsymbol{b}_j$ 都是齐次方程组 $A\boldsymbol{x} = \boldsymbol{0}$ 的解**；
2. 因此，$B$ 的列空间 $\operatorname{span}\{\boldsymbol{b}_1,\dots,\boldsymbol{b}_p\}$ 是解空间 $N(A)$ 的子空间；
3. 子空间的维数不超过母空间的维数，结合第 4 讲维数公式 $\dim N(A) = n - r(A)$，立得

$$
r(B) = \dim\operatorname{span}\{\boldsymbol{b}_1,\dots,\boldsymbol{b}_p\} \le \dim N(A) = n - r(A) \implies r(A) + r(B) \le n!
$$

（提醒：这里是小于等于 $\le n$，**不一定取等号**！比如 $A=O, B=O$ 时 $0+0 < n$。）

### 抓手 B：用分块矩阵证明 Frobenius 与 Sylvester 不等式

对尺寸可乘的 $A, B, C$，考察分块对角阵 $\begin{pmatrix} ABC & O \\ O & B \end{pmatrix}$，只做不改变秩的分块初等行、列变换：

$$
r(ABC) + r(B) = r\begin{pmatrix} ABC & O \\ O & B \end{pmatrix}
=
r\begin{pmatrix} ABC & AB \\ O & B \end{pmatrix}
=
r\begin{pmatrix} O & AB \\ -BC & B \end{pmatrix}.
$$

核对这两步合法性：从中间 $\begin{pmatrix} ABC & AB \\ O & B \end{pmatrix}$ 出发，做“第 $1$ 块行减去第 $2$ 块行左乘 $AB$？不对！左乘是 $A$！”——再仔细核对分块乘法尺寸：
在第 $2$ 块行 $(O,\ B)$ 左乘 $A$ 加到第 $1$ 块行！因为 $A\cdot O = O$，$A\cdot B = AB$！所以：

- 对 $\begin{pmatrix} ABC & O \\ O & B \end{pmatrix}$ 做**第 $1$ 块行加上第 $2$ 块行左乘 $A$**，直接变成 $\begin{pmatrix} ABC & AB \\ O & B \end{pmatrix}$！
- 接着做**第 $1$ 块列减去第 $2$ 块列右乘 $C$**，左上角 $ABC - (AB)C = O$，左下角 $O - BC = -BC$，变成 $\begin{pmatrix} O & AB \\ -BC & B \end{pmatrix}$！
- 最后交换第 $1, 2$ 块列化成标准上三角分块 $\begin{pmatrix} AB & O \\ B & -BC \end{pmatrix}$，套用表格第 4 条三角分块秩下界，立得

$$
r(ABC) + r(B) = r\begin{pmatrix} AB & O \\ B & -BC \end{pmatrix} \ge r(AB) + r(-BC) = r(AB) + r(BC)!
$$

移项就是 Frobenius 不等式 $r(ABC) \ge r(AB) + r(BC) - r(B)$！再在其中令中间矩阵 $B = I_n$，一秒钟顺带证完了 **Sylvester 不等式** $r(AC) \ge r(A) + r(C) - n$！

### 抓手 C：实矩阵恒满足 $r(A^TA) = r(A)$ 的内积证法

连续三年期末卷都考了“$A\boldsymbol{x}=\boldsymbol{0}$ 与 $A^TA\boldsymbol{x}=\boldsymbol{0}$ 同解”，它的证明只需双向包含：

- 若 $A\boldsymbol{x} = \boldsymbol{0}$，两边左乘 $A^T$ 立得 $A^TA\boldsymbol{x} = \boldsymbol{0}$；
- 反之，若 $A^TA\boldsymbol{x} = \boldsymbol{0}$，**两边左乘 $\boldsymbol{x}^T$** 凑出实向量自身内积平方和：

$$
\boldsymbol{x}^T A^T A\boldsymbol{x} = 0 \implies (A\boldsymbol{x})^T(A\boldsymbol{x}) = \lVert A\boldsymbol{x} \rVert^2 = y_1^2 + y_2^2 + \cdots + y_m^2 = 0.
$$

因为 $A$ 和 $\boldsymbol{x}$ 都是**实数**，实数平方和等于 $0$ 迫使每一个分量全为 $0$，即 **$A\boldsymbol{x} = \boldsymbol{0}$**！
既然两个 $n$ 元齐次方程组解集完全相同，它们的解空间维数必然相等：$n - r(A^TA) = n - r(A) \implies r(A^TA) = r(A)$；将 $A$ 换成 $A^T$ 同理得 $r(AA^T) = r(A^T) = r(A)$。（注意失效边界：若在复数域上不取共轭，取 $A = \begin{pmatrix}1 & i\end{pmatrix}$，$r(A)=1$，但 $AA^T = (1^2 + i^2) = (0)$，秩直接塌成了 $0$！）

**思考与小练 2**（2024 秋期末选择第 1 题）：已知 $B = \begin{pmatrix}1&2&3\\2&4&t\\3&6&9\end{pmatrix}$，$A$ 为三阶**非零**矩阵，且满足 $AB = O$。试分别讨论 $t = 6$ 与 $t \neq 6$ 时矩阵 $A$ 的秩 $r(A)$ 的可能取值，并指出在哪种情况下 $r(A)$ 的值是唯一确定的。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先由“$A$ 为非零矩阵”锁定下界 $r(A) \ge 1$；再由 $AB = O$ 套用 $r(A) + r(B) \le 3$ 锁定上界 $r(A) \le 3 - r(B)$，用上下界夹逼看哪一边能夹成唯一的常数！

**完整解答**：

因为 $A \neq O$，必有下界 **$r(A) \ge 1$**。又由三阶矩阵满足 $AB = O$，得 **$r(A) + r(B) \le 3$**。
对矩阵 $B$ 做初等行变换求秩（$R_2 - 2R_1,\ R_3 - 3R_1$）：

$$
B = \begin{pmatrix} 1&2&3 \\ 2&4&t \\ 3&6&9 \end{pmatrix} \longrightarrow \begin{pmatrix} 1&2&3 \\ 0&0&t-6 \\ 0&0&0 \end{pmatrix}.
$$

分两种情况讨论：

1. **当 $t = 6$ 时**：$r(B) = 1$，代入秩不等式得 $r(A) \le 3 - 1 = 2$。结合 $r(A) \ge 1$，此时 $r(A)$ **既可能等于 $1$，也可能等于 $2$**（例如取 $A_1=\begin{pmatrix}2&-1&0\\0&0&0\\0&0&0\end{pmatrix}$ 满足 $A_1B=O$ 且秩为 $1$；取 $A_2=\begin{pmatrix}2&-1&0\\3&0&-1\\0&0&0\end{pmatrix}$ 满足 $A_2B=O$ 且秩为 $2$），不能唯一确定；
2. **当 $t \neq 6$ 时**：$r(B) = 2$，代入秩不等式得 $r(A) \le 3 - 2 = 1$。结合下界 $r(A) \ge 1$，夹逼锁死 **$r(A) = 1$**！

因此，**当 $t \neq 6$ 时，$A$ 的秩必唯一等于 $1$**（对应原真题选项 C）。

**易错提醒**：很多同学误把 $AB=O$ 当成等号 $r(A)+r(B)=n$，于是在 $t=6\ (r(B)=1)$ 时误选“$r(A)$ 必为 $2$”。记住 $AB=O$ 给出的永远是**不等式上界** $r(A) \le n - r(B)$，想要锁死定值必须靠另一头の下界（如 $A\neq O \implies r(A)\ge 1$）一起夹逼！

</details>

**思考与小练 3**（秩等式经典必证母题），$A$ 为 $n$ 阶幂等矩阵（即 $A^2 = A$），证明：$r(A) + r(I - A) = n$。（提示：分别从和的秩下界与乘积为零的秩上界两头夹逼！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：证明两个秩相加恰好等于常数 $n$，最省力的套路就是**双向不等式夹逼**：一边用 $A + (I - A) = I$ 拿“和的秩不超过秩的和”证 $\ge n$；另一边用 $A(I - A) = A - A^2 = O$ 拿“零乘积秩不等式”证 $\le n$。

**完整解答**：

**第一步：证下界 $r(A) + r(I - A) \ge n$**

由矩阵和的秩不等式 $r(X + Y) \le r(X) + r(Y)$，注意到 $A + (I - A) = I_n$，有

$$
n = r(I_n) = r\bigl(A + (I - A)\bigr) \le r(A) + r(I - A).
$$

**第二步：证上界 $r(A) + r(I - A) \le n$**

由已知 $A^2 = A$，计算乘积得

$$
A(I - A) = A - A^2 = O.
$$

两个 $n$ 阶方阵相乘为零矩阵，由零乘积秩不等式立得

$$
r(A) + r(I - A) \le n.
$$

综合 1、2 两式夹逼，必有 $r(A) + r(I - A) = n$。

**易错提醒**：把这道题和第 4 讲“思考与小练 3”对照起来看，你会体验到代数与几何打通的快感：在几何上我们刚证过 $V = \operatorname{im}A \oplus \ker A$，而 $\operatorname{im}(I-A)$ 恰好就是 $\ker A$，两边维数相加等于 $n$，在矩阵语言里就是这两行秩不等式的夹逼！同理，若对合矩阵满足 $A^2 = I$（即 $(A+I)(A-I)=O$ 且 $(A+I)-(A-I)=2I$），用一模一样的两头夹逼也能两行证出 $r(I+A) + r(I-A) = n$。

</details>
