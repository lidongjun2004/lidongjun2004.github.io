---
title: "第 8 讲：常系数齐次方程与 Euler 方程"
description: "用微分算子移位公式严格推导常系数重根与复根基本解组，打通特征根反推方程阶数题型，并掌握 Euler 方程的算子化归与幂解。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

上一讲我们看到一般变系数高阶线性方程很难写出初等解；可一旦所有系数都固定为实常数：

$$
L[y] = y^{(n)} + a_1 y^{(n-1)} + \cdots + a_{n-1} y' + a_n y = 0 \quad (a_i \in \mathbb{R})
$$

整道微积分难题竟然在几秒钟内坍缩成了初高中就会做的**代数多项式求根**！为什么常系数就能创造这种奇迹？秘密全在于指数函数 $\mathrm{e}^{\lambda x}$ 是求导算子 $D = \frac{\mathrm{d}}{\mathrm{d}x}$ 的“本征函数”（特征向量）：无论求多少次导，函数形状 $\mathrm{e}^{\lambda x}$ 纹丝不动，每次求导只是多吐出一个常数因子 $\lambda$。

## 特征方程与算子移位公式（重根为什么乘 $x^k$？）

引入求导算子记号 $D = \frac{\mathrm{d}}{\mathrm{d}x},\ D^2 = \frac{\mathrm{d}^2}{\mathrm{d}x^2}, \dots, D^n = \frac{\mathrm{d}^n}{\mathrm{d}x^n}$，并定义**特征多项式**

$$
P(\lambda) = \lambda^n + a_1 \lambda^{n-1} + \cdots + a_{n-1}\lambda + a_n
$$

那么常系数齐次线性方程简写为 $P(D)y = 0$。把试探解 $y = \mathrm{e}^{\lambda x}$ 代进去，因为 $D^k(\mathrm{e}^{\lambda x}) = \lambda^k \mathrm{e}^{\lambda x}$，立刻提出永不为零的公因子 $\mathrm{e}^{\lambda x}$：

$$
P(D)\bigl(\mathrm{e}^{\lambda x}\bigr) = P(\lambda)\mathrm{e}^{\lambda x} = 0 \iff P(\lambda) = 0
$$

代数方程 $P(\lambda) = 0$ 就称为微分方程的**特征方程**，它的 $n$ 个根（按重数计）称为**特征根**。

### 不靠硬背：一行算子移位公式证透 $k$ 重根解

如果 $n$ 个特征根 $\lambda_1, \dots, \lambda_n$ 是互不相同的实数，显然 $\mathrm{e}^{\lambda_1 x}, \dots, \mathrm{e}^{\lambda_n x}$ 给出 $n$ 个解（在 $x = 0$ 处的 Wronski 行列式正是著名的 Vandermonde 行列式 $\prod_{i > j}(\lambda_i - \lambda_j) \ne 0$，必线性无关）。

但如果某个实特征根 $\lambda_0$ 是 **$k$ 重根**（$k \ge 2$），指数函数 $\mathrm{e}^{\lambda_0 x}$ 只有一个，剩下 $k - 1$ 个线性无关解去哪儿找？很多同学只死记结论“乘 $x, x^2, \dots, x^{k-1}$”，却不知道为什么刚好是幂函数乘指数。我们用一条贯穿第 8、9 两讲的黄金公式——**微分算子指数移位公式**直接把它证穿：

对任意光滑函数 $u(x)$，算一次求导 $D(\mathrm{e}^{\lambda x} u) = \lambda \mathrm{e}^{\lambda x} u + \mathrm{e}^{\lambda x} Du = \mathrm{e}^{\lambda x}(D + \lambda)u$。连续迭代 $m$ 次再做线性组合，对**任意常系数多项式 $P(D)$** 都恒成立：

$$
P(D)\bigl(\mathrm{e}^{\lambda x} u(x)\bigr) = \mathrm{e}^{\lambda x} P(D + \lambda)u(x)
$$

