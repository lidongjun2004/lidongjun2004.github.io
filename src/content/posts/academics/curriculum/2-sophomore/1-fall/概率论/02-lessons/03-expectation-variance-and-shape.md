---
title: "第 4 讲 · 数学期望、方差与分布特征数"
description: "从分赌本问题与绝对收敛前提出发，掌握无意识统计学家定律（LOTUS）、指示器分解法、方差与切比雪夫不等式，以及分位数、偏度与峰度"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

分布函数或密度函数固然装下了随机变量的全部信息，但在工程决策和日常对比中，拿着一整条函数曲线去比高低往往无从下手：两只股票谁的平均收益更高？谁的上下震荡更剧烈？极端亏损出现的概率上限有多大？这一讲把整条分布曲线浓缩成几个核心特征数，让你学会在不求复杂分布的前提下直接算出均值、波动与尾部风险界。

## 1. 数学期望：从分赌本问题到绝对收敛前提

### 1.1 帕斯卡与费马的分赌本直觉

17 世纪概率论诞生于一个真实的赌局纠纷：甲、乙两名赌徒水平相当（每局各以 $\frac{1}{2}$ 概率获胜，无平局），各出赌注 $50$ 元（奖池共 $100$ 元），约定谁先赢满 $3$ 局谁就独揽全部 $100$ 元。不料当**甲已赢 $2$ 局、乙只赢 $1$ 局**时，赌局被迫中止。这 $100$ 元该怎么分才公平？

如果只看过去，按已赢局数 $2 \colon 1$ 分，甲拿 $\frac{200}{3} \approx 66.7$ 元；但帕斯卡指出：**公平清算取决于“假如继续赌完，每个人有多大把握赢走奖池”**。站在 $2 \colon 1$ 的节点往后看，最多再比两局必分胜负，等可能的四条未来路径是：

- **甲甲**、**甲乙**、**乙甲**：这 $3$ 种结局都是甲先攒够 $3$ 胜，甲拿 $100$ 元；
- **乙乙**：只有乙连扳两局这 $1$ 种结局，乙才能反败为胜，此时甲拿 $0$ 元。

也就是说，甲最终所得 $X$ 以 $\frac{3}{4}$ 的概率取 $100$、以 $\frac{1}{4}$ 的概率取 $0$。把每种可能金额按它发生的概率做**加权平均**：

$$
100 \times \frac{3}{4} + 0 \times \frac{1}{4} = 75 \text{（元）}.
$$

甲分 $75$ 元、乙分 $25$ 元，才是唯一不让任何一方吃亏的精算价格。这个“以概率为权重的加权平均值”（物理上对应质量分布的**重心坐标**），就是**数学期望**（简称期望或均值）。

### 1.2 严格定义与绝对收敛存在前提（柯西分布反例）

- **离散型**：设 $X$ 的分布列为 $P(X = x_k) = p_k\ (k = 1, 2, \dots)$。若级数 $\sum_{k=1}^{\infty} \lvert x_k \rvert p_k < +\infty$（**绝对收敛**），则定义数学期望为

  $$
  E(X) = \sum_{k=1}^{\infty} x_k p_k.
  $$

- **连续型**：设 $X$ 的概率密度为 $f(x)$。若反常积分 $\int_{-\infty}^{+\infty} \lvert x \rvert f(x)\,\mathrm{d}x < +\infty$（**绝对收敛**），则定义数学期望为

  $$
  E(X) = \int_{-\infty}^{+\infty} x f(x)\,\mathrm{d}x.
  $$

**为什么定义里死卡“绝对收敛”，条件收敛或者正负对称抵消不行吗？**

如果是离散无穷级数，微积分里的黎曼重排定理告诉我们：一个条件收敛级数只要打乱求和顺序，就能收敛到任意实数甚至发散；而随机变量的各个取值点 $x_k$ 本身没有固定的先后排队次序，期望值绝不能因为你先写正项还是先写负项就改变结果！

再看连续型最著名的反例——**标准柯西（Cauchy）分布**，其密度函数为

$$
f(x) = \frac{1}{\pi(1 + x^2)}, \qquad -\infty < x < +\infty.
$$

它的图像是一条关于原点完美对称的钟形曲线，很多同学不假思索地写“奇函数在对称区间积分为 $0$，所以 $E(X) = 0$”——**大错特错！** 检查绝对值积分：

$$
\int_{-\infty}^{+\infty} \frac{\lvert x \rvert}{\pi(1 + x^2)}\,\mathrm{d}x = \frac{2}{\pi} \int_{0}^{+\infty} \frac{x}{1 + x^2}\,\mathrm{d}x = \left.\frac{1}{\pi} \ln(1 + x^2)\right\rvert_{0}^{+\infty} = +\infty.
$$

