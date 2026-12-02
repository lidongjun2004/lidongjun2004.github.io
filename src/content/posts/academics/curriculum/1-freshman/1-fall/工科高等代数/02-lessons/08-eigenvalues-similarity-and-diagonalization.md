---
title: "第 8 讲 · 特征值、相似与对角化"
description: "从不变拉伸方向理解特征值与特征向量，融通三阶特征多项式与三次方程韦达性质、可相似对角化的重数充要判据、Cayley-Hamilton 最小多项式及实对称阵正交对角化完整流程。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

拿一个普通方阵 $A$ 乘在各个方向的向量 $\boldsymbol{x}$ 上，绝大多数向量既被拉长缩短，又被拧歪了方向，看起来一团乱麻。但如果你仔细在空间里转一圈寻找，往往能揪出几条极其特殊的直线方向——落在这些直线上的非零向量 $\boldsymbol{x}$，被 $A$ 作用之后**方向完全不偏转（顶多原地掉头），仅仅长度被乘了一个缩放倍数 $\lambda$**！

一旦找齐了 $n$ 个这样线性无关的“不变主轴方向”，把它们选作空间的新基，原本盘根错节的矩阵变换在新坐标系下瞬间脱胎换骨，变成只在对角线上做独立乘法伸缩的对角矩阵 $\Lambda$。这就是整门课后半段的核心引擎——**特征值与相似对角化**。

## 一、特征值、特征向量与三阶特征方程韦达性质

### 1. 基本定义与两条必守红线

设 $A$ 是 $n$ 阶方阵。如果存在数 $\lambda \in \mathbb{C}$ 和 **$n$ 维非零列向量 $\boldsymbol{x} \neq \boldsymbol{0}$**，使得

$$
A\boldsymbol{x} = \lambda\boldsymbol{x} \quad \Longleftrightarrow \quad (\lambda I - A)\boldsymbol{x} = \boldsymbol{0},
$$

就称 $\lambda$ 为 $A$ 的**特征值**，$\boldsymbol{x}$ 为 $A$ 属于特征值 $\lambda$ 的**特征向量**。

齐次方程组 $(\lambda I - A)\boldsymbol{x} = \boldsymbol{0}$ 有非零解的充要条件是系数行列式等于 $0$，即**特征方程**

$$
f(\lambda) = \det(\lambda I - A) = \begin{vmatrix}
\lambda - a_{11} & -a_{12} & \cdots & -a_{1n} \\
-a_{21} & \lambda - a_{22} & \cdots & -a_{2n} \\
\vdots & \vdots & \ddots & \vdots \\
-a_{n1} & -a_{n2} & \cdots & \lambda - a_{nn}
\end{vmatrix} = 0.
$$

（注：有的教材写 $\det(A - \lambda I) = (-1)^n \det(\lambda I - A) = 0$，两者的根一模一样，手算时统一用哪一种都行，只需盯紧符号别混写！）对求出的某个特征值 $\lambda_0$，齐次方程组 $(\lambda_0 I - A)\boldsymbol{x} = \boldsymbol{0}$ 的全体解空间 $V_{\lambda_0} = N(\lambda_0 I - A)$ 称为属于 $\lambda_0$ 的**特征子空间**。

做题动笔前先锁死两条期末防扣分红线：

1. **特征向量绝不能是零向量 $\boldsymbol{0}$**！特征子空间 $V_{\lambda_0}$ 为了构成子空间把 $\boldsymbol{0}$ 收编了进来，但如果大题问“求属于 $\lambda_0$ 的**全体特征向量**”，算出基础解系 $\boldsymbol{\xi}_1,\dots,\boldsymbol{\xi}_r$ 后，写成 $k_1\boldsymbol{\xi}_1 + \cdots + k_r\boldsymbol{\xi}_r$ 末尾**必须注明“其中 $k_1,\dots,k_r$ 不全为零”**（单重根写 $k\boldsymbol{\xi}\ (k\neq 0)$），漏写 $k\neq 0$ 必扣分；
2. **一个特征向量只能对应唯一一个特征值**（若 $A\boldsymbol{x}=\lambda_1\boldsymbol{x}=\lambda_2\boldsymbol{x}$ 且 $\boldsymbol{x}\neq\boldsymbol{0}$，相减得 $(\lambda_1-\lambda_2)\boldsymbol{x}=\boldsymbol{0}\implies \lambda_1=\lambda_2$），但同一个特征值对应无穷多个特征向量；**属于不同特征值的两个特征向量相加（如 $\boldsymbol{x}_1 + \boldsymbol{x}_2$），不再是 $A$ 的特征向量**！

### 2. 迹与行列式不变量及三阶特征方程（三次方程韦达与消二次项）

在复数域上，$n$ 次特征多项式 $f(\lambda) = \det(\lambda I - A) = (\lambda - \lambda_1)(\lambda - \lambda_2)\cdots(\lambda - \lambda_n)$ 计重数恰有 $n$ 个根。把左边按行列式定义展开对比 $\lambda^{n-1}$ 项与常数项（令 $\lambda = 0$ 得 $f(0) = \det(-A) = (-1)^n\det(A)$），立即拿到全书出镜率最高的两条**特征值韦达定理**：

