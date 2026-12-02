---
title: "第二讲 · 不等式、PAC 学习与 VC 维"
description: "从五大基础概率与凸不等式推起，严格建立有限与无限假设空间下的 PAC 样本复杂度、增长函数、打散（Shattering）与 VC 维泛化理论"
date: 2026-08-23
updated: 2026-12-03
tags: ["AI", "数学"]
---

前面我们留下了一个核心疑问：训练算法把训练集上的经验错误率 $R_{\text{emp}}(h)$ 压到了 $0.01$ 甚至 $0$，可训练集只是总体分布里抽出来的一小批样本，凭什么相信它在没见过的真实分布上错误率 $R(h)$ 也很小？需要采集多少个样本 $m$，才能给出一个带数学保底的承诺？

这正是 **计算学习理论（Computational Learning Theory）** 要算的账。而要把“经验平均值偏离真实期望的概率有多大”定量框住，我们需要先准备好几把概率不等式工具。这一讲我们先推导五大基础不等式及其适用边界，然后推出有限假设空间的 PAC 样本复杂度，最后看清当参数变成连续实数（假设无穷多）时，Vapnik 和 Chervonenkis 是怎样用 **打散（Shattering）与 VC 维** 刻画模型容量的。

---

## 一、五把不等式尺子：已知条件越多，界卡得越紧

考场上遇到概率上界题，选工具的逻辑完全看**题目给了你随机变量的多少阶信息**：

| 不等式名称 | 必须满足的前提条件 | 界定的核心结论 | 松紧度与典型用途 |
| --- | --- | --- | --- |
| **Markov 不等式** | $X \ge 0$（非负），仅知一阶矩 $\mathbb{E}[X]$ | $P(X \ge a) \le \dfrac{\mathbb{E}[X]}{a}\ (a>0)$ | 最宽泛也最松；只知均值非负时兜底 |
| **Chebyshev 不等式** | 已知均值 $\mu$ 与二阶方差 $\sigma^2$ | $P(\lvert X - \mu \rvert \ge \epsilon) \le \dfrac{\sigma^2}{\epsilon^2}$ | 多用一阶方差信息，按 $\epsilon^{-2}$ 多项式衰减 |
| **Hoeffding 不等式** | $X_1,\dots,X_m$ **相互独立**且各自**有界** $X_i \in [a_i, b_i]$ | $P(\lvert \bar{X} - \mathbb{E}[\bar{X}] \rvert \ge \epsilon) \le 2\exp\!\left(-\dfrac{2m^2\epsilon^2}{\sum_{i=1}^m (b_i-a_i)^2}\right)$ | **按样本量 $m$ 指数级衰减**，PAC 泛化界的主力工具 |
| **Cauchy-Schwarz** | 内积空间任意两向量或二阶矩有限随机变量 | $\lvert \langle u, v \rangle \rvert \le \lVert u \rVert \lVert v \rVert$；$\lvert \mathbb{E}[XY] \rvert \le \sqrt{\mathbb{E}[X^2]\mathbb{E}[Y^2]}$ | 证明最速下降方向、相关系数 $\lvert \rho \rvert \le 1$ |
| **Jensen 不等式** | $g(\cdot)$ 为凸函数（二阶导 $g'' \ge 0$） | $g(\mathbb{E}[X]) \le \mathbb{E}[g(X)]$（凹函数反向） | 证明 KL 散度非负、推导 EM 与 VAE 的 ELBO 下界 |

我们把前三个概率集中不等式的推导链串起来看，它们其实是一层套一层的变形。

### 1. Markov 不等式：两行指示函数放缩

设随机变量 $X \ge 0$，常数 $a > 0$。定义一个指示函数 $\mathbb{I}(X \ge a)$：当 $X \ge a$ 时取 $1$，否则取 $0$。对一切非负的 $X$，下面这个逐点不等式恒成立：

$$
X \ge a \cdot \mathbb{I}(X \ge a)
$$

（验证：若 $X < a$，右边是 $0$，而 $X \ge 0$ 成立；若 $X \ge a$，右边是 $a$，显然 $X \ge a$ 也成立。）两边同时取期望，利用期望的线性性与 $\mathbb{E}[\mathbb{I}(X \ge a)] = P(X \ge a)$，移项得证：

$$
\mathbb{E}[X] \ge a\, P(X \ge a) \implies P(X \ge a) \le \frac{\mathbb{E}[X]}{a}
$$

