---
title: "第 4 讲 · 线性空间、子空间与解的结构"
description: "从线性空间八条公理与子空间封闭性出发，串联齐次方程基础解系、非齐次解集平移几何、分块矩阵求子空间交与和的基、维数公式及直和判据。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

前三讲里我们处理的向量都是竖排的一列数 $\mathbb{R}^n$。但做到微积分和矩阵题时你会发现：两个二次多项式相加还是二次多项式，乘个常数还是二次多项式；两个 $2\times 2$ 矩阵相加、数乘也完全满足同一套规律；甚至齐次线性微分方程 $y'' + y = 0$ 的全体解 $c_1\cos x + c_2\sin x$，长相和齐次线性方程组的通解如出一辙。

与其把同一套“基、维数、线性无关”的定理在数组、多项式、矩阵和函数上重复证四遍，不如直接把它们背后共有的**加法与数乘规则**抽出来，起个统一的名字叫**线性空间**。只要验证一个集合满足这几条规则，前面学过的所有坐标与秩的工具就能原封不动搬过去用。

## 一、一般线性空间与子空间判别

### 1. 线性空间的八条公理与“新运算”快筛法

设 $V$ 是一个非空集合，$F$ 是一个数域（通常取实数域 $\mathbb{R}$ 或复数域 $\mathbb{C}$）。如果在 $V$ 上定义了**加法**（$\forall \boldsymbol{u},\boldsymbol{v}\in V,\ \boldsymbol{u}+\boldsymbol{v}\in V$）和**数乘**（$\forall k\in F,\ \boldsymbol{u}\in V,\ k\boldsymbol{u}\in V$）两种封闭运算，并且对任意 $\boldsymbol{u},\boldsymbol{v},\boldsymbol{w}\in V$ 与 $k,l\in F$ 满足以下**八条运算律**，就称 $V$ 为数域 $F$ 上的**线性空间**（或向量空间）：

1. **加法四律**：交换律 $\boldsymbol{u}+\boldsymbol{v}=\boldsymbol{v}+\boldsymbol{u}$；结合律 $(\boldsymbol{u}+\boldsymbol{v})+\boldsymbol{w}=\boldsymbol{u}+(\boldsymbol{v}+\boldsymbol{w})$；存在**零元** $\boldsymbol{0}\in V$ 使 $\boldsymbol{u}+\boldsymbol{0}=\boldsymbol{u}$；对每个 $\boldsymbol{u}$ 存在**负元** $-\boldsymbol{u}\in V$ 使 $\boldsymbol{u}+(-\boldsymbol{u})=\boldsymbol{0}$。
2. **数乘四律**：结合律 $k(l\boldsymbol{u})=(kl)\boldsymbol{u}$；对数加法的分配律 $(k+l)\boldsymbol{u}=k\boldsymbol{u}+l\boldsymbol{u}$；对向量加法的分配律 $k(\boldsymbol{u}+\boldsymbol{v})=k\boldsymbol{u}+k\boldsymbol{v}$；**单位元律 $1\cdot\boldsymbol{u}=\boldsymbol{u}$**。

从这八条公理可以推出四条基本性质：零元唯一；每个元素的负元唯一；$0\boldsymbol{u}=\boldsymbol{0},\ k\boldsymbol{0}=\boldsymbol{0},\ (-1)\boldsymbol{u}=-\boldsymbol{u}$；无零因子律 $k\boldsymbol{u}=\boldsymbol{0} \implies k=0$ 或 $\boldsymbol{u}=\boldsymbol{0}$。课程里最常登场的四大标准线性空间及其维数是：

- $n$ 维列向量空间 $\mathbb{R}^n$（$\dim \mathbb{R}^n = n$）；
- 全体 $m\times n$ 实矩阵构成的空间 $\mathbb{R}^{m\times n}$（$\dim \mathbb{R}^{m\times n} = mn$）；
- 次数**小于等于 $n$**（或严格小于 $n$，审题务必看清下标约定！）的实系数多项式空间：例如 $\mathbb{R}[x]_2 = \{a_0 + a_1x + a_2x^2 : a_i\in\mathbb{R}\}$ 以 $\{1,x,x^2\}$ 为基，**维数是 $3$ 而不是 $2$**！（提醒：**“次数恰好等于 $2$ 的全体多项式”不是线性空间**，因为 $x^2 + (-x^2) = 0$ 次数降了，对加法都不封闭！）

**考场快筛套路**：如果题目人为定义了一种奇怪的加法 $\oplus$ 或数乘 $\odot$，问能否构成线性空间，不要傻乎乎从第 1 条验到第 8 条，优先抓最容易翻车的四处死穴：

1. **封闭性**：全体正实数 $\mathbb{R}^+$ 对普通加法不封闭（缺零元与负元）；但若定义 $x\oplus y = xy$、$k\odot x = x^k$，在 $\mathbb{R}^+$ 上零元变成实数 $1$、负元变成 $x^{-1}$，反而真是线性空间！
2. **单位元律 $1\odot \boldsymbol{u} = \boldsymbol{u}$**：若在 $\mathbb{R}^2$ 上定义 $k\odot(x,y) = (kx, 0)$，代入 $k=1$ 得 $1\odot(1,1)=(1,0)\neq(1,1)$，一秒毙掉；
3. **数加分配律 $(k+l)\odot\boldsymbol{u} = k\odot\boldsymbol{u} \oplus l\odot\boldsymbol{u}$**：若定义 $k\odot(x,y)=(kx, y)$（第二分量不乘 $k$），虽然 $1\odot(x,y)=(x,y)$ 蒙混过关了，但 $(1+1)\odot(0,1)=(0,1)$，而 $1\odot(0,1)+1\odot(0,1)=(0,2)$，左右不等，直接否定！
4. **先找零元再验负元**：若定义 $x\oplus y = x + y + 1$，零元不是 $0$ 而是 $-1$（因为 $x + (-1) + 1 = x$），必须用新零元去配新数乘检验。

