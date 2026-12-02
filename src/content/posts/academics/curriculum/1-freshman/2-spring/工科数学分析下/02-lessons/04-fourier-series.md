---
title: "第 4 讲：Fourier 级数"
description: "从向量正交投影直觉导出周期 2π 与 2l 的 Fourier 系数，吃透奇偶延拓、Dirichlet 收敛定理（间断点取左右极限均值反求数项级数和）与 Parseval 等式。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

第 3 讲末尾我们看到，泰勒级数（幂级数）虽然计算方便，但它对光滑度的要求太高：被展开的函数必须在一点附近**无穷次可导**。像电工电子和信号处理里天天见到的方波脉冲、锯齿波、全波整流信号 $\lvert \sin t \rvert$，连一阶导数都到处折断甚至函数本身都有跳跃，幂级数在它们面前寸步难行。

法国数学家 Fourier 提出了一个极具穿透力的想法：**放弃光滑的多项式 $1, x, x^2, \dots$，改用不同频率的正弦波和余弦波 $1, \cos nx, \sin nx$ 去叠加，能不能拼出带有棱角甚至断开的周期函数？** 答案是肯定的，而且算系数的办法比求高阶导数还直接——完全照搬三维空间里的**正交向量投影**。

## 一、三角函数系的正交性与 Fourier 系数投影公式

### 1. 把函数当成向量，把定积分当成内积

在三维空间里，标准正交基 $\mathbf{i}, \mathbf{j}, \mathbf{k}$ 两两垂直（点积为 $0$）。要求向量 $\mathbf{v} = c_1 \mathbf{i} + c_2 \mathbf{j} + c_3 \mathbf{k}$ 的系数 $c_1$，只需两边同时点乘 $\mathbf{i}$，$\mathbf{j}$ 和 $\mathbf{k}$ 瞬间全变 $0$，剩下 $c_1 = \frac{\mathbf{v} \cdot \mathbf{i}}{\mathbf{i} \cdot \mathbf{i}}$。

现在把空间换成区间 $[-\pi, \pi]$ 上的函数空间，定义两个函数 $f, g$ 的“内积”为 $\int_{-\pi}^{\pi} f(x)g(x)\,\mathrm{d}x$。用积化和差公式一算就会发现，**三角函数系**

$$
1, \quad \cos x, \quad \sin x, \quad \cos 2x, \quad \sin 2x, \quad \cdots, \quad \cos nx, \quad \sin nx, \quad \cdots
$$

在 $[-\pi, \pi]$（或任意长度为 $2\pi$ 的区间 $[c, c+2\pi]$）上满足**正交关系**：任意挑两个**不同**的函数相乘积分，结果全等于 $0$！

$$
\begin{aligned}
\int_{-\pi}^{\pi} 1 \cdot \cos nx\,\mathrm{d}x &= 0, \qquad \int_{-\pi}^{\pi} 1 \cdot \sin nx\,\mathrm{d}x = 0 \quad (n \ge 1), \\
\int_{-\pi}^{\pi} \cos mx \cos nx\,\mathrm{d}x &= 0 \ (m \ne n), \quad \int_{-\pi}^{\pi} \sin mx \sin nx\,\mathrm{d}x = 0 \ (m \ne n), \\
\int_{-\pi}^{\pi} \cos mx \sin nx\,\mathrm{d}x &= 0 \ (\forall m, n \ge 1).
\end{aligned}
$$

而同一个基函数跟自己相乘积分（相当于向量模长的平方），结果分别是：

$$
\int_{-\pi}^{\pi} 1^2\,\mathrm{d}x = 2\pi, \qquad \int_{-\pi}^{\pi} \cos^2 nx\,\mathrm{d}x = \pi, \qquad \int_{-\pi}^{\pi} \sin^2 nx\,\mathrm{d}x = \pi \quad (n \ge 1).
$$

