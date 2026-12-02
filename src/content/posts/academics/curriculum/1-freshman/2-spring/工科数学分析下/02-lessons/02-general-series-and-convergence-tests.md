---
title: "第 2 讲：一般项级数、绝对收敛与条件收敛"
description: "拆解正负抵消带来的收敛新机制，讲清 Cauchy 收敛原理、绝对收敛与 Riemann 重排定理，攻克 Leibniz 判别法漏判单调的陷阱以及 Dirichlet、Abel 判别法。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

第 1 讲里，正项级数因为各项非负，部分和 $S_n$ 单调递增，只要上面有盖子就一定收敛。可一旦级数里的项**有正有负**（称为**一般项级数**或任意项级数），部分和就像一个忽进忽退的行人，单调性彻底没了，第 1 讲的比较、比值、根值、积分判别法全都不能直接往上套。

更奇妙的是：**正负抵消**能把原本加到无穷大的量拉回有限值。比如 $\sum_{n=1}^{\infty} \frac{1}{n}$ 发散，但只要每隔一项变个号，变成 $1 - \frac{1}{2} + \frac{1}{3} - \frac{1}{4} + \cdots$，它居然收敛到了 $\ln 2$！这一讲我们就来搞清楚：怎么判断这种靠“内部抵消”维持的收敛？它和真正的“体量小”收敛有什么本质差别？

## 一、Cauchy 收敛原理与绝对收敛、条件收敛

### 1. Cauchy 收敛原理：不用猜极限值，看尾巴能不能攥紧

既然一般项级数的部分和 $\{S_n\}$ 不再单调，最底层的判据就回到了上册数列的 Cauchy 收敛准则：$S_n$ 收敛当且仅当足够靠后的任意两项之差 $\lvert S_m - S_n \rvert$ 任意小。把 $S_m - S_n$ 展开成中间那一段项的和，就是**级数的 Cauchy 收敛原理**：

级数 $\sum_{n=1}^{\infty} a_n$ 收敛 $\iff$ 对任意 $\varepsilon > 0$，存在正整数 $N$，使得对一切 $m > n > N$（等价地，对一切 $n > N$ 和任意正整数 $p \ge 1$），都有

$$
\left\lvert \sum_{k=n+1}^{m} a_k \right\rvert = \lvert a_{n+1} + a_{n+2} + \cdots + a_{n+p} \rvert < \varepsilon.
$$

注意这里的**任意 $p$**！只保证固定步长（比如 $p=1$ 即 $\lvert a_{n+1}\rvert \to 0$，甚至任意固定 $p$ 使 $a_{n+1}+\cdots+a_{n+p} \to 0$）都推不出收敛——调和级数对任意固定的 $p$ 都有 $\frac{1}{n+1}+\cdots+\frac{1}{n+p} \le \frac{p}{n} \to 0$，可一旦取 $p = n$，这一段和

$$
\frac{1}{n+1} + \frac{1}{n+2} + \cdots + \frac{1}{2n} \ge n \cdot \frac{1}{2n} = \frac{1}{2},
$$

永远压不进 $\varepsilon = \frac{1}{2}$ 以内，这就用 Cauchy 原理两行证出了调和级数发散。

### 2. 绝对收敛 vs 条件收敛：为什么重排顺序会改写答案

面对有正有负的 $\sum a_n$，最自然的想法是先给每一项套上绝对值，造出正项级数 $\sum \lvert a_n \rvert$。由三角不等式：

$$
\left\lvert \sum_{k=n+1}^{m} a_k \right\rvert \le \sum_{k=n+1}^{m} \lvert a_k \rvert.
$$

如果右边的正项级数 $\sum \lvert a_n \rvert$ 收敛，右边的尾和小于 $\varepsilon$，左边的尾和自然也小于 $\varepsilon$！这就是定理：**绝对收敛必收敛**。据此我们把所有收敛级数分成两个等级：

- **绝对收敛**：$\sum \lvert a_n \rvert$ 收敛（从而 $\sum a_n$ 也收敛）。它是靠每一项本身足够小硬实力收敛的，不依赖正负抵消。
- **条件收敛**：$\sum a_n$ 收敛，但 $\sum \lvert a_n \rvert$ 发散（如 $\sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{n}$）。它是靠正项和负项小心翼翼地相互抵消才勉强收敛的。

