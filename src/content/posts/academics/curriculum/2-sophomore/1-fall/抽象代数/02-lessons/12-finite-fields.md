---
title: "第 12 讲：有限域存在唯一性、本原多项式与手算构造"
description: "完整证明有限域阶必为素数幂且同构唯一、乘法群必循环、Frobenius 自同构与子域格定理，并手算构造 4、8、9 阶有限域及不可约多项式周期与本原性。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

我们在第 9 讲已经知道：当且仅当 $p$ 是素数时，模 $p$ 剩余类环 $\mathbb{Z}_p$ 是一个有限域（记作 $\mathbb{F}_p$），这给我们造出了 $2, 3, 5, 7, 11, \dots$ 个元素的域。可现代计算机存储、AES 分组加密（基于 $256$ 元域 $\mathbb{F}_{2^8}$）、二维码 Reed-Solomon 纠错码偏偏需要元素个数是 $4, 8, 16, 256$ 这样的 $2$ 的方幂！

初学者最容易犯的错，就是想当然地拿模 $4$ 环 $\mathbb{Z}_4$ 或模 $8$ 环 $\mathbb{Z}_8$ 去充当 $4$ 元域、$8$ 元域——一算 $[2] \cdot [2] = [0] \pmod 4$ 就卡住了，合数模环里全都是零因子，根本做不了除法！那么 $4$ 元域、$8$ 元域、$9$ 元域究竟怎么造出来？反过来，世界上能不能造出一个 $6$ 元域或 $10$ 元域？Galois 创立的有限域（Galois 域）理论，把有限域的数量、长相、内部子域和乘法结构一次性彻底算清了。

## 有限域存在唯一性主定理：只认素数幂 $q = p^n$

### 第一铁律：任何有限域的元素个数必为素数幂 $q = p^n$

假设 $F$ 是任意一个含 $q$ 个元素的有限域。

1. 因为 $F$ 有限，它的特征绝不可能是 $0$（否则素域同构于无限的 $\mathbb{Q}$），由第 8 讲知 $\operatorname{char} F$ **必为某个素数 $p$**，从而 $F$ 内部天然包含一份 $p$ 元素域 $\mathbb{F}_p = \mathbb{Z}_p$！
2. 把大域 $F$ 看作素域 $\mathbb{F}_p$ 上的线性空间。由于 $F$ 有限，其维数 $n = [F : \mathbb{F}_p] < \infty$ 必为某个正整数。取一组基 $\{e_1, e_2, \dots, e_n\}$，则 $F$ 中每一个元素都能**唯一地**写成线性组合：
   $$
   c_1 e_1 + c_2 e_2 + \cdots + c_n e_n, \qquad c_i \in \mathbb{F}_p.
   $$
   每个坐标 $c_i$ 独立有 $p$ 种取法，$n$ 个坐标乘起来，元素总数必然是 **$\lvert F \rvert = p^n$**！

这条铁律在 2022 春（选项 $32, 33, 34, 35$ 选 $32 = 2^5$）和 2022 秋（选项 $62, 63, 64, 65$ 选 $64 = 2^6$）连续两年期末选择题原题登场：**不存在 $6$ 元域、$10$ 元域、$12$ 元域或 $15$ 元域——只要不是单个素数的正整数次幂，就不可能存在对应阶数的域。**

### 第二铁律：有限域的乘法群 $\mathbb{F}_q^*$ 必为 $q - 1$ 阶循环群

挖掉零元 $0$ 后，有限域剩下的 $q - 1$ 个非零元构成交换乘法群 $F^* = F \setminus \{0\}$。王宝山课件第一章 §7 定理 7 证明了一个更强的普适结论：**任意域 $F$（无论有限无限）的任意有限乘法子群 $G \le F^*$ 必定是循环群！**

**三行指数对比证明**：设有限交换乘法子群 $\lvert G \rvert = m$，记其群指数为 $e = \exp(G)$（由第 2 讲知对有限交换群有 $e \le m$，且 $G$ 循环 $\iff e = m$）。

- 按指数定义，$G$ 中**每一个**元素 $a \in G$ 都满足 $a^e = 1$，也就是多项式 $x^e - 1 \in F[x]$ 的根！
- 我们在高等代数里熟知：**域 $F$ 上的 $e$ 次非零多项式 $x^e - 1$ 至多只能有 $e$ 个不同的根**！现在它已经拥有了 $G$ 里的全部 $m$ 个不同元素作为根，故必有 **$m \le e$**！
- 结合 $e \le m$ 立得 $e = m = \lvert G \rvert$，故 $G$ 必为循环群！

