---
title: "第 3 讲：矩估计与极大似然估计"
description: "从替换原理与似然原则出发推导矩估计和极大似然估计，攻克支撑集含未知参数的边界单调型 MLE、离散整点最大化与函数不变性。"
date: 2026-08-27
updated: 2026-12-03
tags: ["数学"]
---

假设我们已经确定总体分布的公式形状（例如服从指数分布、均匀分布或正态分布），唯独里面的参数 $\theta$（或参数向量 $(\theta_1, \dots, \theta_k)$）未知。现在手里拿到一组观测样本 $x_1, x_2, \dots, x_n$，要直接算出一串具体的数字 $\hat{\theta}(x_1, \dots, x_n)$ 来充当未知参数的近似值，这就是**点估计**。

问题来了：同样一批数据，有人提议拿样本均值去估，有人提议拿样本最大值乘个系数去估，估计公式到底从哪儿造出来？本讲系统拆解构造点估计最通用的两套机器——**矩估计**与**极大似然估计（MLE）**。

## 替换原理与矩法估计

矩估计的理论根基是第 1 讲的 **Glivenko-Cantelli 定理**：既然样本量够大时经验分布函数 $F_n(x)$ 一致逼近总体分布函数 $F(x)$，那么由 $F_n(x)$ 算出来的样本特征（样本矩、样本分位数），理应逼近由 $F(x)$ 算出来的总体特征（总体矩、总体分位数）。这种直接“拿样本特征顶替总体特征”的操作称为**替换原理**。

英国统计学家 Karl Pearson 于 1894 年提出**矩法估计**。设总体分布含 $k$ 个未知参数 $\theta_1, \dots, \theta_k$，总体的前 $k$ 阶原点矩 $\mu_j = E(X^j)$（$j=1, \dots, k$）均存在，且能写成未知参数的函数 $\mu_j = g_j(\theta_1, \dots, \theta_k)$。矩估计按固定三步走：

1. **算总体矩**：积分或求和算出前 $k$ 阶总体矩关于 $(\theta_1, \dots, \theta_k)$ 的解析表达式；
2. **列替换方程组**：令总体矩等于对应的样本矩 $A_j = \dfrac{1}{n}\sum_{i=1}^n X_i^j$，或者在双参数位置-尺度问题中更省力地令

   $$
   E(X) = \bar{X}, \qquad \mathrm{Var}(X) = B_2 = S_n^2 = \frac{1}{n}\sum_{i=1}^n (X_i - \bar{X})^2
   $$

   （注：北航教材与课件定义标准矩估计时，二阶中心矩统一用分母为 $n$ 的 $S_n^2 = A_2 - \bar{X}^2$，因为这与联立 $E(X)=A_1, E(X^2)=A_2$ 完全等价；部分复习资料在非核心场合也写 $S^2$，考场上优先写 $A_1, A_2$ 联立导出的 $S_n^2$ 最严密）；
3. **反解参数**：从方程组中解出 $\hat{\theta}_j = \theta_j(A_1, \dots, A_k)$，即得各参数的矩估计量。

看一个经典双参数算例：设 $X_1, \dots, X_n \overset{\text{i.i.d.}}{\sim} U(a, b)$，$a < b$ 均未知。总体一阶矩与方差分别为：

$$
E(X) = \frac{a + b}{2}, \qquad \mathrm{Var}(X) = \frac{(b - a)^2}{12}
$$

反解参数得 $a = E(X) - \sqrt{3\,\mathrm{Var}(X)}$，$b = E(X) + \sqrt{3\,\mathrm{Var}(X)}$。用 $\bar{X}$ 替换 $E(X)$、用 $S_n = \sqrt{\frac{1}{n}\sum_{i=1}^n (X_i - \bar{X})^2}$ 替换 $\sqrt{\mathrm{Var}(X)}$，立得矩估计：

