---
title: "第 12 讲：线性微分方程组与基本理论"
description: "将高阶标量方程与耦合系统统一化为一阶状态空间正规形，拆穿变系数矩阵指数求导陷阱，并用 Bellman 引理严格证明全局存在唯一性。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

现实世界里的系统很少只有一个孤立变量：双弹簧耦合振子有两个位移互相拉扯，生态捕食模型里狼群与兔群数量相互制约，连前面学的任意一个 $n$ 阶标量微分方程，一旦把位置、速度、加速度同时列为状态分量，本质上也是一个 $n$ 维一阶系统。

从这一讲开始进入全书第三大板块——**线性微分方程组**。它绝不是把前面标量方程重抄一遍，而是用线性代数的矩阵语言把所有高阶问题彻底统一成最简洁的一阶正规形：

$$
\frac{\mathrm{d}\mathbf{x}}{\mathrm{d}t} = A(t)\mathbf{x}(t) + \mathbf{f}(t)
$$

其中状态向量 $\mathbf{x}(t) = (x_1(t), x_2(t), \dots, x_n(t))^\mathsf{T} \in \mathbb{R}^n$，系数矩阵 $A(t) = (a_{ij}(t))_{n \times n}$，外力向量 $\mathbf{f}(t) = (f_1(t), \dots, f_n(t))^\mathsf{T}$。

## 高阶方程与耦合系统的状态空间化归

### 1. 任意 $n$ 阶标量方程化为一阶正规系统（友矩阵）

给定首一化 $n$ 阶线性微分方程

$$
y^{(n)} + a_1(t)y^{(n-1)} + \cdots + a_{n-1}(t)y' + a_n(t)y = f(t)
$$

怎么把它改写成一阶矩阵方程组？只需按导数阶数依次引入 $n$ 个状态分量：

$$
x_1 = y, \quad x_2 = y', \quad x_3 = y'', \quad \dots, \quad x_n = y^{(n-1)}
$$

前 $n - 1$ 个分量的导数就是紧挨着的下一个分量：$x_1' = x_2,\ x_2' = x_3,\ \dots,\ x_{n-1}' = x_n$；唯独最后一个分量的导数 $x_n' = y^{(n)}$ 由原微分方程移项给出：$x_n' = -a_n x_1 - a_{n-1} x_2 - \cdots - a_1 x_n + f(t)$！拼成矩阵形式：

$$
\frac{\mathrm{d}}{\mathrm{d}t}\begin{pmatrix} x_1 \\ x_2 \\ \vdots \\ x_{n-1} \\ x_n \end{pmatrix} = \begin{pmatrix}
0 & 1 & 0 & \cdots & 0 \\
0 & 0 & 1 & \cdots & 0 \\
\vdots & \vdots & \vdots & \ddots & \vdots \\
0 & 0 & 0 & \cdots & 1 \\
-a_n(t) & -a_{n-1}(t) & -a_{n-2}(t) & \cdots & -a_1(t)
\end{pmatrix}\begin{pmatrix} x_1 \\ x_2 \\ \vdots \\ x_{n-1} \\ x_n \end{pmatrix} + \begin{pmatrix} 0 \\ 0 \\ \vdots \\ 0 \\ f(t) \end{pmatrix}
$$

右上方沿着次对角线一排 $1$、最后一行倒序摆负系数的矩阵，在线性代数里称为**友矩阵（伴随矩阵）**。你可以顺手验算两个极其美妙的对应关系：

- 矩阵的迹 $\operatorname{tr} A(t) = 0 + \cdots + 0 - a_1(t) = -a_1(t)$（这直接解释了下一讲方程组 Liouville 公式里的 $+\int \operatorname{tr} A$ 为什么正好对应第 7 讲标量 Liouville 公式里的 $-\int a_1$！）；
- 当系数为常数时，$\det(\lambda E - A) = \lambda^n + a_1 \lambda^{n-1} + \cdots + a_n$，**友矩阵的特征多项式与原 $n$ 阶方程的特征多项式分毫不差**！