应用到 $q = p^n$ 元有限域 $F$ 上：**$F^*$ 是 $q - 1$ 阶循环群**！这顺手推出：对任意非零元 $a \in F^*$ 恒有 $a^{q-1} = 1$；两边同乘 $a$（把 $a = 0$ 也包进来！），**$F$ 的全体 $q$ 个元素无一例外满足方程 $a^q = a$（即 $a^{p^n} - a = 0$）**！由于 $q$ 次多项式 $x^q - x$ 至多有 $q$ 个根，整个有限域 $F$ 恰好就是多项式 $x^q - x$ 的全部根：

$$
x^{p^n} - x = \prod_{a \in F} (x - a) !
$$

### 第三铁律：对每个素数幂 $q = p^n$，$q$ 元域存在且同构唯一

反过来，给定任意素数 $p$ 和正整数 $n$，一定能造出 $p^n$ 元域，而且无论选用哪个 $n$ 次不可约多项式来造，造出来的两个 $p^n$ 元域都彼此同构：

**定理（有限域存在唯一性定理）**：对任意素数 $p$ 与正整数 $n \ge 1$，都存在阶为 $q = p^n$ 的有限域，且任意两个 $p^n$ 阶有限域必定同构，统一记作 **$\mathbb{F}_q$**（或 $\mathbb{F}_{p^n},\ GF(p^n)$）。

**存在性与唯一性的核心搭桥步骤**：

1. **存在性（分裂域单根封闭成域）**：在素域 $\mathbb{F}_p$ 上考察多项式 $f(x) = x^{p^n} - x$。逐步添加不可约因式的根，总能造出一个有限扩域 $E / \mathbb{F}_p$，使得 $f(x)$ 在 $E[x]$ 中分解为 $p^n$ 个一次因式之积。求形式导数检验重根：在特征 $p$ 下，因 $p \cdot p^{n-1} = 0$，
   $$
   f'(x) = p^n x^{p^n - 1} - 1 = 0 - 1 = -1 \neq 0 !
   $$
   导数恒等于非零常数 $-1$，与 $f(x)$ 互素，**没有任何重根**！所以 $f(x)$ 在 $E$ 中的根集 $K = \{\alpha \in E : \alpha^{p^n} = \alpha\}$ **恰好含有 $p^n$ 个互异元素**。利用第 8 讲的“新生之梦” $(\alpha \pm \beta)^{p^n} = \alpha^{p^n} \pm \beta^{p^n} = \alpha \pm \beta$，以及 $(\alpha \beta^{-1})^{p^n} = \alpha \beta^{-1}$，这 $p^n$ 个根组成的集合 $K$ 自己对加、减、乘、除全都封闭，本身就构成一个 $p^n$ 元域！
2. **同构唯一性**：设 $F_1$ 和 $F_2$ 是任意两个 $p^n$ 元域，素域皆视为 $\mathbb{F}_p$。取循环乘法群 $F_1^*$ 的一个生成元 $\alpha$（$F_1^* = \langle \alpha \rangle$），则 $F_1 = \mathbb{F}_p(\alpha)$。设 $\alpha$ 在 $\mathbb{F}_p$ 上的极小多项式为 $p(x)$，则 $[F_1 : \mathbb{F}_p] = n \implies \deg p(x) = n$，且 **$F_1 \cong \mathbb{F}_p[x] / (p(x))$**。同时因 $\alpha^{p^n} - \alpha = 0$，极小多项式必满足 **$p(x) \mid (x^{p^n} - x)$**。而在第二个域 $F_2$ 中，$x^{p^n} - x = \prod_{b \in F_2}(x - b)$ 完全分解为一次因式之积，故因式 $p(x)$ **在 $F_2$ 中必然有一个根 $\beta \in F_2$**！于是单扩域 $\mathbb{F}_p(\beta) \subseteq F_2$ 满足 $\mathbb{F}_p(\beta) \cong \mathbb{F}_p[x] / (p(x))$，元素个数 $\lvert \mathbb{F}_p(\beta) \rvert = p^n = \lvert F_2 \rvert$，故 $\mathbb{F}_p(\beta) = F_2$，证得：
   $$
   F_1 \cong \mathbb{F}_p[x] / (p(x)) \cong F_2 !
   $$

## Frobenius 自同构、子域格与 $x^{q^n} - x$ 的因式分解

### 1. Frobenius 自同构与不可约多项式的共轭根