$$
\hat{a}_{\text{矩}} = \bar{X} - \sqrt{3}\,S_n, \qquad \hat{b}_{\text{矩}} = \bar{X} + \sqrt{3}\,S_n
$$

矩估计最大的优点是计算极其简单，甚至不需要知道总体分布的完整密度细节（只给前两阶矩照样能估）。但它也有两个明显软肋：

- **可能不唯一**：例如单参数指数分布 $X \sim \mathrm{Exp}(\lambda)$，既可以用一阶矩 $E(X) = 1/\lambda$ 给出 $\hat{\lambda}_1 = 1/\bar{X}$，也可以用方差 $\mathrm{Var}(X) = 1/\lambda^2$ 给出 $\hat{\lambda}_2 = 1/S_n$；再如泊松分布 $P(\lambda)$ 满足 $E(X)=\mathrm{Var}(X)=\lambda$，用样本均值 $\bar{X}$ 和用样本二阶中心矩 $S_n^2$ 都能估 $\lambda$。**约定俗成的规矩是：尽量采用阶数最低的矩来构造估计**（高阶样本矩对极端值非常敏感，方差大得多）。
- **可能给出违反常识的越界值**：比如刚才 $U(a, b)$ 的矩估计，拿具体样本 $x = (1, 1, 1, 1, 10)$ 一算，$\bar{x} = 2.8,\; s_n = 3.6$，算出来的上界估计 $\hat{b}_{\text{矩}} = 2.8 + 3.6\sqrt{3} \approx 9.035 < 10 = x_{(5)}$！明明亲眼看到了 $10$ 这个样本点，估出来的区间上界却说最大只能到 $9.035$。为什么会闹出这种笑话？因为矩估计只盯着前两阶平均矩，彻底无视了分布函数在边界处的硬约束。要治好这个毛病，就得请出极大似然估计。

## 似然函数与极大似然估计（MLE）

先做一道课件里的直觉热身题：筐里有 $10$ 个球，已知只有两种可能的配置——甲方案是“$9$ 黑 $1$ 白”（摸出白球概率 $p = 0.1$），乙方案是“$1$ 黑 $9$ 白”（摸出白球概率 $p = 0.9$）。现在你闭眼伸手摸了 $1$ 个球，拿出来一看是**白球**。如果非要你在 $p=0.1$ 和 $p=0.9$ 里赌一个，你选谁？

任何人都会毫不犹豫选 $p = 0.9$。理由非常朴素：如果真值是 $p=0.1$，一次试验就撞上小概率事件太勉强；选 $p=0.9$ 能让**眼前已经发生的观测结果显得最顺理成章、出现概率最大**。这就是 Gauss 最早使用、Fisher 在 1922 年系统确立的**极大似然原理**。

### 概率函数与似然函数的视角翻转

设总体密度函数（或分布列）为 $p(x; \theta)$，$\theta \in \Theta$。当样本 $x_1, \dots, x_n$ 已经抽出来固定在纸面上时，把联合密度（或联合分布列）改看作未知参数 $\theta$ 的函数，记为**似然函数（Likelihood Function）**：

$$
L(\theta) = L(\theta; x_1, \dots, x_n) = \prod_{i=1}^n p(x_i; \theta)
$$

务必看清公式长相完全一样背后的**主宾互换**：

- **联合密度 $p(x_1, \dots, x_n; \theta)$**：$\theta$ 是固定常量，自变量是 $(x_1, \dots, x_n)$，它在整个样本空间上对 $x$ 积分（或求和）恒等于 $1$；
- **似然函数 $L(\theta)$**：观测数据 $(x_1, \dots, x_n)$ 已经锁死成已知常数，自变量是参数 $\theta \in \Theta$！注意 **$L(\theta)$ 绝不是参数 $\theta$ 的概率密度**，它在参数空间 $\Theta$ 上对 $\theta$ 积分完全不等于 $1$，仅仅用来横向对比不同候选参数 $\theta$ 解释当前这批数据的相对合理程度。

