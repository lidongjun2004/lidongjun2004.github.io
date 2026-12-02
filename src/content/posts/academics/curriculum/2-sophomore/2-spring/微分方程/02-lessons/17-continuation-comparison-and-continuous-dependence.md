---
title: "第 17 讲：解的延拓、比较、奇解与连续依赖"
description: "攻克最大存在区间全局延拓证明三大模板、第一第二比较定理、初值参数变分偏导公式，并贯通非线性自治系统的线性化与 Lyapunov 稳定性判据。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

上一讲的 Picard 定理只保证了积分曲线能从起点 $(x_0, y_0)$ 左右走出很小的一步 $[x_0 - h, x_0 + h]$。但走完这一小步到达右端点 $(x_1, \varphi(x_1))$ 时，只要这个新点还留在区域 $G$ 内部，我们完全可以拿它当新起点再往前走一步 $[x_1, x_1 + h_1]$！

这一讲是整门《微分方程》压轴证明题的总大本营——翻开北航 2023、2022、2018、2015 期末试卷，最后一道 9～10 分的证明大题，十有八九就出在**最大存在区间全局延拓证明**、**比较定理**或者**平衡点稳定性**上。我把每一类题的因果链与考场标准书写模板给你梳理得清清楚楚。

## 解的延拓定理与最大存在区间三大满分证明模板

### 饱和解、最大存在区间为什么只能是开区间？

设函数 $f(x, y)$ 在平面**开区域** $G$ 内连续，且关于 $y$ 满足局部 Lipschitz 条件。把过 $(x_0, y_0) \in G$ 的局部解不断向左、向右拼接延伸，直到再也无法在 $G$ 内继续向外延伸为止，最终得到的不可再延拓的解称为**饱和解**，其定义区间 $(\alpha, \beta)$ 称为**最大存在区间（或饱和定义区间）**。

**第一常识**：最大存在区间**必定是开区间 $(\alpha, \beta)$**（绝不可能是半开半闭 $(a, b]$ 或闭区间）！为什么？假若右端点 $\beta$ 包含在区间内，说明点 $(\beta, \varphi(\beta))$ 本身就在开区域 $G$ 里，由局部存在唯一性定理在 $\beta$ 处还能往右再走一小段 $[\beta, \beta + \delta]$，这就跟“不可再延拓的最大性”当场矛盾了！

那一条饱和解为什么会在某个**有限**右端点 $\beta < +\infty$（或左端点 $\alpha > -\infty$）被迫停下脚步？教材 §4.3 **解的延拓定理（及无界域推论）**给出了穷尽无遗的答案：

- 若 $G$ 是有界开区域，当 $x \to \beta^-$（及 $x \to \alpha^+$）时，积分曲线上的点 $(x, \varphi(x))$ 到区域边界 $\partial G$ 的距离必趋于 $0$（即**一头撞上区域 $G$ 的边界**）；
- **全平面 $G = \mathbb{R}^2$ 上的黄金推论（考场证明核心武器！）**：若 $f(x, y)$ 在整个 $\mathbb{R}^2$（或带形域 $(a, b) \times \mathbb{R}$）上连续且对 $y$ 局部 Lipschitz（例如 $f_y$ 连续），平面根本没有有限边界可撞！如果右端点 $\beta < +\infty$ 是有限数，唯一的死法就是**解在有限时间内无界爆破（blow-up）**：

  $$
  \beta < +\infty \implies \limsup_{x \to \beta^-}\lvert\varphi(x)\rvert = +\infty \quad \bigl(\text{逆否命题: 只要在有限区间上 } \lvert\varphi(x)\rvert \text{ 有界, 必有 } \beta = +\infty\text{}\bigr)
  $$

看懂了这个逆否命题，北航期末压轴题最常考的“**证明过 $(x_0, y_0)$ 的解在 $(-\infty, +\infty)$（或 $[x_0, +\infty)$）上全局存在**”，核心套路只有一句话：**先点明局部存在唯一可延拓至最大区间 $(\alpha, \beta)$，再用下面三套模板之一证明 $\lvert\varphi(x)\rvert$ 有界不会爆破**！

### 模板一：常数平衡解“上下夹逼”有界法（出镜率最高！）

适用特征：右端 $f(x, y)$ 含有关于 $y$ 的因式，令其为零能直接看出两条水平常数解 $y \equiv c_1$ 和 $y \equiv c_2$，且初值 $y_0$ 恰好夹在 $[c_1, c_2]$ 之间！（**2023 春期末填空第 1 题、2022 春期末第四大题、2018 秋期末第五大题、2025 春第 15 周作业全部考的这一招！**）

我们直接拿 **北航 2022 春期末压轴大题**示范满分标准书写步骤：

> **真题示范**：证明方程 $\frac{\mathrm{d}y}{\mathrm{d}x} = (y - 2)(y - 1)\mathrm{e}^{x^2 + y^2}$ 经过点 $(x_0, y_0)$（其中 $1 \le y_0 \le 2$）的解的最大存在区间为 $(-\infty, +\infty)$。

