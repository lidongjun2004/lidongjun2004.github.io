---
title: "第 3 讲：函数列、一致收敛与幂级数"
description: "用函数带管道图景拆透逐点收敛与一致收敛的本质差距，掌握 M-判别法、交换极限积分求导条件，以及幂级数先导后积/先积后导求和函数全套技法。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

前两讲里，级数的每一项都是固定的实数；从第 12 章开始，每一项都带上了自变量 $x$，变成了**函数列 $\{f_n(x)\}$** 与**函数项级数 $\sum_{n=1}^{\infty} u_n(x)$**。

刚学到这里时，最容易产生一个错觉：“既然每个固定点 $x_0$ 代进去就是一个数项级数，那函数项级数不就是把前两讲的方法对每个 $x$ 做一遍吗？”如果只问在哪些点收敛（求收敛域），确实如此；可一旦我们要对和函数 $S(x) = \sum u_n(x)$ 做微积分——比如问**连续函数加无穷多次还连不连续？能不能把积分号 $\int$、求导号 $\frac{\mathrm{d}}{\mathrm{d}x}$ 直接塞进求和号 $\sum$ 里面？**——仅仅在每个点各自收敛，会摔得粉身碎骨。

## 一、为什么逐点收敛保不住连续、可积与可导

先看三个触目惊心的经典反例，每一个都击穿了一条“想当然”的直觉：

**第 1 步**，**连续函数列的极限断开了**：在 $[0, 1]$ 上取 $f_n(x) = x^n$。每一个 $f_n(x)$ 都是光滑的多项式。固定任意 $x \in [0, 1)$，$x^n \to 0$；固定 $x = 1$，$1^n \to 1$。于是逐点极限函数是

$$
f(x) = \begin{cases} 0, & 0 \le x < 1, \\ 1, & x = 1. \end{cases}
$$

一串连续函数，跑到极限竟然在 $x = 1$ 处硬生生扯断了！

**第 2 步**，**极限与积分交换算错了数**：在 $[0, 1]$ 上取“逃逸尖峰”函数列 $f_n(x) = n^2 x (1-x^2)^n$（或 $n x (1-x^2)^n$）。对任意固定 $x \in [0, 1]$，当 $x=0$ 或 $x=1$ 时 $f_n(x)=0$；当 $0 < x < 1$ 时指数衰减压倒幂增长，$\lim_{n\to\infty} f_n(x) = 0$。故先取极限再积分得 $\int_0^1 0\,\mathrm{d}x = 0$。但若先积分再取极限：

$$
\int_0^1 n^2 x (1-x^2)^n \,\mathrm{d}x = \frac{n^2}{2(n+1)} \longrightarrow +\infty \ne 0!
$$

**第 3 步**，**极限与求导交换失灵了**：取 $f_n(x) = \frac{\sin nx}{\sqrt{n}}$。对一切 $x \in \mathbb{R}$，$\lvert f_n(x) \rvert \le \frac{1}{\sqrt{n}} \to 0$，极限函数恒为 $f(x) = 0$，导数 $f'(0) = 0$。但先求导得 $f_n'(x) = \sqrt{n}\cos nx$，在 $x=0$ 处 $f_n'(0) = \sqrt{n} \to +\infty \ne 0$！

症结出在哪里？回到 $f_n(x) = x^n$ 在 $[0, 1]$ 上的表现：虽然对任何固定的 $x < 1$，只要等得够久，$x^n$ 终究会小于 $\varepsilon = 0.1$；但 $x$ 越靠近 $1$，你需要等的步数 $N(x, \varepsilon)$ 就越长（$x=0.9$ 要等 $22$ 步，$x=0.99$ 要等 $230$ 步，$x=0.9999$ 要等 $23025$ 步）。在整个 $[0, 1)$ 上，**永远挑不出一个统一的时刻 $N$，让所有点同时钻进误差小于 $0.1$ 的管道里**！总有靠近 $1$ 的点 $x_n = 1 - \frac{1}{n}$ 死死咬在 $(1 - \frac{1}{n})^n \approx e^{-1} \approx 0.368$ 的高度不肯下来。

