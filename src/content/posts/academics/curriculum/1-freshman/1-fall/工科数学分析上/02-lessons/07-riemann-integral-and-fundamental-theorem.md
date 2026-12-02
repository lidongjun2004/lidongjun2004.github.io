---
title: "第 7 讲：定积分与微积分基本定理"
description: "从 Riemann 和与 Darboux 上下和讲透可积充要条件与四类可积函数，掌握定积分定义求数列极限、积分中值定理、含参变限积分求导剥离法与对称区间再现技巧。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

第 6 讲的不定积分是纯粹的“求导逆运算”，而定积分最初要解决的是一个看似跟导数毫无关系的几何难题：怎么精确算出由弯曲曲线 $y = f(x) \ge 0$、直线 $x = a, x = b$ 和 $x$ 轴围成的曲边梯形面积？

古希腊阿基米德到黎曼（Riemann）给出的办法非常朴素：**分割、近似、求和、取极限**——把底边 $[a, b]$ 剁成很多小窄条，每条当成平顶矩形算面积再加起来；只要切得无穷细时矩形总面积收敛到一个不挑切法、不挑高度取样点的唯一常数，这个极限就是定积分。真正惊天动地的转折发生在 Newton-Leibniz 公式登场那一刻：变上限积分求导把“无穷累加的极限”和“找原函数”焊成了同一件事。

## Riemann 积分定义与数列和式极限秒杀法

设函数 $f(x)$ 在有限闭区间 $[a, b]$ 上有定义。任取一个分割 $\pi: a = x_0 < x_1 < x_2 < \cdots < x_n = b$，记第 $i$ 个小区间长度为 $\Delta x_i = x_i - x_{i-1}$，并把所有小区间里**最宽的那一段长度**记作分割细度 $\|\pi\| = \max_{1 \le i \le n} \Delta x_i$。在每个小区间 $[x_{i-1}, x_i]$ 上**任取**一点 $\xi_i$，作黎曼和 $\sum_{i=1}^n f(\xi_i)\Delta x_i$。

如果存在常数 $I$，使得对任意 $\varepsilon > 0$，总存在 $\delta > 0$，只要分割细度 $\|\pi\| < \delta$，**不论分割 $\pi$ 怎么切、也不论各小区间内的样点 $\xi_i$ 怎么挑**，恒有

$$
\left|\sum_{i=1}^n f(\xi_i)\Delta x_i - I\right| < \varepsilon,
$$

就称 $f(x)$ 在 $[a, b]$ 上 **Riemann 可积**，记作 $I = \int_a^b f(x)\,\mathrm{d}x$。

注意定义里的两个苛刻前提：一是只要求 $\|\pi\| \to 0$（注意仅仅把份数 $n \to \infty$ 还不够，万一左半边切了一亿刀、右半边留了一大块没切，$\|\pi\|$ 就不趋于 $0$！）；二是必须对**一切取样方式**都收敛到同一个值。

### 反向用定义：把 $n$ 项累加/连乘极限认回定积分

一旦确认函数 $f(x)$ 在 $[0, 1]$ 上连续（从而必可积！），我们就可以名正言顺地挑选最省事的**$n$ 等分分割**（$\Delta x_k = \frac{1}{n}$）和**右端点取样**（$\xi_k = \frac{k}{n}$），得到期末年年必考的**定积分定义求极限公式**：

$$
\lim_{n \to \infty} \frac{1}{n} \sum_{k=1}^n f\!\left(\frac{k}{n}\right) = \int_0^1 f(x)\,\mathrm{d}x.
$$

（若把求和改成左端点 $\sum_{k=0}^{n-1} f(\frac{k}{n})$，或者在 $n$ 等分 $[0, a]$ 时提 $\frac{a}{n}$ 凑 $f(\frac{ka}{n})$，极限则对应 $\int_0^a f(x)\,\mathrm{d}x$。）

考场上遇到和式或连乘极限，按这三步对号入座：

