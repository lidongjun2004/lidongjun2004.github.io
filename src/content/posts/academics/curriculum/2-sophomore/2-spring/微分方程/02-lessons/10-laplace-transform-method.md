---
title: "第 10 讲：Laplace 变换法"
description: "用 Laplace 积分变换将高阶初值问题与耦合微分方程组直接化为代数方程，吃透五大运算性质、部分分式遮盖法与卷积逆变换。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

回头看第 9 讲用传统方法解一道四阶常系数非齐次初值问题的流程：先解特征方程写含 $4$ 个待定常数的齐次通解 $\to$ 按重根修正求非齐次特解 $\to$ 把通解连续求三次导数 $\to$ 代入初值硬解一个四元一次方程组。只要中间错一个符号，满盘皆输。

法国数学家 Laplace 引进的积分变换提供了一条完全不同的捷径（这与你同学期在《信号与系统》里学的单边拉氏变换完全相通）：**把时间域 $t \in [0, +\infty)$ 上的求导运算，连同 $t = 0$ 处的全部初值条件，一次性打包翻译成复频域 $s$ 上的纯代数加减乘除**！解完一元代数方程直接反查表，出来的就已经是严丝合缝满足全部初值的唯一特解，连待定常数 $C_i$ 的面都不用见。

## 定义、存在性条件与基础变换表

设函数 $f(t)$ 在区间 $[0, +\infty)$ 上有定义。如果含参变量的广义积分

$$
F(s) = \mathcal{L}[f(t)] = \int_0^{+\infty} \mathrm{e}^{-st} f(t)\,\mathrm{d}t
$$

在参数 $s$（实数或复数）的某个范围内收敛，就称 $F(s)$ 为原函数 $f(t)$ 的 **Laplace 变换**（或**像函数**，北航试卷中也常简记作 $L[f(t)]$），并记逆变换为 $f(t) = \mathcal{L}^{-1}[F(s)]$。

### 什么样的函数才有 Laplace 变换？

广义积分在 $+\infty$ 处收敛的关键，是衰减核 $\mathrm{e}^{-st}$ 压得住 $f(t)$ 的增长速度。教材定理 2.4.1 给出了非常宽松的充分条件（**Laplace 变换存在定理**）：

1. $f(t)$ 在 $[0, +\infty)$ 的任意有限子区间上**分段连续**；
2. $f(t)$ 满足**指数阶增长控制**：存在常数 $M > 0$ 和增长指数 $c \ge 0$，使得对充分大的 $t$ 恒有

   $$
   \lvert f(t)\rvert \le M \mathrm{e}^{ct}
   $$

只要满足这两条，当 $\operatorname{Re}(s) > c$ 时，$\lvert \mathrm{e}^{-st} f(t)\rvert \le M \mathrm{e}^{-(\operatorname{Re}(s) - c)t}$，广义积分就绝对收敛且在 $\operatorname{Re}(s) \ge c_1 > c$ 上一致收敛！我们平时见到的多项式 $t^n$、指数 $\mathrm{e}^{at}$、正余弦 $\sin\omega t, \cos\omega t$ 以及常系数线性方程组的解（可由 Bellman 引理证明必为指数阶）全都有 Laplace 变换；唯独像 **$f(t) = \mathrm{e}^{t^2}$** 这种超指数爆炸的函数，任何 $\mathrm{e}^{-st}$ 在 $t \to +\infty$ 时都压不住它，它的 Laplace 变换不存在。

### 考场必背核心变换对（由定义与分部积分秒推）

所有的变换对都源自最基础的一条指数积分 $\mathcal{L}[\mathrm{e}^{at}] = \int_0^{+\infty} \mathrm{e}^{-(s-a)t}\,\mathrm{d}t = \frac{1}{s - a}\ (\operatorname{Re}(s) > a)$：

- 取 $a = 0$ 得常数 $1$ 的变换：$\mathcal{L}[1] = \frac{1}{s}$；
- 取 $a = \mathrm{i}\omega$，由 Euler 公式 $\frac{1}{s - \mathrm{i}\omega} = \frac{s + \mathrm{i}\omega}{s^2 + \omega^2}$ 拆实部与虚部，一次同时白捡正余弦两个公式！
- 对 $t^n$ 用分部积分递推 $\mathcal{L}[t^n] = \frac{n}{s}\mathcal{L}[t^{n-1}]$，立得阶乘公式。