同时，$n$ 阶标量初值条件 $y(t_0) = y_0,\ y'(t_0) = y_0', \dots, y^{(n-1)}(t_0) = y_0^{(n-1)}$ 刚好一对一压成一个初始状态列向量 $\mathbf{x}(t_0) = \mathbf{x}_0$。这就意味着：**只要证明了一阶线性方程组初值问题的全局存在唯一性，$n$ 阶标量线性方程的存在唯一性就自动作为推论免费得证了**！

### 2. 耦合高阶微分方程组化正规形

如果遇到像北航 2025 春第 13 周作业那样的耦合二阶方程组：

$$
\begin{cases}
(2x'' - x' + 9x) - (y'' + y' + 3y) = 0 \\
(2x'' + x' + 7x) - (y'' - y' + 5y) = 0
\end{cases}
$$

最高阶导数 $x'', y''$ 纠缠在两个式子里，不能直接套友矩阵。操作步骤是：**先把最高阶导数 $(x'', y'')$ 当成二元一次未知数代数消元解出来**！

比如上面两式相减立刻消掉全部二阶导数：$-2x' + 2x - 2y' + 2y = 0 \implies y' = -x' + x + y$；再求一次导 $y'' = -x'' + x' + y'$ 代回第一式，就能显式解出 $x'' = \cdots$ 和 $y'' = \cdots$，然后再设状态分量化为一阶正规系统（或者直接用第 10 讲的 Laplace 变换求解）。前提是最高阶导数的系数矩阵非奇异（行列式不为零）。

## 矩阵函数微积分与“变系数矩阵指数失效”大坑

为了在矩阵空间里做分析和逼近，教材 §3.1 配备了矩阵范数与微积分规则：

- **向量与矩阵范数**：在本课推导中常用 $1$-范数（或无穷范数）：$\lVert\mathbf{x}\rVert = \sum_{i=1}^n \lvert x_i\rvert$，$\lVert A\rVert = \max_{1 \le j \le n}\sum_{i=1}^n \lvert a_{ij}\rvert$（列和最大范数，或全元素绝对值和 $\sum_{i,j}\lvert a_{ij}\rvert$）。它们满足核心**相容不等式**：

  $$
  \lVert A\mathbf{x}\rVert \le \lVert A\rVert \lVert\mathbf{x}\rVert, \qquad \lVert AB\rVert \le \lVert A\rVert \lVert B\rVert, \qquad \left\lVert \int_{t_0}^t \mathbf{x}(s)\,\mathrm{d}s \right\rVert \le \left\lvert \int_{t_0}^t \lVert\mathbf{x}(s)\rVert\,\mathrm{d}s \right\rvert
  $$

- **矩阵函数求导法则**：矩阵函数 $A(t) = (a_{ij}(t))$ 的连续、求导与积分都是**逐元素进行**的。但因为**矩阵乘法不满足交换律**（$AB \ne BA$），乘积求导与逆矩阵求导**绝对不能随便颠倒左右顺序**：

  $$
  \frac{\mathrm{d}}{\mathrm{d}t}\bigl(A(t)B(t)\bigr) = A'(t)B(t) + A(t)B'(t), \qquad \frac{\mathrm{d}}{\mathrm{d}t}\bigl(A^{-1}(t)\bigr) = -A^{-1}(t)A'(t)A^{-1}(t)
  $$

  （逆矩阵导数怎么来的？对恒等式 $A(t)A^{-1}(t) = E$ 两边求导：$A' A^{-1} + A (A^{-1})' = O$，左乘 $A^{-1}$ 立得 $(A^{-1})' = -A^{-1} A' A^{-1}$，千万别错写成 $-A^{-2} A'$！）

### 核心追问：为什么变系数系统 $\mathbf{x}' = A(t)\mathbf{x}$ 不能直接写解 $\mathrm{e}^{\int_{t_0}^t A(s)\,\mathrm{d}s}\mathbf{x}_0$？

