---
title: "第 13 讲：齐次线性方程组与基解矩阵"
description: "刻画齐次线性系统解空间的 n 维结构，掌握向量 Wronski 行列式、系统版 Liouville 公式、基解矩阵右乘变换与标准基解矩阵。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

上一讲我们证明了连续系数齐次线性微分方程组

$$
\frac{\mathrm{d}\mathbf{x}}{\mathrm{d}t} = A(t)\mathbf{x}(t), \qquad t \in I
$$

对任意初值 $\mathbf{x}(t_0) = \mathbf{x}_0 \in \mathbb{R}^n$ 在整个连续区间 $I$ 上都有唯一解。如果每次换一个初值向量 $\mathbf{x}_0$ 都重新算一遍方程组，未免太笨拙了。能不能找到一个 $n \times n$ 的“万能矩阵钥匙” $\Phi(t)$，把系统全部可能的演化模式一次性锁进矩阵的 $n$ 个列里，以后不管来什么初值，只需做一次矩阵乘向量就出结果？这把钥匙就是本讲的核心主角——**基解矩阵**。

## 向量函数组的线性无关性与 Wronski 行列式

设 $\boldsymbol{\varphi}_1(t), \boldsymbol{\varphi}_2(t), \dots, \boldsymbol{\varphi}_m(t)$ 是定义在区间 $I$ 上的 $m$ 个 $n$ 维列向量函数。如果存在不全为零的实常数 $k_1, k_2, \dots, k_m$，使得在区间 $I$ 上**处处恒有**

$$
k_1 \boldsymbol{\varphi}_1(t) + k_2 \boldsymbol{\varphi}_2(t) + \cdots + k_m \boldsymbol{\varphi}_m(t) \equiv \mathbf{0}, \qquad \forall t \in I
$$

就称该向量函数组在 $I$ 上**线性相关**；否则称为在 $I$ 上**线性无关**。

特别地，当向量个数恰好等于空间维数（$m = n$）时，把这 $n$ 个 $n$ 维列向量并排拼成一个 $n \times n$ 方阵，它的行列式就定义为该向量函数组的 **Wronski（朗斯基）行列式**（注意：第 7 讲标量方程是靠逐阶求导凑出 $n$ 行，而这里每个向量天生自带 $n$ 个分量，**直接按列拼成方阵取行列式，无需额外求导**！）：

$$
W[\boldsymbol{\varphi}_1, \boldsymbol{\varphi}_2, \dots, \boldsymbol{\varphi}_n](t) = \det\bigl[\boldsymbol{\varphi}_1(t),\ \boldsymbol{\varphi}_2(t),\ \dots,\ \boldsymbol{\varphi}_n(t)\bigr]
$$

和第 7 讲如出一辙，必须严守“**任意向量函数组**”与“**同一连续系数齐次方程组的 $n$ 个解**”之间的楚河汉界：

1. **对任意 $n$ 个向量函数**：若存在某点 $t_0 \in I$ 使 $W(t_0) \ne 0$，则它们在 $I$ 上必线性无关；但反过来，**线性无关推不出 $W(t) \ne 0$**！甚至 $W(t) \equiv 0$ 时它们依然可能线性无关（例如 $\boldsymbol{\varphi}_1(t) = (t, t^2)^\mathsf{T},\ \boldsymbol{\varphi}_2(t) = (t^2, t^3)^\mathsf{T}$ 在 $\mathbb{R}$ 上显然不成常数倍，线性无关，但 $W(t) = t^4 - t^4 \equiv 0$！）。
2. **对同一连续系数齐次系统 $\mathbf{x}' = A(t)\mathbf{x}$ 的 $n$ 个解向量 $\mathbf{x}_1(t), \dots, \mathbf{x}_n(t)$**：**线性无关与 Wronski 行列式非零彻底等价**！它的 $W(t)$ 在区间 $I$ 上**要么处处非零，要么恒等于零**，绝无中间地带！
   - 为什么？若某一点 $t_0 \in I$ 处 $W(t_0) = 0$，说明在单点 $t_0$ 处数值列向量线性相关，存在不全为零的常数 $c_1, \dots, c_n$ 使 $\sum_{i=1}^n c_i \mathbf{x}_i(t_0) = \mathbf{0}$。考察解函数 $\mathbf{x}(t) = \sum_{i=1}^n c_i \mathbf{x}_i(t)$：它是齐次系统的解，且满足零初值 $\mathbf{x}(t_0) = \mathbf{0}$！由初值唯一性定理，在**整个区间 $I$** 上必有 $\mathbf{x}(t) \equiv \mathbf{0}$，即 $\mathbf{x}_1, \dots, \mathbf{x}_n$ 在 $I$ 上线性相关，$W(t) \equiv 0$！