为什么要花大力气区分这两者？因为它们的代数稳定性天差地别：

1. **正部与负部剖析**：把 $a_n$ 拆成正项部分 $a_n^+ = \frac{\lvert a_n \rvert + a_n}{2} \ge 0$ 与负项部分 $a_n^- = \frac{\lvert a_n \rvert - a_n}{2} \ge 0$。
   - 若 $\sum a_n$ **绝对收敛**，则正项仓库 $\sum a_n^+$ 和负项仓库 $\sum a_n^-$ 都有限；**任意打乱重排各项次序**，所得级数依然绝对收敛且**和永远不变**（甚至两个绝对收敛级数还能做 Cauchy 乘积相乘）。
   - 若 $\sum a_n$ **条件收敛**，则正项仓库 $\sum a_n^+ = +\infty$，负项仓库 $\sum a_n^- = +\infty$！两个无穷大的仓库对冲出一个有限数，一旦你调整取货比例，结果想要多少就能凑出多少！
2. **Riemann 重排定理（直观图景）**：设 $\sum a_n$ 条件收敛，任给一个你想要的目标实数 $L$（哪怕是 $10000$，甚至是 $+\infty$），我都能只调整 $\sum a_n$ 各项的排列顺序，让新级数精确收敛到 $L$！做法非常直白：先按顺序不断从正项仓库拿正项累加，因为正项和是 $+\infty$，总能刚好跨过 $L$；一旦超过 $L$，立刻改从负项仓库拿第一项往回拉到 $L$ 下方；再拿正项跨过 $L$，再拿负项拉回……因为原通项 $a_n \to 0$，每次跨过 $L$ 的超调量趋于 $0$，部分和就被死死钉在了 $L$ 上！

---

## 二、Leibniz 判别法与最隐蔽的“伪单调”陷阱

最简单的一般项级数是正负严格交替的**交错级数**：$\sum_{n=1}^{\infty} (-1)^{n-1} u_n = u_1 - u_2 + u_3 - u_4 + \cdots$（其中 $u_n > 0$）。

**Leibniz 判别法**：若正数列 $\{u_n\}$ 满足两条：

1. **单调递减**：$u_n \ge u_{n+1}$（对充分大的 $n$ 成立即可）；
2. **趋于零**：$\lim_{n\to\infty} u_n = 0$；

则交错级数 $\sum_{n=1}^{\infty} (-1)^{n-1} u_n$ 必收敛，且余项绝对值不超过被截断后的第一项：$\lvert S - S_n \rvert \le u_{n+1}$。

几何上为什么这么稳？在数轴上画点：$S_1 = u_1$；减去 $u_2$ 后向左退到 $S_2$，因 $u_2 \le u_1$ 退不到 $0$ 左边；加上 $u_3 \le u_2$ 向右进到 $S_3$，又超不过 $S_1$……偶数部分和 $S_{2k}$ 单调递增，奇数部分和 $S_{2k-1}$ 单调递减，两者构成一串越缩越窄的闭区间套 $[S_{2k}, S_{2k-1}]$，宽度 $u_{2k} \to 0$，必定夹住唯一的和 $S$！

### 高频大坑：交错级数绝不能直接等价无穷小替换

在正项级数里习惯了 $\ln(1+x) \sim x$ 的同学，到了交错级数十有八九会掉进这个坑。看下面这个反例：

判别级数 $\sum_{n=2}^{\infty} \ln\left(1 + \frac{(-1)^n}{\sqrt{n}}\right)$ 的敛散性。
如果你随手写“因为 $\ln\left(1 + \frac{(-1)^n}{\sqrt{n}}\right) \sim \frac{(-1)^n}{\sqrt{n}}$，而后者由 Leibniz 判别法收敛，故原级数收敛”，**直接零分**！
把对数用二阶 Taylor 公式真实展开看看里面藏着什么：

$$
\ln\left(1 + \frac{(-1)^n}{\sqrt{n}}\right) = \frac{(-1)^n}{\sqrt{n}} - \frac{1}{2n} + O\!\left(\frac{1}{n^{3/2}}\right).
$$

