---
title: "第 2 讲：变量分离与齐次型一阶方程"
description: "掌握变量可分离方程防漏解的三步规范，吃透齐次型方程的射线缩放直觉、分式线性平移换元与常见凑微分代换。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

拿到一个一阶微分方程 $y' = f(x, y)$，为什么我们不能直接两边对 $x$ 积分写出 $y = \int f(x, y)\,\mathrm{d}x$？因为右端被积函数里藏着未知函数 $y(x)$——不知道 $y(x)$ 长什么样，这个积分根本算不出来。

最理想的破局方式，就是把所有的 $y$ 和 $\mathrm{d}y$ 挪到等号左边，把所有的 $x$ 和 $\mathrm{d}x$ 挪到等号右边，让两边各自变成纯单变量积分。这就是整门课初等积分法的起点：**变量分离法**。而这一讲后半段的所有换元技巧，本质上都是把原本拧在一起的 $x, y$ 解耦成可以分离变量的标准形。

## 变量可分离方程与“除零丢解”红线

如果一阶方程右端能分解为纯 $x$ 函数与纯 $y$ 函数的乘积：

$$
\frac{\mathrm{d}y}{\mathrm{d}x} = f(x)g(y)
$$

或写成微分对称形式 $M_1(x)N_1(y)\,\mathrm{d}x + M_2(x)N_2(y)\,\mathrm{d}y = 0$，就称为**变量可分离方程**。

### 为什么把 $\mathrm{d}x$ 乘过去是对的？

初学者常觉得把导数 $\frac{\mathrm{d}y}{\mathrm{d}x}$ 当分数拆开“两边同乘 $\mathrm{d}x$ 再除 $g(y)$”像是在变魔术。它的严格根基其实是复合函数求导的**链式法则**：当 $g(y(x)) \ne 0$ 时，设 $G(y)$ 是 $\frac{1}{g(y)}$ 的一个原函数（即 $G'(y) = \frac{1}{g(y)}$），$F(x)$ 是 $f(x)$ 的一个原函数。原方程除以 $g(y(x))$ 后变成

$$
\frac{1}{g(y(x))} y'(x) = f(x) \iff \frac{\mathrm{d}}{\mathrm{d}x}\bigl[G(y(x))\bigr] = \frac{\mathrm{d}}{\mathrm{d}x}\bigl[F(x)\bigr]
$$

两个函数对 $x$ 的导数恒相等，它们在连通区间上就只差一个常数 $C$，即 $G(y) = F(x) + C$，写成不定积分记号就是

$$
\int \frac{\mathrm{d}y}{g(y)} = \int f(x)\,\mathrm{d}x + C
$$

### 铁律：动笔除法之前，先找常数平衡解

上面那步变形有一个致命前提：**分母 $g(y) \ne 0$**。如果实数 $y_0$ 满足代数方程 $g(y_0) = 0$，你把常值函数 $y(x) \equiv y_0$ 代入原方程看看：左边导数是 $0$，右边 $f(x)g(y_0) = 0$，恒等成立！这说明 **$y \equiv y_0$ 本身就是原方程实打实的解**（物理上称为平衡态或定常解）。一旦直接除以 $g(y)$，这条水平直线解就被亲手砍掉了。

所以在考场上解任何变量可分离方程，我固定执行下面这三步，一步都不跳：

1. **先判零点**：解代数方程 $g(y) = 0$（对称形式则同时查 $N_1(y) = 0$ 和 $M_2(x) = 0$），把得到的常值解 $y \equiv y_0$（或垂直线 $x \equiv x_0$）单独列在草稿纸最醒目的位置；
2. **分离积分**：在 $g(y) \ne 0$ 的条件下写成 $\int \frac{\mathrm{d}y}{g(y)} = \int f(x)\,\mathrm{d}x + C$，算出原函数；
3. **回拢与补解**：如果积分结果含对数 $\ln\lvert y - y_0\rvert = H(x) + C_1$，取指数去掉绝对值时令 $C = \pm \mathrm{e}^{C_1} \ne 0$ 得 $y - y_0 = C \mathrm{e}^{H(x)}$；此时若允许常数 $C$ 取 $0$，恰好能把第一步的 $y \equiv y_0$ 收编进同一个公式 $y = y_0 + C \mathrm{e}^{H(x)}\ (C \in \mathbb{R})$！**如果不能通过令 $C = 0$ 收编，最后答卷上必须显式补写“另有特解 $y = y_0$”**。