$$
\lambda_1 + \lambda_2 + \cdots + \lambda_n = \operatorname{tr}(A) = \sum_{i=1}^n a_{ii}, \qquad \lambda_1 \lambda_2 \cdots \lambda_n = \det(A).
$$

在考试里，$90\%$ 的手算大题都是 **$3$ 阶方阵**，它的特征方程就是一个**一元三次方程**。把三阶 $\det(\lambda I - A)$ 完整展开，不仅能看清头尾两项，连中间一次项系数的几何身份也一清二楚：

$$
\lambda^3 - \operatorname{tr}(A)\lambda^2 + (M_{11} + M_{22} + M_{33})\lambda - \det(A) = 0,
$$

其中 $M_{ii} = A_{ii}\ (i=1,2,3)$ 是主对角线上三个元素的二阶余子式（代数余子式），它们加起来刚好等于**伴随矩阵的迹 $\operatorname{tr}(A^*)$**！
对照一般一元三次方程 $ax^3 + bx^2 + cx + d = 0\ (a\neq 0)$ 的**三次韦达定理**：

$$
x_1 + x_2 + x_3 = -\frac{b}{a}, \qquad x_1x_2 + x_2x_3 + x_3x_1 = \frac{c}{a}, \qquad x_1x_2x_3 = -\frac{d}{a}.
$$

当常数项 $d \neq 0$（即三根非零，$A$ 可逆）时，拿第二式除以第三式，立刻得到极其好用的**倒数和公式**：

$$
\frac{1}{x_1} + \frac{1}{x_2} + \frac{1}{x_3} = -\frac{c}{d} \quad \Longrightarrow \quad \operatorname{tr}(A^{-1}) = \frac{1}{\lambda_1} + \frac{1}{\lambda_2} + \frac{1}{\lambda_3} = \frac{A_{11}+A_{22}+A_{33}}{\det(A)} = \frac{\operatorname{tr}(A^*)}{\det(A)}.
$$

而对三阶特征值，第二条韦达式直接给出：**$\lambda_1\lambda_2 + \lambda_2\lambda_3 + \lambda_3\lambda_1 = A_{11} + A_{22} + A_{33} = \operatorname{tr}(A^*)$**（哪怕 $|A|=0$ 不可逆也恒成立！）。

**手算三阶特征方程的实战忠告**：

- **首选“观察行和 / 造零提一次因式”，绝不轻易硬爆三次式**！例如看到某两行相减出现公因式 $(\lambda - c)$，或者三行加到第一行提出公因式 $(\lambda - s)$，先在行列式阶段把一次因式 $(\lambda - \lambda_1)$ 提出来，剩下的二阶行列式直接用十字相乘解，十秒钟稳出三个根；
- 如果不小心展开成了裸的一元三次方程 $ax^3+bx^2+cx+d=0$：在代数理论上，卡丹（Cardano）公式的第一步是通过平移代换 **$x = y - \dfrac{b}{3a}$** 消去二次项，化为缺二次项标准型 $y^3 + py + q = 0$ 再求解；但在高代考卷上，题目数字都是精心配好的，直接把常数项 $d$ 的正负整数约数（$\pm 1, \pm 2, \pm 3, \dots$）代入试出一个有理根 $\lambda_1$，再用多项式短除分解成 $(\lambda - \lambda_1)(a\lambda^2 + m\lambda + n) = 0$ 即可。

### 3. 关联矩阵特征值转换速查表与反推陷阱

若已知 $A\boldsymbol{x} = \lambda\boldsymbol{x}\ (\boldsymbol{x}\neq\boldsymbol{0})$，把矩阵换个花样后，特征值和特征向量怎么跟着变？

| 派生矩阵 | 对应的特征值 | 原特征向量 $\boldsymbol{x}$ 是否仍为其对应特征向量 | 备注与反向陷阱提醒 |
| --- | --- | --- | --- |
| $kA\ (k\neq 0)$ | $k\lambda$ | **是**（且逆命题也成立！） | $\boldsymbol{x}$ 是 $2A$ 特征向量 $\iff$ 是 $A$ 特征向量 |
| $A + cI$ | $\lambda + c$ | **是**（且逆命题也成立！） | 判断 $A+cI$ 是否满秩：只需看 $-c$ 是否为 $A$ 的特征值！ |
| $A^k$ 及多项式 $g(A)$ | $\lambda^k$ 及 $g(\lambda)$ | **是**（**但逆命题不成立！**） | 反例：$A=\operatorname{diag}(1,-1)$，$\boldsymbol{v}=(1,1)^T$ 是 $A^2=I$ 的特征向量，但 $A\boldsymbol{v}=(1,-1)^T$ **不是** $A$ 的特征向量！ |
| $A^{-1}$（当 $A$ 可逆） | $\lambda^{-1}$ | **是**（双向成立） | $A\boldsymbol{x}=\lambda\boldsymbol{x} \iff \lambda^{-1}\boldsymbol{x}=A^{-1}\boldsymbol{x}$ |
| $A^*$（当 $A$ 可逆） | $\dfrac{\det(A)}{\lambda}$ | **是**（注意 $A$ 不可逆时逆命题不成立） | 若 $\det(A)=0$ 且 $r(A)\le n-2$，则 $A^*=O$，任意非零向量都是 $A^*$ 特征向量，但未必是 $A$ 的特征向量 |
| $A^T$ | $\lambda$（特征多项式全同） | **否**（一般不同） | $\det(\lambda I - A^T) = \det((\lambda I - A)^T) = \det(\lambda I - A)$，特征值完全相同，但左、右特征向量一般不同 |
| $P^{-1}AP$（相似阵） | $\lambda$（完全相同） | **否**，变为 **$P^{-1}\boldsymbol{x}$**！ | $A\boldsymbol{x}=\lambda\boldsymbol{x} \implies (P^{-1}AP)(P^{-1}\boldsymbol{x}) = \lambda(P^{-1}\boldsymbol{x})$ |

