---
title: "第 10 讲：常微分方程"
description: "按方程结构识别一阶可分离变量、齐次、一阶线性（含 x-y 角色对调变形）、Bernoulli 方程与可降阶二阶方程，吃透二阶常系数线性特征根、非齐次待定系数重数判据及积分方程建模。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

牛顿写下第二定律 $F = m\frac{\mathrm{d}^2 s}{\mathrm{d}t^2}$、人口学家写下增长率方程 $\frac{\mathrm{d}p}{\mathrm{d}t} = rp$ 时，大自然并没有直接把位移 $s(t)$ 或人口 $p(t)$ 的公式交给我们，而是只透露了**未知函数与它各阶导数之间满足的等式关系**——这就是微分方程。

解常微分方程和第 6 章求不定积分截然不同：它是一门**高度模板化的分类科学**。考场上第一步绝不是急着积分，而是**给方程验明正身归类**：只要认准它属于哪一个抽屉，后面每一步换元和公式全都是固定流水线。

## 基本概念与“线性”的精确识别

未知函数只依赖**一个自变量**的微分方程叫**常微分方程**；方程中出现的未知函数**最高阶导数的阶数**叫微分方程的**阶**。如果 $n$ 阶方程的解中含有 **$n$ 个相互独立的任意常数** $C_1, C_2, \dots, C_n$，就称为**通解**（注意：通解未必囊括全部解，分离变量除掉的零因子常会产生游离在通解之外的常值特解）；用初始条件 $y(x_0) = y_0,\ y'(x_0) = y_1, \dots$ 定出常数后就得到**特解**。

千万分清什么叫**线性微分方程**：方程关于**未知函数 $y$ 及其各阶导数 $y', y'', \dots, y^{(n)}$ 全都是一次幂，且它们之间互不相乘、也不套在 $\sin y, e^y$ 等非线性函数里**（至于自变量 $x$ 的系数多复杂都无所谓！）。例如 $y'' + x^2 y' + (\sin x)y = e^x$ 是标准的二阶**线性**方程；而 $y y'' = 1$ 或 $y' + \cos y = 0$ 都是**非线性**方程。

## 一阶微分方程的五种破局路线

拿到一阶方程 $\frac{\mathrm{d}y}{\mathrm{d}x} = F(x, y)$ 或 $M(x, y)\,\mathrm{d}x + N(x, y)\,\mathrm{d}y = 0$，按以下五步清单从上往下挨个比对：

### 1. 可分离变量方程：除之前先查常值零解

若能写成 $\frac{\mathrm{d}y}{\mathrm{d}x} = f(x)g(y)$：

- **第 1 步（查零点）**：先令 $g(y) = 0$，解出的根 $y = y_0$ 代回原式满足 $0 = 0$，记录为常值解（求通解若漏掉题目要求的全部解会丢分）；
- **第 2 步（分离积分）**：当 $g(y) \neq 0$ 时，把含 $y$ 的全移到左边、含 $x$ 的全移到右边，两边积分：

$$
\int \frac{\mathrm{d}y}{g(y)} = \int f(x)\,\mathrm{d}x + C.
$$

### 2. 齐次方程：看到比值 $\frac{y}{x}$ 立刻令 $u = \frac{y}{x}$

若右端能整理成只依赖比值 $\frac{y}{x}$ 的函数 $\frac{\mathrm{d}y}{\mathrm{d}x} = \varphi\!\left(\frac{y}{x}\right)$（分子分母 $x, y$ 各项总次数相同时上下同除 $x^k$ 即现真身；注意这里的“齐次”指同次幂比值，与后面线性方程右端为零的“齐次”完全是两码事！）：

- 令 **$u = \frac{y}{x}$**，即 **$y = ux$**，两边对 $x$ 求导得关键替换式 **$y' = u + x\frac{\mathrm{d}u}{\mathrm{d}x}$**；
- 代入原方程消去 $u$ 后立即退化为可分离变量方程：$x\frac{\mathrm{d}u}{\mathrm{d}x} = \varphi(u) - u \implies \int \frac{\mathrm{d}u}{\varphi(u) - u} = \ln|x| + C$，积完把 $u = \frac{y}{x}$ 换回即可。

### 3. 一阶线性微分方程：积分因子凑导数法（必考！）