一维标量方程 $x' = a(t)x$ 的解明明就是 $x(t) = \mathrm{e}^{\int_{t_0}^t a(s)\,\mathrm{d}s} x_0$，为什么到了 $n \ge 2$ 的变系数矩阵方程组，从来没人写 $\Phi(t) = \mathrm{e}^{\int_{t_0}^t A(s)\,\mathrm{d}s}$？

拿一个最简单的 $2 \times 2$ 矩阵亲手算一遍就彻底清醒了！取

$$
A(t) = \begin{pmatrix} 0 & 1 \\ 0 & 2t \end{pmatrix}, \qquad B(t) = \int_0^t A(s)\,\mathrm{d}s = \begin{pmatrix} 0 & t \\ 0 & t^2 \end{pmatrix}
$$

我们来对矩阵指数 $\mathrm{e}^{B(t)} = E + B(t) + \frac{1}{2!}B^2(t) + \cdots$ 求导！注意看二次项 $\bigl(B^2(t)\bigr)' = B'(t)B(t) + B(t)B'(t) = A(t)B(t) + B(t)A(t)$！算算 $A(t)$ 和 $B(t)$ 交换吗：

$$
A(t)B(t) = \begin{pmatrix} 0 & 1 \\ 0 & 2t \end{pmatrix}\begin{pmatrix} 0 & t \\ 0 & t^2 \end{pmatrix} = \begin{pmatrix} 0 & t^2 \\ 0 & 2t^3 \end{pmatrix}, \qquad B(t)A(t) = \begin{pmatrix} 0 & t \\ 0 & t^2 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 0 & 2t \end{pmatrix} = \begin{pmatrix} 0 & 2t^2 \\ 0 & 2t^3 \end{pmatrix}
$$

**$A(t)B(t) \ne B(t)A(t)$**！由于 $B'(t) = A(t)$ 与 $B(t)$ 不交换，$\bigl(B^2(t)\bigr)' \ne 2 A(t)B(t)$，导致 $\frac{\mathrm{d}}{\mathrm{d}t}\mathrm{e}^{B(t)} \ne A(t)\mathrm{e}^{B(t)}$，**$\mathrm{e}^{\int_0^t A(s)\,\mathrm{d}s}$ 根本不是原方程组的解**！（只有当 $A(t)$ 与 $\int_{t_0}^t A(s)\,\mathrm{d}s$ 恒可交换，特别是 $A$ 为**常矩阵**时，$\mathrm{e}^{A(t - t_0)}$ 才是真解。）这就是为什么变系数线性系统一般没有封闭指数公式，必须用接下来的 Picard 逼近证明其解存在，再用第 13 讲的基解矩阵刻画结构。

## Bellman-Grönwall 引理与全局存在唯一性证明

在常微分方程的唯一性、全局延拓和连续依赖性证明里，出场率第一名的不等式工具就是 **Bellman 引理（又称 Grönwall 不等式）**。它的核心思想一句话就能点透：**把一个含自身积分的不等式，通过积分因子变成一阶微分不等式解出来**！

**定理（函数型 Bellman-Grönwall 引理，教材 §3.6 & 2025 春第 16 周作业）**：设 $u(t), f(t), g(t)$ 均为区间 $[t_0, t_1]$ 上的非负连续函数。如果对任意 $t \in [t_0, t_1]$ 成立积分不等式

$$
u(t) \le g(t) + \int_{t_0}^t f(s)u(s)\,\mathrm{d}s
$$

那么：