**思考与小练 1**（融合 2024 秋期末选择第 2 题与填空第 7、8 题）：
（1）设三阶矩阵 $A$ 的特征值为 $0, 2, 3$，求其伴随矩阵 $A^*$ 的所有特征值；
（2）设 $1, 2, \dots, n$ 是 $n$ 阶方阵 $B$ 的 $n$ 个特征值，求 $\operatorname{tr}\bigl((n+1)I - B\bigr)$；
（3）设 $\boldsymbol{\alpha}$ 是 $n$ 阶矩阵 $A^*$ 的特征向量，能否断定 $\boldsymbol{\alpha}$ 必是 $A$ 的特征向量？为什么？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第（1）问注意 $A$ 有一个特征值 $0$，故 $|A|=0$，**不能**套可逆公式 $|A|/\lambda$！改用 $r(A)$ 推 $r(A^*)$ 结合刚才讲的三次韦达式 $\operatorname{tr}(A^*) = \lambda_1\lambda_2+\lambda_2\lambda_3+\lambda_3\lambda_1$ 秒杀；第（3）问紧盯 $|A|=0$ 时的退化反例！

**完整解答**：

（1）因为 $A$ 的特征值为 $\lambda_1=0,\ \lambda_2=2,\ \lambda_3=3$，首先 $|A|=0$，不能用 $|A|/\lambda$。
但 $A$ 有两个互异的非零特征值 $2, 3$，至少提供两个线性无关特征向量（加上 $\lambda_1=0$ 的一个，共 $3$ 个特征向量，故 $A$ 可相似对角化于 $\Lambda = \operatorname{diag}(0,2,3)$），因此 $r(A) = r(\Lambda) = 2 = 3 - 1$。
由伴随矩阵秩定理知 $r(A^*) = 1$，结合 $AA^* = |A|I = O$（或由 $P^{-1}AP = \Lambda \implies P^* A^* (P^*)^{-1} = \Lambda^* = \operatorname{diag}(6, 0, 0)$），也可以直接用三次特征多项式一次项韦达公式：

$$
\operatorname{tr}(A^*) = \lambda_1\lambda_2 + \lambda_2\lambda_3 + \lambda_3\lambda_1 = 0\times 2 + 2\times 3 + 3\times 0 = 6.
$$

因为 $r(\Lambda^*)=1$，至少有两个零特征值，故 $A^*$ 的三个特征值为 **$6, 0, 0$**（其中不为零的特征值是 **$6$**）。

（2）矩阵 $(n+1)I - B$ 的 $n$ 个特征值依次为 $(n+1) - k\ (k=1,2,\dots,n)$，其迹等于特征值之和：

$$
\operatorname{tr}\bigl((n+1)I - B\bigr) = \sum_{k=1}^n (n + 1 - k) = n + (n-1) + \cdots + 1 = \frac{n(n+1)}{2}.
$$

（3）**不能断定**！只有当 $A$ 可逆时结论才成立；当 $A$ 不可逆时极易失效。最简反例：取二阶幂零阵 $A = \begin{pmatrix}0&1\\0&0\end{pmatrix}$，其伴随阵为 $A^* = \begin{pmatrix}0&-1\\0&0\end{pmatrix}$？不对，三阶更好：取 $A = \begin{pmatrix}1&0&0\\0&0&0\\0&0&0\end{pmatrix}$，$r(A) = 1 \le 3-2$，故 $A^* = O$！对于零矩阵 $A^*=O$，向量 $\boldsymbol{\alpha} = (1, 1, 0)^T$ 满足 $A^*\boldsymbol{\alpha} = 0\boldsymbol{\alpha}$，是 $A^*$ 的特征向量；但 $A\boldsymbol{\alpha} = (1, 0, 0)^T$ 显然与 $(1,1,0)^T$ 不共线，**不是** $A$ 的特征向量！

**易错提醒**：看到涉及 $A^*$ 的选择题或填空题，第一反应永远是先问：“题目有没有给 $A$ 可逆？”只要没给 $A$ 可逆，先拿 $A=O$ 或 $r(A)=1$ 的三阶对角阵试一下，几乎所有伪命题当场现原形。

</details>

## 二、相似矩阵、可对角化充要条件与最小多项式

### 1. 相似关系与四大相似不变量

对 $n$ 阶方阵 $A, B$，若存在**可逆矩阵 $P$** 使得 $P^{-1}AP = B$，就称 $A$ 与 $B$ **相似**，记作 $A \sim B$（第 3 讲已证明它代表同一个线性变换在两组不同基下的矩阵）。相似是等价关系，并且保持以下**四大相似不变量**完全相等：