在有限域 $\mathbb{F}_{p^n}$ 上，考察 $p$ 次方映射：

$$
\sigma : \mathbb{F}_{p^n} \longrightarrow \mathbb{F}_{p^n}, \qquad a \longmapsto a^p.
$$

由新生之梦 $\sigma(a+b)=(a+b)^p = a^p+b^p = \sigma(a)+\sigma(b)$ 及 $\sigma(ab) = a^p b^p = \sigma(a)\sigma(b)$，$\sigma$ 是域同态；域同态必单射，**有限集到自身的单射必满射**，故 $\sigma$ 是 $\mathbb{F}_{p^n}$ 的自同构，称为 **Frobenius 自同构**。

- 由费马小定理，对任意 $c \in \mathbb{F}_p$ 有 $c^p = c$（且 $x^p - x = 0$ 至多 $p$ 个根，所以**被 $\sigma$ 固定的元素恰是素域 $\mathbb{F}_p$**）。
- 连做 $n$ 次 $\sigma^n(a) = a^{p^n} = a$，故 $\sigma$ 在自同构群中的阶恰为 $n$（$\operatorname{Aut}(\mathbb{F}_{p^n}) = \langle \sigma \rangle \cong \mathbb{Z}_n$）。
- **共轭根公式（第 6 次作业 §3.2 第 4、6 题）**：若 $f(x) = \sum c_i x^i \in \mathbb{F}_p[x]$（系数满足 $c_i^p = c_i$）是以 $\alpha \in \mathbb{F}_{p^n}$ 为根的 $m$ 次首一不可约多项式，对 $f(\alpha) = 0$ 两边反复取 $p$ 次方：
  $$
  0 = \big(f(\alpha)\big)^p = \sum c_i^p (\alpha^p)^i = \sum c_i (\alpha^p)^i = f(\alpha^p) !
  $$
  这说明 $\alpha, \alpha^p, \alpha^{p^2}, \dots, \alpha^{p^{m-1}}$ **全都是 $f(x)$ 的互异根**（它们在 $\mathbb{F}_p$ 上共享同一个极小多项式 $f(x)$），故 $f(x)$ 在扩域里完全分解为：
  $$
  f(x) = (x - \alpha)(x - \alpha^p)(x - \alpha^{p^2})\cdots(x - \alpha^{p^{m-1}}).
  $$

### 2. 有限域的子域结构定理

**定理（有限域子域格定理）**：有限域 $\mathbb{F}_{p^n}$ 的每个子域阶数形如 $p^m$，其中 **$m \mid n$**；反之，对 $n$ 的**每一个正因子 $m \mid n$**，$\mathbb{F}_{p^n}$ 中**存在且仅存在唯一一个 $p^m$ 阶子域**，它就是方程 $x^{p^m} - x = 0$ 在 $\mathbb{F}_{p^n}$ 中的全部根集：

$$
\mathbb{F}_{p^m} = \left\{a \in \mathbb{F}_{p^n} : a^{p^m} = a\right\}.
$$

**证明要点**：若 $K \subseteq \mathbb{F}_{p^n}$ 是 $p^m$ 阶子域，套扩域次数塔公式 $n = [\mathbb{F}_{p^n} : \mathbb{F}_p] = [\mathbb{F}_{p^n} : K][K : \mathbb{F}_p] = [\mathbb{F}_{p^n} : K] \cdot m$，立得 **$m \mid n$**。反过来若 $m \mid n$（设 $n = km$），利用等比因式分解（第 6 次作业 §3.1 第 5 题）：

$$
p^n - 1 = (p^m)^k - 1 = (p^m - 1)(p^{m(k-1)} + \cdots + p^m + 1) \implies (p^m - 1) \mid (p^n - 1),
$$

再把底数换成多项式得 $(x^{p^m - 1} - 1) \mid (x^{p^n - 1} - 1)$，两边同乘 $x$ 得 **$x^{p^m} - x \mid x^{p^n} - x$**！既然 $x^{p^n} - x$ 在 $\mathbb{F}_{p^n}$ 中已有全部 $p^n$ 个互异根，其因式 $x^{p^m} - x$ 在 $\mathbb{F}_{p^n}$ 中也必然拥有全部 $p^m$ 个互异根，构成唯一的 $p^m$ 阶子域。

### 3. $x^{q^n} - x$ 的不可约因式分解与不可约多项式计数