1. 一般情形下恒有 $u(t) \le g(t) + \int_{t_0}^t f(\tau)g(\tau)\mathrm{e}^{\int_\tau^t f(s)\,\mathrm{d}s}\,\mathrm{d}\tau$；
2. 若 **$g(t)$ 在 $[t_0, t_1]$ 上单调不减**（特别是当 **$g(t) \equiv \delta \ge 0$ 为非负常数**时），结论直接简化为极好用的指数控制界：

   $$
   u(t) \le g(t)\,\mathrm{e}^{\int_{t_0}^t f(s)\,\mathrm{d}s} \qquad \left(\text{常系数特例 } u(t) \le \delta + L\int_{t_0}^t u(s)\,\mathrm{d}s \implies u(t) \le \delta\,\mathrm{e}^{L(t - t_0)}\right)
   $$

   **灵魂推论**：当 $\delta = 0$ 时，即非负连续函数满足 $0 \le u(t) \le \int_{t_0}^t f(s)u(s)\,\mathrm{d}s$，立刻推出 **$u(t) \equiv 0$**！这正是证明初值问题**解唯一**的一剑封喉利器！

**三行桥接证明（务必会默写！）**：记积分部分为辅助函数 $y(t) = \int_{t_0}^t f(s)u(s)\,\mathrm{d}s$，则初值 $y(t_0) = 0$，且导数 $y'(t) = f(t)u(t)$。因为 $f(t) \ge 0$，用原不等式 $u(t) \le g(t) + y(t)$ 放大得一阶线性微分不等式：

$$
y'(t) - f(t)y(t) \le f(t)g(t)
$$

两边同乘正积分因子 $\mathrm{e}^{-\int_{t_0}^t f(s)\,\mathrm{d}s}$（正数不改变不等号方向！），左端合并为全导数：

$$
\frac{\mathrm{d}}{\mathrm{d}t}\left(y(t)\mathrm{e}^{-\int_{t_0}^t f(s)\,\mathrm{d}s}\right) \le f(t)g(t)\mathrm{e}^{-\int_{t_0}^t f(s)\,\mathrm{d}s}
$$

从 $t_0$ 到 $t$ 积分（下限 $y(t_0) = 0$），再把指数乘过去即得 $y(t) \le \int_{t_0}^t f(\tau)g(\tau)\mathrm{e}^{\int_\tau^t f(s)\,\mathrm{d}s}\,\mathrm{d}\tau$，代回 $u(t) \le g(t) + y(t)$ 即证结论 1！若 $g$ 单调不减，把积分内的 $g(\tau) \le g(t)$ 提到积分号外，剩下的 $\int_{t_0}^t f(\tau)\mathrm{e}^{\int_\tau^t f(s)\,\mathrm{d}s}\,\mathrm{d}\tau = \bigl[-\mathrm{e}^{\int_\tau^t f(s)\,\mathrm{d}s}\bigr]_{t_0}^t = \mathrm{e}^{\int_{t_0}^t f(s)\,\mathrm{d}s} - 1$，加 $1$ 刚好消掉 $-1$ 得到结论 2！

### 线性微分方程组的基本存在唯一性定理

**定理 3.2.1**：设矩阵函数 $A(t)$ 与向量函数 $\mathbf{f}(t)$ 在开区间 $I$ 上连续，则对任意 $t_0 \in I$ 和任意初值向量 $\mathbf{x}_0 \in \mathbb{R}^n$，初值问题

$$
\frac{\mathrm{d}\mathbf{x}}{\mathrm{d}t} = A(t)\mathbf{x}(t) + \mathbf{f}(t), \qquad \mathbf{x}(t_0) = \mathbf{x}_0
$$

**在整个区间 $I$ 上存在唯一的解**。

为什么线性系统能在**整个连续区间 $I$**（任取包含 $t_0$ 的任意紧子区间 $[a, b] \subset I$）上一步收敛到底，而第 16 讲的一般非线性方程只能局部收敛一小段 $h$？