1. **秩相等**：$r(A) = r(B)$；
2. **特征多项式相等**（从而**全部特征值及代数重数相等**）：$|\lambda I - P^{-1}AP| = |P^{-1}(\lambda I - A)P| = |P^{-1}||\lambda I - A||P| = |\lambda I - A|$；
3. **行列式与迹相等**：$|A| = |B|$，$\operatorname{tr}(A) = \operatorname{tr}(B)$；
4. **几何重数与最小多项式相等**：对任意多项式 $g$ 有 $g(P^{-1}AP) = P^{-1}g(A)P$，且对任意 $\lambda$ 有 $r(\lambda I - B) = r(\lambda I - A)$。

（高频小证明：若 $A$ 可逆，则 **$AB$ 与 $BA$ 必相似**，因为取 $P = A$ 可逆，就有 $A^{-1}(AB)A = BA$！即便 $A,B$ 都不可逆，$AB$ 与 $BA$ 的特征多项式对同阶方阵依然相等！）

**重大防坑提醒**：秩、行列式、迹、特征多项式全部相等，**只是 $A \sim B$ 的必要条件，绝不是充分条件**！例如 $A = \begin{pmatrix}1&0\\0&1\end{pmatrix}$ 与 $B = \begin{pmatrix}1&1\\0&1\end{pmatrix}$，特征值全是 $1,1$，秩都是 $2$，迹都是 $2$，行列式都是 $1$，但任何 $P^{-1}I_2P = I_2 \neq B$，两者绝不相似！只有当**已知 $A$ 和 $B$ 都可相似对角化**（比如都是实对称矩阵）时，“特征值（含重数）完全相同”才升级为 $A \sim B$ 的充要条件（因为 $A \sim \Lambda \sim B$）。

### 2. 不同特征值的特征向量线性无关与可对角化充要条件

什么时候 $A$ 能相似于一个清爽的对角阵 $\Lambda = \operatorname{diag}(\lambda_1,\dots,\lambda_n)$？
把 $P^{-1}AP = \Lambda$ 两边左乘 $P$ 写成 $AP = P\Lambda$，按列切开 $P = (\boldsymbol{p}_1,\dots,\boldsymbol{p}_n)$ 对照每一列：

$$
(A\boldsymbol{p}_1,\ A\boldsymbol{p}_2,\ \dots,\ A\boldsymbol{p}_n) = (\lambda_1\boldsymbol{p}_1,\ \lambda_2\boldsymbol{p}_2,\ \dots,\ \lambda_n\boldsymbol{p}_n) \iff A\boldsymbol{p}_j = \lambda_j\boldsymbol{p}_j \ (j=1,\dots,n).
$$

因为 $P$ 可逆当且仅当它的 $n$ 个列向量线性无关，立刻得到最根本的判据：**$n$ 阶方阵 $A$ 可相似对角化 $\iff A$ 拥有 $n$ 个线性无关的特征向量**！

怎么凑齐这 $n$ 个线性无关的特征向量？先看一条关键定理：**属于两两互异特征值 $\lambda_1,\dots,\lambda_m$ 的特征向量 $\boldsymbol{p}_1,\dots,\boldsymbol{p}_m$ 必定线性无关**！
（证明对个数 $m$ 数学归纳：$m=1$ 时因特征向量非零显然成立；设对 $m-1$ 个成立，若 $k_1\boldsymbol{p}_1+\cdots+k_m\boldsymbol{p}_m = \boldsymbol{0}$，将此式左乘 $A$ 得 $k_1\lambda_1\boldsymbol{p}_1+\cdots+k_m\lambda_m\boldsymbol{p}_m = \boldsymbol{0}$，减去原式乘 $\lambda_m$ 消去最后一项，得 $k_1(\lambda_1-\lambda_m)\boldsymbol{p}_1 + \cdots + k_{m-1}(\lambda_{m-1}-\lambda_m)\boldsymbol{p}_{m-1} = \boldsymbol{0}$。由归纳假设及 $\lambda_i - \lambda_m \neq 0$ 立得 $k_1=\cdots=k_{m-1}=0$，代回原式又因 $\boldsymbol{p}_m\neq\boldsymbol{0}$ 得 $k_m=0$，证毕！更进一步，把不同特征子空间里各自线性无关的特征向量合拢在一起，整体依然线性无关！）

由此得到考场上判断 $A$ 能否相似对角化的**完整判据链**：

- **充分条件（最快初筛）**：若 $A$ 有 $n$ 个互不相同的特征值，则**必定可以对角化**；
- **充要条件一（重数判据，算含参题最快！）**：设 $A$ 的不同特征值为 $\lambda_1,\dots,\lambda_m$，在特征多项式中的重数（**代数重数**）依次为 $a_1,\dots,a_m$（$\sum a_i = n$）。由于特征子空间维数（**几何重数**）永远满足 $1 \le \dim V_{\lambda_i} = n - r(\lambda_i I - A) \le a_i$，要想加起来凑够 $n$ 个特征向量，当且仅当**每一个特征值的几何重数都等于它的代数重数**：

$$
A \text{ 可相似对角化} \iff \text{对每个重特征值 } \lambda_i\ (a_i \ge 2) \text{ 都有 } \operatorname{rank}(\lambda_i I - A) = n - a_i!
$$

（单根 $a_i = 1$ 因为 $1 \le \dim V_{\lambda_i} \le 1$ 自动达标，考场上**一秒都不用检查单根，只查重根**！）