**标准四步书写模板**：

1. **验局部存在唯一与延拓前提**：记 $f(x, y) = (y - 2)(y - 1)\mathrm{e}^{x^2 + y^2}$。显然 $f$ 及偏导数 $\frac{\partial f}{\partial y} = \bigl[2y - 3 + 2y(y - 2)(y - 1)\bigr]\mathrm{e}^{x^2 + y^2}$ 在全平面 $\mathbb{R}^2$ 上处处连续，故满足局部 Lipschitz 条件。由存在唯一性及延拓定理，过 $(x_0, y_0)$ 的解 $y = \varphi(x)$ 唯一存在，设其最大存在区间为 $(\alpha, \beta)$。
2. **挑出边界常数解**：显然常值函数 $y_1(x) \equiv 1$ 与 $y_2(x) \equiv 2$ 均使右端为零，都是原方程定义在 $(-\infty, +\infty)$ 上的解。
   - 若 $y_0 = 1$ 或 $y_0 = 2$，由初值唯一性直接得 $\varphi(x) \equiv 1$ 或 $\varphi(x) \equiv 2$，定义区间显然为 $(-\infty, +\infty)$。
3. **用唯一性锁死带形有界界栏（核心得分句！）**：当 $1 < y_0 < 2$ 时，断言在最大存在区间 $(\alpha, \beta)$ 上恒有 **$1 < \varphi(x) < 2$**！
   反设不然，由连续函数介值定理，必存在某点 $x_1 \in (\alpha, \beta)$ 使得 $\varphi(x_1) = 1$（或 $\varphi(x_1) = 2$）。这意味着解曲线 $y = \varphi(x)$ 与常数解 $y \equiv 1$（或 $y \equiv 2$）在同一点 $(x_1, 1)$ 处相交，违反了过点 $(x_1, 1)$ 初值问题解的唯一性（否则必有 $\varphi(x) \equiv 1$，与 $\varphi(x_0) = y_0 \in (1, 2)$ 矛盾）！
4. **由有界性推出无有限爆破**：因此在整个 $(\alpha, \beta)$ 上恒有 $\lvert\varphi(x)\rvert < 2$ 有界。由全平面延拓定理推论，若 $\beta < +\infty$（或 $\alpha > -\infty$），解在端点处必无界，矛盾！故必有 $\alpha = -\infty,\ \beta = +\infty$，最大存在区间为 $(-\infty, +\infty)$。$\blacksquare$

（再回头秒看 **2023 春期末填空第 1 题**：$y' = \frac{y(y - 2)}{1 + y^2 + x^2},\ y(x_0) = 1$ 的饱和定义区间——$y \equiv 0$ 和 $y \equiv 2$ 把初值 $1$ 死死夹在 $(0, 2)$ 里有界，一秒钟直接填 **$(-\infty, +\infty)$**！）

### 模板二：右端有界或线性增长控制法

如果没有现成的两条水平常数解夹住（比如 **2015 秋期末填空第 1 题** $y' = \frac{1}{x^2 + \sin(xy) + 2}$），看右端绝对值：因为 $x^2 + \sin(xy) + 2 \ge 0 - 1 + 2 = 1$，全平面恒有斜率界 **$\lvert f(x, y)\rvert \le 1$**！

由积分估值（或后面紧接着讲的比较定理）：在最大区间 $(\alpha, \beta)$ 上，对任意 $x$ 有

$$
\lvert\varphi(x)\rvert \le \lvert y_0\rvert + \left\lvert\int_{x_0}^x \lvert f(s, \varphi(s))\rvert\,\mathrm{d}s\right\rvert \le \lvert y_0\rvert + \lvert x - x_0\rvert
$$

若 $\beta < +\infty$，则在 $(x_0, \beta)$ 上 $\lvert\varphi(x)\rvert \le \lvert y_0\rvert + (\beta - x_0) < +\infty$ 有界，不可能发生有限时间爆破！更一般地，只要满足关于 $y$ 的**次线性/线性增长条件** $\lvert f(x, y)\rvert \le a(x)\lvert y\rvert + b(x)$（$a, b$ 在 $\mathbb{R}$ 上非负连续），套 Bellman 引理同样排除任何有限点爆破，饱和区间必为 $(-\infty, +\infty)$！

### 模板三：单向能量耗散法（证半轴 $[x_0, +\infty)$ 全局存在且趋于 $0$）

适用特征（**2015 秋期末压轴大题 & 2025 春第 15 周作业习题 4.3 第 3 题**）：已知 $f(y)$ 在 $\mathbb{R}$ 上连续可微，且当 $y \ne 0$ 时满足回复力耗散条件 **$y f(y) < 0$**（连带由连续性必有 $f(0) = 0$！），证 $y' = f(y),\ y(x_0) = y_0$ 在 $[x_0, +\infty)$ 上存在且 $\lim_{x \to +\infty} y(x) = 0$。