![函数列 x 的 n 次方在闭区间上逐点收敛但不一致收敛](/images/academics/math-analysis-2/uniform-convergence.svg)

---

## 二、一致收敛的“函数带管道”图景与判别法

### 1. 量词换序与上确界准则（余项法）

为了堵死“靠近边界的点无限拖后腿”的漏洞，我们把量词 $\forall x \in I$ 从 $\exists N$ 前面挪到后面，要求**全区间的 $x$ 共用同一个 $N(\varepsilon)$**：

- **逐点收敛**（$f_n(x) \to f(x), x \in I$）：$\forall x \in I, \forall \varepsilon > 0, \exists N(x, \varepsilon)$，当 $n > N$ 时 $\lvert f_n(x) - f(x) \rvert < \varepsilon$。
- **一致收敛**（$f_n(x) \rightrightarrows f(x), x \in I$）：$\forall \varepsilon > 0, \exists N(\varepsilon)$（**与 $x$ 无关！**），使得 $\forall x \in I$，当 $n > N$ 时都有 $\lvert f_n(x) - f(x) \rvert < \varepsilon$。

把“对所有 $x \in I$ 误差都小于 $\varepsilon$”翻译成最坏情况（上确界），就得到了判断函数列一致收敛最锋利的**上确界充要准则**：

$$
f_n(x) \rightrightarrows f(x) \ (x \in I) \iff M_n = \sup_{x \in I} \lvert f_n(x) - f(x) \rvert \longrightarrow 0 \ (n \to \infty).
$$

**几何图景**：在极限曲线 $y = f(x)$ 上下各画一条宽为 $\varepsilon$ 的边界 $y = f(x) \pm \varepsilon$，形成一条弯曲的**$\varepsilon$-管道**。一致收敛说的就是：当 $n > N$ 后，**整条曲线 $y = f_n(x)$ 在区间 $I$ 上彻头彻尾钻进这条管道内部，没有任何一个点戳出管壁**！

怎么证明函数列在 $I$ 上**不一致收敛**？考场上最干脆的一招是**点列否定法**：只要在 $I$ 里构造一列点 $x_n \in I$，使得 $\lim_{n\to\infty} \lvert f_n(x_n) - f(x_n) \rvert \ne 0$，当场否定一致收敛！
例如 2024 春期中真题讨论 $f_n(x) = \frac{n + x^2}{n + x}$ 在 $(0, +\infty)$ 上的一致收敛性：
先固定 $x > 0$ 求逐点极限，分子分母同除以 $n$ 得 $f(x) = \lim_{n\to\infty} \frac{1 + x^2/n}{1 + x/n} = 1$。再看差值：

$$
\lvert f_n(x) - 1 \rvert = \frac{\lvert x^2 - x \rvert}{n + x}.
$$

在无界区间 $(0, +\infty)$ 上，取点列 $x_n = n \in (0, +\infty)$，代入得 $\lvert f_n(n) - 1 \rvert = \frac{n^2 - n}{2n} = \frac{n-1}{2} \to +\infty \ne 0$！三行推导干净利落，直接证出在 $(0, +\infty)$ 上**不一致收敛**（但在任意有限区间 $(0, A]$ 上，$\lvert f_n(x)-1 \rvert \le \frac{A^2+A}{n} \to 0$，是内闭一致收敛的）。

### 2. 函数项级数一致收敛的三大判别法

对函数项级数 $\sum_{n=1}^{\infty} u_n(x)$，它一致收敛定义为部分和函数列 $S_n(x) = \sum_{k=1}^{n} u_k(x)$ 一致收敛。先记牢一条**必要条件**：若 $\sum u_n(x)$ 在 $I$ 上一致收敛，则通项函数列必一致趋于零，即 $\sup_{x \in I} \lvert u_n(x) \rvert \to 0$（找到 $x_n \in I$ 使 $u_n(x_n) \not\to 0$ 即可秒判不一致收敛！）。

证明一致收敛的主力判别法有三个：