- **第一步（提步长 $\frac{1}{n}$）**：观察通项分母次数，强行往求和号外提出一个 $\frac{1}{n}$，把内部所有的 $k$ 都配成比值 **$\frac{k}{n}$**；
- **第二步（修齐微小扰动）**：如果外层给的是 $\frac{1}{\sqrt{n} + 1}$ 而不是整整齐齐的 $\frac{1}{\sqrt{n}}$，先提取趋于 $1$ 的比例因子 $\frac{\sqrt{n}}{\sqrt{n} + 1} \to 1$（或用夹逼定理把尾差抹平）再凑标准黎曼和！
- **第三步（连乘开 $n$ 次方先取对数）**：遇到 $\lim_{n\to\infty} \sqrt[n]{\prod_{k=1}^n g\!\left(\frac{k}{n}\right)}$（2023 秋 & 2024 秋期末连考两年选择题！），先令 $I$ 为原极限，取自然对数得 $\ln I = \lim_{n\to\infty} \frac{1}{n}\sum_{k=1}^n \ln g\!\left(\frac{k}{n}\right) = \int_0^1 \ln g(x)\,\mathrm{d}x$，**最后千万别忘了取指数还原 $I = \exp\left(\int_0^1 \ln g(x)\,\mathrm{d}x\right)$**！

**思考与小练 1**（2022 秋期末真题三(2)）：利用定积分的定义求极限

$$
\lim_{n \to +\infty} \frac{1}{\sqrt{n} + 1} \sum_{k=1}^n \frac{1}{\sqrt{n} + \sqrt{k}}.
$$

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：如果外层是 $\frac{1}{\sqrt{n}}$，乘进分母 $\sqrt{n} + \sqrt{k}$ 刚好变成 $n\left(1 + \sqrt{\frac{k}{n}}\right)$，完美跳出 $\frac{1}{n}\sum_{k=1}^n \frac{1}{1 + \sqrt{k/n}}$！现在外层是 $\frac{1}{\sqrt{n} + 1}$，只需拆出乘积因子 $\frac{\sqrt{n}}{\sqrt{n} + 1} \cdot \frac{1}{\sqrt{n}}$，前半截极限是 $1$，后半截正是 $[0, 1]$ 上的标准黎曼和！

**完整解答**：将原式恒等变形，配出步长 $\frac{1}{n}$ 与比值 $\frac{k}{n}$：

$$
\frac{1}{\sqrt{n} + 1} \sum_{k=1}^n \frac{1}{\sqrt{n} + \sqrt{k}} = \frac{\sqrt{n}}{\sqrt{n} + 1} \cdot \frac{1}{n} \sum_{k=1}^n \frac{1}{1 + \sqrt{\dfrac{k}{n}}}.
$$

因为函数 $f(x) = \frac{1}{1 + \sqrt{x}}$ 在闭区间 $[0, 1]$ 上连续（故可积），由定积分定义知

$$
\lim_{n \to +\infty} \frac{1}{n} \sum_{k=1}^n \frac{1}{1 + \sqrt{\dfrac{k}{n}}} = \int_0^1 \frac{1}{1 + \sqrt{x}}\,\mathrm{d}x.
$$

令 $t = \sqrt{x}\ (x \in [0, 1] \implies t \in [0, 1],\ \mathrm{d}x = 2t\,\mathrm{d}t)$ 计算该定积分：

$$
\int_0^1 \frac{1}{1 + \sqrt{x}}\,\mathrm{d}x = \int_0^1 \frac{2t}{1 + t}\,\mathrm{d}t = 2\int_0^1 \left(1 - \frac{1}{1 + t}\right)\mathrm{d}t = 2\bigl[t - \ln(1 + t)\bigr]_0^1 = 2(1 - \ln 2).
$$

又 $\lim_{n \to +\infty} \frac{\sqrt{n}}{\sqrt{n} + 1} = 1$，由极限乘法法则得原极限等于 $2 - 2\ln 2$。

**易错提醒**：定积分换元 $t = \sqrt{x}$ 时上下限同步从 $[0, 1]$ 变为 $[0, 1]$（这道题刚好端点不变，如果原积分是 $\int_0^4$，新上限必须立刻改成 $2$！）。

</details>

## Darboux 上下和、可积充要条件与可积函数家族

怎么不靠猜极限值 $I$ 就判断一个函数在 $[a, b]$ 上到底可不可积？

首先有一道一票否决的门槛（**可积必要条件**）：**若 $f(x)$ 在 $[a, b]$ 上可积，则 $f(x)$ 在 $[a, b]$ 上必有界**！为什么？假设 $f$ 在某个小区间 $[x_{i-1}, x_i]$ 上无界，我固定其余小区间的样点不动，单单在这一个小区间里把 $|f(\xi_i)|$ 挑得任意大，黎曼和就会冲向无穷，根本不可能停在有限常数 $I$ 附近。

在**有界**的前提下，第 $i$ 个小区间 $[x_{i-1}, x_i]$ 必有上确界 $M_i = \sup_{[x_{i-1}, x_i]} f$ 与下确界 $m_i = \inf_{[x_{i-1}, x_i]} f$，差值 $\omega_i = M_i - m_i \ge 0$ 称为函数在该小区间上的**振幅**。把天花板矩形和地板矩形分别加起来，就是 **Darboux（达布）上和与下和**：

