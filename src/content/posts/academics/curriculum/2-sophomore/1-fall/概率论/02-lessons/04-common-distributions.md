---
title: "第 5 讲 · 十大常用离散与连续分布全景"
description: "以伯努利试验链与泊松事件流串起二项、泊松、超几何、几何、帕斯卡与均匀、指数、伽马、正态、贝塔十大分布，严格对齐茆诗松率参数记号"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

很多初学者学这一讲时像背电话号码簿一样硬背十行孤立的概率公式，一上考场不是把负二项的组合数写错，就是把伽马分布的期望 $\alpha/\lambda$ 记反成 $\alpha\lambda$。其实这十个分布根本不是散沙，它们全部生长在同一根物理藤蔓上：**重复独立开关产生二项、几何与帕斯卡分布；把时间切碎看稀有脉冲极限得到泊松分布；丈量脉冲之间的等待时间长出指数与伽马分布；大量独立微小扰动叠加汇聚成正态分布。**

**全课记号郑重约定（严格对齐茆诗松教材与北航试卷）**：指数分布 $\operatorname{Exp}(\lambda)$ 与伽马分布 $Ga(\alpha, \lambda)$ 中的参数 $\lambda > 0$ 一律代表**率参数（Rate，单位时间平均发生率）**，密度指数项为 $e^{-\lambda x}$，期望分别是 $\frac{1}{\lambda}$ 与 $\frac{\alpha}{\lambda}$（切勿与部分英文软件使用的尺度参数 $\theta = 1/\lambda$ 混淆）。

## 1. 五大常用离散分布

### 1.1 退化分布、两点（0-1）分布与二项分布 $b(n, p)$

最简单的离散变量是**退化（单点）分布** $P(X = c) = 1$（期望 $c$，方差 $0$）。往前迈半步，只做一次只有“成功（记为 $1$，概率 $p$）”和“失败（记为 $0$，概率 $q = 1 - p$）”的伯努利试验，就是**两点分布（0-1 分布）**，记作 $X \sim b(1, p)$：

$$
P(X = k) = p^k (1 - p)^{1 - k}, \quad k = 0, 1; \qquad E(X) = p, \quad \operatorname{Var}(X) = p(1 - p).
$$

把同一个伯努利开关**独立重复按 $n$ 次**，记录成功的总次数 $X = X_1 + X_2 + \cdots + X_n$，就得到**二项分布**，记作 $X \sim b(n, p)$（或 $B(n, p)$）：

$$
P(X = k) = \binom{n}{k} p^k (1 - p)^{n - k}, \qquad k = 0, 1, \dots, n.
$$

- **数字特征**：不用硬拆级数，直接由 $X = \sum_{i=1}^n X_i$（各 $X_i \sim b(1,p)$ 独立）立刻写出

  $$
  E(X) = n p, \qquad \operatorname{Var}(X) = n p (1 - p).
  $$

  若真题考二阶**阶乘矩**（如 2025 秋期末简答第 3 题），学会“吸收下标降阶法”：$k \binom{n}{k} = n \binom{n-1}{k-1}$，$k(k-1)\binom{n}{k} = n(n-1)\binom{n-2}{k-2}$，提出 $n(n-1)p^2$ 后剩余项正好是 $b(n-2, p)$ 的全概率和 $1$，一行算出 **$E[X(X - 1)] = n(n - 1)p^2$**！
- **众数（最大概率点）**：考察相邻两项比值 $\frac{P(X = k)}{P(X = k - 1)} = \frac{(n - k + 1)p}{k(1 - p)}$。当 $k < (n + 1)p$ 时概率单调递增，当 $k > (n + 1)p$ 时单调递减；故若 $(n + 1)p$ 不是整数，唯一最可能出现的值是 $\lfloor (n + 1)p \rfloor$；若 $(n + 1)p = m$ 恰为整数，则在 $m - 1$ 和 $m$ 两点并列达到最大。

### 1.2 泊松分布 $P(\lambda)$ 与稀有事件极限

假设你要统计某路口一小时内发生的擦碰事故数，或者一页书上的印刷错字数。这类计数没有明显固定的试验总次数 $n$ 上限，但我们可以把 1 小时均匀切成 $n$ 个极短的小时间片（比如 $n = 3600$ 秒甚至百万微秒）：在每个极小时间片里，几乎不可能同时撞两次车，发生 1 次事故的概率 $p_n$ 极小，而全天平均总次数 $n p_n \approx \lambda$ 保持稳定。让切片无限加细（$n \to \infty,\ p_n \to 0,\ n p_n \to \lambda > 0$），二项分布会变成什么？

