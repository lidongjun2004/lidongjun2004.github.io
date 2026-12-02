---
title: "第 8 讲 · 随机向量函数的分布：卷积、雅可比与次序统计量"
description: "精通和分布卷积公式分段定限绝技、四大分布可加性、二维可逆雅可比变换（含 Box-Muller 与 Gamma-Beta 变换）及极值次序统计量密度"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

翻开北航历年《概率论》期末试卷，分值最重的大题几乎从不缺席这一讲的三大板块：**两个随机变量求和/求差的卷积分段定限**、**二维变量变换的雅可比行列式与独立性证明**、以及**最大/最小次序统计量的密度与期望**。这三类题看起来积分符号密密麻麻，实则全是固定流水线作业——只要把平面区域边界画准，一步都不会卡壳。

## 1. 和的分布：卷积公式与分段定限绝技

### 1.1 从联合密度导出和密度与卷积公式

设二维连续型随机变量 $(X, Y)$ 的联合密度为 $f(x, y)$，求 $Z = X + Y$ 的概率密度 $f_Z(z)$。先用分布函数法写出半平面 $x + y \le z$ 上的二重积分，对内层积分作平移换元 $y = u - x$（固定 $x$ 时 $\mathrm{d}y = \mathrm{d}u$），再交换积分次序对 $z$ 求导：

$$
F_Z(z) = \iint_{x + y \le z} f(x, y)\,\mathrm{d}x\,\mathrm{d}y = \int_{-\infty}^{+\infty} \left(\int_{-\infty}^{z - x} f(x, y)\,\mathrm{d}y\right) \mathrm{d}x = \int_{-\infty}^{z} \left[\int_{-\infty}^{+\infty} f(x, u - x)\,\mathrm{d}x\right] \mathrm{d}u,
$$

两边对 $z$ 求导，得到**一般连续和的密度公式**（无论独不独立都成立！）：

$$
f_{X+Y}(z) = \int_{-\infty}^{+\infty} f(x, z - x)\,\mathrm{d}x = \int_{-\infty}^{+\infty} f(z - y, y)\,\mathrm{d}y.
$$

特别地，当 **$X$ 与 $Y$ 相互独立**时，$f(x, y) = f_X(x) f_Y(y)$，上式化为著名的**卷积公式**（常记作 $f_X * f_Y$）：

$$
f_{X+Y}(z) = \int_{-\infty}^{+\infty} f_X(x) f_Y(z - x)\,\mathrm{d}x = \int_{-\infty}^{+\infty} f_X(z - y) f_Y(y)\,\mathrm{d}y.
$$

（若 $X, Y$ 是独立离散变量，把积分换成求和就是**离散卷积公式** $P(X + Y = k) = \sum_{i} P(X = i)P(Y = k - i)$；若遇到 $Z = X - Y$，只需把 $-Y$ 看成一个新变量，或直接写 $f_{X-Y}(z) = \int_{-\infty}^{+\infty} f(x, x - z)\,\mathrm{d}x$。）

### 1.2 卷积不出错的核心绝技：双不等式夹逼 / 带状图定上下限

卷积大题 95% 的扣分点不在不会积原函数，而在**不会对参数 $z$ 分段、或者积分上下限写错**！一旦 $X$ 和 $Y$ 的支撑集有边界（比如 $X \in (a, b)$，$Y \in (c, d)$），被积函数 $f_X(x) f_Y(z - x)$ 只有在**两项同时非零**的地方才活着！

记住这套**零失误机械定限四步法**（完全不用凭感觉猜）：

1. **列双不等式**：写出使 $f_X(x) > 0$ 和 $f_Y(z - x) > 0$ 同时成立的两个不等式：

   $$
   \begin{cases} a < x < b, \\ c < z - x < d \iff z - d < x < z - c. \end{cases}
   $$

2. **合并求交集**：积分变量是 $x$（此时 $z$ 是外层固定的常数！），两个开区间 $(a, b)$ 与 $(z - d, z - c)$ 的交集下限是**两左端点取大**，上限是**两右端点取小**：

   $$
   \max(a,\ z - d) < x < \min(b,\ z - c).
   $$

   （对照下图几何意义：在 $(x, z)$ 平面里，$x \in (a, b)$ 是竖直条带，$z - d < x < z - c$ 即 $x + c < z < x + d$ 是斜率为 $1$ 的平行斜条带，两者的交集是一个平行四边形；**固定高度 $z$ 画一条水平线横切过去**，水平线进入平行四边形的左交点就是下限，穿出的右交点就是上限！）

   ![卷积中固定 z 的水平线与支持域边界决定 x 的积分范围](/images/academics/probability/lessons/convolution-support-lines.webp)