看北航 2025 春期末真题的一个鲜活反例：解方程

$$
(y^2 - 1)\,\mathrm{d}y = y^3\,\mathrm{d}x
$$

按三步走：

- **第 1 步**：右端含因子 $y^3$，令 $y^3 = 0$ 得 **$y \equiv 0$**。代回原式 $\mathrm{d}0 = 0$，确认 $y \equiv 0$ 是解！
- **第 2 步**：当 $y \ne 0$ 时，两边同除以 $y^3$ 分离变量：

  $$
  \left(\frac{1}{y} - \frac{1}{y^3}\right)\mathrm{d}y = \mathrm{d}x
  $$

  两边积分，注意 $\int -y^{-3}\,\mathrm{d}y = \frac{1}{2y^2}$，得到通解：

  $$
  \ln\lvert y\rvert + \frac{1}{2y^2} = x + C
  $$

- **第 3 步**：观察上面的隐式通解——无论常数 $C$ 取什么有限实数，$y = 0$ 代入左边都会让分母爆炸，**永远不可能包含在通解式子里**！因此最终答案必须完整写成：通解为 $\ln\lvert y\rvert + \frac{1}{2y^2} = x + C$，另有特解 $y \equiv 0$。少写这半句，期末直接扣 2 分。

**思考与小练 1**：求解北航 2022 春期末真题 $\frac{\mathrm{d}y}{\mathrm{d}x} = x y (1 + y^2)$ 的全部解；如果附加初值条件 $y(0) = 1$，求出该特解的显式表达式及其最大定义区间。（提示：先找平衡解，分离后用部分分式 $\frac{1}{y(1+y^2)} = \frac{1}{y} - \frac{y}{1+y^2}$ 积分，求显式解时注意开根号的正负号由初值决定。）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先检查 $y(1+y^2) = 0$ 的实根锁定常数解，再分离积分，并看看任意常数改为 $C \ge 0$ 时能否收编常数解。

**完整解答**：

1. **找常值解**：令 $y(1 + y^2) = 0$，在实数域内解得唯一实根 $y = 0$，故 $y \equiv 0$ 是方程的一个解。
2. **分离变量积分**：当 $y \ne 0$ 时，将方程改写为

   $$
   \frac{\mathrm{d}y}{y(1 + y^2)} = x\,\mathrm{d}x \implies \left(\frac{1}{y} - \frac{y}{1 + y^2}\right)\mathrm{d}y = x\,\mathrm{d}x
   $$

   两边积分得

   $$
   \ln\lvert y\rvert - \frac{1}{2}\ln(1 + y^2) = \frac{1}{2}x^2 + C_1 \implies \ln\frac{y^2}{1 + y^2} = x^2 + C_2
   $$

   故全部解可写为隐式通解 $\ln\frac{y^2}{1 + y^2} = x^2 + C_2$ 及特解 $y \equiv 0$；或者两边取指数令 $C = \mathrm{e}^{C_2} \ge 0$，合并写成一个统一式 $\frac{y^2}{1 + y^2} = C \mathrm{e}^{x^2}\ (C \ge 0)$。
