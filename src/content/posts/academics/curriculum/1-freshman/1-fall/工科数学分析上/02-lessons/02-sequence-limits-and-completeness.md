---
title: "第 2 讲：数列极限与实数完备性"
description: "拆透 ε-N 博弈语言、Stolz 定理双版本适用边界、递推数列单调有界五步法、实数完备性六大定理逻辑闭环与上下极限。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

中学讲极限常说“当 $n$ 越来越大时，$a_n$ 无限接近常数 $A$”。这句话听着顺耳，拿去做严密推理却处处漏风：数列 $a_n = 1 + \frac{1}{n}$ 随着 $n$ 增大也在“越来越接近 $0$”（距离从 $2$ 缩到 $1.5$、$1.1$、$1.01$），为什么它的极限不是 $0$？数列 $b_n = \frac{(-1)^n}{n}$ 在 $0$ 左右来回跳，甚至还会直接踩到 $0$（如果把分子改成 $\sin \frac{n\pi}{2}$），怎么刻画它“再也不跑远”？

为了彻底扔掉模糊的文学描述，数学分析用 $\varepsilon\text{-}N$ 语言把“无限逼近”改写成了一场可定量检验的攻防博弈；而当算不出极限的具体数值、却急需先确认极限“到底存不存在”时，前一讲埋下的实数完备性就会化身为六大等价定理登场。

## $\varepsilon\text{-}N$ 定义：一场“你给精度、我报时刻”的博弈

设 $\{a_n\}$ 是一列实数，$A$ 是一个定数。我们称 $\lim_{n\to\infty} a_n = A$（或 $a_n \to A$），严格定义是：

$$
\forall \varepsilon > 0,\ \exists N \in \mathbb{N}^*,\ \forall n > N:\quad |a_n - A| < \varepsilon.
$$

把这串符号拆成两个人打擂台，一辈子都不会忘：

- **挑刺者（$\forall \varepsilon > 0$）**：不管挑刺者给出多么苛刻的误差指标 $\varepsilon$（哪怕是 $10^{-6}$、$10^{-100}$），只要它是正数就行；
- **防守者（$\exists N \in \mathbb{N}^*$）**：我都能算出一个正整数门槛 $N$（允许 $N$ 依赖 $\varepsilon$，$\varepsilon$ 越小 $N$ 通常越大）；
- **永久锁死（$\forall n > N,\ |a_n - A| < \varepsilon$）**：跨过第 $N$ 项之后，**后面所有的项**全部老老实实待在开区间 $(A - \varepsilon, A + \varepsilon)$ 这条窄管道里，再也不许有一项跳出去。

这就一眼解释了前面两个困惑：$1 + \frac{1}{n}$ 对 $A = 0$ 而言，挑刺者只要拿 $\varepsilon = \frac{1}{2}$ 来考我，由于 $|1 + \frac{1}{n} - 0| > 1 > \frac{1}{2}$ 恒成立，我连一个合格的 $N$ 都交不出来；而 $a_n = \frac{\sin(n\pi/2)}{n}$ 哪怕中途无数次直接等于 $0$，定义里写的是 $|a_n - 0| < \varepsilon$（注意数列极限**不要求** $a_n \neq A$，常值数列 $a_n \equiv 1$ 的极限当然是 $1$！）。

### 用 $\varepsilon\text{-}N$ 定义证极限的四步套路

很多初学者怕定义证明题，是因为试图硬解 $|a_n - A| < \varepsilon$ 的精确根。其实**定义只要求 $N$ 存在，根本不要求找出最小的那个 $N$**！只要把 $|a_n - A|$ 适当放大成一个非常好解的单调式 $g(n)$，让 $g(n) < \varepsilon$ 就够了：

1. **定起点**：任给 $\varepsilon > 0$（若需要控制分母远离零，可先限定某一步之后的下标 $n > N_1$）；
2. **草稿放缩**：计算 $|a_n - A|$，通过缩小分母或放大分子，找到简单的 $g(n)$ 使 $|a_n - A| \le g(n)$ 且 $g(n) \to 0$；
3. **解出 $N$**：令 $g(n) < \varepsilon$ 反解出 $n > h(\varepsilon)$，取 $N = \max\{N_1, [h(\varepsilon)] + 1\} \in \mathbb{N}^*$；
4. **正推收尾**：写明“当 $n > N$ 时，$|a_n - A| \le g(n) < \varepsilon$”，证毕。

拿一个经典例子练手：证明当 $|q| < 1$ 时，$\lim_{n\to\infty} q^n = 0$。若 $q = 0$ 显然成立；若 $0 < |q| < 1$，令 $\frac{1}{|q|} = 1 + h$（则 $h > 0$）。任给 $\varepsilon > 0$，直接利用前一讲的 Bernoulli 不等式放缩分母：

$$
|q^n - 0| = \frac{1}{(1 + h)^n} \le \frac{1}{1 + nh} < \frac{1}{nh}.
$$

要使 $\frac{1}{nh} < \varepsilon$，只需 $n > \frac{1}{h\varepsilon}$！于是取 $N = \left[\frac{1}{h\varepsilon}\right] + 1$，当 $n > N$ 时立得 $|q^n - 0| < \frac{1}{nh} < \varepsilon$，连对数都不用取。

### 怎么写“不收敛于 $A$”与“发散”

按照 De Morgan 律把量词逐个翻转，$\lim_{n\to\infty} a_n \neq A$ 等价于：