$$
S(f, \pi) = \sum_{i=1}^n M_i \Delta x_i, \qquad s(f, \pi) = \sum_{i=1}^n m_i \Delta x_i.
$$

任何黎曼和都被死死夹在 $s(f, \pi) \le \sum f(\xi_i)\Delta x_i \le S(f, \pi)$ 之间；而且往分割里多切几刀（加密分割），天花板只会往下降、地板只会往上升。由此导出**可积的充要判据（Darboux 准则）**：

$$
f \text{ 在 } [a, b] \text{ 上可积} \iff \forall \varepsilon > 0,\ \exists \text{ 分割 } \pi,\ \text{使得 } S(f, \pi) - s(f, \pi) = \sum_{i=1}^n \omega_i \Delta x_i < \varepsilon.
$$

几何图像一目了然：$\omega_i \Delta x_i$ 就是第 $i$ 块小区间上包住曲线波动的“误差小方格面积”。可积，就是**能用一组分割把所有误差小方格的总面积压到任意小**！

- 为什么 **Dirichlet 函数** $D(x) = \begin{cases} 1, & x \in \mathbb{Q}, \\ 0, & x \notin \mathbb{Q} \end{cases}$ 有界却**不可积**？因为在实数轴上无论切得多细，每个小区间里都既有有理数又有无理数，永远是 $M_i = 1,\ m_i = 0,\ \omega_i = 1$，误差总面积恒为 $\sum 1 \cdot \Delta x_i = b - a > 0$，一步也压不下去！
- 反过来，哪些函数天生可积？记住冯伟老师课件总结的**四类必可积函数**：
  1. 闭区间 $[a, b]$ 上的**连续函数**（由 Cantor 一致连续，切细后每段 $\omega_i < \frac{\varepsilon}{b - a}$，总误差 $< \varepsilon$）；
  2. 闭区间 $[a, b]$ 上的**单调函数**（总误差 $\sum (f(x_i) - f(x_{i-1}))\Delta x_i \le \|\pi\| \cdot |f(b) - f(a)| \to 0$，哪怕它有无穷多个跳跃间断点也照样可积！）；
  3. $[a, b]$ 上**有界且只有有限个间断点**的函数（用极窄的小区间把这几个坏点单独包起来隔离，其余闭子区间连续！）；
  4. $[a, b]$ 上**有界，间断点虽有无穷多个但只有有限个聚点**的函数（例如 $f(x) = \sin\frac{1}{x}$ 及其在 $\frac{1}{n}$ 处修改值的变体：先拿一个小邻域包住唯一聚点 $0$，邻域外只剩有限个间断点！甚至著名的黎曼函数 $R(\frac{p}{q}) = \frac{1}{q}$ 在 $[0, 1]$ 上处处不连续于有理点，但振幅大于 $\varepsilon$ 的坏点只有有限个，也在 $[0, 1]$ 上可积且积分为 $0$！）。

### 选择题必考：可积运算的单向性防坑表（2024 秋期末选 5）

设 $f, g$ 定义在 $[a, b]$ 上，下面哪几个箭头能倒过来？一个都不能倒！

- **$f$ 可积 $\implies |f|$ 可积**（因为 $\bigl||f(x')| - |f(x'')|\bigr| \le |f(x') - f(x'')|$，取绝对值后小区间振幅只会缩小不会放大！进而推出绝对值不等式 $\left|\int_a^b f(x)\,\mathrm{d}x\right| \le \int_a^b |f(x)|\,\mathrm{d}x$）。**但 $|f|$ 可积推不出 $f$ 可积**！反例：令 $f(x) = 2D(x) - 1 = \begin{cases} 1, & x \in \mathbb{Q}, \\ -1, & x \notin \mathbb{Q}, \end{cases}$ 则 $|f(x)| \equiv 1$ 显然可积，而 $f(x)$ 不可积！
- **$f$ 可积 $\implies f^2$ 可积**（进而由 $fg = \frac{1}{4}[(f+g)^2 - (f-g)^2]$ 知**两个可积函数的乘积 $f \cdot g$ 必可积**）。**但 $f^2$ 可积同样推不出 $f$ 可积**！上面同一个 $\pm 1$ 摆动反例满足 $f^2(x) \equiv 1$ 可积，原函数却不可积！

## 定积分核心不等式与积分中值定理