3. **求解初值问题 $y(0) = 1$ 与最大存在区间**：代入 $x = 0, y = 1$ 得 $C = \frac{1^2}{1 + 1^2} = \frac{1}{2}$，于是

   $$
   \frac{y^2}{1 + y^2} = \frac{1}{2}\mathrm{e}^{x^2} \implies y^2 = \frac{\mathrm{e}^{x^2}}{2 - \mathrm{e}^{x^2}}
   $$

   由于初值 $y(0) = 1 > 0$，在连续区间上必取正根：

   $$
   y(x) = \frac{\mathrm{e}^{x^2 / 2}}{\sqrt{2 - \mathrm{e}^{x^2}}}
   $$

   要使根号内分母严格大于零，必须满足 $2 - \mathrm{e}^{x^2} > 0 \iff x^2 < \ln 2$，因此该特解的最大定义区间为 **$(-\sqrt{\ln 2}, \sqrt{\ln 2})$**（在两端点处解爆破趋于 $+\infty$）。

**易错提醒**：很多同学算到 $y^2 = \frac{\mathrm{e}^{x^2}}{2 - \mathrm{e}^{x^2}}$ 就以为定义域是 $\mathbb{R}$。只要右端关于 $y$ 是超线性增长（本题近似 $x y^3$），解极易在有限远处发生爆破（blow-up），求特解时务必检查分母与根号非负条件！

</details>

## 齐次型一阶方程：射线上的缩放不变性

遇到方程 $\frac{\mathrm{d}y}{\mathrm{d}x} = \frac{x + 2y}{x - y}$，右端的 $x$ 和 $y$ 加减混在分子分母里，没法直接拆成 $f(x)g(y)$。但如果我们把分子分母同除以 $x$，右端就变成 $\frac{1 + 2(y/x)}{1 - (y/x)}$——整个右端其实只依赖比值 $\frac{y}{x}$！

### 几何直觉与标准换元 $u = \frac{y}{x}$

凡是能改写成

$$
\frac{\mathrm{d}y}{\mathrm{d}x} = g\!\left(\frac{y}{x}\right)
$$

的一阶方程，都称为**齐次型微分方程**（或从对称式 $M(x, y)\,\mathrm{d}x + N(x, y)\,\mathrm{d}y = 0$ 来看，$M, N$ 是同次齐次函数，即对任意 $t \ne 0$ 有 $M(tx, ty) = t^k M(x, y),\ N(tx, ty) = t^k N(x, y)$）。

为什么叫“齐次”？看它的等斜线：比值 $\frac{y}{x} = u$ 固定，在几何上就是过原点的射线 $y = u x$！沿着同一条过原点的射线，线素场斜率统统等于 $g(u)$，整张方向场关于原点具有**位似缩放不变性**。既然比值 $\frac{y}{x}$ 是控制斜率的唯一核心变量，我们顺理成章引入新未知函数

$$
u(x) = \frac{y(x)}{x} \iff y = u x
$$

两边对 $x$ 求导（乘积法则）：

$$
\frac{\mathrm{d}y}{\mathrm{d}x} = u + x\frac{\mathrm{d}u}{\mathrm{d}x}
$$

代回原方程 $u + x u' = g(u)$，移项立刻变成百分百的**变量可分离方程**：

$$
x\frac{\mathrm{d}u}{\mathrm{d}x} = g(u) - u
$$

按前一节的防丢解铁律：

- 若存在常数 $u_0$ 使 $g(u_0) - u_0 = 0$，即射线自身的斜率 $u_0$ 恰好等于线素斜率 $g(u_0)$，则**过原点的直线 $y = u_0 x$ 是方程的特解**；
- 当 $g(u) \ne u$ 时，分离变量得 $\int \frac{\mathrm{d}u}{g(u) - u} = \int \frac{\mathrm{d}x}{x} + C = \ln\lvert x\rvert + C$，积完分后务必把 $u$ 换回 $\frac{y}{x}$！