$$
\exists \varepsilon_0 > 0,\ \forall N \in \mathbb{N}^*,\ \exists n > N:\quad |a_n - A| \ge \varepsilon_0.
$$

翻译成人话：挑刺者找到了一个致命正距离 $\varepsilon_0$，不管你把门槛 $N$ 往后推到第几亿项，后面总还能抓出至少一项 $a_n$ 离 $A$ 的距离不小于 $\varepsilon_0$。例如 $a_n = (-1)^n$ 对任何实数 $A$，总有 $|1 - A|$ 与 $|-1 - A|$ 之和 $\ge |1 - (-1)| = 2$，两者必有一个 $\ge 1$，取 $\varepsilon_0 = 1$ 即可证它对任何 $A$ 都不收敛。

**思考与小练 1**（2021 秋期中真题）：设 $\lim_{n\to\infty} x_n = a\ (a \neq 0)$，请严格使用数列极限的 $\varepsilon\text{-}N$ 定义证明 $\lim_{n\to\infty} \frac{1}{x_n} = \frac{1}{a}$。（提示：通分后分母里会出现一个讨厌的 $|x_n|$，直接解它跟 $\varepsilon$ 纠缠不清，先拿一个具体的精度比如 $\varepsilon_1 = \frac{|a|}{2}$ 把 $|x_n|$ 的下界锁住！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先通分看清敌人长什么样：

$$
\left|\frac{1}{x_n} - \frac{1}{a}\right| = \frac{|x_n - a|}{|a| \cdot |x_n|}.
$$

分子 $|x_n - a|$ 可以任意小，但分母里的 $|x_n|$ 随着 $n$ 变化——万一 $|x_n|$ 变得极小甚至等于 $0$，整个分式就会爆炸。好在 $x_n \to a \neq 0$，当 $n$ 足够大时，$x_n$ 离 $a$ 的距离不到 $|a|$ 的一半，因而 $|x_n|$ 至少保底有 $\frac{|a|}{2}$ 那么大！这就是极限定义证明里最经典的“两段取 $N$ 保号法”。

**完整解答**：

- **第一步（锁定分母下界）**：因为 $\lim_{n\to\infty} x_n = a$ 且 $a \neq 0$，对特定正数 $\varepsilon_1 = \frac{|a|}{2} > 0$，存在 $N_1 \in \mathbb{N}^*$，使得当 $n > N_1$ 时有 $|x_n - a| < \frac{|a|}{2}$。由绝对值三角不等式得

$$
|x_n| = |a - (a - x_n)| \ge |a| - |a - x_n| > |a| - \frac{|a|}{2} = \frac{|a|}{2} > 0.
$$

- **第二步（按任意精度压低分子）**：任给 $\varepsilon > 0$，对正数 $\varepsilon_2 = \frac{|a|^2}{2}\varepsilon > 0$，再次利用 $\lim_{n\to\infty} x_n = a$，存在 $N_2 \in \mathbb{N}^*$，使得当 $n > N_2$ 时有

$$
|x_n - a| < \frac{|a|^2}{2}\varepsilon.
$$

- **第三步（合二为一）**：取 $N = \max\{N_1, N_2\} \in \mathbb{N}^*$。则对任意 $n > N$，上述两式同时成立，于是

$$
\left|\frac{1}{x_n} - \frac{1}{a}\right| = \frac{|x_n - a|}{|a| \cdot |x_n|} < \frac{|x_n - a|}{|a| \cdot \frac{|a|}{2}} = \frac{2}{|a|^2}|x_n - a| < \frac{2}{|a|^2} \cdot \frac{|a|^2}{2}\varepsilon = \varepsilon.
$$

由极限定义知 $\lim_{n\to\infty} \frac{1}{x_n} = \frac{1}{a}$。

**易错提醒**：千万别在第一步没锁住 $|x_n| > \frac{|a|}{2}$ 之前就直接把 $|x_n|$ 当常数除过去——$N$ 只能依赖 $\varepsilon$ 和定值 $a$，最后报出来的 $N$ 表达式里绝不允许残留变量 $n$ 或 $x_n$！

</details>

## 收敛数列的性质与四则运算雷区

如果已知 $a_n \to A,\ b_n \to B$，以下几个性质既是选择题高频陷阱，也是大题推理的跳板：

- **唯一性与有界性**：极限若存在必唯一；收敛数列必有界（即存在 $M > 0$ 使**全体** $|a_n| \le M$——因为 $N$ 之后被 $A \pm 1$ 夹住，前 $N$ 项只有有限个数，取最大即可）。反之不成立，$(-1)^n$ 有界但发散。
- **保号性与保序性的“严宽不对称”**：
  - **极限严格保号推数列严格保号**：若 $A > 0$，对任意满足 $0 < c < A$ 的常数 $c$（如 $c = \frac{A}{2}$ 或 $\frac{2}{3}A$），都存在 $N$，当 $n > N$ 时 $a_n > c > 0$。
  - **数列严格不等取极限会变宽**：即使对每个 $n$ 都有 $a_n < b_n$，取完极限也只能得到 $A \le B$，**严格小于号保不住**！典型反例：$a_n = -\frac{1}{n} < \frac{1}{n} = b_n$，两边极限却相等，都是 $0$。
- **子列一致性**：$\lim_{n\to\infty} a_n = A$ 当且仅当它的任意子列 $\{a_{n_k}\}$ 都收敛于 $A$。实战中有两个直接推论：
  1. **找两个极限不同的子列（或一个发散子列）是证数列发散最快的方法**；
  2. **奇偶拼合充要判据**：$\lim_{n\to\infty} a_n = A \iff \lim_{k\to\infty} a_{2k} = A$ 且 $\lim_{k\to\infty} a_{2k-1} = A$（因为正整数被奇偶两列无缝覆盖，取 $N = \max\{2K_1, 2K_2 - 1\}$ 即可拼回全列）。