3. **找 $z$ 的分段转折点**：下限 $\max(a, z - d)$ 在 $z = a + d$ 处易主，上限 $\min(b, z - c)$ 在 $z = b + c$ 处易主，再加上交集非空要求下限小于上限（即 $a + c < z < b + d$）。把四个临界和 $\{a+c,\ a+d,\ b+c,\ b+d\}$ 从小到大排好序，就是 $z$ **完整无遗漏的分段点**！
4. **逐段积分并做连续性/归一性自检**：两个有界连续密度卷积出来的 $f_Z(z)$ 在分段衔接点处**必定连续**！算完代入转折点核对左右两段值是否相等，一旦不等说明某段上下限抄反了。

**实战演练（韦卫课件例 3.3.3 必考母题）**：设 $X \sim U(0, 1)$，$Y \sim \operatorname{Exp}(1)$，且 $X$ 与 $Y$ 相互独立，求 $Z = X + Y$ 的概率密度 $f_Z(z)$。

按四步法一步步走：

- **第 1 步列不等式**：$f_X(x) = 1$ 要求 **$0 < x < 1$**；$f_Y(z - x) = e^{-(z - x)}$ 要求 $z - x > 0 \iff$ **$x < z$**（无下界，即 $d = +\infty$）。
- **第 2 步求交集**：$0 < x < \min(1, z)$！
- **第 3 步按转折点分段**：要使 $0 < \min(1, z)$ 有解，必须 $z > 0$；而 $\min(1, z)$ 在 **$z = 1$** 处分家！因此全实轴自动分成三段：
  1. 当 $z \le 0$ 时，交集为空，$f_Z(z) = 0$；
  2. 当 $0 < z < 1$ 时，$\min(1, z) = z$，$x$ 从 $0$ 积到 $z$：

     $$
     f_Z(z) = \int_{0}^{z} 1 \cdot e^{-(z - x)}\,\mathrm{d}x = e^{-z} \int_{0}^{z} e^x\,\mathrm{d}x = e^{-z}(e^z - 1) = 1 - e^{-z};
     $$

  3. 当 $z \ge 1$ 时，$\min(1, z) = 1$，$x$ 封顶只能从 $0$ 积到 $1$：

     $$
     f_Z(z) = \int_{0}^{1} 1 \cdot e^{-(z - x)}\,\mathrm{d}x = e^{-z} \int_{0}^{1} e^x\,\mathrm{d}x = (e - 1)e^{-z}.
     $$

- **第 4 步十秒自检**：在转折点 $z = 1$ 处，左段给出 $1 - e^{-1}$，右段给出 $(e - 1)e^{-1} = 1 - e^{-1}$，完美连续衔接！

### 1.3 四大分布族的再生性（可加性）总表

有些同族独立变量相加，根本不用每次重算卷积——它们的和依然留在原来的分布族里，称为分布的**可加性（再生性）**。下表中的**前提限制**与**减法禁区**是选择题高频陷阱：

| 分布族 | 独立相加条件（缺一不可！） | 再生结论 $X + Y$ | 高频考场避坑警告 |
| --- | --- | --- | --- |
| **二项分布** | $X \sim b(n_1, p),\ Y \sim b(n_2, p)$，$X \perp Y$，**成功概率 $p$ 必须相同** | $b(n_1 + n_2,\ p)$ | 若 $p_1 \ne p_2$，和不再服从二项分布；$X - Y$ 可取负值，不服从二项分布 |
| **泊松分布** | $X \sim P(\lambda_1),\ Y \sim P(\lambda_2)$，$X \perp Y$ | $P(\lambda_1 + \lambda_2)$ | **差 $X - Y$ 不服从泊松分布**（可取负整数） |
| **伽马 / 卡方** | $X \sim Ga(\alpha_1, \lambda),\ Y \sim Ga(\alpha_2, \lambda)$，$X \perp Y$，**率参数 $\lambda$ 必须相同** | $Ga(\alpha_1 + \alpha_2,\ \lambda)$ | 特例：$n$ 个独立 $\operatorname{Exp}(\lambda)$ 之和服从 $Ga(n, \lambda)$；独立 $\chi^2(n_1) + \chi^2(n_2) \sim \chi^2(n_1 + n_2)$；不同率 $\lambda_1 \ne \lambda_2$（如 2024 秋真题）或差 $X - Y$ 不服从伽马分布 |
| **正态分布** | $X_i \sim N(\mu_i, \sigma_i^2)$ 相互独立，$a_i$ 不全为 $0$ | $\sum a_i X_i \sim N\bigl(\sum a_i\mu_i,\ \sum a_i^2\sigma_i^2\bigr)$ | **唯独正态对加减都封闭**：$X - Y \sim N(\mu_1 - \mu_2,\ \sigma_1^2 + \sigma_2^2)$，看清方差永远是 **$+$ 号**！ |

---

## 2. 二维雅可比变量变换法与积/商分布

### 2.1 二维可逆变换公式与增补变量法