1. **Weierstrass 判别法（$M$-判别法，首选利器）**：若在区间 $I$ 上能找到一串**与 $x$ 无关的正数 $M_n$**，使得对一切 $x \in I$ 都有 $\lvert u_n(x) \rvert \le M_n$，且数项级数 $\sum_{n=1}^{\infty} M_n$ 收敛，则 $\sum u_n(x)$ 在 $I$ 上**一致且绝对收敛**。
   - **怎么找 $M_n$**：要么用三角有界性 $\lvert \sin(\dots) \rvert \le 1$、基本不等式 $\frac{\lvert x \rvert}{n^2 + x^2} \le \frac{1}{2n}$ 放缩；要么对 $\lvert u_n(x) \rvert$ 关于 $x$ 求导算出最大值！
   - **局限提醒**：$M$-判别法只能证“既一致又绝对收敛”。如果级数是靠正负振荡才一致收敛的（如 $\sum_{n=1}^{\infty} \frac{(-1)^n}{n + x^2}$ 在 $\mathbb{R}$ 上），它的上确界 $\sup \lvert u_n(x) \rvert = \frac{1}{n}$ 求和发散，$M$-判别法失效，必须改用下面两个判别法！
2. **一致 Dirichlet 判别法**：若 (1) 部分和 $A_n(x) = \sum_{k=1}^{n} a_k(x)$ 在 $I$ 上**一致有界**（即存在与 $n$ 和 $x$ 都无关的常数 $M$，使 $\lvert A_n(x) \rvert \le M$）；(2) 对每个 $x \in I$，$b_n(x)$ 关于 $n$ 单调，且在 $I$ 上**一致趋于 $0$**（$b_n(x) \rightrightarrows 0$）；则 $\sum a_n(x) b_n(x)$ 在 $I$ 上一致收敛。
   - 典型考题：$\sum_{n=1}^{\infty} \frac{\cos nx}{n}$ 在 $[\delta, 2\pi - \delta]$（$\delta \in (0, \pi)$）上一致收敛！因为闭区间挖掉了奇点 $0$ 和 $2\pi$，$\sin\frac{x}{2} \ge \sin\frac{\delta}{2} > 0$，部分和一致有界 $\left\lvert \sum_{k=1}^n \cos kx \right\rvert \le \frac{1}{\sin(\delta/2)}$；但在开区间 $(0, 2\pi)$ 上不一致收敛（因 $x \to 0^+$ 时没有统一上界，可用 Cauchy 原理取 $x_n = \frac{1}{2n}, m = 2n$ 证伪）。
3. **一致 Abel 判别法**：若 (1) $\sum a_n(x)$ 在 $I$ 上**一致收敛**；(2) 对每个 $x \in I$，$b_n(x)$ 关于 $n$ 单调，且在 $I$ 上**一致有界**（$\lvert b_n(x) \rvert \le K$）；则 $\sum a_n(x) b_n(x)$ 在 $I$ 上一致收敛。
   - 最擅长处理“一致收敛级数 $\times x^n$（$x \in [0,1]$）”或“$\times \arctan(nx)$（$x \in [0, +\infty)$）”！

---

## 三、一致收敛守护的三大分析性质（换序定理）

有了“一致收敛”这张通行证，第一章那三个反例全都被驯服了。务必背准每一条定理**最精确的条件**（尤其注意求导换序与前两条不同！）：