### 2. 周期 $2\pi$ 与一般周期 $2l$ 的 Fourier 系数

假设周期为 $2\pi$ 的可积（或绝对可积）函数 $f(x)$ 能写成三角级数：

$$
f(x) \sim \frac{a_0}{2} + \sum_{n=1}^{\infty} \left(a_n \cos nx + b_n \sin nx\right).
$$

（注意常数项故意写成 $\frac{a_0}{2}$，是为了让 $a_0$ 和 $a_n$ 统一成同一个公式，不用记两套系数！）将两边分别乘以 $1, \cos nx, \sin nx$ 在 $[-\pi, \pi]$ 上逐项积分，靠正交性筛掉其余所有项，立刻解出 **Euler-Fourier 系数公式**：

$$
a_n = \frac{1}{\pi} \int_{-\pi}^{\pi} f(x) \cos nx\,\mathrm{d}x \quad (n = 0, 1, 2, \dots), \qquad b_n = \frac{1}{\pi} \int_{-\pi}^{\pi} f(x) \sin nx\,\mathrm{d}x \quad (n = 1, 2, \dots).
$$

这里为什么先写波浪号 $\sim$ 而不写等号 $=$？因为只要 $f(x)$ 可积，积分就能算出 $a_n, b_n$，但排出来的无穷级数收不收敛、收敛的值等不等于 $f(x)$，还得靠后面的收敛定理拍板。

如果函数的周期不是 $2\pi$，而是任意正周期 $T = 2l$（定义在 $[-l, l]$ 上），只需做线性伸缩换元 $t = \frac{\pi x}{l}$（把 $[-l, l]$ 映射到 $[-\pi, \pi]$，$\mathrm{d}t = \frac{\pi}{l}\mathrm{d}x$），立刻推广出**周期 $2l$ 的 Fourier 展开**：

$$
f(x) \sim \frac{a_0}{2} + \sum_{n=1}^{\infty} \left(a_n \cos\frac{n\pi x}{l} + b_n \sin\frac{n\pi x}{l}\right),
$$

$$
a_n = \frac{1}{l} \int_{-l}^{l} f(x) \cos\frac{n\pi x}{l}\,\mathrm{d}x \ (n \ge 0), \qquad b_n = \frac{1}{l} \int_{-l}^{l} f(x) \sin\frac{n\pi x}{l}\,\mathrm{d}x \ (n \ge 1).
$$

---

## 二、奇偶简化与半区间奇延拓、偶延拓

直接算 $[-\pi, \pi]$ 上的积分工作量不小，但如果利用对称性，一半系数直接归零！

**第 1 步**，**偶函数的余弦级数**：若 $f(-x) = f(x)$，则 $f(x)\sin nx$ 是奇函数，对称区间积分为零，故 **$b_n = 0\ (n \ge 1)$**；而 $f(x)\cos nx$ 是偶函数，折半翻倍得

$$
a_n = \frac{2}{\pi} \int_{0}^{\pi} f(x)\cos nx\,\mathrm{d}x \ (n = 0, 1, 2, \dots), \qquad f(x) \sim \frac{a_0}{2} + \sum_{n=1}^{\infty} a_n \cos nx.
$$

**第 2 步**，**奇函数的正弦级数**：若 $f(-x) = -f(x)$，则 $f(x)\cos nx$ 是奇函数，**$a_n = 0\ (n \ge 0$，含 $a_0 = 0$！$)$**；$f(x)\sin nx$ 是偶函数，得

$$
b_n = \frac{2}{\pi} \int_{0}^{\pi} f(x)\sin nx\,\mathrm{d}x \ (n = 1, 2, \dots), \qquad f(x) \sim \sum_{n=1}^{\infty} b_n \sin nx.
$$

### 考场高频操作：在 $[0, \pi]$（或 $[0, l]$）上做奇延拓与偶延拓