已知 $(X, Y)$ 的联合密度 $f_{X,Y}(x, y)$，设有双射可微变换 $\begin{cases} U = g_1(X, Y), \\ V = g_2(X, Y), \end{cases}$ 在支撑域 $D_{XY}$ 上存在唯一连续可偏导的反变换 $\begin{cases} x = x(u, v), \\ y = y(u, v), \end{cases}$ 将 $D_{XY}$ 一一映射到新区域 $D_{UV}$。由多元微积分重积分换元定理，面积微元伸缩倍数为**雅可比（Jacobian）行列式的绝对值** $\mathrm{d}x\,\mathrm{d}y = \lvert J \rvert \,\mathrm{d}u\,\mathrm{d}v$：

$$
J = \frac{\partial(x, y)}{\partial(u, v)} = \begin{vmatrix} \dfrac{\partial x}{\partial u} & \dfrac{\partial x}{\partial v} \\[8pt] \dfrac{\partial y}{\partial u} & \dfrac{\partial y}{\partial v} \end{vmatrix} = \left(\frac{\partial(u, v)}{\partial(x, y)}\right)^{-1},
$$

从而 $(U, V)$ 的联合概率密度为

$$
f_{U, V}(u, v) = \begin{cases} f_{X, Y}\bigl(x(u, v),\ y(u, v)\bigr)\, \lvert J \rvert, & (u, v) \in D_{UV}, \\[6pt] 0, & \text{其他}. \end{cases}
$$

如果题目只求**一个**二元函数 $U = g_1(X, Y)$（比如乘积 $XY$ 或比值 $X/Y$）的密度，只需使出**增补变量法**——人为配一个最简单的辅助变量 $V = Y$（或 $V = X$），算出 $f_{U,V}(u,v)$ 后把辅助变量 $v$ 积掉求边际即可：

- **商的分布 $U = X / Y$**：配 $V = Y$，反变换为 $x = uv,\ y = v$。算雅可比行列式 $J = \begin{vmatrix} v & u \\ 0 & 1 \end{vmatrix} = v$，取绝对值 $\lvert J \rvert = \lvert v \rvert$（**商乘 $\lvert v \rvert$**），积掉 $v$ 得

  $$
  f_{X/Y}(u) = \int_{-\infty}^{+\infty} \lvert v \rvert \, f_{X, Y}(uv, v)\,\mathrm{d}v \overset{X \perp Y}{=} \int_{-\infty}^{+\infty} \lvert v \rvert \, f_X(uv) f_Y(v)\,\mathrm{d}v.
  $$

  *（秒杀经典结论：若 $X, Y \sim N(0, 1)$ 独立，则 $f_{X/Y}(u) = \int_{-\infty}^{+\infty} \lvert v \rvert \frac{1}{2\pi} e^{-(1+u^2)v^2/2}\,\mathrm{d}v = \frac{1}{\pi} \int_0^{+\infty} v e^{-(1+u^2)v^2/2}\,\mathrm{d}v = \frac{1}{\pi(1 + u^2)}$，两个独立标准正态之比服从**标准柯西分布**！）*
- **积的分布 $U = XY$**：配 $V = Y$，反变换为 $x = u/v,\ y = v$。雅可比行列式 $J = \begin{vmatrix} 1/v & -u/v^2 \\ 0 & 1 \end{vmatrix} = \frac{1}{v}$，$\lvert J \rvert = \frac{1}{\lvert v \rvert}$（**积除 $\lvert v \rvert$**），故

  $$
  f_{XY}(u) = \int_{-\infty}^{+\infty} \frac{1}{\lvert v \rvert} f_{X, Y}\left(\frac{u}{v},\ v\right)\,\mathrm{d}v \overset{X \perp Y}{=} \int_{-\infty}^{+\infty} \frac{1}{\lvert v \rvert} f_X\left(\frac{u}{v}\right) f_Y(v)\,\mathrm{d}v.
  $$

### 2.2 必考黄金变换一：Gamma 推出 Beta 及和与占比的独立性

来看 2023 秋期末第四大题与 2025 秋第 11 次作业的核心定理：设 $X \sim Ga(\alpha_1, \lambda)$，$Y \sim Ga(\alpha_2, \lambda)$ 相互独立（同率参数 $\lambda$），令总和 $U = X + Y$，占比 $V = \frac{X}{X + Y}$。求 $(U, V)$ 的联合密度，判断二者是否独立，并求 $U, V$ 各自的分布。

按标准四步走，一步不跳：

1. **求反变换**：由 $u = x + y$ 和 $v = x / u$，立刻解出 **$x = uv,\ y = u(1 - v)$**；
2. **锁定新支撑域 $D_{UV}$**：把原约束 $x > 0,\ y > 0$ 翻译成 $u, v$：$u = x + y > 0$，且 $uv > 0 \implies v > 0$，$u(1 - v) > 0 \implies v < 1$。故新支撑域是漂亮的**笛卡尔积矩形** $D_{UV} = \{(u, v) \colon u > 0,\ 0 < v < 1\}$！
3. **算雅可比行列式**：

   $$
   J = \begin{vmatrix} \dfrac{\partial x}{\partial u} & \dfrac{\partial x}{\partial v} \\[8pt] \dfrac{\partial y}{\partial u} & \dfrac{\partial y}{\partial v} \end{vmatrix} = \begin{vmatrix} v & u \\ 1 - v & -u \end{vmatrix} = -uv - u(1 - v) = -u \implies \lvert J \rvert = u\ (u > 0).
   $$