这就是**泊松（Poisson）定理**。不妨令 $n p_n = \lambda$（一般极限同理），固定任意非负整数 $k$，把二项概率拆开求极限：

$$
\begin{aligned}
\lim_{n \to \infty} \binom{n}{k} p_n^k (1 - p_n)^{n - k}
&= \lim_{n \to \infty} \frac{n(n - 1)\cdots(n - k + 1)}{k!} \left(\frac{\lambda}{n}\right)^k \left(1 - \frac{\lambda}{n}\right)^{n - k} \\
&= \frac{\lambda^k}{k!} \lim_{n \to \infty} \underbrace{1 \cdot \left(1 - \frac{1}{n}\right) \cdots \left(1 - \frac{k - 1}{n}\right)}_{\to 1} \cdot \underbrace{\left(1 - \frac{\lambda}{n}\right)^n}_{\to e^{-\lambda}} \cdot \underbrace{\left(1 - \frac{\lambda}{n}\right)^{-k}}_{\to 1} \\
&= \frac{\lambda^k}{k!} e^{-\lambda}.
\end{aligned}
$$

我们由此定义参数为 $\lambda > 0$ 的**泊松分布** $X \sim P(\lambda)$：

$$
P(X = k) = \frac{\lambda^k}{k!} e^{-\lambda}, \qquad k = 0, 1, 2, \dots
$$

- **归一性校验**：由指数函数麦克劳林展开 $\sum_{k=0}^{\infty} \frac{\lambda^k}{k!} = e^{\lambda}$，乘上 $e^{-\lambda}$ 恰好为 $1$。
- **均值与方差同为 $\lambda$（泊松分布的专属指纹！）**：用同样的阶乘矩消去分母阶乘：

  $$
  E(X) = \sum_{k=1}^{\infty} k \frac{\lambda^k}{k!} e^{-\lambda} = \lambda e^{-\lambda} \sum_{k=1}^{\infty} \frac{\lambda^{k-1}}{(k-1)!} = \lambda,
  $$

  $$
  E[X(X - 1)] = \sum_{k=2}^{\infty} k(k - 1) \frac{\lambda^k}{k!} e^{-\lambda} = \lambda^2 e^{-\lambda} \sum_{k=2}^{\infty} \frac{\lambda^{k-2}}{(k-2)!} = \lambda^2.
  $$

  于是 $E(X^2) = E[X(X - 1)] + E(X) = \lambda^2 + \lambda$，从而 $\operatorname{Var}(X) = (\lambda^2 + \lambda) - \lambda^2 = \lambda$！工程上当 $n \ge 20,\ p \le 0.05$ 时，直接用 $P(np)$ 近似 $b(n, p)$ 误差极小。

### 1.3 超几何分布 $H(n, M, N)$：有限总体无放回修正

从含 $M$ 件次品、$N - M$ 件正品（共 $N$ 件）的货箱里**不放回**抽取 $n$ 件，其中次品件数 $X$ 服从**超几何分布** $H(n, M, N)$：

$$
P(X = k) = \frac{\binom{M}{k}\binom{N - M}{n - k}}{\binom{N}{n}}, \qquad \max(0,\ n - N + M) \le k \le \min(n, M).
$$

用第 4 讲的指示器法（令 $I_i$ 表示第 $i$ 次抽到次品，由抽签公平性 $E(I_i) = \frac{M}{N}$，$E(I_i I_j) = \frac{M(M-1)}{N(N-1)}$），立刻算出记作 $p = \frac{M}{N}$ 时的期望与方差：

$$
E(X) = n \frac{M}{N} = np, \qquad \operatorname{Var}(X) = n \frac{M}{N}\left(1 - \frac{M}{N}\right)\frac{N - n}{N - 1} = np(1 - p)\frac{N - n}{N - 1}.
$$

对比二项分布的方差 $np(1 - p)$，不放回抽样仅仅多乘了一个**有限总体修正系数 $\frac{N - n}{N - 1} \le 1$**：当 $n = 1$ 时抽一件放不放回没区别，系数为 $1$；当 $n = N$ 把整箱货全搬空时，次品数铁定是 $M$ 毫无悬念，系数 $\frac{N - N}{N - 1} = 0$，方差精准归零；当货箱总量 $N \to \infty$ 时，$\frac{N - n}{N - 1} \to 1$，超几何分布退化为二项分布。

### 1.4 几何分布 $Ge(p)$ 与帕斯卡（负二项）分布 $Nb(r, p)$