看北航 **2015 秋期末填空第 3 题**：向量函数组

$$
\mathbf{Y}_1 = \begin{pmatrix} 1 \\ x \\ 0 \end{pmatrix}, \qquad \mathbf{Y}_2 = \begin{pmatrix} \mathrm{e}^x \\ 1 \\ x \end{pmatrix}, \qquad \mathbf{Y}_3 = \begin{pmatrix} \sin x \\ \cos x \\ x \end{pmatrix}
$$

能否成为 $(-\infty, +\infty)$ 上某个连续系数线性齐次方程组的基本解组？

直接挑 $x = 0$ 看第三行：在 $x = 0$ 处，三个向量的第三个分量全是 $0$（即 $(0,\ 0,\ 0)$），三阶行列式 $W(0)$ 有一整行为零，故 **$W(0) = 0$**！（而在其他点如 $x = \pi$ 处显然 $W(\pi) \ne 0$，或仅凭 $W(0) = 0$ 已违反基本解组 $W(x)$ 处处非零的必要条件。）三秒钟直接填：**不能**！

## 系统版 Liouville 公式及其逐行求导证明

和标量高阶方程一样，齐次方程组任意 $n$ 个解的 Wronski 行列式 $W(t) = \det[\mathbf{x}_1(t), \dots, \mathbf{x}_n(t)]$ 满足极其漂亮的一阶指数公式——**Liouville（刘维尔）公式**：

$$
W(t) = W(t_0)\,\exp\!\left(\int_{t_0}^t \operatorname{tr} A(s)\,\mathrm{d}s\right), \qquad \forall t, t_0 \in I
$$

其中 $\operatorname{tr} A(s) = \sum_{i=1}^n a_{ii}(s)$ 是系数矩阵 $A(s)$ **主对角线元素之和（矩阵的迹）**！

**千万注意正负号对比**：第 7 讲标量方程 $y^{(n)} + a_1(t)y^{(n-1)} + \cdots = 0$ 的 Liouville 公式指数上带**负号** $-\int a_1(s)\,\mathrm{d}s$（因为把 $a_1 y^{(n-1)}$ 移到等号右边变成了 $-a_1$，即友矩阵的迹 $\operatorname{tr} A = -a_1$）；而这里的方程组 $\mathbf{x}' = A(t)\mathbf{x}$ 本身就在等号右边，所以指数上是**正号** $+\int \operatorname{tr} A(s)\,\mathrm{d}s$！