看它怎么秒杀 $k$ 重根：既然 $\lambda_0$ 是 $P(\lambda) = 0$ 的 $k$ 重根，多项式必可分解为 $P(\lambda) = Q(\lambda)(\lambda - \lambda_0)^k$，其中 $Q(\lambda_0) \ne 0$。把因子 $(D - \lambda_0)^k$ 作用到 $\mathrm{e}^{\lambda_0 x} u(x)$ 上，套用上面的移位公式（把 $P(D)$ 换成 $(D - \lambda_0)^k$，则 $P(D + \lambda_0) = (D + \lambda_0 - \lambda_0)^k = D^k$！）：

$$
(D - \lambda_0)^k\bigl(\mathrm{e}^{\lambda_0 x} u(x)\bigr) = \mathrm{e}^{\lambda_0 x} D^k u(x) = \mathrm{e}^{\lambda_0 x} u^{(k)}(x)
$$

真相大白！要想让上式等于 $0$，当且仅当 **$u^{(k)}(x) = 0$**——也就是 $u(x)$ 是任意次数不超过 $k - 1$ 的多项式 $c_0 + c_1 x + \cdots + c_{k-1} x^{k-1}$！再在前面作用 $Q(D)$ 依然是 $0$。这就干净利落地产生出 $k$ 个实打实满足方程、且显然线性无关的解：

$$
\mathrm{e}^{\lambda_0 x}, \quad x\mathrm{e}^{\lambda_0 x}, \quad x^2 \mathrm{e}^{\lambda_0 x}, \quad \dots, \quad x^{k-1}\mathrm{e}^{\lambda_0 x}
$$

### 共轭复特征根：Euler 公式取实部与虚部

由于方程系数 $a_1, \dots, a_n$ 全是实数，如果复数 $\lambda = \alpha + \mathrm{i}\beta$（$\beta > 0$）是特征根，它的共轭复数 $\bar{\lambda} = \alpha - \mathrm{i}\beta$ **必定成对也是同重数的特征根**！利用复变 Euler 公式展开复指数解：

$$
\mathrm{e}^{(\alpha + \mathrm{i}\beta)x} = \mathrm{e}^{\alpha x}(\cos\beta x + \mathrm{i}\sin\beta x)
$$

因为算子 $L$ 是实系数线性的，$L[u + \mathrm{i}v] = L[u] + \mathrm{i}L[v] = 0 \iff L[u] = 0$ 且 $L[v] = 0$，所以实部和虚部各自独立都是原方程的实值解！不用带着虚数单位 $\mathrm{i}$ 写复常数，直接用两个实解替代一对共轭复根。

把全部四种特征根情形汇总成一张考场零差错对照表：

| 特征根 $\lambda$ 的类型 | 占用的特征根个数 | 贡献的实基本解组元素 |
| --- | --- | --- |
| 单实根 $\lambda_0$ | $1$ 个 | $\mathrm{e}^{\lambda_0 x}$（特例：$\lambda_0 = 0$ 时就是常数 **$1$**！） |
| $k$ 重实根 $\lambda_0$ | $k$ 个 | $\mathrm{e}^{\lambda_0 x},\ x\mathrm{e}^{\lambda_0 x},\ \dots,\ x^{k-1}\mathrm{e}^{\lambda_0 x}$（$\lambda_0 = 0$ 时为 $1, x, \dots, x^{k-1}$） |
| 单对共轭复根 $\alpha \pm \mathrm{i}\beta\ (\beta > 0)$ | $2$ 个 | $\mathrm{e}^{\alpha x}\cos\beta x,\quad \mathrm{e}^{\alpha x}\sin\beta x$（$\alpha = 0$ 时为 $\cos\beta x, \sin\beta x$） |
| $k$ 重共轭复根 $\alpha \pm \mathrm{i}\beta\ (\beta > 0)$ | $2k$ 个 | $x^j \mathrm{e}^{\alpha x}\cos\beta x,\quad x^j \mathrm{e}^{\alpha x}\sin\beta x \quad (j = 0, 1, \dots, k-1)$ |

所有特征根贡献的解合在一起，总数恰好等于代数基本定理保证的根数 $n$，构成全局线性无关的基本解组！

## 北航高频反问题：由部分根或特解反推阶数与通解

北航几乎每年填空题都会考一道“特征根拼图推理题”，吃透下面三条规则就能秒拿满分：