题目往往只给你半个区间 $[0, \pi]$ 上的函数（例如 $f(x) = 1 - x^2, x \in [0, \pi]$），要求你“展成正弦级数”或“展成余弦级数”。左半边 $[-\pi, 0)$ 根本没定义，你自己说了算！

| 题目指令 | 你在 $[-\pi, 0)$ 上怎么补画 | 再按 $2\pi$ 周期铺满全轴后的端点表现 | 系数公式（以 $[0,\pi]$ 为例） |
| --- | --- | --- | --- |
| **展成正弦级数** | **奇延拓**：令 $[-\pi,0)$ 上为 $-f(-x)$，原点处强制改定义为 $0$ | 在 $x = k\pi$ 处因为 $\sin(nk\pi) = 0$，**和函数 $S(k\pi)$ 永远等于 $0$**（若 $f(0) \ne 0$ 或 $f(\pi) \ne 0$，延拓后必在端点产生跳跃间断！） | $a_n = 0$，$b_n = \frac{2}{\pi}\int_0^\pi f(x)\sin nx\,\mathrm{d}x$ |
| **展成余弦级数** | **偶延拓**：令 $[-\pi,0)$ 上为 $f(-x)$（关于 $y$ 轴翻折） | 只要原 $f(x)$ 在 $[0,\pi]$ 上连续，翻折并按 $2\pi$ 平移后**在 $x=0$ 和 $x=\pm\pi$ 处天然首尾相接、处处连续**！（无跳跃，收敛更快！） | $b_n = 0$，$a_n = \frac{2}{\pi}\int_0^\pi f(x)\cos nx\,\mathrm{d}x$ |

**表格分部积分防错秘诀**：算 $\int_0^\pi P(x)\cos nx\,\mathrm{d}x$（$P(x)$ 为二次多项式如 $1-x^2$）时，列两列：左边对 $P(x)$ 一路求导到 $0$（$1-x^2 \to -2x \to -2 \to 0$），右边对 $\cos nx$ 一路积分（$\cos nx \to \frac{\sin nx}{n} \to -\frac{\cos nx}{n^2} \to -\frac{\sin nx}{n^3}$），斜向相乘依次配正负号 $+, -, +$：

$$
\int_0^\pi (1-x^2)\cos nx\,\mathrm{d}x = \left[(1-x^2)\frac{\sin nx}{n} - (-2x)\left(-\frac{\cos nx}{n^2}\right) + (-2)\left(-\frac{\sin nx}{n^3}\right)\right]_0^\pi.
$$

因为 $\sin n\pi = \sin 0 = 0$，头尾两项代入上下限瞬间全灭，只剩中间一项 $-\frac{2\pi \cos n\pi}{n^2} = \frac{2\pi (-1)^{n+1}}{n^2}$，十秒钟零失误！**千万别忘单独算 $a_0$**（因为 $n=0$ 不能除以 $n^2$）！

---

## 三、Dirichlet 收敛定理：间断点均值与反求数项级数和

什么时候可以把波浪号 $\sim$ 改成真正的等号？北航教材与课件通过 Dirichlet 核积分 $S_m(x) = \frac{1}{\pi}\int_0^\pi [f(x+u)+f(x-u)] \frac{\sin(m + 1/2)u}{2\sin(u/2)}\,\mathrm{d}u$ 与 **Riemann-Lebesgue 引理**（可积函数乘高频正余弦积分趋于 $0$：$\lim_{\lambda\to+\infty}\int_a^b f(x)\sin\lambda x\,\mathrm{d}x = 0$，从而 Fourier 系数必趋于零 $a_n \to 0, b_n \to 0$），严格证出了全章最核心的定理：

### 1. Dirichlet 收敛定理

设 $f(x)$ 是以 $2\pi$（或 $2l$）为周期的可积函数，若它在 $[-\pi, \pi]$ 上**按段光滑**（即只有有限个第一类间断点，且除有限个点外导数存在且分段连续/有单侧导数），则 $f(x)$ 的 Fourier 级数在 $\mathbb{R}$ 上处处收敛，其和函数 $S(x)$ 精确等于：