除了线性性、区间可加性 $\int_a^b = \int_a^c + \int_c^b$（无论 $a, b, c$ 大小顺序如何均成立，规定 $\int_b^a f = -\int_a^b f$，$\int_a^a f = 0$）和普通保序性外，证明题里最锋利的三件武器是：

- **连续非负函数的严格保正性（反证零点神器！）**：若 $f \in C[a, b]$（$a < b$），$f(x) \ge 0$ 且 **$f(x) \not\equiv 0$**（即至少有一点 $x_0$ 使 $f(x_0) > 0$），则必有**严格大于号** $\int_a^b f(x)\,\mathrm{d}x > 0$！（因为局部保号性在 $x_0$ 周围撑起一个小正矩形面积。由此立得：若 $f \in C[a, b]$ 满足 $\int_a^b f(x)\,\mathrm{d}x = 0$，则要么 $f \equiv 0$，要么 $f$ 在 $(a, b)$ 内必有正有负从而至少变号穿过一次零点！）
- **定积分 Cauchy-Schwarz 不等式**：若 $f, g$ 在 $[a, b]$ 上可积，则

$$
\left(\int_a^b f(x)g(x)\,\mathrm{d}x\right)^2 \le \left(\int_a^b f^2(x)\,\mathrm{d}x\right)\left(\int_a^b g^2(x)\,\mathrm{d}x\right).
$$

（证明与第 1 讲有限和一模一样：对任意实参数 $t \in \mathbb{R}$，非负积分 $\int_a^b [t f(x) + g(x)]^2\,\mathrm{d}x = t^2\int f^2 + 2t\int fg + \int g^2 \ge 0$ 恒成立，令二次三项式判别式 $\Delta \le 0$ 三行得证！）

- **积分第一中值定理（带权版与开区间强化版）**：若 $f(x) \in C[a, b]$，而权函数 $g(x)$ 在 $[a, b]$ 上可积且**不变号**（全 $\ge 0$ 或全 $\le 0$），则至少存在一点 **$\xi \in [a, b]$（事实上可强化到开区间 $\xi \in (a, b)$！）**，使得

$$
\int_a^b f(x)g(x)\,\mathrm{d}x = f(\xi)\int_a^b g(x)\,\mathrm{d}x.
$$

特别取 $g(x) \equiv 1$，就得到平均值公式 $\int_a^b f(x)\,\mathrm{d}x = f(\xi)(b - a)\ (\xi \in (a, b))$。

**两个极易踩坑的前提**：

1. **权函数 $g(x)$ 必须不变号才能把 $f(\xi)$ 提出来**！例如 $\int_0^{2\pi} x\sin x\,\mathrm{d}x = -2\pi$，若不管 $\sin x$ 变号乱套公式写成 $\xi \int_0^{2\pi}\sin x\,\mathrm{d}x = 0$，立刻导出 $-2\pi = 0$ 的荒谬矛盾！
2. **$\xi$ 依赖参数 $n$ 时绝不能当成固定常数求极限**！（2021 秋期末选 3C 真题陷阱：证 $\lim_{n\to\infty}\int_0^1 x^n(1+x)\,\mathrm{d}x = 0$ 时，若把 $x^n$ 提出来写成 $\xi_n^n \int_0^1 (1+x)\,\mathrm{d}x = \frac{3}{2}\xi_n^n$，虽然对每个 $n$ 都有 $0 < \xi_n < 1$，但随着 $n \to \infty$ 中值点 $\xi_n$ 完全可能往右贴近 $1$（比如 $1 - \frac{1}{n}$ 的 $n$ 次方趋于 $e^{-1} \neq 0$！），所以不能直接断定 $\xi_n^n \to 0$；正确做法是反过来提与 $n$ 无关的 $(1+\xi_n) \in (1, 2)$，剩 $\frac{1+\xi_n}{n+1} \to 0$！）

（补充课件中的**积分第二中值定理**：若 $f$ 在 $[a, b]$ 可积，当 $g$ 非负递减时 $\exists \xi \in [a, b]$ 使 $\int_a^b fg = g(a)\int_a^\xi f$；当 $g$ 非负递增时 $\int_a^b fg = g(b)\int_\xi^b f$——第 9 章证明 Dirichlet 判别法全靠它控制振荡积分有界。）

## 变上限积分求导与微积分基本定理

![变上限积分把从 a 到 x0 的曲线下面积累积成函数](/images/academics/freshman-math-analysis-1/lessons/variable-upper-limit-area.png)