### 3. Cayley-Hamilton 定理、零化多项式与最小多项式

若非零多项式 $\varphi(\lambda)$ 代入矩阵后满足 $\varphi(A) = O$，就称 $\varphi(\lambda)$ 是 $A$ 的一个**零化多项式**。

- **Cayley-Hamilton（哈密顿-凯莱）定理**：任何 $n$ 阶方阵 $A$ 把自己代进自己的特征多项式里恒等于零矩阵，即 **$f(A) = O$**！（例如二阶矩阵恒有 $A^2 - \operatorname{tr}(A)A + \det(A)I = O$，求高次多项式或逆矩阵巨快！）
- **最小多项式 $m_A(\lambda)$**：在 $A$ 的所有零化多项式中，次数最低且首项系数为 $1$ 的那个唯一多项式称为 $A$ 的**最小多项式**。它具有三条黄金性质：
  1. $m_A(\lambda)$ 整除 $A$ 的**任意**零化多项式（特别地，整除特征多项式 $f(\lambda)$）；
  2. $m_A(\lambda)$ 与特征多项式 $f(\lambda)$ **拥有完全相同的根**（只是每个因式的重数可能更低）；
  3. **充要条件二（最小多项式判据）**：**方阵 $A$ 可相似对角化 $\iff A$ 的最小多项式没有重根**（等价于 $A$ 存在一个没有重根的零化多项式）！

看看第 3 条怎么秒杀选填压轴题：

- 若已知 $A^2 + A = O$（2021 期末选择第 10 题），则 $\varphi(\lambda) = \lambda(\lambda + 1)$ 是 $A$ 的无重根零化多项式，因此**不用知道 $A$ 对不对称，$A$ 必定可对角化**，且特征值只能从 $\{0, -1\}$ 里取！若再给 $n=4, r(A)=3$，必有 $3$ 个 $-1$ 和 $1$ 个 $0$，直接相似于 $\operatorname{diag}(-1,-1,-1,0)$！
- 反之，若 $A \neq O$ 满足 $A^k = O\ (k\ge 2)$（**非零幂零矩阵**，2023 期末选择第 8 题），零化多项式 $\lambda^k = 0$ 锁死特征值只能全为 $0$；假如它能对角化，只能相似于全零对角阵 $P^{-1}AP = O \implies A = O$，与 $A\neq O$ 矛盾！所以**任何非零幂零矩阵都绝对不可相似对角化**！

**思考与小练 2**（2021 秋期末第五大题第 1 题原题）：设三阶矩阵

$$
A = \begin{pmatrix}
1 & -1 & 1 \\
2 & 4 & y \\
-3 & -3 & 5
\end{pmatrix}
$$

可相似对角化，且已知 $\lambda = 2$ 是 $A$ 的二重特征值，求参数 $y$ 的值，并求出可逆矩阵 $P$ 与对角阵 $\Lambda$ 使 $P^{-1}AP = \Lambda$。（提示：千万别展开三次行列式算 $y$！二重特征值可对角化直接锁死 $r(2I - A) = 3 - 2 = 1$，三行必须两两成比例！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：$\lambda=2$ 代数重数为 $2$，由 $A$ 可对角化立得 $r(2I - A) = 3 - 2 = 1$！直接写出 $2I - A$，利用第 2 行与第 1 行成比例一秒解出 $y$，再用迹 $\operatorname{tr}(A)$ 减掉两个 $2$ 白捡第三个特征值！

**完整解答**：

**第一步（利用秩等于 $1$ 秒求参数 $y$）**：

因为 $A$ 可相似对角化且 $\lambda_1 = \lambda_2 = 2$ 为二重特征值，必有

$$
\operatorname{rank}(2I - A) = 3 - 2 = 1.
$$

写出矩阵 $2I - A$：

$$
2I - A = \begin{pmatrix}
1 & 1 & -1 \\
-2 & -2 & -y \\
3 & 3 & -3
\end{pmatrix}.
$$

要使它的秩等于 $1$，第 2 行必须是第 1 行的 $-2$ 倍，故 $-y = (-2)\times(-1) = 2 \implies$ **$y = -2$**！

**第二步（用迹秒出第三个特征值）**：

由 $\lambda_1 + \lambda_2 + \lambda_3 = \operatorname{tr}(A) = 1 + 4 + 5 = 10$，得 $\lambda_3 = 10 - 2 - 2 = 6$。

**第三步（求三个线性无关特征向量拼出 $P$）**：

- 对 $\lambda_1 = \lambda_2 = 2$：$(2I - A)\boldsymbol{x} = \boldsymbol{0}$ 同解于单个方程 $x_1 + x_2 - x_3 = 0$，直接写出两个线性无关基础解系向量：

$$
\boldsymbol{p}_1 = \begin{pmatrix}-1\\1\\0\end{pmatrix}, \qquad \boldsymbol{p}_2 = \begin{pmatrix}1\\0\\1\end{pmatrix}.
$$

- 对 $\lambda_3 = 6$：解 $(6I - A)\boldsymbol{x} = \boldsymbol{0}$：

$$
6I - A = \begin{pmatrix}
5 & 1 & -1 \\
-2 & 2 & 2 \\
3 & 3 & 1
\end{pmatrix}
\xrightarrow{\text{初等行变换}}
\begin{pmatrix}
1 & 0 & -\frac{1}{3} \\
0 & 1 & \frac{2}{3} \\
0 & 0 & 0
\end{pmatrix}?
$$