1. **虚根必成双**：实系数常系数齐次方程只要给出一个虚特征根 $\alpha + \mathrm{i}\beta$（$\beta \ne 0$），题目没写出来的 $\alpha - \mathrm{i}\beta$ **自动在场**！
   - 例（2025 春小测 1 第 2 题）：设 $1,\ \mathrm{i},\ 2 - \mathrm{i}$ 是某实系数常系数线性齐次方程的特征根，则方程阶数至少为多少？自动补齐共轭根 $-\mathrm{i}$ 和 $2 + \mathrm{i}$，根集合至少有 $\{1,\ \mathrm{i},\ -\mathrm{i},\ 2 - \mathrm{i},\ 2 + \mathrm{i}\}$ 共 **$5$** 个根，故阶数至少为 **$5$**！
2. **数人头抓隐含重根**：如果题目已经明确限定了阶数（比如“某 **6 阶**实系数常系数齐次方程有特征根 $\mathrm{i},\ 2 - 3\mathrm{i},\ 3,\ 1$”，2022 春期末填空第 3 题），先补共轭根 $-\mathrm{i},\ 2 + 3\mathrm{i}$，数一数：$\{\pm \mathrm{i},\ 2 \pm 3\mathrm{i},\ 3,\ 1\}$ 刚好凑满 $6$ 个单根！立刻默写通解：

   $$
   y = C_1 \mathrm{e}^x + C_2 \mathrm{e}^{3x} + \mathrm{e}^{2x}(C_3 \cos 3x + C_4 \sin 3x) + C_5 \cos x + C_6 \sin x
   $$

   （要是题目说 **7 阶**方程只有这几个不同根且未提其他根，就得看清哪个是重根；若题目给的是解 $x^4 \mathrm{e}^x$，说明 $\lambda = 1$ 的重数至少为 $4 + 1 = 5$，因此低次项 $\mathrm{e}^x, x\mathrm{e}^x, x^2\mathrm{e}^x, x^3\mathrm{e}^x$ **全部自动也是该方程的解**！）
3. **高次特征方程因式分解技巧**：解三阶、四阶方程时，先试常数项 $a_n$ 的正负整数约数 $\pm 1, \pm 2, \pm 3, \dots$ 做有理根试根，再用多项式综合除法或分组提公因式（如 2025 春期末 $\lambda^3 - 2\lambda^2 - \lambda + 2 = \lambda^2(\lambda - 2) - (\lambda - 2) = (\lambda - 2)(\lambda - 1)(\lambda + 1) = 0$）。

**思考与小练 1**：（李翠萍课件习题课例题 & 2015 秋期末同类题）求解四阶常系数初值问题：

$$
y^{(4)} + 2y'' + y = 0, \qquad y(0) = 1,\ y'(0) = -2,\ y''(0) = 3,\ y^{(3)}(0) = 0
$$

（提示：特征方程 $(\lambda^2 + 1)^2 = 0$ 给出二重共轭纯虚根 $\pm \mathrm{i}$，写出含 $4$ 个常数的通解后逐阶求导代 $x = 0$。）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：认准二重复根 $\lambda = \pm \mathrm{i}$（$\alpha = 0, \beta = 1, k = 2$），通解含 $\cos x, \sin x, x\cos x, x\sin x$ 四项，利用 $x = 0$ 时 $\sin 0 = 0$ 可以极快逐个解出常数。

**完整解答**：

1. **求特征根与通解**：特征方程为 $\lambda^4 + 2\lambda^2 + 1 = (\lambda^2 + 1)^2 = 0$，得二重共轭复根 $\lambda = \pm \mathrm{i}$。故通解为

   $$
   y(x) = (C_1 + C_2 x)\cos x + (C_3 + C_4 x)\sin x
   $$

2. **计算前三阶导数在 $x = 0$ 处的值**：逐阶求导（不必把所有项乱拆，保持乘积结构代 $0$ 最稳）：

   $$
   \begin{aligned}
   y'(x) &= (C_2 + C_3 + C_4 x)\cos x + (-C_1 - C_2 x + C_4)\sin x \\
   y''(x) &= (-C_1 + 2C_4 - C_2 x)\cos x + (-2C_2 - C_3 - C_4 x)\sin x \\
   y^{(3)}(x) &= (-3C_2 - C_3 - C_4 x)\cos x + (C_1 - 3C_4 + C_2 x)\sin x
   \end{aligned}
   $$