| 目标运算换序 | 函数项级数 $\sum_{n=1}^{\infty} u_n(x) = S(x)$ 在 $[a, b]$ 上的充分条件 | 结论公式 |
| --- | --- | --- |
| **和函数连续性**（$\lim_{x\to x_0}$ 与 $\sum$ 换序） | (1) 每项 $u_n(x)$ 在 $[a, b]$ 上连续；(2) $\sum u_n(x)$ 在 $[a, b]$ 上**一致收敛**于 $S(x)$ | $S(x)$ 在 $[a, b]$ 上连续，且 $\lim_{x\to x_0} \sum u_n(x) = \sum \lim_{x\to x_0} u_n(x)$ |
| **逐项可积**（$\int_a^b$ 与 $\sum$ 换序） | (1) 每项 $u_n(x)$ 在 $[a, b]$ 上连续（或可积）；(2) $\sum u_n(x)$ 在 $[a, b]$ 上**一致收敛**于 $S(x)$ | $\int_a^b \left(\sum_{n=1}^{\infty} u_n(x)\right)\mathrm{d}x = \sum_{n=1}^{\infty} \int_a^b u_n(x)\,\mathrm{d}x$ |
| **逐项可导**（$\frac{\mathrm{d}}{\mathrm{d}x}$ 与 $\sum$ 换序） | (1) 每项 $u_n(x)$ 在 $[a, b]$ 上有连续导数 $u_n'(x)$；(2) 原级数在**至少一点 $x_0 \in [a,b]$ 收敛**；(3) **导数级数 $\sum u_n'(x)$ 在 $[a,b]$ 上一致收敛**！ | $\sum u_n(x)$ 在 $[a, b]$ 上一致收敛于可导函数 $S(x)$，且 $S'(x) = \sum_{n=1}^{\infty} u_n'(x)$ |

**救命技巧（内闭一致收敛法）**：连续性和可导性都是**局部性质**！如果题目让你证明和函数 $S(x)$ 在开区间 $(0, +\infty)$ 或 $(-1, 1)$ 上连续/可导，而原级数在整个开区间上并**不一致收敛**，怎么办？任取一点 $x_0 \in (0, +\infty)$，取一个包住 $x_0$ 的紧闭子区间 $[a, b] \subset (0, +\infty)$，只需证级数（或导数级数）在任意闭子区间 $[a, b]$ 上一致收敛，就能推出 $S(x)$ 在 $[a, b]$ 上连续/可导，进而由 $x_0$ 的任意性知在整个 $(0, +\infty)$ 上连续/可导！

---

## 四、幂级数：收敛半径、和函数求法与泰勒展开

函数项级数里脾气最好的一族就是**幂级数** $\sum_{n=0}^{\infty} a_n (x - x_0)^n$（做平移 $t = x - x_0$ 即化为标准型 $\sum_{n=0}^{\infty} a_n x^n$）。

### 1. Abel 定理、收敛半径与端点必检铁律

**Abel 第一定理**揭示了幂级数收敛域极其规整的几何结构：

- 若 $\sum a_n x^n$ 在某点 $x_1 \ne 0$ 处**收敛**，则对一切满足 $\lvert x \rvert < \lvert x_1 \rvert$ 的 $x$，级数全都**绝对收敛**！（证明超简单：收敛则 $a_n x_1^n \to 0$ 有界 $\le M$，故 $\lvert a_n x^n \rvert = \lvert a_n x_1^n \rvert \cdot \left\lvert \frac{x}{x_1} \right\rvert^n \le M q^n$，其中 $q = \lvert x / x_1 \rvert < 1$！）
- 由逆否命题：若在 $x_2$ 处**发散**，则对一切 $\lvert x \rvert > \lvert x_2 \rvert$ 的点必**发散**。

这意味着幂级数的收敛点绝不会东一块西一块，必然是以原点为中心的对称区间 $(-R, R)$！这个分界点 $R \in [0, +\infty]$ 称为**收敛半径**：

- **d'Alembert 系数比值公式**（无缺项时最常用）：若 $\lim_{n\to\infty} \left\lvert \frac{a_{n+1}}{a_n} \right\rvert = \rho$，则 $R = \frac{1}{\rho}$（规定 $\rho = 0$ 时 $R = +\infty$，$\rho = +\infty$ 时 $R = 0$）。
- **Cauchy-Hadamard 根值公式**（万能公式）：$\rho = \varlimsup_{n\to\infty} \sqrt[n]{\lvert a_n \rvert}$，$R = \frac{1}{\rho}$。

**两条考场死命令**：