### 2. 线性子空间的一步判定法

如果 $W$ 已经是某个已知线性空间 $V$ 的**非空子集**，并且沿用 $V$ 原有的加法和数乘，判断 $W$ 是不是 $V$ 的**子空间**就轻松多了：原有的结合律、交换律、分配律自动继承，唯一需要检验的只有**对线性组合封闭**：

$$
W \neq \varnothing, \qquad \text{且对任意 } \boldsymbol{u},\boldsymbol{v}\in W,\ a,b\in F \text{ 都有 } a\boldsymbol{u} + b\boldsymbol{v} \in W.
$$

只要这一条成立，取 $a=b=0$ 就自动保证了**零向量 $\boldsymbol{0}\in W$**；取 $a=-1,b=0$ 就保证了负元仍在 $W$ 内。因此，几何上**任何不过原点的直线或平面（如 $x+y+z=1$）都绝不是 $\mathbb{R}^3$ 的子空间**。

## 二、齐次方程组的基础解系与非齐次解集的平移结构

### 1. 核空间（解空间）、基础解系与秩-零度定理

对任意 $m\times n$ 矩阵 $A$，考察齐次线性方程组 $A\boldsymbol{x} = \boldsymbol{0}$ 的全体解集合：

$$
N(A) = \ker(A) = \{\boldsymbol{x}\in \mathbb{R}^n : A\boldsymbol{x} = \boldsymbol{0}\}.
$$

首先，$\boldsymbol{0}\in N(A)$ 故非空；其次，若 $A\boldsymbol{x}_1=\boldsymbol{0},\ A\boldsymbol{x}_2=\boldsymbol{0}$，则 $A(a\boldsymbol{x}_1+b\boldsymbol{x}_2) = aA\boldsymbol{x}_1 + bA\boldsymbol{x}_2 = \boldsymbol{0}$，完全封闭！所以 $N(A)$ 是 $\mathbb{R}^n$ 的子空间，称为 $A$ 的**零空间（核空间）**或方程组的**解空间**。

解空间 $N(A)$ 的**一组基**，在线性方程组里有一个专门的名字叫**基础解系**。要成为 $A\boldsymbol{x}=\boldsymbol{0}$ 的基础解系，向量组 $\boldsymbol{\xi}_1,\dots,\boldsymbol{\xi}_d$ 必须同时满足三条：

1. 它们本身都是 $A\boldsymbol{x}=\boldsymbol{0}$ 的解（$A\boldsymbol{\xi}_i = \boldsymbol{0}$）；
2. 它们**线性无关**；
3. $A\boldsymbol{x}=\boldsymbol{0}$ 的任意解都能由它们线性表出。

解空间的维数究竟是多少？回到第 2 讲的简化行阶梯形 RREF：设 $\operatorname{rank}(A) = r < n$，共有 $n - r$ 个自由未知量。我们在求通解时，依次令第 $1$ 个自由未知量取 $1$、其余自由未知量取 $0$ 得到 $\boldsymbol{\xi}_1$；令第 $2$ 个自由未知量取 $1$、其余自由未知量取 $0$ 得到 $\boldsymbol{\xi}_2$……一直造出 $n-r$ 个解向量 $\boldsymbol{\xi}_1,\dots,\boldsymbol{\xi}_{n-r}$。

只消看这 $n-r$ 个向量在自由未知量那几行切出来的子块，它恰好是一个 $(n-r)\times(n-r)$ 的**单位矩阵 $I_{n-r}$**！根据第 3 讲“短向量无关则添长必无关”，$\boldsymbol{\xi}_1,\dots,\boldsymbol{\xi}_{n-r}$ 必然线性无关；而任意解在自由变量位上的取值 $(c_1,\dots,c_{n-r})^T$ 正好唯一确定了 $c_1\boldsymbol{\xi}_1 + \cdots + c_{n-r}\boldsymbol{\xi}_{n-r}$。这就证明了贯穿全书的**维数公式（秩-零度定理）**：

$$
\dim N(A) = n - \operatorname{rank}(A).
$$

（注意：右边的被减数是**未知数的个数 $n$（列数）**，绝不是方程的个数 $m$！当 $\operatorname{rank}(A)=n$ 时，$\dim N(A)=0$，零空间只含零向量，此时没有基础解系。）

在考场上，一旦知道了 $\dim N(A) = n - r(A)$，**只要能找到 $n - r(A)$ 个线性无关的解向量，它们就自动构成基础解系**！由此诞生三招免消元秒杀技：