$$
S(x) = \begin{cases} f(x), & \text{当 } x \text{ 是周期函数 } F(x) \text{ 的连续点时}, \\[6pt] \dfrac{f(x^-) + f(x^+)}{2}, & \text{当 } x \text{ 是 } F(x) \text{ 的跳跃间断点时}. \end{cases}
$$

**特别注意区间端点的拼接公式**！如果题目只给了 $f(x)$ 在 $[-\pi, \pi)$（或 $[0, 2\pi)$）上的表达式，你把它按周期 $2\pi$ 向左右平移拼成全轴周期函数 $F(x)$ 后，在拼缝 $x = \pm\pi$ 处，左边贴过来的是区间右端极限 $f(\pi^-)$，右边贴过来的是下一个周期左端平移过来的极限 $f(-\pi^+)$！因此**端点处和函数的值是首尾单侧极限的平均**：

$$
S(\pm\pi) = \frac{f(-\pi^+) + f(\pi^-)}{2}.
$$

做“求 $S(x_0)$”的选择填空题（如求 $S(5\pi)$ 或 $S(6)$）时，**根本不用算半个积分求 $a_n, b_n$**！直接走三步：

1. 把延拓后的周期波形 $F(x)$ 草图画出来（两个周期就够）；
2. 用周期 $2\pi$ 把待求点拉回主区间 $[-\pi, \pi]$（如 $5\pi = 2\times 2\pi + \pi \implies S(5\pi) = S(\pi)$；$6 \in (\pi, 3\pi)$ 减去 $2\pi$ 得 $6 - 2\pi \in (-\pi, 0)$）；
3. 看拉回来的点是连续点（直接代函数式）还是跳跃点（算左右极限取平均），15 秒拿满分！

### 2. 压轴杀手锏：代入特殊点反求数项级数的精确和

一旦写出了 $S(x) = \frac{a_0}{2} + \sum_{n=1}^{\infty}(a_n\cos nx + b_n\sin nx)$，选一个特殊角（最常选 $x = 0$、$x = \pi$ 或 $x = \frac{\pi}{2}$，让 $\cos nx$ 变成 $1$ 或 $(-1)^n$，$\sin(2k-1)\frac{\pi}{2}$ 变成 $(-1)^{k-1}$），就能反推出一大批用幂级数根本算不出来的 $p$-级数精确和！

用课件最经典的例子 $f(x) = \lvert x \rvert\ (x \in [-\pi, \pi])$ 走通整条链：

- 偶函数，$b_n = 0$；$a_0 = \frac{2}{\pi}\int_0^\pi x\,\mathrm{d}x = \pi$；
- $a_n = \frac{2}{\pi}\int_0^\pi x\cos nx\,\mathrm{d}x = \frac{2}{n^2 \pi}[(-1)^n - 1]$：偶数项为 $0$，奇数项 $n = 2k-1$ 为 $-\frac{4}{(2k-1)^2 \pi}$。
- 按 $2\pi$ 周期延拓后是连续的三角折线波，在 $[-\pi, \pi]$ 上处处连续，由 Dirichlet 定理处处收敛于 $\lvert x \rvert$：

$$
\lvert x \rvert = \frac{\pi}{2} - \frac{4}{\pi} \sum_{k=1}^{\infty} \frac{\cos(2k-1)x}{(2k-1)^2}, \quad x \in [-\pi, \pi].
$$

现在令 **$x = 0$**（此时 $\lvert 0 \rvert = 0$，$\cos 0 = 1$），当场解出奇数平方倒数和 $\sigma_1$：