4. **代回联合密度并分离变量**：在 $u > 0,\ 0 < v < 1$ 内，指数项 $-\lambda uv - \lambda u(1 - v) = -\lambda u$ 中的 $v$ 奇迹般抵消了！

   $$
   \begin{aligned}
   f_{U, V}(u, v) &= \frac{\lambda^{\alpha_1}}{\Gamma(\alpha_1)} (uv)^{\alpha_1 - 1} e^{-\lambda uv} \cdot \frac{\lambda^{\alpha_2}}{\Gamma(\alpha_2)} \bigl[u(1 - v)\bigr]^{\alpha_2 - 1} e^{-\lambda u(1 - v)} \cdot u \\
   &= \left[\frac{\lambda^{\alpha_1 + \alpha_2}}{\Gamma(\alpha_1 + \alpha_2)} u^{\alpha_1 + \alpha_2 - 1} e^{-\lambda u}\right] \cdot \left[\frac{\Gamma(\alpha_1 + \alpha_2)}{\Gamma(\alpha_1)\Gamma(\alpha_2)} v^{\alpha_1 - 1}(1 - v)^{\alpha_2 - 1}\right].
   \end{aligned}
   $$

看清这个结果有多震撼：支撑域是矩形 $(0, +\infty) \times (0, 1)$，且式子完美分解为只含 $u$ 的 $Ga(\alpha_1 + \alpha_2, \lambda)$ 密度与只含 $v$ 的 $Be(\alpha_1, \alpha_2)$ 密度之积！这一次性证明了三件事：

- **总量 $U = X + Y \sim Ga(\alpha_1 + \alpha_2, \lambda)$**（顺手再证了伽马可加性）；
- **占比 $V = \frac{X}{X + Y} \sim Be(\alpha_1, \alpha_2)$**（且令全平面体积积分为 $1$，直接证出了第 5 讲的桥梁恒等式 $B(\alpha_1, \alpha_2) = \frac{\Gamma(\alpha_1)\Gamma(\alpha_2)}{\Gamma(\alpha_1 + \alpha_2)}$！当 $\alpha_1 = \alpha_2 = 1$ 即两个独立 $\operatorname{Exp}(\lambda)$ 时，$\frac{X}{X + Y} \sim Be(1, 1) = U(0, 1)$）；
- **总量 $X + Y$ 与比例 $\frac{X}{X + Y}$ 居然相互独立**！

### 2.3 必考黄金变换二：Box-Muller 变换（从均匀随机数造标准正态）

第 6 讲说过正态分布函数 $\Phi(x)$ 没有解析反函数，没法直接用单变量逆变换采样 $X = \Phi^{-1}(U)$ 造正态随机数。那计算机是怎么造高斯白噪声的？靠 2024 秋期末第四大题考查的 **Box-Muller 极坐标变换**：

设 $U_1, U_2$ 相互独立且均服从 $U(0, 1)$。先令 $R^2 = -2\ln U_1 \sim \operatorname{Exp}(1/2)$，$\Theta = 2\pi U_2 \sim U(0, 2\pi)$（二者独立），再作极坐标展开：

$$
X = \sqrt{-2\ln U_1} \cos(2\pi U_2), \qquad Y = \sqrt{-2\ln U_1} \sin(2\pi U_2).
$$

用中间极坐标 $(Z, \Theta)$（其中 $Z = R^2 / 2 = -\ln U_1 \sim \operatorname{Exp}(1)$，$X = \sqrt{2Z}\cos\Theta,\ Y = \sqrt{2Z}\sin\Theta$）算雅可比最省力：$(x, y)$ 遍历除原点外的全平面 $\mathbb{R}^2$，反变换为 $z = \frac{x^2 + y^2}{2}$，$\theta = \operatorname{atan2}(y, x)$。直接求逆雅可比 $\frac{\partial(z, \theta)}{\partial(x, y)}$：

$$
\frac{\partial(z, \theta)}{\partial(x, y)} = \begin{vmatrix} x & y \\[6pt] \dfrac{-y}{x^2 + y^2} & \dfrac{x}{x^2 + y^2} \end{vmatrix} = \frac{x^2 + y^2}{x^2 + y^2} = 1!
$$

雅可比行列式恒等于 $1$！代回独立密度 $f_{Z, \Theta}(z, \theta) = e^{-z} \cdot \frac{1}{2\pi}$：

$$
f_{X, Y}(x, y) = e^{-(x^2 + y^2)/2} \cdot \frac{1}{2\pi} \cdot 1 = \frac{1}{\sqrt{2\pi}} e^{-x^2/2} \cdot \frac{1}{\sqrt{2\pi}} e^{-y^2/2}, \qquad (x, y) \in \mathbb{R}^2.
$$