因为重尾衰减太慢（只按 $x^{-2}$ 衰减），右半边的正力矩是 $+\infty$，左半边的负力矩是 $-\infty$。如果你对称截取 $\int_{-A}^{A} x f(x)\,\mathrm{d}x$，极限是 $0$；但如果你让右端点跑快一倍，算 $\lim_{A \to +\infty} \int_{-A}^{2A} \frac{x}{\pi(1+x^2)}\,\mathrm{d}x = \lim_{A \to +\infty} \frac{1}{2\pi}\ln\frac{1+4A^2}{1+A^2} = \frac{\ln 2}{\pi} \ne 0$！左右两边趋于无穷的速度稍有不同，结果就任意漂移，这根无限长细杆根本找不到稳定的平衡支点，因此**柯西分布的数学期望不存在**。

### 1.3 非负随机变量的尾概率（生存函数）积分公式

当随机变量 $X \ge 0$ 非负且期望存在时，不用密度也能直接用生存函数 $S(x) = P(X > x) = 1 - F(x)$ 算期望：

- **非负连续（或一般非负）变量**：$E(X) = \int_{0}^{+\infty} P(X > x)\,\mathrm{d}x$；更一般地，若 $E(X^n) < +\infty$，则 $E(X^n) = \int_{0}^{+\infty} n x^{n-1} P(X > x)\,\mathrm{d}x$。
- **非负整数值离散变量**：$E(X) = \sum_{k=1}^{\infty} P(X \ge k)$。

**两行看懂为什么成立（二重积分交换次序）**：把 $t$ 写成 $\int_0^t 1\,\mathrm{d}x$，画出第一象限内 $0 < x < t < +\infty$ 的上方三角形区域，交换 $\mathrm{d}x$ 与 $\mathrm{d}t$ 的积分顺序：

$$
E(X) = \int_{0}^{+\infty} t f(t)\,\mathrm{d}t = \int_{0}^{+\infty} \left(\int_{0}^{t} 1\,\mathrm{d}x\right) f(t)\,\mathrm{d}t = \int_{0}^{+\infty} \left(\int_{x}^{+\infty} f(t)\,\mathrm{d}t\right) \mathrm{d}x = \int_{0}^{+\infty} P(X > x)\,\mathrm{d}x.
$$

做等待时间、极值期望（如已知 $P(\min > x)$）的题目时，直接积尾概率比先求导算密度再分部积分快出一倍。

**思考与小练**：（2025 秋期中第三题）设随机变量 $X$ 的概率密度为 $f(x) = A \cos x \cdot \mathbf{1}_{\{\lvert x \rvert \le \pi/2\}}$，生存函数记为 $S(x) = 1 - F(x)$。（1）求常数 $A$ 与 $S(x)$；（2）分别计算 $E\lvert X \rvert$ 与 $\int_{0}^{\pi/2} S(x)\,\mathrm{d}x$，判断二者是否相等并解释原因。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先由偶函数积分归一性算出 $A = 1/2$。第（2）问专门考查尾概率公式的前提——尾概率积分公式是对**非负变量 $W = \lvert X \rvert$** 积它自己的尾概率 $P(\lvert X \rvert > x)$，而不是只积单侧的 $S(x) = P(X > x)$！

**完整解答**：

1. **定参 $A$ 与求 $S(x)$**：
   由 $1 = \int_{-\pi/2}^{\pi/2} A \cos x\,\mathrm{d}x = 2A \implies A = \frac{1}{2}$。
   当 $-\frac{\pi}{2} \le x \le \frac{\pi}{2}$ 时，$F(x) = \int_{-\pi/2}^{x} \frac{1}{2}\cos t\,\mathrm{d}t = \frac{1}{2}(1 + \sin x)$。故生存函数为

   $$
   S(x) = 1 - F(x) = \begin{cases} 1, & x < -\dfrac{\pi}{2}, \\[6pt] \dfrac{1}{2}(1 - \sin x), & -\dfrac{\pi}{2} \le x \le \dfrac{\pi}{2}, \\[6pt] 0, & x > \dfrac{\pi}{2}. \end{cases}
   $$