**反例警示**：如果去掉 $X \ge 0$ 的前提，比如令 $X$ 以 $0.5$ 概率取 $-100$、以 $0.5$ 概率取 $+10$，则 $\mathbb{E}[X] = -45$，对 $a = 5$ 套公式会算出 $P(X \ge 5) \le -9$！所以用 Markov 前第一件事永远是**验非负**。

### 2. Chebyshev 不等式：给偏离量平方变非负，直接套 Markov

现在任意实数随机变量 $X$ 可能取负值，但我们知道它的期望 $\mu = \mathbb{E}[X]$ 和方差 $\sigma^2 = \mathbb{E}[(X - \mu)^2]$。要想框住双边偏离事件 $\{\lvert X - \mu \rvert \ge \epsilon\}$（$\epsilon > 0$），两边都是正数，平方之后事件完全等价：

$$
\lvert X - \mu \rvert \ge \epsilon \iff (X - \mu)^2 \ge \epsilon^2
$$

看左边的新随机变量 $Y = (X - \mu)^2$，它天然满足 $Y \ge 0$！把 $Y$ 和阈值 $a = \epsilon^2$ 代入刚证完的 Markov 不等式：

$$
P\big(\lvert X - \mu \rvert \ge \epsilon\big) = P\big((X - \mu)^2 \ge \epsilon^2\big) \le \frac{\mathbb{E}[(X - \mu)^2]}{\epsilon^2} = \frac{\sigma^2}{\epsilon^2}
$$

特别地，若是 $m$ 个独立同分布样本的样本均值 $\bar{X} = \frac{1}{m}\sum_{i=1}^m X_i$，由于 $\mathrm{Var}(\bar{X}) = \frac{\sigma^2}{m}$，代入即得**弱大数定律**的定量版：$P(\lvert \bar{X} - \mu \rvert \ge \epsilon) \le \frac{\sigma^2}{m\epsilon^2}$。随着样本数 $m \to \infty$，偏离概率以 $O(1/m)$ 的速度趋向 $0$。

### 3. Hoeffding 不等式：把平方换成指数，得到 $e^{-2m\epsilon^2}$ 衰减

在二分类错误率统计里，第 $i$ 个样本预测错了记 $Z_i = 1$、对了记 $Z_i = 0$。每个 $Z_i \in [0, 1]$ 都是天然有界的独立伯努利变量！只用二阶方差的 Chebyshev 给出的 $O(1/m)$ 太保守了；Hoeffding 对任意 $t > 0$ 先作单调递增变换 $e^{t(\bar{Z} - \mu)} \ge e^{t\epsilon}$ 套 Markov（即 Chernoff 方法），再利用 $[0,1]$ 有界变量的矩母函数上界优化参数 $t$，得到了集中不等式：

对于独立随机变量 $Z_1, \dots, Z_m \in [0, 1]$，记经验均值 $\bar{Z} = \frac{1}{m}\sum_{i=1}^m Z_i$，真实期望 $\mu = \mathbb{E}[\bar{Z}]$，对任意 $\epsilon > 0$ 有：

- **单边上界**：$P(\bar{Z} - \mu \ge \epsilon) \le \exp(-2m\epsilon^2)$，同理 $P(\mu - \bar{Z} \ge \epsilon) \le \exp(-2m\epsilon^2)$；
- **双边上界**：

$$
P\big(\lvert \bar{Z} - \mu \rvert \ge \epsilon\big) \le 2\exp(-2m\epsilon^2)
$$

我们拿具体数字对比一下 Chebyshev 和 Hoeffding 差得有多远。设一枚硬币真实正面概率 $\mu = 0.5$（方差 $\sigma^2 = \mu(1-\mu) = 0.25$），独立抛 $m = 500$ 次，问样本频率偏离 $0.5$ 至少 $\epsilon = 0.1$ 的概率上界是多少？

- 用 Chebyshev：$P \le \frac{0.25}{500 \times 0.1^2} = \frac{0.25}{5} = 0.05$（不超过 $5\%$）；
- 用 Hoeffding：$P \le 2\exp(-2 \times 500 \times 0.01) = 2 e^{-10} \approx 2 \times 0.0000454 \approx 0.000091$（连万分之一都不到）。

正是因为指数衰减 $e^{-2m\epsilon^2}$ 压得足够快，待会儿对几百万个候选假设做并集放缩时，样本量 $m$ 才只需要乘一个对数因子 $\ln\lvert \mathcal{H} \rvert$。

### 4. Jensen 不等式：判凹凸先求二阶导

若实值函数 $g(x)$ 在区间上满足二阶导数 $g''(x) \ge 0$（几何上连接曲线上任意两点的弦永远在弧的上方，称为**凸函数 Convex**，如 $x^2, e^x, -\ln x$），则“函数套期望 $\le$ 期望套函数”：