注意：这道题只能证**向右 $[x_0, +\infty)$** 全局存在，向左可能爆破（比如取 $f(y) = -y^3$，满足 $y(-y^3) = -y^4 < 0$，向右衰减趋于 $0$，向左在有限远处爆破）！证明动作极其优雅：

1. 构造平方距离函数 $g(x) = \bigl(y(x)\bigr)^2 \ge 0$。求导得 $g'(x) = 2y(x)y'(x) = 2y f(y) \le 0$！所以在右半最大区间 $[x_0, \beta)$ 上 $g(x)$ 单调不增，$0 \le g(x) \le y_0^2 \implies \lvert y(x)\rvert \le \lvert y_0\rvert$ 有界！由延拓定理立得右端点 **$\beta = +\infty$**，即在 $[x_0, +\infty)$ 上全局存在！
2. 证极限为 $0$（若 $y_0 = 0$ 则 $y \equiv 0$ 显然；不妨设 $y_0 > 0$，由唯一性知在 $[x_0, +\infty)$ 上恒有 $0 < y(x) \le y_0$ 且单调递减）：单调有下界必存在极限 $\lim_{x \to +\infty} y(x) = c \ge 0$。反设 $c > 0$，在紧区间 $[c, y_0]$ 上连续负函数 $f(y)$ 有严格负的最大值 $-m < 0$（即 $f(y) \le -m < 0$），则 $y'(x) \le -m \implies y(x) \le y_0 - m(x - x_0) \to -\infty$（$x \to +\infty$），与 $y(x) > 0$ 矛盾！故必有 $c = 0$！

## 第一与第二比较定理（北航 2023 春期末压轴原题！）

不想解复杂方程时，找一个斜率处处比它大的简单方程当“天花板”、找一个斜率处处比它小的方程当“地板”，就能把未知解严丝合缝夹在中间：

**定理（第一比较定理，教材定理 4.3.2）**：设 $f(x, y), F(x, y)$ 在区域 $G$ 上均满足解的存在唯一性条件，且在 $G$ 上处处成立**严格不等式**

$$
f(x, y) < F(x, y), \qquad \forall (x, y) \in G
$$

记同一初值 $y(x_0) = y_0$ 下方程 $y' = f(x, y)$ 与 $y' = F(x, y)$ 的解分别为 $\varphi(x)$ 与 $\Phi(x)$，则在它们共同存在的区间上：

$$
\begin{cases}
\varphi(x) < \Phi(x), & \text{当 } x > x_0 \text{ 时} \\
\varphi(x) > \Phi(x), & \text{当 } x < x_0 \text{ 时}
\end{cases}
$$

（若把条件放宽为非严格不等式 $f(x, y) \le F(x, y)$，通过引入微扰 $F_n(x, y) = F(x, y) + \frac{1}{n}$ 配合连续依赖性取 $n \to \infty$ 极限，即得**第二比较定理**：在 $x > x_0$ 时 $\varphi(x) \le \Phi(x)$，在 $x < x_0$ 时 $\varphi(x) \ge \Phi(x)$！注意左侧 $x < x_0$ 不等号**反向**，因为斜率大的直线往左倒退时位置反而更低！）

**第一比较定理两步满分证法（2023 春期末第五大题 9 分原题，必背！）**：

1. **先证 $x_0$ 右侧小邻域保序**：作差函数 $z(x) = \Phi(x) - \varphi(x)$，则 $z(x_0) = y_0 - y_0 = 0$。算起点处的导数：

   $$
   z'(x_0) = F(x_0, y_0) - f(x_0, y_0) > 0
   $$

   由 $z'(x)$ 的连续性（保号性），存在 $\delta > 0$，使得当 $x \in (x_0, x_0 + \delta)$ 时 $z'(x) > 0$，结合 $z(x_0) = 0$ 知在该右侧小邻域内严格有 **$z(x) > 0$**。
2. **首零点反证延拓至全右侧区间**：反设在 $x > x_0$ 的某处结论失效，即非空集合 $E = \{x > x_0 \mid z(x) \le 0\} \ne \varnothing$。取下确界（首个追平点）$x_1 = \inf E$。由第 1 步知 $x_1 \ge x_0 + \delta > x_0$，由 $z$ 的连续性必有 **$z(x_1) = 0$**（即此刻两曲线相交：$\Phi(x_1) = \varphi(x_1) =: y_1$），且在左侧 $(x_0, x_1)$ 上恒有 $z(x) > 0$！
   一方面，函数从正值降到 $z(x_1) = 0$，左导数定义迫使

   $$
   z'(x_1) = \lim_{x \to x_1^-}\frac{z(x) - z(x_1)}{x - x_1} = \lim_{x \to x_1^-}\frac{z(x)}{x - x_1} \le 0
   $$

   但另一方面，在交点 $(x_1, y_1)$ 处代入微分方程条件，却有

   $$
   z'(x_1) = F(x_1, y_1) - f(x_1, y_1) > 0
   $$

   一正一非正，尖锐矛盾！故对一切 $x > x_0$ 恒有 $\varphi(x) < \Phi(x)$。$\blacksquare$