若统计量 $\hat{\theta} = \hat{\theta}(X_1, \dots, X_n) \in \Theta$ 满足

$$
L(\hat{\theta}) = \sup_{\theta \in \Theta} L(\theta)
$$

则称 $\hat{\theta}$ 为参数 $\theta$ 的**极大似然估计（MLE）**。

### 正则可微模型的四步求导法

当支撑集 ${x : p(x; \theta) > 0}$ 与参数 $\theta$ 无关，且 $L(\theta)$ 关于 $\theta$ 光滑可微时，由于 $\ln u$ 在 $(0, +\infty)$ 上严格单调递增，最大化 $L(\theta)$ 与最大化**对数似然函数** $\ell(\theta) = \ln L(\theta)$ 完全等价，而且取对数能把连乘积瞬间拆成连加和！考场标准四步法如下：

1. **写似然函数**：$L(\theta) = \prod_{i=1}^n p(x_i; \theta)$，注明 $\theta \in \Theta$；
2. **取自然对数**：$\ell(\theta) = \ln L(\theta) = \sum_{i=1}^n \ln p(x_i; \theta)$（不含 $\theta$ 的常数项在求导时直接归零，但写全更稳妥）；
3. **列对数似然方程（组）**：对每个未知参数分量求偏导令其为 $0$，即 $\dfrac{\partial \ell(\theta)}{\partial \theta_j} = 0$（$j=1, \dots, k$）；
4. **解驻点并核验极大值**：解出唯一驻点 $\hat{\theta}$，顺手看一眼二阶导 $\ell''(\hat{\theta}) < 0$（或检查边界极限 $L(\theta) \to 0$）确认它是全局最大值点。

我们一口气推通两个必背基准算例：

- **遗传学三分类多项模型（课件例 6.1.5）**：一次试验有三种结果，发生概率分别为 $p_1 = \theta^2,\; p_2 = 2\theta(1-\theta),\; p_3 = (1-\theta)^2$（$0 < \theta < 1$）。独立重复 $n$ 次，观测到三类频数分别为 $n_1, n_2, n_3$（$n_1+n_2+n_3=n$）。若用替换法，拿 $n_1/n$ 估 $\theta^2$ 会得出 $\sqrt{n_1/n}$，拿 $n_3/n$ 估 $(1-\theta)^2$ 又得出 $1 - \sqrt{n_3/n}$，彼此打架！改用极大似然法：

  $$
  L(\theta) = C \cdot (\theta^2)^{n_1} [2\theta(1-\theta)]^{n_2} [(1-\theta)^2]^{n_3} = C \cdot 2^{n_2} \theta^{2n_1 + n_2} (1 - \theta)^{2n_3 + n_2}
  $$

  取对数求导（与 $\theta$ 无关的组合常数直接消去）：

  $$
  \frac{\mathrm{d}\ln L(\theta)}{\mathrm{d}\theta} = \frac{2n_1 + n_2}{\theta} - \frac{2n_3 + n_2}{1 - \theta} = 0 \implies \hat{\theta}_{\text{MLE}} = \frac{2n_1 + n_2}{2(n_1 + n_2 + n_3)} = \frac{2n_1 + n_2}{2n}
  $$

  二阶导恒负，唯一驻点就是最大值点，而且三个频数的信息被天衣无缝地融进了一个式子里。