$$
g\big(\mathbb{E}[X]\big) \le \mathbb{E}\big[g(X)\big]
$$

反之，若 $g''(x) \le 0$（称为**凹函数 Concave**，如 $\ln x$，其二阶导为 $-1/x^2 < 0$），不等号方向倒转：

$$
\ln\big(\mathbb{E}[X]\big) \ge \mathbb{E}\big[\ln X\big]
$$

当且仅当 $g$ 严格凸（或严格凹）且随机变量 $X$ 以概率 $1$ 退化为常数 $c$ 时，等号才成立。第四讲推导 EM 算法与变分自编码器（VAE）的证据下界 ELBO 时，正是靠 $\ln(\mathbb{E}[X]) \ge \mathbb{E}[\ln X]$ 把对数符号从积分号外面搬进积分号里面。

---

## 二、PAC 可学习框架：为什么要放宽两个条件

回到分类学习。设实例空间为 $\mathcal{X}$，未知分布为 $\mathcal{D}$，真实目标概念为 $c: \mathcal{X} \to \{0, 1\}$。给定假设 $h \in \mathcal{H}$：

- **真实错误率（泛化风险）**：$R(h) = P_{x \sim \mathcal{D}}\big(h(x) \ne c(x)\big)$；
- **训练错误率（经验风险）**：在独立同分布抽出的 $m$ 个样本 $S = \{x_1, \dots, x_m\}$ 上，$R_S(h) = \frac{1}{m}\sum_{i=1}^m \mathbb{I}\big(h(x_i) \ne c(x_i)\big)$。

如果我们强求算法输出一个满足 $R(h) = 0$ 的完美假设，而且每次抽样都百分之百成功，这在数学上做不到：

1. **必须允许近似正确（Approximately Correct）**：分布 $\mathcal{D}$ 在某些角落的概率密度极小，有限样本踩不到那里，没法区分边界毫厘之差，因此只能要求真实错误率不超过给定的小容忍度：$R(h) \le \epsilon$；
2. **必须允许大概率成功（Probably）**：由于训练集 $S$ 是随机抽的，总有极小概率（比如连抽 $m$ 次全抽到同一个点 $x_1$）抽出一批毫无代表性的样本，因此只能要求学砸的概率不超过置信参数 $\delta$，即以**至少 $1 - \delta$ 的概率**输出好假设。

合起来就是 Leslie Valiant（2010 年图灵奖得主）提出的 **PAC（Probably Approximately Correct，概率近似正确）学习**：对任意分布 $\mathcal{D}$、任意精度 $\epsilon \in (0, 1/2)$ 和失败率 $\delta \in (0, 1/2)$，学习算法只要拿到多项式规模的样本数 $m = \mathrm{poly}(1/\epsilon, 1/\delta, n, \mathrm{size}(c))$ 并在多项式时间内运行，就能满足：

$$
P_{S \sim \mathcal{D}^m}\big(R(h_S) \le \epsilon\big) \ge 1 - \delta
$$

满足这一要求的最小样本量 $m(\epsilon, \delta)$ 就称为**样本复杂度（Sample Complexity）**。

---

## 三、有限假设空间 $\lvert \mathcal{H} \rvert < \infty$ 的样本复杂度推导

初学者容易犯的一个逻辑错误是：看到单个固定假设 $h$ 满足 Hoeffding 不等式 $P(\lvert R_S(h) - R(h) \rvert \ge \epsilon) \le 2e^{-2m\epsilon^2}$，就直接拿它当成训练出来的假设 $h_S$ 的泛化界。

为什么这步是错的？因为 **Hoeffding 的前提是假设 $h$ 在抽样之前就已经固定死了**，而学习算法挑出来的 $h_S$ 是**看着抽出来的样本 $S$ 事后筛选出来的**！好比一个人闭着眼射一箭正中靶心很难，但如果有 100 万个人同时闭着眼乱射，事后你专门把碰巧射中十环的那个人挑出来，他下一箭大概率还是脱靶。

要堵住“事后挑假设”的漏洞，我们必须保证**假设空间 $\mathcal{H}$ 里每一个候选假设 $h$ 都同时不发生大偏差**（一致收敛 Uniform Convergence），这就要用到概率并集上界（Union Bound）：$P(\bigcup_i A_i) \le \sum_i P(A_i)$。课程里分两种情形推导，公式系数不同，做题时务必要看清题干给的是不是“一致学习器（零训练误差）”。

### 情形 A：可实现与一致学习器（Consistent Learner，$R_S(h_S) = 0$）