看等价积分方程构造的 Picard 迭代序列 $\boldsymbol{\varphi}_0(t) = \mathbf{x}_0$，$\boldsymbol{\varphi}_k(t) = \mathbf{x}_0 + \int_{t_0}^t \bigl[A(s)\boldsymbol{\varphi}_{k-1}(s) + \mathbf{f}(s)\bigr]\,\mathrm{d}s$：在任意紧子区间 $[a, b] \subset I$ 上，$\lVert A(t)\rVert \le L$ 有全局一致上界，**线性项 $A(t)\mathbf{x}$ 对整个空间 $\mathbf{x} \in \mathbb{R}^n$ 天然满足全局 Lipschitz 条件**，迭代序列绝不会“跑出定义域矩形框”！归纳算出相邻两项范数差 $\lVert \boldsymbol{\varphi}_k(t) - \boldsymbol{\varphi}_{k-1}(t)\rVert \le M \frac{L^{k-1}\lvert t - t_0\rvert^k}{k!}$，级数以指数函数 $\mathrm{e}^{L(b-a)}$ 为优级数在 $[a, b]$ 上一致收敛到真解；再假设有两个解 $\mathbf{x}_1, \mathbf{x}_2$，令 $u(t) = \lVert\mathbf{x}_1(t) - \mathbf{x}_2(t)\rVert$，则 $u(t) \le L \left\lvert\int_{t_0}^t u(s)\,\mathrm{d}s\right\rvert$，由 Bellman 引理 $\delta = 0$ 特例一行证出 $u(t) \equiv 0$，唯一性得证！

**思考与小练 1**：将下列三阶变系数非齐次初值问题化为一阶线性微分方程组的正规形式 $\mathbf{x}' = A(t)\mathbf{x} + \mathbf{f}(t),\ \mathbf{x}(t_0) = \mathbf{x}_0$，并指出解必定全局存在唯一的区间：

$$
(t^2 - 4)y^{(3)} - 3t y'' + (\sin t)y' - \mathrm{e}^t y = \ln(t + 1), \qquad y(0) = 1,\ y'(0) = -2,\ y''(0) = 3
$$