2. **对比 $E\lvert X \rvert$ 与 $\int_0^{\pi/2} S(x)\,\mathrm{d}x$**：
   直接按 LOTUS 计算 $E\lvert X \rvert$（被积函数为偶函数）：

   $$
   E\lvert X \rvert = 2 \int_{0}^{\pi/2} x \cdot \frac{1}{2}\cos x\,\mathrm{d}x = \int_{0}^{\pi/2} x\,\mathrm{d}(\sin x) = \bigl[x\sin x + \cos x\bigr]_{0}^{\pi/2} = \frac{\pi}{2} - 1.
   $$

   再算单侧生存函数积分：

   $$
   \int_{0}^{\pi/2} S(x)\,\mathrm{d}x = \int_{0}^{\pi/2} \frac{1}{2}(1 - \sin x)\,\mathrm{d}x = \frac{1}{2}\bigl[x + \cos x\bigr]_{0}^{\pi/2} = \frac{1}{2}\left(\frac{\pi}{2} - 1\right) = \frac{\pi}{4} - \frac{1}{2}.
   $$

   **二者不相等，相差整整 2 倍！** 原因是 $X$ 在 $[-\pi/2, 0)$ 上也取负值，非负变量 $W = \lvert X \rvert$ 的尾概率为 $P(\lvert X \rvert > x) = P(X > x) + P(X < -x) = 2S(x)\ (x \ge 0)$，所以 $E\lvert X \rvert = \int_0^{\pi/2} P(\lvert X \rvert > x)\,\mathrm{d}x = 2\int_0^{\pi/2} S(x)\,\mathrm{d}x$。

**易错提醒**：套用 $E(Y) = \int_0^{+\infty} P(Y > y)\,\mathrm{d}y$ 前，第一眼先检查 $Y \ge 0$ 是否成立；若原变量可取负值，负半轴的贡献绝不能漏。

</details>

---

## 2. 无意识统计学家定律（LOTUS）与指示器分解法

### 2.1 LOTUS：算函数期望不必先求函数分布

已知 $X$ 的分布，要求复合变量 $Y = g(X)$（比如 $X^2$、$e^X$、分段收益 $g(X)$）的期望 $E(Y)$。如果每次都得按第 6 讲的方法先求出 $Y$ 的分布列或密度函数 $f_Y(y)$ 再算 $\int y f_Y(y)\,\mathrm{d}y$，遇到非单调或分段函数会算得苦不堪言。**无意识统计学家定律（Law of the Unconscious Statistician，简称 LOTUS）**直接省去了中间商——只要右侧级数或积分绝对收敛，直接拿 $g(x)$ 乘原变量 $X$ 的概率或密度求和/积分即可：

$$
E[g(X)] = \sum_{k} g(x_k) P(X = x_k), \qquad E[g(X)] = \int_{-\infty}^{+\infty} g(x) f_X(x)\,\mathrm{d}x.
$$

以离散型为例看清它为什么对：把所有使 $g(x_k) = y_j$ 的下标归成一组，就有 $\sum_k g(x_k) P(X = x_k) = \sum_j y_j \sum_{k \colon g(x_k) = y_j} P(X = x_k) = \sum_j y_j P(Y = y_j) = E(Y)$。

**实战算例（课件例 2.2.7 进货量决策 / 报童模型）**：某原料市场需求量 $X$（吨）服从 $(300, 500)$ 上的均匀分布（$f(x) = \frac{1}{200},\ 300 < x < 500$）。每售出 $1$ 吨获利 $1.5$ 千元，若进货过多每积压 $1$ 吨亏损 $0.5$ 千元。问公司组织多少吨货源 $u \in [300, 500]$ 能使期望总收益最大？

当进货量为 $u$ 时，实际利润 $g(X)$ 是一个在 $X = u$ 处拐弯的折线函数：若需求不足（$X < u$），卖出 $X$ 吨、积压 $u - X$ 吨，收益为 $1.5X - 0.5(u - X) = 2X - 0.5u$；若供不应求（$X \ge u$），$u$ 吨全卖光，收益封顶为 $1.5u$。不用求 $g(X)$ 的混合分布，直接按 LOTUS 分两段积分：

$$
E[g(X)] = \int_{300}^{u} (2x - 0.5u)\frac{1}{200}\,\mathrm{d}x + \int_{u}^{500} 1.5u \cdot \frac{1}{200}\,\mathrm{d}x.
$$

要找最大值，甚至不用把积分死算展开，直接对参数 $u$ 用变限积分求导（在衔接点 $x = u$ 处上下两段被积函数值都等于 $1.5u$，边界求导项正好一正一负抵消！）：