看一道含三角函数的典型题（2018 九系期末真题）：解 $(x - y\cos\frac{y}{x})\,\mathrm{d}x + x\cos\frac{y}{x}\,\mathrm{d}y = 0$。当 $x \ne 0$ 时（注意检视 $x = 0$：代入得 $0 = 0$，若允许垂直积分曲线则 $x = 0$ 满足微分形式），改写为

$$
\frac{\mathrm{d}y}{\mathrm{d}x} = \frac{y\cos(y/x) - x}{x\cos(y/x)} = \frac{y}{x} - \frac{1}{\cos(y/x)}
$$

令 $u = \frac{y}{x}$，代入 $y' = u + x u'$，两边的 $u$ 当场抵消：

$$
u + x\frac{\mathrm{d}u}{\mathrm{d}x} = u - \frac{1}{\cos u} \implies \cos u\,\mathrm{d}u = -\frac{\mathrm{d}x}{x}
$$

这里 $\frac{1}{\cos u}$ 恒不为零，无额外射线零点。直接积分得 $\sin u = -\ln\lvert x\rvert + C$，换回 $u = \frac{y}{x}$，通解即为 $\sin\frac{y}{x} + \ln\lvert x\rvert = C$。

## 可化为齐次或可分离的分式线性与打包换元

如果右端比值里多了常数尾巴，形如

$$
\frac{\mathrm{d}y}{\mathrm{d}x} = g\!\left(\frac{a_1 x + b_1 y + c_1}{a_2 x + b_2 y + c_2}\right)
$$

其中 $c_1, c_2$ 不全为零，导致分子分母不再齐次（等斜线不再交于原点 $(0, 0)$），怎么破局？几何直觉告诉我们：两条直线 $l_1: a_1 x + b_1 y + c_1 = 0$ 与 $l_2: a_2 x + b_2 y + c_2 = 0$ 在平面上要么**相交于唯一一点**，要么**互相平行**。分这两种穷尽情形一步到位处理：

### 情形一：行列式 $\Delta = a_1 b_2 - a_2 b_1 \ne 0$（两直线相交，平移原点）

既然等斜线都交在交点 $(x_0, y_0)$ 而不是 $(0, 0)$，我们直接把坐标原点平移到这个交点上！先联立线性代数方程组解出交点 $(x_0, y_0)$：

$$
\begin{cases}
a_1 x_0 + b_1 y_0 + c_1 = 0 \\
a_2 x_0 + b_2 y_0 + c_2 = 0
\end{cases}
$$

再作平移换元 $X = x - x_0,\ Y = y - y_0$。因为平移不改变微元斜率，有 $\mathrm{d}X = \mathrm{d}x,\ \mathrm{d}Y = \mathrm{d}y$，而分子常数恰好被吃干抹净：$a_1(X + x_0) + b_1(Y + y_0) + c_1 = a_1 X + b_1 Y$！原方程瞬间退化为纯粹的齐次型方程：

$$
\frac{\mathrm{d}Y}{\mathrm{d}X} = g\!\left(\frac{a_1 X + b_1 Y}{a_2 X + b_2 Y}\right)
$$

再令 $u = \frac{Y}{X}$ 即可分离变量求解，最后换回 $X = x - x_0,\ Y = y - y_0$。

我们完整算一遍北航 2015 秋 / 2006 秋两次考到的期末原题：

$$
\frac{\mathrm{d}y}{\mathrm{d}x} = \frac{x + y - 1}{2x - y + 1}
$$

1. **算行列式求交点**：$\Delta = 1 \times (-1) - 2 \times 1 = -3 \ne 0$。解 $\begin{cases} x_0 + y_0 - 1 = 0 \\ 2x_0 - y_0 + 1 = 0 \end{cases}$，两式相加得 $3x_0 = 0 \implies x_0 = 0,\ y_0 = 1$。
2. **平移原点**：令 $X = x,\ Y = y - 1$，方程化为齐次方程

   $$
   \frac{\mathrm{d}Y}{\mathrm{d}X} = \frac{X + Y}{2X - Y} = \frac{1 + Y/X}{2 - Y/X}
   $$