$$
0 = \frac{\pi}{2} - \frac{4}{\pi} \sum_{k=1}^{\infty} \frac{1}{(2k-1)^2} \implies \sigma_1 = \sum_{k=1}^{\infty} \frac{1}{(2k-1)^2} = 1 + \frac{1}{3^2} + \frac{1}{5^2} + \cdots = \frac{\pi^2}{8}!
$$

顺藤摸瓜求全平方倒数和 $\sigma = \sum_{n=1}^{\infty} \frac{1}{n^2}$（Euler 巴塞尔问题）：因为各项皆正（绝对收敛可合法重排拆组），把 $\sigma$ 拆成奇数项和 $\sigma_1$ 加偶数项和 $\sigma_2$：

$$
\sigma_2 = \sum_{k=1}^{\infty} \frac{1}{(2k)^2} = \frac{1}{4} \sum_{k=1}^{\infty} \frac{1}{k^2} = \frac{1}{4}\sigma \implies \sigma = \sigma_1 + \frac{1}{4}\sigma \implies \frac{3}{4}\sigma = \frac{\pi^2}{8} \implies \sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6}!
$$

进而偶数项和 $\sigma_2 = \frac{\pi^2}{24}$，交错平方倒数和 $\sigma_3 = \sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{n^2} = \sigma_1 - \sigma_2 = \frac{\pi^2}{12}$！一套连招把四个经典级数和全部打穿。

---

## 四、Parseval 等式与逐项积分、微分性质

### 1. Parseval 等式（能量守恒定理）

还记得开头我们把 Fourier 展开看成正交基投影吗？三维空间里向量模长的平方等于各正交分量平方和（勾股定理 $\lVert \mathbf{v} \rVert^2 = c_1^2 + c_2^2 + c_3^2$）。在无穷维函数空间里，只要 $f(x)$ 在 $[-\pi, \pi]$ 上平方可积（如分段连续有界），它的总能量（平方积分）也丝毫不差地等于所有谐波分量的平方和——这就是 **Parseval 等式**（闭合性方程）：

$$
\frac{1}{\pi} \int_{-\pi}^{\pi} [f(x)]^2\,\mathrm{d}x = \frac{a_0^2}{2} + \sum_{n=1}^{\infty} \left(a_n^2 + b_n^2\right)
$$

（周期为 $2l$ 时把左端 $\frac{1}{\pi}\int_{-\pi}^\pi$ 换成 $\frac{1}{l}\int_{-l}^l$ 即可；它的左端大于等于右端有限项部分和的不等式称为 **Bessel 不等式**）。

**什么时候祭出 Parseval 等式？** 当你算出的 Fourier 系数是 $\frac{1}{n^2}$，而题目却让你求**偶次高幂和 $\sum_{n=1}^{\infty} \frac{1}{n^4}$** 时！刚才我们对 $f(x) = \lvert x \rvert$ 算出 $a_0 = \pi$，$a_{2k-1} = -\frac{4}{(2k-1)^2 \pi}$，直接套 Parseval 等式：

$$
\frac{1}{\pi}\int_{-\pi}^{\pi} x^2\,\mathrm{d}x = \frac{\pi^2}{2} + \sum_{k=1}^{\infty} \frac{16}{(2k-1)^4 \pi^2} \implies \frac{2\pi^2}{3} - \frac{\pi^2}{2} = \frac{16}{\pi^2}\sum_{k=1}^{\infty} \frac{1}{(2k-1)^4} \implies \sum_{k=1}^{\infty} \frac{1}{(2k-1)^4} = \frac{\pi^4}{96},
$$

再用 $1 - \frac{1}{2^4} = \frac{15}{16}$ 一除，立刻算出 $\sum_{n=1}^{\infty} \frac{1}{n^4} = \frac{\pi^4}{90}$！

### 2. Fourier 级数的逐项积分与逐项微分（进阶核心结论）

对比北航《工科数学分析进阶》课件中的两条分析性质，你会发现积分和微分对 Fourier 级数的态度截然相反：