二项分布是“固定按 $n$ 次开关，数响了几声”；反过来，“死磕到底，**直到听见第 $1$ 声（或第 $r$ 声）响才停手**，数总共按了几次开关”，就引出几何与帕斯卡分布：

1. **几何分布 $Ge(p)$**：独立重复伯努利试验中，**首次成功发生时的总试验次数** $X$（取值从 $1$ 起步！）：

   $$
   P(X = k) = (1 - p)^{k - 1} p = q^{k - 1} p, \qquad k = 1, 2, 3, \dots
   $$

   它的尾概率极其干净：“首次成功晚于第 $m$ 次”等价于“前 $m$ 次全军覆没”，即 **$P(X > m) = q^m$**！由此一招鲜证明**离散无记忆性**：对任意正整数 $m, n$，

   $$
   P(X > m + n \mid X > m) = \frac{P(X > m + n,\ X > m)}{P(X > m)} = \frac{P(X > m + n)}{P(X > m)} = \frac{q^{m + n}}{q^m} = q^n = P(X > n).
   $$

   意思是：哪怕你前面已经连败了 $100$ 次（$X > 100$），从第 $101$ 次开始还要再等超过 $n$ 次的概率，和刚进赌场第 $1$ 次投币一模一样——“久赌必赢”纯属赌徒错觉。利用尾概率求和公式 $E(X) = \sum_{m=0}^{\infty} P(X > m) = \sum_{m=0}^{\infty} q^m = \frac{1}{1 - q} = \frac{1}{p}$，配合幂级数逐项求导可得

   $$
   E(X) = \frac{1}{p}, \qquad \operatorname{Var}(X) = \frac{1 - p}{p^2}.
   $$

2. **帕斯卡分布（负二项分布）$Nb(r, p)$**：直到**第 $r$ 次成功**出现为止所需的总试验次数 $X$（取值 $k = r, r + 1, \dots$）。注意最后第 $k$ 次试验**必须是第 $r$ 次成功**（否则早就提前停手了！），而前 $k - 1$ 次试验里恰好任意穿插了 $r - 1$ 次成功与 $k - r$ 次失败，故分布列为

   $$
   P(X = k) = \binom{k - 1}{r - 1} p^r (1 - p)^{k - r}, \qquad k = r, r + 1, \dots
   $$

   怎么记它的期望和方差最省力？把总等待拆成 $r$ 段接力：$Y_1$ 是等到第 1 次成功的次数，$Y_2$ 是第 1 次成功后等到第 2 次成功的追加次数……由无记忆性，$Y_1, Y_2, \dots, Y_r$ **相互独立且同服从 $Ge(p)$**！因为 $X = Y_1 + \cdots + Y_r$，直接乘 $r$ 倍即得：

   $$
   E(X) = \frac{r}{p}, \qquad \operatorname{Var}(X) = \frac{r(1 - p)}{p^2}.
   $$

---

## 2. 五大常用连续分布

### 2.1 均匀分布 $U(a, b)$

随机点在有限区间 $(a, b)$ 上等密度落下，密度在区间内恒为高度 $\frac{1}{b - a}$（矩形面积 $\frac{1}{b - a} \times (b - a) = 1$）：

$$
f(x) = \begin{cases} \dfrac{1}{b - a}, & a < x < b, \\[6pt] 0, & \text{其他}; \end{cases} \qquad F(x) = \begin{cases} 0, & x < a, \\[4pt] \dfrac{x - a}{b - a}, & a \le x < b, \\[6pt] 1, & x \ge b. \end{cases}
$$

期望显然在区间中点 $E(X) = \frac{a + b}{2}$；算方差可先看标准均匀 $U \sim U(0, 1)$：$E(U) = \frac{1}{2}$，$E(U^2) = \int_0^1 u^2\,\mathrm{d}u = \frac{1}{3}$，故 $\operatorname{Var}(U) = \frac{1}{3} - \frac{1}{4} = \frac{1}{12}$；再做线性拉伸 $X = a + (b - a)U$，立得

$$
\operatorname{Var}(X) = \frac{(b - a)^2}{12}.
$$

### 2.2 指数分布 $\operatorname{Exp}(\lambda)$：连续无记忆性与串联短板定律

在单位时间平均到达率为 $\lambda > 0$ 的泊松流中，设 $(0, t]$ 时间内到达的事件数 $N(t) \sim P(\lambda t)$。考察等待**第 1 个事件到来所需的时间** $T_1$：“等待时间超过 $t$（$T_1 > t$）”与“前 $t$ 时间内一个事件都没来（$N(t) = 0$）”是**同一个随机事件**！因此：