3. **齐次换元 $u = \frac{Y}{X}$**：代入 $Y' = u + X u'$ 得

   $$
   X\frac{\mathrm{d}u}{\mathrm{d}X} = \frac{1 + u}{2 - u} - u = \frac{u^2 - u + 1}{2 - u}
   $$

   因为判别式 $(-1)^2 - 4 = -3 < 0$，二次式 $u^2 - u + 1$ 恒正无实根，不会丢直线解。分离变量并把分子拆成导数项 $(2u - 1)$ 加常数项：

   $$
   \frac{2 - u}{u^2 - u + 1}\,\mathrm{d}u = \left[-\frac{1}{2}\frac{2u - 1}{u^2 - u + 1} + \frac{3}{2}\frac{1}{(u - 1/2)^2 + 3/4}\right]\mathrm{d}u = \frac{\mathrm{d}X}{X}
   $$

4. **积分并回代**：利用 $\int \frac{\mathrm{d}t}{t^2 + a^2} = \frac{1}{a}\arctan\frac{t}{a}$，两边积分得

   $$
   -\frac{1}{2}\ln(u^2 - u + 1) + \sqrt{3}\arctan\frac{2u - 1}{\sqrt{3}} = \ln\lvert X\rvert + C
   $$

   最后将 $X = x,\ u = \frac{y - 1}{x}$ 代回并合并对数项，化简得隐式通解：

   $$
   \sqrt{3}\arctan\frac{2y - x - 2}{\sqrt{3}x} - \frac{1}{2}\ln\bigl[(y - 1)^2 - x(y - 1) + x^2\bigr] = C
   $$

### 情形二：行列式 $\Delta = a_1 b_2 - a_2 b_1 = 0$（两直线平行，整体打包换元）

若 $\Delta = 0$，两直线平行无交点，平移法失效，但因祸得福：此时分子的一次部分是分母一次部分的常数倍，即 $a_1 x + b_1 y = k(a_2 x + b_2 y)$！根本不用绕齐次方程的弯子，直接**把公共线性组合打包设为一个新变量** $z = a_2 x + b_2 y$，求导得 $z' = a_2 + b_2 y'$，一步就能分离变量！

例如 $y' = \frac{x + y + 1}{2x + 2y - 3}$，直接令 $z = x + y$，则 $y' = z' - 1$，代入得 $z' - 1 = \frac{z + 1}{2z - 3} \implies z' = \frac{3z - 2}{2z - 3}$，接下来只是单变量分式积分了。

### 推广：观察公共复合块与 $x, y$ 角色互换

打包换元的眼光绝不局限于一次线性组合。只要在方程里看见某个复合块 $w(x, y)$ 成块出现，且它的导数能与方程里的导数项对齐，就果断拿它当新未知函数：

- 看到 $x^2 + y$ 和 $2x + y'$：立刻想到 $(x^2 + y)' = 2x + y'$；
- 看到 $x y$ 和 $y + x y'$：立刻想到 $(x y)' = y + x y'$；
- 看到 $y' = \frac{M(x, y)}{N(x, y)}$ 对 $y$ 复杂但把倒数翻转成 $\frac{\mathrm{d}x}{\mathrm{d}y} = \frac{N(x, y)}{M(x, y)}$ 极其清爽时，果断把 $x$ 看作自变量 $y$ 的未知函数！

**思考与小练 2**：解北航 2025 春小测 1 原题 $y' = -x + \sqrt{x^2 + y}$。（提示：移项写成 $2x + y' = x + \sqrt{x^2 + y}$ 还是直接令 $u = \sqrt{x^2 + y}$？试着令 $u = \sqrt{x^2 + y}\ge 0$，注意 $u = 0$ 时的除零检查！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：根号内是 $x^2 + y$，而原方程移项成 $y' + x = \sqrt{x^2 + y}$ 后，距离全导数 $(x^2 + y)' = 2x + y'$ 只差一个 $x$。我们直接令根式整体 $u = \sqrt{x^2 + y} \ge 0$，同时去根号与降难度。