**核心桥接证明**：记解矩阵 $\Phi(t) = (x_{ij}(t))_{n \times n}$，其中第 $j$ 列 $\mathbf{x}_j(t)$ 满足 $x_{ij}'(t) = \sum_{k=1}^n a_{ik}(t)x_{kj}(t)$。按行列式求导法则，$W'(t) = \sum_{i=1}^n \Delta_i(t)$，其中 $\Delta_i(t)$ 是仅把 $W(t)$ 的**第 $i$ 行**元素换成导数 $(x_{i1}', x_{i2}', \dots, x_{in}')$、其余 $n-1$ 行保持原样的行列式。

把第 $i$ 行的导数替换成方程右端 $\sum_{k=1}^n a_{ik}(t)x_{kj}(t) = a_{ii}(t)x_{ij}(t) + \sum_{k \ne i} a_{ik}(t)x_{kj}(t)$：在行列式 $\Delta_i(t)$ 中，将第 $k$ 行（$k \ne i$）乘以 $-a_{ik}(t)$ 加到第 $i$ 行上（初等倍加行变换不改变行列式的值！），求和号里所有 $k \ne i$ 的非对角交叉项被一扫而光，第 $i$ 行只干干净净剩下 $a_{ii}(t)(x_{i1}, x_{i2}, \dots, x_{in})$！提出公因式 $a_{ii}(t)$，剩下的行列式正是原封不动的 $W(t)$：

$$
\Delta_i(t) = a_{ii}(t)W(t) \implies W'(t) = \left(\sum_{i=1}^n a_{ii}(t)\right)W(t) = \bigl(\operatorname{tr} A(t)\bigr)W(t)
$$

对 $W'(t) = (\operatorname{tr} A(t))W(t)$ 积分，Liouville 公式立证！

## 解空间结构、基解矩阵与标准基解矩阵

### 1. 基本解组与基解矩阵定义

取定任意 $t_0 \in I$，利用存在唯一性定理求满足标准单位基初值 $\mathbf{x}_j(t_0) = \mathbf{e}_j$（$j = 1, \dots, n$）的 $n$ 个解：它们在 $t_0$ 处的 Wronski 行列式为 $\det E = 1 \ne 0$，故线性无关；且对任意解 $\mathbf{x}(t)$，记其初值向量为 $\mathbf{c} = \mathbf{x}(t_0) = (c_1, \dots, c_n)^\mathsf{T}$，则线性组合 $\sum_{j=1}^n c_j \mathbf{x}_j(t)$ 与 $\mathbf{x}(t)$ 在 $t_0$ 处初值完全相同，由唯一性必恒等！这就证明了：**$n$ 维连续齐次系统 $\mathbf{x}' = A(t)\mathbf{x}$ 的全体解构成一个 $n$ 维实线性空间**，任意 $n$ 个线性无关解称为一个**基本解组**。

如果我们把任意一组基本解组 $\mathbf{x}_1(t), \dots, \mathbf{x}_n(t)$ 按列排成一个 $n \times n$ 矩阵函数：

$$
\Phi(t) = \bigl[\mathbf{x}_1(t),\ \mathbf{x}_2(t),\ \dots,\ \mathbf{x}_n(t)\bigr]
$$

就称 $\Phi(t)$ 为齐次系统的一个**基解矩阵**（fundamental matrix）。

**基解矩阵的双重判定准则**：一个可微的 $n \times n$ 矩阵函数 $\Phi(t)$ 是 $\mathbf{x}' = A(t)\mathbf{x}$ 的基解矩阵，**当且仅当同时满足两条**：

1. **满足矩阵微分方程**：$\Phi'(t) = A(t)\Phi(t)$（等价于 $\Phi(t)$ 的每一列都是原方程组的解）；
2. **非奇异性**：$\det \Phi(t) \ne 0$（由 Liouville 公式，**只需验证某一个时刻 $\det \Phi(t_0) \ne 0$ 即可保证在全区间 $I$ 上处处可逆**！）。

一旦手里有了基解矩阵 $\Phi(t)$，齐次系统的**通解**就浓缩成了一个极简的矩阵乘常向量：

$$
\mathbf{x}(t) = \Phi(t)\mathbf{c}, \qquad \mathbf{c} = (c_1, c_2, \dots, c_n)^\mathsf{T} \in \mathbb{R}^n
$$

### 2. 基解矩阵家族关系：为什么只能“右乘”不能“左乘”？

基解矩阵显然不唯一（换一组基底就换一个矩阵）。任意两个基解矩阵之间差什么？

**定理**：设 $\Phi(t)$ 是一个基解矩阵，则矩阵函数 $\Psi(t)$ 也是同一个齐次系统的基解矩阵，当且仅当存在**非奇异常数矩阵 $C$**（即 $\det C \ne 0$），使得

$$
\Psi(t) = \Phi(t)C
$$

**为什么必须是右乘 $\Phi(t)C$，左乘 $C\Phi(t)$ 行不行？** 亲手求一次导就明白了：

- **右乘 $\Phi(t)C$**：因为 $C$ 在右边与左边的 $A(t)$ 隔着 $\Phi(t)$ 互不干扰，$(\Phi(t)C)' = \Phi'(t)C = \bigl(A(t)\Phi(t)\bigr)C = A(t)\bigl(\Phi(t)C\bigr)$，且 $\det(\Phi C) = \det\Phi \cdot \det C \ne 0$，永远是基解矩阵！
- **左乘 $C\Phi(t)$**：求导得 $(C\Phi(t))' = C\Phi'(t) = C A(t)\Phi(t)$；而成为解矩阵要求等于 $A(t)\bigl(C\Phi(t)\bigr) = A(t)C\Phi(t)$！除非 $C$ 与 $A(t)$ 对一切 $t$ 可交换（$CA(t) = A(t)C$），否则**左乘 $C\Phi(t)$ 连原方程组的解都不是**！考场上写矩阵运算时，右乘顺序一步都不能乱！

### 3. 标准基解矩阵（规范基解矩阵 / 状态转移矩阵）

在无穷多个基解矩阵 $\Phi(t)C$ 中，最好用的是在初始时刻 $t_0$ 恰好等于**单位矩阵 $E$** 的那一个，称为在 $t = t_0$ 处的**标准基解矩阵**（教材勘误表提示：未指明 $t_0$ 时常默认 $t_0 = 0$，即满足 $\Psi(0) = E$）。

**标准基解矩阵万能归一化公式**（北航真题常考证明与计算！）：任给一个普通基解矩阵 $\Phi(t)$，怎么把它变成在 $t_0$ 处取单位阵的标准基解矩阵 $\Phi(t, t_0)$？只需挑右乘常矩阵 $C = \Phi^{-1}(t_0)$：

$$
\Phi(t, t_0) = \Phi(t)\Phi^{-1}(t_0)
$$

验证：因为 $\Phi^{-1}(t_0)$ 是非奇异常矩阵，右乘后仍是基解矩阵，且在 $t = t_0$ 处 $\Phi(t_0, t_0) = \Phi(t_0)\Phi^{-1}(t_0) = E$，由矩阵初值唯一性可知**标准基解矩阵唯一**！有了它，初值问题 $\mathbf{x}(t_0) = \mathbf{x}_0$ 的唯一解直接写为

$$
\mathbf{x}(t) = \Phi(t, t_0)\mathbf{x}_0 = \Phi(t)\Phi^{-1}(t_0)\mathbf{x}_0
$$

同时立即白捡两条漂亮的演化群性质（又名 Chapman-Kolmogorov 状态转移律）：对任意三个时刻 $t, s, t_0 \in I$，有

$$
\Phi(t, t_0) = \Phi(t)\Phi^{-1}(s)\Phi(s)\Phi^{-1}(t_0) = \Phi(t, s)\Phi(s, t_0), \qquad \bigl[\Phi(t, t_0)\bigr]^{-1} = \Phi(t_0, t)
$$

**思考与小练 1**：（北航 2025 春小测 2 压轴证明原题）设 $\Phi(x)$ 是定义在 $\mathbb{R}$ 上的 $n \times n$ 函数矩阵，已知它在 $x = 0$ 处的导数 $\left.\frac{\mathrm{d}\Phi(x)}{\mathrm{d}x}\right\rvert_{x=0}$ 存在，且对任意 $x, y \in \mathbb{R}$ 满足函数方程

$$
\Phi(x + y) = \Phi(x)\Phi(y), \qquad \Phi(0) = E
$$

试证明：$\Phi(x)$ 在整个 $\mathbb{R}$ 上可微，且存在常数矩阵 $A$，使得 $\frac{\mathrm{d}\Phi(x)}{\mathrm{d}x} = A\Phi(x)$。（提示：直接回到导数的差商极限定义 $\lim_{h \to 0}\frac{\Phi(x + h) - \Phi(x)}{h}$，注意 $\Phi(x + h) = \Phi(h + x) = \Phi(h)\Phi(x)$！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：这是一道把导数定义与矩阵指数单参数群性质结合的漂亮证明题。目标右端是左乘 $A\Phi(x)$，所以我们把 $\Phi(x + h)$ 改写为 $\Phi(h + x) = \Phi(h)\Phi(x)$，把与 $h$ 无关的 $\Phi(x)$ 提取到极限右边！

**完整解答**：

**证明**：记常数矩阵

$$
A = \left.\frac{\mathrm{d}\Phi(x)}{\mathrm{d}x}\right\rvert_{x=0} = \lim_{h \to 0}\frac{\Phi(h) - \Phi(0)}{h} = \lim_{h \to 0}\frac{\Phi(h) - E}{h}
$$

由题设，该极限矩阵 $A$ 存在。任取 $x \in \mathbb{R}$，考察 $\Phi$ 在点 $x$ 处的差商，利用实数加法交换律 $x + h = h + x$ 及条件 $\Phi(h + x) = \Phi(h)\Phi(x)$：

$$
\frac{\Phi(x + h) - \Phi(x)}{h} = \frac{\Phi(h + x) - \Phi(x)}{h} = \left(\frac{\Phi(h) - E}{h}\right)\Phi(x)
$$

令 $h \to 0$，由于右端第一个因子的极限存在且等于 $A$，而 $\Phi(x)$ 与 $h$ 无关，由矩阵函数极限的运算法则可知左端极限必存在，即 $\Phi(x)$ 在任意点 $x \in \mathbb{R}$ 处可微，且

$$
\frac{\mathrm{d}\Phi(x)}{\mathrm{d}x} = \lim_{h \to 0}\left(\frac{\Phi(h) - E}{h}\right)\Phi(x) = A\Phi(x)
$$

证毕。（注：顺手还能证明 $\Phi(x)\Phi(-x) = \Phi(0) = E$，故 $\Phi(x)$ 处处可逆，结合第 15 讲唯一性可知它正是矩阵指数 $\Phi(x) = \mathrm{e}^{Ax}$！）

**易错提醒**：如果把 $\Phi(x + h)$ 按原顺序拆成 $\Phi(x)\Phi(h)$，提取出来的是 $\Phi(x)A$；题目要求证等于 **$A\Phi(x)$**（$A$ 在左边），巧妙利用 $x + h = h + x$ 拆成 $\Phi(h)\Phi(x)$ 一步就能把 $A$ 精准摆在左边，连证 $A$ 与 $\Phi(x)$ 交换的绕路都省了！

</details>

**思考与小练 2**：已知变系数二元齐次线性方程组为

$$
\frac{\mathrm{d}\mathbf{x}}{\mathrm{d}t} = \begin{pmatrix} 1 & \dfrac{1}{t} \\[6pt] 0 & \dfrac{2}{t} \end{pmatrix}\mathbf{x}, \qquad t > 0
$$

1. 不求解方程组，已知某基解矩阵在 $t = 1$ 处满足 $\det\Phi(1) = 3$，求任意时刻 $t > 0$ 的 $\det\Phi(t)$；
2. 求出该方程组的一个基解矩阵 $\Phi(t)$，并进一步构造在 $t_0 = 1$ 处的**标准基解矩阵** $\Phi(t, 1)$。

（提示：第 1 问直接套系统版 Liouville 公式算矩阵的迹；第 2 问注意系数矩阵是**上三角阵**，先解第二个标量方程 $x_2' = \frac{2}{t}x_2$，代回第一个方程就能顺藤摸瓜解出全部基解！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：变系数系统一般求不出初等解，但**上三角或下三角变系数系统**永远能从最后一行（或第一行）逐个回代用一阶线性积分因子精确解出！

**完整解答**：

1. **用 Liouville 公式算行列式**：系数矩阵的迹为 $\operatorname{tr} A(t) = 1 + \frac{2}{t}$。由 Liouville 公式：

   $$
   \det\Phi(t) = \det\Phi(1)\,\exp\!\left(\int_1^t \left(1 + \frac{2}{s}\right)\mathrm{d}s\right) = 3\,\mathrm{e}^{(t - 1) + 2\ln t} = 3 t^2 \mathrm{e}^{t - 1}
   $$

2. **回代求解基解矩阵 $\Phi(t)$**：方程组展开为 $\begin{cases} x_1' = x_1 + \frac{1}{t}x_2 \\ x_2' = \frac{2}{t}x_2 \end{cases}$。
   - 由第二式分离变量得 $x_2(t) = c_2 t^2$。
   - **取 $c_2 = 0$**：第一式变为 $x_1' = x_1 \implies x_1 = c_1 \mathrm{e}^t$，取 $c_1 = 1$ 得第一个解向量 $\mathbf{x}_1(t) = \begin{pmatrix} \mathrm{e}^t \\ 0 \end{pmatrix}$；
   - **取 $c_2 = 1$（即 $x_2 = t^2$）**：第一式为一阶非齐次线性方程 $x_1' - x_1 = t$。乘积分因子 $\mathrm{e}^{-t}$ 得 $(x_1 \mathrm{e}^{-t})' = t\mathrm{e}^{-t}$，分部积分取一个特解 $x_1 \mathrm{e}^{-t} = -(t + 1)\mathrm{e}^{-t} \implies x_1 = -(t + 1)$，得到第二个解向量 $\mathbf{x}_2(t) = \begin{pmatrix} -(t + 1) \\ t^2 \end{pmatrix}$。
   拼成基解矩阵（顺手验算 $\det\Phi(t) = t^2 \mathrm{e}^t \ne 0$，与第 1 问吻合！）：

   $$
   \Phi(t) = \begin{pmatrix} \mathrm{e}^t & -(t + 1) \\ 0 & t^2 \end{pmatrix}
   $$

3. **归一化求 $t_0 = 1$ 处的标准基解矩阵 $\Phi(t, 1)$**：先求 $\Phi(1) = \begin{pmatrix} \mathrm{e} & -2 \\ 0 & 1 \end{pmatrix}$ 的逆矩阵（二阶逆矩阵口诀：主对调、副变号、除行列式 $\mathrm{e}$）：

   $$
   \Phi^{-1}(1) = \frac{1}{\mathrm{e}}\begin{pmatrix} 1 & 2 \\ 0 & \mathrm{e} \end{pmatrix} = \begin{pmatrix} \mathrm{e}^{-1} & 2\mathrm{e}^{-1} \\ 0 & 1 \end{pmatrix}
   $$

   **右乘**计算 $\Phi(t, 1) = \Phi(t)\Phi^{-1}(1)$：

   $$
   \Phi(t, 1) = \begin{pmatrix} \mathrm{e}^t & -(t + 1) \\ 0 & t^2 \end{pmatrix}\begin{pmatrix} \mathrm{e}^{-1} & 2\mathrm{e}^{-1} \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} \mathrm{e}^{t - 1} & 2\mathrm{e}^{t - 1} - t - 1 \\ 0 & t^2 \end{pmatrix}
   $$

   （秒验：代 $t = 1$ 得 $\begin{pmatrix} 1 & 2 - 2 \\ 0 & 1 \end{pmatrix} = E$，百分之百正确！）