$$
P(T_1 > t) = P\bigl(N(t) = 0\bigr) = \frac{(\lambda t)^0}{0!} e^{-\lambda t} = e^{-\lambda t}, \qquad t > 0.
$$

用 $1$ 减去它得到分布函数 $F(t) = 1 - e^{-\lambda t}\ (t \ge 0)$，求导便是率参数为 $\lambda$ 的**指数分布** $\operatorname{Exp}(\lambda)$：

$$
f(x) = \begin{cases} \lambda e^{-\lambda x}, & x > 0, \\ 0, & x \le 0; \end{cases} \qquad E(X) = \frac{1}{\lambda}, \quad \operatorname{Var}(X) = \frac{1}{\lambda^2}.
$$

（分部积分递推可得全部原点矩 $E(X^n) = \frac{n!}{\lambda^n}$，故 $EX = \frac{1}{\lambda}$，$EX^2 = \frac{2}{\lambda^2}$，方差 $\frac{2}{\lambda^2} - \frac{1}{\lambda^2} = \frac{1}{\lambda^2}$；注意单位时间平均来 $\lambda = 5$ 辆车，相邻两辆车的平均等待间隔自然是 $\frac{1}{5} = 0.2$ 小时，物理量纲一眼就能防止把均值记反成 $\lambda$！）

指数分布有两个在真题里年年现身的王牌性质：

1. **连续无记忆性（且是唯一具有无记忆性的连续分布）**：对任意 $s, t > 0$，

   $$
   P(X > s + t \mid X > s) = \frac{P(X > s + t)}{P(X > s)} = \frac{e^{-\lambda(s + t)}}{e^{-\lambda s}} = e^{-\lambda t} = P(X > t).
   $$

   例如甲、乙到车站时间独立同服从 $\operatorname{Exp}(\lambda)$，问两人到达时间差 $Z = \lvert X - Y \rvert$ 服从什么分布？（2023 春补考 16 分大题！）别人画图分两块重积分算半天，懂无记忆性的同学一秒看穿：先到的那个人踩表清零，后到的那个人还要再等多久，条件分布原封不动仍是 $\operatorname{Exp}(\lambda)$，所以 $\lvert X - Y \rvert \sim \operatorname{Exp}(\lambda)$！
2. **独立指数变量的最小次序统计量（串联系统寿命）**：若 $X_1, \dots, X_n$ 相互独立且 $X_i \sim \operatorname{Exp}(\lambda_i)$，令最短寿命 $Z = \min(X_1, \dots, X_n)$。对任意 $z > 0$：

   $$
   P(Z > z) = P(X_1 > z, \dots, X_n > z) = \prod_{i=1}^{n} e^{-\lambda_i z} = e^{-(\lambda_1 + \cdots + \lambda_n)z},
   $$

   即 **$\min(X_1, \dots, X_n) \sim \operatorname{Exp}(\lambda_1 + \cdots + \lambda_n)$**！元件串联，总失效率等于各元件失效率直接相加。

### 2.3 伽马分布 $Ga(\alpha, \lambda)$：泊松总等待时间与凑核积分术

先备好微积分里的**伽马函数**工具箱：对 $\alpha > 0$，定义 $\Gamma(\alpha) = \int_{0}^{+\infty} t^{\alpha - 1} e^{-t}\,\mathrm{d}t$。分部积分一次立刻得到递推公式 **$\Gamma(\alpha + 1) = \alpha \Gamma(\alpha)$**；结合 $\Gamma(1) = \int_0^{+\infty} e^{-t}\,\mathrm{d}t = 1$ 与高斯积分换元算出的 **$\Gamma\left(\frac{1}{2}\right) = \sqrt{\pi}$**，对正整数有 $\Gamma(n + 1) = n!$。

在 $\Gamma(\alpha)$ 积分里作线性换元 $t = \lambda x$（$\lambda > 0,\ \mathrm{d}t = \lambda\,\mathrm{d}x$），就有 $1 = \int_0^{+\infty} \frac{\lambda^\alpha}{\Gamma(\alpha)} x^{\alpha - 1} e^{-\lambda x}\,\mathrm{d}x$。这个天然归一的被积函数，就定义了形状参数为 $\alpha > 0$、**率参数为 $\lambda > 0$** 的**伽马（Gamma）分布** $X \sim Ga(\alpha, \lambda)$：

$$
f(x) = \begin{cases} \dfrac{\lambda^\alpha}{\Gamma(\alpha)} x^{\alpha - 1} e^{-\lambda x}, & x > 0, \\[8pt] 0, & x \le 0. \end{cases}
$$