- **逐项积分极其宽容**：只要 $f(x)$ 在 $[-\pi, \pi]$ 上可积（哪怕它的 Fourier 级数本身不收敛！），都可以对 $f(x) \sim \frac{a_0}{2} + \sum(a_n\cos nx + b_n\sin nx)$ 在 $[c, x] \subset [-\pi, \pi]$ 上直接逐项积分，所得级数必一致收敛于 $\int_c^x f(t)\,\mathrm{d}t$。由此还送给我们一个推论：**若三角级数是某个可积函数的 Fourier 级数，则 $\sum_{n=1}^{\infty} \frac{b_n}{n}$ 必收敛**！（因此 $\sum_{n=2}^{\infty} \frac{\sin nx}{\ln n}$ 虽然处处收敛，但因 $\sum \frac{1}{n\ln n}$ 发散，它绝不是任何可积函数的 Fourier 级数！）
- **逐项微分极其苛刻**：不仅要求 $f(x)$ 在 $[-\pi, \pi]$ 上连续、分段可微（$f'$ 可积），还**硬性要求首尾周期无缝衔接：$f(-\pi) = f(\pi)$**！一旦 $f(-\pi) \ne f(\pi)$（例如 $[-\pi, \pi)$ 上的锯齿波 $f(x) = x = 2\sum \frac{(-1)^{n+1}}{n}\sin nx$），周期延拓在 $\pm\pi$ 有跳变，强行逐项求导得到 $2\sum (-1)^{n+1}\cos nx$，连必要条件通项趋零都不满足，彻底发散！

---

**思考与小练 1（不求系数秒杀延拓和函数真题）**：已知定义在 $(-\infty, +\infty)$ 上的周期函数 $f(x)$ 的 Fourier 级数展开式为纯正弦级数 $\sum_{n=1}^{\infty} b_n \sin nx$，记和函数为 $S(x)$。若当 $0 \le x < \pi$ 时 $f(x) = x$，求 $S(\pi) \cdot S\!\left(\frac{\pi}{2}\right)$ 的值。（2023 春期中真题选择题第 4 题，提示：既然展开式只含 $\sin nx$，说明周期与奇偶性如何？）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：级数 $\sum_{n=1}^{\infty} b_n \sin nx$ 的每一项都是以 $2\pi$ 为周期的奇函数，且把 $x = \pi$ 直接代进 $\sin(n\pi)$ 每一项全等于 $0$！连延拓图都不用细画就能出结果，但我们把两种视角都核对一遍。

**完整解答**：

1. **直接代入视角**：在 $x = \pi$ 处，级数的每一项 $b_n \sin(n\pi) = 0$，故部分和 $S_N(\pi) \equiv 0$，极限必有 **$S(\pi) = 0$**。
2. **Dirichlet 收敛定理视角**：展开式为纯正弦级数，说明周期函数 $f(x)$ 是以 $2\pi$ 为周期的奇函数。在 $(0, \pi)$ 上 $f(x) = x$，故在 $(-\pi, 0)$ 上 $f(x) = -f(-x) = x$。
   - 在 $x = \frac{\pi}{2} \in (0, \pi)$ 处，$f(x)$ 连续且可导，由 Dirichlet 收敛定理得 $S\!\left(\frac{\pi}{2}\right) = f\!\left(\frac{\pi}{2}\right) = \frac{\pi}{2}$；
   - 在端点 $x = \pi$ 处，左极限 $f(\pi^-) = \pi$，右极限由周期性等于 $f(-\pi^+) = -\pi$，故 $S(\pi) = \frac{\pi + (-\pi)}{2} = 0$。
   因此 $S(\pi) \cdot S\!\left(\frac{\pi}{2}\right) = 0 \times \frac{\pi}{2} = 0$（选 A）。

