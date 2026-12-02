---
title: "第 9 讲：非齐次线性方程、待定系数与常数变易"
description: "打通常系数非齐次方程的待定系数重根修正表、逆算子速算法与高阶 Lagrange 常数变易法，揭示受迫共振的数学与物理本质。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

由第 7 讲的解流形结构定理，解非齐次线性微分方程 $L[y] = f(x)$ 的任务被干净地劈成两半：先求出对应齐次方程的基本解组组装 $y_h$，再**想方设法抓出哪怕只有一个非齐次特解 $y_p$**，两者相加 $y = y_h + y_p$ 就是全部通解。

怎么抓出这个特解 $y_p$？本讲给你两件互补的武器：当方程是**常系数**且右端 $f(x)$ 是指数、多项式、正余弦组合时，用纯代数的**待定系数法**（配合**逆算子速算法**验算）最快；当右端出现 $\frac{1}{\sin x},\ \ln x$ 等非准多项式，或者方程本身是**变系数**（如 Euler 方程）时，用放之四海而皆准的**高阶常数变易法**兜底。

## 待定系数法（比较系数法）与重根修正原理

考虑常系数非齐次线性方程

$$
P(D)y = y^{(n)} + a_1 y^{(n-1)} + \cdots + a_{n-1}y' + a_n y = f(x)
$$

### 为什么右端只能是“多项式 $\times$ 指数 $\times$ 正余弦”？

初学者常问：右端是 $\tan x$ 或 $\frac{1}{x}$ 为什么不能用待定系数法？试试求导就明白了：$(\,\tan x)' = \sec^2 x,\ (\sec^2 x)' = 2\sec^2 x\tan x \dots$ 越求导冒出来的新函数种类越多，永远关不进一个有限维空间里，根本没法设有限个待定系数去配平！

唯独**指数函数 $\mathrm{e}^{\alpha x}$、多项式 $P_m(x)$、正余弦 $\cos\beta x, \sin\beta x$ 的乘积与和**，无论求多少阶导数，生出来的后代永远是同频率的这几类函数。因此待定系数法的精确适用靶子只有两类（事实上类型 I 只是类型 II 取 $\beta = 0$ 的特例）：

- **类型 I**：$f(x) = \mathrm{e}^{\alpha x} P_m(x)$，其中 $P_m(x)$ 是 $m$ 次多项式；
- **类型 II**：$f(x) = \mathrm{e}^{\alpha x}\bigl[P_l(x)\cos\beta x + Q_r(x)\sin\beta x\bigr]$（$\beta > 0$），记最高多项式次数 $m = \max(l, r)$。

### 为什么与齐次特征根撞车时必须乘 $x^k$？

拿最简单的 $y'' - y = \mathrm{e}^x$ 来说：特征方程 $\lambda^2 - 1 = (\lambda + 1)(\lambda - 1) = 0$，$lambda = 1$ 是单重特征根。要是你还按常规设特解 $y_p = A\mathrm{e}^x$，代回左边算出 $P(D)(A\mathrm{e}^x) = A P(1)\mathrm{e}^x = 0$，左边直接清零了，怎么可能等于右边的 $\mathrm{e}^x$？！因为 $\mathrm{e}^x$ 本身就在算子 $P(D)$ 的核空间（齐次解空间）里！

用上一讲刚证过的**算子指数移位公式**看一眼就全通了：对类型 I 右端 $\mathrm{e}^{\alpha x} P_m(x)$，设特解为 $y_p = \mathrm{e}^{\alpha x} u(x)$。若 $\alpha$ 是特征方程 $P(\lambda) = 0$ 的 **$k$ 重根**（不是根则记 $k = 0$），分解 $P(D) = Q(D)(D - \alpha)^k$（其中 $Q(\alpha) \ne 0$），代入方程得

$$
P(D)\bigl(\mathrm{e}^{\alpha x} u(x)\bigr) = \mathrm{e}^{\alpha x} Q(D + \alpha) D^k u(x) = \mathrm{e}^{\alpha x} P_m(x) \iff Q(D + \alpha)\bigl[u^{(k)}(x)\bigr] = P_m(x)
$$