仔细复核行变换：$R_1 + R_3$ 得 $(8, 4, 0) \implies 2x_1 + x_2 = 0 \implies x_2 = -2x_1$；代入第 1 行 $5x_1 - 2x_1 - x_3 = 0 \implies x_3 = 3x_1$！（再验第 2 行：$-2x_1 + 2(-2x_1) + 2(3x_1) = 0$，第 3 行：$3x_1 + 3(-2x_1) + 3x_1 = 0$，全对！）故取整向量

$$
\boldsymbol{p}_3 = \begin{pmatrix}1\\-2\\3\end{pmatrix}.
$$

按列拼成可逆矩阵 $P$ 与对应顺序的对角矩阵 $\Lambda$：

$$
P = (\boldsymbol{p}_1,\ \boldsymbol{p}_2,\ \boldsymbol{p}_3) = \begin{pmatrix}
-1 & 1 & 1 \\
1 & 0 & -2 \\
0 & 1 & 3
\end{pmatrix}, \qquad
\Lambda = \begin{pmatrix}
2 & 0 & 0 \\
0 & 2 & 0 \\
0 & 0 & 6
\end{pmatrix},
$$

即满足 $P^{-1}AP = \Lambda$。

**易错提醒**：看我刚才怎么在一秒钟内揪出分式消元的笔误——每算出一个特征向量 $\boldsymbol{p}_i$，**当场拿原矩阵 $A$ 乘一下看等不等于 $\lambda_i\boldsymbol{p}_i$**！算一下 $A(1,-2,3)^T = (1+2+3,\ 2-8-6,\ -3+6+15)^T = (6,-12,18)^T = 6(1,-2,3)^T$，十秒验算保住整道大题满分！另外注意一般非对称阵对角化**不需要正交化和单位化**，留整数就好；只有下一节实对称阵要求正交矩阵 $Q$ 时才做正交单位化。

</details>

## 三、实对称矩阵的正交相似对角化与谱分解重构

### 1. 实对称矩阵的三大特权（谱定理）

一般方阵可能会冒出虚特征值，也可能因为重特征值缺特征向量而无法对角化。但一旦矩阵加上了**实对称**（$A \in \mathbb{R}^{n\times n}$ 且 $A^T = A$，对应欧氏空间标准正交基下满足 $(\sigma(\boldsymbol{\alpha}),\boldsymbol{\beta})=(\boldsymbol{\alpha},\sigma(\boldsymbol{\beta}))$ 的对称变换）这一光环，所有坏毛病瞬间消失，拥有三大无条件成立的特权：

1. **实对称矩阵的所有特征值必定全是实数**（对应的特征向量可取为实向量）；
2. **实对称矩阵属于不同特征值的特征向量天然互相正交**！
   这个证明在卷面上只需三行，极其高频：设 $A^T=A$，$A\boldsymbol{p}_1 = \lambda_1\boldsymbol{p}_1$，$A\boldsymbol{p}_2 = \lambda_2\boldsymbol{p}_2$，且 $\lambda_1 \neq \lambda_2$。考察标量 $\boldsymbol{p}_1^T A \boldsymbol{p}_2$ 的两种结合方式：

   - 往右结合：$\boldsymbol{p}_1^T (A\boldsymbol{p}_2) = \lambda_2 \boldsymbol{p}_1^T\boldsymbol{p}_2$；
   - 往左结合（利用 $A = A^T$）：$(\boldsymbol{p}_1^T A^T)\boldsymbol{p}_2 = (A\boldsymbol{p}_1)^T \boldsymbol{p}_2 = (\lambda_1\boldsymbol{p}_1)^T\boldsymbol{p}_2 = \lambda_1 \boldsymbol{p}_1^T\boldsymbol{p}_2$。
   两式相减得 $(\lambda_1 - \lambda_2)(\boldsymbol{p}_1^T\boldsymbol{p}_2) = 0$，因 $\lambda_1 \neq \lambda_2$，必有 **$\boldsymbol{p}_1^T\boldsymbol{p}_2 = 0$（即 $\boldsymbol{p}_1 \perp \boldsymbol{p}_2$）**！

3. **实对称矩阵必可正交相似于对角矩阵**：对任意 $n$ 阶实对称矩阵 $A$，**一定存在正交矩阵 $Q$**（满足 $Q^{-1} = Q^T$），使得

$$
Q^{-1}AQ = Q^T A Q = \Lambda = \operatorname{diag}(\lambda_1,\ \lambda_2,\ \dots,\ \lambda_n).
$$

由此立即推出两条实用推论：① 实对称矩阵的每个 $k$ 重特征值**必然满额拥有 $k$ 个线性无关特征向量**（即恒有 $r(\lambda_i I - A) = n - k$）；② **实对称矩阵的秩 $r(A)$ 严格等于它非零特征值的个数（计重数）**！（注意非对称阵不能乱用这条：$\begin{pmatrix}0&1\\0&0\end{pmatrix}$ 非零特征值有 $0$ 个，但秩是 $1$！）

### 2. 正交相似对角化的固定四步操作流程

期末必考大题“求正交矩阵 $Q$ 使 $Q^TAQ$ 为对角阵”，严格按以下四步走：