- **物理机制（韦卫课件例 2.5.6）**：在率参数为 $\lambda$ 的泊松流中，等到**第 $n$ 次冲击到来所需的总时间** $S_n = T_1 + T_2 + \cdots + T_n$（$n$ 个独立 $\operatorname{Exp}(\lambda)$ 等待间隔之和），其分布函数利用事件等价 $\{S_n \le t\} = \{N(t) \ge n\}$ 求导后恰好化简为 $\frac{\lambda^n}{(n-1)!} t^{n-1} e^{-\lambda t}$，即 **$S_n \sim Ga(n, \lambda)$**！
- **“凑伽马核”三秒算任意阶矩**：千万不要对伽马密度硬做分部积分！对任意 $k > 0$，把 $x^k$ 吸收进 $x^{\alpha - 1}$ 变成新形状参数 $\alpha + k$：

  $$
  E(X^k) = \int_{0}^{+\infty} \frac{\lambda^\alpha}{\Gamma(\alpha)} x^{(\alpha + k) - 1} e^{-\lambda x}\,\mathrm{d}x = \frac{\lambda^\alpha}{\Gamma(\alpha)} \cdot \frac{\Gamma(\alpha + k)}{\lambda^{\alpha + k}} \underbrace{\int_{0}^{+\infty} \frac{\lambda^{\alpha+k}}{\Gamma(\alpha+k)} x^{(\alpha+k)-1} e^{-\lambda x}\,\mathrm{d}x}_{= 1} = \frac{\Gamma(\alpha + k)}{\Gamma(\alpha)\,\lambda^k}.
  $$

  分别取 $k = 1$ 和 $k = 2$，利用 $\Gamma(\alpha+1)=\alpha\Gamma(\alpha)$ 与 $\Gamma(\alpha+2)=(\alpha+1)\alpha\Gamma(\alpha)$，立即得到

  $$
  E(X) = \frac{\alpha}{\lambda}, \qquad E(X^2) = \frac{\alpha(\alpha + 1)}{\lambda^2}, \qquad \operatorname{Var}(X) = \frac{\alpha}{\lambda^2}.
  $$

- **两大黄金特例（防记混锚点）**：
  1. 当 $\alpha = 1$ 时，$Ga(1, \lambda) = \operatorname{Exp}(\lambda)$（均值 $1/\lambda$，方差 $1/\lambda^2$）；
  2. 当 $\alpha = \frac{n}{2},\ \lambda = \frac{1}{2}$ 时，$Ga\left(\frac{n}{2}, \frac{1}{2}\right) = \chi^2(n)$，即数理统计中大名鼎鼎的自由度为 $n$ 的**卡方分布**（均值 $\frac{n/2}{1/2} = n$，方差 $\frac{n/2}{(1/2)^2} = 2n$）！

### 2.4 正态分布 $N(\mu, \sigma^2)$：标准化查表与 $3\sigma$ 原则

密度函数呈对称钟形的**正态（高斯）分布** $X \sim N(\mu, \sigma^2)\ (-\infty < \mu < +\infty,\ \sigma > 0)$ 定义为

$$
f(x) = \frac{1}{\sqrt{2\pi}\,\sigma} \exp\left[-\frac{(x - \mu)^2}{2\sigma^2}\right], \qquad -\infty < x < +\infty.
$$

- **位置参数 $\mu$ 与尺度参数 $\sigma$ 的几何分工**：曲线关于直线 $x = \mu$ 严格轴对称，在 $x = \mu$ 处取得唯一峰值 $\frac{1}{\sqrt{2\pi}\sigma}$，在 $x = \mu \pm \sigma$ 两处出现凹凸拐点。固定 $\sigma$ 改变 $\mu$，整条钟形曲线只做左右刚体平移；固定 $\mu$ 增大 $\sigma$，峰值降低、两侧摊平变宽（因为总面积锁死为 $1$，中间矮下去，概率就向两侧铺开）。直接计算知 $E(X) = \mu$，$\operatorname{Var}(X) = \sigma^2$。

![正态分布中均值改变峰的位置、标准差改变曲线宽窄](/images/academics/probability/lessons/normal-location-scale.webp)