**定理（课件第三章 §2 核心定理与 2024 考前串讲重点）**：设 $\mathbb{F}_q$ 是有限域，$f(x) \in \mathbb{F}_q[x]$ 是 $d$ 次首一不可约多项式。则 **$f(x) \mid (x^{q^n} - x) \iff d \mid n$**，且 $x^{q^n} - x$ 恰等于 $\mathbb{F}_q[x]$ 上**所有次数整除 $n$ 的首一不可约多项式的乘积**：

$$
x^{q^n} - x = \prod_{d \mid n} \prod_{\substack{f \in \mathbb{F}_q[x] \text{ 首一不可约} \\ \deg f = d}} f(x).
$$

在等式两边同时取多项式次数 $\deg$，记 $N_q(d)$ 为 $\mathbb{F}_q[x]$ 上 $d$ 次首一不可约多项式的个数，立刻得到计数恒等式：

$$
q^n = \sum_{d \mid n} d \cdot N_q(d) !
$$

拿 $\mathbb{F}_2[x]$（$q = 2$）交叉验证第 11 讲筛出的结果：$n=1 \implies N_2(1)=2$；$n=2 \implies 4 = 2 + 2N_2(2) \implies N_2(2)=1$；$n=3 \implies 8 = 2 + 3N_2(3) \implies N_2(3)=2$；$n=4 \implies 16 = 2 + 2 + 4N_2(4) \implies N_2(4)=3$，分毫不差！

## 本原元、多项式的周期与本原多项式

这里有一对必须严格区分的核心概念（第 6 次作业 §3.1 第 6 题与 2022 秋第三(2)问考点）：给定 $\mathbb{F}_q[x]$ 上的 $n$ 次不可约多项式 $f(x)$，造出商域 $\mathbb{F}_{q^n} = \mathbb{F}_q[x] / (f(x)) = \mathbb{F}_q(\alpha)$，其中 $\alpha = x + (f(x))$。**这个根 $\alpha$ 一定是乘法循环群 $\mathbb{F}_{q^n}^*$（阶为 $q^n - 1$）的生成元吗？不一定！** $\alpha$ 能靠加减乘张成整个域，但单靠自乘 $\alpha^1, \alpha^2, \dots$ 未必能扫遍全部 $q^n - 1$ 个非零元！

- **本原元（Primitive Element）**：有限域乘法循环群 $\mathbb{F}_{q^n}^*$ 的生成元（即乘法阶恰为 $q^n - 1$ 的元素），称为 $\mathbb{F}_{q^n}$ 的**本原元**，全群共有 **$\varphi(q^n - 1)$** 个本原元。
- **不可约多项式的周期 $e$**：设 $f(x) \neq x$ 是 $\mathbb{F}_q[x]$ 上的 $n$ 次不可约多项式。满足 **$f(x) \mid (x^e - 1)$** 的**最小正整数 $e$**，称为 $f(x)$ 的**周期**。在商域 $\mathbb{F}_q[x] / (f(x))$ 里，$f(x) \mid (x^e - 1) \iff \alpha^e = \bar{1}$，故 **$f(x)$ 的周期 $e$ 就是 $\alpha = x + (f(x))$ 在乘法群 $(\mathbb{F}_q[x]/(f(x)))^*$ 中的阶 $o(\alpha)$**，必满足 **$e \mid (q^n - 1)$**！
- **本原多项式（Primitive Polynomial）**：若 $\mathbb{F}_q[x]$ 上 $n$ 次首一不可约多项式 $f(x)$ 的周期达到理论上限 **$e = q^n - 1$**（等价于它的根 $\alpha = x + (f(x))$ 恰好是 $\mathbb{F}_{q^n}^*$ 的**本原元**），则称 $f(x)$ 为 $\mathbb{F}_q$ 上的 $n$ 次**本原多项式**（共有 $\frac{\varphi(q^n - 1)}{n}$ 个）。

### 真题示范：2022 秋第三(2)问——确定 $\mathbb{F}_2$ 上全部 $4$ 次本原多项式

第 11 讲已筛出 $\mathbb{F}_2[x]$ 上全部 $3$ 个 $4$ 次不可约多项式：$f_1(x) = x^4 + x + 1$，$f_2(x) = x^4 + x^3 + 1$，$f_3(x) = x^4 + x^3 + x^2 + x + 1$。此时 $2^4 - 1 = 15$，正因子为 $1, 3, 5, 15$（理论本原式个数为 $\frac{\varphi(15)}{4} = \frac{8}{4} = 2$ 个）：