### 四则运算的两大禁区

当 $\lim a_n = A$ 且 $\lim b_n = B$ **都存在（有限）**时，和、差、积（以及 $B \neq 0$ 时的商）可以自由拆合。但考场上最容易误踩两颗雷：

1. **不能由和/积收敛倒推原数列收敛**：$(-1)^n + (-1)^{n+1} \equiv 0$ 收敛，但两项各自发散；同理 $\lim(a_1 a_2 \cdots a_n) = a$ 若 $a = 0$，也推不出 $a_n \to 1$（例如 $a_n = \frac{1}{2}$，乘积趋于 $0$，而 $a_n \to \frac{1}{2}$）。
2. **项数随 $n$ 增长的“无穷项和”绝不能拆成逐项极限相加**！看反例：

$$
s_n = \underbrace{\frac{1}{n^2 + 1} + \frac{1}{n^2 + 2} + \cdots + \frac{1}{n^2 + n}}_{\text{共 } n \text{ 项}} \quad \text{与} \quad t_n = \underbrace{\frac{1}{\sqrt{n^2 + 1}} + \frac{1}{\sqrt{n^2 + 2}} + \cdots + \frac{1}{\sqrt{n^2 + n}}}_{\text{共 } n \text{ 项}}.
$$

两者的单拎出一项都趋于 $0$，但如果写成“$0 + 0 + \cdots + 0 = 0$”，第二个就彻底错了！因为项数 $n$ 也在同步膨胀，$n \times 0$ 本质是 $\infty \cdot 0$ 未定式。标准解法是用**夹逼定理**：把每一项的分母统一换成最大分母（得下界）和最小分母（得上界）：

$$
\frac{n}{\sqrt{n^2 + n}} \le t_n \le \frac{n}{\sqrt{n^2 + 1}}.
$$

左右两边同除 $n$ 都趋于 $1$，由夹逼定理知 $\lim_{n\to\infty} t_n = 1$！（而 $s_n$ 夹在 $\frac{n}{n^2+n}$ 与 $\frac{n}{n^2+1}$ 之间，极限确实是 $0$。）

顺手记住两类必背夹逼结论与阶乘放缩：

- **幂和开 $n$ 次根由老大说了算**：对 $a_i > 0$，记 $M = \max_{1 \le i \le m} a_i$，由 $M^n \le a_1^n + \cdots + a_m^n \le m M^n$ 开 $n$ 次方（利用 $\sqrt[n]{m} \to 1$），立得 $\lim_{n\to\infty} \sqrt[n]{a_1^n + a_2^n + \cdots + a_m^n} = \max\{a_1, \dots, a_m\}$。
- **增长速度铁律**：当 $n \to \infty$ 时（$\alpha > 0,\ p > 0,\ a > 1$），

$$
\ln^\alpha n \ll n^p \ll a^n \ll n! \ll n^n,
$$

前一个除以紧挨着的后一个极限全都是 $0$；做部分和放缩时，$\frac{1}{n!} \le \frac{1}{n(n-1)} = \frac{1}{n-1} - \frac{1}{n}\ (n \ge 2)$ 可以直接裂项相消。

## Stolz 定理：数列求极限的离散洛必达

遇到“分子是累加和 $S_n = \sum_{k=1}^n u_k$，分母是增长尺度 $y_n$”的分式极限，夹逼往往放缩得太粗（首尾差得太远夹不拢）。这时把连续函数的导数比换成数列的**前向差分比**，就是 **Stolz（施托尔茨）定理**。北航真题对它的两个版本条件考得极细，少核对一条就会选错！

| 类型 | 严格前提条件（盯紧分母 $\{y_n\}$！） | 结论 |
| --- | --- | --- |
| $\dfrac{\cdot}{\infty}$ 型（最常用） | 分母 $\{y_n\}$ **严格单调递增**且 $\lim_{n\to\infty} y_n = +\infty$（**注意：对分子 $\{x_n\}$ 没有任何限制**，不必趋于无穷也不必单调！） | 若 $\lim_{n\to\infty} \dfrac{x_{n+1} - x_n}{y_{n+1} - y_n} = L$（有限或 $\pm\infty$），则 $\lim_{n\to\infty} \dfrac{x_n}{y_n} = L$ |
| $\dfrac{0}{0}$ 型（2025 期中真题考点） | $\lim_{n\to\infty} x_n = 0$，$\lim_{n\to\infty} y_n = 0$，且分母 $\{y_n\}$ **严格单调**（严格递增或严格递减均可） | 若 $\lim_{n\to\infty} \dfrac{x_{n+1} - x_n}{y_{n+1} - y_n} = L$（有限或 $\pm\infty$），则 $\lim_{n\to\infty} \dfrac{x_n}{y_n} = L$ |

我们拿 2024 秋期中真题二(2) 演示一遍：求 $\lim_{n\to\infty} \frac{\ln(n!)}{n^2}$。

这里分子 $x_n = \ln 1 + \ln 2 + \cdots + \ln n$ 是累加和，分母 $y_n = n^2$ 严格单调递增趋于 $+\infty$，完美契合 $\cdot/\infty$ 型 Stolz 定理。做一次差分，累加号瞬间剥落：