看到了吗？一阶项 $\sum \frac{(-1)^n}{\sqrt{n}}$ 确实条件收敛，三阶余项 $\sum O(n^{-3/2})$ 绝对收敛，但二阶项平方把 $(-1)^n$ 吃掉了，露出了一个**恒负的发散调和级数 $-\sum \frac{1}{2n}$**！“收敛 + 发散 + 收敛 = **必发散**”！

**铁律**：处理带 $(-1)^n$ 的复杂通项，若不能直接证明 $u_n$ 单调递减（比如 $u_n = \frac{1}{\sqrt{n} + (-1)^n}$ 上下抖动根本不单调），**严禁等价替换**，必须用 **Taylor 公式展开（或分子分母有理化拆项）**，一直展到余项绝对收敛（如 $O(n^{-p}), p > 1$）为止，逐项定敛散！

---

## 三、Dirichlet 判别法与 Abel 判别法：分部求和的威力

当符号变化不是一正一负交替，而是像 $\sin n$、$\cos(2n)$ 这样按周期振荡时，Leibniz 判别法就管不着了。这时我们要搬出整章威力最大的武器：**分部求和公式（Abel 变换）**。

回想一元积分的分部积分 $\int u\,\mathrm{d}v = uv - \int v\,\mathrm{d}u$：如果 $\cos x$ 本身振荡不收敛，但它的原函数 $\sin x$ 有界，乘上一个单调趋于 $0$ 的 $\frac{1}{x}$，积分 $\int_1^{+\infty} \frac{\cos x}{x}\,\mathrm{d}x$ 就能收敛。离散级数完全一样！

设级数为 $\sum_{k=1}^{\infty} a_k b_k$，记 $A_n = \sum_{k=1}^{n} a_k$ 为 $\{a_k\}$ 的部分和（则 $a_k = A_k - A_{k-1}$，$A_0 = 0$）。把一段和拆开重排：

$$
\sum_{k=n+1}^{m} a_k b_k = \sum_{k=n+1}^{m} (A_k - A_{k-1}) b_k = A_m b_m - A_n b_{n+1} + \sum_{k=n+1}^{m-1} A_k (b_k - b_{k+1}).
$$

只要 $A_k$ 被关在常数笼子里（$\lvert A_k \rvert \le M$），而 $b_k$ 单调（使 $b_k - b_{k+1}$ 同号，求和能裂项相消成 $b_{n+1} - b_m$），右端整串就能被 $2M(b_{n+1}+b_m)$ 控制住！由此导出两大判别法：

| 判别法 | 对振荡因子 $\{a_n\}$ 的要求 | 对调节因子 $\{b_n\}$ 的要求 | 典型长相与适用场景 |
| --- | --- | --- | --- |
| **Dirichlet 判别法** | 部分和 $A_n = \sum_{k=1}^n a_k$ **有界** | $\{b_n\}$ **单调**且 $\lim_{n\to\infty} b_n = 0$ | $\sum \frac{\sin nx}{n^p}\ (p>0)$、$\sum \frac{\cos(2n)\ln n}{n}$ |
| **Abel 判别法** | 级数 $\sum_{n=1}^{\infty} a_n$ **收敛** | $\{b_n\}$ **单调且有界**（不必趋于 $0$！） | 在已知收敛级数上多乘了 $\arctan n$、$\left(1+\frac{1}{n}\right)^n$ 等单调有界因子 |

### 考场必背积化和差部分和有界公式

用 Dirichlet 判别法时，怎么证明 $\sum_{k=1}^{n} \sin kx$ 或 $\sum_{k=1}^{n} \cos kx$ 有界？千万别在考场上现推，记住乘以 $2\sin\frac{x}{2}$ 裂项相消的套路（当 $x \ne 2m\pi$，例如 $x = 1$ 或 $x = 2$ 时，$\sin\frac{x}{2} \ne 0$）：

$$
2\sin\frac{x}{2} \sum_{k=1}^{n} \sin kx = \sum_{k=1}^{n} \left[\cos\left(k-\frac{1}{2}\right)x - \cos\left(k+\frac{1}{2}\right)x\right] = \cos\frac{x}{2} - \cos\left(n+\frac{1}{2}\right)x.
$$