1. **识别非本原式 $f_3(x) = x^4 + x^3 + x^2 + x + 1$**：因 $(x - 1) f_3(x) = x^5 - 1$，故 $f_3(x) \mid (x^5 - 1)$ 且 $f_3(x) \nmid (x - 1)$，**$f_3(x)$ 的周期 $e = 5 < 15$**，不是本原多项式！
2. **检验 $f_1(x) = x^4 + x + 1$ 与 $f_2(x) = x^4 + x^3 + 1$**：只需排除 $15$ 的极大真因子 $3$ 和 $5$。显然 $4$ 次式不整除 $x^3 - 1$；在模 $f_1$ 下 $\alpha^4 = \alpha + 1 \implies \alpha^5 = \alpha^2 + \alpha \neq 1$，故 $f_1 \nmid (x^5 - 1)$，周期必为 **$e = 15$**！同理模 $f_2$ 下 $\beta^4 = \beta^3 + 1 \implies \beta^5 = \beta^3 + \beta + 1 \neq 1$，周期也为 **$15$**。故 $\mathbb{F}_2$ 上全部 $4$ 次本原多项式为 **$x^4 + x + 1$ 和 $x^4 + x^3 + 1$**。

## 手算构造三大实战样板：$\mathbb{F}_4$、$\mathbb{F}_8$ 与 $\mathbb{F}_9$ 的双模型同构

### 样板 1：$4$ 阶域 $\mathbb{F}_4 = \mathbb{F}_2[x] / (x^2 + x + 1)$ 的完整加乘表

令 $\alpha = x + (x^2 + x + 1)$，满足核心降次律 **$\alpha^2 = \alpha + 1$**（特征 $2$ 下加减同为异或），且 $2^2 - 1 = 3$ 为素数，$\alpha^3 = 1$。全域 $4$ 个元素为 $\{0, 1, \alpha, \alpha + 1\}$：

| $+$ | $0$ | $1$ | $\alpha$ | $\alpha+1$ |
| --- | --- | --- | --- | --- |
| $0$ | $0$ | $1$ | $\alpha$ | $\alpha+1$ |
| $1$ | $1$ | $0$ | $\alpha+1$ | $\alpha$ |
| $\alpha$ | $\alpha$ | $\alpha+1$ | $0$ | $1$ |
| $\alpha+1$ | $\alpha+1$ | $\alpha$ | $1$ | $0$ |

| $\times$ | $0$ | $1$ | $\alpha$ | $\alpha+1$ |
| --- | --- | --- | --- | --- |
| $0$ | $0$ | $0$ | $0$ | $0$ |
| $1$ | $0$ | $1$ | $\alpha$ | $\alpha+1$ |
| $\alpha$ | $0$ | $\alpha$ | $\alpha+1$ | $1$ |
| $\alpha+1$ | $0$ | $\alpha+1$ | $1$ | $\alpha$ |

看加法表对角线全为 $0$，加法群同构于 Klein 四元群 $V_4 = \mathbb{Z}_2 \times \mathbb{Z}_2$（绝非 $\mathbb{Z}_4$！）；非零乘法群 $\{1, \alpha, \alpha+1\}$ 同构于 $\mathbb{Z}_3$，$\alpha^{-1} = \alpha + 1 = \alpha^2$。

### 样板 2：$8$ 阶域 $\mathbb{F}_8 = \mathbb{F}_2[x] / (x^3 + x + 1)$ 的本原元幂指数表

因 $2^3 - 1 = 7$ 是梅森素数，$x^3 + x + 1$ 自动是本原多项式。令本原元 $\alpha = x + (x^3 + x + 1)$，降次规则为 **$\alpha^3 = \alpha + 1$**。考场遇到 $\mathbb{F}_8$ 的连乘、高次幂或复杂分式求逆时，花 $20$ 秒列出 $\alpha^0 \sim \alpha^6$ 的指数-多项式对照表，所有乘除瞬间化为模 $7$ 的指数加减法：