| 原函数 $f(t)\ (t \ge 0)$ | 像函数 $F(s) = \mathcal{L}[f(t)]$ | 收敛域（实 $s$） |
| --- | --- | --- |
| $1$（单位阶跃） | $\dfrac{1}{s}$ | $s > 0$ |
| $t^n\ (n = 1, 2, \dots)$ | $\dfrac{n!}{s^{n+1}}$ | $s > 0$ |
| $\mathrm{e}^{at}$ | $\dfrac{1}{s - a}$ | $s > a$ |
| $\cos\omega t$ | $\dfrac{s}{s^2 + \omega^2}$（分子是 **$s$**！） | $s > 0$ |
| $\sin\omega t$ | $\dfrac{\omega}{s^2 + \omega^2}$（分子是常数 **$\omega$**！） | $s > 0$ |
| $\mathrm{e}^{at}\cos\omega t$ | $\dfrac{s - a}{(s - a)^2 + \omega^2}$ | $s > a$ |
| $\mathrm{e}^{at}\sin\omega t$ | $\dfrac{\omega}{(s - a)^2 + \omega^2}$ | $s > a$ |

## 五大黄金运算性质（填空题秒杀引擎）

光背基础表不够，北航期末填空第 2 题几乎每年都考**性质组合变形**。吃透以下五条性质的底层来历：

### 1. 线性性质

$\mathcal{L}[\alpha f(t) + \beta g(t)] = \alpha F(s) + \beta G(s)$，逆变换同样是线性的。

### 2. 原函数微分性质（解常系数初值问题的灵魂！）