3. **代入 $x = 0$ 的四个初值**：因为 $\cos 0 = 1,\ \sin 0 = 0$，后半截正弦项在 $x = 0$ 全灭，瞬间变成口算方程组：
   - $y(0) = C_1 = 1$；
   - $y'(0) = C_2 + C_3 = -2$；
   - $y''(0) = -C_1 + 2C_4 = 3 \implies -1 + 2C_4 = 3 \implies C_4 = 2$；
   - $y^{(3)}(0) = -3C_2 - C_3 = 0 \implies C_3 = -3C_2$，代回第二式 $C_2 - 3C_2 = -2 \implies C_2 = 1,\ C_3 = -3$。

   代回通解，所求特解为

   $$
   y(x) = (1 + x)\cos x + (-3 + 2x)\sin x
   $$

**易错提醒**：合并同类项写 $(C_1 + C_2 x)\cos x + (C_3 + C_4 x)\sin x$ 再求导，比分开求四项导数省一半草稿纸，而且代 $x = 0$ 时只需读 $\cos x$ 前面的常数项，几乎不可能算错！

</details>

## Euler（欧拉）方程：幂系数与对数坐标还原

在变系数高阶线性方程里，有一类大名鼎鼎的特例可以**精确化为常系数方程**，而且北航期末大题几乎隔年必考一次——这就是 **Euler（欧拉）方程**（或称等维线性方程）：

$$
x^n y^{(n)} + a_1 x^{n-1} y^{(n-1)} + \cdots + a_{n-1} x y' + a_n y = f(x) \quad (x \ne 0)
$$

看它的结构特征：**每一项里自变量 $x$ 的幂次恰好等于该项导数的阶数**（即 $x^k$ 严格配 $y^{(k)}$，少配或错配一个幂次都不是 Euler 方程！且 $x = 0$ 是首项系数为零的奇点，只能在 $(0, +\infty)$ 或 $(-\infty, 0)$ 上分别求解）。

为什么“$x^k$ 配 $y^{(k)}$”这么特殊？因为每次对幂函数 $x^r$ 求导会使指数降 $1$，再乘上 $x$ 刚好把指数补回 $x^r$！我们有两种完全等价的实战破局法：

### 路线一：对数换元 $\lvert x\rvert = \mathrm{e}^t$（化归常系数方程，通吃齐次与非齐次！）

当 $x > 0$ 时令 $x = \mathrm{e}^t$（即 $t = \ln x$；当 $x < 0$ 时令 $x = -\mathrm{e}^t$，即 $t = \ln(-x)$，合并写为 $t = \ln\lvert x\rvert$），记新微分算子 $\vartheta = \frac{\mathrm{d}}{\mathrm{d}t}$。由链式法则 $\frac{\mathrm{d}y}{\mathrm{d}x} = \frac{\mathrm{d}y}{\mathrm{d}t}\frac{\mathrm{d}t}{\mathrm{d}x} = \frac{1}{x}\frac{\mathrm{d}y}{\mathrm{d}t}$，两边乘 $x$ 得：

$$
x\frac{\mathrm{d}y}{\mathrm{d}x} = \frac{\mathrm{d}y}{\mathrm{d}t} = \vartheta y
$$

那二阶、三阶呢？千万别以为 $x^2 y''$ 等于 $\vartheta^2 y$！我们对 $x y' = \vartheta y$ 两边再作用一次 $x\frac{\mathrm{d}}{\mathrm{d}x} = \vartheta$：左端按乘积求导是 $x(y' + x y'') = x y' + x^2 y''$，右端是 $\vartheta^2 y$，移项立得

$$
x^2 \frac{\mathrm{d}^2 y}{\mathrm{d}x^2} = \vartheta^2 y - \vartheta y = \vartheta(\vartheta - 1)y
$$

用数学归纳法对任意正整数 $m$ 一步到底（不论 $x > 0$ 还是 $x < 0$ 公式完全相同！）：

$$
x^m \frac{\mathrm{d}^m y}{\mathrm{d}x^m} = \vartheta(\vartheta - 1)(\vartheta - 2)\cdots(\vartheta - m + 1)y
$$

考场上最常用前三个：