| 幂次表示 | 递推降次（每次乘 $\alpha$，遇 $\alpha^3$ 换 $\alpha+1$） | 多项式表示 | 三位系数 $(c_2 c_1 c_0)$ | 乘法逆元 $\alpha^{-k} = \alpha^{7-k}$ |
| --- | --- | --- | --- | --- |
| $\alpha^0$ | $1$ | $1$ | $001$ | $1$ |
| $\alpha^1$ | $\alpha$ | $\alpha$ | $010$ | $\alpha^6 = \alpha^2 + 1$ |
| $\alpha^2$ | $\alpha^2$ | $\alpha^2$ | $100$ | $\alpha^5 = \alpha^2 + \alpha + 1$ |
| $\alpha^3$ | $\alpha + 1$ | $\alpha + 1$ | $011$ | $\alpha^4 = \alpha^2 + \alpha$ |
| $\alpha^4$ | $\alpha(\alpha + 1) = \alpha^2 + \alpha$ | $\alpha^2 + \alpha$ | $110$ | $\alpha^3 = \alpha + 1$ |
| $\alpha^5$ | $\alpha^3 + \alpha^2 = \alpha^2 + \alpha + 1$ | $\alpha^2 + \alpha + 1$ | $111$ | $\alpha^2$ |
| $\alpha^6$ | $\alpha^3 + \alpha^2 + \alpha = \alpha^2 + 1$ | $\alpha^2 + 1$ | $101$ | $\alpha^1 = \alpha$ |

例如计算 $\frac{(\alpha^2 + \alpha + 1)(\alpha^2 + 1)}{\alpha^2 + \alpha}$：查表转成幂次 $\frac{\alpha^5 \cdot \alpha^6}{\alpha^4} = \alpha^{5+6-4} = \alpha^7 = 1$，一步到位。

### 样板 3：$9$ 阶域 $\mathbb{F}_9$ 的双模型对比与显式同构（第 6 次作业 §3.1 第 1 题）

在 $\mathbb{F}_3$ 上取两个二次不可约多项式 $f_1(x) = x^2 + 1$ 和 $f_2(x) = x^2 + x + 2$，分别构造 $K_1 = \mathbb{F}_3[x] / (x^2 + 1) = \mathbb{F}_3(u)$（满足 **$u^2 = -1 = 2$**）和 $K_2 = \mathbb{F}_3[x] / (x^2 + x + 2) = \mathbb{F}_3(v)$（满足 **$v^2 = 2v + 1$**）。

1. **本原性对比（$\lvert \mathbb{F}_9^* \rvert = 8$）**：在 $K_1$ 中 $u^2 = -1 \implies u^4 = 1$，$o(u) = 4 < 8$，故 $x^2 + 1$ **不是本原多项式**（但 $K_1$ 中 $(1+u)^2 = 2u,\ (1+u)^4 = 4u^2 = 2 = -1 \neq 1$，故 $1+u$ 是 $K_1^*$ 的本原元！）；而在 $K_2$ 中 $v^2 = 2v + 1 \implies v^4 = (2v+1)^2 = v^2+v+1 = 2 = -1 \neq 1$，故 $o(v) = 8$，$x^2 + x + 2$ **是 $\mathbb{F}_3$ 上的本原多项式**。
2. **构造显式同构 $\Phi : K_2 \to K_1$**：通用方法是在目标域 $K_1$ 中解出 $v$ 的极小多项式 $x^2 + x + 2 = 0$ 的一个根 $\gamma \in K_1$！将方程配方为 $(\gamma + 2)^2 = \gamma^2 + \gamma + 1 = -1 = 2 = u^2$，取 $\gamma + 2 = u \implies \gamma = 1 + u \in K_1$。令 $v \mapsto 1 + u$，即得保加乘的双射同构：
   $$
   \Phi : \mathbb{F}_3[x]/(x^2+x+2) \longrightarrow \mathbb{F}_3[x]/(x^2+1), \qquad a + bv \longmapsto (a + b) + bu !
   $$

**思考与小练 1（2020 春期末真题第六大题原题）**：设 $\mathbb{F}_7$ 是 $7$ 元域，考察多项式族 $f_a(x) = x^2 + a \in \mathbb{F}_7[x]$。

1. 确定所有 $a \in \mathbb{F}_7$，使得商环 $\mathbb{F}_7[x] / (x^2 + a)$ 是一个域；
2. 对第 1 问求出的每一个 $a$，分别计算不可约多项式 $x^2 + a$ 的**周期**，并指出其中是否有本原多项式。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：二次式 $x^2 + a$ 在 $\mathbb{F}_7$ 上不可约 $\iff x^2 \equiv -a \pmod 7$ 在 $\mathbb{F}_7$ 中无解。算出模 $7$ 全体平方数即可锁定 $a$；再令 $\alpha = x + (x^2+a)$，利用 $\alpha^2 = -a \in \mathbb{F}_7^*$ 已掉回素域乘法群，由 $o(\alpha) = 2 \cdot o(\alpha^2)$ 秒算周期！

**完整解答**：