- **行和为零秒出解**：若 $n$ 阶矩阵 $A$ 的每一行元素之和全等于 $0$，说明 $A(1,1,\dots,1)^T = \boldsymbol{0}$！若题设再告诉你 $r(A) = n - 1$，则 $\dim N(A) = 1$，不用算任何东西，通解直接就是 $k(1,1,\dots,1)^T\ (k\in\mathbb{R})$；
- **已知列向量组合关系秒出解**：若 $A=(\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3)$ 满足 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2$ 线性无关且 $\boldsymbol{\alpha}_3 = -\boldsymbol{\alpha}_1 + 2\boldsymbol{\alpha}_2$（2021 期末真题），移项得 $1\boldsymbol{\alpha}_1 - 2\boldsymbol{\alpha}_2 + 1\boldsymbol{\alpha}_3 = \boldsymbol{0}$，即 $A(1,-2,1)^T = \boldsymbol{0}$；又 $r(A)=2 \implies n-r=1$，故通解直接为 $k(1,-2,1)^T$；
- **两个不同解做差避开零向量陷阱**：若 $n$ 阶方阵满足 $r(A)=n-1$，已知 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2$ 是 $A\boldsymbol{x}=\boldsymbol{0}$ 的**两个不同的解向量**，通解能不能写 $k\boldsymbol{\alpha}_1$？**不能**！因为题目没说 $\boldsymbol{\alpha}_1 \neq \boldsymbol{0}$，万一 $\boldsymbol{\alpha}_1 = \boldsymbol{0}$ 呢？但既然 $\boldsymbol{\alpha}_1 \neq \boldsymbol{\alpha}_2$，它们的差 **$\boldsymbol{\alpha}_1 - \boldsymbol{\alpha}_2$ 必定是非零解向量**！所以唯一稳妥的通解是 $k(\boldsymbol{\alpha}_1 - \boldsymbol{\alpha}_2)$（2024 秋期末选择第 6 题原题）。

**思考与小练 1**（2025 秋期中填空压轴）：设 $A = (\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4)$ 为 $4$ 阶方阵，其中 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 线性无关，且 $\boldsymbol{\alpha}_4 = \boldsymbol{\alpha}_1 - 2\boldsymbol{\alpha}_2 + \boldsymbol{\alpha}_3$。设 $\boldsymbol{\beta} = \boldsymbol{\alpha}_1 + \boldsymbol{\alpha}_2 + \boldsymbol{\alpha}_3 + \boldsymbol{\alpha}_4$，求非齐次线性方程组 $A\boldsymbol{x} = \boldsymbol{\beta}$ 的通解。（提示：不用设具体元素，直接把向量等式改写成矩阵乘坐标列向量的形状！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先由前三个列向量无关、第四个可由前三个表出确定 $r(A)=3$，故齐次解空间维数为 $4-3=1$；再从两道向量等式的系数里直接读出一个齐次非零解和一个非齐次特解。

**完整解答**：

**（1）定秩与自由度**：因为 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 线性无关，故 $r(A) \ge 3$；又 $\boldsymbol{\alpha}_4$ 可由前三个向量线性表出，故 $r(A) = 3$。从而导出齐次方程组 $A\boldsymbol{x}=\boldsymbol{0}$ 的基础解系仅含 $4 - 3 = 1$ 个向量。

**（2）读齐次基础解系**：将 $\boldsymbol{\alpha}_4 = \boldsymbol{\alpha}_1 - 2\boldsymbol{\alpha}_2 + \boldsymbol{\alpha}_3$ 移项写成

$$
1\boldsymbol{\alpha}_1 - 2\boldsymbol{\alpha}_2 + 1\boldsymbol{\alpha}_3 - 1\boldsymbol{\alpha}_4 = \boldsymbol{0} \iff A\begin{pmatrix} 1 \\ -2 \\ 1 \\ -1 \end{pmatrix} = \boldsymbol{0}.
$$

非零向量 $\boldsymbol{\xi} = (1, -2, 1, -1)^T$ 即为 $A\boldsymbol{x}=\boldsymbol{0}$ 的基础解系。

**（3）读非齐次特解**：已知 $\boldsymbol{\beta} = 1\boldsymbol{\alpha}_1 + 1\boldsymbol{\alpha}_2 + 1\boldsymbol{\alpha}_3 + 1\boldsymbol{\alpha}_4 = A(1,1,1,1)^T$，故 $\boldsymbol{\eta}_0 = (1,1,1,1)^T$ 是 $A\boldsymbol{x}=\boldsymbol{\beta}$ 的一个特解。

综上，$A\boldsymbol{x}=\boldsymbol{\beta}$ 的通解为

$$
\boldsymbol{x} = \begin{pmatrix} 1 \\ 1 \\ 1 \\ 1 \end{pmatrix} + k\begin{pmatrix} 1 \\ -2 \\ 1 \\ -1 \end{pmatrix}, \qquad k \in \mathbb{R}.
$$

（注：特解取 $(2,-1,2,0)^T$ 等加上 $\boldsymbol{\xi}$ 的任意倍数均完全等价。）

**易错提醒**：遇到 $A=(\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_n)$ 的抽象方程题，核心口诀就是“向量组合系数竖起来就是解向量”：$c_1\boldsymbol{\alpha}_1+\cdots+c_n\boldsymbol{\alpha}_n = \boldsymbol{\beta} \iff A(c_1,\dots,c_n)^T = \boldsymbol{\beta}$。

</details>

### 2. 非齐次方程组解集：过特解平移的仿射流形

当非齐次方程组 $A\boldsymbol{x} = \boldsymbol{b}\ (\boldsymbol{b}\neq\boldsymbol{0})$ 有解时，随便抓出一个特解 $\boldsymbol{\eta}_0$（满足 $A\boldsymbol{\eta}_0 = \boldsymbol{b}$），对任意另一个解 $\boldsymbol{x}$，作差相减得