输出的 $X$ 和 $Y$ **不仅是标准正态分布，而且严格相互独立**！反过来读，若 $X, Y \sim N(0, 1)$ 独立，则平方和 $X^2 + Y^2 = 2Z \sim \operatorname{Exp}(1/2) = \chi^2(2)$（正好覆盖 2024 秋期末第二大题第 3 问！）。

---

## 3. 极值分布与次序统计量的密度公式

### 3.1 最大值与最小值：死抓“全部小于等于”与“全部大于”

设 $X_1, X_2, \dots, X_n$ 相互独立，各自的分布函数为 $F_i(x)$。考察样本最大值 $M_n = \max(X_1, \dots, X_n)$ 与最小值 $N_n = \min(X_1, \dots, X_n)$（分别对应并联系统与串联系统的工作寿命）：

- **最大值的突破口是 $\le z$**：“老大都不超过 $z$”当且仅当**每一个人都不超过 $z$**：

  $$
  F_{\max}(z) = P\bigl(\max(X_1, \dots, X_n) \le z\bigr) = P(X_1 \le z, \dots, X_n \le z) = \prod_{i=1}^{n} F_i(z).
  $$

- **最小值的突破口是 $> z$**：“老幺都超过 $z$”当且仅当**每一个人都超过 $z$**（先算生存函数再用 $1$ 减，绝不出错！）：

  $$
  P\bigl(\min(X_1, \dots, X_n) > z\bigr) = P(X_1 > z, \dots, X_n > z) = \prod_{i=1}^{n} \bigl[1 - F_i(z)\bigr],
  $$

  $$
  F_{\min}(z) = 1 - \prod_{i=1}^{n} \bigl[1 - F_i(z)\bigr].
  $$

特别当 $X_1, \dots, X_n$ **独立同分布**于连续总体（公共分布函数 $F(x)$，密度 $f(x)$），将样品从小到大重排记为**次序统计量** $X_{(1)} \le X_{(2)} \le \cdots \le X_{(n)}$（其中 $X_{(1)} = \min,\ X_{(n)} = \max$）。对 $F_{X_{(n)}}(x) = [F(x)]^n$ 和 $F_{X_{(1)}}(x) = 1 - [1 - F(x)]^n$ 直接求导（2024 秋、2025 秋期末大题直接考这两个式子！）：

$$
f_{X_{(n)}}(x) = n \bigl[F(x)\bigr]^{n - 1} f(x), \qquad f_{X_{(1)}}(x) = n \bigl[1 - F(x)\bigr]^{n - 1} f(x).
$$

（顺便解释韦卫课件例 3.3.6 的生活现象：马路上原本装 $5$ 盏路灯，扩建后装 $20$ 盏同型号路灯，管理员总抱怨新灯泡质量变差、“动不动就有灯坏要出去修”。其实单灯寿命分布 $F(t)$ 根本没变，但管理员出工的触发事件是**第一盏灯坏掉的最小寿命 $X_{(1)}$**！30 天内至少坏一盏的概率从 $1 - [1 - F(30)]^5$ 暴涨到了 $1 - [1 - F(30)]^{20}$，这是并行规模扩大带来的极值效应，而非单品质量下滑。）

### 3.2 一般次序统计量 $X_{(k)}$ 与极值对 $(X_{(1)}, X_{(n)})$ 联合密度

不用死记硬背，用**实轴三段微元多项计数法**，三秒钟就能把任意第 $k$ 小次序统计量 $X_{(k)}\ (1 \le k \le n)$ 的密度现场写出来：

要让从小到大排第 $k$ 名的观测值恰好落在极窄小区间 $[x, x + \mathrm{d}x]$ 内（由于连续总体两点重合概率为 $o(\mathrm{d}x)$），把实轴切成 $(-\infty, x)$、$[x, x + \mathrm{d}x]$、$(x + \mathrm{d}x, +\infty)$ 三段，$n$ 个独立样本必须分配成：**恰有 $k - 1$ 个落在左段**（每个概率 $F(x)$）、**恰有 $1$ 个落在中间微元段**（概率 $f(x)\,\mathrm{d}x$）、**其余 $n - k$ 个落在右段**（每个概率 $1 - F(x)$）。从 $n$ 个样本中按 $(k-1,\ 1,\ n-k)$ 分组的多项系数是 $\frac{n!}{(k - 1)! 1! (n - k)!}$，约去 $\mathrm{d}x$ 即得：

$$
f_{X_{(k)}}(x) = \frac{n!}{(k - 1)!(n - k)!} \bigl[F(x)\bigr]^{k - 1} \bigl[1 - F(x)\bigr]^{n - k} f(x).
$$