假设真实目标 $c \in \mathcal{H}$，且算法总能从**版本空间（Version Space，即所有在训练集 $S$ 上零错误的假设集合 $VS_{\mathcal{H}, S}$）**里挑出一个 $R_S(h_S) = 0$ 的假设。什么时候算法会出错？只有当 $\mathcal{H}$ 里某个真实误差超标的“坏假设”（满足 $R(h) > \epsilon$）居然在全部 $m$ 个训练样本上都碰巧蒙对了（$R_S(h) = 0$），混进了版本空间。

1. 先盯住**单个坏假设** $h_{\text{bad}}$（已知它每次预测错的概率 $R(h_{\text{bad}}) > \epsilon$，预测对的概率 $< 1 - \epsilon$）：它在 $m$ 个独立样本上连蒙全对的概率为：

$$
P\big(R_S(h_{\text{bad}}) = 0\big) = \big(1 - R(h_{\text{bad}})\big)^m < (1 - \epsilon)^m \le e^{-\epsilon m}
$$

（最后一步用到了放缩恒等式：对一切实数 $x$，$1 - x \le e^{-x}$，在 $x=0$ 处相切。）
2. $\mathcal{H}$ 里顶多有 $\lvert \mathcal{H} \rvert$ 个坏假设。用并集上界把“存在至少一个坏假设混进版本空间（即版本空间未被 $\epsilon$-耗尽）”的总概率框住，并令它 $\le \delta$：

$$
P\big(\exists h \in \mathcal{H}: R(h) > \epsilon \text{ 且 } R_S(h) = 0\big) \le \lvert \mathcal{H} \rvert e^{-\epsilon m} \le \delta
$$

两边取自然对数解出 $m$，就得到**有限可实现一致学习器的样本复杂度**：

$$
m \ge \frac{1}{\epsilon} \left( \ln \lvert \mathcal{H} \rvert + \ln \frac{1}{\delta} \right)
$$

### 情形 B：不可知（Agnostic）一般情形（允许训练误差 $R_S(h) > 0$）

现实数据有噪声，$R_S(h)$ 降不到 $0$。此时我们对每个 $h \in \mathcal{H}$ 套双边 Hoeffding 不等式 $P(\lvert R(h) - R_S(h) \rvert > \epsilon) \le 2e^{-2m\epsilon^2}$，再对全部 $\lvert \mathcal{H} \rvert$ 个假设求并集上界令其 $\le \delta$：

$$
P\big(\exists h \in \mathcal{H}: \lvert R(h) - R_S(h) \rvert > \epsilon\big) \le 2\lvert \mathcal{H} \rvert \exp(-2m\epsilon^2) \le \delta
$$

解出 $m$（或反解泛化误差界 $\epsilon$），得到两个常用公式：

$$
m \ge \frac{1}{2\epsilon^2} \left( \ln(2\lvert \mathcal{H} \rvert) + \ln \frac{1}{\delta} \right), \qquad R(h) \le R_S(h) + \sqrt{\frac{\ln \lvert \mathcal{H} \rvert + \ln(2/\delta)}{2m}}
$$

（若只关心单边上界 $R(h) > R_S(h) + \epsilon$，括号里的 $2$ 变为 $1$，即 $R(h) \le R_S(h) + \sqrt{\frac{\ln \lvert \mathcal{H} \rvert + \ln(1/\delta)}{2m}}$。）

我们来算一道课件经典题：**$n$ 个布尔特征上的布尔合取式（Conjunction of Boolean Literals）**需要多少样本？
设输入有 $n = 10$ 个布尔属性 $x_1, \dots, x_{10} \in \{0, 1\}$，每个属性在合取式里可以有 3 种状态：正向出现（如 $x_1$）、取反出现（如 $\neg x_1$）或不出现（如 $x_1 \land \neg x_3$）。于是总共有 $3^n$ 种写法（取上界 $\lvert \mathcal{H} \rvert \le 3^n$）。要求在 $\epsilon = 0.05$、置信度 $1 - \delta = 0.95$（即 $\delta = 0.05$）下用一致学习器保证泛化，代入情形 A 公式：

$$
m \ge \frac{1}{0.05}\left(\ln(3^{10}) + \ln\frac{1}{0.05}\right) = 20 \times (10 \ln 3 + \ln 20) \approx 20 \times (10 \times 1.0986 + 2.9957) \approx 279.6
$$

向上取整，只要 **280 个样本**就够了。注意公式里 $\ln(3^n) = n \ln 3$，尽管假设空间规模 $3^n$ 随维度 $n$ 指数爆炸，所需的样本量 $m$ 却只随维度 $n$ **线性增长**。