两边取绝对值除以 $2\lvert \sin\frac{x}{2} \rvert$，立刻得到对一切 $n$ 成立的铁板界：

$$
\left\lvert \sum_{k=1}^{n} \sin kx \right\rvert \le \frac{1}{\lvert \sin(x/2) \rvert}, \qquad \left\lvert \sum_{k=1}^{n} \cos kx \right\rvert \le \frac{1}{\lvert \sin(x/2) \rvert} \quad (x \ne 2m\pi).
$$

---

## 四、绝对收敛 vs 条件收敛标准四步法

北航期中期末每年必有一道 10 分大题：“讨论某级数的敛散性，若收敛，指出是绝对收敛还是条件收敛。”固定按这四步写卷面，一分不丢：

1. **第 1 步（先套绝对值查绝对收敛）**：写出 $\sum \lvert a_n \rvert$。若含 $\lvert \sin n \rvert$、$\lvert \cos(2n) \rvert$，记住降幂放缩技巧：$\lvert \cos(2n) \rvert \ge \cos^2(2n) = \frac{1 + \cos(4n)}{2}$！拆成常数项主部 $\frac{1}{2}$ 加一个可用 Dirichlet 判收敛的振荡尾项，从而证出 $\sum \lvert a_n \rvert$ 发散。
2. **第 2 步（若绝对值级数收敛）**：直接下结论“原级数**绝对收敛**”，全题结束。
3. **第 3 步（若绝对值级数发散，回头查原级数）**：
   - 若是交错级数，拆项或求导验证 $u_n$ 在 $n$ 充分大时单调递减且趋于 $0$（例如 $f(x) = \frac{\ln x}{x}$ 的导数 $f'(x) = \frac{1-\ln x}{x^2} < 0$ 当 $x > e$，故 $n \ge 3$ 单调递减），套 **Leibniz 判别法**；
   - 若含 $\sin n, \cos(2n)$，套 **Dirichlet 判别法**；若多挂了一个 $\arctan(5+n)$ 等单调有界尾巴，先用 Dirichlet 证主体收敛，再套一次 **Abel 判别法**！
4. **第 4 步（汇总定性）**：若原级数收敛而绝对值级数发散，明确写出“原级数**条件收敛**”。

---

**思考与小练 1（Leibniz 拆项陷阱真题）**：讨论级数 $\sum_{n=2}^{\infty} (-1)^n \frac{\sin\frac{1}{n}}{\ln n}$ 的敛散性；若收敛，指出是绝对收敛还是条件收敛。（2025 春期中真题第 二.1 题，提示：注意检查 $\frac{\sin(1/x)}{\ln x}$ 的单调性！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先加绝对值看 $\sum \frac{\sin(1/n)}{\ln n}$，等价于 $\frac{1}{n \ln n}$，由积分判别法知发散，排除绝对收敛。再看原交错级数：很多同学漏证单调性，这里其实非常友好——当 $n \ge 2$ 时，$\frac{1}{n} \in (0, \frac{\pi}{2})$，$\sin\frac{1}{n}$ 正且严格单调递减，$\frac{1}{\ln n}$ 也正且严格单调递减，两个正的单调递减数列相乘必然单调递减！

**完整解答**：

**第 1 步**，**考察绝对值级数**：当 $n \ge 2$ 时，$\sin\frac{1}{n} > 0$。由于

$$
\lim_{n\to\infty} \frac{\frac{\sin(1/n)}{\ln n}}{\frac{1}{n \ln n}} = \lim_{n\to\infty} \frac{\sin(1/n)}{1/n} = 1,
$$

而广义 $p$-级数 $\sum_{n=2}^{\infty} \frac{1}{n \ln n}$（$p = 1$）由积分判别法知发散，故由比较判别法的极限形式知绝对值级数 $\sum_{n=2}^{\infty} \left\lvert (-1)^n \frac{\sin(1/n)}{\ln n} \right\rvert$ **发散**。

**第 2 步**，**考察原交错级数**：记 $u_n = \frac{\sin(1/n)}{\ln n} > 0\ (n \ge 2)$。