- **标准正态 $N(0, 1)$ 与一般正态标准化**：当 $\mu = 0,\ \sigma = 1$ 时称为**标准正态分布**，其密度专记为 $\varphi(z) = \frac{1}{\sqrt{2\pi}} e^{-z^2/2}$，分布函数专记为 $\Phi(z) = \int_{-\infty}^{z} \varphi(t)\,\mathrm{d}t$。由于 $\Phi(z)$ 无初等原函数，查表全靠三条铁律：
  1. **中点与负值翻正**：$\Phi(0) = 0.5$，且对一切实数 $z$ 有 **$\Phi(-z) = 1 - \Phi(z)$**；
  2. **对称区间双尾并单尾**：对 $a > 0$，$P(\lvert Z \rvert \le a) = \Phi(a) - \Phi(-a) = 2\Phi(a) - 1$；
  3. **任意正态化归标准正态**：若 $X \sim N(\mu, \sigma^2)$，则 **$Z = \frac{X - \mu}{\sigma} \sim N(0, 1)$**，任意区间概率一律写成

     $$
     P(a < X \le b) = P\left(\frac{a - \mu}{\sigma} < Z \le \frac{b - \mu}{\sigma}\right) = \Phi\left(\frac{b - \mu}{\sigma}\right) - \Phi\left(\frac{a - \mu}{\sigma}\right).
     $$

  由此算出的工业质检 **$3\sigma$ 原则**：$P(\lvert X - \mu \rvert < \sigma) = 2\Phi(1) - 1 \approx 0.6827$，$P(\lvert X - \mu \rvert < 2\sigma) \approx 0.9545$，$P(\lvert X - \mu \rvert < 3\sigma) \approx 0.9973$（落在 $\mu \pm 3\sigma$ 之外的概率不到千分之三）。另外记住常用的正态中心矩结论：奇数阶中心矩全为 $0$，偶数阶 $E[(X - \mu)^{2m}] = (2m - 1)!! \sigma^{2m}$（故 $E(Z^2) = 1,\ E(Z^4) = 3,\ \operatorname{Var}(Z^2) = 3 - 1^2 = 2$）。

### 2.5 贝塔分布 $Be(a, b)$：有界区间 $(0, 1)$ 上的比例模型

当随机变量天然代表“合格率、市场份额、未知概率 $p$ 的先验分布”等被锁死在 $(0, 1)$ 之间的比例时，最灵活的分布族是参数为 $a > 0,\ b > 0$ 的**贝塔（Beta）分布** $X \sim Be(a, b)$：

$$
f(x) = \begin{cases} \dfrac{1}{B(a, b)} x^{a - 1}(1 - x)^{b - 1}, & 0 < x < 1, \\[8pt] 0, & \text{其他}, \end{cases}
$$

其中归一化常数**贝塔函数**满足核心桥梁恒等式（第 8 讲将用伽马变量变换直接证出）：

$$
B(a, b) = \int_{0}^{1} x^{a - 1}(1 - x)^{b - 1}\,\mathrm{d}x = \frac{\Gamma(a)\Gamma(b)}{\Gamma(a + b)} = B(b, a).
$$

特别当 $a = b = 1$ 时，$B(1, 1) = 1$，$Be(1, 1)$ 就是标准均匀分布 $U(0, 1)$！用同样的“凑贝塔核”手法秒算期望与方差：

$$
E(X) = \frac{B(a + 1, b)}{B(a, b)} = \frac{\Gamma(a+1)\Gamma(b)}{\Gamma(a+b+1)} \cdot \frac{\Gamma(a+b)}{\Gamma(a)\Gamma(b)} = \frac{a}{a + b},
$$

$$
E(X^2) = \frac{B(a + 2, b)}{B(a, b)} = \frac{a(a + 1)}{(a + b)(a + b + 1)}, \qquad \operatorname{Var}(X) = \frac{ab}{(a + b)^2(a + b + 1)}.
$$

**思考与小练**：（2024 秋第 3 次作业压轴题）设随机变量 $X$ 服从参数为 $p\ (0 < p < 1)$ 的几何分布 $Ge(p)$，试利用幂级数逐项积分法证明：

$$
E\left(\frac{1}{X}\right) = \frac{-p \ln p}{1 - p}.
$$

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先提醒自己 $E(1/X) \ne 1/E(X) = p$（倒数是严格凸函数，由琴生不等式必有 $E(1/X) > p$）！按 LOTUS 写出无穷级数 $\sum_{k=1}^\infty \frac{1}{k} q^{k-1} p$，分母那个讨厌的 $k$ 怎么消掉？利用 $\frac{q^k}{k} = \int_0^q t^{k-1}\,\mathrm{d}t$ 化为等比级数求和再积分！

**完整解答**：

记 $q = 1 - p \in (0, 1)$。由几何分布律与 LOTUS：