- **双参数正态总体 $N(\mu, \sigma^2)$**：把 $\mu$ 和 $v = \sigma^2$（**技巧：直接把方差 $v = \sigma^2$ 当作一个整体变量求偏导，比对 $\sigma$ 求导少写一半指数**！）看作两个独立自变量：

  $$
  \ell(\mu, \sigma^2) = -\frac{n}{2}\ln(2\pi) - \frac{n}{2}\ln(\sigma^2) - \frac{1}{2\sigma^2}\sum_{i=1}^n (x_i - \mu)^2
  $$

  分别对 $\mu$ 和 $\sigma^2$ 求偏导令为 $0$：

  $$
  \begin{cases}
  \dfrac{\partial \ell}{\partial \mu} = \dfrac{1}{\sigma^2}\sum_{i=1}^n (x_i - \mu) = 0 \\[8pt]
  \dfrac{\partial \ell}{\partial (\sigma^2)} = -\dfrac{n}{2\sigma^2} + \dfrac{1}{2(\sigma^2)^2}\sum_{i=1}^n (x_i - \mu)^2 = 0
  \end{cases}
  \implies
  \begin{cases}
  \hat{\mu}_{\text{MLE}} = \bar{X} \\[8pt]
  \hat{\sigma}^2_{\text{MLE}} = \dfrac{1}{n}\sum_{i=1}^n (X_i - \bar{X})^2 = S_n^2
  \end{cases}
  $$

  特别留意：**正态方差的 MLE 分母是 $n$（即有偏的 $S_n^2$），绝不是 $n-1$**！

## 支撑集含参的边界单调型 MLE（高频拉分点）

一遇到均匀分布或带位置阈值的指数分布，谁要是闭着眼睛取对数求导令导数为 $0$，当场就会算出 $-n/\theta = 0 \implies \theta = \infty$ 的荒唐结果！

为什么求导失灵了？因为未知参数嵌在了支撑集的不等式边界里，$L(\theta)$ 在边界处存在**跳跃间断**，极大值根本不在内部平坦驻点取到，而是在**定义域边界端点**一把卡死！处理这类题目的铁律只有一条：**必须把支撑集写成示性函数 $I(\{\cdot\})$ 乘进 $L(\theta)$，先收紧不等式定出 $\theta$ 的可行区间，再看 $L(\theta)$ 在可行区间上的单调性！**

### 典型母题 1：均匀分布族

1. **单参数 $U(0, \theta)$**：单点密度 $p(x_i; \theta) = \frac{1}{\theta} I(0 < x_i \le \theta)$。连乘后：

   $$
   L(\theta) = \theta^{-n} \prod_{i=1}^n I(0 < x_i \le \theta) = \theta^{-n} I(x_{(1)} > 0) \cdot I(\theta \ge x_{(n)})
   $$

   当 $\theta < x_{(n)}$ 时，$L(\theta) = 0$；要让 $L(\theta) > 0$，必须满足可行条件 $\theta \ge x_{(n)}$。而在 $[x_{(n)}, +\infty)$ 上，$\theta^{-n}$ 关于 $\theta$ **严格单调递减**！要想函数值最大，$\theta$ 必须取可行区间的**左端点**，故 $\hat{\theta}_{\text{MLE}} = X_{(n)}$。对比刚才矩估计越界的尴尬，$X_{(n)}$ 永远合法地包住所有样本点！
2. **双参数 $U(a, b)$**：$L(a, b) = (b - a)^{-n} I(a \le x_{(1)}) I(b \ge x_{(n)})$。要让 $(b-a)^{-n}$ 最大，等价于让区间跨度 $b - a$ 最小；受限于 $a \le x_{(1)}$ 且 $b \ge x_{(n)}$，把左端推到最右（$\hat{a} = X_{(1)}$）、右端压到最左（$\hat{b} = X_{(n)}$）时跨度最小，故 $(\hat{a}_{\text{MLE}}, \hat{b}_{\text{MLE}}) = (X_{(1)}, X_{(n)})$。
3. **比例边界耦合型 $U(\theta, 2\theta)$（$\theta > 0$）**：所有样本满足 $\theta \le x_i \le 2\theta$，等价于同时满足 $\theta \le x_{(1)}$ 且 $2\theta \ge x_{(n)}$，即 $\theta$ 被夹在闭区间 $\left[\dfrac{x_{(n)}}{2},\, x_{(1)}\right]$ 内！在该区间上 $L(\theta) = \theta^{-n}$ 依然严格单调递减，因此必须在**可行左端点**取最大：$\hat{\theta}_{\text{MLE}} = \dfrac{X_{(n)}}{2}$（切勿误取右端点 $X_{(1)}$！）。