- 极限：$\lim_{n\to\infty} u_n = 0$；
- 单调性：当 $n \ge 2$ 时，$0 < \frac{1}{n+1} < \frac{1}{n} < \frac{\pi}{2}$，故 $0 < \sin\frac{1}{n+1} < \sin\frac{1}{n}$；同时 $0 < \ln n < \ln(n+1)$。两式结合得 $u_{n+1} < u_n$，即 $\{u_n\}$ 严格单调递减。

由 Leibniz 判别法知，原级数收敛。

**第 3 步**，**结论**：原级数**条件收敛**。

**易错提醒**：卷面上如果只写“$\lim u_n = 0$，由 Leibniz 知收敛”而不写单调递减的理由，期中阅卷必扣步骤分！遇到两个正的单调递减因子相乘直接说明即可；若是 $\frac{\ln n}{n}$ 这类分子增分母增的式子，则必须求导 $f'(x) = \frac{1-\ln x}{x^2} < 0\ (x > e)$ 写明从 $n \ge 3$ 起单调递减。

</details>

**思考与小练 2（双参数条件收敛范围真题）**：已知级数 $I_1 = \sum_{n=1}^{\infty} (-1)^n \sin\frac{1}{n^p}$ 绝对收敛，级数 $I_2 = \sum_{n=1}^{\infty} (-1)^n \sqrt{n} \ln\left(1 + \frac{1}{n^p}\right)$ 条件收敛，求实数 $p$ 的取值范围。（2022 春期末真题第 七 题，提示：$p \le 0$ 时通项还趋于 $0$ 吗？）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先把 $p \le 0$ 排除掉；当 $p > 0$ 时，$I_1$ 加绝对值后是正项级数，可直接等价替换求 $p$ 下界；$I_2$ 条件收敛包含两层含义——加绝对值后发散（给 $p$ 上界），不加绝对值时满足 Leibniz 条件收敛（再给 $p$ 下界），三者取交集！

**完整解答**：

**(1)** 若 $p \le 0$，当 $p = 0$ 时 $\lvert (-1)^n \sin 1 \rvert = \sin 1 \not\to 0$；当 $p < 0$ 时 $\sqrt{n}\ln(1 + n^{-p}) \to +\infty$，$I_2$ 发散。故必有 $p > 0$。

**(2)** 对 $I_1$：当 $p > 0$ 时，$\frac{1}{n^p} \in (0, 1]$，故 $\left\lvert (-1)^n \sin\frac{1}{n^p} \right\rvert = \sin\frac{1}{n^p} \sim \frac{1}{n^p}\ (n \to \infty)$。由正项级数比较判别法，$I_1$ 绝对收敛 $\iff p > 1$。

**(3)** 对 $I_2$：当 $p > 0$ 时，记 $u_n = \sqrt{n} \ln\left(1 + \frac{1}{n^p}\right) > 0$。

- **先看绝对值级数发散**：$u_n \sim \sqrt{n} \cdot \frac{1}{n^p} = \frac{1}{n^{p - 1/2}}$，要使 $\sum u_n$ 发散，需 $p - \frac{1}{2} \le 1$，即 $p \le \frac{3}{2}$。
- **再看原交错级数收敛**：需 $\lim_{n\to\infty} u_n = 0$，即 $p > \frac{1}{2}$。且当 $p > 1$ 时（结合第 2 步已知 $p > 1$），对函数 $g(x) = x^{1/2}\ln(1 + x^{-p})\ (x \ge 1)$ 求导：

$$
g'(x) = \frac{1}{2\sqrt{x}}\left[\ln(1 + x^{-p}) - \frac{2p x^{-p}}{1 + x^{-p}}\right].
$$

利用不等式 $\ln(1+t) < t\ (t > 0)$，当 $p > 1$ 且 $x$ 充分大（使 $1 + x^{-p} < 2p$，由于 $2p > 2$，对一切 $x \ge 1$ 恒有 $1 + x^{-p} \le 2 < 2p$！）时，括号内小于 $x^{-p}\left(1 - \frac{2p}{1+x^{-p}}\right) < 0$，故 $u_n$ 严格单调递减且趋于 $0$，由 Leibniz 判别法知 $I_2$ 收敛。