因为 $Q(\alpha) \ne 0$（常数项非零），要让左端运算后恰好匹配右端的 $m$ 次多项式 $P_m(x)$，$u^{(k)}(x)$ 自己就必须是一个完整的 $m$ 次待定多项式 $R_m(x) = b_0 x^m + \cdots + b_m$！把 $u^{(k)}(x) = R_m(x)$ 连续积分 $k$ 次（积分常数全取 $0$，因为低次幂都在齐次解里了），每一次积分都让所有项次数升 $1$，相当于整体提出因子 $x^k$：

$$
u(x) = x^k (A_0 x^m + A_1 x^{m-1} + \cdots + A_m)
$$

把复数根 $\gamma = \alpha + \mathrm{i}\beta$ 同样走一遍取实部，就得到统领全场的**三步零失误特解定型表**：

| 右端非齐次项 $f(x)$ | 第 1 步：提复特征指标 $\gamma$ | 第 2 步：查重数 $k$ | 第 3 步：写出标准待定特解形式 $y_p(x)$ |
| --- | --- | --- | --- |
| $\mathrm{e}^{\alpha x} P_m(x)$（纯多项式则 $\alpha = 0$） | $\gamma = \alpha$ | $\alpha$ 作为 $P(\lambda)=0$ 特征根的重数 $k$（不是根则 $k = 0$） | $x^k \mathrm{e}^{\alpha x}(A_0 x^m + A_1 x^{m-1} + \cdots + A_m)$ |
| $\mathrm{e}^{\alpha x}[P_l(x)\cos\beta x + Q_r(x)\sin\beta x]$（$\beta > 0,\ m = \max(l, r)$） | $\gamma = \alpha + \mathrm{i}\beta$ | **复数 $\alpha + \mathrm{i}\beta$ 整体**作为特征根的重数 $k$（不是根则 $k = 0$） | $x^k \mathrm{e}^{\alpha x}\bigl[(A_0 x^m + \cdots + A_m)\cos\beta x + (B_0 x^m + \cdots + B_m)\sin\beta x\bigr]$ |

**考场三大防踩坑铁律**（北航填空第 5 题专门考这个！）：

1. **正余弦必须成对配满最高次 $m = \max(l, r)$**：哪怕右端只有单项 $x\cos 2x$（没有 $\sin 2x$，也没有常数项 $\cos 2x$），设特解时也**必须**完整设出 $(A x + B)\cos 2x + (C x + D)\sin 2x$ 共 $4$ 个待定常数！漏掉正弦或漏掉低次常数项，代进去根本解不出方程组。
2. **复指标 $\alpha + \mathrm{i}\beta$ 必须绑在一起看重数，绝不能拆开看**：例如方程 $y'' - 2y' + y = \mathrm{e}^x \cos x$，特征根是二重实根 $\lambda_{1,2} = 1$；右端的复指标是 $\gamma = 1 + \mathrm{i} \ne 1$，它**根本不是特征根**（$k = 0$），特解直接设 $\mathrm{e}^x(A\cos x + B\sin x)$，千万别看见 $\mathrm{e}^x$ 跟 $\lambda = 1$ 一样就乱乘 $x^2$！
3. **右端多类相加时，必须按叠加原理拆开各自定重数**：看北航 2025 春小测 1 填空原题——写出方程

   $$
   y'' - 3y' + 2y = \cos x + 5x - 8\mathrm{e}^x
   $$

   的特解形式 $u(x)$。先解特征方程 $\lambda^2 - 3\lambda + 2 = (\lambda - 1)(\lambda - 2) = 0$，特征根为 $\lambda_1 = 1,\ \lambda_2 = 2$。把右端拆成三块分别查表：
   - 第一块 $\cos x$：复指标 $\gamma_1 = \mathrm{i}$，不是特征根（$k_1 = 0$），设 $A\cos x + B\sin x$；
   - 第二块 $5x$：指标 $\gamma_2 = 0$，不是特征根（$k_2 = 0$，$m = 1$），设 $Cx + D$（漏写常数 $+D$ 必错！）；
   - 第三块 $-8\mathrm{e}^x$：指标 $\gamma_3 = 1$，是 **$1$ 重特征根**（$k_3 = 1$，$m = 0$），设 $E x \mathrm{e}^x$。
   三块相加，标准答案就是：$u(x) = A\cos x + B\sin x + Cx + D + E x\mathrm{e}^x$！