**易错提醒**：求完标准基解矩阵 $\Phi(t, t_0)$ 后，第一件必做的事就是代 $t = t_0$ 看主对角是不是 $1$、非对角是不是 $0$！如果你不小心把 $\Phi^{-1}(1)$ 左乘到了前面，在 $t = 1$ 虽然也等于 $E$，但求导不再满足 $\Psi' = A\Psi$（你可以验证左乘第一行第二列变成 $-(t+1)\mathrm{e}^{-1} + 2t^2\mathrm{e}^{-1}$，不是解！），务必锁死**右乘 $\Phi(t)\Phi^{-1}(t_0)$**！

</details>

**思考与小练 3**：设连续系数齐次系统 $\mathbf{x}' = A(t)\mathbf{x}$ 的系数矩阵满足**反对称条件** $A^\mathsf{T}(t) = -A(t)$（$\forall t \in I$）。试证明：

1. 该系统的任意解向量 $\mathbf{x}(t)$ 的欧氏长度（2-范数）$\lVert\mathbf{x}(t)\rVert_2 = \sqrt{\mathbf{x}^\mathsf{T}(t)\mathbf{x}(t)}$ 是守恒不变量（与 $t$ 无关的常数）；
2. 该系统在 $t_0$ 处的标准基解矩阵 $\Phi(t, t_0)$ 对一切 $t \in I$ 都是**正交矩阵**（即 $\Phi^\mathsf{T}\Phi = E$），且其行列式恒等于 $1$。