$$
E\left(\frac{1}{X}\right) = \sum_{k=1}^{\infty} \frac{1}{k} q^{k - 1} p = \frac{p}{q} \sum_{k=1}^{\infty} \frac{q^k}{k}.
$$

在收敛区间 $(-1, 1)$ 内，对等比级数 $\sum_{k=1}^{\infty} t^{k - 1} = \frac{1}{1 - t}$ 在 $[0, q]$ 上逐项积分：

$$
\sum_{k=1}^{\infty} \frac{q^k}{k} = \sum_{k=1}^{\infty} \int_{0}^{q} t^{k - 1}\,\mathrm{d}t = \int_{0}^{q} \frac{1}{1 - t}\,\mathrm{d}t = \bigl[-\ln(1 - t)\bigr]_{0}^{q} = -\ln(1 - q) = -\ln p.
$$

代回原式立得 $E\left(\frac{1}{X}\right) = \frac{-p \ln p}{1 - p}$。

**易错提醒**：级数里多乘了因子 $k$ 就用“求导降幂”，多除了因子 $k$ 就用“积分消分母”，这是处理几何与二项分布非常规函数期望的标准组合拳。

</details>

**思考与小练**：（综合 2022 秋补考与 2025 秋第 11 次作业）设两个独立工作的电子元件寿命分别为 $X_1 \sim \operatorname{Exp}(\lambda_1)$ 和 $X_2 \sim \operatorname{Exp}(\lambda_2)$。（1）求元件 1 比元件 2 先损坏的概率 $P(X_1 < X_2)$；（2）推广到 $n$ 个相互独立的元件 $X_i \sim \operatorname{Exp}(\lambda_i)$，求第 $i$ 个元件在全部 $n$ 个元件中最先损坏的概率。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第（1）问固定 $X_1 = x$，元件 2 晚于 $x$ 损坏的概率就是 $P(X_2 > x) = e^{-\lambda_2 x}$，对 $X_1$ 的密度积分一步出答案；第（2）问把“其余 $n-1$ 个元件的最小寿命 $W = \min_{j \ne i} X_j$”打包成一个新指数变量，直接套第（1）问结论！

**完整解答**：

1. **两独立指数变量比快慢**：
   由独立性，$f(x_1, x_2) = \lambda_1 e^{-\lambda_1 x_1} \lambda_2 e^{-\lambda_2 x_2}\ (x_1 > 0, x_2 > 0)$。在区域 $0 < x_1 < x_2 < +\infty$ 上先对 $x_2$ 积分：

   $$
   P(X_1 < X_2) = \int_{0}^{+\infty} \lambda_1 e^{-\lambda_1 x_1} \left(\int_{x_1}^{+\infty} \lambda_2 e^{-\lambda_2 x_2}\,\mathrm{d}x_2\right) \mathrm{d}x_1 = \int_{0}^{+\infty} \lambda_1 e^{-(\lambda_1 + \lambda_2)x_1}\,\mathrm{d}x_1 = \frac{\lambda_1}{\lambda_1 + \lambda_2}.
   $$

2. **$n$ 个元件竞争最先损坏**：
   令 $W = \min_{j \ne i} X_j$。由独立指数最小次序统计量性质，$W \sim \operatorname{Exp}\left(\sum_{j \ne i} \lambda_j\right)$，且 $X_i$ 与 $W$ 相互独立。第 $i$ 个元件最先坏等价于 $\{X_i < W\}$（连续分布同时损坏概率为 $0$），直接套第（1）问公式：

   $$
   P\bigl(X_i = \min(X_1, \dots, X_n)\bigr) = P(X_i < W) = \frac{\lambda_i}{\lambda_i + \sum_{j \ne i} \lambda_j} = \frac{\lambda_i}{\lambda_1 + \lambda_2 + \cdots + \lambda_n}.
   $$

   （直观极美：每个元件抢到“第一滴血”的概率，严格等于它自己的失效率占总失效率的份额！）

**易错提醒**：做选择填空题时可以直接秒用 $\frac{\lambda_i}{\sum \lambda_j}$；做解答题时写出二重积分那两行推导只需一分钟，步骤分全拿。

</details>