- **绝美特例（标准均匀次序统计量）**：若 $X_1, \dots, X_n \overset{\text{i.i.d.}}{\sim} U(0, 1)$，在 $(0, 1)$ 内代入 $F(x) = x,\ f(x) = 1$，立刻看到 $f_{X_{(k)}}(x) = \frac{n!}{(k-1)!(n-k)!} x^{k-1}(1 - x)^{n - k}$——这分明就是贝塔分布 **$X_{(k)} \sim Be(k,\ n - k + 1)$**！连积分都不用动笔，直接套第 5 讲贝塔期望公式得 **$E[X_{(k)}] = \frac{k}{n + 1}$**（$n$ 个均匀随机点平均把 $(0, 1)$ 线段均匀切成了 $n + 1$ 等份；若在 $(0, \theta)$ 上均匀，则 $E[X_{(1)}] = \frac{\theta}{n + 1},\ E[X_{(n)}] = \frac{n\theta}{n + 1}$！）。

用完全相同的五段切分思想考察**最小值与最大值的联合密度 $f_{X_{(1)}, X_{(n)}}(u, v)$**（当 $u < v$ 时）：$1$ 个落在 $[u, u + \mathrm{d}u]$（概率 $f(u)\,\mathrm{d}u$），$1$ 个落在 $[v, v + \mathrm{d}v]$（概率 $f(v)\,\mathrm{d}v$），其余全部 $n - 2$ 个都夹在中间开区间 $(u, v)$ 内（每个概率 $F(v) - F(u)$），分组系数为 $\frac{n!}{1!(n-2)!1!} = n(n - 1)$，于是：

$$
f_{X_{(1)}, X_{(n)}}(u, v) = \begin{cases} n(n - 1)\bigl[F(v) - F(u)\bigr]^{n - 2} f(u) f(v), & u < v, \\[6pt] 0, & \text{其他}. \end{cases}
$$

由此求**样本极差 $R = X_{(n)} - X_{(1)}$** 的密度（2025 秋第 11 次作业第 6 题），只需令 $v = u + r\ (r > 0)$ 对 $u$ 积分即可：$f_R(r) = \int_{-\infty}^{+\infty} n(n - 1)\bigl[F(u + r) - F(u)\bigr]^{n - 2} f(u) f(u + r)\,\mathrm{d}u\ (r > 0)$。

**思考与小练**：（融合 2022 秋补考与 2024 秋真题：一离散一连续独立和）设随机变量 $X$ 与 $Y$ 相互独立，$X$ 服从指数分布 $f_X(x) = 2 e^{-2x}\ (x > 0)$，离散变量 $Y$ 的分布律为 $P(Y = 1) = 0.3,\ P(Y = 2) = 0.7$。求 $Z = X + Y$ 的分布函数 $F_Z(z)$ 与概率密度函数 $f_Z(z)$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：一个是连续密度、一个是离散跳点，怎么加？别套连续卷积公式，直接对离散变量 $Y$ 的两个取值 $\{Y = 1, Y = 2\}$ 用**全概率公式**展开 $F_Z(z) = P(X + Y \le z)$，把 $X$ 的分布函数平移两份加权求和即可！

**完整解答**：

对任意实数 $z \in \mathbb{R}$，按离散变量 $Y$ 的完备取值展开并利用 $X \perp Y$：

$$
\begin{aligned}
F_Z(z) &= P(X + Y \le z) = P(Y = 1)P(X + 1 \le z \mid Y = 1) + P(Y = 2)P(X + 2 \le z \mid Y = 2) \\
&= 0.3 F_X(z - 1) + 0.7 F_X(z - 2),
\end{aligned}
$$

其中 $F_X(u) = \begin{cases} 0, & u < 0, \\ 1 - e^{-2u}, & u \ge 0. \end{cases}$ 注意 $F_X(z - 1)$ 在 $z = 1$ 开启，$F_X(z - 2)$ 在 $z = 2$ 开启，故按转折点 $1$ 和 $2$ 分三段写出：

1. 当 $z < 1$ 时，$z - 1 < 0$ 且 $z - 2 < 0$，$F_Z(z) = 0$；
2. 当 $1 \le z < 2$ 时，$z - 1 \ge 0$ 但 $z - 2 < 0$，$F_Z(z) = 0.3\bigl[1 - e^{-2(z - 1)}\bigr]$；
3. 当 $z \ge 2$ 时，两项均开启，$F_Z(z) = 0.3\bigl[1 - e^{-2(z - 1)}\bigr] + 0.7\bigl[1 - e^{-2(z - 2)}\bigr] = 1 - 0.3 e^{-2(z - 1)} - 0.7 e^{-2(z - 2)}$。

由于 $F_Z(z)$ 在全实轴处处连续（在 $z = 1$ 处值为 $0$，在 $z = 2$ 处左右极限均为 $0.3(1 - e^{-2})$），$Z$ 是纯连续型随机变量！分段求导得密度函数：