固定下限 $a$，把上限放活成自变量 $x \in [a, b]$，就得到**积分上限函数** $\Phi(x) = \int_a^x f(t)\,\mathrm{d}t$（内部积分变量必须换成哑变量 $t$，绝不能跟外面的上限 $x$ 重名！）。它的光滑度比原函数整整升了一级：

1. **只要 $f(t)$ 在 $[a, b]$ 上可积（哪怕有跳跃间断点！），$\Phi(x)$ 在 $[a, b]$ 上就一定连续**！（因为 $|\Phi(x + \Delta x) - \Phi(x)| = \left|\int_x^{x+\Delta x} f(t)\,\mathrm{d}t\right| \le M|\Delta x| \to 0$。）
2. **微积分基本定理（原函数存在定理）**：若 $f(t)$ 在点 $x \in [a, b]$ 处**连续**，则 $\Phi(x)$ 在该点**可导**，且 **$\Phi'(x) = f(x)$**！
   在此基础上，若 $F(x)$ 是连续函数 $f(x)$ 在 $[a, b]$ 上的任意一个原函数，因 $F(x)$ 与 $\Phi(x)$ 导数相同，故 $\Phi(x) = F(x) + C$；代入 $x = a$ 得 $0 = F(a) + C \implies C = -F(a)$，再代 $x = b$ 立得 **Newton-Leibniz（牛顿-莱布尼茨）公式**：

$$
\int_a^b f(x)\,\mathrm{d}x = F(b) - F(a) = \bigl[F(x)\bigr]_a^b.
$$

结合复合函数链式法则与 $\int_{u(x)}^{v(x)} = \int_a^{v(x)} - \int_a^{u(x)}$，得到考场上天天调用的**一般变限积分求导公式**：当 $f$ 连续且 $u(x), v(x)$ 可导时，

$$
\frac{\mathrm{d}}{\mathrm{d}x} \int_{u(x)}^{v(x)} f(t)\,\mathrm{d}t = f\bigl(v(x)\bigr)v'(x) - f\bigl(u(x)\bigr)u'(x).
$$

### 期末必考高危题型：被积函数肚子里混进了外层变量 $x$

看清上面的标准公式：被积函数 $f(t)$ 里**只允许含哑变量 $t$，绝不允许含有外面的求导变量 $x$**！如果题目故意给你挖坑写成了 $\int_0^x g(x, t)\,\mathrm{d}t$，**严禁直接把上限 $x$ 往里一代就完事**！必须先用下面两招把 $x$ 从被积函数里彻底剥离出去，再动笔求导：

- **第一招（乘积提外法）**：例如求 $\frac{\mathrm{d}}{\mathrm{d}x}\int_0^x (x - t)f(t)\,\mathrm{d}t$。对于哑变量 $t$ 的积分而言，$x$ 是常数！直接拆开括号把 $x$ 提到积分号外面：

$$
\int_0^x (x - t)f(t)\,\mathrm{d}t = x\int_0^x f(t)\,\mathrm{d}t - \int_0^x t f(t)\,\mathrm{d}t.
$$

现在对 $x$ 求导（第一项必须用**乘积求导法则**！）：

$$
\left(x\int_0^x f(t)\,\mathrm{d}t - \int_0^x t f(t)\,\mathrm{d}t\right)' = 1 \cdot \int_0^x f(t)\,\mathrm{d}t + x f(x) - x f(x) = \int_0^x f(t)\,\mathrm{d}t!
$$

- **第二招（换元剥离法）**：如果 $x$ 被锁在抽象函数里面拆不开，例如 2021 秋期末真题二(4)：设 $\varphi$ 连续，$F(x) = \int_0^x t\varphi(x - t)\,\mathrm{d}t$，求 $F''(x)$。
  立刻对积分变量做换元：**令 $u = x - t$**（固定 $x$，对 $t$ 而言 $\mathrm{d}t = -\mathrm{d}u$；当 $t = 0$ 时 $u = x$，当 $t = x$ 时 $u = 0$）！负号刚好把上下限翻回从小到大：

$$
F(x) = \int_x^0 (x - u)\varphi(u)(-\mathrm{d}u) = \int_0^x (x - u)\varphi(u)\,\mathrm{d}u = x\int_0^x \varphi(u)\,\mathrm{d}u - \int_0^x u\varphi(u)\,\mathrm{d}u.
$$

瞬间化归回第一招！求一次导得 $F'(x) = \int_0^x \varphi(u)\,\mathrm{d}u$，再求二次导得 **$F''(x) = \varphi(x)$**！干净得令人拍案叫绝。