对 $\mathcal{L}[f'(t)] = \int_0^{+\infty} \mathrm{e}^{-st} f'(t)\,\mathrm{d}t$ 做一次分部积分：$\bigl[\mathrm{e}^{-st} f(t)\bigr]_0^{+\infty} + s\int_0^{+\infty} \mathrm{e}^{-st} f(t)\,\mathrm{d}t$。因 $f(t)$ 为指数阶，$s > c$ 时无穷远处边界项为 $0$，下限 $t = 0$ 处吐出 $-f(0)$！递推 $n$ 次得到总公式：

$$
\begin{aligned}
\mathcal{L}[f'(t)] &= s F(s) - f(0) \\
\mathcal{L}[f''(t)] &= s^2 F(s) - s f(0) - f'(0) \\
\mathcal{L}[f^{(n)}(t)] &= s^n F(s) - s^{n-1}f(0) - s^{n-2}f'(0) - \cdots - s f^{(n-2)}(0) - f^{(n-1)}(0)
\end{aligned}
$$

**记忆规律**：首项是 $s^n F(s)$，后面跟着一排全部带**减号**的初值项；$s$ 的幂次从 $n - 1$ 一路降到 $0$，而 $f$ 在 $0$ 处的导数阶数从 $0$ 阶一路升到 $n - 1$ 阶（每一项里“$s$ 的次数 $+$ 导数阶数”恒等于 $n - 1$！）。特别是当所有初值全为 $0$ 时，$\mathcal{L}[f^{(n)}(t)] = s^n F(s)$，求 $n$ 阶导数就是直接乘 $s^n$！

### 3. 频域平移性质（第一移位定理）

原函数乘指数 $\mathrm{e}^{at}$，在积分核里合并成 $\mathrm{e}^{-(s - a)t}$，相当于把像函数里的所有 $s$ 整体替换成 $s - a$：

$$
\mathcal{L}\bigl[\mathrm{e}^{at} f(t)\bigr] = F(s - a)
$$

（反过来做逆变换时更常用：看见分母里有 $(s - a)^2 + \omega^2$ 或 $(s - a)^k$，先把 $s - a$ 当成单字母 $u$ 查出原函数，最后在外面乘上一个 $\mathrm{e}^{at}$ 完事！）

### 4. 像函数微分性质（时域乘 $t$ 等于频域求负导数！）

在积分号下对参数 $s$ 求导：$F'(s) = \int_0^{+\infty} (-t)\mathrm{e}^{-st} f(t)\,\mathrm{d}t = -\mathcal{L}[t f(t)]$！求导 $n$ 次得：

$$
\mathcal{L}\bigl[t^n f(t)\bigr] = (-1)^n F^{(n)}(s)
$$

这条性质不但能专门对付 $t y'' + \cdots$ 这类一次多项式变系数微分方程，更是北航填空题的最爱！看 **2023 春期末填空第 2 题**：

> 已知函数 $f(t)$ 的拉普拉斯变换 $\mathcal{L}[f(t)] = \frac{1}{s^2 + 1}\ (s > 0)$，求 $\mathcal{L}[t \mathrm{e}^t f(t)]$。

两步组合（先移位后求导，或先求导后移位结果完全一样，先移位少写一步）：

1. 先用频域平移：记 $g(t) = \mathrm{e}^t f(t)$，则 $G(s) = F(s - 1) = \frac{1}{(s - 1)^2 + 1}$；
2. 再用像函数求导（**千万别忘前面的负号**！）：

   $$
   \mathcal{L}[t g(t)] = -G'(s) = -\frac{\mathrm{d}}{\mathrm{d}s}\left[\frac{1}{(s - 1)^2 + 1}\right] = \frac{2(s - 1)}{\bigl[(s - 1)^2 + 1\bigr]^2}
   $$

   十秒钟稳拿 4 分！

### 5. 卷积定理与时域延迟性质

定义两个函数在 $[0, +\infty)$ 上的**卷积**为 $(f * g)(t) = \int_0^t f(\tau)g(t - \tau)\,\mathrm{d}\tau = \int_0^t f(t - \tau)g(\tau)\,\mathrm{d}\tau$。注意：**乘积的变换不等于变换的乘积，卷积的变换才等于变换的乘积**！

$$
\mathcal{L}[(f * g)(t)] = F(s) \cdot G(s) \iff \mathcal{L}^{-1}[F(s)G(s)] = \int_0^t f(\tau)g(t - \tau)\,\mathrm{d}\tau
$$

当遇到抽象右端 $f(t)$（比如用 Laplace 推导第 9 讲二阶常系数特解积分公式 $\frac{1}{\beta}\int_0^t f(\tau)\mathrm{e}^{\alpha(t-\tau)}\sin\beta(t-\tau)\,\mathrm{d}\tau$）或者分母是 $(s^2 + 1)^2$ 不想拆复部分分式时，卷积定理能直接积分出逆变换。此外若题目出现分段开关信号，用单位阶跃函数 $u(t - a)$（$t < a$ 为 $0$，$t \ge a$ 为 $1$）配合第二移位公式 $\mathcal{L}[f(t - a)u(t - a)] = \mathrm{e}^{-as} F(s)$ 即可一键转化。

## 部分分式展开与求解初值问题三部曲

用 Laplace 变换解线性微分方程（或方程组）初值问题固定只有三步：

1. **取正变换化代数方程**：设 $\mathcal{L}[y(t)] = Y(s)$，对方程两边取 $\mathcal{L}$，代入 $y(0), y'(0), \dots$，整理成代数方程 $P(s)Y(s) = R(s)$，解出有理分式 $Y(s) = \frac{Q(s)}{P(s)}$；
2. **真分式裂项（部分分式展开）**：把有理真分式拆成基础表里认得出的简单分式之和；
3. **逐项取逆变换 $\mathcal{L}^{-1}$**：直接写出时域解 $y(t)$。

全场唯一的纯计算关口就是第 2 步裂项！分享一套比通分待定系数快三倍的 **Heaviside 留数遮盖法**：

- **单实根因式 $(s - r_i)$**：若 $Y(s) = \frac{Q(s)}{(s - r_1)(s - r_2)\cdots} = \frac{A_1}{s - r_1} + \cdots$，求 $A_1$ 时直接**用手遮住原分母里的 $(s - r_1)$**，在剩下的式子里令 $s = r_1$ 一口报出数值！例如课件例 4.5 中

  $$
  Y(s) = \frac{s + 2}{(s - 1)(s + 1)(s + 3)} = \frac{A_1}{s - 1} + \frac{A_2}{s + 1} + \frac{A_3}{s + 3}
  $$

  - 遮 $(s - 1)$ 代 $s = 1$：$A_1 = \frac{1 + 2}{2 \times 4} = \frac{3}{8}$；
  - 遮 $(s + 1)$ 代 $s = -1$：$A_2 = \frac{-1 + 2}{(-2) \times 2} = -\frac{1}{4}$；
  - 遮 $(s + 3)$ 代 $s = -3$：$A_3 = \frac{-3 + 2}{(-4) \times (-2)} = -\frac{1}{8}$。
  三秒裂项完毕，逆变换直接写出 $y(t) = \frac{3}{8}\mathrm{e}^t - \frac{1}{4}\mathrm{e}^{-t} - \frac{1}{8}\mathrm{e}^{-3t}$！
- **重实根与不可约二次因式**：若含 $(s - 1)^2$，设为 $\frac{B_1}{s - 1} + \frac{B_2}{(s - 1)^2}$，其中最高次项系数 $B_2$ 照样用遮盖 $(s - 1)^2$ 代 $s = 1$ 秒出，剩下的 $B_1$ 随便代一个最简单的数字（如 $s = 0$）令等式两边相等就能口算出来！若含二次不可约因式 $s^2 + 2as + (a^2 + \omega^2) = (s + a)^2 + \omega^2$，分子务必配成 **$C(s + a) + D\omega$** 的标准形，一步同时对应 $\mathrm{e}^{-at}\cos\omega t$ 与 $\mathrm{e}^{-at}\sin\omega t$！

## 高阶耦合方程组与一次变系数方程实战

Laplace 变换在**高阶耦合微分方程组**上更是降维打击！传统消元法要反复加减求导并小心增根，而 Laplace 变换直接把两个未知函数变成二元一次线性方程组（Cramer 法则秒解）。

看北航课件 §3.6 例 6.1：求解耦合二阶方程组初值问题

$$
\begin{cases}
y'' - x'' + x' - y = \mathrm{e}^t - 2 \\
2y'' - x'' - 2y' + x = -t \\
x(0) = x'(0) = 0,\quad y(0) = y'(0) = 0
\end{cases}
$$

1. **两边取 Laplace 变换**：记 $X(s) = \mathcal{L}[x(t)],\ Y(s) = \mathcal{L}[y(t)]$。因为初值全为 $0$，二阶导乘 $s^2$、一阶导乘 $s$，直接化为关于 $X(s), Y(s)$ 的二元一次方程组：

   $$
   \begin{cases}
   (-s^2 + s)X(s) + (s^2 - 1)Y(s) = \dfrac{1}{s - 1} - \dfrac{2}{s} = \dfrac{2 - s}{s(s - 1)} \\[8pt]
   (-s^2 + 1)X(s) + (2s^2 - 2s)Y(s) = -\dfrac{1}{s^2}
   \end{cases}
   $$

2. **代数消元解出 $X(s), Y(s)$**：注意第一式 $Y$ 的系数是 $(s - 1)(s + 1)$，第二式 $Y$ 的系数是 $2s(s - 1)$。将第一式乘 $2s$ 减去第二式乘 $(s + 1)$ 直接消去 $Y(s)$：

   $$
   \bigl[2s(-s^2 + s) - (s + 1)(-s^2 + 1)\bigr]X(s) = \frac{2(2 - s)}{s - 1} + \frac{s + 1}{s^2}
   $$

   左端提取 $(s - 1)$ 化简为 $(s - 1)(-s^2 + 2s + 1)X(s)$；右端通分合并分子恰好为 $(1 - 2s)(s^2 - 2s - 1) = (2s - 1)(-s^2 + 2s + 1)$！两边约去非零因式 $(-s^2 + 2s + 1)$，立得

   $$
   X(s) = \frac{2s - 1}{s^2(s - 1)^2} = \frac{1}{(s - 1)^2} - \frac{1}{s^2}
   $$

   代回第二式解出 $Y(s)$ 并用遮盖法裂项：

   $$
   Y(s) = \frac{1}{s(s - 1)^2} = \frac{1}{s} - \frac{1}{s - 1} + \frac{1}{(s - 1)^2}
   $$

3. **取逆变换写出精确解**：

   $$
   \begin{cases}
   x(t) = -t + t\mathrm{e}^t \\
   y(t) = 1 - \mathrm{e}^t + t\mathrm{e}^t
   \end{cases}
   $$

**思考与小练 1**：（北航 2015 秋期末第三大题 15 分原题）用 Laplace 变换法求解四阶初值问题：

$$
\begin{cases}
y^{(4)} + 2y'' + y = x \\
y(0) = y'(0) = y''(0) = y^{(3)}(0) = 0
\end{cases}
$$

（提示：这里自变量字母是 $x$，零初值取正变换只需一行！对 $\frac{1}{s^2(s^2 + 1)^2}$ 做裂项时，把它看成关于 $u = s^2$ 的有理分式 $\frac{1}{u(u + 1)^2}$ 裂项，计算快得惊人！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：四个初值全为 $0$，Laplace 变换把四阶微分方程直接压成 $(s^4 + 2s^2 + 1)Y(s) = \frac{1}{s^2}$，再利用偶次幂换元 $u = s^2$ 裂项，配合卷积或像函数求导反演 $\frac{1}{(s^2+1)^2}$。

**完整解答**：

1. **取 Laplace 变换**：记 $Y(s) = \mathcal{L}[y(x)]$。利用零初值下的导数变换公式 $\mathcal{L}[y^{(k)}] = s^k Y(s)$ 与 $\mathcal{L}[x] = \frac{1}{s^2}$，得

   $$
   (s^4 + 2s^2 + 1)Y(s) = \frac{1}{s^2} \implies Y(s) = \frac{1}{s^2(s^2 + 1)^2}
   $$

2. **把 $s^2$ 看作整体裂项**：令 $u = s^2$，则

   $$
   \frac{1}{u(u + 1)^2} = \frac{(u + 1) - u}{u(u + 1)^2} = \frac{1}{u(u + 1)} - \frac{1}{(u + 1)^2} = \frac{1}{u} - \frac{1}{u + 1} - \frac{1}{(u + 1)^2}
   $$

   换回 $u = s^2$：

   $$
   Y(s) = \frac{1}{s^2} - \frac{1}{s^2 + 1} - \frac{1}{(s^2 + 1)^2}
   $$

3. **逐项求逆变换**（重点算第三项 $\mathcal{L}^{-1}\!\left[\frac{1}{(s^2+1)^2}\right]$）：
   - 前两项直接查表：$\mathcal{L}^{-1}\!\left[\frac{1}{s^2}\right] = x$，$\mathcal{L}^{-1}\!\left[\frac{1}{s^2 + 1}\right] = \sin x$；
   - 第三项用卷积定理（或像函数求导凑分子）：因为 $\frac{1}{s^2 + 1} = \mathcal{L}[\sin x]$，所以

     $$
     \begin{aligned}
     \mathcal{L}^{-1}\!\left[\frac{1}{(s^2 + 1)^2}\right] &= \sin x * \sin x = \int_0^x \sin\tau \sin(x - \tau)\,\mathrm{d}\tau \\
     &= \frac{1}{2}\int_0^x \bigl[\cos(2\tau - x) - \cos x\bigr]\,\mathrm{d}\tau = \frac{1}{2}(\sin x - x\cos x)
     \end{aligned}
     $$

   三项合并，得唯一解：

   $$
   y(x) = x - \sin x - \frac{1}{2}(\sin x - x\cos x) = x - \frac{3}{2}\sin x + \frac{1}{2}x\cos x
   $$

   （验算：$y(0) = 0$，$y' = 1 - \cos x - \frac{1}{2}x\sin x \implies y'(0) = 0$，$y'' = \frac{1}{2}\sin x - \frac{1}{2}x\cos x \implies y''(0) = 0$，$y^{(3)} = \frac{1}{2}x\sin x \implies y^{(3)}(0) = 0$，且 $y^{(4)} + 2y'' + y = x$，毫厘不差！）

**易错提醒**：记住高频逆变换对 **$\mathcal{L}^{-1}\!\left[\frac{2\omega^3}{(s^2 + \omega^2)^2}\right] = \sin\omega x - \omega x\cos\omega x$** 以及 **$\mathcal{L}^{-1}\!\left[\frac{2\omega s}{(s^2 + \omega^2)^2}\right] = x\sin\omega x$**（后者由 $-\frac{\mathrm{d}}{\mathrm{d}s}\left(\frac{\omega}{s^2+\omega^2}\right) = \mathcal{L}[x\sin\omega x]$ 一行秒推），在考场上遇到二重纯虚根能节省大量积分时间。

</details>

**思考与小练 2**：（北航 2025 春第 13 周作业第 1 题）用 Laplace 变换求解一阶非齐次线性微分方程组初值问题：

$$
\begin{cases}
x' + x - y = \mathrm{e}^t \\
y' + 3x - 2y = 2\mathrm{e}^t \\
x(0) = 1,\quad y(0) = 1
\end{cases}
$$

（提示：取变换后别忘把 $-x(0) = -1$ 和 $-y(0) = -1$ 移到等号右边合并进分式！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：两边同时取 Laplace 变换，注意 $\mathcal{L}[x'] = sX(s) - 1,\ \mathcal{L}[y'] = sY(s) - 1$，先用 Cramer 法则或加减消元解出 $X(s), Y(s)$ 再遮盖裂项。

**完整解答**：

1. **取正变换列线性代数方程组**：记 $X(s) = \mathcal{L}[x(t)],\ Y(s) = \mathcal{L}[y(t)]$，代入 $x(0) = y(0) = 1$：

   $$
   \begin{cases}
   (s + 1)X(s) - Y(s) = 1 + \dfrac{1}{s - 1} = \dfrac{s}{s - 1} \\[8pt]
   3X(s) + (s - 2)Y(s) = 1 + \dfrac{2}{s - 1} = \dfrac{s + 1}{s - 1}
   \end{cases}
   $$

2. **消元求解 $X(s)$ 与 $Y(s)$**：由第一式得 $Y(s) = (s + 1)X(s) - \frac{s}{s - 1}$，代入第二式：

   $$
   \bigl[3 + (s - 2)(s + 1)\bigr]X(s) - \frac{s(s - 2)}{s - 1} = \frac{s + 1}{s - 1}
   $$

   注意到左端系数 $s^2 - s + 1$？慢着，重算：$(s - 2)(s + 1) + 3 = s^2 - s - 2 + 3 = s^2 - s + 1$！右端合并为 $\frac{s^2 - 2s + s + 1}{s - 1} = \frac{s^2 - s + 1}{s - 1}$！
   两边的二次三项式 $(s^2 - s + 1)$ 竟然**整块一模一样直接约掉**！

   $$
   (s^2 - s + 1)X(s) = \frac{s^2 - s + 1}{s - 1} \implies X(s) = \frac{1}{s - 1}
   $$

   再代回 $Y(s)$：

   $$
   Y(s) = \frac{s + 1}{s - 1} - \frac{s}{s - 1} = \frac{1}{s - 1}
   $$

3. **取逆变换得最终解**：

   $$
   x(t) = \mathrm{e}^t, \qquad y(t) = \mathrm{e}^t
   $$

   （验算：$x(0) = y(0) = 1$；代入第一式 $\mathrm{e}^t + \mathrm{e}^t - \mathrm{e}^t = \mathrm{e}^t$，代入第二式 $\mathrm{e}^t + 3\mathrm{e}^t - 2\mathrm{e}^t = 2\mathrm{e}^t$，全对！如果本题用传统方法还得先算共轭复特征根 $\frac{1 \pm \mathrm{i}\sqrt{3}}{2}$ 写一大串三角函数最后发现系数全消成 $0$，Laplace 变换两步就把零模态自动过滤掉了！）

**易错提醒**：这就是 Laplace 变换解特定初值问题最爽的地方——如果初值恰好没有激发系统的复特征振荡模态，$X(s)$ 分子分母会自动约去特征因式，省去大量无用功。

</details>

**思考与小练 3**：（北航教材 §2.4 勘误表重点习题 P79 题 6）试用 Laplace 变换法求解一次变系数初值问题：

$$
t y'' + (t - 1)y' - y = 0, \qquad y(0) = 5,\quad y'(0) = -5
$$

（注：实际上本题只给 $y'(0) = -5$ 即可唯一确定解，因为令 $t = 0$ 代入原方程自动要求 $-y'(0) - y(0) = 0 \implies y(0) = -y'(0) = 5$！提示：利用 $\mathcal{L}[t g(t)] = -\frac{\mathrm{d}}{\mathrm{d}s}\mathcal{L}[g(t)]$ 将原二阶方程化为关于 $Y(s)$ 的一阶微分方程。）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先令 $t = 0$ 代入原方程看出相容初值 $y(0) = -y'(0) = 5$，再用像函数求导公式处理 $t y''$ 和 $t y'$。

**完整解答**：

1. **挖掘 $t = 0$ 处的隐含初值**：假设光滑解在 $t = 0$ 处二阶导有限，令 $t = 0$ 代入原方程得 $0 - y'(0) - y(0) = 0 \implies y(0) = -y'(0) = 5$。
2. **两边取 Laplace 变换**：记 $Y(s) = \mathcal{L}[y(t)]$，则 $\mathcal{L}[y'] = sY - 5$，$\mathcal{L}[y''] = s^2 Y - 5s + 5$。利用 $\mathcal{L}[t g(t)] = -\frac{\mathrm{d}}{\mathrm{d}s}\mathcal{L}[g(t)]$：

   $$
   -\frac{\mathrm{d}}{\mathrm{d}s}(s^2 Y - 5s + 5) - \frac{\mathrm{d}}{\mathrm{d}s}(sY - 5) - (sY - 5) - Y = 0
   $$

   展开求导：

   $$
   -(2s Y + s^2 Y' - 5) - (Y + s Y') - sY + 5 - Y = 0
   $$

   合并整理得关于 $Y(s)$ 的一阶线性微分方程：

   $$
   s(s + 1)Y'(s) + (3s + 2)Y(s) = 10
   $$

3. **解像函数的一阶线性方程**：除以 $s(s + 1)$ 得 $Y' + \left(\frac{2}{s} + \frac{1}{s + 1}\right)Y = \frac{10}{s(s + 1)}$，积分因子为 $\mu(s) = s^2(s + 1)$！两边同乘 $s^2(s + 1)$ 一步变成全导数：

   $$
   \bigl[s^2(s + 1)Y(s)\bigr]' = 10s \implies s^2(s + 1)Y(s) = 5s^2 + C
   $$

   于是 $Y(s) = \frac{5}{s + 1} + \frac{C}{s^2(s + 1)}$。由像函数无穷远性质 $\lim_{s \to +\infty} s Y(s) = y(0) = 5$（或检查 $C \ne 0$ 时 $\frac{1}{s^2(s+1)} = \frac{1}{s^2} - \frac{1}{s} + \frac{1}{s+1}$ 逆变换为 $t - 1 + \mathrm{e}^{-t}$，在 $t = 0$ 处一阶导为 $0$、函数值为 $0$，代入原方程验证：$t(\mathrm{e}^{-t}) + (t - 1)(1 - \mathrm{e}^{-t}) - (t - 1 + \mathrm{e}^{-t}) = t\mathrm{e}^{-t} + t - t\mathrm{e}^{-t} - 1 + \mathrm{e}^{-t} - t + 1 - \mathrm{e}^{-t} \equiv 0$！天哪，$t - 1 + \mathrm{e}^{-t}$ 满足 $y(0) = 0, y'(0) = 0$，竟然也是齐次解？！再查它的二阶导在 $0$ 处为 $1$！为什么一个二阶方程 $y(0)=5, y'(0)=-5$ 会有任意常数 $C$？因为 **$t = 0$ 是首项系数 $t y''$ 为零的奇点**，初值唯一性定理在奇点 $t = 0$ 处不适用！）：
   取逆变换：

   $$
   y(t) = 5\mathrm{e}^{-t} + C(t - 1 + \mathrm{e}^{-t}) = C(t - 1) + (5 + C)\mathrm{e}^{-t} \quad (C \in \mathbb{R})
   $$

   检验：对任意 $C \in \mathbb{R}$，都有 $y(0) = -C + 5 + C = 5$，$y'(0) = C - (5 + C) = -5$，且代回原方程恒等于 $0$！（当 $C = 0$ 时即为最简特解 $y = 5\mathrm{e}^{-t}$。）

**易错提醒**：这道教材习题太经典了！因为 $t = 0$ 是首项系数 $a_0(t) = t$ 为零的**奇点**，在 $t = 0$ 给定初值时，相容条件下竟然存在含任意常数 $C$ 的无穷多条光滑解！通过 Laplace 变换积分常数 $C$ 把全部解一网打尽，正好印证了第 7 讲“连续区间首项系数不能为零”的定理边界。

</details>