1. **判域定参数 $a$**：$\mathbb{F}_7[x] / (x^2 + a)$ 是域 $\iff x^2 + a$ 在 $\mathbb{F}_7$ 上不可约 $\iff -a$ 不是 $\mathbb{F}_7$ 中的平方元。
   模 $7$ 的平方为 $0^2 = 0,\ (\pm 1)^2 = 1,\ (\pm 2)^2 = 4,\ (\pm 3)^2 = 9 \equiv 2$，即平方元集合为 $\{0, 1, 2, 4\}$，非平方元为 $\{3, 5, 6\}$。令 $-a \in \{3, 5, 6\} \pmod 7$，解得：
   $$
   a \in \{1, 2, 4\}.
   $$
2. **计算周期 $e = o(\alpha)$（$\alpha^2 = -a$）**：因 $\alpha \notin \mathbb{F}_7^*$ 而 $\alpha^2 = -a \in \mathbb{F}_7^*$，$\alpha$ 的阶必为偶数且 $\alpha^{2k} = (-a)^k = 1 \iff o(-a) \mid k$，故 **$e = 2 \cdot o(-a)$**：
   - **当 $a = 1$ 时（$x^2 + 1$）**：$\alpha^2 = -1 \equiv 6 \pmod 7$，$o(6) = 2$，故周期 **$e = 4$**；
   - **当 $a = 2$ 时（$x^2 + 2$）**：$\alpha^2 = -2 \equiv 5 \pmod 7$，因 $5^1=5,\ 5^2=4,\ 5^3=6=-1,\ 5^6=1$，有 $o(5) = 6$，故周期 **$e = 12$**；
   - **当 $a = 4$ 时（$x^2 + 4$）**：$\alpha^2 = -4 \equiv 3 \pmod 7$，因 $3^1=3,\ 3^2=2,\ 3^3=6=-1,\ 3^6=1$，有 $o(3) = 6$，故周期 **$e = 12$**。
   由于 $7^2 - 1 = 48$，三个周期（$4, 12, 12$）均小于 $48$，其中**没有本原多项式**。

**易错提醒**：在奇素数域 $\mathbb{F}_q$ 上，纯二项式 $x^2 + a$ 恒满足 $(x^2)^{q-1} = (-a)^{q-1} = 1$，周期至多为 $2(q-1) < q^2 - 1$（因 $q > 1 \implies 2 < q+1$），所以二次本原多项式必定含有非零一次项 $bx$！

</details>

**思考与小练 2（2024 考前串讲 & 第 6 次作业 §3.2 第 8 题）**：

1. 将多项式 $x^{16} - x$ 在二元域 $\mathbb{F}_2[x]$ 上完全分解为不可约多项式的乘积；
2. 指出有限域 $\mathbb{F}_{2^{12}}$ 共有多少个子域，并计算 $\mathbb{F}_{2^{12}}$ 中有多少个元素**不属于它的任何真子域**。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第 1 问识别 $16 = 2^4$，$x^{2^4} - x$ 恰为 $\mathbb{F}_2[x]$ 上所有次数整除 $4$（即 $1, 2, 4$ 次）的不可约多项式之积。第 2 问找 $12$ 的极大真因子 $6$ 和 $4$，所有真子域都包含在 $\mathbb{F}_{2^6} \cup \mathbb{F}_{2^4}$ 内，用容斥原理即可秒算！

**完整解答**：

1. **分解 $x^{16} - x \in \mathbb{F}_2[x]$**：
   因 $16 = 2^4$，$x^{2^4} - x$ 等于 $\mathbb{F}_2[x]$ 上全部次数 $d \mid 4$（$d = 1, 2, 4$）的不可约多项式之积：
   $$
   x^{16} - x = x(x + 1)(x^2 + x + 1)(x^4 + x + 1)(x^4 + x^3 + 1)(x^4 + x^3 + x^2 + x + 1).
   $$
   （核对次数：$1 + 1 + 2 + 4 + 4 + 4 = 16$。）
2. **$\mathbb{F}_{2^{12}}$ 的子域与纯 $12$ 次元素计数**：
   - $12$ 的正因子有 $1, 2, 3, 4, 6, 12$ 共 **$6$ 个**，对应唯一的 $6$ 个子域 $\mathbb{F}_2, \mathbb{F}_{2^2}, \mathbb{F}_{2^3}, \mathbb{F}_{2^4}, \mathbb{F}_{2^6}, \mathbb{F}_{2^{12}}$。
   - 两个极大真子域为 $\mathbb{F}_{2^6}$ 与 $\mathbb{F}_{2^4}$（因 $\mathbb{F}_{2^3} \subset \mathbb{F}_{2^6}$，$\mathbb{F}_2 \subset \mathbb{F}_{2^2} = \mathbb{F}_{2^6} \cap \mathbb{F}_{2^4}$）。由容斥原理，不属于任何真子域的元素个数为：
     $$
     \lvert \mathbb{F}_{2^{12}} \setminus (\mathbb{F}_{2^6} \cup \mathbb{F}_{2^4}) \rvert = 2^{12} - \left(2^6 + 2^4 - 2^2\right) = 4096 - (64 + 16 - 4) = 4020 \text{ 个}.
     $$