标准形式为（**注意 $y'$ 前面系数必须先化为 $1$**！）：

$$
y' + P(x)y = Q(x).
$$

如果死背通解大公式容易抄错正负号，我们花十秒钟看懂**积分因子 $\mu(x)$** 是怎么变魔术的：方程左边 $y' + P(x)y$ 特别像乘积求导，只差一个合适的乘数 $\mu(x)$ 让 $\mu(x)y' + \mu(x)P(x)y = [\mu(x)y]'$。这就要求 $\mu'(x) = \mu(x)P(x) \implies \frac{\mu'}{\mu} = P(x)$，取一个不加常数的原函数即得**积分因子 $\mu(x) = e^{\int P(x)\,\mathrm{d}x}$**！两边同乘 $\mu(x)$：

$$
\left(y \cdot e^{\int P(x)\,\mathrm{d}x}\right)' = Q(x)e^{\int P(x)\,\mathrm{d}x} \implies y = e^{-\int P(x)\,\mathrm{d}x}\left(\int Q(x)e^{\int P(x)\,\mathrm{d}x}\,\mathrm{d}x + C\right).
$$

（你也可以从**常数变易法**理解它：先解右端为 $0$ 的齐次方程得 $y = C e^{-\int P\,\mathrm{d}x}$，再把常数 $C$ 升级为待定函数 $C(x)$ 代回非齐次方程，一求导前两项自动抵消剩 $C'(x) = Q(x)e^{\int P\,\mathrm{d}x}$！）

### 4. 北航高频变形：$x$ 与 $y$ 角色对调的一阶线性方程

如果方程按 $\frac{\mathrm{d}y}{\mathrm{d}x}$ 看怎么都配不成上面三种（分母里 $x$ 和 $\sin y$ 加减混在一起！），**立刻把方程倒过来写成 $\frac{\mathrm{d}x}{\mathrm{d}y}$ 看一眼**——很多时候它关于 $y$ 是乱麻，**关于 $x$ 却只出现了一次幂**！

拿 2023 秋期末真题二(2) 现场实战：求 $y' = \frac{\cos y}{\cos y \sin 2y - x\sin y}$ 的通解。
按 $y'$ 看束手无策；两边的分子分母一颠倒（把 $x$ 看成 $y$ 的函数 $x = x(y)$）：

$$
\frac{\mathrm{d}x}{\mathrm{d}y} = \frac{\cos y \sin 2y - x\sin y}{\cos y} = \sin 2y - (\tan y)\,x \implies \frac{\mathrm{d}x}{\mathrm{d}y} + (\tan y)\,x = \sin 2y!
$$

这不就是以 $y$ 为自变量、$x$ 为未知函数的标准一阶线性方程吗！积分因子 $\mu(y) = e^{\int \tan y\,\mathrm{d}y} = e^{-\ln|\cos y|} = \frac{1}{\cos y}$，同乘得 $\left(\frac{x}{\cos y}\right)' = \frac{\sin 2y}{\cos y} = 2\sin y$，积分得 $\frac{x}{\cos y} = -2\cos y + C \implies x = \cos y\,(C - 2\cos y)$，两分钟满分到手！

### 5. Bernoulli（伯努利）方程：乘 $y^{-\alpha}$ 换元降为线性

形如

$$
y' + P(x)y = Q(x)y^\alpha \quad (\alpha \neq 0, 1)
$$

的方程叫 Bernoulli 方程。破局动作完全固定（先检查 $y = 0$ 是否为解）：方程两边同除以 $y^\alpha$ 得 $y^{-\alpha}y' + P(x)y^{1-\alpha} = Q(x)$，发现中间项正是 $y^{1-\alpha}$，而它求导刚好出第一项！于是令 **$z = y^{1 - \alpha}$**（则 $\frac{\mathrm{d}z}{\mathrm{d}x} = (1 - \alpha)y^{-\alpha}y'$），原方程一步化为关于 $z$ 的标准一阶线性方程：

$$
\frac{\mathrm{d}z}{\mathrm{d}x} + (1 - \alpha)P(x)z = (1 - \alpha)Q(x).
$$

## 可降阶的二阶方程与线性方程解的结构

遇到变系数或非线性的二阶方程，如果缺了 $x$ 或缺了 $y$，可通过设 $p = y'$ 降成一阶方程求解：

- **不显含 $y$ 型** $y'' = f(x, y')$：令 $p(x) = y'$，则 **$y'' = \frac{\mathrm{d}p}{\mathrm{d}x}$**，先解关于 $(x, p)$ 的一阶方程得 $p = \varphi(x, C_1)$，再对 $x$ 积一次得 $y$；
- **不显含 $x$ 型** $y'' = f(y, y')$：令 $p = y'$，**千万别写 $y'' = \frac{\mathrm{d}p}{\mathrm{d}x}$（那样 $x$ 又冒出来了！）**，利用复合链式法则将自变量切换成 $y$：

$$
y'' = \frac{\mathrm{d}p}{\mathrm{d}x} = \frac{\mathrm{d}p}{\mathrm{d}y} \cdot \frac{\mathrm{d}y}{\mathrm{d}x} = p\frac{\mathrm{d}p}{\mathrm{d}y},
$$

化为关于 $(y, p)$ 的一阶方程！

### 二阶线性方程解的三大叠加定理（选择题反推方程必考）

考察一般二阶线性非齐次方程 $y'' + P(x)y' + Q(x)y = f(x)$（记为 NH）及其对应的齐次方程 $y'' + P(x)y' + Q(x)y = 0$（记为 H）：

1. **齐次通解结构**：若 $y_1(x), y_2(x)$ 是齐次方程 (H) 的两个**线性无关**解（即比值 $\frac{y_1(x)}{y_2(x)} \not\equiv \text{常数}$），则 (H) 的通解为 $Y = C_1 y_1(x) + C_2 y_2(x)$。
2. **非齐次通解 = 齐次通解 + 一个非齐次特解**：$y = C_1 y_1(x) + C_2 y_2(x) + y^*(x)$。同时记住做差规则：
   - **非齐次減非齐次 = 齐次解**：若 $y_1^*, y_2^*$ 都是 (NH) 的解，则 $y_1^* - y_2^*$ 必满足齐次方程 (H)！
   - **非齐次加齐次 = 仍是非齐次解**。
3. **右端拆和叠加原理**：若右端 $f(x) = f_1(x) + f_2(x)$，分别求出右端为 $f_1$ 的特解 $y_1^*$ 和右端为 $f_2$ 的特解 $y_2^*$，则 $y^* = y_1^* + y_2^*$ 就是原方程的特解！

## 二阶常系数线性微分方程全表（期末必考大题）

### 第一步：特征方程解齐次通解 $Y$

对常系数齐次方程 $y'' + py' + qy = 0$（$p, q$ 为实常数），代入指数试探解 $y = e^{rx}$，因 $e^{rx} \neq 0$，约去后得到一元二次**特征方程**：

$$
r^2 + pr + q = 0 \quad (\Delta = p^2 - 4q).
$$

按判别式 $\Delta$ 的正、零、负三种情形直接默写齐次通解 $Y$：

| 判别式 $\Delta = p^2 - 4q$ | 特征根 $r_1, r_2$ 情况 | 对应齐次方程通解 $Y(x)$ | 为什么这样写？ |
| --- | --- | --- | --- |
| **$\Delta > 0$** | 两个不相等的实根 $r_1 \neq r_2$ | $Y = C_1 e^{r_1 x} + C_2 e^{r_2 x}$ | $\frac{e^{r_1 x}}{e^{r_2 x}} = e^{(r_1-r_2)x}$ 非常数，天然线性无关 |
| **$\Delta = 0$** | 二重实根 $r_1 = r_2 = r = -\frac{p}{2}$ | **$Y = (C_1 + C_2 x)e^{rx}$** | 多乘一个 **$x$** 补齐第二个线性无关解 $x e^{rx}$（因 $2r + p = 0$ 代入恰消为零！） |
| **$\Delta < 0$** | 一对共轭复根 $\alpha \pm i\beta\ (\beta > 0)$ | **$Y = e^{\alpha x}(C_1 \cos\beta x + C_2 \sin\beta x)$** | 由欧拉公式 $e^{(\alpha + i\beta)x} = e^{\alpha x}(\cos\beta x + i\sin\beta x)$ 取实部与虚部即得实值解！ |

### 第二步：待定系数法求非齐次特解 $y^*$（重数 $k$ 绝不设错！）

对于 $y'' + py' + qy = f(x)$，大纲与真题只考以下两类标准右端项（若是两者之和，按叠加原理分开求特解再相加！）：

| 右端自由项 $f(x)$ 类型 | 与特征方程 $r^2 + pr + q = 0$ 比对谁？ | 应设特解 $y^*(x)$ 的精确形式 | 重数指数 $k$ 的取值铁律 |
| --- | --- | --- | --- |
| **型一**：$e^{\lambda x} P_m(x)$（$P_m$ 为 $m$ 次多项式；纯多项式即 $\lambda = 0$！） | 看实数 **$\lambda$** 是不是特征根！ | **$y^* = x^k Q_m(x) e^{\lambda x}$**（$Q_m(x) = A_m x^m + \cdots + A_0$ 必须写全所有低次项！） | $\lambda$ 不是特征根 $\implies \mathbf{k = 0}$；$\lambda$ 是单特征根 $\implies \mathbf{k = 1}$；$\lambda$ 是二重特征根 $\implies \mathbf{k = 2}$！ |
| **型二**：$e^{\alpha x}\bigl[P_l(x)\cos\beta x + P_n(x)\sin\beta x\bigr]\ (\beta > 0)$ | 看复数 **$\alpha + i\beta$** 是不是特征根！（**不是单看实部 $\alpha$**！） | 记 $m = \max\{l, n\}$，设 **$y^* = x^k e^{\alpha x}\bigl[R_m(x)\cos\beta x + S_m(x)\sin\beta x\bigr]$** | $\alpha + i\beta$ 不是特征根 $\implies \mathbf{k = 0}$；$\alpha + i\beta$ 是特征根 $\implies \mathbf{k = 1}$（二阶实系数方程复根不可能是二重根！） |

**考场防算错神技（指数平移消元法）**：算型一特解 $y^* = u(x)e^{\lambda x}$（其中 $u(x) = x^k Q_m(x)$）时，如果直接对乘积连求两次导极易抄漏项。把 $y' = (u' + \lambda u)e^{\lambda x}$ 和 $y'' = (u'' + 2\lambda u' + \lambda^2 u)e^{\lambda x}$ 代入左边约去 $e^{\lambda x}$，直接得到关于纯多项式 $u(x)$ 的极简方程：

$$
u''(x) + (2\lambda + p)u'(x) + (\lambda^2 + p\lambda + q)u(x) = P_m(x).
$$

你看：当 $\lambda$ 是二重根时，$\lambda^2 + p\lambda + q = 0$ 且 $2\lambda + p = 0$，左边瞬间只剩孤零零一项 **$u''(x) = P_m(x)$**，连待定系数都不用设，直接对 $P_m(x)$ 积分两次就出 $u(x)$ 了！

**思考与小练 1**（2021 秋期末选 5 & 2022 秋期末二(2) 真题组合）：

1. 以 $y = C_1 e^x + C_2 e^{-2x} + \cos x$（$C_1, C_2$ 为任意常数）为通解的二阶常系数线性微分方程是什么？
2. 求一阶微分方程 $y' + y\tan x = \sin 2x\ \left(0 < x < \frac{\pi}{2}\right)$ 的通解。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第 1 题由通解里的任意常数项 $C_1 e^x + C_2 e^{-2x}$ 读出两个特征根 $r_1 = 1,\ r_2 = -2$，用韦达定理一秒写出齐次左边 $(r - 1)(r + 2) = r^2 + r - 2 \implies y'' + y' - 2y$，再把特解 $y^* = \cos x$ 代进左边算出来就是右端项 $f(x)$！第 2 题是标准一阶线性方程，注意在 $(0, \frac{\pi}{2})$ 内 $\cos x > 0$，去对数绝对值清爽无负担。

**完整解答**：

**（1）** 由齐次通解部分 $Y = C_1 e^x + C_2 e^{-2x}$ 知特征根为 $r_1 = 1,\ r_2 = -2$，故特征方程为 $(r - 1)(r + 2) = r^2 + r - 2 = 0$，对应方程左端为 $y'' + y' - 2y$。将非齐次特解 $y^* = \cos x$ 代入左端计算自由项：

$$
(y^*)'' + (y^*)' - 2y^* = (-\cos x) + (-\sin x) - 2\cos x = -\sin x - 3\cos x.
$$

故所求微分方程为 $y'' + y' - 2y = -\sin x - 3\cos x$。

**（2）** 方程为一阶线性非齐次标准型，其中 $P(x) = \tan x,\ Q(x) = \sin 2x$。在 $x \in \left(0, \frac{\pi}{2}\right)$ 内 $\cos x > 0$，计算积分因子：

$$
\mu(x) = e^{\int \tan x\,\mathrm{d}x} = e^{-\ln\cos x} = \frac{1}{\cos x}.
$$

方程两边同乘 $\frac{1}{\cos x}$ 得

$$
\left(\frac{y}{\cos x}\right)' = \frac{\sin 2x}{\cos x} = \frac{2\sin x \cos x}{\cos x} = 2\sin x.
$$

两边积分得 $\frac{y}{\cos x} = -2\cos x + C$，故通解为 $y = C\cos x - 2\cos^2 x$（$C$ 为任意常数）。

**易错提醒**：算积分因子时注意 $\int \tan x\,\mathrm{d}x = -\ln|\cos x|$ 前面有个**负号**！一旦漏掉负号把积分因子算成 $\cos x$，乘上去左边就凑不成乘积导数了——养成写完 $\left(\frac{y}{\cos x}\right)'$ 后顺手用商求导心算核对一步的好习惯，绝不会错。

</details>

**思考与小练 2**（2022 秋期末真题五：特征根与复数重数防坑题）：求二阶非齐次线性常微分方程

$$
y'' - 2y' + y = e^x \cos x
$$

的通解。（提示：先看特征根 $r_1 = r_2 = 1$，再看右端 $e^{1 \cdot x}\cos(1 \cdot x)$ 对应的是复数 **$1 + i$** 还是实数 $1$？$k$ 到底取 $0$ 还是 $2$？）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：这道题是专门抓“死背重根就乘 $x^2$”的经典试金石！左端特征方程 $(r - 1)^2 = 0$ 有二重实根 $r = 1$；而右端 $e^x \cos x$ 属于型二（$\alpha = 1,\ \beta = 1 \neq 0$），要比对的是复数 **$\alpha + i\beta = 1 + i$**！显然 $1 + i \neq 1$ **根本不是特征方程的根**，所以 **$k = 0$**（一个 $x$ 都不用乘）！但别忘了：虽然右端只有 $\cos x$，设特解时**必须同时带上 $A\cos x + B\sin x$**！还可以顺手用前面的指数平移公式把 $e^x$ 提前消掉，两行算出 $A, B$！

**完整解答**：

- **求齐次通解**：对应齐次方程 $y'' - 2y' + y = 0$ 的特征方程为 $r^2 - 2r + 1 = (r - 1)^2 = 0$，解得二重实根 $r_1 = r_2 = 1$，故齐次通解为

$$
Y = (C_1 + C_2 x)e^x \quad (C_1, C_2 \text{ 为任意常数}).
$$

- **求非齐次特解**：右端 $f(x) = e^x \cos x$ 中 $\alpha + i\beta = 1 + i$ 不是特征方程的根（$k = 0$）。设特解为

$$
y^* = e^x(A\cos x + B\sin x) = e^x u(x),
$$

其中 $u(x) = A\cos x + B\sin x$。因为 $\lambda = 1$ 恰好使 $2\lambda - 2 = 0$ 且 $\lambda^2 - 2\lambda + 1 = 0$，代入方程左端得 $(u e^x)'' - 2(u e^x)' + u e^x = u''(x)e^x$！约去 $e^x$ 直接化为

$$
u''(x) = \cos x \implies -A\cos x - B\sin x = \cos x.
$$

比对系数立得 $A = -1,\ B = 0$，即非齐次特解为 $y^* = -e^x \cos x$。

- **写出原方程通解**：

$$
y = Y + y^* = (C_1 + C_2 x)e^x - e^x \cos x \quad (C_1, C_2 \text{ 为任意常数}).
$$

**易错提醒**：你看指数平移法有多爽！因为外层带着 $e^x$ 而 $1$ 恰好是左端的二重特征根，对 $e^x u(x)$ 作用算子 $(\frac{\mathrm{d}}{\mathrm{d}x} - 1)^2$ 直接等于 $e^x u''(x)$，连 $B\sin x$ 都不用设，直接对 $\cos x$ 积两次就看出 $-e^x \cos x$ 了！

</details>

**思考与小练 3**（2021 秋期末真题三：变限积分方程化二阶初值问题）：设连续可导函数 $f(x)$ 满足积分-微分方程

$$
f'(x) + 2f(x) + 5\int_0^x f(t)\,\mathrm{d}t = 10\sin x,
$$

且已知 $f(0) = 0$。（注：若原题未显式给 $f'(0)$，你能自己从方程中算出 $f'(0)$ 的隐含初值吗？）

1. 求 $f(x)$ 所满足的二阶常系数微分方程及完整的初始条件 $f(0), f'(0)$；
2. 求函数 $f(x)$ 的显式表达式。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：看到方程里混着变上限积分 $\int_0^x f(t)\,\mathrm{d}t$，固定两步走：① **求导之前先代下限 $x = 0$ 挖隐含初值**！（因为 $x = 0$ 时 $\int_0^0 = 0,\ \sin 0 = 0$，结合 $f(0) = 0$ 立得 $f'(0) = 0$！）② 方程两边对 $x$ 求一次导消掉积分号，化为二阶常系数非齐次初值问题，特征根 $-1 \pm 2i$ 配待定系数法一气呵成。

**完整解答**：

**（1）转化为二阶初值问题**：先在原方程中令 $x = 0$，因 $\int_0^0 f(t)\,\mathrm{d}t = 0$ 且 $f(0) = 0$，得

$$
f'(0) + 2 \times 0 + 0 = 10\sin 0 = 0 \implies f'(0) = 0.
$$

再将原方程两边对 $x$ 求导（由微积分基本定理知 $\left(\int_0^x f(t)\,\mathrm{d}t\right)' = f(x)$，从而 $f'(x)$ 可导即 $f$ 二阶可导），得二阶常系数线性非齐次微分方程：

$$
f''(x) + 2f'(x) + 5f(x) = 10\cos x, \qquad f(0) = 0,\ f'(0) = 0.
$$

**（2）求解 $f(x)$**：

- **齐次通解**：特征方程 $r^2 + 2r + 5 = (r + 1)^2 + 4 = 0$，解得共轭复根 $r = -1 \pm 2i$，故齐次通解为

$$
f_h(x) = e^{-x}(C_1 \cos 2x + C_2 \sin 2x).
$$

- **非齐次特解**：右端 $10\cos x$ 对应 $\alpha + i\beta = i \neq -1 \pm 2i$（不是特征根，$k = 0$）。设特解 $f^*(x) = A\cos x + B\sin x$，则 $(f^*)' = -A\sin x + B\cos x$，$(f^*)'' = -A\cos x - B\sin x$。代入方程整理：

$$
(-A + 2B + 5A)\cos x + (-B - 2A + 5B)\sin x = (4A + 2B)\cos x + (-2A + 4B)\sin x = 10\cos x.
$$

解线性方程组 $\begin{cases} 4A + 2B = 10, \\ -2A + 4B = 0 \end{cases}$ 得 $A = 2,\ B = 1$，故 $f^*(x) = 2\cos x + \sin x$。

- **代入初值定常数**：通解为 $f(x) = e^{-x}(C_1 \cos 2x + C_2 \sin 2x) + 2\cos x + \sin x$。
  - 代 $x = 0$：$f(0) = C_1 + 2 = 0 \implies C_1 = -2$；
  - 求导得 $f'(x) = e^{-x}\bigl[(-C_1 + 2C_2)\cos 2x + (-2C_1 - C_2)\sin 2x\bigr] - 2\sin x + \cos x$，代 $x = 0$：$f'(0) = -C_1 + 2C_2 + 1 = 2 + 2C_2 + 1 = 0 \implies C_2 = -\frac{3}{2}$。

故所求函数表达式为

$$
f(x) = -e^{-x}\left(2\cos 2x + \frac{3}{2}\sin 2x\right) + 2\cos x + \sin x.
$$

**易错提醒**：最后代初值 $f(0) = 0, f'(0) = 0$ **必须在加上特解 $f^*(x)$ 之后的完整通解 $f = f_h + f^*$ 上代**！考场上常有同学刚写出齐次通解 $f_h$ 就把初值代进去算出 $C_1 = C_2 = 0$，把特解在 $0$ 处的贡献全漏了！

</details>