（提示：要证含 $t$ 的数量或矩阵恒为常数，最快的方法永远是对 $t$ 求导证明导数为零！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：利用矩阵乘积求导法则对 $\mathbf{x}^\mathsf{T}(t)\mathbf{x}(t)$ 和 $\Phi^\mathsf{T}(t)\Phi(t)$ 求导，代入 $\Phi' = A\Phi$ 与 $(\Phi^\mathsf{T})' = (\Phi')^\mathsf{T} = \Phi^\mathsf{T} A^\mathsf{T} = -\Phi^\mathsf{T} A$！

**完整解答**：

**证明**：

1. 设 $\mathbf{x}(t)$ 是任意解，考察长度平方 $f(t) = \mathbf{x}^\mathsf{T}(t)\mathbf{x}(t)$ 对 $t$ 的导数：

   $$
   \begin{aligned}
   \frac{\mathrm{d}}{\mathrm{d}t}\bigl(\mathbf{x}^\mathsf{T}(t)\mathbf{x}(t)\bigr) &= \bigl(\mathbf{x}'(t)\bigr)^\mathsf{T}\mathbf{x}(t) + \mathbf{x}^\mathsf{T}(t)\mathbf{x}'(t) \\
   &= \bigl(A(t)\mathbf{x}(t)\bigr)^\mathsf{T}\mathbf{x}(t) + \mathbf{x}^\mathsf{T}(t)A(t)\mathbf{x}(t) \\
   &= \mathbf{x}^\mathsf{T}(t)\bigl(A^\mathsf{T}(t) + A(t)\bigr)\mathbf{x}(t) = \mathbf{x}^\mathsf{T}(t)\,O\,\mathbf{x}(t) = 0
   \end{aligned}
   $$

   因此 $\mathbf{x}^\mathsf{T}(t)\mathbf{x}(t) \equiv \mathbf{x}^\mathsf{T}(t_0)\mathbf{x}(t_0)$，即欧氏长度 $\lVert\mathbf{x}(t)\rVert_2$ 恒为常数。

2. 记 $\Psi(t) = \Phi(t, t_0)$，满足 $\Psi' = A\Psi$ 且 $\Psi(t_0) = E$。对乘积矩阵 $\Psi^\mathsf{T}(t)\Psi(t)$ 求导：

   $$
   \frac{\mathrm{d}}{\mathrm{d}t}\bigl(\Psi^\mathsf{T}\Psi\bigr) = (\Psi')^\mathsf{T}\Psi + \Psi^\mathsf{T}\Psi' = \Psi^\mathsf{T} A^\mathsf{T}\Psi + \Psi^\mathsf{T} A\Psi = \Psi^\mathsf{T}(A^\mathsf{T} + A)\Psi = O
   $$

   故 $\Psi^\mathsf{T}(t)\Psi(t)$ 为常值矩阵，代入 $t = t_0$ 得 $\Psi^\mathsf{T}(t)\Psi(t) \equiv \Psi^\mathsf{T}(t_0)\Psi(t_0) = E^\mathsf{T} E = E$，即 $\Phi(t, t_0)$ 恒为正交矩阵！
   又反对称矩阵主对角元素必全为零（$a_{ii} = -a_{ii} \implies a_{ii} = 0$），故 $\operatorname{tr} A(t) \equiv 0$。由 Liouville 公式得 $\det\Phi(t, t_0) = \det E \cdot \mathrm{e}^0 = 1$（即刚体旋转矩阵，屬於特殊正交群 $SO(n)$）。证毕。

**易错提醒**：对矩阵转置求导用 $(\Phi^\mathsf{T})' = (\Phi')^\mathsf{T} = (A\Phi)^\mathsf{T} = \Phi^\mathsf{T} A^\mathsf{T}$，注意穿脱法则转置后顺序对调成 $\Phi^\mathsf{T} A^\mathsf{T}$！

</details>