$$
\frac{\mathrm{d}}{\mathrm{d}u} E[g(X)] = \int_{300}^{u} (-0.5)\frac{1}{200}\,\mathrm{d}x + \int_{u}^{500} 1.5 \cdot \frac{1}{200}\,\mathrm{d}x = -0.5 \frac{u - 300}{200} + 1.5 \frac{500 - u}{200} = 0.
$$

解得 $-0.5(u - 300) + 1.5(500 - u) = 0 \implies 2u = 900 \implies u = 450$（吨）。（直观印证：卖出一吨赚 $1.5$ 是积压一吨亏 $0.5$ 的 $3$ 倍，最优备货分位点恰好定在区间 $\frac{1.5}{1.5 + 0.5} = \frac{3}{4}$ 分位处，即 $300 + 200 \times 0.75 = 450$！）

### 2.2 期望的线性性与指示器（0-1 示性变量）秒杀法

期望最重要的运算性质是**无条件线性性**：只要各期望存在，对任意常数 $a, b, c$ 与任意随机变量 $X_1, \dots, X_n$（**无论它们是否独立、哪怕强相关！**），恒有

$$
E\left(c + \sum_{i=1}^{n} a_i X_i\right) = c + \sum_{i=1}^{n} a_i E(X_i).
$$

（反过来，乘积拆开 $E(XY) = E(X)E(Y)$ 则需要 $X, Y$ 独立或不相关，千万别混！）

正是因为“和的期望永远等于期望的和，完全不要求独立”，遇到“数总共有多少个站停了车、多少个人拿对了帽子、多少种颜色出现过”这类正面求分布列难如登天的计数题，我们有一把万能手术刀——**指示器变量分解法**：

1. 把总计数拆成一串“是/否”开关之和：$X = \sum_{i=1}^{n} I_i$，其中 $I_i = \begin{cases} 1, & \text{第 } i \text{ 个目标事件 } A_i \text{ 发生}, \\ 0, & A_i \text{ 不发生}; \end{cases}$
2. 每个指示器的期望就是该单个事件的概率：$E(I_i) = 1 \cdot P(A_i) + 0 \cdot P(\overline{A_i}) = P(A_i)$，于是**总期望 $E(X) = \sum_{i=1}^n P(A_i)$**；
3. 若还要算**总方差**，利用 $I_i^2 = I_i$ 与 $I_i I_j = \mathbf{1}_{A_i A_j}$，有 $\operatorname{Var}(I_i) = P(A_i)[1 - P(A_i)]$，$\operatorname{Cov}(I_i, I_j) = E(I_i I_j) - E(I_i)E(I_j) = P(A_i A_j) - P(A_i)P(A_j)$，代入和的方差展开式即可：

   $$
   \operatorname{Var}\left(\sum_{i=1}^{n} I_i\right) = \sum_{i=1}^{n} \operatorname{Var}(I_i) + 2 \sum_{1 \le i < j \le n} \operatorname{Cov}(I_i, I_j).
   $$

**经典展示（韦卫课件 §3.4：配对问题拿对礼物人数的期望与方差）**：$n\ (n \ge 2)$ 个人随机拿 $n$ 件礼物，设拿对人数为 $X$，求 $E(X)$ 与 $\operatorname{Var}(X)$。

如果去乘第 1 讲那一长串阶乘容斥分布列，算方差会写满两页纸。现在令 $I_i$ 表示第 $i$ 个人是否拿对自己的礼物：

- 单人拿对概率：$P(I_i = 1) = \frac{1}{n}$，立得 $E(X) = \sum_{i=1}^n \frac{1}{n} = 1$！（无论 $10$ 个人还是 $10000$ 个人随机乱抓，平均永远恰好有 $1$ 个人拿对！）
- 单项方差：$\operatorname{Var}(I_i) = \frac{1}{n}\left(1 - \frac{1}{n}\right) = \frac{n - 1}{n^2}$；
- 两人同时拿对（$i \ne j$）：$E(I_i I_j) = P(I_i = 1, I_j = 1) = \frac{1}{n} \cdot \frac{1}{n - 1}$，故协方差为

  $$
  \operatorname{Cov}(I_i, I_j) = \frac{1}{n(n - 1)} - \frac{1}{n^2} = \frac{1}{n^2(n - 1)}.
  $$

- 汇总总方差（共有 $\binom{n}{2} = \frac{n(n-1)}{2}$ 对下标 $i < j$）：

  $$
  \operatorname{Var}(X) = n \cdot \frac{n - 1}{n^2} + 2 \binom{n}{2} \frac{1}{n^2(n - 1)} = \frac{n - 1}{n} + \frac{1}{n} = 1!
  $$