$$
f_Z(z) = \begin{cases} 0, & z < 1, \\[4pt] 0.6 e^{-2(z - 1)}, & 1 \le z < 2, \\[4pt] 0.6 e^{-2(z - 1)} + 1.4 e^{-2(z - 2)}, & z \ge 2. \end{cases}
$$

**易错提醒**：一个连续型随机变量加上一个与它独立的任意离散型随机变量，相当于把光滑密度曲线按离散概率切成几份左右平移叠加，结果**永远是纯连续型随机变量**（没有单点跳跃）！

</details>

**思考与小练**：（2024 秋第 5 次作业压轴题：非独立非矩形上的差分布）设 $(X, Y)$ 的联合概率密度为

$$
f(x, y) = \begin{cases} 3x, & 0 < y < x < 1, \\ 0, & \text{其他}. \end{cases}
$$

求 $Z = X - Y$ 的概率密度函数 $f_Z(z)$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：注意 $X, Y$ **不独立**，千万不能积出边际去乘！直接套一般差密度公式 $f_{X-Y}(z) = \int_{-\infty}^{+\infty} f(x, x - z)\,\mathrm{d}x$（把 $y = x - z$ 填进原联合密度支撑集不等式 $0 < y < x < 1$ 里求 $x$ 的范围），两分钟搞定！

**完整解答**：

由一般和/差密度公式（或令 $U = X - Y, V = X$，雅可比 $\lvert J \rvert = 1$），有 $f_Z(z) = \int_{-\infty}^{+\infty} f(x, x - z)\,\mathrm{d}x$。
被积函数非零当且仅当点 $(x, x - z)$ 落在原三角形支撑集内，即同时满足：

$$
0 < x - z < x < 1.
$$

逐段拆解这串连不等式：

1. 中间 $x - z < x \iff z > 0$；且左端 $x - z > 0 \iff x > z$，结合右端 $x < 1$ 知必须有 $z < x < 1$，故 $Z$ 的有效取值范围只能是 **$0 < z < 1$**（当 $z \le 0$ 或 $z \ge 1$ 时交集为空，$f_Z(z) = 0$）！
2. 对任意固定的 $z \in (0, 1)$，$x$ 的积分范围精准锁定为 $z < x < 1$：

   $$
   f_Z(z) = \int_{z}^{1} 3x\,\mathrm{d}x = \left.\frac{3}{2} x^2\right\rvert_{z}^{1} = \frac{3}{2}(1 - z^2).
   $$

汇总得 $f_Z(z) = \begin{cases} \frac{3}{2}(1 - z^2), & 0 < z < 1, \\ 0, & \text{其他}. \end{cases}$
（积分自检：$\int_0^1 \frac{3}{2}(1 - z^2)\,\mathrm{d}z = \frac{3}{2}\left(1 - \frac{1}{3}\right) = 1$，分毫不差！）

**易错提醒**：对比作业参考答案用二重积分把三角形拆成两块求 $F_Z(z)$ 再求导，直接用增补变量/差密度公式列不等式 $0 < x - z < x < 1$ 只用积一次单重积分，速度和准确率高出一大截。

</details>

**思考与小练**：（2025 秋第 11 次作业第 8 题：二维变换新支撑域边界训练）设 $X$ 与 $Y$ 独立同分布于标准均匀分布 $U(0, 1)$，令 $U = X + Y,\ V = \frac{X}{X + Y}$。求 $(U, V)$ 的联合概率密度 $f_{U,V}(u, v)$，并判断此时 $U$ 与 $V$ 是否独立！（对比 2.2 节指数/伽马分布下的独立结论，看看这次发生了什么变化！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：反变换依然是 $x = uv,\ y = u(1 - v)$，雅可比依然是 $\lvert J \rvert = u$，甚至联合密度表达式在内部依然长得像只含 $u$ 的 $f_{U,V}(u, v) = u$！但是——**千万检查原上界约束 $x < 1$ 和 $y < 1$ 变成了什么**！

**完整解答**：

1. **反变换与雅可比**：同 2.2 节，$x = uv,\ y = u(1 - v)$，$\lvert J \rvert = u$。
2. **精确翻译四条原边界约束 $0 < x < 1$ 且 $0 < y < 1$**：
   - 由 $x > 0,\ y > 0$ 得 $u > 0$ 且 $0 < v < 1$；
   - 由 **$x = uv < 1$** 得 $u < \frac{1}{v}$；
   - 由 **$y = u(1 - v) < 1$** 得 $u < \frac{1}{1 - v}$！

   合并得到真实非零支撑域为

   $$
   D_{UV} = \left\{(u, v) \colon 0 < v < 1,\ 0 < u < \min\left(\frac{1}{v},\ \frac{1}{1 - v}\right)\right\}
   $$

   （或者反过来按 $u$ 写：$0 < u \le 1$ 时 $0 < v < 1$；$1 < u < 2$ 时 $1 - \frac{1}{u} < v < \frac{1}{u}$）。