**易错提醒**：千万不要看到“当 $0 \le x < \pi$ 时 $f(x) = x$”就误以为 $S(\pi) = \pi$！任何正弦级数 $\sum b_n \sin\frac{n\pi x}{l}$ 在所有半周期节点 $x = kl\ (k \in \mathbb{Z})$ 处的和函数值**恒等于 $0$**。

</details>

**思考与小练 2（半区间余弦延拓与级数求和完整大题）**：将函数 $f(x) = 1 - x^2\ (0 \le x \le \pi)$ 展成余弦级数，指出和函数在 $[0, \pi]$ 上是否处处等于 $f(x)$，并由此求出 $\sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{n^2}$ 与 $\sum_{n=1}^{\infty} \frac{1}{n^2}$ 的和。（融合 2024 春期中真题第 二.2 题与作业核心题）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：要求展成余弦级数，需将 $f(x)$ 在 $[-\pi, 0)$ 上作**偶延拓** $F(x) = 1 - x^2$，再作周期 $2\pi$ 延拓。注意偶延拓后在 $[-\pi, \pi]$ 上 $F(-\pi) = 1 - \pi^2 = F(\pi)$，首尾完全连续！先单独算 $a_0$，再用表格分部积分算 $a_n$，最后代 $x = 0$ 和 $x = \pi$ 反求两个数项级数和。

**完整解答**：

**第 1 步**，**偶延拓与系数计算**：将 $f(x)$ 偶延拓至 $[-\pi, \pi]$ 再按 $2\pi$ 周期延拓为 $F(x)$，则 $b_n = 0\ (n \ge 1)$。

- 计算 $a_0$：

$$
a_0 = \frac{2}{\pi} \int_{0}^{\pi} (1 - x^2)\,\mathrm{d}x = \frac{2}{\pi}\left(x - \frac{x^3}{3}\right)\Bigg|_{0}^{\pi} = 2 - \frac{2\pi^2}{3}.
$$

- 计算 $a_n\ (n \ge 1)$：

$$
\begin{aligned}
a_n &= \frac{2}{\pi} \int_{0}^{\pi} (1 - x^2)\cos nx\,\mathrm{d}x = \frac{2}{\pi}\left[(1-x^2)\frac{\sin nx}{n}\Bigg|_{0}^{\pi} + \frac{2}{n}\int_{0}^{\pi} x \sin nx\,\mathrm{d}x\right] \\
&= \frac{4}{n\pi}\left[-x\frac{\cos nx}{n}\Bigg|_{0}^{\pi} + \frac{1}{n}\int_{0}^{\pi} \cos nx\,\mathrm{d}x\right] = \frac{4}{n\pi}\left(-\frac{\pi (-1)^n}{n} + 0\right) = \frac{4(-1)^{n-1}}{n^2}.
\end{aligned}
$$

**第 2 步**，**验证处处相等**：由于偶延拓后的周期函数 $F(x)$ 在 $\mathbb{R}$ 上处处连续（特别地，$F(-\pi^+) = 1 - \pi^2 = F(\pi^-)$）且分段光滑，由 Dirichlet 收敛定理，其 Fourier 级数在 $[0, \pi]$（含两端点 $0$ 和 $\pi$！）上处处收敛于 $f(x)$：

$$
1 - x^2 = 1 - \frac{\pi^2}{3} + 4 \sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{n^2} \cos nx, \quad x \in [0, \pi].
$$

**第 3 步**，**代入特殊点求和**：

- 令 **$x = 0$**（$\cos 0 = 1$）：$1 = 1 - \frac{\pi^2}{3} + 4\sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{n^2} \implies \sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{n^2} = \frac{\pi^2}{12}$；
- 令 **$x = \pi$**（$\cos n\pi = (-1)^n$，与 $(-1)^{n-1}$ 相乘得 $-1$）：

$$
1 - \pi^2 = 1 - \frac{\pi^2}{3} - 4 \sum_{n=1}^{\infty} \frac{1}{n^2} \implies 4 \sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{2\pi^2}{3} \implies \sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6}.
$$