**思考与小练 2**（2021 秋期末真题六 & 2023 秋期末真题二(5)）：

1. 设 $f(x)$ 有连续导数（或连续且 $f(0) = 0, f'(0) = 1$），求极限 $\lim_{x \to 0} \frac{\int_0^x \left[(2 - t)^2 \int_0^t f(u)\,\mathrm{d}u\right]\mathrm{d}t}{x^3}$；
2. 已知函数 $f(x) = x\int_1^x \frac{\sin(t^2)}{t}\,\mathrm{d}t$，计算定积分 $\int_0^1 f(x)\,\mathrm{d}x$。（提示：$\frac{\sin(t^2)}{t}$ 根本积不出初等原函数！看到定积分里套着积不出来的变限积分，第一反应永远是**分部积分把变限积分拿去求导消掉积分号**！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第 1 题是变限积分 $\frac{0}{0}$ 型求极限——先对最外层用一次洛必达法则剥掉外层积分，立刻把非零极限因子 $(2 - x)^2 \to 4$ 提走！（千万别带着 $(2-x)^2$ 继续硬求导！）剩下 $\frac{\int_0^x f(u)\,\mathrm{d}u}{3x^2}$ 再洛必达一次，最后一步注意题目只给了点导数 $f'(0) = 1$ 没说 $f'$ 连续，所以对 $\lim_{x\to 0}\frac{f(x)}{x}$ **用导数定义 $\frac{f(x)-f(0)}{x-0} = f'(0)$ 收尾**，绝不能乱用第三次洛必达！第 2 题把 $x\,\mathrm{d}x = \frac{1}{2}\,\mathrm{d}(x^2)$ 凑进微分号做分部积分，变限积分一求导瞬间变成初等可积项！

**完整解答**：

**（1）** 当 $x \to 0$ 时分子分母均趋于 $0$，且外层变限积分的被积函数连续、可导。应用一次 L'Hospital 法则，并分离极限为 $4$ 的非零因子 $(2 - x)^2$：

$$
\text{原极限} = \lim_{x \to 0} \frac{(2 - x)^2 \int_0^x f(u)\,\mathrm{d}u}{3x^2} = \frac{4}{3} \lim_{x \to 0} \frac{\int_0^x f(u)\,\mathrm{d}u}{x^2}.
$$

因 $f(u)$ 连续，对右侧 $\frac{0}{0}$ 型再次应用 L'Hospital 法则，最后由 $f(0) = 0$ 及 $f'(0)$ 的导数定义收尾：

$$
\text{原极限} = \frac{4}{3} \lim_{x \to 0} \frac{f(x)}{2x} = \frac{2}{3} \lim_{x \to 0} \frac{f(x) - f(0)}{x - 0} = \frac{2}{3}f'(0) = \frac{2}{3}.
$$

**（2）** 注意到 $f(x)$ 含有因子 $x$，将 $x\,\mathrm{d}x = \mathrm{d}\left(\frac{1}{2}x^2\right)$ 凑入微分号，令 $u = \int_1^x \frac{\sin(t^2)}{t}\,\mathrm{d}t$ 在 $[0, 1]$ 上做定积分分部积分（注：当 $t \to 0$ 时 $\frac{\sin(t^2)}{t} \sim t \to 0$，被积函数在 $[0, 1]$ 上补定义 $0$ 后处处连续，无奇点）：

$$
\int_0^1 f(x)\,\mathrm{d}x = \int_0^1 \left(\int_1^x \frac{\sin(t^2)}{t}\,\mathrm{d}t\right) \mathrm{d}\left(\frac{1}{2}x^2\right) = \left[\frac{1}{2}x^2 \int_1^x \frac{\sin(t^2)}{t}\,\mathrm{d}t\right]_0^1 - \int_0^1 \frac{1}{2}x^2 \cdot \frac{\sin(x^2)}{x}\,\mathrm{d}x.
$$

边界项在 $x = 1$ 处因上下限重合 $\int_1^1 = 0$，在 $x = 0$ 处因 $0 \times (\text{有限数}) = 0$，故边界项整体为 $0$！剩余积分凑 $\mathrm{d}(x^2) = 2x\,\mathrm{d}x$：

$$
\int_0^1 f(x)\,\mathrm{d}x = -\frac{1}{2}\int_0^1 x\sin(x^2)\,\mathrm{d}x = -\frac{1}{4}\int_0^1 \sin(x^2)\,\mathrm{d}(x^2) = \left[\frac{1}{4}\cos(x^2)\right]_0^1 = \frac{\cos 1 - 1}{4}.
$$

