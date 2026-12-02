---
title: "第 9 讲：广义积分"
description: "厘清无穷积分与瑕积分的多奇点拆分纪律，立稳两把相反的 p-积分与对数标尺，彻底攻克振荡广义积分的绝对收敛、条件收敛及 Dirichlet 与 Abel 判别法。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

第 7 章的普通定积分立下了两条铁规矩：**积分区间 $[a, b]$ 必须有限长**，且**被积函数 $f(x)$ 在 $[a, b]$ 上必须有界**。可工程与概率统计里到处都是违规者：正态分布密度要在 $(-\infty, +\infty)$ 全实轴上算总概率，点电荷移到无穷远要在 $[a, +\infty)$ 上算功，而圆弧侧面积上一讲刚碰到了分母趋零炸开的 $\int_0^1 \frac{\mathrm{d}x}{\sqrt{1 - x^2}}$。

怎么把定积分延伸到这两块禁区？思路只有一句话：**先截断在安全的有限有界闭区间上算普通定积分，再让截断边界去跑极限**。由此诞生了两类**广义积分（反常积分）**——无穷区间上的积分与无界函数的瑕积分。

## 两类广义积分定义与“多奇点独立拆开”铁律

### 无穷积分与双侧无穷的“非主值”禁区

设 $f(x)$ 在 $[a, +\infty)$ 上对任意 $A > a$ 均在 $[a, A]$ 可积，定义

$$
\int_a^{+\infty} f(x)\,\mathrm{d}x = \lim_{A \to +\infty} \int_a^A f(x)\,\mathrm{d}x.
$$

极限存在（有限！）称为**收敛**，极限不存在（为 $\infty$ 或振荡）称为**发散**。同理定义 $\int_{-\infty}^b f(x)\,\mathrm{d}x = \lim_{B \to -\infty} \int_B^b f(x)\,\mathrm{d}x$。

**考场第一颗大雷——双侧无穷积分 $\int_{-\infty}^{+\infty} f(x)\,\mathrm{d}x$**：定义规定必须任取一个中间分界点 $c$（通常取 $c = 0$）拆成两半：

$$
\int_{-\infty}^{+\infty} f(x)\,\mathrm{d}x = \int_{-\infty}^0 f(x)\,\mathrm{d}x + \int_0^{+\infty} f(x)\,\mathrm{d}x,
$$

**当且仅当左半段（$B \to -\infty$）与右半段（$A \to +\infty$）两个极限各自独立存在有限时，才称原双侧无穷积分收敛**！绝不允许绑在一起算对称截断 $\lim_{A \to +\infty} \int_{-A}^A f(x)\,\mathrm{d}x$（那叫柯西主值，不是广义积分收敛！），**在确认收敛之前更不允许用“奇函数在 $(-\infty, +\infty)$ 上积分为 $0$”**！

看 2023 秋与 2024 秋期末连考两年的选择题对比：

- $\int_{-\infty}^{+\infty} \sin x\,\mathrm{d}x$ 与 $\int_{-\infty}^{+\infty} \frac{x}{1 + x^2}\,\mathrm{d}x$：虽然被积函数都是奇函数，但拆开看右半段 $\int_0^A \sin x\,\mathrm{d}x = 1 - \cos A$（振荡发散）和 $\int_0^A \frac{x}{1+x^2}\,\mathrm{d}x = \frac{1}{2}\ln(1+A^2) \to +\infty$（无穷发散），所以两个积分全都**发散**！
- $\int_{-\infty}^{+\infty} x e^{-x^2}\,\mathrm{d}x$：拆开看右半段 $\int_0^A x e^{-x^2}\,\mathrm{d}x = \left[-\frac{1}{2}e^{-x^2}\right]_0^A \to \frac{1}{2}$ 收敛，左半段同理趋于 $-\frac{1}{2}$ 也独立收敛，所以它**收敛且值等于 $0$**！

### 瑕积分（无界函数广义积分）与内部瑕点、混合奇点拆分