## 解对初值与参数的连续依赖及变分偏导公式

在实际测量里，初始位置 $y_0$ 或物理参数 $\lambda$ 总有微小误差。教材 §4.5 证明了两个让人放心的结论：

1. **连续依赖性（定理 4.5.1）**：若 $f(x, y, \lambda)$ 连续且关于 $y$ 局部 Lipschitz，基准解 $\varphi(x; x^*, y^*, \lambda^*)$ 在紧区间 $[a, b]$ 上有定义，则当 $(x_0, y_0, \lambda)$ 充分接近 $(x^*, y^*, \lambda^*)$ 时，扰动解也在整个 $[a, b]$ 上有定义，且在 $[a, b]$ 上一致逼近基准解（用 Bellman 引理立得同起点初值扰动界 $\lvert\varphi(x; x_0, y_1) - \varphi(x; x_0, y_2)\rvert \le \lvert y_1 - y_2\rvert\mathrm{e}^{L\lvert x - x_0\rvert}$）。
2. **对初值与参数的可微性及三大变分公式（定理 4.5.4，北航作业与选择必考计算题！）**：
   若 $f(x, y, \lambda)$ 及其偏导数 $f_y, f_\lambda$ 均连续，记初值问题 $y' = f(x, y, \lambda),\ y(x_0) = y_0$ 的解为 $y = \varphi(x; x_0, y_0, \lambda)$，则 $\varphi$ 对 $x_0, y_0, \lambda$ 均连续可微！

**怎么不死背公式、考场五秒推出这三个偏导数？** 直接把恒等式 $\frac{\partial \varphi}{\partial x} = f(x, \varphi, \lambda)$ 和初值恒等式 $\varphi(x_0; x_0, y_0, \lambda) \equiv y_0$ 对目标字母求偏导（混合偏导交换次序）：

- **对纵初值 $y_0$ 的偏导 $z_1(x) = \frac{\partial \varphi}{\partial y_0}$**：方程两边对 $y_0$ 求偏导得一阶线性齐次**变分方程** $z_1'(x) = f_y(x, \varphi, \lambda)z_1(x)$；初值式 $\varphi(x_0; x_0, y_0, \lambda) = y_0$ 两边对 $y_0$ 求偏导得 **$z_1(x_0) = 1$**！直接写出指数解：

  $$
  \frac{\partial \varphi}{\partial y_0}(x; x_0, y_0, \lambda) = \exp\!\left(\int_{x_0}^x f_y\bigl(s, \varphi(s; x_0, y_0, \lambda), \lambda\bigr)\,\mathrm{d}s\right)
  $$

- **对横初值 $x_0$ 的偏导 $z_2(x) = \frac{\partial \varphi}{\partial x_0}$**：满足同一个线性齐次变分方程 $z_2'(x) = f_y(x, \varphi, \lambda)z_2(x)$！**最关键的是初值怎么来**：在恒等式 $\varphi(x_0; x_0, y_0, \lambda) \equiv y_0$ 两边对 **$x_0$ 求全导数**（注意 $x_0$ 在括号里出现了**两次**！）：

  $$
  \left.\frac{\partial \varphi}{\partial x}\right\rvert_{x=x_0} \cdot 1 + \left.\frac{\partial \varphi}{\partial x_0}\right\rvert_{x=x_0} = 0 \implies z_2(x_0) = -\varphi'(x_0) = -f(x_0, y_0, \lambda)
  $$

  代入齐次解立刻拿到带负号的公式：

  $$
  \frac{\partial \varphi}{\partial x_0}(x; x_0, y_0, \lambda) = -f(x_0, y_0, \lambda)\,\exp\!\left(\int_{x_0}^x f_y\bigl(s, \varphi(s; x_0, y_0, \lambda), \lambda\bigr)\,\mathrm{d}s\right)
  $$

- **对参数 $\lambda$ 的偏导 $z_3(x) = \frac{\partial \varphi}{\partial \lambda}$**：两边对 $\lambda$ 求偏导满足非齐次线性变分方程 $z_3'(x) = f_y(x, \varphi, \lambda)z_3(x) + f_\lambda(x, \varphi, \lambda)$，且初值 **$z_3(x_0) = 0$**！

看李翠萍老师习题课例 1：设 $y = \varphi(x; x_0, y_0)$ 是 $y' = (y - 1)\mathrm{e}^{xy}$ 满足 $y(x_0) = y_0$ 的解，求在 $(x_0, y_0) = (0, 1)$ 处的 $\frac{\partial \varphi}{\partial x_0}$ 与 $\frac{\partial \varphi}{\partial y_0}$。