1. **缺项幂级数别乱套公式**：遇到 $\sum a_n x^{2n}$ 或 $\sum a_n x^{2n+1}$，$a_{n+1}/a_n$ 算的是关于 $t = x^2$ 的收敛半径！最稳妥的做法是**直接把整个通项 $u_n(x) = a_n x^{2n}$ 代入正项级数比值法**，算 $\lim_{n\to\infty} \left\lvert \frac{u_{n+1}(x)}{u_n(x)} \right\rvert = \rho_0 x^2 < 1 \implies \lvert x \rvert < \frac{1}{\sqrt{\rho_0}}$，绝对不会漏开根号！
2. **求“收敛域”必须单独把两个端点 $x = \pm R$ 代回原式判敛**：$(-R, R)$ 叫**收敛区间**，加上收敛的端点才叫**收敛域**！此外，若幂级数在右端点 $x = R$ 处收敛，由 **Abel 第二定理**，级数在闭区间 $[0, R]$ 上一致收敛，从而和函数左连续：$S(R) = \lim_{x \to R^-} S(x)$——这就是为什么求完开区间内的和函数后，能直接代入收敛端点算出数项级数的精确和！

### 2. 逐项求导 vs 逐项积分：先导后积与先积后导识别法

在收敛区间 $(-R, R)$ 内，幂级数内闭一致收敛，且**逐项求导、逐项积分后收敛半径 $R$ 保持不变**（但端点敛散性可能改变：求导可能丢端点，积分可能多端点）。

求幂级数和函数 $S(x)$ 的终极目标，是消掉系数里碍事的关于 $n$ 的多项式，把它还原成等比级数 $\sum_{n=0}^{\infty} x^n = \frac{1}{1-x}$！看系数在分子还是分母，一秒锁定操作方向：

- **系数在分母（如 $\frac{x^n}{n}$、$\frac{x^{2n}}{n(2n-1)}$）$\implies$ 先逐项求导，消分母，积回去（先导后积）**！
  - 注意对齐次数：若是 $\frac{x^n}{n+1}$，次数 $n$ 比分母 $n+1$ 少 $1$，**先给全式乘以 $x$** 凑成 $x S(x) = \sum \frac{x^{n+1}}{n+1}$，再求导立刻消掉 $n+1$！积分还原时别忘了用 $S(0)$ 定积分常数 $C$。
- **系数在分子（如 $(n+1)x^n$、$n^2 x^n$）$\implies$ 先逐项积分，降分子，导回来（先积后导）**！
  - 对齐次数：$(n+1)x^n$ 正好是 $(x^{n+1})'$，直接积分得 $\int_0^x S(t)\,\mathrm{d}t = \sum_{n=0}^{\infty} x^{n+1} = \frac{x}{1-x}$，再对两边求一次导就出答案！

### 3. 六大必背麦克劳林（Maclaurin）展开式

考试求间接法泰勒展开或反认数项级数和（如含 $(2n+1)!$ 必联想到 $\sin x$ 或 $\sinh x$），以下 6 个公式连同收敛域必须像乘法表一样脱口而出：

1. $\frac{1}{1 - x} = \sum_{n=0}^{\infty} x^n$，$x \in (-1, 1)$；$\frac{1}{1 + x} = \sum_{n=0}^{\infty} (-1)^n x^n$，$x \in (-1, 1)$
2. $\ln(1 + x) = \sum_{n=1}^{\infty} (-1)^{n-1} \frac{x^n}{n}$，$x \in (-1, 1]$（注意 $x=1$ 收敛于 $\ln 2$！）
3. $\arctan x = \sum_{n=0}^{\infty} (-1)^n \frac{x^{2n+1}}{2n+1}$，$x \in [-1, 1]$（$x=1$ 得 $\frac{\pi}{4} = 1 - \frac{1}{3} + \frac{1}{5} - \cdots$）
4. $e^x = \sum_{n=0}^{\infty} \frac{x^n}{n!}$，$x \in (-\infty, +\infty)$
5. $\sin x = \sum_{n=0}^{\infty} (-1)^n \frac{x^{2n+1}}{(2n+1)!}$，$\cos x = \sum_{n=0}^{\infty} (-1)^n \frac{x^{2n}}{(2n)!}$，$x \in (-\infty, +\infty)$
6. $(1 + x)^\alpha = 1 + \sum_{n=1}^{\infty} \frac{\alpha(\alpha-1)\cdots(\alpha-n+1)}{n!} x^n$，$x \in (-1, 1)$（端点视 $\alpha$ 而定）