如果有限区间 $[a, b]$ 上某点 $c$ 附近函数无界（即 $\lim_{x \to c^+} |f(x)| = +\infty$ 或 $\lim_{x \to c^-} |f(x)| = +\infty$），点 $c$ 就叫**瑕点（奇点）**。

- 若右端点 $b$ 是唯一瑕点：$\int_a^b f(x)\,\mathrm{d}x = \lim_{\varepsilon \to 0^+} \int_a^{b - \varepsilon} f(x)\,\mathrm{d}x$；
- 若左端点 $a$ 是唯一瑕点：$\int_a^b f(x)\,\mathrm{d}x = \lim_{\varepsilon \to 0^+} \int_{a + \varepsilon}^b f(x)\,\mathrm{d}x$；
- **考场第二颗大雷——内部瑕点与多奇点混合积分**：只要区间内部藏着瑕点 $c \in (a, b)$，或者像 $\int_0^{+\infty} f(x)\,\mathrm{d}x$ 同时在 $0^+$（瑕点）和 $+\infty$（无穷远）两头有问题，**第一步必须在每个奇点处和中间安全点（如 $x = 1$）全部切开，让每一小段最多只含一个端点奇点**！**只要其中有任何一小段发散，整个积分直接判发散，绝不允许正负无穷相抵消**！
  看最经典的惨案：算 $\int_{-1}^1 \frac{\mathrm{d}x}{x^2}$，如果不看内部瑕点 $x = 0$ 直接套 Newton-Leibniz 写成 $\left[-\frac{1}{x}\right]_{-1}^1 = -1 - 1 = -2$，一个正函数积出了负数，荒谬绝伦！正确做法是拆成 $\int_{-1}^0 + \int_0^1$，右半段 $\lim_{\varepsilon\to 0^+}\left[-\frac{1}{x}\right]_\varepsilon^1 = +\infty$，直接发散！再看 2024 秋期末真题二(4)：计算 $\int_0^4 \frac{\mathrm{d}x}{\sqrt{|x - 2|}}$，先指明 $x = 2$ 是内部瑕点，拆成 $\lim_{\varepsilon_1\to 0^+}\int_0^{2-\varepsilon_1} (2-x)^{-1/2}\,\mathrm{d}x + \lim_{\varepsilon_2\to 0^+}\int_{2+\varepsilon_2}^4 (x-2)^{-1/2}\,\mathrm{d}x = 2\sqrt{2} + 2\sqrt{2} = 4\sqrt{2}$。

## 两把方向相反的 $p$-积分标尺与非负比较判别法

判断广义积分敛散性，全靠把复杂的被积函数跟我们已经彻底算清楚的“标准尺子”比快慢。最核心的两把 $p$-积分尺子在无穷远和瑕点处的**收敛不等号方向刚好相反**，千万别背串了：

| 标尺位置 | 标准积分形式 | 收敛充要条件 | 发散充要条件 | 几何直觉一句话记牢 |
| --- | --- | --- | --- | --- |
| **无穷远处**（$x \to +\infty$） | $\displaystyle\int_a^{+\infty} \frac{\mathrm{d}x}{x^p}\ (a > 0)$ | **$p > 1$** | **$p \le 1$** | 尾巴无限长，曲线必须**压得比 $\frac{1}{x}$ 更快**才能封住面积 |
| **瑕点附近**（$x \to a^+$ 或 $b^-$） | $\displaystyle\int_a^b \frac{\mathrm{d}x}{(x - a)^q}\ (a < b)$ | **$q < 1$** | **$q \ge 1$** | 竖墙贴在 $a$，曲线必须**炸得比 $\frac{1}{x-a}$ 更缓**才不会漏顶 |
| **无穷远对数精细尺** | $\displaystyle\int_2^{+\infty} \frac{\mathrm{d}x}{x^p \ln^r x}$ | **$p > 1$（任意 $r$）**，或 **$p = 1$ 且 $r > 1$** | **$p < 1$（任意 $r$）**，或 **$p = 1$ 且 $r \le 1$** | 对数比任何正幂 $x^\varepsilon$ 都慢，只在临界刀锋 $p=1$ 时决定生死！ |