## 逆算子速算法 $\frac{1}{P(D)}$：十秒口算特解

如果题目真的要你算出具体待定系数的数值（特别是三阶、四阶高阶方程，比如 2025 春期末 $y^{(3)} - 2y'' - y' + 2y = \mathrm{e}^x$），设 $y^* = A x\mathrm{e}^x$ 再求三次导数合并同类项又慢又容易错。学会下面三条**逆微分算子 $\frac{1}{P(D)}$ 性质**，草稿纸上三行就能秒杀（写大题卷面时，可以先用算子法 5 秒算出 $A = -\frac{1}{2}$，再在卷面上写“设 $y^* = A x\mathrm{e}^x$，代入得 $-2A\mathrm{e}^x = \mathrm{e}^x$，故 $A = -\frac{1}{2}$”，既符合教材规范又快又准！）：

1. **非根指数直接代值（$P(\alpha) \ne 0$）**：$\frac{1}{P(D)}\mathrm{e}^{\alpha x} = \frac{1}{P(\alpha)}\mathrm{e}^{\alpha x}$。
2. **重根指数拆因式移位或对特征多项式求导**：若 $\alpha$ 是 $k$ 重根，对纯指数右端 $\mathrm{e}^{\alpha x}$ 有神级公式

   $$
   \frac{1}{P(D)}\mathrm{e}^{\alpha x} = \frac{x^k}{P^{(k)}(\alpha)}\mathrm{e}^{\alpha x}
   $$

   当场验证 **2025 春期末真题** $y^{(3)} - 2y'' - y' + 2y = \mathrm{e}^x$：这里 $P(\lambda) = \lambda^3 - 2\lambda^2 - \lambda + 2$，$P(1) = 0$；求一阶导 $P'(\lambda) = 3\lambda^2 - 4\lambda - 1$，代 $\lambda = 1$ 得 $P'(1) = 3 - 4 - 1 = -2 \ne 0$（单根 $k = 1$），特解一秒读出：$y_p = \frac{x^1}{-2}\mathrm{e}^x = -\frac{1}{2}x\mathrm{e}^x$！
   若右端是 $\mathrm{e}^{\alpha x} P_m(x)$，用逆移位 $\frac{1}{P(D)}[\mathrm{e}^{\alpha x} P_m(x)] = \mathrm{e}^{\alpha x}\frac{1}{P(D + \alpha)}P_m(x)$，把分母按升幂展开成级数求导即可（因 $D^{m+1}P_m = 0$，只展开到 $D^m$ 项就截断了！）。