1. **求特征值**：解 $\det(\lambda I - A) = 0$ 求出全部实特征值及各自重数（若矩阵形如全 $1$ 加对角，如 $\begin{pmatrix}3&1&1\\1&3&1\\1&1&3\end{pmatrix} = 2I + \boldsymbol{1}\boldsymbol{1}^T$，一眼看出秩一矩阵 $\boldsymbol{1}\boldsymbol{1}^T$ 的特征值是 $3, 0, 0$，加上 $2I$ 特征值就是 $5, 2, 2$，三秒验完！）；
2. **求各特征子空间基础解系**：对每个不同特征值 $\lambda_i$ 解 $(\lambda_i I - A)\boldsymbol{x} = \boldsymbol{0}$；
3. **重根内部正交化 + 全体单位化**：
   - 不同特征值之间的特征向量**已经天然正交，绝对不用再跨特征值做施密特**！
   - 只有遇到 **$k$ 重特征值（$k\ge 2$）**时，若你取出的 $k$ 个基础解系向量彼此还没垂直，才需要在该特征子空间内部做一次 Gram-Schmidt 正交化（小窍门：解单个三元方程如 $x_1 + x_2 + x_3 = 0$ 时，第 1 个取 $\boldsymbol{p}_1=(1,-1,0)^T$，第 2 个直接盯住跟 $\boldsymbol{p}_1$ 点积为 $0$ 取 $\boldsymbol{p}_2=(1,1,-2)^T$，**肉眼直接凑出正交解**，连施密特公式都省了！）；
   - 将全部 $n$ 个两两正交的特征向量**逐一除以各自模长单位化**，得到 $\boldsymbol{q}_1, \dots, \boldsymbol{q}_n$（**最常见的扣分惨案就是光正交忘了除以 $\sqrt{\dots}$ 单位化！**）；
4. **按列排成 $Q$ 并严格对齐 $\Lambda$**：令 $Q = (\boldsymbol{q}_1,\ \boldsymbol{q}_2,\ \dots,\ \boldsymbol{q}_n)$，则 $Q^TAQ = \operatorname{diag}(\lambda_1,\dots,\lambda_n)$。

### 3. 逆向重构大招：用谱分解 $A = \sum \lambda_i \boldsymbol{q}_i\boldsymbol{q}_i^T$ 反求矩阵 $A$

2023 秋和 2024 秋期末连续两年考了反问题：“已知 $3$ 阶实对称阵 $A$ 的特征值和部分特征向量，求矩阵 $A$”。如果按老办法拼 $P$ 再求 $P^{-1}$ 乘 $P\Lambda P^{-1}$，计算量极大。

把 $Q^TAQ = \Lambda$ 两边左乘 $Q$、右乘 $Q^T$，按第 6 讲的“左列右行秩一外积视角”展开，就得到了优雅至极的**实对称阵谱分解公式**：

$$
A = Q \Lambda Q^T = \lambda_1 \boldsymbol{q}_1\boldsymbol{q}_1^T + \lambda_2 \boldsymbol{q}_2\boldsymbol{q}_2^T + \cdots + \lambda_n \boldsymbol{q}_n\boldsymbol{q}_n^T, \qquad \text{且恒有 } \boldsymbol{q}_1\boldsymbol{q}_1^T + \cdots + \boldsymbol{q}_n\boldsymbol{q}_n^T = QQ^T = I!
$$

特别地，如果三个特征值里有两个相等（比如 $\lambda_1 = \lambda_3 = c$，单特征值为 $\lambda_2$），利用 $\boldsymbol{q}_1\boldsymbol{q}_1^T + \boldsymbol{q}_3\boldsymbol{q}_3^T = I - \boldsymbol{q}_2\boldsymbol{q}_2^T$ 代入上式，**甚至根本不需要知道 $\boldsymbol{q}_1,\boldsymbol{q}_3$ 长什么样**，只凭单特征值对应的那**唯一一个单位特征向量 $\boldsymbol{q}_2$** 就能一行写出整个矩阵 $A$：

$$
A = c(I - \boldsymbol{q}_2\boldsymbol{q}_2^T) + \lambda_2 \boldsymbol{q}_2\boldsymbol{q}_2^T = cI + (\lambda_2 - c)\boldsymbol{q}_2\boldsymbol{q}_2^T!
$$

**思考与小练 3**（2024 秋期末第五大题 10 分原题）：设 $A$ 是三阶实对称矩阵，若 $A$ 相似于对角阵 $\begin{pmatrix}3&0&0\\0&9&0\\0&0&3\end{pmatrix}$，且向量 $\boldsymbol{\alpha}_1 = (1, 2, 3)^T$ 和 $\boldsymbol{\alpha}_2 = (1, 1, 1)^T$ 均是矩阵 $A$ 的特征向量，求矩阵 $A$。（提示：题目没告诉你 $\boldsymbol{\alpha}_1, \boldsymbol{\alpha}_2$ 分别属于 $3$ 还是属于 $9$！先算一下 $\boldsymbol{\alpha}_1^T\boldsymbol{\alpha}_2$ 看它俩正不正交，一秒钟就能破案！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：实对称矩阵属于**不同**特征值的特征向量必须互相正交！先心算 $\boldsymbol{\alpha}_1^T\boldsymbol{\alpha}_2 = 1+2+3 = 6 \neq 0$，它俩不正交，说明它俩**绝对不可能分别属于 $3$ 和 $9$，只能同时属于同一个重特征值**！而二重特征值只有一个 $\lambda = 3$，破案！