（这解释了 2023 秋期末选 5A 为什么 $\int_0^{+\infty} \frac{\mathrm{d}x}{x^p}$ 对一切 $p \in \mathbb{R}$ 恒发散：在 $x = 1$ 拆成 $\int_0^1 x^{-p}\,\mathrm{d}x + \int_1^{+\infty} x^{-p}\,\mathrm{d}x$，前段收敛要求 $p < 1$，后段收敛要求 $p > 1$，交集为空！）

### 非负函数的比较判别法与等价/极限形式

设在奇点附近（如 $x \ge a$ 或 $x \to a^+$）被积函数**非负** $f(x) \ge 0,\ g(x) > 0$（若恒非正加负号即可；**变号函数严禁直接套比较判别法**！）：

- **不等式形式**：若 $0 \le f(x) \le g(x)$，则“**大的收敛 $\implies$ 小的必收敛；小的发散 $\implies$ 大的必发散**”。
- **极限形式（考场最快！）**：计算比值极限 $\lim \frac{f(x)}{g(x)} = L$（在 $x \to +\infty$ 或瑕点 $x \to c$ 处取极限）：
  - 若 **$0 < L < +\infty$**（即 $f(x) \sim L g(x)$ 同阶）：$\int f$ 与 $\int g$ **同敛散**！
  - 若 **$L = 0$**（即 $f$ 比 $g$ 更小）：若 $\int g$ 收敛，则 $\int f$ 必收敛！（例如证 $\int_1^{+\infty} \frac{\ln(1 + x^2)}{x^p}\,\mathrm{d}x$ 在 $p > 1$ 时收敛：取中间指数 $s = \frac{p + 1}{2} > 1$，因 $\lim_{x\to+\infty} \frac{\ln(1+x^2)/x^p}{1/x^s} = \lim_{x\to+\infty} \frac{\ln(1+x^2)}{x^{(p-1)/2}} = 0$ 且 $\int_1^{+\infty} x^{-s}\,\mathrm{d}x$ 收敛，立得原积分收敛！这一招“在 $1$ 和 $p$ 之间劈一半借 $\varepsilon = \frac{p-1}{2}$ 吃掉对数”在证明题里百发百中！）
  - 若 **$L = +\infty$**（即 $f$ 比 $g$ 更大）：若 $\int g$ 发散，则 $\int f$ 必发散！

做选择填空题时，把每个奇点附近的因子直接做**等价无穷小/无穷大替换**（例如 $\int_2^{+\infty} \frac{e^{1/x} - 1}{\sqrt{x}}\,\mathrm{d}x$，当 $x \to +\infty$ 时 $\frac{1}{x} \to 0$，分子 $e^{1/x} - 1 \sim \frac{1}{x}$，整个被积式 $\sim \frac{1}{x^{3/2}}$，指数 $\frac{3}{2} > 1$ 一秒判收敛！）。

## 振荡变号广义积分：绝对收敛、条件收敛与 D-A 双判别法

一旦被积函数在无穷区间上正负交替摆动（最典型是含 $\sin x, \cos x$），比较判别法立刻失灵。这时我们先把问题分成两层：

- **绝对收敛**：若加上绝对值后的非负积分 $\int_a^{+\infty} |f(x)|\,\mathrm{d}x$ 收敛，由 Cauchy 收敛准则 $\left|\int_{A_1}^{A_2} f\right| \le \int_{A_1}^{A_2} |f| < \varepsilon$ 立知原积分 $\int_a^{+\infty} f(x)\,\mathrm{d}x$ **必定收敛**，此时称原积分**绝对收敛**。
- **条件收敛**：若原积分 $\int_a^{+\infty} f(x)\,\mathrm{d}x$ 收敛，但加上绝对值后 $\int_a^{+\infty} |f(x)|\,\mathrm{d}x$ **发散**，则称原积分**条件收敛**（全靠正负波峰波谷相互抵消才勉强收敛，如最著名的狄利克雷积分 $\int_1^{+\infty} \frac{\sin x}{x}\,\mathrm{d}x$）。