$$
\lim_{n\to\infty} \frac{x_{n+1} - x_n}{y_{n+1} - y_n} = \lim_{n\to\infty} \frac{\ln(n + 1)}{(n + 1)^2 - n^2} = \lim_{n\to\infty} \frac{\ln(n + 1)}{2n + 1} = 0.
$$

所以原极限等于 $0$。同样的道理，若 $\lim_{n\to\infty} a_n = A$，对 $\frac{a_1 + a_2 + \cdots + a_n}{n}$ 用一次 Stolz 立刻得到算术平均极限也是 $A$（Cesàro 均值定理）。

**千万记住两个失效边界**：

1. **Stolz 是充分非必要条件**：若差分比 $\frac{x_{n+1}-x_n}{y_{n+1}-y_n}$ 振荡不存在，**不能**断定原极限不存在！例如取 $x_n = n + (-1)^n,\ y_n = n$，原极限 $\frac{x_n}{y_n} = 1 + \frac{(-1)^n}{n} \to 1$ 明明存在，但差分比 $\frac{1 + 2(-1)^{n+1}}{1}$ 在 $3$ 和 $-1$ 之间横跳。
2. **分母不严格单调时乱用会算出假极限**：若分母忽大忽小，差分 $y_{n+1} - y_n$ 正负抵消，Stolz 完全失效。

## 递推数列与单调有界定理五步模板

如果数列没有显式通项，而是由递推关系 $x_{n+1} = f(x_n)$ 给出，十有八九考的是**单调有界定理**：单调递增且有上界（或单调递减且有下界）的实数列必收敛。

考场上写证明题，严格按这**固定五步**落笔，一分不丢：

1. **草稿探路（找不动点）**：假设极限为 $L$，先在草稿纸上解 $L = f(L)$。算出的根往往就是你要证的上界或下界！（**严禁把这一步先写到卷面开头**，还没证极限存在就设极限等于 $L$ 会直接被扣掉大半步骤分。）
2. **数学归纳法证有界**：结合初值 $x_1$ 与目标不动点 $L$，用归纳法证明对一切 $n \in \mathbb{N}^*$ 都有 $m \le x_n \le M$。
3. **证单调性**：常用三招：
   - **直接作差/作商**：算 $x_{n+1} - x_n = f(x_n) - x_n$，因式分解后利用第 2 步的范围判正负；
   - **导数判别法（超好用！）**：若在不变区间 $I$ 上恒有 **$f'(x) \ge 0$**（即迭代函数 $f$ 本身单调递增），则由 $x_{n+1} - x_n = f(x_n) - f(x_{n-1})$ 与 $x_n - x_{n-1}$ 同号可知，**数列 $\{x_n\}$ 必定全程单调**！至于递增还是递减，只需算前两项 $x_2 - x_1$ 的符号一锤定音！（反之若 $f'(x) < 0$，数列会围绕不动点一左一右螺旋跳动，不再单调，此时应拆奇偶子列看 $f(f(x))$，或者改用下面的 Cauchy 压缩映射法。）
   - **均值不等式一步到位**：例如 $x_{n+1} = \frac{1}{2}\left(x_n + \frac{a}{x_n}\right)\ (a > 0, x_1 > 0)$，由均值不等式直接得 $x_{n+1} \ge \sqrt{x_n \cdot \frac{a}{x_n}} = \sqrt{a}$（从第 2 项起有下界 $\sqrt{a}$！），再作差 $x_{n+1} - x_n = \frac{a - x_n^2}{2x_n} \le 0$（从第 2 项起单调递减！）。注意前有限项（如 $x_1$）不满足单调丝毫不影响极限。
4. **宣判收敛**：写明“由单调有界定理，极限 $\lim_{n\to\infty} x_n = L$ 存在”。
5. **取极限筛伪根**：对递推式两边令 $n \to \infty$（利用 $f$ 的连续性得 $L = f(L)$），解方程并用保序性排除不在区间内的增根。

**思考与小练 2**（2023 秋期中真题）：已知数列 $\{x_n\}$ 满足 $0 < x_1 < 1$，且 $x_{n+1} = \frac{4(1 + x_n)}{4 + x_n}\ (\forall n \ge 1)$。证明数列 $\{x_n\}$ 收敛，并求 $\lim_{n\to\infty} x_n$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先在草稿纸解不动点 $L = \frac{4(1 + L)}{4 + L} \iff L^2 = 4 \iff L = \pm 2$。初值 $x_1 \in (0, 1)$ 是正数，正不动点是 $2$，所以大胆猜测 $0 < x_n < 2$ 且数列单调递增趋向 $2$！为看清结构，把分式分离常数：$f(x) = \frac{4(x + 4) - 12}{x + 4} = 4 - \frac{12}{x + 4}$，一眼看出 $f(x)$ 在 $(0, +\infty)$ 上严格递增！

**完整解答**：

1. **用数学归纳法证明 $0 < x_n < 2\ (\forall n \in \mathbb{N}^*)$**：
   - 当 $n = 1$ 时，由题设 $0 < x_1 < 1 < 2$，结论成立；
   - 假设当 $n = k$ 时有 $0 < x_k < 2$，则当 $n = k + 1$ 时，显然 $x_{k+1} = \frac{4(1 + x_k)}{4 + x_k} > 0$，且与 $2$ 作差得

$$
2 - x_{k+1} = 2 - \frac{4 + 4x_k}{4 + x_k} = \frac{4 - 2x_k}{4 + x_k} = \frac{2(2 - x_k)}{4 + x_k} > 0,
$$