### 典型母题 2：混合求导与边界单调——双参数位移指数分布

这是北航 2026 春期末重点复习指南点名要求的样板题：设总体密度为

$$
p(x; \theta, c) = \frac{1}{\theta} \exp\left\{ -\frac{x - c}{\theta} \right\} I(x \ge c), \qquad \theta > 0,\; c \in \mathbb{R}
$$

其中尺度参数 $\theta$ 和位置阈值 $c$ 均未知，求 $(\theta, c)$ 的矩估计与极大似然估计。

- **矩估计**：把 $X$ 看成 $c + Y$，其中 $Y \sim \mathrm{Exp}(1/\theta)$。平移不改变方差，只平移期望！故 $E(X) = c + \theta$，$\mathrm{Var}(X) = \mathrm{Var}(Y) = \theta^2$。令 $E(X) = \bar{X},\; \mathrm{Var}(X) = S_n^2$，立即解得：

  $$
  \hat{\theta}_{\text{矩}} = S_n = \sqrt{\frac{1}{n}\sum_{i=1}^n (X_i - \bar{X})^2}, \qquad \hat{c}_{\text{矩}} = \bar{X} - S_n
  $$

- **极大似然估计（分步剖面最大化）**：写出带示性函数的似然函数：

  $$
  L(\theta, c) = \theta^{-n} \exp\left\{ -\frac{1}{\theta}\sum_{i=1}^n (x_i - c) \right\} \prod_{i=1}^n I(x_i \ge c) = \theta^{-n} \exp\left\{ -\frac{\sum_{i=1}^n x_i - nc}{\theta} \right\} I(c \le x_{(1)})
  $$

  **第 1 步，固定任意 $\theta > 0$，先对边界参数 $c$ 最大化**：要使示性函数为 $1$，必须有 $c \le x_{(1)}$；而在 $(-\infty, x_{(1)}]$ 上，指数项 $\exp\left(\frac{nc}{\theta}\right)$ 关于 $c$ **严格单调递增**！无论 $\theta > 0$ 取何值，$L(\theta, c)$ 都在右边界 $c = x_{(1)}$ 处达到最大，因此 **$\hat{c}_{\text{MLE}} = X_{(1)}$**！

  **第 2 步，把 $c = \hat{c}_{\text{MLE}} = x_{(1)}$ 代回对数似然，再对光滑参数 $\theta$ 求导**：

  $$
  \ell(\theta, x_{(1)}) = -n\ln\theta - \frac{1}{\theta}\sum_{i=1}^n (x_i - x_{(1)})
  $$

  对 $\theta$ 求导令为 $0$：

  $$
  \frac{\mathrm{d}\ell}{\mathrm{d}\theta} = -\frac{n}{\theta} + \frac{\sum_{i=1}^n (x_i - x_{(1)})}{\theta^2} = 0 \implies \hat{\theta}_{\text{MLE}} = \frac{1}{n}\sum_{i=1}^n (X_i - X_{(1)}) = \bar{X} - X_{(1)}
  $$

一步单调卡边界，一步求导找驻点，逻辑链滴水不漏。

## 极大似然估计的函数不变性

MLE 还有一个让计算事半功倍的独门绝技——**不变性（Invariance Property）**：若 $\hat{\theta}$ 是 $\theta$ 的极大似然估计，则对任意函数 $\eta = g(\theta)$，其极大似然估计直接就是 **$\hat{\eta}_{\text{MLE}} = g(\hat{\theta})$**！（当 $g$ 是一一对应时由变量代换显然成立；即便 $g$ 不是单射，通过定义诱导似然函数 $\tilde{L}(\eta) = \sup_{\{\theta: g(\theta)=\eta\}} L(\theta)$ 同样严格成立。）