**易错提醒**：写余弦级数时最常犯的笔误是把常数项写成 $a_0$ 而不是 $\frac{a_0}{2}$！记住 $a_0 = 2 - \frac{2\pi^2}{3}$，代进展开式首项必须除以 $2$ 变成 $1 - \frac{\pi^2}{3}$，验算技巧就是看 $x=0$ 时左右常数 $1$ 能不能刚好消掉。

</details>

**思考与小练 3（周期 $2l$ 展开与 Parseval 等式联动题）**：设周期为 $2$ 的函数 $f(x)$ 在 $[-1, 1)$ 上定义为 $f(x) = x$。(1) 写出 $f(x)$ 的 Fourier 级数及其和函数 $S(x)$ 在 $[-1, 1]$ 上的表达式；(2) 利用 Parseval 等式验证 $\sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6}$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：这里周期 $2l = 2$，半周期 **$l = 1$**，基函数角频率是 $\frac{n\pi x}{l} = n\pi x$！$f(x) = x$ 在 $[-1, 1)$ 上是奇函数，故 $a_n = 0$，只需算 $b_n$。注意端点 $x = \pm 1$ 处发生跳跃（从 $1$ 跳到 $-1$），写 $S(x)$ 必须把 $x = \pm 1$ 单独拎出来写 $0$！

**完整解答**：

**第 1 步**，**求周期为 $2$（$l = 1$）的 Fourier 级数**：因 $f(x) = x$ 在 $(-1, 1)$ 上为奇函数，故 $a_n = 0\ (n \ge 0)$；对 $n \ge 1$：

$$
\begin{aligned}
b_n &= \frac{2}{1} \int_{0}^{1} x \sin(n\pi x)\,\mathrm{d}x = 2\left[-\frac{x \cos(n\pi x)}{n\pi}\Bigg|_{0}^{1} + \frac{1}{n\pi}\int_{0}^{1} \cos(n\pi x)\,\mathrm{d}x\right] \\
&= 2\left(-\frac{(-1)^n}{n\pi} + 0\right) = \frac{2(-1)^{n+1}}{n\pi}.
\end{aligned}
$$

故 $f(x) \sim \frac{2}{\pi} \sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n} \sin(n\pi x)$。
由 Dirichlet 收敛定理：在 $(-1, 1)$ 内连续，$S(x) = x$；在端点 $x = \pm 1$ 处，$S(\pm 1) = \frac{f(-1^+) + f(1^-)}{2} = \frac{-1 + 1}{2} = 0$。即在 $[-1, 1]$ 上：

$$
S(x) = \begin{cases} x, & -1 < x < 1, \\ 0, & x = \pm 1. \end{cases}
$$

**第 2 步**，**应用周期 $2l$ 的 Parseval 等式**：因 $l = 1$，$a_n = 0$，$b_n^2 = \frac{4}{n^2 \pi^2}$，代入 $\frac{1}{l}\int_{-l}^{l} [f(x)]^2\,\mathrm{d}x = \frac{a_0^2}{2} + \sum_{n=1}^{\infty}(a_n^2 + b_n^2)$：

$$
\frac{1}{1} \int_{-1}^{1} x^2\,\mathrm{d}x = \sum_{n=1}^{\infty} \frac{4}{n^2 \pi^2} \implies \frac{2}{3} = \frac{4}{\pi^2} \sum_{n=1}^{\infty} \frac{1}{n^2} \implies \sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6}.
$$

**易错提醒**：周期为 $2l$ 时，三角函数里面一定带着 $\pi$：$\sin\frac{n\pi x}{l}$，而积分号外面的系数是 $\frac{1}{l}$（偶/奇折半后是 $\frac{2}{l}$），**外面没有 $\pi$**！很多人把外面误写成 $\frac{2}{\pi l}$ 导致整道题系数全错。

</details>