即 $0 < x_{k+1} < 2$。由数学归纳法知对一切 $n \in \mathbb{N}^*$ 均有 $0 < x_n < 2$。

**第二步：证明单调递增**。对任意 $n \in \mathbb{N}^*$，作差通分并结合 $0 < x_n < 2$：

$$
x_{n+1} - x_n = \frac{4 + 4x_n - 4x_n - x_n^2}{4 + x_n} = \frac{4 - x_n^2}{4 + x_n} = \frac{(2 - x_n)(2 + x_n)}{4 + x_n} > 0,
$$

故 $\{x_n\}$ 严格单调递增。

**第三步：求极限**。$\{x_n\}$ 单调递增且有上界 $2$，由单调有界定理知 $\lim_{n\to\infty} x_n = L$ 存在。对递推式两边取极限得

$$
L = \frac{4(1 + L)}{4 + L} \implies L^2 = 4 \implies L = 2 \text{ 或 } L = -2.
$$

由 $x_n > 0$ 及极限保序性知 $L \ge 0$，舍去 $L = -2$，故 $\lim_{n\to\infty} x_n = 2$。

**易错提醒**：最后舍根时写“因为 $x_n > 0$，所以 $L > 0$”不够严谨（严格不等号取极限只能得 $L \ge 0$！虽然这里 $-2 < 0$ 用 $L \ge 0$ 照样能舍掉，但如果遇到根为 $0$ 需要排除，就得用“单调递增知 $L \ge x_1 > 0$”才能严格保住正号）。

</details>

**思考与小练 3**（2021 秋期中压轴母题）：已知 $x_0 = 1$，$x_{n+1} = \arctan x_n\ (n = 0, 1, 2, \dots)$。

1. 证明数列 $\{x_n\}$ 收敛，并求其极限；
2. 求极限 $\lim_{n\to\infty} \sqrt{n}\,x_n$。（提示：遇到递推趋零数列求阶数，核心妙招是构造倒数幂差 $\frac{1}{x_{n+1}^k} - \frac{1}{x_n^k}$ 配出常数极限，再用 $\cdot/\infty$ 型 Stolz 定理！已知当 $x \to 0$ 时 $\arctan x = x - \frac{1}{3}x^3 + o(x^3)$，试一试 $k$ 应该取几？）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第一问用基础不等式 $0 < \arctan x < x\ (x > 0)$ 秒证单调递减有下界 $0$，极限为 $0$。第二问是北航数分最经典的压轴母题（把 $\arctan x_n$ 换成 $\sin x_n$ 或 $\ln(1+x_n)$ 解法如出一辙）：当 $x \to 0$ 时，$x_{n+1} \approx x_n - \frac{1}{3}x_n^3$，两边平方再取倒数，主部 $\frac{1}{x_n^2}$ 刚好相消，多出一个常数 $\frac{2}{3}$！这样 $\frac{1}{x_n^2}$ 的前向差分趋于 $\frac{2}{3}$，除以 $n$ 用 Stolz 定理立竿见影。

**完整解答**：

**（1）** 当 $x > 0$ 时，恒有 $0 < \arctan x < x$。由 $x_0 = 1 > 0$ 归纳可知对一切 $n \ge 0$ 都有 $x_n > 0$，从而 $x_{n+1} = \arctan x_n < x_n$，即 $\{x_n\}$ 单调递减且有下界 $0$。由单调有界定理，设 $\lim_{n\to\infty} x_n = L$，两边取极限得 $L = \arctan L$。因当 $L \neq 0$ 时 $\arctan L \neq L$（可由导数或单调性说明），故唯一解为 $L = 0$，即 $\lim_{n\to\infty} x_n = 0$。

**（2）** 因为 $x_n > 0$ 且 $\lim_{n\to\infty} x_n = 0$，故分母 $y_n = n$ 严格递增趋于 $+\infty$，我们考察 $\lim_{n\to\infty} \frac{1}{n x_n^2} = \lim_{n\to\infty} \frac{1 / x_n^2}{n}$。先计算分子的前向差分极限（将离散点 $x_n \to 0^+$ 借助连续变量 $t \to 0^+$ 的泰勒/等价无穷小计算）：

$$
\lim_{n\to\infty} \left(\frac{1}{x_{n+1}^2} - \frac{1}{x_n^2}\right) = \lim_{t \to 0^+} \left(\frac{1}{(\arctan t)^2} - \frac{1}{t^2}\right) = \lim_{t \to 0^+} \frac{t^2 - (\arctan t)^2}{t^2 (\arctan t)^2}.
$$

由于 $t \to 0^+$ 时，$\arctan t \sim t$，且 $t - \arctan t = \frac{1}{3}t^3 + o(t^3) \sim \frac{1}{3}t^3$，$t + \arctan t \sim 2t$，代入乘除因子得

$$
\lim_{t \to 0^+} \frac{(t - \arctan t)(t + \arctan t)}{t^2 \cdot t^2} = \lim_{t \to 0^+} \frac{\frac{1}{3}t^3 \cdot 2t}{t^4} = \frac{2}{3}.
$$

对分式 $\frac{1/x_n^2}{n}$ 应用 $\cdot/\infty$ 型 Stolz 定理（分母 $y_{n+1} - y_n = (n+1) - n = 1$）：

$$
\lim_{n\to\infty} \frac{1 / x_n^2}{n} = \lim_{n\to\infty} \frac{\dfrac{1}{x_{n+1}^2} - \dfrac{1}{x_n^2}}{(n + 1) - n} = \frac{2}{3}.
$$