期望是 $1$，方差也是 $1$，与第 1 讲 $n \to \infty$ 时分布收敛到泊松分布 $P(1)$（均值方差均为 $1$）严丝合缝。

---

## 3. 方差、标准化与马尔可夫/切比雪夫不等式

### 3.1 方差的核心性质与最佳常数预测

期望定中心，**方差**定波动。若 $E[(X - EX)^2]$ 存在，定义为 $X$ 的方差，记作 $\operatorname{Var}(X)$ 或 $D(X)$，其算术平方根 $\sigma_X = \sqrt{\operatorname{Var}(X)}$ 称为**标准差**（与 $X$ 保持相同物理量纲）。手算时十有八九用展开式：

$$
\operatorname{Var}(X) = E\bigl[(X - EX)^2\bigr] = E(X^2) - \bigl[E(X)\bigr]^2.
$$

四条必考性质必须烂熟于心：

1. **平移不变、缩放平方**：$\operatorname{Var}(aX + b) = a^2 \operatorname{Var}(X)$（全体数据加一个常数 $b$ 只整体平移，分散程度不变；乘上系数 $a$（无论正负！），平方距离放大 $a^2$ 倍，故 $\operatorname{Var}(-X) = \operatorname{Var}(X)$）。
2. **退化判据**：$\operatorname{Var}(X) = 0 \iff P(X = c) = 1$（方差为零当且仅当 $X$ 几乎处处等于常数 $EX$）。
3. **均值最小化均方误差（平行轴定理）**：若只能用一个常数 $c$ 去预测随机变量 $X$，选谁能使均方误差 $E[(X - c)^2]$ 最小？加减一个 $EX$ 展开：

   $$
   E\bigl[(X - c)^2\bigr] = E\bigl[(X - EX + EX - c)^2\bigr] = \operatorname{Var}(X) + (EX - c)^2 \ge \operatorname{Var}(X),
   $$

   交叉项 $2(EX - c)E(X - EX) = 0$。当且仅当 **$c = EX$** 时取得最小值 $\operatorname{Var}(X)$！
4. **标准化变换**：当 $\sigma = \sqrt{\operatorname{Var}(X)} > 0$ 时，令 $X^* = \frac{X - EX}{\sigma}$，立刻把中心移到 $0$、单位刻度缩成 $1$，满足 $E(X^*) = 0$ 且 $\operatorname{Var}(X^*) = 1$。

### 3.2 马尔可夫不等式与切比雪夫不等式

如果一道题没有告诉你 $X$ 服从什么具体分布，只告诉了均值和方差，还能不能卡住它偏离中心的概率？靠下面两条不等式搭桥：

- **马尔可夫（Markov）不等式**：若随机变量 **$X \ge 0$ 非负**且 $E(X)$ 存在，则对任意 $a > 0$，

  $$
  P(X \ge a) \le \frac{E(X)}{a}.
  $$

  **两步搭桥证明**（以连续型为例，离散型把积分换求和完全同理）：因为 $X \ge 0$，被积函数 $x f(x) \ge 0$，把 $[0, +\infty)$ 拆成 $[0, a)$ 和 $[a, +\infty)$ 两段扔掉前一段，再在后一段里利用 $x \ge a$ 缩小：

  $$
  E(X) = \int_{0}^{a} x f(x)\,\mathrm{d}x + \int_{a}^{+\infty} x f(x)\,\mathrm{d}x \ge \int_{a}^{+\infty} a f(x)\,\mathrm{d}x = a P(X \ge a).
  $$

  除以 $a$ 即证！更一般地，对任意单调递增的正值函数 $g(\cdot) > 0$，都有 $P(X \ge a) = P(g(X) \ge g(a)) \le \frac{E[g(X)]}{g(a)}$（取 $g(x) = e^{sx}\ (s>0)$ 再对 $s$ 取最小，就是 2025 秋期中压轴题考的 **Chernoff 指数界**！）。
- **切比雪夫（Chebyshev）不等式**：设 $E(X) = \mu$，$\operatorname{Var}(X) = \sigma^2 < +\infty$，则对任意 $\varepsilon > 0$，令非负随机变量为 $Y = (X - \mu)^2 \ge 0$，阈值取 $a = \varepsilon^2$，直接套马尔可夫不等式：

  $$
  P(\lvert X - \mu \rvert \ge \varepsilon) = P\bigl((X - \mu)^2 \ge \varepsilon^2\bigr) \le \frac{E[(X - \mu)^2]}{\varepsilon^2} = \frac{\sigma^2}{\varepsilon^2},
  $$

  等价的对立事件下界写法在真题选择题中最常亮相：

  $$
  P(\lvert X - \mu \rvert < \varepsilon) \ge 1 - \frac{\sigma^2}{\varepsilon^2}.
  $$