$$
A(\boldsymbol{x} - \boldsymbol{\eta}_0) = A\boldsymbol{x} - A\boldsymbol{\eta}_0 = \boldsymbol{b} - \boldsymbol{b} = \boldsymbol{0} \iff \boldsymbol{x} - \boldsymbol{\eta}_0 \in N(A).
$$

移项就把非齐次方程组的全部解集结构彻底说穿了：

$$
\boldsymbol{x} = \boldsymbol{\eta}_0 + k_1\boldsymbol{\xi}_1 + k_2\boldsymbol{\xi}_2 + \cdots + k_{n-r}\boldsymbol{\xi}_{n-r}, \qquad k_1,\dots,k_{n-r}\in\mathbb{R}.
$$

在三维空间里想一下：齐次方程 $x+y+z=0$ 的解空间 $N(A)$ 是一张**穿过原点**的平面；而非齐次方程 $x+y+z=1$ 的解集，就是把这张平面沿着特解 $\boldsymbol{\eta}_0=(1,0,0)^T$ 整体平移出去得到的平行平面 $\boldsymbol{\eta}_0 + N(A)$。因为它不经过原点，**非齐次解集不是线性子空间**，但它的方向和自由度完全由底下的齐次解空间 $N(A)$ 控制。

掌握两条实战组合法则，就能通杀所有“拿几个非齐次解拼通解”的选择填空题：

1. **做差降为齐次解**：若 $\boldsymbol{\eta}_1, \boldsymbol{\eta}_2$ 都是 $A\boldsymbol{x}=\boldsymbol{b}$ 的解，则 $\boldsymbol{\eta}_1 - \boldsymbol{\eta}_2$ 必是齐次方程 $A\boldsymbol{x}=\boldsymbol{0}$ 的解；更一般地，$\sum_{i=1}^s c_i\boldsymbol{\eta}_i$ 是齐次方程 $A\boldsymbol{x}=\boldsymbol{0}$ 的解（充分条件）是系数和 $\sum_{i=1}^s c_i = 0$。
2. **凸组合仍为非齐次解**：对于 $A\boldsymbol{x}=\boldsymbol{b}\ (\boldsymbol{b}\neq\boldsymbol{0})$ 的解 $\boldsymbol{\eta}_1,\dots,\boldsymbol{\eta}_s$，线性组合 $\boldsymbol{y} = c_1\boldsymbol{\eta}_1 + \cdots + c_s\boldsymbol{\eta}_s$ 满足 $A\boldsymbol{y} = (c_1+\cdots+c_s)\boldsymbol{b}$，因此（当 $\boldsymbol{b}\neq\boldsymbol{0}$ 时）：

$$
c_1\boldsymbol{\eta}_1 + \cdots + c_s\boldsymbol{\eta}_s \text{ 仍是 } A\boldsymbol{x}=\boldsymbol{b} \text{ 的解} \iff c_1 + c_2 + \cdots + c_s = 1.
$$

**思考与小练 2**（2023 秋期末选择第 1 题）：设 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 是 $4$ 元非齐次线性方程组 $A\boldsymbol{x}=\boldsymbol{b}\ (\boldsymbol{b}\neq\boldsymbol{0})$ 的 $3$ 个线性无关的解向量，系数矩阵 $A$ 的秩为 $2$，$k_1,k_2$ 为任意实数。判断下列哪一项是该方程组的通解，并说明其余形态错在哪里：
（A）$\dfrac{\boldsymbol{\alpha}_2+\boldsymbol{\alpha}_3}{2} + k_1(\boldsymbol{\alpha}_1-\boldsymbol{\alpha}_2)$
（B）$\dfrac{\boldsymbol{\alpha}_2-\boldsymbol{\alpha}_3}{2} + k_1(\boldsymbol{\alpha}_1-\boldsymbol{\alpha}_3) + k_2(\boldsymbol{\alpha}_1-\boldsymbol{\alpha}_2)$
（C）$\dfrac{\boldsymbol{\alpha}_2+\boldsymbol{\alpha}_3}{2} + k_1(\boldsymbol{\alpha}_1-\boldsymbol{\alpha}_3) + k_2(\boldsymbol{\alpha}_1-\boldsymbol{\alpha}_2)$

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：验证非齐次通解永远分三步打钩：① 自由参数个数是否等于 $n - r(A)$？② 前面不带参数的特解部分，系数和是否等于 $1$？③ 后面带参数的 $n-r$ 个齐次差向量，彼此是否线性无关？

**完整解答**：

正确选项为 **（C）**。逐条核验：

1. **核对自由度**：$4$ 元方程组，$n = 4,\ r(A) = 2$，故齐次基础解系必须含有 $n - r(A) = 4 - 2 = 2$ 个线性无关的向量。（A）只有一个参数 $k_1$，漏掉了一维解空间，排除；
2. **核对特解系数和**：在（B）中，前端项 $\dfrac{1}{2}\boldsymbol{\alpha}_2 - \dfrac{1}{2}\boldsymbol{\alpha}_3$ 的系数和为 $\frac{1}{2} - \frac{1}{2} = 0 \neq 1$，代回 $A$ 得到的是 $\boldsymbol{0}$ 而不是 $\boldsymbol{b}$！在（C）中，$\dfrac{1}{2}\boldsymbol{\alpha}_2 + \dfrac{1}{2}\boldsymbol{\alpha}_3$ 的系数和为 $\frac{1}{2} + \frac{1}{2} = 1$，确为 $A\boldsymbol{x}=\boldsymbol{b}$ 的特解；
3. **核对差向量的线性无关性**：设 $c_1(\boldsymbol{\alpha}_1 - \boldsymbol{\alpha}_3) + c_2(\boldsymbol{\alpha}_1 - \boldsymbol{\alpha}_2) = \boldsymbol{0}$，整理得 $(c_1+c_2)\boldsymbol{\alpha}_1 - c_2\boldsymbol{\alpha}_2 - c_1\boldsymbol{\alpha}_3 = \boldsymbol{0}$。因 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 线性无关，必有 $c_2 = 0,\ c_1 = 0$！故 $\boldsymbol{\alpha}_1-\boldsymbol{\alpha}_3$ 与 $\boldsymbol{\alpha}_1-\boldsymbol{\alpha}_2$ 确为 $A\boldsymbol{x}=\boldsymbol{0}$ 的两个线性无关解，构成基础解系。