3. **正余弦偶次幂代 $D^2 = -\beta^2$**：因为 $D^2(\cos\beta x) = -\beta^2 \cos\beta x$，把分母里所有的 **$D^2$ 替换为 $-\beta^2$**（保留一次 $D$ 不动，最后分子乘共轭把分母有理化成 $D^2$ 再代 $-\beta^2$；若分母直接归零，同样可用复指数实部法 $\operatorname{Re}\left[\frac{1}{P(D)}\mathrm{e}^{\mathrm{i}\beta x}\right] = \operatorname{Re}\left[\frac{x}{P'(\mathrm{i}\beta)}\mathrm{e}^{\mathrm{i}\beta x}\right]$ 秒算！）。

## 高阶常数变易法（Lagrange 法）：非准多项式与变系数通解

如果遇到李翠萍老师课件上的例题

$$
y'' + y = 1 - \frac{1}{\sin x}
$$

右端含有 $\csc x = \frac{1}{\sin x}$，待定系数法彻底歇菜。这时候就要请出通吃一切右端连续函数（甚至通吃变系数方程！）的**常数变易法**。

设我们已经求出了对应齐次方程 $L[y] = y^{(n)} + a_1(x)y^{(n-1)} + \cdots + a_n(x)y = 0$ 的基本解组 $y_1(x), y_2(x), \dots, y_n(x)$。模仿一阶情形，把齐次通解里的 $n$ 个常数升级为 $n$ 个待定函数：

$$
y(x) = C_1(x)y_1(x) + C_2(x)y_2(x) + \cdots + C_n(x)y_n(x)
$$

**核心机制拆解（为什么要人为补 $n - 1$ 个等于 $0$ 的方程？）**：

1. 我们手里引进了 **$n$ 个**未知函数 $C_1(x), \dots, C_n(x)$，可原微分方程 $L[y] = f(x)$ **只有 $1$ 个**等式！自由度多出了整整 $n - 1$ 个，如果不主动加 $n - 1$ 条约束，不仅方程组欠定，而且求二阶、三阶导数时会冒出 $C_i''(x), C_i^{(3)}(x)$，比原方程还难解！
2. 怎么加这 $n - 1$ 条约束最聪明？求一阶导数时：

   $$
   y'(x) = \bigl[C_1(x)y_1'(x) + \cdots + C_n(x)y_n'(x)\bigr] + \underbrace{\bigl[C_1'(x)y_1(x) + \cdots + C_n'(x)y_n(x)\bigr]}_{\text{主动令它等于 } 0\text{(第 1 条约束)}}
   $$

   一旦令第二块等于 $0$，$y'(x)$ 就长得跟 $C_i$ 是常数时一模一样，根本不产生二阶导数 $C_i''$！接着对剩下的 $y'(x)$ 再求导，同样令冒出来的 $\sum C_i'(x)y_i'(x) = 0$（第 $2$ 条约束）……一直做到第 $n - 1$ 阶导数，总共立下 $n - 1$ 条零约束。
3. 最后求第 $n$ 阶导数代入原方程 $L[y] = f(x)$：所有未对 $C_i$ 求导的部分恰好组合成 $\sum C_i(x) L[y_i] = 0$ 自动抵消，只剩最后一行等于**首一化后的右端 $f(x)$**！汇总得到关于导数 $(C_1'(x), \dots, C_n'(x))^\mathsf{T}$ 的 $n$ 元线性代数方程组：

   $$
   \begin{cases}
   C_1'(x)y_1(x) + C_2'(x)y_2(x) + \cdots + C_n'(x)y_n(x) = 0 \\
   C_1'(x)y_1'(x) + C_2'(x)y_2'(x) + \cdots + C_n'(x)y_n'(x) = 0 \\
   \qquad \vdots \\
   C_1'(x)y_1^{(n-2)}(x) + C_2'(x)y_2^{(n-2)}(x) + \cdots + C_n'(x)y_n^{(n-2)}(x) = 0 \\
   C_1'(x)y_1^{(n-1)}(x) + C_2'(x)y_2^{(n-1)}(x) + \cdots + C_n'(x)y_n^{(n-1)}(x) = f(x)
   \end{cases}
   $$

   看它的系数矩阵：列向量刚好排成了基本解组的 **Wronski 行列式 $W[y_1, \dots, y_n](x)$**！因为基本解组的 $W(x)$ 处处非零，由 Cramer 法则该线性方程组在每一点都有**唯一解** $C_i'(x) = \varphi_i(x)$，各自积分一次代回即得通解！

**头号红线警告**：用常数变易法列最后一行 $= f(x)$ 之前，**必须先把原方程最高阶导数 $y^{(n)}$ 前面的变系数除掉化为 $1$**！例如解二阶 Euler 方程 $x^2 y'' + x y' - 4y = x$（2023 春期末真题），齐次基本解组是 $x^2, x^{-2}$，如果你直接对着原式写最后一行 $= x$ 就全完了——必须先两边除以 $x^2$ 化成首一标准形 $y'' + \frac{1}{x}y' - \frac{4}{x^2}y = \frac{1}{x}$，最后一行右边填的是 **$\frac{1}{x}$**！

我们完整算一遍课件例题 $y'' + y = 1 - \frac{1}{\sin x}$（$\sin x \ne 0$）：

1. 齐次方程 $y'' + y = 0$ 的基本解组为 $y_1 = \cos x,\ y_2 = \sin x$（其 Wronski 行列式 $W = \cos^2 x + \sin^2 x = 1$）。
2. 设 $y = C_1(x)\cos x + C_2(x)\sin x$，列二阶常数变易方程组：

   $$
   \begin{cases}
   C_1'(x)\cos x + C_2'(x)\sin x = 0 \\
   -C_1'(x)\sin x + C_2'(x)\cos x = 1 - \dfrac{1}{\sin x}
   \end{cases}
   $$

3. 用 Cramer 法则（因分母 $W = 1$，极好算）：

   $$
   \begin{aligned}
   C_1'(x) &= -\sin x\left(1 - \frac{1}{\sin x}\right) = 1 - \sin x \implies C_1(x) = x + \cos x + c_1 \\
   C_2'(x) &= \cos x\left(1 - \frac{1}{\sin x}\right) = \cos x - \frac{\cos x}{\sin x} \implies C_2(x) = \sin x - \ln\lvert\sin x\rvert + c_2
   \end{aligned}
   $$

4. 代回合并（注意 $\cos^2 x + \sin^2 x = 1$）：

   $$
   y(x) = c_1\cos x + c_2\sin x + 1 + x\cos x - \sin x\ln\lvert\sin x\rvert
   $$

## 机械振动与 RLC 共振的物理图景

把这套数学放回弹簧振子方程 $m y'' + c y' + k y = F_0 \cos\omega t$（记固有角频率 $\omega_0 = \sqrt{k/m}$，阻尼参数 $2\delta = c/m \ge 0$，即 $y'' + 2\delta y' + \omega_0^2 y = f_0 \cos\omega t$），每一个代数特征根都在讲一段鲜活的物理故事：

- **自由振动（$f_0 = 0$）**：特征根 $\lambda = -\delta \pm \sqrt{\delta^2 - \omega_0^2}$。无阻尼（$\delta = 0$）做等幅简谐振动 $A\cos(\omega_0 t - \varphi)$；**欠阻尼**（$0 < \delta < \omega_0$）包络按 $\mathrm{e}^{-\delta t}$ 衰减往复振荡；**临界阻尼**（$\delta = \omega_0$，二重负根）与**过阻尼**（$\delta > \omega_0$，两不等负实根）不发生往复振荡直接滑回平衡点（闭门器与精密仪表指针均设计在临界阻尼附近以最快归零）。
- **无阻尼受迫振动与共振（$\delta = 0$）**：方程为 $y'' + \omega_0^2 y = f_0 \cos\omega t$。
  - 当外力频率不等于固有频率（$\omega \ne \omega_0$）时，特解为 $y_p = \frac{f_0}{\omega_0^2 - \omega^2}\cos\omega t$；若 $\omega$ 非常接近 $\omega_0$，与齐次解叠加利用和差化积会出现忽强忽弱的**拍（beat）现象**。
  - 当外力频率恰好撞上系统固有频率（**$\omega = \omega_0$**）时，复指标 $\mathrm{i}\omega_0$ 正是单重特征根！待定系数法强制乘上的那个修正因子 **$t$**，给出特解 $y_p = \frac{f_0}{2\omega_0} t\sin\omega_0 t$——振幅 $\frac{f_0}{2\omega_0}t$ 随时间线性飙升直至拉断结构，这就是工程中毁灭性的**共振**！

**思考与小练 1**：（北航 2023 春期末第三大题 15 分原题）求解三阶常系数非齐次初值问题：

$$
\begin{cases}
y^{(3)} - 2y'' - 3y' = \mathrm{e}^{-x} \\
y(1) = 0,\quad y'(1) = 0,\quad y''(1) = 0
\end{cases}
$$

（提示：注意初值定在 **$x = 1$** 而不是 $x = 0$！先求特征根注意有 $\lambda_1 = 0$，再用重根修正或逆算子法求特解，代 $x = 1$ 时可把 $C_2 \mathrm{e}^{-1},\ C_3 \mathrm{e}^3$ 打包看成新未知数解方程组更快！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：特征多项式 $P(\lambda) = \lambda^3 - 2\lambda^2 - 3\lambda = \lambda(\lambda + 1)(\lambda - 3)$，右端 $\mathrm{e}^{-x}$ 对应指标 $\alpha = -1$ 恰为单重特征根（$k = 1$）。

**完整解答**：

1. **求齐次通解**：特征方程 $\lambda^3 - 2\lambda^2 - 3\lambda = \lambda(\lambda + 1)(\lambda - 3) = 0$，得三个单实根 $\lambda_1 = 0,\ \lambda_2 = -1,\ \lambda_3 = 3$。故齐次通解为

   $$
   y_h(x) = C_1 + C_2 \mathrm{e}^{-x} + C_3 \mathrm{e}^{3x}
   $$

2. **求非齐次特解**：因 $\alpha = -1$ 是单重特征根（$k = 1$），设特解为 $y_p(x) = A x \mathrm{e}^{-x}$。
   （草稿纸逆算子秒验：$P'(\lambda) = 3\lambda^2 - 4\lambda - 3 \implies P'(-1) = 3 + 4 - 3 = 4 \implies A = \frac{1}{4}$。）
   代入验证：$y_p' = A(1 - x)\mathrm{e}^{-x}$，$y_p'' = A(x - 2)\mathrm{e}^{-x}$，$y_p^{(3)} = A(3 - x)\mathrm{e}^{-x}$，则

   $$
   y_p^{(3)} - 2y_p'' - 3y_p' = A\bigl[(3 - x) - 2(x - 2) - 3(1 - x)\bigr]\mathrm{e}^{-x} = 4A\mathrm{e}^{-x} = \mathrm{e}^{-x} \implies A = \frac{1}{4}
   $$

   于是原方程通解为

   $$
   y(x) = C_1 + C_2 \mathrm{e}^{-x} + C_3 \mathrm{e}^{3x} + \frac{1}{4}x\mathrm{e}^{-x}
   $$

3. **代入 $x = 1$ 处的初值条件**：记临时变量 $B_2 = C_2 \mathrm{e}^{-1},\ B_3 = C_3 \mathrm{e}^3$，计算 $y, y', y''$ 在 $x = 1$ 处的值：
   - $y(1) = C_1 + B_2 + B_3 + \frac{1}{4}\mathrm{e}^{-1} = 0$；
   - $y'(x) = -C_2 \mathrm{e}^{-x} + 3C_3 \mathrm{e}^{3x} + \frac{1}{4}(1 - x)\mathrm{e}^{-x} \implies y'(1) = -B_2 + 3B_3 + 0 = 0 \implies B_2 = 3B_3$；
   - $y''(x) = C_2 \mathrm{e}^{-x} + 9C_3 \mathrm{e}^{3x} + \frac{1}{4}(x - 2)\mathrm{e}^{-x} \implies y''(1) = B_2 + 9B_3 - \frac{1}{4}\mathrm{e}^{-1} = 0$。
   将 $B_2 = 3B_3$ 代入第三式得 $12B_3 = \frac{1}{4}\mathrm{e}^{-1} \implies B_3 = \frac{1}{48}\mathrm{e}^{-1}$，从而 $B_2 = \frac{1}{16}\mathrm{e}^{-1}$，再代回第一式得 $C_1 = -\left(\frac{1}{16} + \frac{1}{48} + \frac{1}{4}\right)\mathrm{e}^{-1} = -\frac{16}{48}\mathrm{e}^{-1} = -\frac{1}{3}\mathrm{e}^{-1}$。
   换回 $C_2 = B_2 \mathrm{e} = \frac{1}{16},\ C_3 = B_3 \mathrm{e}^{-3} = \frac{1}{48}\mathrm{e}^{-4}$，最终初值问题唯一解为

   $$
   y(x) = -\frac{1}{3}\mathrm{e}^{-1} + \frac{1}{16}\mathrm{e}^{-x} + \frac{1}{48}\mathrm{e}^{3x - 4} + \frac{1}{4}x\mathrm{e}^{-x}
   $$

**易错提醒**：初值定在非零点 $x_0 = 1$ 时，把 $C_2 \mathrm{e}^{-1}$ 和 $C_3 \mathrm{e}^3$ 整体打包记作 $B_2, B_3$ 解完线性方程组再拆开，能彻底避免满纸带着 $\mathrm{e}^3, \mathrm{e}^{-1}$ 做加减消元引发的低级笔误！

</details>

**思考与小练 2**：（北航 2022 春期末第三大题 15 分原题）求三阶非齐次 Euler 方程

$$
x^3 y^{(3)} - 3x^2 y'' + 6x y' - 6y = 2x
$$

的通解。（提示：你可以任选“对数换元 $\lvert x\rvert = \mathrm{e}^t$ 化常系数再用待定系数法”或“直接求出齐次幂基解 $x, x^2, x^3$ 后做三阶常数变易法”——推荐用对数换元法，计算量不到常数变易法的三分之一！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：右端是幂函数 $2x$，对数换元后变成指数函数 $\pm 2\mathrm{e}^t$，直接转化成常系数非齐次方程，避开解三元一次函数方程组。

**完整解答**：

**方法一（对数换元化常系数——强烈推荐）**：先考虑 $x > 0$，令 $x = \mathrm{e}^t$（$t = \ln x$），记 $\vartheta = \frac{\mathrm{d}}{\mathrm{d}t}$。代入算子公式：

$$
\bigl[\vartheta(\vartheta - 1)(\vartheta - 2) - 3\vartheta(\vartheta - 1) + 6\vartheta - 6\bigr]y = 2\mathrm{e}^t
$$

化简左端多项式：

$$
\begin{aligned}
P(\vartheta) &= (\vartheta^3 - 3\vartheta^2 + 2\vartheta) - (3\vartheta^2 - 3\vartheta) + 6\vartheta - 6 \\
&= \vartheta^3 - 6\vartheta^2 + 11\vartheta - 6 = (\vartheta - 1)(\vartheta - 2)(\vartheta - 3)
\end{aligned}
$$

即常系数方程 $y^{(3)}(t) - 6y''(t) + 11y'(t) - 6y(t) = 2\mathrm{e}^t$！

1. **齐次通解**：特征根为 $1, 2, 3$，故 $y_h(t) = C_1 \mathrm{e}^t + C_2 \mathrm{e}^{2t} + C_3 \mathrm{e}^{3t}$；
2. **非齐次特解**：右端 $2\mathrm{e}^t$ 指标 $\alpha = 1$ 是**单重特征根**（$k = 1$）。由逆算子重根公式 $P'(1) = (1 - 2)(1 - 3) = 2$，得特解

   $$
   y_p(t) = \frac{t}{P'(1)} \cdot 2\mathrm{e}^t = \frac{t}{2} \cdot 2\mathrm{e}^t = t\mathrm{e}^t
   $$

3. **换回原变量 $x$**（对 $x < 0$ 令 $x = -\mathrm{e}^t$，右端变为 $-2\mathrm{e}^t$，特解为 $-t\mathrm{e}^t = x\ln(-x)$，与 $x > 0$ 合并统一写为 $x\ln\lvert x\rvert$）：

   $$
   y(x) = C_1 x + C_2 x^2 + C_3 x^3 + x\ln\lvert x\rvert \quad (x \ne 0)
   $$

**方法二（三阶常数变易法对照核验）**：若用基解组 $x, x^2, x^3$ 做常数变易，**第一步必须先将原方程两边除以 $x^3$ 化首一形**，最后一行右边填 $\frac{2x}{x^3} = \frac{2}{x^2}$！解 $\begin{cases} C_1'x + C_2'x^2 + C_3'x^3 = 0 \\ C_1' + 2C_2'x + 3C_3'x^2 = 0 \\ 2C_2' + 6C_3'x = \frac{2}{x^2} \end{cases}$ 得 $C_1' = \frac{1}{x},\ C_2' = -\frac{2}{x^2},\ C_3' = \frac{1}{x^3}$，积分代回得 $x\ln\lvert x\rvert + \frac{3}{2}x$，其中 $\frac{3}{2}x$ 并入 $C_1 x$，结果完全一致！

**易错提醒**：凡是非齐次 Euler 方程右端由 $x^m$ 和 $(\ln\lvert x\rvert)^k$ 组成，做 $\lvert x\rvert = \mathrm{e}^t$ 换元后统统变成常系数待定系数法能秒杀的 $\mathrm{e}^{mt} t^k$，永远优先走方法一！

</details>

**思考与小练 3**：请仅写出（不必求出具体系数数值）常系数非齐次方程

$$
y^{(4)} + 4y'' = x^2 + 3\cos 2x + \mathrm{e}^{2x}\sin 2x
$$

用待定系数法求解时最简形式的待定特解 $y_p(x)$。（提示：先把特征方程 $\lambda^4 + 4\lambda^2 = \lambda^2(\lambda^2 + 4) = 0$ 的全部特征根及重数标清楚，再把右端拆成三块逐一核查重数 $k$！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：特征方程 $\lambda^2(\lambda^2 + 4) = 0$ 的根是：**二重实根 $\lambda = 0$**（$k = 2$），以及**单重共轭纯虚根 $\lambda = \pm 2\mathrm{i}$**（$k = 1$）。注意 $\pm 2$ 和 $2 \pm 2\mathrm{i}$ 都不是特征根！

**完整解答**：

将右端按叠加原理拆成三项 $f_1(x) = x^2$、$f_2(x) = 3\cos 2x$、$f_3(x) = \mathrm{e}^{2x}\sin 2x$ 分别定型：

1. **对 $f_1(x) = x^2$**：指标 $\gamma_1 = 0$，多项式次数 $m_1 = 2$。因为 $\lambda = 0$ 是特征方程的 **$2$ 重根**（$k_1 = 2$），必须乘修正因子 $x^2$，且内部必须保留完整的二次多项式（含一次项和常数项）：

   $$
   y_{p1}(x) = x^2(A_0 x^2 + A_1 x + A_2)
   $$

2. **对 $f_2(x) = 3\cos 2x$**：复指标 $\gamma_2 = 2\mathrm{i}$，多项式次数 $m_2 = 0$。因为 $2\mathrm{i}$ 是特征方程的 **$1$ 重根**（$k_2 = 1$），乘修正因子 $x^1$，且正余弦成对出现：

   $$
   y_{p2}(x) = x(B_1 \cos 2x + B_2 \sin 2x)
   $$

3. **对 $f_3(x) = \mathrm{e}^{2x}\sin 2x$**：复指标 $\gamma_3 = 2 + 2\mathrm{i}$，多项式次数 $m_3 = 0$。注意 $2 + 2\mathrm{i}$ **不是**特征根（$k_3 = 0$，不乘 $x$！），正余弦成对出现：

   $$
   y_{p3}(x) = \mathrm{e}^{2x}(D_1 \cos 2x + D_2 \sin 2x)
   $$

合并起来，最简待定特解形式为

$$
y_p(x) = x^2(A_0 x^2 + A_1 x + A_2) + x(B_1 \cos 2x + B_2 \sin 2x) + \mathrm{e}^{2x}(D_1 \cos 2x + D_2 \sin 2x)
$$

**易错提醒**：这道题集中了全部三个经典陷阱：（1）第一项千万别写成 $A_0 x^4$ 漏掉 $A_1 x^3 + A_2 x^2$！（2）第二项只有 $\cos 2x$ 但必须配齐 $x\sin 2x$；（3）第三项看见 $2$ 和 $2x$ 别误以为撞了 $2\mathrm{i}$ 特征根而多乘 $x$！

</details>