注意切比雪夫不等式的适用边界：第一，当 $\varepsilon \le \sigma$ 时右侧上界 $\frac{\sigma^2}{\varepsilon^2} \ge 1$，虽然在数学上依然正确，但没有任何信息量（概率本来就不超过 $1$）；第二，因为它要兜底全天下所有均值 $\mu$、方差 $\sigma^2$ 的分布，对正态等轻尾分布给的界相当宽松（比如取 $\varepsilon = 3\sigma$，切比雪夫只保证尾部不超过 $1/9 \approx 11.1\%$，而正态分布实际尾部只有 $0.27\%$），但**这个上界在一般分布下绝不能再收紧**——取三点分布 $P(X = -\varepsilon) = P(X = \varepsilon) = \frac{\sigma^2}{2\varepsilon^2}$，$P(X = 0) = 1 - \frac{\sigma^2}{\varepsilon^2}$，算得 $EX = 0,\ \operatorname{Var}(X) = \sigma^2$，而 $P(\lvert X \rvert \ge \varepsilon) = \frac{\sigma^2}{\varepsilon^2}$，一分不差取到等号！

---

## 4. 矩、变异系数、分位数与偏度峰度

对齐茆诗松教材 §2.7 与韦卫课件记号，除均值方差外还有四组精细刻画分布几何形态的特征数：

| 特征数名称 | 标准记号与定义式 | 几何/统计含义与易错点 |
| --- | --- | --- |
| **$k$ 阶原点矩与中心矩** | $\mu_k = E(X^k),\quad \nu_k = E[(X - EX)^k]$ | $\mu_1 = EX$，$\nu_1 = 0$，$\nu_2 = \operatorname{Var}(X)$；若高阶矩 $\mu_m$ 存在，则一切低阶矩 $\mu_k\ (k < m)$ 必存在（由 $\lvert x \rvert^k \le 1 + \lvert x \rvert^m$ 可证） |
| **变异系数** | $CV = \dfrac{\sqrt{\operatorname{Var}(X)}}{\lvert E(X) \rvert}\ (EX \ne 0)$ | 消去量纲与基数尺度，比较相对波动（如成年红松 $EX=10\text{m},\sigma=1\text{m}$ 的 $CV=0.1$，婴儿身高 $EX=1\text{m},\sigma=0.2\text{m}$ 的 $CV=0.2$，婴儿相对波动反而更大） |
| **下侧 / 上侧分位数** | 下侧 $x_p\colon F(x_p) = p$；上侧 $x'_\alpha\colon P(X > x'_\alpha) = \alpha$ | $p = 0.5$ 为**中位数** $x_{0.5}$（稳健抵抗极端离群值）；离散分布未必存在严格满足 $F(x)=p$ 的点，广义定义为 $\inf\{x \colon F(x) \ge p\}$；数理统计查表（如 $z_\alpha, t_\alpha, \chi^2_\alpha$）注意区分课本用的是上侧还是下侧约定 |
| **偏度系数（Skewness）** | $\beta_s = \dfrac{\nu_3}{\sigma^3} = \dfrac{E[(X - EX)^3]}{[\operatorname{Var}(X)]^{3/2}}$ | 度量左右不对称性：对称分布（三阶矩存在时）必有 $\beta_s = 0$；**$\beta_s > 0$ 为正偏（右偏，右侧拖长尾）**，如指数分布 $\beta_s = 2$、泊松分布 $\beta_s = 1/\sqrt{\lambda}$；$\beta_s < 0$ 为负偏（左偏） |
| **峰度系数（超额峰度）** | $\beta_k = \dfrac{\nu_4}{\sigma^4} - 3 = \dfrac{E[(X - EX)^4]}{[\operatorname{Var}(X)]^2} - 3$ | 以标准正态四阶矩 $E(Z^4) = 3$ 为零基准：$\beta_k > 0$ 尖峰厚尾（重尾风险高，如拉普拉斯分布 $\beta_k = 3$、泊松分布 $\beta_k = 1/\lambda$）；$\beta_k < 0$ 平顶薄尾（如均匀分布 $\beta_k = -1.2$） |