### 期末必考 10～12 分大题：三步满分解题模板

北航近四年期末卷**每一年都有一道 10～12 分的振荡广义积分绝对/条件收敛大题**（2021 五、2022 四、2023 五）！题目形态高度统一，比如讨论 $\int_1^{+\infty} \frac{\ln^k x \cdot \sin ax}{x^p}\,\mathrm{d}x$。考场上严格按下面三块模板书写，稳拿全分：

#### 模板第 1 块：当 $p > 1$ 时证绝对收敛（放大绝对值吃对数）

取绝对值抹掉正弦：$\left|\frac{\ln x \sin x}{x^p}\right| \le \frac{\ln x}{x^p}$。取 $q = \frac{p + 1}{2} > 1$，由 $\lim_{x \to +\infty} \frac{\ln x / x^p}{1 / x^q} = \lim_{x \to +\infty} \frac{\ln x}{x^{(p-1)/2}} = 0$ 及 $\int_1^{+\infty} \frac{\mathrm{d}x}{x^q}$ 收敛（$q > 1$），由比较判别法极限形式知绝对收敛！

#### 模板第 2 块：当 $0 < p \le 1$ 时证**非绝对收敛**（平方降幂倍角拆项法！）

怎么证明加了绝对值的 $\int_1^{+\infty} \frac{\ln(1+x)|\sin x|}{x^p}\,\mathrm{d}x$ 发散？直接看 $|\sin x|$ 有无数个零点没法往下放缩成正数，**北航标准破局绝招是利用 $0 \le |\sin x| \le 1 \implies |\sin x| \ge \sin^2 x = \frac{1 - \cos 2x}{2}$**！（遇到 $|\cos x|$ 同理 $\ge \cos^2 x = \frac{1 + \cos 2x}{2}$！）

$$
\left|\frac{\ln(1 + x)\sin x}{x^p}\right| \ge \frac{\ln(1 + x)\sin^2 x}{x^p} = \frac{\ln(1 + x)}{2x^p} - \frac{\ln(1 + x)\cos 2x}{2x^p}.
$$

看右边拆出来的这两项：

- 第一项 $\int_1^{+\infty} \frac{\ln(1 + x)}{2x^p}\,\mathrm{d}x$：当 $x \ge 2$ 时 $\frac{\ln(1+x)}{2x^p} \ge \frac{\ln 3}{2x^p}$，因 $p \le 1$，由比较判别法知**发散**；
- 第二项 $\int_1^{+\infty} \frac{\ln(1 + x)\cos 2x}{2x^p}\,\mathrm{d}x$：套下面的 Dirichlet 判别法立知**收敛**！
- “发散 $-$ 收敛”必然**发散**（否则若差收敛，加上收敛的第二项就推出第一项收敛，矛盾），再由比较判别法知绝对值积分发散，故**非绝对收敛**！

#### 模板第 3 块：用 Dirichlet 或 Abel 判别法证原积分收敛

把两个振荡判别法的条件并排对比，一秒选准谁配谁：

| 判别法 | 对因子 $f(x)$ 的要求 | 对因子 $g(x)$ 的要求（在充分大 $[X_0, +\infty)$ 上即可！） | 典型搭档组合 |
| --- | --- | --- | --- |
| **Dirichlet（狄利克雷）判别法** | 变上限积分 $F(A) = \int_a^A f(x)\,\mathrm{d}x$ 对一切 $A \ge a$ **有界**：$\lvert F(A) \rvert \le M$ | $g(x)$ **单调**且 **$\lim_{x \to +\infty} g(x) = 0$** | $f(x) = \sin ax,\ \cos ax$ 或 $e^{\cos x}\sin x$；$g(x) = \dfrac{1}{x^p},\ \dfrac{\ln x}{x^p}\ (p > 0)$ |
| **Abel（阿贝尔）判别法** | 广义积分 $\int_a^{+\infty} f(x)\,\mathrm{d}x$ **本身收敛** | $g(x)$ **单调且有界**（**不需要趋于 $0$**！） | $f(x)$ 是已用 Dirichlet 证完收敛的积分；$g(x) = \arctan x,\ e^{-1/x},\ \cos\dfrac{2x}{1+x^2}$ |