---

**思考与小练 1（一致收敛与逐项可导综合证明真题）**：证明函数项级数 $\sum_{n=1}^{\infty} \frac{\ln(1 + n^2 x^2)}{n^3}$ 在 $[0, 1]$ 上一致收敛，且它的和函数 $S(x)$ 在 $[0, 1]$ 上具有连续的导函数。（2023 春期中真题第 四 题，提示：证明 $S'(x)$ 连续，需要验证导数级数 $\sum u_n'(x)$ 在 $[0, 1]$ 上一致收敛！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：分两步走。第一步用 Weierstrass $M$-判别法证原级数在 $[0, 1]$ 一致收敛（注意不能用 $\ln(1+n^2x^2) \le n^2x^2$，那样除以 $n^3$ 变成发散的 $1/n$！当 $x \in [0,1]$ 时 $\ln(1+n^2x^2) \le \ln(1+n^2)$，除以 $n^3$ 稳稳收敛）；第二步对每项求导得 $u_n'(x) = \frac{2x}{n(1 + n^2 x^2)}$，用均值不等式求 $u_n'(x)$ 在 $[0,1]$ 上的最大值！

**完整解答**：

**第 1 步**，**证原级数在 $[0, 1]$ 上一致收敛**：记 $u_n(x) = \frac{\ln(1 + n^2 x^2)}{n^3}$。对任意 $x \in [0, 1]$，有

$$
0 \le u_n(x) \le \frac{\ln(1 + n^2)}{n^3}.
$$

因为 $\lim_{n\to\infty} \frac{\frac{\ln(1+n^2)}{n^3}}{\frac{1}{n^2}} = \lim_{n\to\infty} \frac{\ln(1+n^2)}{n} = 0$，且 $\sum_{n=1}^{\infty} \frac{1}{n^2}$ 收敛，故正项级数 $\sum_{n=1}^{\infty} \frac{\ln(1+n^2)}{n^3}$ 收敛。由 Weierstrass 判别法知，$\sum_{n=1}^{\infty} u_n(x)$ 在 $[0, 1]$ 上一致收敛于 $S(x)$。

**第 2 步**，**证导数级数一致收敛从而 $S'(x)$ 连续**：每一项 $u_n(x)$ 在 $[0, 1]$ 上有连续导数

$$
u_n'(x) = \frac{2 n^2 x}{n^3 (1 + n^2 x^2)} = \frac{2(nx)}{n^2 (1 + n^2 x^2)}.
$$

由基本不等式 $1 + (nx)^2 \ge 2nx$，知对一切 $x \in [0, 1]$，恒有 $\frac{2nx}{1 + n^2 x^2} \le 1$，从而

$$
0 \le u_n'(x) \le \frac{1}{n^2}, \quad \forall x \in [0, 1].
$$

因 $\sum_{n=1}^{\infty} \frac{1}{n^2}$ 收敛，由 Weierstrass 判别法知导数级数 $\sum_{n=1}^{\infty} u_n'(x)$ 在 $[0, 1]$ 上一致收敛。
由函数项级数的逐项可导定理，$S(x)$ 在 $[0, 1]$ 上可导，且 $S'(x) = \sum_{n=1}^{\infty} u_n'(x)$；再由于每项 $u_n'(x)$ 连续且该级数一致收敛，由和函数连续性定理知 $S'(x)$ 在 $[0, 1]$ 上连续！

**易错提醒**：放缩 $u_n'(x)$ 时若粗暴丢掉分母里的 $n^2 x^2$ 写成 $u_n'(x) \le \frac{2}{n}$，就会因 $\sum \frac{2}{n}$ 发散而卡死；把分子分母凑成齐次的 $\frac{2(nx)}{1+(nx)^2} \le 1$，瞬间多赚出一个 $\frac{1}{n}$，这是处理 $\frac{x}{n^2+x^2}$ 类分式的黄金手法！

</details>