**易错提醒**：做差构造 $2$ 个齐次解时，小心别选成 $(\boldsymbol{\alpha}_1-\boldsymbol{\alpha}_2),\ (\boldsymbol{\alpha}_2-\boldsymbol{\alpha}_3),\ (\boldsymbol{\alpha}_3-\boldsymbol{\alpha}_1)$ 里的相关性陷阱（比如拿 $\boldsymbol{\alpha}_1-\boldsymbol{\alpha}_2$ 和 $2\boldsymbol{\alpha}_2-2\boldsymbol{\alpha}_1$ 充数）。固定拿同一个基准向量 $\boldsymbol{\alpha}_1$ 分别去减其余向量 $\boldsymbol{\alpha}_1-\boldsymbol{\alpha}_2,\ \boldsymbol{\alpha}_1-\boldsymbol{\alpha}_3,\dots$，只要原解向量线性无关（甚至对于非齐次 $\boldsymbol{b}\neq\boldsymbol{0}$，只要所有 $\boldsymbol{\alpha}_i$ 线性无关），这组差向量必定线性无关！

</details>

## 三、子空间的交、和、维数公式与直和

### 1. 为什么用“和空间”代替“并集”

设 $V_1, V_2$ 都是线性空间 $V$ 的子空间。它们的**交集** $V_1 \cap V_2 = \{\boldsymbol{v} : \boldsymbol{v}\in V_1 \text{ 且 } \boldsymbol{v}\in V_2\}$ 显然对线性组合封闭，仍然是 $V$ 的子空间。

但它们的**并集** $V_1 \cup V_2$ 呢？想象平面上 $x$ 轴 $V_1$ 与 $y$ 轴 $V_2$：取 $(1,0)^T\in V_1$，$(0,1)^T\in V_2$，两个都在 $V_1\cup V_2$ 里，可它们一相加变成 $(1,1)^T$，既不在 $x$ 轴上也不在 $y$ 轴上，直接飞出了并集！（事实上，$V_1\cup V_2$ 是子空间当且仅当 $V_1\subseteq V_2$ 或 $V_2\subseteq V_1$。）为了造出一个真正包含 $V_1$ 与 $V_2$ 且对加法封闭的最小子空间，我们把两边元素两两相加，定义为**子空间的和**：

$$
V_1 + V_2 = \{\boldsymbol{v}_1 + \boldsymbol{v}_2 : \boldsymbol{v}_1 \in V_1,\ \boldsymbol{v}_2 \in V_2\}.
$$

如果 $V_1 = \operatorname{span}\{\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_s\}$，$V_2 = \operatorname{span}\{\boldsymbol{\beta}_1,\dots,\boldsymbol{\beta}_t\}$，那么和空间就是把两组生成元直接合拢张成的空间：

$$
V_1 + V_2 = \operatorname{span}\{\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_s,\ \boldsymbol{\beta}_1,\dots,\boldsymbol{\beta}_t\}.
$$

### 2. 子空间维数公式与证明桥接

有限维子空间 $V_1, V_2$ 的维数满足极具对称美的**维数公式**：

$$
\dim(V_1 + V_2) = \dim V_1 + \dim V_2 - \dim(V_1 \cap V_2).
$$

直观上很好记：$V_1$ 与 $V_2$ 合并时，公共交集 $V_1\cap V_2$ 里的独立方向被算了两次，减掉一次重复就刚好是和空间的维数。但它严格的代数证明也是考纲重点，而且其中的“从交空间基往外扩充”思想在很多证明题里都能直接复用：

- 设 $\dim V_1 = n_1,\ \dim V_2 = n_2,\ \dim(V_1\cap V_2) = k$，先取交空间 $V_1\cap V_2$ 的一组基 $\boldsymbol{\gamma}_1,\dots,\boldsymbol{\gamma}_k$（若 $k=0$ 则从空集开始）；
- 把它分别在 $V_1$ 中扩充为 $V_1$ 的基 $\boldsymbol{\gamma}_1,\dots,\boldsymbol{\gamma}_k,\ \boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_{n_1-k}$，在 $V_2$ 中扩充为 $V_2$ 的基 $\boldsymbol{\gamma}_1,\dots,\boldsymbol{\gamma}_k,\ \boldsymbol{\beta}_1,\dots,\boldsymbol{\beta}_{n_2-k}$；
- 现在考察合并后的总共 $k + (n_1-k) + (n_2-k) = n_1 + n_2 - k$ 个向量 $\{\boldsymbol{\gamma}_i, \boldsymbol{\alpha}_p, \boldsymbol{\beta}_q\}$：它们显然能张成 $V_1 + V_2$，**只需证明它们线性无关**！
- 设 $\sum a_i\boldsymbol{\gamma}_i + \sum b_p\boldsymbol{\alpha}_p + \sum c_q\boldsymbol{\beta}_q = \boldsymbol{0}$，把含 $\boldsymbol{\beta}_q$ 的项移到右边，令向量