**阅卷细节特别提醒**：在用 Dirichlet 判别法验证含对数的 $g(x) = \frac{\ln x}{x^p}\ (p > 0)$ 单调趋于 $0$ 时，因为它一开始从 $x = 1$（值为 $0$）先往上涨了一小段才开始单调递减，**卷面上务必求一次导写明**：$g'(x) = \frac{1 - p\ln x}{x^{p+1}}$，当 $x > e^{1/p}$ 时 $g'(x) < 0$，故 $g(x)$ 在 $[e^{1/p}, +\infty)$ 上单调递减且 $\lim_{x\to+\infty} g(x) = 0$（前一段有限区间 $[1, e^{1/p}]$ 上连续自然可积，不影响无穷远敛散性！）。

### 顺手掌握：$\Gamma$（伽马）函数与递推阶乘

课程末尾介绍的 Euler 积分 **Gamma 函数**本身就是一个带参数的混合广义积分：

$$
\Gamma(s) = \int_0^{+\infty} x^{s - 1} e^{-x}\,\mathrm{d}x.
$$

为什么定义域是 **$s > 0$**？拆成 $\int_0^1 + \int_1^{+\infty}$：无穷远处 $e^{-x}$ 指数衰减压倒任何幂次，永远收敛；唯独左端 $x \to 0^+$ 时被积式 $\sim \frac{1}{x^{1 - s}}$，套瑕积分尺子 $1 - s < 1 \iff s > 0$！用一次分部积分立刻导出阶乘递推性质：

$$
\Gamma(s + 1) = s\Gamma(s), \qquad \Gamma(1) = 1 \implies \Gamma(n + 1) = n!\ (n \in \mathbb{N}), \qquad \Gamma\!\left(\frac{1}{2}\right) = 2\int_0^{+\infty} e^{-t^2}\,\mathrm{d}t = \sqrt{\pi}.
$$

遇到 $\int_0^{+\infty} x^m e^{-x^k}\,\mathrm{d}x$ 这类定值计算，令 $u = x^k$ 一秒套 $\Gamma$ 函数直接报答案！

**思考与小练 1**（2021 秋期末真题二(2) & 2022 秋期末真题二(1) 广义积分精确求值）：计算下列两个收敛的广义积分：

1. $\int_1^{+\infty} \frac{\ln x}{(1 + x)^2}\,\mathrm{d}x$；
2. $\int_0^{+\infty} \frac{\arctan x}{(1 + x^2)^{\frac{3}{2}}}\,\mathrm{d}x$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：凡是要求“计算广义积分的具体值”，核心动作是**先算有限上限 $[a, A]$ 的定积分（或先求不定积分原函数），最后严格令 $A \to +\infty$ 取极限**！第 1 题“对数 $\times$ 二次分式”用分部积分法，但有个极妙的防坑技巧：把 $\frac{1}{(1+x)^2}\,\mathrm{d}x$ 凑原函数时，别光写 $-\frac{1}{1+x}$，加上常数 $1$ 写成 $\mathrm{d}\left(1 - \frac{1}{1+x}\right) = \mathrm{d}\left(\frac{x}{1+x}\right)$ 或留着拆部分分式，边界极限一秒口算！第 2 题看到 $(1 + x^2)^{3/2}$ 和 $\arctan x$，令 $x = \tan t\ (t \in [0, \frac{\pi}{2}))$ 三角代换，瞬间化为普通有限区间上的 $\int_0^{\pi/2} t\cos t\,\mathrm{d}t$！