**思考与小练**：某公交车搭载 $15$ 名乘客途经 $9$ 个车站，每位乘客独立且等可能地在任一车站下车，公交车只在有人下车的车站才停车。设总停车站数为 $X$，求 $E(X)$；若改为 $n$ 名乘客、$N$ 个车站，求 $E(X)$ 与 $\operatorname{Var}(X)$ 的通式。（第一问源自 2024 秋北航期末填空题。）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：直接求“恰停 $k$ 站”的分布列要用到第二类斯特林数与容斥原理，考场上根本算不完！把视角从“人”切换到“站”：给每个车站装一个指示器 $I_i = \mathbf{1}_{\{\text{第 } i \text{ 站有人下车}\}}$，立刻秒杀。

**完整解答**：

1. **$15$ 人 $9$ 站的期望**：
   对第 $i$ 站（$i = 1, \dots, 9$），先算对立事件“$15$ 个人全都不在第 $i$ 站下车”的概率：$P(I_i = 0) = \left(\frac{8}{9}\right)^{15}$。
   于是第 $i$ 站停车的概率为 $E(I_i) = P(I_i = 1) = 1 - \left(\frac{8}{9}\right)^{15}$。
   由期望线性性，总停车次数期望为

   $$
   E(X) = \sum_{i=1}^{9} E(I_i) = 9\left[1 - \left(\frac{8}{9}\right)^{15}\right].
   $$

2. **$n$ 人 $N$ 站的期望与方差通式**：
   记 $q_1 = \left(1 - \frac{1}{N}\right)^n$ 为单站无人下车概率，则 $E(I_i) = 1 - q_1$，$E(X) = N(1 - q_1)$，且 $\operatorname{Var}(I_i) = q_1(1 - q_1)$。
   对任意两个不同车站 $i \ne j$，求 $E(I_i I_j) = P(I_i = 1, I_j = 1)$，用补集容斥转为“无人下 $i$ 或无人下 $j$”：

   $$
   P(I_i = 1, I_j = 1) = 1 - P(I_i = 0) - P(I_j = 0) + P(I_i = 0, I_j = 0) = 1 - 2\left(1 - \frac{1}{N}\right)^n + \left(1 - \frac{2}{N}\right)^n.
   $$

   记 $q_2 = \left(1 - \frac{2}{N}\right)^n$，则 $\operatorname{Cov}(I_i, I_j) = (1 - 2q_1 + q_2) - (1 - q_1)^2 = q_2 - q_1^2$。汇总 $N$ 项方差与 $N(N-1)$ 项有序协方差：

   $$
   \operatorname{Var}(X) = N q_1(1 - q_1) + N(N - 1)(q_2 - q_1^2).
   $$

**易错提醒**：算 $P(I_i = 1, I_j = 1)$ 时千万不能写成 $(1 - q_1)^2$，因为总人数固定为 $n$，第 $i$ 站下人多了会挤占第 $j$ 站的人数，两站负相关（$q_2 < q_1^2$）！

</details>

**思考与小练**：（改编自 2025 秋第 15 次作业）设随机变量 $X$ 服从均值为 $20$、方差也为 $20$ 的泊松分布（且已知其矩生成函数 $E[e^{sX}] = e^{20(e^s - 1)}$）。分别使用：（1）马尔可夫不等式；（2）切比雪夫不等式（及单侧 Cantelli 加强版）；（3）指数矩 Chernoff 界 $P(X \ge 26) \le \inf_{s > 0} e^{-26s} E[e^{sX}]$，给出尾概率 $P(X \ge 26)$ 的上界，对比不同阶矩信息的收紧力度。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：马尔可夫只用了一阶矩 $EX = 20$；普通双侧切比雪夫用了二阶矩 $\operatorname{Var}(X) = 20$，但把左尾 $P(X \le 14)$ 也包了进来；Chernoff 界则利用 $e^{sX}$ 把全部高阶矩压进了指数衰减。

**完整解答**：

1. **马尔可夫界**：$X \ge 0$，直接套公式得

   $$
   P(X \ge 26) \le \frac{E(X)}{26} = \frac{20}{26} = \frac{10}{13} \approx 0.7692.
   $$

2. **切比雪夫界**：
   普通双侧切比雪夫给出 $P(X \ge 26) \le P(\lvert X - 20 \rvert \ge 6) \le \frac{20}{6^2} = \frac{5}{9} \approx 0.5556$。
   （若补充单侧 Cantelli 技巧：对任意 $t > 0$，由 $X - \mu \ge \varepsilon \implies X - \mu + t \ge \varepsilon + t > 0$，平方套马尔可夫得 $P(X - \mu \ge \varepsilon) \le \frac{\sigma^2 + t^2}{(\varepsilon + t)^2}$，取最优 $t = \sigma^2 / \varepsilon$ 得单侧上界 $\frac{\sigma^2}{\sigma^2 + \varepsilon^2} = \frac{20}{20 + 36} = \frac{5}{14} \approx 0.3571$。）