$$
\boldsymbol{w} = \sum_{q=1}^{n_2-k} c_q\boldsymbol{\beta}_q = -\sum_{i=1}^k a_i\boldsymbol{\gamma}_i - \sum_{p=1}^{n_1-k} b_p\boldsymbol{\alpha}_p.
$$

看左边，$\boldsymbol{w} \in V_2$；看右边，$\boldsymbol{w} \in V_1$！所以 **$\boldsymbol{w}$ 掉进了交空间 $V_1 \cap V_2$**，必可由交空间的基表出为 $\boldsymbol{w} = \sum d_i\boldsymbol{\gamma}_i$。结合 $\boldsymbol{w} = \sum c_q\boldsymbol{\beta}_q$ 得 $\sum d_i\boldsymbol{\gamma}_i - \sum c_q\boldsymbol{\beta}_q = \boldsymbol{0}$，而 $\{\boldsymbol{\gamma}_i, \boldsymbol{\beta}_q\}$ 是 $V_2$ 的基（线性无关），迫使所有 **$c_q = 0$**！代回原零组合式剩下 $\sum a_i\boldsymbol{\gamma}_i + \sum b_p\boldsymbol{\alpha}_p = \boldsymbol{0}$，又因 $\{\boldsymbol{\gamma}_i, \boldsymbol{\alpha}_p\}$ 是 $V_1$ 的基，迫使所有 $a_i = 0,\ b_p = 0$。证毕！

（顺手拿一条常用推论：若 $V_1, V_2$ 是 $n$ 维空间 $V$ 的子空间且 $\dim V_1 + \dim V_2 > n$，因为 $\dim(V_1+V_2) \le n$，由维数公式立得 $\dim(V_1\cap V_2) = \dim V_1 + \dim V_2 - \dim(V_1+V_2) > 0$，即 **$V_1$ 与 $V_2$ 必有非零公共向量**！）

### 3. 手算实战：用分块矩阵求 $V_1 + V_2$ 与 $V_1 \cap V_2$ 的基

近年期末大题（2021 秋、2023 秋均考了整道大题！）最爱给两组列向量生成子空间 $V_1 = L(\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_s)$ 和 $V_2 = L(\boldsymbol{\beta}_1,\dots,\boldsymbol{\beta}_t)$，让你求 $V_1+V_2$ 的基与 $V_1\cap V_2$ 的基。记矩阵 $A=(\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_s)$，$B=(\boldsymbol{\beta}_1,\dots,\boldsymbol{\beta}_t)$，固定两套动作：

1. **求 $V_1 + V_2$ 的维数与一组基**：直接构造并排矩阵 $[A \mid B]$，**只做初等行变换**化为行阶梯形。非零行数就是 $\dim(V_1+V_2)$，主元列对应回 $[A \mid B]$ 挑出来的原列向量就是 $V_1+V_2$ 的一组基！（同时顺手由维数公式立即算出 $\dim(V_1\cap V_2) = \dim V_1 + \dim V_2 - \dim(V_1+V_2)$，用来给第 2 步锁死交空间基的向量个数！）
2. **求 $V_1 \cap V_2$ 的一组基（防坑重点！）**：向量 $\boldsymbol{v} \in V_1 \cap V_2$ 意味着它既能写成 $V_1$ 的组合 $\boldsymbol{v} = A\boldsymbol{x}$，又能写成 $V_2$ 的组合 $\boldsymbol{v} = B\boldsymbol{y}$。令两者相等移项：

$$
A\boldsymbol{x} = B\boldsymbol{y} \iff [A \mid -B]\begin{pmatrix} \boldsymbol{x} \\ \boldsymbol{y} \end{pmatrix} = \boldsymbol{0}.
$$

解这个齐次方程组得到基础解系 $\begin{pmatrix}\boldsymbol{x}_1\\\boldsymbol{y}_1\end{pmatrix},\dots,\begin{pmatrix}\boldsymbol{x}_d\\\boldsymbol{y}_d\end{pmatrix}$（个数 $d$ 必定等于刚才维数公式算出的 $\dim(V_1\cap V_2)$！）。
**最关键的最后一步**：$\boldsymbol{x}_i$ 只是组合系数，不是交空间里的向量！必须**乘回 $A$ 算出 $\boldsymbol{\gamma}_i = A\boldsymbol{x}_i$**（同时心算一下 $B\boldsymbol{y}_i$ 看是否等于同一个向量做双保险验算！），得到的 $\boldsymbol{\gamma}_1,\dots,\boldsymbol{\gamma}_d$ 才是 $V_1 \cap V_2$ 真正的一组基！（前提：若 $A$ 本身列线性无关，则线性无关的 $\boldsymbol{x}_1,\dots,\boldsymbol{x}_d$ 乘上列满秩的 $A$ 所得 $A\boldsymbol{x}_1,\dots,A\boldsymbol{x}_d$ 必线性无关；若原生成组有冗余，先删成各自的基 $A_0, B_0$ 再列 $[A_0 \mid -B_0]$ 最干净！）