**完整解答**：

**（1）** 对任意 $A > 1$，将 $\frac{1}{(1 + x)^2}\,\mathrm{d}x = -\mathrm{d}\left(\frac{1}{1 + x}\right)$ 凑入微分号做分部积分：

$$
\int_1^A \frac{\ln x}{(1 + x)^2}\,\mathrm{d}x = \left[-\frac{\ln x}{1 + x}\right]_1^A + \int_1^A \frac{1}{x(1 + x)}\,\mathrm{d}x = -\frac{\ln A}{1 + A} + \int_1^A \left(\frac{1}{x} - \frac{1}{1 + x}\right)\mathrm{d}x
$$

$$
= -\frac{\ln A}{1 + A} + \left[\ln\frac{x}{1 + x}\right]_1^A = -\frac{\ln A}{1 + A} + \ln\frac{A}{1 + A} - \ln\frac{1}{2}.
$$

令 $A \to +\infty$，因为 $\lim_{A \to +\infty} \frac{\ln A}{1 + A} = 0$ 且 $\lim_{A \to +\infty} \ln\frac{A}{1 + A} = \ln 1 = 0$，故

$$
\int_1^{+\infty} \frac{\ln x}{(1 + x)^2}\,\mathrm{d}x = 0 + 0 + \ln 2 = \ln 2.
$$

**（2）** 作第二类换元 $x = \tan t$，当 $x$ 从 $0$ 趋于 $+\infty$ 时，$t$ 从 $0$ 趋于 $\frac{\pi}{2}^-$，且 $\mathrm{d}x = \sec^2 t\,\mathrm{d}t$，$(1 + x^2)^{\frac{3}{2}} = \sec^3 t$（因 $t \in [0, \frac{\pi}{2})$ 时 $\sec t > 0$）。代入化简得无瑕点的正常积分：

$$
\int_0^{+\infty} \frac{\arctan x}{(1 + x^2)^{\frac{3}{2}}}\,\mathrm{d}x = \int_0^{\frac{\pi}{2}} \frac{t \cdot \sec^2 t}{\sec^3 t}\,\mathrm{d}t = \int_0^{\frac{\pi}{2}} t\cos t\,\mathrm{d}t.
$$

分部积分得 $\int_0^{\frac{\pi}{2}} t\,\mathrm{d}(\sin t) = \bigl[t\sin t\bigr]_0^{\frac{\pi}{2}} - \int_0^{\frac{\pi}{2}} \sin t\,\mathrm{d}t = \frac{\pi}{2} + \bigl[\cos t\bigr]_0^{\frac{\pi}{2}} = \frac{\pi}{2} - 1$。

**易错提醒**：看第 1 题裂项 $\int_1^A (\frac{1}{x} - \frac{1}{1+x})\,\mathrm{d}x$——**千万别拆成两个独立的无穷积分 $\int_1^{+\infty}\frac{\mathrm{d}x}{x} - \int_1^{+\infty}\frac{\mathrm{d}x}{1+x}$**！因为拆开后两项各自都是 $+\infty$，写成 $+\infty - \infty$ 直接违规扣分！必须在有限上限 $A$ 下合并成单个对数 $\ln\frac{x}{1+x}$ 后再令 $A \to +\infty$！

</details>

**思考与小练 2**（2024 秋期末真题六：带参数 $p$ 的全范围敛散性分类讨论）：讨论广义积分

$$
\int_1^{+\infty} \frac{\ln(1 + x^2)}{x^p}\,\mathrm{d}x \quad (p > 0)
$$

的敛散性。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：在 $[1, +\infty)$ 上被积函数恒正且连续，没有瑕点，只需看 $x \to +\infty$ 处的衰减速度。对着第三把“无穷远对数精细尺”一眼看穿答案：$p > 1$ 收敛，$0 < p \le 1$ 发散！卷面上分两段用比较判别法严密写出即可。