**思考与小练 2（先导后积求幂级数和函数与数项级数和真题）**：求幂级数 $\sum_{n=1}^{\infty} \frac{x^{2n}}{n(2n-1)}$ 的收敛域及和函数，并据此计算数项级数 $\sum_{n=1}^{\infty} \frac{1}{n(2n-1) 2^n}$ 的精确和。（2024 春期中真题第 五 题，2025 春期中第 六 题考了它的交错姊妹版！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：缺奇次项幂级数直接用通项比值法求收敛区间，再把 $x = \pm 1$ 代入验端点。求 $S(x)$ 时，分母有两个因子 $n$（也就是 $2n/2$）和 $2n-1$，正好对应 $x^{2n}$ 求一次导消掉 $2n$ 变成 $x^{2n-1}$，再求第二次导消掉 $2n-1$ 变成 $x^{2n-2}$！连续求导两次后积回来两次即可。最后令 $x^2 = \frac{1}{2}$（即 $x = \frac{1}{\sqrt{2}}$）就能白捡数项级数的和！

**完整解答**：

**第 1 步**，**求收敛域**：记 $u_n(x) = \frac{x^{2n}}{n(2n-1)}$。当 $x \ne 0$ 时，

$$
\lim_{n\to\infty} \left\lvert \frac{u_{n+1}(x)}{u_n(x)} \right\rvert = \lim_{n\to\infty} \frac{n(2n-1)}{(n+1)(2n+1)} x^2 = x^2.
$$

令 $x^2 < 1$ 得收敛区间为 $(-1, 1)$。检查端点：当 $x = \pm 1$ 时，级数均为 $\sum_{n=1}^{\infty} \frac{1}{n(2n-1)}$，与收敛的 $p$-级数 $\sum \frac{1}{2n^2}$ 同阶，故在 $x = \pm 1$ 处均收敛。因此**收敛域为 $[-1, 1]$**。

**第 2 步**，**求和函数 $S(x)$**：在 $(-1, 1)$ 内逐项求导两次：

- 第一次求导（注意 $S(0) = 0$）：

$$
S'(x) = \sum_{n=1}^{\infty} \frac{2n x^{2n-1}}{n(2n-1)} = 2 \sum_{n=1}^{\infty} \frac{x^{2n-1}}{2n-1}, \quad S'(0) = 0.
$$

- 第二次求导：

$$
S''(x) = 2 \sum_{n=1}^{\infty} x^{2n-2} = \frac{2}{1 - x^2} = \frac{1}{1 - x} + \frac{1}{1 + x}, \quad x \in (-1, 1).
$$

- 第一次积分还原 $S'(x)$：

$$
S'(x) = \int_0^x \left(\frac{1}{1-t} + \frac{1}{1+t}\right)\mathrm{d}t = \ln(1+x) - \ln(1-x) = \ln\frac{1+x}{1-x}.
$$

- 第二次分部积分还原 $S(x)$：

$$
\begin{aligned}
S(x) &= \int_0^x [\ln(1+t) - \ln(1-t)]\,\mathrm{d}t \\
&= \Big[(1+t)\ln(1+t) - t + (1-t)\ln(1-t) - t\Big]_0^x \\
&= (1+x)\ln(1+x) + (1-x)\ln(1-x) - 2x, \quad x \in (-1, 1).
\end{aligned}
$$

由 Abel 第二定理，$S(x)$ 在 $[-1, 1]$ 上连续。令 $x \to 1^-$，因 $\lim_{x\to 1^-} (1-x)\ln(1-x) = 0$，得 $S(1) = S(-1) = 2\ln 2 - 2$。故

$$
S(x) = \begin{cases} (1+x)\ln(1+x) + (1-x)\ln(1-x) - 2x, & x \in (-1, 1), \\ 2\ln 2 - 2, & x = \pm 1. \end{cases}
$$

**第 3 步**，**求数项级数和**：在和函数表达式中取 $x = \frac{1}{\sqrt{2}} \in (-1, 1)$（使 $x^{2n} = \frac{1}{2^n}$），代入化简：