（提示：化友矩阵前第一步必须先除以首项系数 $(t^2 - 4)$，同时检查所有系数与右端对数的连续区间！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先除以 $(t^2 - 4)$ 化首一形，找出包含初值点 $t_0 = 0$ 的最大连续开区间，再设状态向量 $(x_1, x_2, x_3)^\mathsf{T} = (y, y', y'')^\mathsf{T}$。

**完整解答**：

1. **确定连续区间**：将原方程首一化为

   $$
   y^{(3)} - \frac{3t}{t^2 - 4}y'' + \frac{\sin t}{t^2 - 4}y' - \frac{\mathrm{e}^t}{t^2 - 4}y = \frac{\ln(t + 1)}{t^2 - 4}
   $$

   分母要求 $t \ne \pm 2$，右端对数要求 $t + 1 > 0 \iff t > -1$。包含初值点 $t_0 = 0$ 的最大连续开区间为 **$I = (-1, 2)$**。由线性系统存在唯一性定理，该初值问题的唯一解必在整个 $(-1, 2)$ 上存在。
2. **写出矩阵正规形**：令 $\mathbf{x}(t) = (x_1, x_2, x_3)^\mathsf{T} = (y, y', y'')^\mathsf{T}$，则初值问题等价于：

   $$
   \frac{\mathrm{d}}{\mathrm{d}t}\begin{pmatrix} x_1 \\ x_2 \\ x_3 \end{pmatrix} = \begin{pmatrix}
   0 & 1 & 0 \\
   0 & 0 & 1 \\
   \dfrac{\mathrm{e}^t}{t^2 - 4} & -\dfrac{\sin t}{t^2 - 4} & \dfrac{3t}{t^2 - 4}
   \end{pmatrix}\begin{pmatrix} x_1 \\ x_2 \\ x_3 \end{pmatrix} + \begin{pmatrix} 0 \\ 0 \\ \dfrac{\ln(t + 1)}{t^2 - 4} \end{pmatrix}, \qquad \mathbf{x}(0) = \begin{pmatrix} 1 \\ -2 \\ 3 \end{pmatrix}
   $$

**易错提醒**：友矩阵最后一行的元素顺序是 $(-a_3, -a_2, -a_1)$（分别对应 $y, y', y''$ 移到等号右边的系数！），极易在慌忙中把顺序写反成 $(-a_1, -a_2, -a_3)$ 或漏变正负号！写完后把矩阵最后一行乘 $(y, y', y'')^\mathsf{T}$ 目测展开核对一遍即可保底。

</details>

**思考与小练 2**：（北航 2018 九系期末第五大题压轴证明原题）设 $A(x)$ 与 $\mathbf{F}(x)$ 在区间 $I$ 上已知（未假设连续），试仅利用线性运算证明：线性非齐次方程组初值问题

$$
\mathbf{Y}' = A(x)\mathbf{Y} + \mathbf{F}(x), \qquad \mathbf{Y}(x_0) = \mathbf{Y}_0 \qquad (1)
$$

在区间 $I$ 上解（若存在）的**唯一性**，等价于对应齐次方程组零初值问题

$$
\mathbf{Z}' = A(x)\mathbf{Z}, \qquad \mathbf{Z}(x_0) = \mathbf{0} \qquad (2)
$$

在区间 $I$ 上零解 $\mathbf{Z}(x) \equiv \mathbf{0}$ 的**唯一性**。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：双向充要证明题，切忌直接搬出“因为 $A(x)$ 连续所以两边都唯一”！题目考察的是利用线性叠加把非齐次差转化为齐次解的纯代数等价桥接（假设 $(1)$ 至少存在一个解 $\mathbf{Y}^*(x)$）。

**完整解答**：

**证明**：设初值问题 $(1)$ 存在一个解 $\mathbf{Y}^*(x)$（而 $(2)$ 显然恒存在平凡解 $\mathbf{Z}(x) \equiv \mathbf{0}$）。

1. **必要性（$(1)$ 解唯一 $\implies$ $(2)$ 零解唯一）**：
   任取初值问题 $(2)$ 在 $I$ 上的任意一个解 $\mathbf{Z}(x)$，满足 $\mathbf{Z}' = A(x)\mathbf{Z}$ 且 $\mathbf{Z}(x_0) = \mathbf{0}$。构造向量函数

   $$
   \tilde{\mathbf{Y}}(x) = \mathbf{Y}^*(x) + \mathbf{Z}(x)
   $$

   验证可知：

   $$
   \tilde{\mathbf{Y}}'(x) = (\mathbf{Y}^*)' + \mathbf{Z}' = \bigl[A(x)\mathbf{Y}^* + \mathbf{F}(x)\bigr] + A(x)\mathbf{Z} = A(x)\tilde{\mathbf{Y}}(x) + \mathbf{F}(x)
   $$

   且初值 $\tilde{\mathbf{Y}}(x_0) = \mathbf{Y}^*(x_0) + \mathbf{Z}(x_0) = \mathbf{Y}_0 + \mathbf{0} = \mathbf{Y}_0$。这说明 $\tilde{\mathbf{Y}}(x)$ 也是非齐次初值问题 $(1)$ 的解！由 $(1)$ 解的唯一性，必有 $\tilde{\mathbf{Y}}(x) \equiv \mathbf{Y}^*(x)$，从而 $\mathbf{Z}(x) \equiv \mathbf{0}$，即 $(2)$ 的零解唯一。

2. **充分性（$(2)$ 零解唯一 $\implies$ $(1)$ 解唯一）**：
   设 $\mathbf{Y}_1(x), \mathbf{Y}_2(x)$ 都是非齐次初值问题 $(1)$ 在 $I$ 上的解。令它们的差为

   $$
   \mathbf{Z}(x) = \mathbf{Y}_1(x) - \mathbf{Y}_2(x)
   $$

   求导消去非齐次项 $\mathbf{F}(x)$：

   $$
   \mathbf{Z}'(x) = \mathbf{Y}_1' - \mathbf{Y}_2' = \bigl[A(x)\mathbf{Y}_1 + \mathbf{F}(x)\bigr] - \bigl[A(x)\mathbf{Y}_2 + \mathbf{F}(x)\bigr] = A(x)\mathbf{Z}(x)
   $$

   且初值 $\mathbf{Z}(x_0) = \mathbf{Y}_1(x_0) - \mathbf{Y}_2(x_0) = \mathbf{Y}_0 - \mathbf{Y}_0 = \mathbf{0}$。因此 $\mathbf{Z}(x)$ 是齐次零初值问题 $(2)$ 的解。由 $(2)$ 零解的唯一性，必有 $\mathbf{Z}(x) \equiv \mathbf{0}$，即 $\mathbf{Y}_1(x) \equiv \mathbf{Y}_2(x)$，故 $(1)$ 的解唯一。证毕。

**易错提醒**：写必要性时，很多同学漏掉“构造 $\tilde{\mathbf{Y}} = \mathbf{Y}^* + \mathbf{Z}$”，反证逻辑就会断链。记住“非齐次加齐次仍是非齐次，非齐次减非齐次变成齐次”这句对称口诀，两方向各四行就能写得无懈可击。

</details>

**思考与小练 3**：设非负连续函数 $u(t)$ 在 $[0, T]$ 上满足积分不等式

$$
u(t) \le 3 + \int_0^t 2s\,u(s)\,\mathrm{d}s, \qquad \forall t \in [0, T]
$$

请模仿 Bellman 引理的积分因子法推导（或直接应用引理），给出 $u(t)$ 在 $[0, T]$ 上的精确指数上界估计，并指出当常数 $3$ 换为 $0$ 时能得出什么结论。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：这里 $g(t) = 3$ 是常数（单调不减），$f(s) = 2s \ge 0$。亲手用辅助函数 $y(t) = \int_0^t 2s u(s)\,\mathrm{d}s$ 推一遍，彻底固化考场证明手感！

**完整解答**：

1. **构造辅助函数化微分不等式**：令 $y(t) = \int_0^t 2s\,u(s)\,\mathrm{d}s$，则 $y(0) = 0$，且在 $[0, T]$ 上由 $2t \ge 0$ 及题设 $u(t) \le 3 + y(t)$ 得

   $$
   y'(t) = 2t\,u(t) \le 2t\bigl(3 + y(t)\bigr) \implies y'(t) - 2t\,y(t) \le 6t
   $$

2. **乘积分因子 $\mathrm{e}^{-t^2}$ 积分**：两边同乘正函数 $\mathrm{e}^{-\int_0^t 2s\,\mathrm{d}s} = \mathrm{e}^{-t^2}$：

   $$
   \frac{\mathrm{d}}{\mathrm{d}t}\left(y(t)\mathrm{e}^{-t^2}\right) \le 6t\mathrm{e}^{-t^2} = -3\frac{\mathrm{d}}{\mathrm{d}t}\left(\mathrm{e}^{-t^2}\right)
   $$

   两边从 $0$ 到 $t$ 积分（利用 $y(0) = 0$）：

   $$
   y(t)\mathrm{e}^{-t^2} \le 3\bigl(1 - \mathrm{e}^{-t^2}\bigr) \implies y(t) \le 3\mathrm{e}^{t^2} - 3
   $$

3. **代回原式得最终上界**：

   $$
   u(t) \le 3 + y(t) \le 3\mathrm{e}^{t^2}, \qquad \forall t \in [0, T]
   $$

   若将常数 $3$ 换为 $0$，则上界变为 $0 \le u(t) \le 0 \cdot \mathrm{e}^{t^2} = 0$，直接推出在 $[0, T]$ 上恒有 **$u(t) \equiv 0$**。

**易错提醒**：做微分不等式两边同乘积分因子时，一定要点明“因为 $\mathrm{e}^{-t^2} > 0$，不等号方向不变”；从 $0$ 到 $t$ 积分时下限 $\mathrm{e}^0 = 1$ 不要误当成 $0$ 漏掉！

</details>