- $x y' = \vartheta y = \frac{\mathrm{d}y}{\mathrm{d}t}$；
- $x^2 y'' = \vartheta(\vartheta - 1)y = \frac{\mathrm{d}^2 y}{\mathrm{d}t^2} - \frac{\mathrm{d}y}{\mathrm{d}t}$；
- $x^3 y^{(3)} = \vartheta(\vartheta - 1)(\vartheta - 2)y = \frac{\mathrm{d}^3 y}{\mathrm{d}t^3} - 3\frac{\mathrm{d}^2 y}{\mathrm{d}t^2} + 2\frac{\mathrm{d}y}{\mathrm{d}t}$。

把它们代进原 Euler 方程，所有变系数 $x^m$ 瞬间蒸发，变成关于 $y(t)$ 的**常系数线性微分方程**！连右端的非齐次项 $f(x)$ 也顺手变成 $f(\pm \mathrm{e}^t)$，用下一讲的常系数待定系数法一并解完，最后把全部 $t$ 换回 $\ln\lvert x\rvert$、$\mathrm{e}^{rt}$ 换回 $\lvert x\rvert^r$ 即可！

### 路线二：幂函数试探 $y = \lvert x\rvert^r$（求齐次解最快）

如果只求齐次 Euler 方程的通解，连换元 $t$ 都省了：直接试探 $y = x^r$（$x > 0$），代入得**指标方程（Euler 特征方程）**：

$$
r(r - 1)\cdots(r - n + 1) + a_1 r(r - 1)\cdots(r - n + 2) + \cdots + a_{n-1} r + a_n = 0
$$

把之前常系数通解表里的 $t$ 换成 $\ln\lvert x\rvert$、$\mathrm{e}^{r t}$ 换成 $\lvert x\rvert^r$，直接读出齐次基本解组：

- **单实根 $r_0$**：$x^{r_0}$（整数次幂直接写 $x^{r_0}$ 即可，非整数幂写 $\lvert x\rvert^{r_0}$）；
- **$k$ 重实根 $r_0$**：$\lvert x\rvert^{r_0},\ \lvert x\rvert^{r_0}\ln\lvert x\rvert,\ \dots,\ \lvert x\rvert^{r_0}(\ln\lvert x\rvert)^{k-1}$；
- **单对共轭复根 $\alpha \pm \mathrm{i}\beta$**：$\lvert x\rvert^\alpha \cos(\beta\ln\lvert x\rvert),\ \lvert x\rvert^\alpha \sin(\beta\ln\lvert x\rvert)$。

看一道三阶齐次 Euler 快例：$x^3 y^{(3)} + 3x^2 y'' + x y' = 0$（$x > 0$）。代入 $y = x^r$ 列指标方程：

$$
r(r - 1)(r - 2) + 3r(r - 1) + r = r\bigl[(r - 1)(r - 2 + 3) + 1\bigr] = r\bigl[(r - 1)(r + 1) + 1\bigr] = r^3 = 0
$$

三重实根 $r_1 = r_2 = r_3 = 0$！通解一秒钟写出：$y = C_1 + C_2 \ln x + C_3 (\ln x)^2$。

**思考与小练 2**：求四阶 Euler 方程（北航教材勘误表重点习题 §2.2 题 3(3)）

$$
x^4 y^{(4)} + 6x^3 y^{(3)} + 9x^2 y'' + 3x y' + y = 0 \quad (x > 0)
$$

的通解。（提示：令 $x = \mathrm{e}^t$ 或试探 $y = x^r$，仔细展开四阶下降阶乘 $r(r-1)(r-2)(r-3)$ 合并同类项，你会惊喜地发现一个完全平方式！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：试探 $y = x^r$，把下降阶乘按 $r(r-1)$ 提取公因式展开，比盲目硬乘快得多且不易算错系数。

**完整解答**：