3. **Chernoff 指数界**：
   对任意 $s > 0$，$P(X \ge 26) = P(e^{sX} \ge e^{26s}) \le e^{-26s + 20(e^s - 1)}$。
   令指数 $h(s) = -26s + 20(e^s - 1)$，求导令 $h'(s) = -26 + 20 e^s = 0$，得唯一极小值点 $e^{s^*} = \frac{26}{20} = 1.3$，即 $s^* = \ln 1.3 > 0$。代回得指数上界：

   $$
   P(X \ge 26) \le \exp\bigl(-26 \ln 1.3 + 20 \times 0.3\bigr) = e^{6} \left(\frac{10}{13}\right)^{26} \approx 0.4398.
   $$

   （注：当阈值继续拉远到极端尾部如 $P(X \ge 40)$ 时，切比雪夫按二次反比只能压到 $20/400 = 0.05$，而 Chernoff 界压到 $e^{20}(1/2)^{40} \approx 4.4 \times 10^{-4}$，呈指数级断崖收紧！）

**易错提醒**：对 $s > 0$ 优化 Chernoff 界时，必须验证求导解出的驻点 $s^* > 0$ 确实为正（只有当右侧阈值 $a > EX$ 时，$s^* = \ln(a / EX) > 0$ 才落在有效开区间 $(0, +\infty)$ 内）。

</details>

**思考与小练**：（2025 秋期中第四题 (e)）前面证明了均值 $\mu = EX$ 使平方误差 $E[(X - c)^2]$ 最小。现在设 $Y$ 为连续型随机变量（分布函数 $F_Y$，密度 $f_Y > 0$），给定 $0 < \alpha < 1$，定义非对称分位损失函数 $\rho_\alpha(t) = (\alpha - \mathbf{1}_{\{t < 0\}})t = \begin{cases} \alpha t, & t \ge 0, \\ (1 - \alpha)(-t), & t < 0. \end{cases}$ 试证明：使期望损失 $g(c) = E[\rho_\alpha(Y - c)]$ 达到最小值的常数 $c$ 恰好是 $Y$ 的下侧 $\alpha$ 分位数 $y_\alpha$（特别取 $\alpha = 0.5$ 时，中位数最小化平均绝对误差 $E\lvert Y - c \rvert$）！

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：按 $y < c$ 与 $y \ge c$ 把 $\rho_\alpha(y - c)$ 的折线拆成两段积分，然后对参数 $c$ 求一阶导与二阶导（注意检查积分上下限处的被积函数是否为零）。

**完整解答**：

由 LOTUS 与 $\rho_\alpha$ 的分段定义，将全实轴在 $y = c$ 处拆成两段：

$$
g(c) = (1 - \alpha) \int_{-\infty}^{c} (c - y) f_Y(y)\,\mathrm{d}y + \alpha \int_{c}^{+\infty} (y - c) f_Y(y)\,\mathrm{d}y.
$$

利用含参变限积分求导法则对 $c$ 求导（第一项上限 $y = c$ 处 $(c - c)f_Y(c) = 0$，第二项下限 $y = c$ 处 $(c - c)f_Y(c) = 0$，两处边界项全部消失，只需对积分号内的 $c$ 求偏导）：

$$
g'(c) = (1 - \alpha) \int_{-\infty}^{c} f_Y(y)\,\mathrm{d}y - \alpha \int_{c}^{+\infty} f_Y(y)\,\mathrm{d}y = (1 - \alpha) F_Y(c) - \alpha \bigl[1 - F_Y(c)\bigr] = F_Y(c) - \alpha.
$$

令 $g'(c) = 0$，得 $F_Y(c) = \alpha$，即驻点满足下侧 $\alpha$ 分位数定义 $c = y_\alpha$。再求二阶导 $g''(c) = f_Y(c) > 0$，$g(c)$ 严格凸，故 $c = y_\alpha$ 是全局唯一极小值点。当 $\alpha = \frac{1}{2}$ 时，$\rho_{1/2}(t) = \frac{1}{2}\lvert t \rvert$，即证得**中位数最小化 $E\lvert Y - c \rvert$**。

**易错提醒**：这也揭示了第 2.1 节卖报/备货问题的底层本质——当缺货单位机会损失为 $\alpha$、积压单位损失为 $1-\alpha$ 时，最优备货量永远卡在需求分布的 $\alpha$ 分位数上！

</details>