**完整解答**：在 $[1, +\infty)$ 上被积函数 $f(x) = \frac{\ln(1 + x^2)}{x^p} > 0$ 且连续，属非负无穷积分。按参数 $p > 0$ 与临界值 $1$ 的大小关系分两类讨论：

- **当 $0 < p \le 1$ 时**：对一切 $x \ge 1$，有 $\ln(1 + x^2) \ge \ln(1 + 1) = \ln 2 > 0$，故

$$
\frac{\ln(1 + x^2)}{x^p} \ge \frac{\ln 2}{x^p}.
$$

因 $p \le 1$ 时基准积分 $\int_1^{+\infty} \frac{\mathrm{d}x}{x^p}$ 发散，由比较判别法知原广义积分**发散**。

- **当 $p > 1$ 时**：取中间常数 $q = \frac{p + 1}{2}$，满足 $1 < q < p$（即 $p - q = \frac{p - 1}{2} > 0$）。计算与 $\frac{1}{x^q}$ 的比值极限（用 L'Hospital 法则）：

$$
\lim_{x \to +\infty} \frac{\dfrac{\ln(1 + x^2)}{x^p}}{\dfrac{1}{x^q}} = \lim_{x \to +\infty} \frac{\ln(1 + x^2)}{x^{p - q}} = \lim_{x \to +\infty} \frac{\dfrac{2x}{1 + x^2}}{(p - q)x^{p - q - 1}} = \lim_{x \to +\infty} \frac{2}{(p - q)(x^{p - q} + x^{p - q - 2})} = 0.
$$

因 $q > 1$ 时基准积分 $\int_1^{+\infty} \frac{\mathrm{d}x}{x^q}$ 收敛，由比较判别法的极限形式（$L = 0$ 情形）知原广义积分**收敛**。

综上，当 $p > 1$ 时原积分收敛；当 $0 < p \le 1$ 时原积分发散。

**易错提醒**：在 $p > 1$ 时千万别直接拿 $\frac{1}{x^p}$ 作比较函数！因为比出来 $\lim \ln(1+x^2) = +\infty$，小尺子收敛、比它大无穷倍是什么结论也得不出来的！必须从指数 $p > 1$ 里匀出一半余量取 $q = \frac{p+1}{2} > 1$ 去压服分子的对数。

</details>

**思考与小练 3**（2023 秋期末压轴级真题五：Dirichlet + Abel + 平方降幂综合）：判断广义积分

$$
\int_1^{+\infty} \frac{e^{\cos x}\sin x \cdot \ln x}{x} \cdot \cos\frac{2x}{1 + x^2}\,\mathrm{d}x
$$

的敛散性；若收敛，请严格判别它是绝对收敛还是条件收敛。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：别被四个因子吓住，挨个扒皮看本质！

1. $\cos\frac{2x}{1 + x^2}$：当 $x \ge 1$ 时，$\frac{2x}{1 + x^2} \in (0, 1]$ 且随 $x$ 递增而单调递减趋于 $0$，所以 $\cos\frac{2x}{1 + x^2} \ge \cos 1 > 0$ 在 $[1, +\infty)$ 上**严格为正、单调递增趋于 $1$（单调有界！）**——这不就是为 **Abel 判别法**量身定做的配角吗！
2. $e^{\cos x}\sin x$：凑微分发现它的原函数恰好是 **$-e^{\cos x}$**，在 $[1, A]$ 上积分差被 $2e$ 死死封住有界！配单调趋零的 $\frac{\ln x}{x}$ 用 **Dirichlet 判别法**立知前半截收敛，再乘单调有界的 $\cos\frac{2x}{1+x^2}$ 用 **Abel 判别法**证出原积分收敛！
3. 加绝对值后：$e^{\cos x} \ge e^{-1}$，$\cos\frac{2x}{1+x^2} \ge \cos 1 > 0$，把两个正常数下界提出来后剩 $\frac{|\sin x|\ln x}{x}$，套标准“$|\sin x| \ge \sin^2 x = \frac{1-\cos 2x}{2}$”拆项秒证非绝对收敛！