例如在 $N(\mu, \sigma^2)$ 下已知 $\hat{\mu}=\bar{X},\; \hat{\sigma}^2 = S_n^2$，考场上如果让你求：

- 标准差 $\sigma = \sqrt{\sigma^2}$ 的 MLE $\implies$ 直接写 $S_n$；
- 合格率 $P(X < 3) = \Phi\left(\dfrac{3 - \mu}{\sigma}\right)$ 的 MLE $\implies$ 直接写 $\Phi\left(\dfrac{3 - \bar{X}}{S_n}\right)$；
- 总体 $0.90$ 分位数 $x_{0.90} = \mu + u_{0.90}\sigma$ 的 MLE $\implies$ 直接写 $\bar{X} + u_{0.90} S_n$。

一句话：先求基础参数 $\theta$ 的 MLE，再直接套外壳函数 $g(\cdot)$，根本不用重新对 $\eta$ 求导！

**思考与小练 1（离散参数空间的比值法 MLE：捉放鱼模型，源自北航第 2 周作业）**：为估计鱼塘里总共有多少条鱼 $N$（未知正整数），先打捞一网共 $n$ 条鱼涂上红漆放回；充分游匀后第二天再打捞一网共 $m$ 条鱼，发现其中有 $k$ 条带红漆（$k \ge 1$）。试分别用替换原理和极大似然法估计鱼塘总鱼数 $N$。（提示：$N$ 只取正整数，不能求导，比较相邻整点似然比 $\dfrac{L(N)}{L(N-1)} \ge 1$！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：替换原理直接令样本带漆比例 $k/m$ 等于总体带漆比例 $n/N$；极大似然法则写出第二次捕捞的超几何分布概率 $L(N)$，通过相邻整点作商判断 $L(N)$ 先增后减的转折点。

**完整解答**：

**方法一（替换原理 / 频率法）**：鱼塘总鱼数为 $N$，红漆鱼共 $n$ 条，总体中红漆鱼占比为 $n/N$；第二网捞出 $m$ 条含 $k$ 条红漆鱼，样本比例为 $k/m$。令 $\dfrac{n}{N} = \dfrac{k}{m}$，得 $\hat{N} = \dfrac{mn}{k}$。

**方法二（离散极大似然法）**：给定总鱼数 $N$（可行域需满足红漆鱼够抽 $n \ge k$ 且无漆鱼够抽 $N - n \ge m - k$，即 $N \ge n + m - k$），第二次抽中 $k$ 条红漆鱼服从超几何分布，似然函数为：

$$
L(N) = \frac{\binom{n}{k} \binom{N - n}{m - k}}{\binom{N}{m}}
$$

考察相邻整数的似然比（对 $N \ge n + m - k + 1$）：

$$
\frac{L(N)}{L(N - 1)} = \frac{\binom{N - n}{m - k}}{\binom{N - 1 - n}{m - k}} \cdot \frac{\binom{N - 1}{m}}{\binom{N}{m}} = \frac{N - n}{N - n - m + k} \cdot \frac{N - m}{N}
$$

令该比值大于等于 $1$，由于分母均为正，等价于分子大于等于分母：

$$
(N - n)(N - m) \ge N(N - n - m + k) \iff N^2 - (n+m)N + mn \ge N^2 - (n+m-k)N \iff kN \le mn \iff N \le \frac{mn}{k}
$$

结论一清二楚：当 $N < mn/k$ 时 $L(N) > L(N-1)$ 单调递增；当 $N > mn/k$ 时 $L(N) < L(N-1)$ 单调递减！因此极大似然估计为向下取整 $\hat{N}_{\text{MLE}} = \left[\dfrac{mn}{k}\right]$（若 $mn/k$ 恰为整数，则 $\dfrac{mn}{k} - 1$ 与 $\dfrac{mn}{k}$ 同时达到最大似然值）。