---

## 四、无限假设空间破局：增长函数、打散（Shattering）与 VC 维

一遇到最简单的一维实数阈值分类器 $h_a(x) = \mathbb{I}(x \ge a)\ (a \in \mathbb{R})$，上面那套公式瞬间失效——因为实数 $a$ 有不可数无穷多个取值，$\lvert \mathcal{H} \rvert = \infty$，代入 $\ln \lvert \mathcal{H} \rvert = +\infty$。难道学一个点阈值需要无穷多样本？

问题出在 $\lvert \mathcal{H} \rvert$ 把太多**在有限样本点上完全没有区别的函数**重复计数了。比如手头只有 $m = 3$ 个排好序的样本点 $x_1 = 1, x_2 = 3, x_3 = 6$，那阈值取 $a = 2.1$ 和取 $a = 2.9$，对这三个点打出来的标签全都是 $(0, 1, 1)$，在有限样本眼里它俩就是**同一个二分法（Dichotomy）**。

Vapnik 和 Chervonenkis 抓住了这个本质：**不要数 $\mathcal{H}$ 里有多少个连续参数，只数固定 $m$ 个样本点后，$\mathcal{H}$ 最多能在它们身上切出多少种不同的 $0/1$ 标签组合。**

依次引出三个层层递进的严格定义：

1. **增长函数（Growth Function）$\Pi_{\mathcal{H}}(m)$**：固定任意 $m$ 个点集 $S = \{x_1, \dots, x_m\} \subset \mathcal{X}$，记 $\mathcal{H}_S = \{(h(x_1), \dots, h(x_m)) : h \in \mathcal{H}\}$ 为 $\mathcal{H}$ 在 $S$ 上能实现的所有标签元组集合。对所有可能的 $m$ 点集取最大值：

$$
\Pi_{\mathcal{H}}(m) = \max_{\lvert S \rvert = m} \lvert \mathcal{H}_S \rvert \le 2^m
$$

因为每个点只有 $0$ 或 $1$ 两种标法，$m$ 个点总共只有 $2^m$ 种可能的二分法。
2. **打散（Shattering）**：如果某个包含 $m$ 个点的集合 $S$，它的**全部 $2^m$ 种** $0/1$ 标签组合都能被 $\mathcal{H}$ 中的函数一一实现（即 $\lvert \mathcal{H}_S \rvert = 2^m$），就称假设空间 $\mathcal{H}$ **打散**了点集 $S$。
3. **VC 维（Vapnik-Chervonenkis Dimension）**：假设空间 $\mathcal{H}$ **能够打散的最大点集的大小**，记为 $\mathrm{VC}(\mathcal{H})$：

$$
\mathrm{VC}(\mathcal{H}) = \max\big\{ m \in \mathbb{N} : \Pi_{\mathcal{H}}(m) = 2^m \big\}
$$

（若对任意大的 $m$ 都能找到点集被打散，比如正弦函数族 $\{\mathrm{sign}(\sin(\omega x)) : \omega \in \mathbb{R}\}$，则 $\mathrm{VC}(\mathcal{H}) = \infty$。）

### 证明 VC 维等于 $d$ 的标准两步法

这是期末概念与证明题的重点。要证明某个假设空间的 VC 维等于整数 $d$，必须完成上下界两步论证：

- **第一步（下界 $\mathrm{VC} \ge d$：存在性构造）**：只需**挑出一组具体的 $d$ 个点**（哪怕换一组共线的 $d$ 个点切不开也无妨，定义里是 $\max$，“**存在一组即可**”），验证它的全部 $2^d$ 种正负号标法都能切出来；
- **第二步（上界 $\mathrm{VC} < d+1$：全称性封死）**：必须证明对于空间中**任意摆放的 $d+1$ 个点**（不能只画一个特殊正方形说切不开就完事），都至少存在一种正负标法是 $\mathcal{H}$ 切不出来的。

我们把课程最常考的四个几何模型用这套两步法挨个算清：

1. **实轴上的单向射线（阈值）$\mathcal{H}_1 = \{\mathbb{I}(x \ge a) : a \in \mathbb{R}\}$**：
   - 取 $1$ 个点 $x_1 = 0$：$a=-1$ 标 $(1)$，$a=1$ 标 $(0)$，$2^1=2$ 种全齐，$\mathrm{VC} \ge 1$；
   - 任取 $2$ 个点 $x_1 < x_2$：一旦左边 $x_1$ 被标成 $1$（即 $x_1 \ge a$），右边更大的 $x_2 > x_1 \ge a$ 必定也被标成 $1$，永远切不出 $(1, 0)$！事实上 $m$ 个点只有 $m+1$ 个空隙放阈值，$\Pi_{\mathcal{H}_1}(m) = m + 1$。故 **$\mathrm{VC}(\mathcal{H}_1) = 1$**。