**易错提醒**：看第 1 题最后一步 $\lim_{x\to 0}\frac{f(x)}{x}$——但凡题目只写“$f'(0) = 1$”而没写“$f$ 具有一阶连续导数”或“二阶可导”，在 $\frac{f(x)}{x}$ 这里**严禁再洛必达写成 $\lim f'(x)$**（回想第 4 讲 $x^2\sin\frac{1}{x}$ 的教训：$f'(0)$ 存在不代表 $\lim_{x\to 0} f'(x)$ 存在！），直接套导数定义才是满分规范写法。

</details>

## 定积分计算的对称性与区间再现公式

定积分换元和分部积分在操作上只有两条硬规矩：**换元必须同步换上下限（算完直接代新上下限得数值，严禁再回代 $x$ 套旧限混写！）**；**分部积分 $\int_a^b u\,\mathrm{d}v = [uv]_a^b - \int_a^b v\,\mathrm{d}u$ 的前一项 $[uv]_a^b$ 必须立刻代上下限算出来**。

除此之外，定积分比不定积分多了一整套“**不用求原函数就能对半砍掉计算量**”的区间对称武器：

- **对称区间 $[-a, a]$ 上的奇零偶倍**（看到积分限是 $[-2, 2], [-\frac{\pi}{2}, \frac{\pi}{2}]$ 第一秒必先拆奇偶！）：
  - 若 $f(-x) = -f(x)$（奇函数），则 $\int_{-a}^a f(x)\,\mathrm{d}x = 0$！（比如 2024 秋期末真题 $\int_{-1}^1 \frac{x^2 + x\cos x}{1 + \sqrt{1 - x^2}}\,\mathrm{d}x$，后半截 $\frac{x\cos x}{1+\sqrt{1-x^2}}$ 是奇函数，看都不用算直接划掉为 $0$！）
  - 若 $f(-x) = f(x)$（偶函数），则 $\int_{-a}^a f(x)\,\mathrm{d}x = 2\int_0^a f(x)\,\mathrm{d}x$。
- **区间再现换元 $x = a + b - t$**（调头镜像对称）：对任意 $[a, b]$ 上的可积函数，令 $x = a + b - t$，上下限与负号对调后得到恒等式

$$
I = \int_a^b f(x)\,\mathrm{d}x = \int_a^b f(a + b - x)\,\mathrm{d}x = \frac{1}{2}\int_a^b \bigl[f(x) + f(a + b - x)\bigr]\,\mathrm{d}x.
$$

由它立刻生出三条考场秒杀推论：

- **正余弦互换对称性** **正余弦互换对称性**：$\int_0^{\frac{\pi}{2}} f(\sin x)\,\mathrm{d}x = \int_0^{\frac{\pi}{2}} f(\cos x)\,\mathrm{d}x$；
- **消去一次因子 $x$ 公式**：$\int_0^\pi x f(\sin x)\,\mathrm{d}x = \frac{\pi}{2}\int_0^\pi f(\sin x)\,\mathrm{d}x$；
- **Wallis（华里士 / 点火）公式**：对正整数 $n$，分部积分递推可得

$$
I_n = \int_0^{\frac{\pi}{2}} \sin^n x\,\mathrm{d}x = \int_0^{\frac{\pi}{2}} \cos^n x\,\mathrm{d}x = \begin{cases}
\dfrac{n - 1}{n} \cdot \dfrac{n - 3}{n - 2} \cdots \dfrac{1}{2} \cdot \dfrac{\pi}{2}, & n \text{ 为正偶数}, \\
\dfrac{n - 1}{n} \cdot \dfrac{n - 3}{n - 2} \cdots \dfrac{2}{3} \cdot 1, & n \text{ 为大于 } 1 \text{ 的奇数}.
\end{cases}
$$

（口诀：“从 $n-1 / n$ 点火每次减 $2$，偶乘 $\frac{\pi}{2}$ 奇乘 $1$”——算三角代换后的定积分省时十倍！）

**思考与小练 3**（2023 秋期末压轴真题七：积分中值定理 + 变限积分辅助函数）：设 $f(x)$ 在 $[0, 1]$ 上连续，且满足

$$
\int_0^1 f(t)\,\mathrm{d}t = 2e^{-\frac{\pi}{4}} \int_0^{\frac{1}{2}} \left(e^{\arctan x} \int_0^x f(t)\,\mathrm{d}t\right)\mathrm{d}x.
$$

证明：至少存在一点 $\xi \in (0, 1)$，使得