又 $x_n > 0$，两边倒数开平方得

$$
\lim_{n\to\infty} \sqrt{n}\,x_n = \sqrt{\frac{3}{2}} = \frac{\sqrt{6}}{2}.
$$

**易错提醒**：怎么一眼确定倒数要配几次方 $k$？口诀是：**若 $x_{n+1} = x_n - c x_n^{m} + o(x_n^m)$（$c > 0, m > 1$），则配 $k = m - 1$ 次方**！例如 $x_{n+1} = \ln(1 + x_n) = x_n - \frac{1}{2}x_n^2 + \cdots$（$m=2$），就算 $\frac{1}{x_{n+1}} - \frac{1}{x_n} \to \frac{1}{2}$；本题 $\arctan x_n$ 和 $\sin x_n$ 都是 $m = 3$，所以配平方倒数 $k = 3 - 1 = 2$！

</details>

## 实数完备性的六张面孔与选型路线

在冯伟老师的课件里，实数完备性被系统展开为六个相互等价的定理。初学者常常背混条件，其实它们全在干同一件事——**在实数轴上抓出一个跑不掉的极限点**，只是手里的线索不同：

| 完备性定理 | 严格条件与核心结论 | 什么时候掏出它用？ | 少掉条件的典型反例 |
| --- | --- | --- | --- |
| **1. 确界存在定理** | 非空有上（下）界数集必有唯一上（下）确界 | 集合极值边界、构造抽象存在点（如证零点定理） | 在 $\mathbb{Q}$ 中 $\{q: q^2 < 2\}$ 无上确界 |
| **2. 单调有界定理** | 单调递增有上界（或递减有下界）数列必收敛 | 递推数列 $x_{n+1}=f(x_n)$（且 $f$ 保单调） | 单调无界：$a_n = n$；有界不单调：$(-1)^n$ |
| **3. 闭区间套定理** | 闭区间列 $I_n=[a_n,b_n]$ 满足 $I_1 \supset I_2 \supset \cdots$ 且 $b_n - a_n \to 0$，则 $\exists!\,\xi \in \bigcap_{n=1}^\infty I_n$，且 $a_n \to \xi, b_n \to \xi$ | 二分法构造公共点、双数列双向夹逼（算术几何平均迭代） | 缺“闭”：$(0, \frac{1}{n})$ 交集为 $\varnothing$；缺“长趋零”：$[-\frac{1}{n}, 1+\frac{1}{n}]$ 交集为 $[0,1]$ 不唯一 |
| **4. 列紧性定理**（Bolzano-Weierstrass） | 任意**有界**数列必存在**收敛子列** | 已知有界但不单调，需抽子列过渡（如证闭区间连续必有界/最值） | 无界数列 $a_n = n$ 没有任何收敛子列 |
| **5. Cauchy 收敛准则** | $\{a_n\}$ 收敛 $\iff \forall \varepsilon > 0, \exists N, \forall m, n > N$（或 $\forall n > N, \forall p \in \mathbb{N}^*$），$\lvert a_m - a_n \rvert < \varepsilon$ | **不知道极限值是多少**、级数部分和 $S_n = \sum_{k=1}^n u_k$、压缩迭代 $\lvert x_{n+1}-x_n \rvert \le k\lvert x_n-x_{n-1} \rvert$ | 只证相邻两项 $\lvert a_{n+1}-a_n \rvert \to 0$ **绝不能**推收敛！反例：$a_n = \ln n$ 或调和和 $H_n = \sum_{k=1}^n \frac{1}{k}$ |
| **6. 有限覆盖定理**（Heine-Borel） | 有限闭区间 $[a,b]$ 的任意**开区间覆盖族**，必可从中选出**有限个**开区间已能覆盖 $[a,b]$ | 把局部邻域性质一次性升级为全局性质（如证 Cantor 一致连续定理） | 开区间 $(0,1)$ 被 $\left\{(\frac{1}{n}, 1)\right\}_{n=2}^\infty$ 覆盖，但任取有限个最大只盖到 $(\frac{1}{N}, 1)$，漏掉左端！ |

看一眼这六个定理是怎么咬合成环的，记忆会牢固十倍：

- **确界 $\implies$ 单调有界**：设 $\{a_n\}$ 递增有上界，令 $\beta = \sup\{a_n\}$，对任意 $\varepsilon > 0$，由上确界第 2 条存在某项 $a_N > \beta - \varepsilon$，再由递增性知 $n > N$ 时 $\beta - \varepsilon < a_N \le a_n \le \beta$，立得 $a_n \to \beta$！
- **单调有界 $\implies$ 闭区间套**：左端点 $a_n$ 递增有上界 $b_1$，右端点 $b_n$ 递减有下界 $a_1$，两边极限都存在，再由 $b_n - a_n \to 0$ 知两极限相等即为唯一公共点 $\xi$。
- **闭区间套 $\implies$ 列紧性（二分法）**：有界数列落在 $[a,b]$ 中，把区间对半劈开，必有一半含有该数列的**无穷多项**，记为 $[a_1, b_1]$ 并在其中挑一项 $a_{n_1}$；继续对半劈下去，长度 $\frac{b-a}{2^k} \to 0$ 构成闭区间套，挑出的子列 $a_{n_k}$ 被左右端点夹向唯一公共点 $\xi$！
- **列紧性 $\implies$ Cauchy 准则**：基本列易证有界，由列紧性抽出一个收敛子列 $a_{n_k} \to A$，再用三角不等式 $|a_n - A| \le |a_n - a_{n_k}| + |a_{n_k} - A| < \frac{\varepsilon}{2} + \frac{\varepsilon}{2}$ 把整条数列全部拽向 $A$。