**完整解答**：**结论：该广义积分条件收敛。** 分两步严格证明如下：

**第一步（证明原积分收敛）**：先考察积分 $\int_1^{+\infty} \frac{e^{\cos x}\sin x \cdot \ln x}{x}\,\mathrm{d}x$。

- 对任意 $A > 1$，有

$$
\left|\int_1^A e^{\cos x}\sin x\,\mathrm{d}x\right| = \left|-\int_1^A e^{\cos x}\,\mathrm{d}(\cos x)\right| = \bigl|e^{\cos 1} - e^{\cos A}\bigr| \le e + e = 2e,
$$

即变上限积分一致有界；

- 令 $g(x) = \frac{\ln x}{x}$，求导得 $g'(x) = \frac{1 - \ln x}{x^2}$。当 $x > e$ 时 $g'(x) < 0$，故 $g(x)$ 在 $[e, +\infty)$ 上单调递减，且 $\lim_{x \to +\infty} \frac{\ln x}{x} = 0$。

由 **Dirichlet 判别法**知，$\int_1^{+\infty} \frac{e^{\cos x}\sin x \cdot \ln x}{x}\,\mathrm{d}x$ 收敛。

再考察因子 $h(x) = \cos\frac{2x}{1 + x^2}$：当 $x \ge 1$ 时，令 $u(x) = \frac{2x}{1 + x^2}$，因 $u'(x) = \frac{2(1 - x^2)}{(1 + x^2)^2} \le 0$，故 $u(x)$ 在 $[1, +\infty)$ 上单调递减且取值落在 $(0, 1] \subset (0, \frac{\pi}{2})$ 内；又余弦函数在 $(0, \frac{\pi}{2})$ 上严格递减，复合后 $h(x) = \cos u(x)$ 在 $[1, +\infty)$ 上**单调递增且有界**（$\cos 1 \le h(x) < 1$）。由 **Abel 判别法**知，原广义积分收敛！

**第二步（证明非绝对收敛）**：当 $x \ge 1$ 时，$e^{\cos x} \ge e^{-1} > 0$，$\cos\frac{2x}{1 + x^2} \ge \cos 1 > 0$，$\ln x \ge 0$，且 $|\sin x| \ge \sin^2 x = \frac{1 - \cos 2x}{2}$。故被积函数的绝对值满足下界放缩：

$$
\left|\frac{e^{\cos x}\sin x \cdot \ln x}{x}\cos\frac{2x}{1 + x^2}\right| \ge e^{-1}\cos 1 \cdot \frac{\sin^2 x \cdot \ln x}{x} = \frac{\cos 1}{2e}\left(\frac{\ln x}{x} - \frac{\cos 2x \cdot \ln x}{x}\right).
$$

- 其中 $\int_1^{+\infty} \frac{\ln x}{x}\,\mathrm{d}x = \lim_{A \to +\infty} \left[\frac{1}{2}\ln^2 x\right]_1^A = +\infty$ **发散**；
- 而 $\int_1^{+\infty} \frac{\cos 2x \cdot \ln x}{x}\,\mathrm{d}x$ 中，因 $\left|\int_1^A \cos 2x\,\mathrm{d}x\right| = \left|\frac{\sin 2A - \sin 2}{2}\right| \le 1$ 有界，且 $\frac{\ln x}{x}$ 在 $[e, +\infty)$ 单调递减趋于 $0$，由 Dirichlet 判别法知该项**收敛**。

因此右侧差式在 $[1, +\infty)$ 上的广义积分发散，由比较判别法知原积分的绝对值积分发散。结合第一步结论，原广义积分**条件收敛**。

**易错提醒**：这道真题把 Dirichlet、Abel、比较放缩和倍角降幂四个核心考点揉在了一道题里，每一步都有迹可循。做完这道题，第 9 章的大题套路你就彻底通关了。

</details>