$$
f(\xi) + \frac{1}{1 + \xi^2}\int_0^\xi f(x)\,\mathrm{d}x = 0.
$$

（提示：先看求证结论——把 $\int_0^x f(t)\,\mathrm{d}t$ 记作 $G(x)$，那求证的就是 $G'(\xi) + \frac{1}{1 + \xi^2}G(\xi) = 0$！套第 4 讲还原微分方程表，辅助函数 $F(x)$ 长什么样已经呼之欲出了！再回头看题设等式，居然长得就是 $F(1) = 2\int_0^{1/2} F(x)\,\mathrm{d}x$！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：这就是期末压轴大题最经典的“**变限积分 + 积分中值定理找等值点 + Rolle 定理**”三连击！记 $G(x) = \int_0^x f(t)\,\mathrm{d}t$，待证式 $G'(x) + (\arctan x)' G(x) = 0$ 乘积分因子 $e^{\arctan x}$ 直接锁定辅助函数 $F(x) = e^{\arctan x}\int_0^x f(t)\,\mathrm{d}t$。把题设两边的 $e^{-\pi/4}$ 移到左边变成 $e^{\pi/4}\int_0^1 f(t)\,\mathrm{d}t = F(1)$，右边正好是 $\frac{1}{1/2 - 0}\int_0^{1/2} F(x)\,\mathrm{d}x$——在 $[0, \frac{1}{2}]$ 上的积分平均值！由积分中值定理必存在 $\eta \in [0, \frac{1}{2}]$ 使 $F(\eta) = F(1)$，而 $\eta \le \frac{1}{2} < 1$ 两点严格不重合，在 $[\eta, 1]$ 上套 Rolle 定理一锤定音！

**完整解答**：构造辅助函数

$$
F(x) = e^{\arctan x} \int_0^x f(t)\,\mathrm{d}t, \quad x \in [0, 1].
$$

因为 $f(t)$ 在 $[0, 1]$ 上连续，由微积分基本定理知变上限积分 $\int_0^x f(t)\,\mathrm{d}t$ 在 $[0, 1]$ 上可导（从而连续），故 $F(x)$ 在 $[0, 1]$ 上连续且可导，其导数为

$$
F'(x) = e^{\arctan x} \left[f(x) + \frac{1}{1 + x^2}\int_0^x f(t)\,\mathrm{d}t\right].
$$

将题设等式两边同乘 $e^{\frac{\pi}{4}}$，注意到 $\arctan 1 = \frac{\pi}{4}$，左边恰为 $e^{\arctan 1}\int_0^1 f(t)\,\mathrm{d}t = F(1)$，右边恰为 $2\int_0^{\frac{1}{2}} F(x)\,\mathrm{d}x$，即

$$
F(1) = 2\int_0^{\frac{1}{2}} F(x)\,\mathrm{d}x = \frac{1}{\frac{1}{2} - 0}\int_0^{\frac{1}{2}} F(x)\,\mathrm{d}x.
$$

由于 $F(x)$ 在闭区间 $[0, \frac{1}{2}]$ 上连续，应用积分中值定理，存在一点 $\eta \in [0, \frac{1}{2}]$（显然 $\eta \le \frac{1}{2} < 1$），使得

$$
\int_0^{\frac{1}{2}} F(x)\,\mathrm{d}x = F(\eta) \cdot \left(\frac{1}{2} - 0\right) \implies F(1) = 2 \cdot \frac{1}{2}F(\eta) = F(\eta).
$$

现考察闭区间 $[\eta, 1] \subseteq [0, 1]$（因 $\eta < 1$，区间非退化）：$F(x)$ 在 $[\eta, 1]$ 上连续，在 $(\eta, 1)$ 内可导，且 $F(\eta) = F(1)$。由 Rolle 定理，存在 $\xi \in (\eta, 1) \subseteq (0, 1)$，使得 $F'(\xi) = 0$。因 $e^{\arctan \xi} > 0$，约去指数因子即得

$$
f(\xi) + \frac{1}{1 + \xi^2}\int_0^\xi f(x)\,\mathrm{d}x = 0.
$$

**易错提醒**：用积分中值定理找出的 $\eta$ 哪怕落在闭区间 $[0, \frac{1}{2}]$ 的左端点 $0$ 或右端点 $\frac{1}{2}$ 上，都满足 $\eta \le \frac{1}{2} < 1$！所以开区间 $(\eta, 1)$ 必定非空且严格包含在 $(0, 1)$ 内部，连端点重合讨论都省了！

</details>