1. **先抓出该基准初值下的特解（必能一眼看出来！）**：当 $(x_0, y_0) = (0, 1)$ 时，常值函数 **$y = \varphi(x; 0, 1) \equiv 1$** 显然满足方程与初值！
2. **算沿基准解的 $f_y$**：$f_y(x, y) = \mathrm{e}^{xy} + (y - 1)x\mathrm{e}^{xy}$，代入基准解 $y \equiv 1$ 得 $f_y(s, 1) = \mathrm{e}^s$！
3. **代公式口算**：
   - $\left.\frac{\partial \varphi}{\partial x_0}\right\rvert_{(0,1)} = -f(0, 1)\mathrm{e}^{\int_0^x \mathrm{e}^s\,\mathrm{d}s} = 0$（因为 $f(0, 1) = (1 - 1)\mathrm{e}^0 = 0$！）；
   - $\left.\frac{\partial \varphi}{\partial y_0}\right\rvert_{(0,1)} = \mathrm{e}^{\int_0^x \mathrm{e}^s\,\mathrm{d}s} = \mathrm{e}^{\mathrm{e}^x - 1}$！三十秒满分到手！

## 非线性自治系统的平衡点稳定性（Lyapunov 理论）

最后，我们把第 15 讲线性相图拓展到教材第 5 章的**非线性自治系统** $\frac{\mathrm{d}\mathbf{x}}{\mathrm{d}t} = \mathbf{f}(\mathbf{x})$（设原点 $\mathbf{x} = \mathbf{0}$ 是孤立平衡点，即 $\mathbf{f}(\mathbf{0}) = \mathbf{0}$；若平衡点在 $\mathbf{x}_* \ne \mathbf{0}$，作平移 $\mathbf{u} = \mathbf{x} - \mathbf{x}_*$ 移至原点即可）。

### 1. 稳定与渐近稳定的几何定义

- **Lyapunov 稳定**：对任意给定的安全圈半径 $\varepsilon > 0$，总能找到一个足够小的出发圈半径 $\delta(\varepsilon) > 0$，只要初始状态落在 $\lVert\mathbf{x}_0\rVert < \delta$ 内，后续整条轨线对**一切 $t \ge t_0$** 都永远不跑出安全圈（$\lVert\mathbf{x}(t; t_0, \mathbf{x}_0)\rVert < \varepsilon$）。反之称为**不稳定**。
- **渐近稳定**：首先必须是 Lyapunov 稳定的，而且还存在吸引半径 $\delta_0 > 0$，只要 $\lVert\mathbf{x}_0\rVert < \delta_0$，当 $t \to +\infty$ 时轨线还会**主动收缩回到平衡点**：$\lim_{t \to +\infty}\mathbf{x}(t; t_0, \mathbf{x}_0) = \mathbf{0}$。（典型对比：无阻尼单摆小幅摆动是 Lyapunov 稳定但非渐近稳定；加一点空气阻尼就变成渐近稳定！）

### 2. 第一方法：一次近似（雅可比线性化）判别定理

在原点附近将光滑非线性场 $\mathbf{f}(\mathbf{x})$ 做一阶泰勒展开：$\mathbf{x}' = A\mathbf{x} + \mathbf{g}(\mathbf{x})$，其中一次近似矩阵 $A = J(\mathbf{0}) = \left(\frac{\partial f_i}{\partial x_j}(\mathbf{0})\right)_{n \times n}$ 是 $\mathbf{f}$ 在原点处的 **Jacobi（雅可比）矩阵**，高阶无穷小满足 $\lim_{\lVert\mathbf{x}\rVert \to 0}\frac{\lVert\mathbf{g}(\mathbf{x})\rVert}{\lVert\mathbf{x}\rVert} = 0$。Lyapunov 一次近似定理给出了极其干脆的三分法：

1. **全负实部 $\implies$ 渐近稳定**：若雅可比矩阵 $A$ 的**全部特征值都具有严格负实部**（$\operatorname{Re}\lambda_i < 0,\ \forall i$；二维时即 $\operatorname{tr} A < 0$ 且 $\det A > 0$），无论高阶非线性项 $\mathbf{g}(\mathbf{x})$ 长什么样，原非线性系统的零解必**局部渐近稳定**！
2. **存在正实部 $\implies$ 不稳定**：若 $A$ **至少有一个特征值具有严格正实部**（$\exists i,\ \operatorname{Re}\lambda_i > 0$），原非线性系统的零解必**不稳定**！
3. **临界情形（实部全 $\le 0$ 但存在 $\operatorname{Re}\lambda_i = 0$，如纯虚根线性中心）**：**一次近似法失效**！此时微弱的高阶非线性项 $\mathbf{g}(\mathbf{x})$ 决定了轨线是缓慢螺旋向内（渐近稳定）、闭合（稳定）还是螺旋向外（不稳定），绝不能直接套线性结论，必须请出下面的第二方法或极坐标变换！

### 3. 第二方法：Lyapunov 直接法（构造能量函数 $V$）