**(4)** 综合 $p > 1$ 与 $\frac{1}{2} < p \le \frac{3}{2}$，取交集得 $p$ 的取值范围为 **$1 < p \le \frac{3}{2}$**。

**易错提醒**：边界点 $p = \frac{3}{2}$ 处，$u_n \sim \frac{1}{n}$ 绝对值发散而原级数收敛，正好属于**条件收敛**，千万不要把右端点的等号漏掉！

</details>

**思考与小练 3（Dirichlet + Abel 组合拳压轴真题）**：讨论数项级数 $\sum_{n=1}^{\infty} \frac{n}{n^2+1} \cos(2n) \arctan(5+n)$ 的敛散性；若收敛，判别是绝对收敛还是条件收敛。（2023 春期中真题第 三 题，提示：绝对值用倍角公式降幂，原级数把 $\arctan(5+n)$ 拎出来用 Abel！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：通项里既有振荡的 $\cos(2n)$，又有趋于 $0$ 的 $\frac{n}{n^2+1}$，还挂着一个趋于 $\frac{\pi}{2}$ 的 $\arctan(5+n)$。拆解顺序：套绝对值用 $\lvert \cos(2n) \rvert \ge \cos^2(2n) = \frac{1+\cos(4n)}{2}$ 证绝对发散；去绝对值后先用 Dirichlet 证 $\sum \frac{n}{n^2+1}\cos(2n)$ 收敛，再乘上单调有界的 $\arctan(5+n)$ 用 Abel 收尾！

**完整解答**：

**第 1 步**，**先判别绝对值级数是否发散**：对一切 $n \ge 1$，有 $\arctan(5+n) > \arctan 5 > 0$，且 $\lvert \cos(2n) \rvert \ge \cos^2(2n) = \frac{1 + \cos(4n)}{2}$，于是

$$
\left\lvert \frac{n}{n^2+1} \cos(2n) \arctan(5+n) \right\rvert \ge \frac{\arctan 5}{2} \cdot \frac{n}{n^2+1} + \frac{\arctan 5}{2} \cdot \frac{n \cos(4n)}{n^2+1}.
$$

其中第一项正项级数 $\sum_{n=1}^{\infty} \frac{n}{n^2+1}$ 与调和级数同阶，**发散**；第二项级数 $\sum_{n=1}^{\infty} \frac{n}{n^2+1}\cos(4n)$ 中，部分和 $\left\lvert \sum_{k=1}^n \cos(4k) \right\rvert \le \frac{1}{\lvert \sin 2 \rvert}$ 有界（因 $4 \ne 2m\pi$），且 $b_n = \frac{n}{n^2+1}$ 在 $n \ge 1$ 时单调递减趋于 $0$（导数 $\frac{1-x^2}{(x^2+1)^2} \le 0$），由 Dirichlet 判别法知第二项级数**收敛**。
“发散 + 收敛 = 发散”，故右端级数发散，由比较判别法知原级数**非绝对收敛**。

**第 2 步**，**再判别原级数是否收敛**：

- 先看 $\sum_{n=1}^{\infty} \frac{n}{n^2+1}\cos(2n)$：因 $\left\lvert \sum_{k=1}^n \cos(2k) \right\rvert \le \frac{1}{\lvert \sin 1 \rvert}$ 有界，且 $\frac{n}{n^2+1}$ 单调递减趋于 $0$，由 **Dirichlet 判别法**知该级数收敛；
- 再看因子 $c_n = \arctan(5+n)$：它关于 $n$ 严格单调递增，且满足 $0 < c_n < \frac{\pi}{2}$ 有界。

将已知收敛级数 $\sum \frac{n}{n^2+1}\cos(2n)$ 与单调有界数列 $\{c_n\}$ 相乘，由 **Abel 判别法**知原级数收敛！

**第 3 步**，**结论**：原级数**条件收敛**。

**易错提醒**：2024 春期中第 四 题考了同款变形 $\sum \frac{\sin n \cdot \ln n}{n}\cos\frac{2n}{n^2+1}$，套路一模一样——只要认出“振荡部分和有界 $\times$ 单调趋零 $\times$ 单调有界”，就是 Dirichlet 接 Abel 的满分模板！

</details>