**完整解答**：

1. **整体换元**：定义域要求 $x^2 + y \ge 0$。令 $u(x) = \sqrt{x^2 + y} \ge 0$，则 $x^2 + y = u^2$，即 $y = u^2 - x^2$。两边对 $x$ 求导得

   $$
   y' = 2u u' - 2x
   $$

2. **代入化简**：将 $y'$ 与 $\sqrt{x^2 + y} = u$ 代入原方程 $y' = -x + \sqrt{x^2 + y}$：

   $$
   2u u' - 2x = -x + u \implies 2u\frac{\mathrm{d}u}{\mathrm{d}x} = x + u
   $$

   看！原本带根号的非线性方程，瞬间变成了一个标准的**齐次型方程**（当 $u = 0$ 时，即 $y = -x^2$，代入原方程左边 $y' = -2x$，右边 $-x + 0 = -x$，仅在单点 $x = 0$ 相等，故 $y = -x^2$ 不是区间上的解）。
3. **齐次换元 $v = \frac{u}{x}$**：当 $x \ne 0$ 时，写成 $u' = \frac{1 + u/x}{2(u/x)}$。令 $u = v x$，则 $u' = v + x v'$：

   $$
   v + x\frac{\mathrm{d}v}{\mathrm{d}x} = \frac{1 + v}{2v} \implies x\frac{\mathrm{d}v}{\mathrm{d}x} = \frac{1 + v - 2v^2}{2v} = -\frac{(2v + 1)(v - 1)}{2v}
   $$

   - **先查零点射线解**：
     - $v = 1 \implies u = x$（需 $x \ge 0$，因 $u \ge 0$），代回 $\sqrt{x^2 + y} = x$ 得 $y = 0\ (x \ge 0)$；检验原方程：$y \equiv 0$ 时左边 $0$，右边 $-x + \lvert x\rvert$，确实当且仅当 **$x \ge 0$ 时 $y \equiv 0$ 是解**！
     - $v = -\frac{1}{2} \implies u = -\frac{1}{2}x$（需 $x \le 0$，因 $u \ge 0$），平方得 $x^2 + y = \frac{1}{4}x^2 \implies$ **$y = -\frac{3}{4}x^2\ (x \le 0)$**；检验：左边 $-\frac{3}{2}x$，右边 $-x + \sqrt{\frac{1}{4}x^2} = -x - \frac{1}{2}x = -\frac{3}{2}x$，严丝合缝是解！
   - **分离变量积分**：当 $v \ne 1, -\frac{1}{2}$ 时，利用部分分式 $\frac{2v}{(2v + 1)(v - 1)} = \frac{2}{3}\left(\frac{1}{v - 1} + \frac{1}{2v + 1}\right)$：

     $$
     \frac{2}{3}\left(\frac{1}{v - 1} + \frac{1}{2v + 1}\right)\mathrm{d}v = -\frac{\mathrm{d}x}{x}
     $$

     积分得 $\frac{2}{3}\ln\lvert v - 1\rvert + \frac{1}{3}\ln\lvert 2v + 1\rvert = -\ln\lvert x\rvert + C_1$，两边乘 $3$ 后取指数合并常数（令 $C = \pm \mathrm{e}^{3C_1} \in \mathbb{R}$ 可同时收编上面两条零点分支）：

     $$
     x^3(v - 1)^2(2v + 1) = C \implies (u - x)^2(2u + x) = C
     $$

     换回 $u = \sqrt{x^2 + y}$，最终通解为

     $$
     \bigl(\sqrt{x^2 + y} - x\bigr)^2\bigl(2\sqrt{x^2 + y} + x\bigr) = C \quad (C \in \mathbb{R})
     $$