### Cauchy 收敛准则的两类必考大题写法

考场上只要题目明示或暗示用 Cauchy 收敛原理，标准格式是证：$\forall \varepsilon > 0,\ \exists N \in \mathbb{N}^*$，对任意 $n > N$ 及**任意正整数跨度 $p \in \mathbb{N}^*$**，都有 $|a_{n+p} - a_n| < \varepsilon$。**跨度 $p$ 必须是任意正整数**，只固定 $p = 1$ 证 $|a_{n+1} - a_n| < \varepsilon$ 零分！

怎么把任意长的跨度 $p$ 一次性制服？只有两把钥匙：

- **裂项相消法**（针对部分和 $S_n = \sum_{k=1}^n u_k$）：

$$
|S_{n+p} - S_n| = \left|\sum_{k=n+1}^{n+p} u_k\right| \le \sum_{k=n+1}^{n+p} |u_k|.
$$

若 $|u_k| \le \frac{1}{k^2}$，直接放大成 $\frac{1}{(k-1)k} = \frac{1}{k-1} - \frac{1}{k}$，累加后中间项全消光：

$$
\sum_{k=n+1}^{n+p} \frac{1}{k^2} < \sum_{k=n+1}^{n+p} \left(\frac{1}{k - 1} - \frac{1}{k}\right) = \frac{1}{n} - \frac{1}{n + p} < \frac{1}{n},
$$

跨度 $p$ 彻底消失！只需取 $N = [\frac{1}{\varepsilon}] + 1$ 即可。

- **等比级数吃尾法**（针对压缩迭代 $|x_{n+1} - x_n| \le r |x_n - x_{n-1}|$，其中常数 $0 < r < 1$）：反复递推得相邻步长按公比 $r$ 指数衰减：$|x_{k+1} - x_k| \le r^{k-1}|x_2 - x_1|$。对任意跨度 $p \in \mathbb{N}^*$，拆成 $p$ 步相邻跳并用等比求和封顶：

$$
|x_{n+p} - x_n| \le \sum_{k=n}^{n+p-1} |x_{k+1} - x_k| \le |x_2 - x_1| \sum_{k=n}^{n+p-1} r^{k-1} = |x_2 - x_1| \frac{r^{n-1}(1 - r^p)}{1 - r} \le \frac{|x_2 - x_1|}{1 - r} r^{n-1}.
$$

右边不再含 $p$，且因 $0 < r < 1$ 在 $n \to \infty$ 时趋于 $0$，立刻搞定！

**思考与小练 4**（2021 秋期中真题）：已知 $x_0 = 1$，$x_{n+1} = \frac{1}{x_n^3 + 4}\ (n = 0, 1, 2, \dots)$。请叙述 Cauchy 收敛原理，并用它证明数列 $\{x_n\}$ 收敛。（提示：先看 $x_n$ 的粗糙范围从而估计 $|x_{n+1} - x_n|$ 与 $|x_n - x_{n-1}|$ 的比值——注意这里导数 $f'(x) < 0$，数列上下交替跳动并不单调，单调有界定理走不通，Cauchy 压缩法正是量身定制！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：由于 $x_0 = 1 > 0$，显然所有 $x_n > 0$，且从 $n \ge 1$ 起 $0 < x_n = \frac{1}{x_{n-1}^3 + 4} < \frac{1}{4} < 1$（其实对一切 $n \ge 0$ 都有 $0 < x_n \le 1$）。通分计算相邻两项之差，分子因式分解出 $x_n^3 - x_{n-1}^3 = (x_n - x_{n-1})(x_n^2 + x_n x_{n-1} + x_{n-1}^2)$，分子至多为 $3|x_n - x_{n-1}|$，而分母两个括号都大于 $4$，乘起来大于 $16$！于是压缩比 $r = \frac{3}{16} < 1$ 手到擒来。

**完整解答**：

**Cauchy 收敛原理叙述**：数列 $\{x_n\}$ 收敛的充分必要条件是：对任意 $\varepsilon > 0$，存在正整数 $N \in \mathbb{N}^*$，使得对一切 $n > N$ 及任意 $p \in \mathbb{N}^*$，恒有 $|x_{n+p} - x_n| < \varepsilon$。

**证明过程**：

- **先定粗界**：由 $x_0 = 1$ 及递推式知，对一切 $n \ge 1$，有 $x_n > 0$ 且 $x_n = \frac{1}{x_{n-1}^3 + 4} < \frac{1}{4} < 1$。综上，对一切 $n \ge 0$ 恒有 $0 < x_n \le 1$。
- **建立压缩不等式**：对任意 $n \ge 1$，作差通分：

$$
|x_{n+1} - x_n| = \left|\frac{1}{x_n^3 + 4} - \frac{1}{x_{n-1}^3 + 4}\right| = \frac{|x_{n-1}^3 - x_n^3|}{(x_n^3 + 4)(x_{n-1}^3 + 4)} = \frac{x_{n-1}^2 + x_{n-1}x_n + x_n^2}{(x_n^3 + 4)(x_{n-1}^3 + 4)} |x_n - x_{n-1}|.
$$

由于 $0 < x_n, x_{n-1} \le 1$，分子满足 $x_{n-1}^2 + x_{n-1}x_n + x_n^2 \le 1 + 1 + 1 = 3$，分母满足 $(x_n^3 + 4)(x_{n-1}^3 + 4) > 4 \times 4 = 16$，故