2. **实轴上的闭区间 $\mathcal{H}_2 = \{\mathbb{I}(a \le x \le b) : a \le b\}$**：
   - 取 $2$ 个点 $x_1 = 0, x_2 = 2$：区间 $[-2,-1]\mapsto(0,0)$，$[-1,1]\mapsto(1,0)$，$[1,3]\mapsto(0,1)$，$[-1,3]\mapsto(1,1)$，$2^2=4$ 种全齐，$\mathrm{VC} \ge 2$；
   - 任取 $3$ 个点 $x_1 < x_2 < x_3$：考虑“两头正、中间负”的交替标法 $(1, 0, 1)$。任何包含 $x_1$ 和 $x_3$ 的连通区间 $[a, b]$ 必然满足 $a \le x_1 < x_2 < x_3 \le b$，中间的 $x_2$ 必定为 $1$。故任意 3 点都打不散，**$\mathrm{VC}(\mathcal{H}_2) = 2$**。
3. **二维平面线性分类器（直线）$\mathcal{H}_{\text{line}}$**：
   - **存在 3 点可打散**：取不共线的三角形三顶点 $(0,0), (1,0), (0,1)$，全正全负把直线拉远即可，一正两负或两正一负总能拿一条直线把落单的那个角切出去，$2^3 = 8$ 种全齐，$\mathrm{VC} \ge 3$；
   - **任意 4 点不可打散（Radon 定理直觉）**：平面上任给 4 个点，只有两种几何构型——要么其中一个点落在另外三个点围成的三角形内部（把外圈三顶点标 $+$、内部那个点标 $-$，直线分不开凸包内外）；要么四个点构成凸四边形（把两条对角线的端点分别标成 $+$ 和 $-$，即异或构型，因为两条对角线必相交于一点，而正半平面和负半平面都是凸集，不可能有交点）。故任意 4 点必不能打散，**$\mathrm{VC}(\mathcal{H}_{\text{line}}) = 3$**。
4. **一般结论：$\mathbb{R}^d$ 空间中的线性超平面 $\{ \mathrm{sign}(w^\top x + b) \}$ 的 VC 维严格等于 $d + 1$**（证明见下方引导题 2；若强制超平面过原点即 $b=0$，少一个自由度，VC 维恰好为 $d$）。

只要 $\mathrm{VC}(\mathcal{H}) = h < \infty$，**Sauer-Shelah 引理**告诉我们：一旦样本数 $m > h$，原本以指数 $2^m$ 增长的增长函数 $\Pi_{\mathcal{H}}(m)$ 会退化为关于 $m$ 的 $h$ 次多项式上界：

$$
\Pi_{\mathcal{H}}(m) \le \sum_{i=0}^{h} \binom{m}{i} \le \left(\frac{em}{h}\right)^h \quad (m \ge h)
$$

把指数级改成多项式级代回一致收敛证明，Vapnik 推出了张宝昌老师课件强调的**统计学习泛化风险上界**：以至少 $1 - \eta$ 的概率，对 $\mathcal{H}$ 中一切函数（含经验最优解）同时成立：

$$
R(w) \le R_{\text{emp}}(w) + \underbrace{\sqrt{\frac{h\big(\ln(2n/h + 1) - \ln(\eta/4)\big)}{n}}}_{\text{置信风险 }\Phi(n/h)}
$$

（其中 $n$ 为样本数，$h$ 为 VC 维。）对着这个式子就能直接理解**结构风险最小化（SRM）**：

- 当你固定样本数 $n$ 盲目扩大网络规模让 VC 维 $h$ 暴涨时，虽然第一项经验风险 $R_{\text{emp}}(w)$ 一路降向 $0$，但第二项置信风险 $\Phi(n/h)$ 因为比值 $n/h$ 变小而急剧膨胀，两项相加的实际风险 $R(w)$ 反弹上升——这就是过拟合的统计学习解释（注：2025 秋期末选择题专门考了这一条——“当假设空间较小时容易发生过拟合”是典型错误选项，假设空间**过大**即 VC 维过高才容易过拟合！）；
- VC 维 $h$ 的大小**只取决于模型假设空间 $\mathcal{H}$ 本身**，与数据真实分布无关、与训练样本怎么抽无关、与优化算法用 SGD 还是 Adam 也完全无关。