我们拿 2021 秋期末 10 分真题完整算一遍：在 $\mathbb{R}^4$ 中，设 $W_1 = L(\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3)$，$W_2 = L(\boldsymbol{\beta}_1,\boldsymbol{\beta}_2)$，其中

$$
\boldsymbol{\alpha}_1 = (1,1,0,0)^T,\quad \boldsymbol{\alpha}_2 = (-1,0,1,0)^T,\quad \boldsymbol{\alpha}_3 = (1,0,0,1)^T; \qquad \boldsymbol{\beta}_1 = (1,0,2,3)^T,\quad \boldsymbol{\beta}_2 = (1,-1,0,1)^T.
$$

直接拼成 $4\times 5$ 矩阵 $[A \mid B]$ 做初等行变换化到 RREF（连第 1、2 步一起出结果！）：

$$
\begin{aligned}
[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3 \mid \boldsymbol{\beta}_1,\boldsymbol{\beta}_2]
&= \left[\begin{array}{ccc|cc}
1 & -1 & 1 & 1 & 1 \\
1 & 0 & 0 & 0 & -1 \\
0 & 1 & 0 & 2 & 0 \\
0 & 0 & 1 & 3 & 1
\end{array}\right]
\xrightarrow{R_1 \leftrightarrow R_2}
\left[\begin{array}{ccc|cc}
1 & 0 & 0 & 0 & -1 \\
1 & -1 & 1 & 1 & 1 \\
0 & 1 & 0 & 2 & 0 \\
0 & 0 & 1 & 3 & 1
\end{array}\right] \\[6pt]
&\xrightarrow{R_2 - R_1}
\left[\begin{array}{ccc|cc}
1 & 0 & 0 & 0 & -1 \\
0 & -1 & 1 & 1 & 2 \\
0 & 1 & 0 & 2 & 0 \\
0 & 0 & 1 & 3 & 1
\end{array}\right]
\xrightarrow[R_2 + R_3]{R_2 \leftrightarrow R_3\text{ 后消元}}
\left[\begin{array}{ccc|cc}
1 & 0 & 0 & 0 & -1 \\
0 & 1 & 0 & 2 & 0 \\
0 & 0 & 1 & 3 & 1 \\
0 & 0 & 0 & 0 & 1
\end{array}\right]
\xrightarrow[R_3 - R_4]{R_1 + R_4}
\left[\begin{array}{ccc|cc}
1 & 0 & 0 & 0 & 0 \\
0 & 1 & 0 & 2 & 0 \\
0 & 0 & 1 & 3 & 0 \\
0 & 0 & 0 & 0 & 1
\end{array}\right].
\end{aligned}
$$

（核对刚才第 4 行：原第 2 行 $[0,-1,1\mid 1,2]$ 加第 3 行 $[0,1,0\mid 2,0]$ 得 $[0,0,1\mid 3,2]$，再减原第 4 行 $[0,0,1\mid 3,1]$ 恰好得 $[0,0,0\mid 0,1]$！）
看着这张 RREF，整道大题三问一网打尽：

- **（1）各自维数与基**：前 $3$ 列主元全齐，$\dim W_1 = 3$，基为 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$；后 $2$ 列显然不成比例，$\dim W_2 = 2$；
- **（2）$W_1 + W_2$ 的维数与基**：全表共 $4$ 个主元（位于第 $1, 2, 3, 5$ 列），故 $\dim(W_1+W_2) = 4$（就是整个 $\mathbb{R}^4$），回原矩阵取第 $1,2,3,5$ 列，得基 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\beta}_2$；
- **（3）$W_1 \cap W_2$ 的维数与基**：维数公式先报数：$\dim(W_1\cap W_2) = 3 + 2 - 4 = 1$！再看 RREF 的第 $4$ 列（唯一自由列，对应 $\boldsymbol{\beta}_1$），它直接写着 $\boldsymbol{\beta}_1 = 0\boldsymbol{\alpha}_1 + 2\boldsymbol{\alpha}_2 + 3\boldsymbol{\alpha}_3 + 0\boldsymbol{\beta}_2$！也就是说 $\boldsymbol{\beta}_1$ 自己就躺在 $W_1$ 里（验算：$2(-1,0,1,0)^T + 3(1,0,0,1)^T = (1,0,2,3)^T = \boldsymbol{\beta}_1$）！因此 $W_1 \cap W_2$ 的一组基直接就是 $\boldsymbol{\beta}_1 = (1,0,2,3)^T$！连二次消元都省了。

### 4. 子空间的直和 $V_1 \oplus V_2$

当两个子空间 $V_1$ 与 $V_2$ 除了零向量之外没有任何公共重合方向时，把它们加起来就称为**直和（Direct Sum）**，记作 $V_1 \oplus V_2$。以下**四个条件完全等价**，做证明题时哪条顺手就调哪条：

1. **分解唯一性（定义）**：对任意 $\boldsymbol{v} \in V_1 + V_2$，分解式 $\boldsymbol{v} = \boldsymbol{v}_1 + \boldsymbol{v}_2\ (\boldsymbol{v}_1\in V_1,\ \boldsymbol{v}_2\in V_2)$ 唯一；
2. **零向量分解唯一性（证明题最爱用！）**：若 $\boldsymbol{v}_1 + \boldsymbol{v}_2 = \boldsymbol{0}\ (\boldsymbol{v}_1\in V_1,\ \boldsymbol{v}_2\in V_2)$，则必有 $\boldsymbol{v}_1 = \boldsymbol{0}$ 且 $\boldsymbol{v}_2 = \boldsymbol{0}$；
3. **交为零空间（最实用判据）**：$V_1 \cap V_2 = \{\boldsymbol{0}\}$；
4. **维数直接相加（有限维空间）**：$\dim(V_1 + V_2) = \dim V_1 + \dim V_2$（等价于把 $V_1$ 的基和 $V_2$ 的基直接拼在一起，恰好构成 $V_1+V_2$ 的基）。