**完整解答**：

**第一步（利用正交性锁定特征值归属）**：

已知 $A$ 相似于 $\operatorname{diag}(3,9,3)$，故 $A$ 的特征值为二重特征值 $\lambda_1 = \lambda_3 = 3$ 与单特征值 $\lambda_2 = 9$。
计算已知两个特征向量的内积：

$$
\boldsymbol{\alpha}_1^T \boldsymbol{\alpha}_2 = 1\times 1 + 2\times 1 + 3\times 1 = 6 \neq 0,
$$

两者不正交，且显然不共线（线性无关）。由于实对称矩阵属于不同特征值的特征向量必正交，$\boldsymbol{\alpha}_1$ 与 $\boldsymbol{\alpha}_2$ 必属于同一个特征值，而单特征值 $\lambda_2=9$ 只有一个线性无关特征向量，故 **$\boldsymbol{\alpha}_1, \boldsymbol{\alpha}_2$ 均属于二重特征值 $\lambda = 3$**！

**第二步（用叉积求属于 $\lambda_2 = 9$ 的正交特征向量并单位化）**：

属于 $\lambda_2 = 9$ 的特征向量 $\boldsymbol{\alpha}_3$ 必同时垂直于 $\boldsymbol{\alpha}_1$ 和 $\boldsymbol{\alpha}_2$，直接取三维向量叉积：

$$
\boldsymbol{\alpha}_3 = \boldsymbol{\alpha}_1 \times \boldsymbol{\alpha}_2 = \begin{vmatrix} \boldsymbol{i} & \boldsymbol{j} & \boldsymbol{k} \\ 1 & 2 & 3 \\ 1 & 1 & 1 \end{vmatrix} = (-1, 2, -1)^T.
$$

将其单位化（$\lVert\boldsymbol{\alpha}_3\rVert = \sqrt{1+4+1} = \sqrt{6}$），得属于 $\lambda_2 = 9$ 的单位特征向量 $\boldsymbol{q}_2 = \dfrac{1}{\sqrt{6}}(-1, 2, -1)^T$。

**第三步（利用谱分解一行算出矩阵 $A$）**（若在卷面上求稳，也可把 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2$ 正交单位化拼完整 $Q$ 相乘，结果完全相同）：

设 $\boldsymbol{q}_1, \boldsymbol{q}_3$ 为属于 $\lambda=3$ 的特征子空间的一组标准正交基，则 $Q=(\boldsymbol{q}_1,\boldsymbol{q}_2,\boldsymbol{q}_3)$ 为正交阵，满足 $\boldsymbol{q}_1\boldsymbol{q}_1^T + \boldsymbol{q}_2\boldsymbol{q}_2^T + \boldsymbol{q}_3\boldsymbol{q}_3^T = QQ^T = I$。于是

$$
\begin{aligned}
A &= Q\begin{pmatrix}3&0&0\\0&9&0\\0&0&3\end{pmatrix}Q^T = 3(\boldsymbol{q}_1\boldsymbol{q}_1^T + \boldsymbol{q}_3\boldsymbol{q}_3^T) + 9\boldsymbol{q}_2\boldsymbol{q}_2^T = 3(I - \boldsymbol{q}_2\boldsymbol{q}_2^T) + 9\boldsymbol{q}_2\boldsymbol{q}_2^T \\[6pt]
&= 3I + 6\boldsymbol{q}_2\boldsymbol{q}_2^T = \begin{pmatrix}3&0&0\\0&3&0\\0&0&3\end{pmatrix} + 6 \cdot \frac{1}{6}\begin{pmatrix}-1\\2\\-1\end{pmatrix}(-1, 2, -1) \\[6pt]
&= \begin{pmatrix}3&0&0\\0&3&0\\0&0&3\end{pmatrix} + \begin{pmatrix}1&-2&1\\-2&4&-2\\1&-2&1\end{pmatrix} = \begin{pmatrix} 4 & -2 & 1 \\ -2 & 7 & -2 \\ 1 & -2 & 4 \end{pmatrix}.
\end{aligned}
$$

（秒验三项指标：① 矩阵实对称；② $\operatorname{tr}(A) = 4+7+4 = 15 = 3+9+3$；③ $A\boldsymbol{\alpha}_2 = A(1,1,1)^T = (3,3,3)^T = 3\boldsymbol{\alpha}_2$，$A\boldsymbol{\alpha}_1 = A(1,2,3)^T = (4-4+3,\ -2+14-6,\ 1-4+12)^T = (3,6,9)^T = 3\boldsymbol{\alpha}_1$！三秒锁定 10 分满分！）

**易错提醒**：看清这道真题的精妙之处：连分母 $\frac{1}{6}$ 都在 $6\boldsymbol{q}_2\boldsymbol{q}_2^T$ 里自动约成了整数 $1$！无论用哪种方法反求 $A$，最后一步拿题干给的 $\boldsymbol{\alpha}_1, \boldsymbol{\alpha}_2$ 乘一下你算出来的 $A$，就能 $100\%$ 确信自己一分不丢。

</details>