---

## 五、实战引导题

**思考与小练 1**：平面 $\mathbb{R}^2$ 上定义“轴平行矩形分类器”假设空间 $\mathcal{H}_{\text{rect}}$：落在闭矩形 $[a_1, b_1] \times [a_2, b_2]$ 内的点判为 $+1$，外部判为 $-1$。求 $\mathrm{VC}(\mathcal{H}_{\text{rect}})$ 并完成上下界两步论证。（提示：想想上下左右四条边最多能独立卡住几个极值点。）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：矩形有 4 个自由边界参数 $a_1 \le b_1, a_2 \le b_2$，先猜 $\mathrm{VC} = 4$：构造菱形四顶点验证能打散，再对任意 5 个点找“最左、最右、最上、最下”四个外围极值点围住第 5 个点。

**完整解答**：

结论：**$\mathrm{VC}(\mathcal{H}_{\text{rect}}) = 4$**。

1. **证 $\mathrm{VC} \ge 4$（构造 4 点集可打散）**：取上下左右四个菱形顶点 $S = \{(-1, 0), (1, 0), (0, -1), (0, 1)\}$。这四个点分别独占最小的 $x$、最大的 $x$、最小的 $y$、最大的 $y$。无论哪几个点标 $+1$（若全 $-1$ 则取不交的远方小矩形 $[5,6]\times[5,6]$），只需令矩形左边界 $a_1$ 设为正类点的最小横坐标、$b_1$ 设为最大横坐标、$a_2$ 与 $b_2$ 设为正类点的最小与最大纵坐标，由于没有任何负类点同时满足横纵坐标夹在中间，全部 $2^4 = 16$ 种标法均可精确切出。
2. **证 $\mathrm{VC} < 5$（任意 5 点不可打散）**：在平面上任取 5 个点 $P_1, \dots, P_5$。分别挑出其中横坐标最小的点 $P_{\text{left}}$、横坐标最大的点 $P_{\text{right}}$、纵坐标最小的点 $P_{\text{bottom}}$、纵坐标最大的点 $P_{\text{top}}$（这四个极值点最多占掉 4 个不同的点，可能有重合）。因此 5 个点里**至少剩下一个点 $P_{\text{in}}$** 不在这四个指定极值代表之中，满足：
   $$
   x(P_{\text{left}}) \le x(P_{\text{in}}) \le x(P_{\text{right}}), \qquad y(P_{\text{bottom}}) \le y(P_{\text{in}}) \le y(P_{\text{top}})
   $$
   现在我们把那四个极值点全部标为 $+1$，把 $P_{\text{in}}$ 标为 $-1$。任何能包住那四个正类点的轴平行矩形 $[a_1, b_1] \times [a_2, b_2]$ 必须满足 $a_1 \le x(P_{\text{left}})$、$b_1 \ge x(P_{\text{right}})$、$a_2 \le y(P_{\text{bottom}})$、$b_2 \ge y(P_{\text{top}})$，于是 $P_{\text{in}}$ 必然被关进矩形内部判为 $+1$，矛盾！故任意 5 点都无法被打散。

**易错提醒**：不要误以为“参数个数 = VC 维”永远成立——这里 4 个参数恰好对应 VC 维 4，但存在单参数正弦族 $\{\mathrm{sign}(\sin(\omega x))\}$ 其 VC 维为 $\infty$ 的反例。

</details>

**思考与小练 2**：用线性代数严格证明 $\mathbb{R}^d$ 空间中仿射超平面分类器 $\mathcal{H} = \{x \mapsto \mathrm{sign}(w^\top x + b) : w \in \mathbb{R}^d, b \in \mathbb{R}\}$ 的 VC 维等于 $d + 1$。（提示：先把每个点增广一维变成 $\tilde{x}_i = [x_i^\top, 1]^\top \in \mathbb{R}^{d+1}$，上界利用“$\mathbb{R}^{d+1}$ 中任意 $d+2$ 个向量必线性相关”。）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：下界选原点加 $d$ 个标准基向量组成的单纯形顶点；上界把 $d+2$ 个增广向量的非零线性组合系数按正负移到等号两边。

**完整解答**：