**易错提醒**：凡遇参数只取离散整数（如超几何分布的 $N$、二项分布已知 $p$ 估试验总次数 $n$），严禁对阶乘求导，**相邻比值法 $L(N)/L(N-1) \ge 1$** 是通杀武器。

</details>

**思考与小练 2（截断 / 帕累托型边界 MLE）**：设总体 $X$ 服从帕累托（Pareto）分布，其概率密度函数为

$$
p(x; \alpha, x_0) = \frac{\alpha x_0^\alpha}{x^{\alpha + 1}} I(x \ge x_0)
$$

其中形状参数 $\alpha > 1$ 和下界阈值 $x_0 > 0$ 均为未知参数。设 $X_1, \dots, X_n$ 为简单随机样本，求 $(\alpha, x_0)$ 的矩估计与极大似然估计。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：求矩估计时注意当 $\alpha > 2$ 二阶矩才存在，如果只要求 $\alpha > 1$，总体一阶矩存在但方差可能无穷大？如果只存在一阶矩够解两个参数吗？我们可以看当 $\alpha > 2$ 时的一二阶矩，而极大似然估计完全不需要 $\alpha > 2$，对一切 $\alpha > 0$ 都能分步锁定 $x_0$ 和 $\alpha$！

**完整解答**：

**极大似然估计**（对一切 $\alpha > 0, x_0 > 0$ 成立）：写出带示性函数的似然函数：

$$
L(\alpha, x_0) = \alpha^n x_0^{n\alpha} \left(\prod_{i=1}^n x_i\right)^{-(\alpha + 1)} \prod_{i=1}^n I(x_i \ge x_0) = \alpha^n x_0^{n\alpha} \left(\prod_{i=1}^n x_i\right)^{-(\alpha + 1)} I(x_0 \le x_{(1)})
$$

第 1 步：对任意固定的 $\alpha > 0$，幂函数 $x_0^{n\alpha}$ 在可行域 $0 < x_0 \le x_{(1)}$ 上严格单调递增，故必在右端点取最大值，即 **$\hat{x}_{0, \text{MLE}} = X_{(1)}$**。

第 2 步：将 $x_0 = X_{(1)}$ 代入对数似然函数：

$$
\ell(\alpha, X_{(1)}) = n\ln\alpha + n\alpha \ln X_{(1)} - (\alpha + 1)\sum_{i=1}^n \ln X_i
$$

对 $\alpha$ 求偏导并令其为 $0$：

$$
\frac{\partial \ell}{\partial \alpha} = \frac{n}{\alpha} + n\ln X_{(1)} - \sum_{i=1}^n \ln X_i = 0 \implies \hat{\alpha}_{\text{MLE}} = \frac{n}{\sum_{i=1}^n \ln(X_i / X_{(1)})}
$$

且 $\dfrac{\partial^2 \ell}{\partial \alpha^2} = -\dfrac{n}{\alpha^2} < 0$，确为唯一极大值点。

**矩估计**（需补充假定 $\alpha > 2$ 使二阶矩存在）：计算一阶与二阶原点矩：

$$
E(X) = \int_{x_0}^{+\infty} x \cdot \frac{\alpha x_0^\alpha}{x^{\alpha+1}}\,\mathrm{d}x = \frac{\alpha x_0}{\alpha - 1}, \qquad E(X^2) = \int_{x_0}^{+\infty} x^2 \cdot \frac{\alpha x_0^\alpha}{x^{\alpha+1}}\,\mathrm{d}x = \frac{\alpha x_0^2}{\alpha - 2}
$$

故 $\mathrm{Var}(X) = \dfrac{\alpha x_0^2}{(\alpha - 1)^2(\alpha - 2)} = \dfrac{[E(X)]^2}{\alpha(\alpha - 2)}$。令 $E(X) = \bar{X},\; \mathrm{Var}(X) = S_n^2$，消去 $x_0$ 得 $\alpha(\alpha - 2) = \bar{X}^2 / S_n^2$，即 $(\alpha - 1)^2 = 1 + \bar{X}^2 / S_n^2$。因 $\alpha > 2$，取正根得：