**思考与小练**：不用分部积分，纯粹依靠“凑伽马分布密度核”与“凑正态分布矩”，快速心算以下两个反常积分的值：
（1）$I_1 = \int_{0}^{+\infty} x^4 e^{-2x}\,\mathrm{d}x$；　　（2）$I_2 = \int_{-\infty}^{+\infty} (x^2 + 3x) e^{-(x - 1)^2 / 8}\,\mathrm{d}x$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：（1）看到 $\int_0^{+\infty} x^{\alpha-1} e^{-\lambda x}\,\mathrm{d}x$，直接对齐 $\frac{\Gamma(\alpha)}{\lambda^\alpha}$；（2）看到 $e^{-(x - \mu)^2 / (2\sigma^2)}$，配齐前面缺少的归一化头 $\sqrt{2\pi}\sigma$，整个积分瞬间变成正态变量 $X \sim N(1, 4)$ 的期望 $E(X^2 + 3X)$！

**完整解答**：

1. **伽马核秒算 $I_1$**：
   对比 $x^{\alpha - 1} e^{-\lambda x}$，认出 $\alpha - 1 = 4 \implies \alpha = 5$，率参数 $\lambda = 2$。由伽马密度积分恒为 $1$：

   $$
   I_1 = \frac{\Gamma(5)}{2^5} = \frac{4!}{32} = \frac{24}{32} = \frac{3}{4}.
   $$

2. **正态核秒算 $I_2$**：
   对比指数项 $-\frac{(x - 1)^2}{2 \times 4}$，认出均值 $\mu = 1$、方差 $\sigma^2 = 4$（标准差 $\sigma = 2$）。令 $X \sim N(1, 4)$，则 $E(X) = 1$，$E(X^2) = \operatorname{Var}(X) + [E(X)]^2 = 4 + 1^2 = 5$。补上归一化系数 $\sqrt{2\pi}\sigma = 2\sqrt{2\pi}$：

   $$
   I_2 = 2\sqrt{2\pi} \int_{-\infty}^{+\infty} (x^2 + 3x) \frac{1}{2\sqrt{2\pi}} e^{-(x - 1)^2 / 8}\,\mathrm{d}x = 2\sqrt{2\pi} \, E(X^2 + 3X) = 2\sqrt{2\pi} \times (5 + 3 \times 1) = 16\sqrt{2\pi}.
   $$

**易错提醒**：认正态方差时紧盯分母里的 **$2\sigma^2$**：分母是 $8$，说明 $2\sigma^2 = 8 \implies \sigma^2 = 4,\ \sigma = 2$，千万别把 $8$ 直接当成 $\sigma^2$！

</details>

**思考与小练**：（2022 秋补考第一大题）设 $X_1, \dots, X_n$ 独立同分布且均服从 $N(\mu, \sigma^2)$（已知独立正态算术平均 $\overline{X} = \frac{1}{n}\sum_{i=1}^n X_i \sim N\left(\mu, \frac{\sigma^2}{n}\right)$）。对给定常数 $a > 0$，求使得 $P(\overline{X} \le c) = a \cdot P(\overline{X} > c)$ 成立的实数 $c$（用标准正态分布函数反函数 $\Phi^{-1}$ 表示）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先利用全概率互补关系 $P(\overline{X} \le c) + P(\overline{X} > c) = 1$ 解出左尾概率的具体数值，再将 $\overline{X}$ 标准化为 $N(0, 1)$ 反解 $c$。

**完整解答**：

记 $p = P(\overline{X} \le c)$，连续分布满足 $P(\overline{X} > c) = 1 - p$。代入题设 $p = a(1 - p)$，解得 $p = \frac{a}{a + 1}$。
将 $\overline{X} \sim N\left(\mu, \frac{\sigma^2}{n}\right)$ 标准化（注意标准差是 $\frac{\sigma}{\sqrt{n}}$！）：

$$
\frac{a}{a + 1} = P(\overline{X} \le c) = P\left(\frac{\overline{X} - \mu}{\sigma / \sqrt{n}} \le \frac{c - \mu}{\sigma / \sqrt{n}}\right) = \Phi\left(\frac{c - \mu}{\sigma / \sqrt{n}}\right).
$$

因为 $\Phi$ 严格单调递增，两边取反函数解得

$$
\frac{c - \mu}{\sigma / \sqrt{n}} = \Phi^{-1}\left(\frac{a}{a + 1}\right) \implies c = \mu + \frac{\sigma}{\sqrt{n}} \Phi^{-1}\left(\frac{a}{a + 1}\right).
$$

（特例验算：当 $a = 1$ 时要求左右概率各占一半，$\Phi^{-1}(1/2) = 0$，得 $c = \mu$，恰好为正态对称中心。）

**易错提醒**：标准化 $\overline{X}$ 时最容易把分母写成方差 $\frac{\sigma^2}{n}$ 或漏掉根号写成 $\frac{\sigma}{n}$，记住标准差是 $\frac{\sigma}{\sqrt{n}}$。

</details>