特别澄清一个直觉误区：**直和 $V_1 \oplus V_2$ 不要求 $V_1$ 与 $V_2$ 互相垂直（正交）**！在平面 $\mathbb{R}^2$ 里，只要是两条不重合的过原点的直线（哪怕夹角只有 $1^\circ$），它们的交集就只有原点 $\{\boldsymbol{0}\}$，它们的和就是整个平面 $\mathbb{R}^2 = V_1 \oplus V_2$。

**思考与小练 3**：设 $V$ 是 $n$ 维线性空间，$\mathcal{A}$ 是 $V$ 上的幂等线性变换（即满足 $\mathcal{A}^2 = \mathcal{A}$）。记像空间 $V_1 = \operatorname{im}\mathcal{A} = \{\mathcal{A}(\boldsymbol{v}) : \boldsymbol{v}\in V\}$，核空间 $V_2 = \ker\mathcal{A} = \{\boldsymbol{v}\in V : \mathcal{A}(\boldsymbol{v}) = \boldsymbol{0}\}$。求证：$V = V_1 \oplus V_2$。（提示：要证整个空间等于两个子空间的直和，只需证两件事：① 任意 $\boldsymbol{v}\in V$ 都能拆成 $V_1$ 加 $V_2$；② $V_1 \cap V_2 = \{\boldsymbol{0}\}$。想想恒等变形 $\boldsymbol{v} = \mathcal{A}(\boldsymbol{v}) + (\boldsymbol{v} - \mathcal{A}(\boldsymbol{v}))$！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：证明 $V = V_1 \oplus V_2$ 的黄金两步模板：先用添减项裂项证明 $V = V_1 + V_2$，再任取 $\boldsymbol{u} \in V_1 \cap V_2$ 结合两条子空间定义推出 $\boldsymbol{u} = \boldsymbol{0}$。

**完整解答**：

（易验 $V_1 = \operatorname{im}\mathcal{A}$ 与 $V_2 = \ker\mathcal{A}$ 均非空且对线性组合封闭，均为 $V$ 的子空间。）

**第一步：先证 $V = V_1 + V_2$**

对任意 $\boldsymbol{v} \in V$，作恒等拆解：

$$
\boldsymbol{v} = \mathcal{A}(\boldsymbol{v}) + \bigl(\boldsymbol{v} - \mathcal{A}(\boldsymbol{v})\bigr).
$$

其中第一项 $\mathcal{A}(\boldsymbol{v}) \in \operatorname{im}\mathcal{A} = V_1$；对第二项施以 $\mathcal{A}$，利用幂等条件 $\mathcal{A}^2 = \mathcal{A}$ 得

$$
\mathcal{A}\bigl(\boldsymbol{v} - \mathcal{A}(\boldsymbol{v})\bigr) = \mathcal{A}(\boldsymbol{v}) - \mathcal{A}^2(\boldsymbol{v}) = \mathcal{A}(\boldsymbol{v}) - \mathcal{A}(\boldsymbol{v}) = \boldsymbol{0},
$$

故 $\boldsymbol{v} - \mathcal{A}(\boldsymbol{v}) \in \ker\mathcal{A} = V_2$。这说明 $V \subseteq V_1 + V_2$，从而 $V = V_1 + V_2$。

**第二步：再证直和条件 $V_1 \cap V_2 = \{\boldsymbol{0}\}$**

任取 $\boldsymbol{u} \in V_1 \cap V_2$：

- 因 $\boldsymbol{u} \in V_1 = \operatorname{im}\mathcal{A}$，存在 $\boldsymbol{x}\in V$ 使得 $\boldsymbol{u} = \mathcal{A}(\boldsymbol{x})$；
- 因 $\boldsymbol{u} \in V_2 = \ker\mathcal{A}$，有 $\mathcal{A}(\boldsymbol{u}) = \boldsymbol{0}$。

将 $\boldsymbol{u} = \mathcal{A}(\boldsymbol{x})$ 代入 $\mathcal{A}(\boldsymbol{u}) = \boldsymbol{0}$，再次利用 $\mathcal{A}^2 = \mathcal{A}$，立得

$$
\boldsymbol{0} = \mathcal{A}(\mathcal{A}(\boldsymbol{x})) = \mathcal{A}^2(\boldsymbol{x}) = \mathcal{A}(\boldsymbol{x}) = \boldsymbol{u}.
$$

故 $V_1 \cap V_2 = \{\boldsymbol{0}\}$。综合 1、2 可得 $V = V_1 \oplus V_2$。

**易错提醒**：对一般的线性变换 $\mathcal{A}$（不满足 $\mathcal{A}^2=\mathcal{A}$），虽然维数恒满足 $\dim\operatorname{im}\mathcal{A} + \dim\ker\mathcal{A} = n$，但 **$V$ 不一定等于 $\operatorname{im}\mathcal{A} \oplus \ker\mathcal{A}$**！例如二阶幂零变换 $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$，像空间和核空间都是 $x$ 轴 $\operatorname{span}\{(1,0)^T\}$，两者完全重合，交集根本不是 $\{\boldsymbol{0}\}$。

</details>