俄国数学家 Lyapunov 想到一个极其高明的物理直觉：不需要解方程，只要在原点某邻域 $U$ 内构造一个光滑的“广义能量碗”函数 $V(\mathbf{x})$，满足 $V(\mathbf{0}) = 0$ 且在 $\mathbf{x} \ne \mathbf{0}$ 时严格 **$V(\mathbf{x}) > 0$**（称为**正定函数**，最常试探带权平方和 $V(x, y) = a x^2 + b y^2$，$a, b > 0$！），然后算能量沿着系统轨线随时间的变化率（**全导数**）：

$$
\dot{V}(\mathbf{x}) = \left.\frac{\mathrm{d}}{\mathrm{d}t}V\bigl(\mathbf{x}(t)\bigr)\right\rvert_{\mathbf{x}'=\mathbf{f}(\mathbf{x})} = \nabla V(\mathbf{x}) \cdot \mathbf{f}(\mathbf{x}) = \frac{\partial V}{\partial x}f_1(x, y) + \frac{\partial V}{\partial y}f_2(x, y)
$$

- **稳定性定理**：若在 $U$ 内 $\dot{V}(\mathbf{x}) \le 0$（常负/半负定，能量只减不增，爬不出等高线碗口），则零解 **Lyapunov 稳定**；
- **渐近稳定性定理**：若在 $U \setminus \{\mathbf{0}\}$ 内严格 **$\dot{V}(\mathbf{x}) < 0$**（负定，能量只要不在碗底就一刻不停漏光），则零解**渐近稳定**！
- **不稳定性定理（Chetaev / Lyapunov）**：若 $\dot{V}$ 定号且在原点任意小邻域内存在使 $V$ 与 $\dot{V}$ **同号**的点（例如 $V$ 正定且 $\dot{V}$ 正定，能量往外猛涨），则零解**不稳定**！

我们用北航 **2006 秋期末第五大题**把一次近似与临界情形极坐标/Lyapunov 分析一次打通：讨论参数 $a \in \mathbb{R}$ 取何值时，非线性系统

$$
\begin{cases}
x' = -y + x^3 \\
y' = x + a y + x y^2
\end{cases}
$$

的零解渐近稳定或不稳定？

1. **算原点雅可比矩阵**：$A = J(0, 0) = \begin{pmatrix} 0 & -1 \\ 1 & a \end{pmatrix}$，特征方程 $\lambda^2 - a\lambda + 1 = 0$，两根之积 $\Delta = 1 > 0$，两根之和（实部两倍）$\tau = a$：
   - 当 **$a < 0$** 时：两特征值实部均为负（$a \le -2$ 为负实根，$-2 < a < 0$ 为负实部复根），由一次近似定理，零解**渐近稳定**；
   - 当 **$a > 0$** 时：特征值具有正实部，由一次近似定理，零解**不稳定**。
2. **攻克临界情形 $a = 0$（线性化特征值为 $\pm \mathrm{i}$，一次近似法失效！）**：此时方程组为 $\begin{cases} x' = -y + x^3 \\ y' = x + x y^2 \end{cases}$。改换极坐标 $x = r\cos\theta,\ y = r\sin\theta$：
   - 径向：$r r' = x x' + y y' = x^4 + x y^3 = r^4(\cos^4\theta + \cos\theta\sin^3\theta)$，即 $r' = r^3(\cos^4\theta + \cos\theta\sin^3\theta)$；
   - 角向：$r^2 \theta' = x y' - y x' = x^2 + y^2 + x^2 y^2 - x^3 y = r^2 + O(r^4)$，在原点充分小邻域内 $\theta' = 1 + O(r^2) > 0$。
   两式相除得极坐标轨线方程 $\frac{\mathrm{d}r}{\mathrm{d}\theta} = r^3(\cos^4\theta + \cos\theta\sin^3\theta) + O(r^5)$。从初值 $r(0) = r_0 > 0$（充分小）绕原点逆时针走一周到 $\theta = 2\pi$，积分得一圈后的半径净增量：

   $$
   \Delta r = r(2\pi) - r_0 = r_0^3 \int_0^{2\pi} (\cos^4\theta + \cos\theta\sin^3\theta)\,\mathrm{d}\theta + O(r_0^5) = \frac{3\pi}{4}r_0^3 + O(r_0^5) > 0
   $$

   （其中奇函数项积分为 $0$，$\int_0^{2\pi}\cos^4\theta\,\mathrm{d}\theta = \frac{3\pi}{4} > 0$。）每转一圈半径都严格外扩，轨线螺旋远离原点，故 **$a = 0$ 时零解仍然不稳定**！综上，$a < 0$ 时渐近稳定，$a \ge 0$ 时不稳定。（注：若考题把第二式改为对称耗散/发散项 $y' = x + y^3$，则 $V = \frac{1}{2}(x^2 + y^2)$ 的全导数 $\dot{V} = x^4 + y^4 > 0$ 正定，连极坐标都不用换，一行直接由 Lyapunov 定理判不稳定！）

**思考与小练 1**：（北航 2018 秋期末第五大题 10 分原题）证明：对任意 $(x_0, y_0) \in \mathbb{R} \times (-1, 1)$，初值问题

$$
\frac{\mathrm{d}y}{\mathrm{d}x} = (1 - y^2)\mathrm{e}^{x y^2}, \qquad y(x_0) = y_0
$$

的解存在、唯一，且其最大存在区间为 $(-\infty, +\infty)$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：标准模板一原题！找出两条水平平衡直线 $y \equiv 1$ 和 $y \equiv -1$，按四步法规范书写即可拿满 10 分。

**完整解答**：

**证明**：

1. **局部存在唯一性**：记 $f(x, y) = (1 - y^2)\mathrm{e}^{x y^2}$。显然 $f(x, y)$ 及偏导数

   $$
   \frac{\partial f}{\partial y} = \bigl[-2y + 2xy(1 - y^2)\bigr]\mathrm{e}^{x y^2}
   $$

   在全平面 $\mathbb{R}^2$ 上处处连续，从而 $f$ 关于 $y$ 满足局部 Lipschitz 条件。由解的存在唯一性与延拓定理，过点 $(x_0, y_0) \in \mathbb{R} \times (-1, 1)$ 的初值问题存在唯一饱和解 $y = \varphi(x)$，设其最大存在区间为 $(\alpha, \beta)$。
2. **边界常数解与不相交性**：注意到常值函数 $y_+(x) \equiv 1$ 与 $y_-(x) \equiv -1$ 均满足微分方程（右端恒为 $0$）。断言对一切 $x \in (\alpha, \beta)$ 恒有

   $$
   -1 < \varphi(x) < 1
   $$

   反设不然，因 $-1 < \varphi(x_0) = y_0 < 1$，由连续函数介值定理，必存在某点 $x_1 \in (\alpha, \beta)$ 使得 $\varphi(x_1) = 1$ 或 $\varphi(x_1) = -1$。不妨设 $\varphi(x_1) = 1$，则 $\varphi(x)$ 与常数解 $y_+ \equiv 1$ 满足同一初值条件 $y(x_1) = 1$，由解的唯一性必有 $\varphi(x) \equiv 1$，这与 $\varphi(x_0) = y_0 < 1$ 矛盾！
3. **全局延拓结论**：因此在整个最大存在区间 $(\alpha, \beta)$ 上恒有 $\lvert\varphi(x)\rvert < 1$ 有界。由于 $f(x, y)$ 定义在全平面 $\mathbb{R}^2$ 上，根据延拓定理的无界域推论，若 $\alpha > -\infty$ 或 $\beta < +\infty$，解在有限端点处必无界，矛盾！故必有 $\alpha = -\infty,\ \beta = +\infty$，该解的定义区间为 $(-\infty, +\infty)$。证毕。

**易错提醒**：书写第 1 步时一定要明确写出“$f$ 与 $\frac{\partial f}{\partial y}$ 在 $\mathbb{R}^2$ 上连续，故满足局部 Lipschitz 条件”，不要只写“$f$ 连续”——因为单靠 $f$ 连续推不出唯一性，第 2 步的“不相交矛盾”就失去了法律依据！

</details>

**思考与小练 2**：（北航 2025 春第 16 周作业习题 4.5 第 2 题 & 2007 秋选择题同类）设 $y = \varphi(x; x_0, y_0)$ 是微分方程

$$
\frac{\mathrm{d}y}{\mathrm{d}x} = \sin(xy)
$$

满足初值条件 $y(x_0) = y_0$ 的解。求在基准初值 $(x_0, y_0) = (0, 0)$ 处的偏导数

$$
\left.\frac{\partial \varphi}{\partial x_0}\right\rvert_{(0, 0)} \quad \text{与} \quad \left.\frac{\partial \varphi}{\partial y_0}\right\rvert_{(0, 0)}
$$

如果把右端换成 $y' = \mathrm{e}^{x^3}\sin(x^2 y)$（2007 秋期末真题），求在 $(0, 0)$ 处的 $\left.\frac{\partial \varphi}{\partial y_0}\right\rvert_{(0, 0)}$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先观察在 $(x_0, y_0) = (0, 0)$ 处的基准解显然都是零函数 $\varphi(x; 0, 0) \equiv 0$！算出 $f_y(x, 0)$ 后代入指数积分公式一步出结果。

**完整解答**：

1. **对方程 $y' = \sin(xy)$**：
   - 基准解：过 $(0, 0)$ 时，$y \equiv 0$ 满足方程与初值，由唯一性知 $\varphi(x; 0, 0) \equiv 0$。
   - 计算偏导：$f(x, y) = \sin(xy)$，则 $f_y(x, y) = x\cos(xy)$。沿基准解 $y = 0$ 代入得

     $$
     f_y\bigl(s, \varphi(s; 0, 0)\bigr) = s\cos 0 = s
     $$

   - 代入变分公式：因 $f(0, 0) = \sin 0 = 0$，立得

     $$
     \left.\frac{\partial \varphi}{\partial x_0}\right\rvert_{(0, 0)} = -f(0, 0)\mathrm{e}^{\int_0^x s\,\mathrm{d}s} = 0, \qquad \left.\frac{\partial \varphi}{\partial y_0}\right\rvert_{(0, 0)} = \mathrm{e}^{\int_0^x s\,\mathrm{d}s} = \mathrm{e}^{\frac{1}{2}x^2}
     $$

2. **对方程 $y' = \mathrm{e}^{x^3}\sin(x^2 y)$（2007 真题）**：
   - 过 $(0, 0)$ 的基准解同样为 $\varphi(x; 0, 0) \equiv 0$；
   - $f_y(x, y) = x^2 \mathrm{e}^{x^3}\cos(x^2 y)$，沿 $y = 0$ 有 $f_y(s, 0) = s^2 \mathrm{e}^{s^3}$；
   - 积分 $\int_0^x s^2 \mathrm{e}^{s^3}\,\mathrm{d}s = \frac{1}{3}(\mathrm{e}^{x^3} - 1)$，故

     $$
     \left.\frac{\partial \varphi}{\partial y_0}\right\rvert_{(0, 0)} = \exp\!\left(\frac{\mathrm{e}^{x^3} - 1}{3}\right)
     $$

**易错提醒**：注意积分 $\int_0^x s^2 \mathrm{e}^{s^3}\,\mathrm{d}s$ 在下限 $s = 0$ 处 $\mathrm{e}^0 = 1$，千万别漏减下限写成了 $\exp(\frac{1}{3}\mathrm{e}^{x^3})$！检验对不对只需令 $x = x_0 = 0$：$\frac{\partial \varphi}{\partial y_0}$ 在 $x = x_0$ 处**永远必须等于 $1$**！

</details>

**思考与小练 3**：试用 **Lyapunov 直接法**（构造形如 $V(x, y) = a x^2 + b y^2$ 的正定函数）判断非线性自治系统

$$
\begin{cases}
\dfrac{\mathrm{d}x}{\mathrm{d}t} = -2y - x^3 \\[6pt]
\dfrac{\mathrm{d}y}{\mathrm{d}t} = 3x - y^5
\end{cases}
$$

零解 $(0, 0)$ 的稳定性。（提示：先算原点雅可比矩阵特征值发现是纯虚根 $\pm \mathrm{i}\sqrt{6}$，一次近似法失效！调整二次型权系数 $a, b > 0$ 把一次交叉项 $xy$ 彻底抵消掉！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：原点雅可比矩阵为 $\begin{pmatrix} 0 & -2 \\ 3 & 0 \end{pmatrix}$，特征值 $\pm \mathrm{i}\sqrt{6}$ 实部为零，属于一次近似失效的临界情形！必须靠 Lyapunov 函数配掉交叉项 $-4a xy + 6b xy = 0$。

**完整解答**：

1. **构造待定权系数的正定函数**：设 $V(x, y) = a x^2 + b y^2$（$a > 0,\ b > 0$）。计算 $V$ 沿原方程组轨线的全导数：

   $$
   \dot{V}(x, y) = 2a x(-2y - x^3) + 2b y(3x - y^5) = (-4a + 6b)xy - 2a x^4 - 2b y^6
   $$

2. **消去变号交叉项 $xy$**：为使 $-4a + 6b = 0$，取正数 **$a = 3,\ b = 2$**！即取正定 Lyapunov 函数

   $$
   V(x, y) = 3x^2 + 2y^2
   $$

   （显然 $V(0, 0) = 0$，且当 $(x, y) \ne (0, 0)$ 时 $V(x, y) > 0$。）此时沿轨线的全导数化简为

   $$
   \dot{V}(x, y) = -6x^4 - 4y^6
   $$

3. **判定渐近稳定性**：对一切 $(x, y) \ne (0, 0)$，恒有 $\dot{V}(x, y) = -6x^4 - 4y^6 < 0$（即 $\dot{V}$ 严格负定！）。由 Lyapunov 渐近稳定性定理，该非线性系统的零解 $(0, 0)$ **渐近稳定**（而且因为 $V(x, y) \to +\infty\ (x^2+y^2 \to \infty)$，它在全平面大范围渐近稳定！）。

**易错提醒**：这就是配权二次型 $V = ax^2 + by^2$ 的标准模板——遇到临界纯虚根系统 $\begin{cases} x' = -\alpha y + \text{高阶耗散} \\ y' = \beta x + \text{高阶耗散} \end{cases}$（$\alpha, \beta > 0$），直接取 **$V = \beta x^2 + \alpha y^2$**，交叉项 $2\beta x(-\alpha y) + 2\alpha y(\beta x) = 0$ 百发百中抵消，只剩干净的高次偶数幂定号项！

</details>