$$
\hat{\alpha}_{\text{矩}} = 1 + \sqrt{1 + \frac{\bar{X}^2}{S_n^2}}, \qquad \hat{x}_{0, \text{矩}} = \frac{\hat{\alpha}_{\text{矩}} - 1}{\hat{\alpha}_{\text{矩}}}\,\bar{X}
$$

**易错提醒**：看清重尾分布下矩估计与 MLE 的高下立判——当 $1 < \alpha \le 2$ 时总体方差无穷大，传统二阶矩估计直接瘫痪，而 MLE 作了对数尺度压缩 $\ln(X_i / X_{(1)})$，本质上把帕累托分布转换成了指数分布，依然稳健有效！

</details>

**思考与小练 3（绝对值不可导点的中位数 MLE）**：设 $X_1, \dots, X_n$ 来自双参数拉普拉斯分布 $p(x; \mu, \theta) = \dfrac{1}{2\theta}\exp\left(-\dfrac{\lvert x - \mu \rvert}{\theta}\right)$（$\mu \in \mathbb{R},\; \theta > 0$ 均未知），求 $(\mu, \theta)$ 的极大似然估计。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：固定 $\theta > 0$ 最大化对数似然，等价于最小化绝对偏差之和 $h(\mu) = \sum_{i=1}^n \lvert x_i - \mu \rvert$！回想数轴上找一点到 $n$ 个定点距离之和最小，答案是什么？

**完整解答**：

写出对数似然函数：

$$
\ell(\mu, \theta) = -n\ln(2\theta) - \frac{1}{\theta}\sum_{i=1}^n \lvert x_i - \mu \rvert
$$

第 1 步，对任意固定的 $\theta > 0$，要使 $\ell(\mu, \theta)$ 最大，只需使 $h(\mu) = \sum_{i=1}^n \lvert x_i - \mu \rvert = \sum_{i=1}^n \lvert x_{(i)} - \mu \rvert$ 最小。将首尾对称配对：$\lvert x_{(1)} - \mu \rvert + \lvert x_{(n)} - \mu \rvert \ge x_{(n)} - x_{(1)}$，当且仅当 $\mu \in [x_{(1)}, x_{(n)}]$ 时取等号；由外向内逐层配对可知：

- 若 $n = 2m+1$ 为奇数，当且仅当 $\mu = x_{(m+1)} = m_{0.5}$ 时 $h(\mu)$ 达到唯一最小值；
- 若 $n = 2m$ 为偶数，对任意 $\mu \in [x_{(m)}, x_{(m+1)}]$ 均达到同一最小值，惯例取中点 $m_{0.5} = \frac{1}{2}(x_{(m)} + x_{(m+1)})$。

因此位置参数的极大似然估计是**样本中位数** $\hat{\mu}_{\text{MLE}} = m_{0.5}$！

第 2 步，将 $\mu = m_{0.5}$ 代入 $\ell(m_{0.5}, \theta)$ 对 $\theta$ 求导：

$$
\frac{\partial \ell}{\partial \theta} = -\frac{n}{\theta} + \frac{1}{\theta^2}\sum_{i=1}^n \lvert x_i - m_{0.5} \rvert = 0 \implies \hat{\theta}_{\text{MLE}} = \frac{1}{n}\sum_{i=1}^n \lvert X_i - m_{0.5} \rvert
$$

**易错提醒**：正态分布指数上是平方 $(x_i - \mu)^2$，导出样本均值与样本方差；拉普拉斯分布指数上是绝对值 $\lvert x_i - \mu \rvert$，导出样本中位数与平均绝对偏差（这正是机器学习中 $L_2$ 损失与 $L_1$ 损失的概率源头）。

</details>