1. **列指标方程并合并化简**：在 $x > 0$ 上令 $y = x^r$，代入方程得指标方程：

   $$
   r(r - 1)(r - 2)(r - 3) + 6r(r - 1)(r - 2) + 9r(r - 1) + 3r + 1 = 0
   $$

   观察前三项含有公因式 $r(r - 1)$，先提出来化简括号内部：

   $$
   r(r - 1)\bigl[(r^2 - 5r + 6) + 6(r - 2) + 9\bigr] + 3r + 1 = r(r - 1)(r^2 + r + 3) + 3r + 1
   $$

   再展开：

   $$
   (r^2 - r)(r^2 + r + 3) + 3r + 1 = r^4 + 2r^2 - 3r + 3r + 1 = r^4 + 2r^2 + 1 = (r^2 + 1)^2 = 0
   $$

2. **由二重共轭复根写通解**：解得二重共轭纯虚根 $r = \pm \mathrm{i}$（即 $\alpha = 0,\ \beta = 1,\ k = 2$）。对照 Euler 复重根规则（把常系数的 $t$ 换为 $\ln x$），得到四个线性无关实解 $\cos(\ln x),\ \sin(\ln x),\ \ln x\cos(\ln x),\ \ln x\sin(\ln x)$，故原方程通解为

   $$
   y(x) = (C_1 + C_2 \ln x)\cos(\ln x) + (C_3 + C_4 \ln x)\sin(\ln x) \quad (x > 0)
   $$

**易错提醒**：展开 $r(r-1)(r-2)$ 和 $r(r-1)(r-2)(r-3)$ 是考场上最容易算错加减号的地方！记住固定展开式：$r(r-1) = r^2 - r$，$r(r-1)(r-2) = r^3 - 3r^2 + 2r$，下笔前多核对一遍一次项系数。

</details>

**思考与小练 3**：设某实系数常系数齐次线性微分方程存在一个特解为

$$
y^*(x) = x^2 \mathrm{e}^{-x}\sin 2x + 3x^3 - 5
$$

请问：该齐次线性微分方程的**阶数至少是多少**？并写出达到最小阶数时该方程的特征多项式因式分解形式。（提示：分别看 $x^2 \mathrm{e}^{-x}\sin 2x$ 和多项式 $3x^3 - 5$ 各自逼迫哪些特征根至少具有几重根！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：利用叠加原理与解空间分块独立性：不同特征根对应的广义特征子空间直和无关，因此特解中每一类不同指数/频率项必须各自满足方程！

**完整解答**：

1. **分析振荡衰减项 $x^2 \mathrm{e}^{-x}\sin 2x$**：要使常系数实系数齐次方程拥有含因子 $x^2 \mathrm{e}^{-x}\sin 2x$ 的解，复特征根 $\lambda_{1,2} = -1 \pm 2\mathrm{i}$ 的重数至少为 $k_1 = 2 + 1 = 3$！由于虚根共轭成对同重数，$-1 + 2\mathrm{i}$ 和 $-1 - 2\mathrm{i}$ 各自都至少是 $3$ 重根，合计占用 $2 \times 3 = 6$ 个特征根，对应特征因式 $\bigl[(\lambda + 1)^2 + 4\bigr]^3 = (\lambda^2 + 2\lambda + 5)^3$。
2. **分析纯多项式项 $3x^3 - 5$**：纯多项式其实是 $\mathrm{e}^{0\cdot x}$ 乘三次多项式！要使三次多项式成为齐次方程的解（满足 $D^4(3x^3 - 5) = 0$ 而 $D^3(3x^3 - 5) = 18 \ne 0$），特征根 $\lambda_3 = 0$ 的重数至少为 $k_2 = 3 + 1 = 4$！占用 $4$ 个特征根，对应特征因式 $\lambda^4$。
3. **汇总最小阶数与特征多项式**：两块互不重叠，最小阶数为

   $$
   n_{\min} = 6 + 4 = 10
   $$

   达到最小阶数 $10$ 阶时，首一特征多项式为

   $$
   P(\lambda) = \lambda^4(\lambda^2 + 2\lambda + 5)^3
   $$

**易错提醒**：最容易栽跟头的就是常数和多项式项！很多同学看到 $-5$ 以为不用占特征根，或者看到 $x^3$ 以为 $\lambda = 0$ 是 $3$ 重根——记住 **$x^m \mathrm{e}^{0x}$ 对应 $\lambda = 0$ 的重数至少是 $m + 1$**（常数 $1 = x^0$ 对应单根 $\lambda = 0$，$x^3$ 对应 $4$ 重根 $\lambda = 0$）！

</details>