$$
\begin{aligned}
\sum_{n=1}^{\infty} \frac{1}{n(2n-1)2^n} &= S\!\left(\frac{1}{\sqrt{2}}\right) = \ln[(1+x)(1-x)] + x \ln\frac{1+x}{1-x} - 2x \Bigg|_{x=1/\sqrt{2}} \\
&= \ln\frac{1}{2} + \frac{1}{\sqrt{2}}\ln\frac{\sqrt{2}+1}{\sqrt{2}-1} - \sqrt{2} = -\ln 2 + \sqrt{2}\ln(\sqrt{2}+1) - \sqrt{2}.
\end{aligned}
$$

**易错提醒**：端点的表达式 $(1-x)\ln(1-x)$ 在 $x = 1$ 处没有直接定义（出现 $0 \cdot \infty$），写最终分段和函数时**必须单独把 $x = \pm 1$ 的极限值 $2\ln 2 - 2$ 写出来**，否则扣 1～2 分！

</details>

**思考与小练 3（抽象发散级数构造收敛半径巧题）**：设正项级数 $\sum_{n=1}^{\infty} a_n$ 发散，且 $\lim_{n\to\infty} \frac{a_n}{S_n} = 0$，其中 $S_n = \sum_{k=1}^{n} a_k$。求幂级数 $\sum_{n=1}^{\infty} a_n x^n$ 和 $\sum_{n=1}^{\infty} S_n x^n$ 的收敛半径。（2025 春期中真题第 二.3 题，提示：不要被抽象 $a_n$ 吓住，先算 $\frac{S_{n+1}}{S_n}$ 的极限，再用比较法锁定 $R_1$！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：$\frac{a_{n+1}}{a_n}$ 算不出来，但 $S_n - S_{n-1} = a_n$ 呀！把已知条件 $\frac{a_n}{S_n} \to 0$ 变形为 $1 - \frac{S_{n-1}}{S_n} \to 0$，立刻算出 $\sum S_n x^n$ 的收敛半径 $R_2 = 1$！然后再看 $\sum a_n x^n$：一方面 $0 < a_n \le S_n$，另一方面在 $x=1$ 处 $\sum a_n$ 发散，夹逼锁定 $R_1$！

**完整解答**：

**第 1 步**，**先求 $\sum_{n=1}^{\infty} S_n x^n$ 的收敛半径 $R_2$**：
由于 $a_n > 0$，故 $S_n > 0$。由 $a_n = S_n - S_{n-1}\ (n \ge 2)$ 及 $\lim_{n\to\infty} \frac{a_n}{S_n} = 0$，得

$$
\lim_{n\to\infty} \frac{S_n - S_{n-1}}{S_n} = 0 \implies \lim_{n\to\infty} \frac{S_{n-1}}{S_n} = 1 \implies \lim_{n\to\infty} \frac{S_{n+1}}{S_n} = 1.
$$

由 d'Alembert 收敛半径公式，幂级数 $\sum_{n=1}^{\infty} S_n x^n$ 的收敛半径为 **$R_2 = 1$**。

**第 2 步**，**再求 $\sum_{n=1}^{\infty} a_n x^n$ 的收敛半径 $R_1$**：

- 一方面，对任意 $\lvert x \rvert < 1$，因为 $0 < \lvert a_n x^n \rvert \le S_n \lvert x \rvert^n$，而 $\sum S_n \lvert x \rvert^n$ 在 $\lvert x \rvert < R_2 = 1$ 时收敛，由比较判别法知 $\sum a_n x^n$ 在 $(-1, 1)$ 内绝对收敛，故 $R_1 \ge 1$；
- 另一方面，已知当 $x = 1$ 时正项级数 $\sum_{n=1}^{\infty} a_n$ 发散，由 Abel 定理知不可能有 $R_1 > 1$（否则 $x=1$ 落在收敛区间内必绝对收敛），故 $R_1 \le 1$。

结合两边得 **$R_1 = 1$**。

**易错提醒**：千万不要胡写 $\lim \frac{a_{n+1}}{a_n} = 1$（题目根本没给相邻项比值存在，可能奇偶波动）；用比较法 $a_n \le S_n$ 给下界 $R_1 \ge 1$、用发散点 $x=1$ 给上界 $R_1 \le 1$，逻辑严丝合缝。

</details>