$$
|x_{n+1} - x_n| \le \frac{3}{16}|x_n - x_{n-1}|.
$$

反复递推得 $|x_{k+1} - x_k| \le \left(\frac{3}{16}\right)^k |x_1 - x_0| \le \left(\frac{3}{16}\right)^k$（因为 $|x_1 - x_0| = \left|\frac{1}{5} - 1\right| = \frac{4}{5} < 1$）。

- **控制任意尾差 $|x_{n+p} - x_n|$**：对任意 $n \in \mathbb{N}^*$ 和任意 $p \in \mathbb{N}^*$，由三角不等式与等比求和得

$$
|x_{n+p} - x_n| \le \sum_{k=n}^{n+p-1} |x_{k+1} - x_k| \le \sum_{k=n}^{n+p-1} \left(\frac{3}{16}\right)^k < \frac{\left(\frac{3}{16}\right)^n}{1 - \frac{3}{16}} = \frac{16}{13}\left(\frac{3}{16}\right)^n.
$$

因为 $\lim_{n\to\infty} \frac{16}{13}\left(\frac{3}{16}\right)^n = 0$，故对任意 $\varepsilon > 0$，存在 $N \in \mathbb{N}^*$，当 $n > N$ 时 $\frac{16}{13}\left(\frac{3}{16}\right)^n < \varepsilon$，从而对一切 $p \in \mathbb{N}^*$ 都有 $|x_{n+p} - x_n| < \varepsilon$。由 Cauchy 收敛原理知数列 $\{x_n\}$ 收敛。

**易错提醒**：你也可以用下一章导数的 Lagrange 中值定理一步写出 $|f(x_n) - f(x_{n-1})| = |f'(\xi)| \cdot |x_n - x_{n-1}|$，其中 $|f'(x)| = \frac{3x^2}{(x^3+4)^2} \le \frac{3}{16}$，比手工立方差分解还要快！

</details>

## 上极限与下极限：给不收敛的数列也装上刻度

普通极限有个致命局限：一旦数列像 $a_n = (-1)^n + \frac{1}{n}$ 那样来回摆动，极限就直接判“不存在”，把“它在 $-1$ 和 $1$ 之间规规矩矩振荡”的宝贵信息全丢了。为了给**任何数列**都能定义永远存在的“上包络”与“下包络”，我们引入**上极限**与**下极限**。

设 $\{a_n\}$ 是有界数列，可以用两种完全等价的视角定义它：

- **子列极限视角（最直观）**：由列紧性定理，$\{a_n\}$ 至少有一个收敛子列。把 $\{a_n\}$ **所有收敛子列的极限值**收集成一个非空数集 $E$（极限点集），则 $E$ 中最大的那个极限值叫**上极限**，最小的那个叫**下极限**：

$$
\limsup_{n\to\infty} a_n = \overline{\lim_{n\to\infty}} a_n = \sup E, \qquad \liminf_{n\to\infty} a_n = \underline{\lim_{n\to\infty}} a_n = \inf E.
$$

- **尾部确界视角（最好推理论）**：考察第 $n$ 项及以后所有尾巴构成的集合 $\{a_n, a_{n+1}, a_{n+2}, \dots\}$，记尾部上确界与下确界为

$$
\overline{a}_n = \sup_{k \ge n} a_k, \qquad \underline{a}_n = \inf_{k \ge n} a_k.
$$

随着 $n$ 增大，候选池子越缩越小，天花板 $\overline{a}_n$ 只会**单调递减**，地板 $\underline{a}_n$ 只会**单调递增**！既然单调又有界，它们的极限一定存在：

$$
\limsup_{n\to\infty} a_n = \lim_{n\to\infty} \sup_{k \ge n} a_k, \qquad \liminf_{n\to\infty} a_n = \lim_{n\to\infty} \inf_{k \ge n} a_k.
$$

（若允许取广义极限 $\pm\infty$，任何实数列的上下极限在 $[-\infty, +\infty]$ 中都无条件存在！）

拿刚才第 1 讲算过的 $a_n = (-1)^n + \frac{1}{n}$ 跑一遍尾部确界，秒懂它与普通确界的区别：

- 整条数列的全集上确界是 $\sup_{k \ge 1} a_k = a_2 = \frac{3}{2}$；但往后看尾巴，$\overline{a}_3 = \sup_{k \ge 3} a_k = a_4 = \frac{5}{4}$，$\overline{a}_5 = a_6 = \frac{7}{6}$……令 $n \to \infty$，开头的峰值被越甩越远，尾部天花板收敛到 $\limsup_{n\to\infty} a_n = 1$！
- 尾部地板对每个 $n$ 都是 $\underline{a}_n = -1$，故 $\liminf_{n\to\infty} a_n = -1$。

上下极限最核心的桥梁定理是：**数列 $\{a_n\}$ 收敛于有限数 $A$（或广义极限 $\pm\infty$），当且仅当它的上极限等于下极限**，即

$$
\lim_{n\to\infty} a_n = A \iff \liminf_{n\to\infty} a_n = \limsup_{n\to\infty} a_n = A.
$$

当遇到难以直接求极限的不等式链时，可以先对不等式两边同时取上极限与下极限（它们永远存在，不必担心“极限存不存在能不能取”的先决条件！），若证出 $\limsup a_n \le A \le \liminf a_n$，结合天然成立的 $\liminf a_n \le \limsup a_n$，立刻夹出 $\lim_{n\to\infty} a_n = A$。