**易错提醒**：在同一个有限域 $\mathbb{F}_{p^n}$ 内部，两个子域 $\mathbb{F}_{p^a}$ 与 $\mathbb{F}_{p^b}$ 的交集恒为 $\mathbb{F}_{p^{\gcd(a,b)}}$，最小公共扩域恒为 $\mathbb{F}_{p^{\operatorname{lcm}(a,b)}}$。

</details>

**思考与小练 3（第 6 次作业 §3.2 第 7 题）**：设 $\alpha$ 是 $\mathbb{F}_3[x]$ 中 $4$ 次多项式 $f(x) = x^4 + x + 2$ 的一个根。先验证 $f(x)$ 在 $\mathbb{F}_3[x]$ 上不可约，然后在 $81$ 元域 $\mathbb{F}_3(\alpha)$ 中将下式化简为 $1, \alpha, \alpha^2, \alpha^3$ 的线性组合：

$$
\beta = \frac{1 + \alpha + \alpha^3}{1 + \alpha^2 + \alpha^3} + \alpha + \alpha^2.
$$

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：判 $4$ 次式在 $\mathbb{F}_3$ 上不可约，先代 $0, 1, 2$ 无根，再验证它不等于那 $3$ 个二次不可约式的两两乘积。求分母 $(1 + \alpha^2 + \alpha^3)^{-1}$ 时，用 $x^3 + x^2 + 1$ 去除 $x^4 + x + 2$ 配合降次式 $\alpha^4 = 2\alpha + 1$ 可两行算出逆元！

**完整解答**：

1. **验证 $f(x) = x^4 + x + 2$ 不可约**：
   - 查根：$f(0)=2,\ f(1)=1,\ f(2)=20\equiv 2$，在 $\mathbb{F}_3$ 中无根；
   - 查二次分解：$\mathbb{F}_3$ 上首一二次不可约式为 $x^2+1, x^2+x+2, x^2+2x+2$。要使两因式常数项之积模 $3$ 为 $2$，必含 $x^2+1$ 与另一个常数项为 $2$ 的因式；检验 $(x^2+1)(x^2+x+2) = x^4+x^3+x+2 \neq f(x)$，$(x^2+1)(x^2+2x+2) = x^4+2x^3+2x+2 \neq f(x)$。故 $f(x)$ 不可约，降次式为 **$\alpha^4 = -\alpha - 2 = 2\alpha + 1$**。
2. **求逆与化简**：在 $\mathbb{F}_3[x]$ 中做带余除法：
   $$
   x^4 + x + 2 = (x + 2)(x^3 + x^2 + 1) + x^2.
   $$
   代入 $x = \alpha$（左边为 $0$，且 $-(\alpha + 2) = 2\alpha + 1 = \alpha^4$！）：
   $$
   \alpha^4 (\alpha^3 + \alpha^2 + 1) = \alpha^2 \implies \alpha^2 (\alpha^3 + \alpha^2 + 1) = 1 \implies (1 + \alpha^2 + \alpha^3)^{-1} = \alpha^2 !
   $$
   代回 $\beta$ 展开降次：
   $$
   \beta = (1 + \alpha + \alpha^3)\alpha^2 + \alpha + \alpha^2 = \alpha + 2\alpha^2 + \alpha^3 + \alpha(2\alpha + 1) = \alpha^3 + 4\alpha^2 + 2\alpha \equiv \alpha^3 + \alpha^2 + 2\alpha.
   $$

**易错提醒**：在有限域 $\mathbb{F}_3$ 中做移项时，时刻记牢 $-1 \equiv 2,\ -2 \equiv 1$，算出逆元 $\alpha^2$ 后顺手乘回原分母 $\alpha^2 + \alpha^4 + \alpha^5 = \alpha^2 + (2\alpha+1) + (2\alpha^2+\alpha) = 3\alpha^2 + 3\alpha + 1 \equiv 1$ 验算，确保万无一失。

</details>