3. **写联合密度并判独立**：

   $$
   f_{U, V}(u, v) = \begin{cases} u, & 0 < v < 1,\ 0 < u < \min\left(\dfrac{1}{v},\ \dfrac{1}{1 - v}\right), \\[10pt] 0, & \text{其他}. \end{cases}
   $$

   由于 $u$ 的上界依赖于 $v$（例如当 $u = 1.8$ 时，$v$ 只能挤在 $(4/9, 5/9)$ 之间，不能靠近 $0$ 或 $1$），**支撑域 $D_{UV}$ 不是矩形，因此 $U$ 与 $V$ 不独立**！

**易错提醒**：这是整门课最经典的“漏看新支撑域边界”试金石！在伽马分布中 $x, y \in (0, +\infty)$ 没有有限上界，所以 $D_{UV} = (0, +\infty) \times (0, 1)$ 是矩形从而独立；一旦原分布换成有界区间 $U(0, 1)$，上界 $x < 1, y < 1$ 立刻把新区域削出了两条双曲线屋顶，破坏了独立性。

</details>

**思考与小练**：（融合 2024 秋期末第三题与 2022 秋补考第四题）（1）设 $X_1, X_2, X_3$ 独立同服从 $U(0, \theta)\ (\theta > 0)$，令 $Y = \min(X_1, X_2, X_3)$，求 $Y$ 的概率密度 $f_Y(y)$、期望 $E(Y)$，并确定常数 $c$ 使得 $E(cY) = \theta$；（2）设 $X_1, X_2$ 独立同分布，密度为 $f(x) = 2x\ (0 < x < 1)$，求极差 $Z = \max(X_1, X_2) - \min(X_1, X_2)$ 的概率密度函数。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第（1）问直接套 $n = 3$ 的最小次序统计量密度公式 $3[1 - F(y)]^2 f(y)$；第（2）问既可以用我们刚推导的 $(X_{(1)}, X_{(2)})$ 联合密度 $2 f(u)f(u+z)$ 一步积分，也可以识别出两个数时 $\max(X_1, X_2) - \min(X_1, X_2) = \lvert X_1 - X_2 \rvert$！

**完整解答**：

1. **$U(0, \theta)$ 最小值的密度与无偏修正**：
   在 $0 < y < \theta$ 内，$F(y) = \frac{y}{\theta},\ f(y) = \frac{1}{\theta}$，故

   $$
   f_Y(y) = \begin{cases} 3\left(1 - \dfrac{y}{\theta}\right)^2 \dfrac{1}{\theta}, & 0 < y < \theta, \\[8pt] 0, & \text{其他}. \end{cases}
   $$

   计算期望（换元 $t = y / \theta$ 凑贝塔核 $B(2, 3) = \frac{1!2!}{4!} = \frac{1}{12}$，或直接展开多项式积分）：

   $$
   E(Y) = \int_{0}^{\theta} y \cdot \frac{3}{\theta}\left(1 - \frac{y}{\theta}\right)^2 \mathrm{d}y = 3\theta \int_{0}^{1} t(1 - t)^2\,\mathrm{d}t = 3\theta \left(\frac{1}{2} - \frac{2}{3} + \frac{1}{4}\right) = \frac{\theta}{4}.
   $$

   要使 $E(cY) = c \cdot \frac{\theta}{4} = \theta$，得 **$c = 4$**。

2. **求两样本极差 $Z = X_{(2)} - X_{(1)}$ 的密度**：
   直接套 $n = 2$ 的极差密度公式：当 $0 < z < 1$ 时，$u = X_{(1)}$ 与 $v = u + z = X_{(2)}$ 都必须在 $(0, 1)$ 内，故 $0 < u < 1 - z$，且 $n(n-1) = 2$，$[F(v) - F(u)]^{2-2} = 1$：

   $$
   f_Z(z) = \int_{0}^{1 - z} 2 f(u) f(u + z)\,\mathrm{d}u = \int_{0}^{1 - z} 2(2u) \cdot 2(u + z)\,\mathrm{d}u = 8 \int_{0}^{1 - z} (u^2 + z u)\,\mathrm{d}u.
   $$

   算出定积分：

   $$
   f_Z(z) = 8 \left[\frac{(1 - z)^3}{3} + \frac{z(1 - z)^2}{2}\right] = \frac{4}{3}(1 - z)^2 \bigl[2(1 - z) + 3z\bigr] = \frac{4}{3}(1 - z)^2(2 + z) = \frac{4}{3} z^3 - 4z + \frac{8}{3},
   $$

   其中 $0 < z < 1$，其余处为 $0$。（与 2022 秋补考官方答案展开式分毫不差，且省去了先求 $U = X_1 - X_2$ 再折叠绝对值的两步绕路！）

**易错提醒**：$n = 2$ 时 $(X_{(1)}, X_{(2)})$ 联合密度就是 $2 f(u)f(v)\ (u < v)$，求极差 $v - u = z$ 只用积一行多项式，考场上极其省时间。

</details>