1. **下界 $\mathrm{VC} \ge d + 1$**：取 $d+1$ 个点：$x_0 = \mathbf{0} \in \mathbb{R}^d$，以及第 $i$ 维为 $1$ 其余为 $0$ 的标准基向量 $x_i = e_i\ (i=1,\dots,d)$。对任意给定的目标标签 $(y_0, y_1, \dots, y_d) \in \{-1, +1\}^{d+1}$：
   - 先令偏置 $b = y_0$，则原点处 $\mathrm{sign}(w^\top \mathbf{0} + b) = \mathrm{sign}(y_0) = y_0$ 恒成立；
   - 再对每个 $i \in \{1,\dots,d\}$ 令权重第 $i$ 个分量为 $w_i = 2y_i - y_0$，则在第 $i$ 个点 $e_i$ 处有 $w^\top e_i + b = w_i + b = (2y_i - y_0) + y_0 = 2y_i$，符号严格等于 $y_i$。
   故这 $d+1$ 个点的全部 $2^{d+1}$ 种标法都能实现。
2. **上界 $\mathrm{VC} < d + 2$**：任取 $\mathbb{R}^d$ 中 $d+2$ 个点 $x_1, \dots, x_{d+2}$，构造增广向量 $\tilde{x}_i = [x_i^\top, 1]^\top \in \mathbb{R}^{d+1}$。由于 $d+1$ 维向量空间中任意 $d+2$ 个向量**必定线性相关**，必存在不全为 $0$ 的实数 $\alpha_1, \dots, \alpha_{d+2}$ 使得：
   $$
   \sum_{i=1}^{d+2} \alpha_i \tilde{x}_i = \mathbf{0}
   $$
   （且由于最后一维是 $\sum \alpha_i = 0$，非零系数不可能全正或全负，正系数集合 $I_+ = \{i : \alpha_i > 0\}$ 与负系数集合 $I_- = \{i : \alpha_i < 0\}$ 均非空。）
   现构造如下标签：对 $i \in I_+$ 标 $y_i = +1$，对 $i \in I_-$（及 $\alpha_i=0$ 的点）标 $y_i = -1$。反证：若存在增广权重 $\tilde{w} = [w^\top, b]^\top$ 能将它们严格分开，即对 $i \in I_+$ 有 $\tilde{w}^\top \tilde{x}_i > 0$，对 $i \in I_-$ 有 $\tilde{w}^\top \tilde{x}_i < 0$。那么对所有非零 $\alpha_i$ 都有 $\alpha_i (\tilde{w}^\top \tilde{x}_i) > 0$，累加起来必有：
   $$
   0 < \sum_{i \in I_+ \cup I_-} \alpha_i (\tilde{w}^\top \tilde{x}_i) = \tilde{w}^\top \left(\sum_{i=1}^{d+2} \alpha_i \tilde{x}_i\right) = \tilde{w}^\top \mathbf{0} = 0
   $$
   导出 $0 < 0$ 矛盾！故任意 $d+2$ 个点都无法被打散，综上 $\mathrm{VC}(\mathcal{H}) = d + 1$。

</details>

**思考与小练 3**：某二分类任务选用一个有限假设空间 $\lvert \mathcal{H} \rvert = 1000$，由于数据含噪采用不可知学习（即不假设训练误差为 $0$）。若希望以至少 $99\%$ 的概率（$\delta = 0.01$）保证选中假设 $h$ 的真实错误率与训练错误率之差 $\lvert R(h) - R_S(h) \rvert \le 0.05$，按双边 Hoeffding + 并集上界公式至少需要采集多少个独立样本 $m$？若把精度要求提高一倍到 $\epsilon = 0.025$，所需样本量会变成原来的几倍？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：直接套不可知情形样本复杂度公式 $m \ge \frac{1}{2\epsilon^2}(\ln(2\lvert \mathcal{H} \rvert) + \ln\frac{1}{\delta})$，观察分母中 $\epsilon$ 的幂次。

**完整解答**：

1. 已知 $\lvert \mathcal{H} \rvert = 1000$，$\delta = 0.01$，$\epsilon = 0.05$（故 $2\epsilon^2 = 2 \times 0.0025 = 0.005$）。计算对数项：
   $$
   \ln(2 \times 1000) + \ln(100) = \ln 200000 \approx 12.206
   $$
   代入得：
   $$
   m \ge \frac{12.206}{0.005} = 2441.2
   $$
   向上取整，至少需要 **$m = 2442$** 个样本。
2. 当 $\epsilon$ 减半变为 $0.025$ 时，由于不可知情形下 $m \propto \frac{1}{\epsilon^2}$，所需样本量会变成原来的 **$4$ 倍**（即约 $9765$ 个样本）。对比一致无噪情形的 $m \propto \frac{1}{\epsilon}$（只需翻 $2$ 倍），这也说明在有噪声、训练误差不为零的情况下，把泛化界收紧一半所要付出的样本代价高得多。

</details>