**易错提醒**：带算术平方根 $\sqrt{\cdot}$ 的代换自带隐含非负约束 $u \ge 0$！检查常数比值解 $u = x$ 和 $u = -\frac{1}{2}x$ 时，如果漏看符号条件，就会误以为 $y \equiv 0$ 在 $x < 0$ 上也是解（事实上 $x < 0$ 时 $-x + \sqrt{x^2 + 0} = -2x \ne 0$）。

</details>

**思考与小练 3**：求解一阶方程 $(2x + 4y + 3)\,\mathrm{d}x - (x + 2y + 1)\,\mathrm{d}y = 0$。（提示：先算一次系数行列式 $\Delta$，决定该平移原点还是整体打包换元。）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：写成 $y' = \frac{2x + 4y + 3}{x + 2y + 1}$，观察分子一次项 $2x + 4y = 2(x + 2y)$，行列式 $\Delta = 2 \times 2 - 4 \times 1 = 0$，两直线平行，直接整体打包 $z = x + 2y$！

**完整解答**：

1. **打包换元**：令 $z = x + 2y$，两边对 $x$ 求微分得 $\mathrm{d}z = \mathrm{d}x + 2\,\mathrm{d}y \implies \mathrm{d}y = \frac{1}{2}(\mathrm{d}z - \mathrm{d}x)$。
2. **代入分离变量**：将 $2x + 4y = 2z$ 与 $\mathrm{d}y$ 代入原方程：

   $$
   (2z + 3)\,\mathrm{d}x - \frac{1}{2}(z + 1)(\mathrm{d}z - \mathrm{d}x) = 0
   $$

   两边乘 $2$ 整理：

   $$
   (5z + 7)\,\mathrm{d}x = (z + 1)\,\mathrm{d}z
   $$

   - 先查零点：令 $5z + 7 = 0$ 得 $z = -\frac{7}{5}$，即直线 $x + 2y + \frac{7}{5} = 0$（代入检验：$\mathrm{d}z = 0 \implies \mathrm{d}y = -\frac{1}{2}\mathrm{d}x$，左端 $(-\frac{14}{5}+3)\mathrm{d}x - (-\frac{7}{5}+1)(-\frac{1}{2}\mathrm{d}x) = \frac{1}{5}\mathrm{d}x - \frac{1}{5}\mathrm{d}x = 0$，确为解）。
   - 当 $5z + 7 \ne 0$ 时，分离变量并将假分式拆开：

     $$
     \mathrm{d}x = \frac{z + 1}{5z + 7}\,\mathrm{d}z = \frac{1}{5}\left(1 - \frac{2}{5z + 7}\right)\mathrm{d}z
     $$

3. **积分并换回**：两边积分得

   $$
   x + C_1 = \frac{1}{5}z - \frac{2}{25}\ln\lvert 5z + 7\rvert
   $$

   两边乘 $25$ 并将 $z = x + 2y$ 代回：$25x + C_2 = 5(x + 2y) - 2\ln\lvert 5x + 10y + 7\rvert$，即

   $$
   10x - 5y + \ln\lvert 5x + 10y + 7\rvert = C
   $$

   若写成指数形式 $\lvert 5x + 10y + 7\rvert \mathrm{e}^{10x - 5y} = \tilde{C}$，令 $C_0 = \pm \tilde{C} \in \mathbb{R}$，则全部解统一写为

   $$
   (5x + 10y + 7)\mathrm{e}^{10x - 5y} = C_0 \quad (C_0 \in \mathbb{R})
   $$

   （当 $C_0 = 0$ 时自动给出直线特解 $5x + 10y + 7 = 0$）。

**易错提醒**：考试时看到分式线性方程千万别不看行列式就盲目列方程组求交点！若 $\Delta = 0$ 硬解交点，方程组无解会白白浪费时间；一眼看出系数成比例直接打包，两分钟就能拿满分。

</details>
