---
title: "速成 · 概率论考前总纲与母题通关手册"
description: "一文贯通北航《概率论》（茆诗松体系）四章知识主线，汇总十大常用分布特征函数速查表、独立与收敛反例图谱及期末六大压轴大题标准解题模板"
date: 2026-08-27
updated: 2026-12-02
tags: ["速成", "数学"]
---

这份考前总纲面向北航大二秋季《概率论》（对齐茆诗松《概率论与数理统计教程》与韦卫课件记号；考核参考：往年常规构成为作业 $10\%$ + 点名 $10\%$ + 期末 $80\%$，近年调整为每堂笔记 $10\%$ + 期中及平时作业 $30\%$ + 期末闭卷 $60\%$）。如果你已经跟完 `02-lessons/` 下的 10 讲正课，这里帮你把散落在四章里的公式、反例和真题套路压成一张随时调取的作战地图；如果考前时间紧迫，先通读本篇锁死核心记号与六大母题模板，遇到卡壳的推导再回对应章节深挖。

## 一、四章全局主线与考场审题分流图

整门概率论只干了一件层层递进的事：**把文字描述的随机现象翻译成集合事件，把事件映射成实数轴上的分布，再把多个分布耦合或推向无穷极限**：

$$
\text{随机事件与概率 } (\Omega, \mathcal{F}, P) \longrightarrow \text{一维分布与数字特征 } F_X(x) \longrightarrow \text{多维耦合与条件降维 } F_{X,Y}(x,y) \longrightarrow \text{无穷序列极限定理 } (\text{LLN / CLT}).
$$

拿到一道陌生真题，前 15 秒先按“题干给了什么输入”精准分流：

1. **只给文字事件、分球/抽签或分阶段试验**：计数用古典/几何概型；出现“至少”先考虑取补集 $\overline{A}$ 或容斥原理；分阶段有先后因果，正向求结果套**全概率公式**（多步 $n$ 次转移就对第 $n-1$ 步列一阶递推），反向知结果推原因套**贝叶斯公式**。
2. **给一维随机变量 $X$ 求 $Y = g(X)$**：若只求期望 $E[g(X)]$，直接用 **LOTUS** 积分千万别绕路求 $Y$ 的分布！若要求 $Y$ 的密度/分布函数，严格单调用雅可比 $f_X(h(y))\lvert h'(y) \rvert$，平方/绝对值/截断折线一律走保底**分布函数法 $P(g(X) \le y)$**。
3. **给二维联合密度 $f(x, y)$**：第一笔永远是在草稿纸上**画出非零支撑域 $D$ 的边界阴影**！求边际画竖线/横线穿阴影定上下限；判独立同时验“支撑域是否为矩形 + 密度能否乘积分离”；求和/差用**卷积双不等式定限**；求积/商或复杂变换配雅可比行列式 $\lvert J \rvert$。
4. **给分层条件（先抽 $X$，再在 $X = x$ 下抽 $Y$）或随机个数求和 $S_N = \sum_{i=1}^N X_i$**：求联合用 $f_X(x)f_{Y\mid X}(y\mid x)$；求无条件期望方差直接祭出**全期望 $E[E(Y\mid X)]$ 与全方差 $E[\operatorname{Var}(Y\mid X)] + \operatorname{Var}(E[Y\mid X])$**。
5. **给 $n$ 个独立变量之和 $S_n$ 或极值 $\min / \max$**：精确分布优先看**四大可加性或特征函数连乘**；极值改写为“全部 $\le z$”或“全部 $> z$”；当 $n$ 很大（如 $n = 100, 300, 2000$）算区间概率或反求样本量 $n$，立即启动**中心极限定理标准化查 $\Phi$ 表**。

---

## 二、十大常用分布黄金速查总表（率参数约定）

**生死记号提醒**：全表严格对齐茆诗松体系——几何分布 $Ge(p)$ 从 $k = 1$ 起算（首次成功总次数）；指数分布 $\operatorname{Exp}(\lambda)$ 与伽马分布 $Ga(\alpha, \lambda)$ 中的 $\lambda$ 均为**率参数**（均值分别为 $1/\lambda$ 与 $\alpha/\lambda$）！

| 分布名称与记号 | 分布列 $P(X=k)$ 或密度 $f(x)$（非零支撑集） | 期望 $E(X)$ | 方差 $\operatorname{Var}(X)$ | 特征函数 $\varphi_X(t) = E(e^{itX})$ | 独立可加性与核心考点速记 |
| --- | --- | --- | --- | --- | --- |
| **两点（0-1）** $b(1, p)$ | $p^k q^{1-k},\ k \in \{0, 1\}\ (q=1-p)$ | $p$ | $pq$ | $pe^{it} + q$ | 示性函数 $I_A$：$E(I_A)=P(A)$，$I_A^2 = I_A$ |
| **二项分布** $b(n, p)$ | $\binom{n}{k} p^k q^{n-k},\ k = 0, 1, \dots, n$ | $np$ | $npq$ | $(pe^{it} + q)^n$ | **同 $p$ 可加**：$b(n_1,p)+b(n_2,p) \sim b(n_1+n_2,p)$；$E[X(X-1)]=n(n-1)p^2$ |
| **泊松分布** $P(\lambda)$ | $\dfrac{\lambda^k}{k!} e^{-\lambda},\ k = 0, 1, 2, \dots$ | $\lambda$ | $\lambda$ | $\exp\bigl\{\lambda(e^{it} - 1)\bigr\}$ | **无条件可加**：$P(\lambda_1)+P(\lambda_2) \sim P(\lambda_1+\lambda_2)$；给定和条件分布变二项 |
| **超几何** $H(n, M, N)$ | $\dfrac{\binom{M}{k}\binom{N-M}{n-k}}{\binom{N}{n}}$ | $n\dfrac{M}{N}$ | $n\dfrac{M}{N}\left(1-\dfrac{M}{N}\right)\dfrac{N-n}{N-1}$ | — | 不放回抽样；$N \to \infty$ 时修正因子 $\frac{N-n}{N-1} \to 1$ 退化为二项分布 |
| **几何分布** $Ge(p)$ | $q^{k-1} p,\ k = 1, 2, 3, \dots$ | $\dfrac{1}{p}$ | $\dfrac{1-p}{p^2}$ | $\dfrac{pe^{it}}{1 - qe^{it}}$ | **唯一离散无记忆**：$P(X > m+n \mid X > m) = P(X > n) = q^n$ |
| **帕斯卡（负二项）** $Nb(r, p)$ | $\binom{k-1}{r-1} p^r q^{k-r},\ k = r, r+1, \dots$ | $\dfrac{r}{p}$ | $\dfrac{r(1-p)}{p^2}$ | $\left(\dfrac{pe^{it}}{1 - qe^{it}}\right)^r$ | 第 $r$ 次成功总次数 $= r$ 个独立 $Ge(p)$ 之和；**同 $p$ 可加** |
| **均匀分布** $U(a, b)$ | $\dfrac{1}{b - a},\ a < x < b$ | $\dfrac{a + b}{2}$ | $\dfrac{(b - a)^2}{12}$ | $\dfrac{e^{ibt} - e^{iat}}{it(b - a)}$ | 概率积分变换：连续 $F_X(X) \sim U(0, 1)$；$U(0,1)$ 第 $k$ 次序统计量 $\sim Be(k, n-k+1)$ |
| **指数分布** $\operatorname{Exp}(\lambda)$ | $\lambda e^{-\lambda x},\ x > 0$（CDF: $1 - e^{-\lambda x}$） | $\dfrac{1}{\lambda}$ | $\dfrac{1}{\lambda^2}$ | $\left(1 - \dfrac{it}{\lambda}\right)^{-1}$ | **唯一连续无记忆**；$E(X^n)=\frac{n!}{\lambda^n}$；独立 $\min X_i \sim \operatorname{Exp}(\sum \lambda_i)$ |
| **伽马分布** $Ga(\alpha, \lambda)$ | $\dfrac{\lambda^\alpha}{\Gamma(\alpha)} x^{\alpha-1} e^{-\lambda x},\ x > 0$ | $\dfrac{\alpha}{\lambda}$ | $\dfrac{\alpha}{\lambda^2}$ | $\left(1 - \dfrac{it}{\lambda}\right)^{-\alpha}$ | **同率 $\lambda$ 可加**；$kX \sim Ga(\alpha, \lambda/k)$；$Ga(1,\lambda)=\operatorname{Exp}(\lambda)$，$Ga(n/2, 1/2)=\chi^2(n)$ |
| **正态分布** $N(\mu, \sigma^2)$ | $\dfrac{1}{\sqrt{2\pi}\sigma} e^{-(x-\mu)^2/(2\sigma^2)},\ x \in \mathbb{R}$ | $\mu$ | $\sigma^2$ | $\exp\left(i\mu t - \dfrac{1}{2}\sigma^2 t^2\right)$ | **任意线性组合仍正态**：$\sum a_i X_i \sim N(\sum a_i\mu_i, \sum a_i^2\sigma_i^2)$；$\Phi(-z)=1-\Phi(z)$ |
| **贝塔分布** $Be(a, b)$ | $\dfrac{1}{B(a,b)} x^{a-1}(1-x)^{b-1},\ 0 < x < 1$ | $\dfrac{a}{a + b}$ | $\dfrac{ab}{(a+b)^2(a+b+1)}$ | — | $B(a,b)=\frac{\Gamma(a)\Gamma(b)}{\Gamma(a+b)}$；同率独立伽马占比 $\frac{X}{X+Y} \sim Be(\alpha_1, \alpha_2)$ 且与 $X+Y$ 独立 |

---

## 三、四大易混概念蕴含关系与标准反例图谱

考场选择题和判断题最喜欢在充要条件上挖坑，下面四组单向/双向箭头与反例必须做到零犹豫秒判：

### 3.1 互不相容（互斥）vs 对立 vs 相互独立

- **对立 $\implies$ 互不相容**（$A \cup B = \Omega$ 且 $AB = \varnothing \implies AB = \varnothing$）；反之不成立（掷骰子 $\{1\}$ 与 $\{2\}$ 互斥但不对立）。
- **当 $P(A) > 0,\ P(B) > 0$ 时，互不相容与相互独立绝不能共存**：互斥意味着 $P(AB) = 0 \ne P(A)P(B)$；独立意味着 $P(AB) = P(A)P(B) > 0 \implies AB \ne \varnothing$（必相容）。
- **零概率与全概率边界**：$P(A) = 0$ 未必是 $\varnothing$（连续变量单点集）；若 $P(N) = 0$ 或 $1$，则 $N$ 与任何事件都独立。

### 3.2 两两独立 vs 相互独立

- **相互独立 $\implies$ 两两独立**（$n$ 个事件相互独立共需 $2^n - n - 1$ 个乘积等式；三个事件需 $3 + 1 = 4$ 个等式）。
- **两两独立 $\not\implies$ 相互独立**：**伯恩斯坦四面体反例**——均匀正四面体第 1, 2, 3 面分别涂红、蓝、绿，第 4 面同时涂红蓝绿三色。各色概率均为 $2/4 = 1/2$，任意两色交集都只有第 4 面（$P = 1/4 = \frac{1}{2}\times\frac{1}{2}$，两两独立），但三色交集仍是第 4 面（$P(ABC) = 1/4 \ne 1/8$）！

### 3.3 随机变量相互独立 vs 不相关（$\rho_{XY} = 0$）

- **一般分布（二阶矩存在时）**：

  $$
  X \perp Y \implies E(XY) = EX \cdot EY \iff \operatorname{Cov}(X, Y) = 0 \iff \rho_{XY} = 0 \iff \operatorname{Var}(X \pm Y) = \operatorname{Var}(X) + \operatorname{Var}(Y).
  $$

  反向全都不成立！**标准反例**：取 $X \sim N(0, 1)$（或 $U(-1, 1)$），令 **$Y = X^2$**，由奇函数对称 $EX = EX^3 = 0 \implies \operatorname{Cov}(X, X^2) = 0$（不相关），但 $Y$ 由 $X$ 完全决定，极端不独立！
- **等价特例**：在**二元正态分布** $(X, Y) \sim N(\mu_1, \mu_2, \sigma_1^2, \sigma_2^2, \rho)$（或两个两点分布）下，**不相关 $\iff \rho = 0 \iff$ 相互独立**！且对任意二阶矩非退化变量，**$\lvert \rho_{XY} \rvert = 1 \iff P(Y = aX + b) = 1\ (a \ne 0)$**。

### 3.4 随机变量序列收敛模式对比

| 蕴含或反命题 | 成立与否 | 关键条件或标准反例 |
| --- | --- | --- |
| $X_n \xrightarrow{\text{a.s.}} X \implies X_n \xrightarrow{P} X \implies X_n \xrightarrow{d} X$ | **恒成立** | 依次减弱：轨道概率 1 收敛 $\to$ 任意带宽外概率趋 0 $\to$ 分布函数在连续点收敛 |
| $E[(X_n - X)^2] \to 0 \implies X_n \xrightarrow{P} X$ | **恒成立** | 马尔可夫不等式 $P(\lvert X_n - X \rvert \ge \varepsilon) \le E[(X_n - X)^2] / \varepsilon^2 \to 0$ |
| $X_n \xrightarrow{d} c \implies X_n \xrightarrow{P} c$ | **当极限为常数 $c$ 时成立！** | 辛钦大数定律证明的关键跳板；若极限是随机变量 $X$，反例 $X \sim N(0,1), X_n = -X$ |
| $X_n \xrightarrow{P} 0 \implies X_n \xrightarrow{\text{a.s.}} 0$ | **不成立**（除非单调序列或取子列） | $[0,1]$ 上循环扫描宽度为 $1/k$ 的滑块示性函数：$P(X_n=1) \to 0$，但每个点无穷次跳变 |
| $X_n \xrightarrow{P} 0 \implies E(X_n) \to 0$ | **不成立**（除非一致有界/一致可积） | $P(X_n = n) = 1/n,\ P(X_n = 0) = 1 - 1/n$：$X_n \xrightarrow{P} 0$，但 $E(X_n) \equiv 1$ |

---

## 四、六大必考压轴大题标准解题模板（SOP）

### 模板 1：全概率（静态/递推马氏型）与贝叶斯后验预测

- **静态两步抽样题**（如“先随机选批次抽一件见正品放回，再在同一批次抽第二件求次品率”）：
  1. 写清完备原因组 $H_1, \dots, H_m$ 的先验 $P(H_i)$ 与第一步观测 $A_1$ 的似然 $P(A_1 \mid H_i)$；
  2. 全概率算分母 $P(A_1) = \sum_i P(H_i)P(A_1 \mid H_i)$；
  3. 贝叶斯更新批次后验 $P(H_i \mid A_1) = \frac{P(H_i)P(A_1 \mid H_i)}{P(A_1)}$；
  4. 以更新后的 $P(H_i \mid A_1)$ 为新权重，再套一次全概率算第二步 $P(A_2 \mid A_1) = \sum_i P(H_i \mid A_1) P(A_2 \mid H_i A_1)$。
- **$n$ 步状态转移递推题**：设 $p_n = P(A_n)$，按第 $n-1$ 步完备状态 $\{A_{n-1}, \overline{A_{n-1}}\}$ 展开得 $p_n = \alpha p_{n-1} + \beta$，求不动点 $x^* = \frac{\beta}{1 - \alpha}$，配等比 $p_n - x^* = \alpha^{n-1}(p_1 - x^*)$，代 $n=1,2$ 验算。

### 模板 2：卷积定上下限与二维可逆雅可比变换

- **独立和 $Z = X + Y$ 卷积定限**（已知 $X \in (a, b),\ Y \in (c, d)$）：
  1. 写 $f_Z(z) = \int_{-\infty}^{+\infty} f_X(x)f_Y(z - x)\,\mathrm{d}x$；
  2. 联立双非零条件 $a < x < b$ 与 $c < z - x < d \iff z - d < x < z - c$，直接锁死积分限 **$\max(a, z - d) < x < \min(b, z - c)$**；
  3. 排列临界点 $\{a+c, a+d, b+c, b+d\}$ 对 $z$ 分段积分，检查转折点处 $f_Z(z)$ 连续性。（若一离散一连续相加，改按离散取值展开 $F_Z(z) = \sum_k P(Y = y_k) F_X(z - y_k)$ 再求导！）
- **二维变换 $(U, V) = T(X, Y)$**：
  1. 解出反变换 $x = x(u, v),\ y = y(u, v)$；
  2. **把原 $(x, y)$ 的每一条边界不等式代入反变换，化简出 $(u, v)$ 的精确非零支撑域 $D_{UV}$**（判独立必看此区域是否为矩形！）；
  3. 算雅可比绝对值 $\lvert J \rvert = \left\lvert \frac{\partial(x, y)}{\partial(u, v)} \right\rvert = \left\lvert \frac{\partial(u, v)}{\partial(x, y)} \right\rvert^{-1}$，写出 $f_{U,V}(u, v) = f_{X,Y}(x(u,v), y(u,v))\lvert J \rvert \cdot \mathbf{1}_{D_{UV}}$。（只求积 $XY$ 或商 $X/Y$ 时配 $V = Y$，记住**商乘 $\lvert v \rvert$、积除 $\lvert v \rvert$**。）

### 模板 3：极值与次序统计量计算

设 $X_1, \dots, X_n \overset{\text{i.i.d.}}{\sim} F(x)$（连续密度 $f(x)$），排序得 $X_{(1)} \le \cdots \le X_{(n)}$：

- **最大值**：$F_{X_{(n)}}(x) = [F(x)]^n$，$f_{X_{(n)}}(x) = n[F(x)]^{n-1} f(x)$；
- **最小值**：$F_{X_{(1)}}(x) = 1 - [1 - F(x)]^n$，$f_{X_{(1)}}(x) = n[1 - F(x)]^{n-1} f(x)$；
- **第 $k$ 小值**：$f_{X_{(k)}}(x) = \frac{n!}{(k-1)!(n-k)!}[F(x)]^{k-1}[1 - F(x)]^{n-k} f(x)$；
- **极值对与极差 $R = X_{(n)} - X_{(1)}$**：当 $u < v$ 时 $f_{X_{(1)}, X_{(n)}}(u, v) = n(n-1)[F(v) - F(u)]^{n-2} f(u)f(v)$，令 $v = u + r\ (r > 0)$ 对 $u$ 积分即得 $f_R(r)$。
- *（非独立双变量求 $P(\max(X, Y) \ge z)$ 时，切记转化为并事件 $P(\{X \ge z\} \cup \{Y \ge z\}) = P(X \ge z) + P(Y \ge z) - P(X \ge z, Y \ge z)$！）*

### 模板 4：分层条件分布与连续贝叶斯公式

1. 已知 $X \sim f_X(x)$ 及 $Y \mid (X = x) \sim f_{Y\mid X}(y \mid x)$，第一步立刻相乘写出联合密度 **$f(x, y) = f_X(x) f_{Y\mid X}(y \mid x)$**，标明联合支撑域（往往是耦合区域如 $0 < x < y$ 或 $1 < x < 2, y > 0$）；
2. 对 $x$ 积分求无条件边际密度 $f_Y(y) = \int f_X(x)f_{Y\mid X}(y \mid x)\,\mathrm{d}x$（积分限紧跟支撑域！）；
3. 若反过来问给定 $Y = y$ 时 $X$ 的后验条件密度，相除即得 $f_{X\mid Y}(x \mid y) = \frac{f(x, y)}{f_Y(y)}$。

### 模板 5：重期望、全方差与指示器分解求数字特征

- **复杂计数（停站数、配对数、不同颜色数）**：拆成 $X = \sum_{i=1}^n I_i$，无视相关性直接加 $EX = \sum P(A_i)$；算方差用 $\sum p_i(1-p_i) + 2\sum_{i < j}[P(A_i A_j) - P(A_i)P(A_j)]$。
- **分层变量或随机和 $S_N = \sum_{i=1}^N X_i$**（$N \perp \{X_i\}$）：
  - 全期望：**$E(Y) = E[E(Y \mid X)]$**，随机和 **$E(S_N) = E(N)E(X_1)$**；
  - 全方差：**$\operatorname{Var}(Y) = E[\operatorname{Var}(Y \mid X)] + \operatorname{Var}(E[Y \mid X])$**，随机和 **$\operatorname{Var}(S_N) = E(N)\operatorname{Var}(X_1) + \operatorname{Var}(N)[E(X_1)]^2$**。

### 模板 6：特征函数与极限定理证明及应用计算

- **特征函数证分布或求矩**：写 $\varphi_{S_n}(t) = \prod_{k=1}^n \varphi_{X_k}(t)$ 化简对齐目标分布特征函数，**必写“由特征函数唯一性定理知……”**；求矩代 $E(X) = \varphi'(0)/i,\ E(X^2) = -\varphi''(0)$。
- **证某统计量依概率收敛 $Y_n \xrightarrow{P} \mu$**：若易算期望方差且 $EY_n \to \mu,\ \operatorname{Var}(Y_n) \to 0$，直接套切比雪夫不等式 $P(\lvert Y_n - \mu \rvert \ge \varepsilon) \le \frac{E[(Y_n - \mu)^2]}{\varepsilon^2} = \frac{\operatorname{Var}(Y_n) + (EY_n - \mu)^2}{\varepsilon^2} \to 0$ 最快！
- **CLT 正态近似反求样本量 $n$ 或容量 $c$**：列 $P\left(\frac{S_n - n\mu}{\sqrt{n}\sigma} \le \frac{c - n\mu}{\sqrt{n}\sigma}\right) \approx \Phi(\cdots) \ge 1 - \alpha$，查分位点解不等式，最后**向上取整**。

---

## 五、考前最后十分钟避坑红榜（12 大高频失分点）

1. **差事件漏交集**：误把 $P(A - B)$ 写成 $P(A) - P(B)$（正确恒为 $P(A) - P(AB)$，仅当 $B \subset A$ 时才等于 $P(A) - P(B)$）。
2. **条件概率乱取补**：$P(\overline{A} \mid B) = 1 - P(A \mid B)$ 正确，但 $P(A \mid \overline{B})$ **绝不等于** $1 - P(A \mid B)$！
3. **离散/混合分布开闭端点乱等**：只有纯连续分布满足 $P(X = a) = 0$；含跳跃台阶时严格按 $P(a \le X \le b) = F(b) - F(a^-)$ 计算。
4. **把对称重尾当零期望**：看到偶函数密度先查 $\int_0^{+\infty} x f(x)\,\mathrm{d}x$ 是否收敛，柯西分布 $\frac{1}{\pi(1+x^2)}$ 期望不存在！
5. **伽马/指数参数记反**：本课 $\operatorname{Exp}(\lambda)$ 与 $Ga(\alpha, \lambda)$ 均值是 $\frac{1}{\lambda}$ 和 $\frac{\alpha}{\lambda}$，缩放 $kX \sim Ga(\alpha, \lambda / k)$（率除以 $k$，不是乘 $k$！）。
6. **正态读方差漏除 2**：看到 $e^{-(x-3)^2 / 8}$，分母是 $2\sigma^2 = 8 \implies \sigma^2 = 4,\ \sigma = 2$，别把 $\sigma^2$ 读成 $8$！
7. **非对称区间平方变换不拆段**：$X \sim U(-1, 2)$ 求 $Y = X^2$ 时，$0 < y < 1$ 有正负两支，$1 \le y < 4$ 只剩正支，合写一段必丢一半分数。
8. **边际积分上下限抄 $(-\infty, +\infty)$**：非矩形区域（如 $0 < x < y < 1$）求 $f_X(x)$ 时 $y$ 从 $x$ 积到 $1$，求 $f_Y(y)$ 时 $x$ 从 $0$ 积到 $y$。
9. **只看式子分离就判独立**：$f(x,y) = 8xy\ (0 < x < y < 1)$ 支撑集是三角形不是矩形，**不独立**！
10. **差分布方差写成减号**：独立时 $\operatorname{Var}(X - Y) = \operatorname{Var}(X) + (-1)^2 \operatorname{Var}(Y) = \operatorname{Var}(X) + \operatorname{Var}(Y)$，方差永远相加！
11. **特征函数二阶导求二阶矩漏负号**：$\varphi''(0) = i^2 E(X^2) = -E(X^2)$，故 $E(X^2) = -\varphi''(0)$。
12. **中心极限定理分母写成方差**：标准化分母是标准差 $\sqrt{n}\,\sigma$（或 $\sqrt{np(1-p)}$），漏开根号全题归零。

---

## 六、跨章节串联考前模拟自测（4 道综合压轴题）

**思考与小练**：【综合题 1 · 混合分布、期望与贝叶斯反推】某电子系统的核心模块由甲、乙两家供应商供货，占比分别为 $40\%$ 和 $60\%$。甲厂模块的工作寿命 $T$ 服从率参数为 $1$ 的指数分布 $\operatorname{Exp}(1)$；乙厂模块存在出场瑕疵，有 $20\%$ 的概率一通电即刻损坏（寿命 $T = 0$），其余 $80\%$ 正常品的寿命服从率参数为 $2$ 的指数分布 $\operatorname{Exp}(2)$。现随机抽取一件模块：（1）写出其寿命 $T$ 的无条件分布函数 $F_T(t)$，指出单点跳跃概率 $P(T = 0)$；（2）求该模块的平均工作寿命 $E(T)$；（3）若观测到该模块稳定工作超过了 $1$ 小时（$T > 1$），求它来自甲厂的后验概率。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：串联第 2、3、4、5 讲的核心机制。设事件 $A_1 = \{\text{甲厂}\},\ A_2 = \{\text{乙厂}\}$，先分别写出给定甲、乙厂下寿命的条件分布函数，再用全概率合成混合分布函数 $F_T(t)$；算期望直接用重期望公式 $E(T) = P(A_1)E(T\mid A_1) + P(A_2)E(T\mid A_2)$ 最省事！

**完整解答**：

1. **求无条件混合分布函数 $F_T(t)$**：
   当 $t < 0$ 时，$F_T(t) = 0$。当 $t \ge 0$ 时：
   - 给定甲厂（$P(A_1) = 0.4$）：$P(T \le t \mid A_1) = 1 - e^{-t}$；
   - 给定乙厂（$P(A_2) = 0.6$）：$P(T \le t \mid A_2) = 0.2 \times 1 + 0.8(1 - e^{-2t}) = 1 - 0.8 e^{-2t}$。

   由全概率公式合并：

   $$
   F_T(t) = 0.4(1 - e^{-t}) + 0.6(1 - 0.8 e^{-2t}) = 1 - 0.4 e^{-t} - 0.48 e^{-2t}, \qquad t \ge 0.
   $$

   在 $t = 0$ 处，$F_T(0^-) = 0$，$F_T(0) = 1 - 0.4 - 0.48 = 0.12$，故单点跳跃概率为 **$P(T = 0) = 0.12$**（恰为选中乙厂且通电即坏的概率 $0.6 \times 0.2 = 0.12$）。

2. **用全期望求 $E(T)$**：
   甲厂条件期望 $E(T \mid A_1) = \frac{1}{1} = 1$；乙厂条件期望 $E(T \mid A_2) = 0.2 \times 0 + 0.8 \times \frac{1}{2} = 0.4$。故

   $$
   E(T) = 0.4 \times 1 + 0.6 \times 0.4 = 0.4 + 0.24 = 0.64 \text{（小时）}.
   $$

   *（用尾概率积分验算：$\int_0^{+\infty} (0.4 e^{-t} + 0.48 e^{-2t})\,\mathrm{d}t = 0.4 + 0.24 = 0.64$，丝毫不差！）*

3. **贝叶斯更新 $P(A_1 \mid T > 1)$**：
   事件 $\{T > 1\}$ 的总概率为 $P(T > 1) = 1 - F_T(1) = 0.4 e^{-1} + 0.48 e^{-2}$，其中来自甲厂的贡献为 $P(A_1)P(T > 1 \mid A_1) = 0.4 e^{-1}$。由贝叶斯公式：

   $$
   P(A_1 \mid T > 1) = \frac{0.4 e^{-1}}{0.4 e^{-1} + 0.48 e^{-2}} = \frac{5e}{5e + 6} \approx \frac{13.591}{19.591} \approx 0.6937.
   $$

**易错提醒**：模块挺过 1 小时后，寿命更长的甲厂嫌疑从先验 $40\%$ 大幅上升到了 $69.4\%$。算混合分布期望时用重期望或尾概率积分，能完美避开漏算原点跳跃质量的坑。

</details>

**思考与小练**：【综合题 2 · 非矩形联合密度、条件分布与全方差】设二维随机变量 $(X, Y)$ 的联合概率密度为

$$
f(x, y) = \begin{cases} 6x, & 0 < x < y < 1, \\ 0, & \text{其他}. \end{cases}
$$

（1）求边际密度 $f_X(x)$ 与 $f_Y(y)$；（2）求给定 $Y = y\ (0 < y < 1)$ 条件下 $X$ 的条件密度 $f_{X\mid Y}(x \mid y)$ 与条件期望 $E(X \mid Y = y)$；（3）利用重期望公式验证 $E(X)$，并求 $\operatorname{Cov}(X, Y)$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先画单位正方形左上三角形 $0 < x < y < 1$！求 $f_X(x)$ 竖线从 $y = x$ 穿到 $y = 1$；求 $f_Y(y)$ 横线从 $x = 0$ 穿到 $x = y$。算出 $f_{X\mid Y}(x\mid y)$ 后观察关于 $x$ 的幂次（其实就是尺度缩放后的贝塔核！）。

**完整解答**：

1. **求两个边际密度**：
   - 固定 $x \in (0, 1)$，$y$ 从 $x$ 积到 $1$：

     $$
     f_X(x) = \int_{x}^{1} 6x\,\mathrm{d}y = 6x(1 - x), \qquad 0 < x < 1 \quad (\text{认出 } X \sim Be(2, 2)!).
     $$

   - 固定 $y \in (0, 1)$，$x$ 从 $0$ 积到 $y$：

     $$
     f_Y(y) = \int_{0}^{y} 6x\,\mathrm{d}x = 3y^2, \qquad 0 < y < 1 \quad (\text{认出 } Y \sim Be(3, 1)!).
     $$

2. **求条件密度与条件期望**：
   对固定的 $y \in (0, 1)$，相除并标明截面支撑集 **$0 < x < y$**：

   $$
   f_{X \mid Y}(x \mid y) = \frac{6x}{3y^2} = \frac{2x}{y^2}, \qquad 0 < x < y \quad (\text{其余为 } 0).
   $$

   计算条件期望：

   $$
   E(X \mid Y = y) = \int_{0}^{y} x \cdot \frac{2x}{y^2}\,\mathrm{d}x = \frac{2}{y^2} \cdot \frac{y^3}{3} = \frac{2}{3} y.
   $$

3. **重期望验证 $E(X)$ 并算协方差 $\operatorname{Cov}(X, Y)$**：
   先算 $Y$ 的前两阶矩：$E(Y) = \int_0^1 y \cdot 3y^2\,\mathrm{d}y = \frac{3}{4}$，$E(Y^2) = \int_0^1 y^2 \cdot 3y^2\,\mathrm{d}y = \frac{3}{5}$。
   由重期望公式：$E(X) = E[E(X \mid Y)] = E\left(\frac{2}{3} Y\right) = \frac{2}{3} \times \frac{3}{4} = \frac{1}{2}$（与 $X \sim Be(2, 2)$ 的对称中点 $1/2$ 完全吻合！）。
   再用“已知项抽出性质”免二重积分秒算 $E(XY)$：

   $$
   E(XY) = E\bigl[Y \cdot E(X \mid Y)\bigr] = E\left(Y \cdot \frac{2}{3} Y\right) = \frac{2}{3} E(Y^2) = \frac{2}{3} \times \frac{3}{5} = \frac{2}{5}!
   $$

   从而协方差为 $\operatorname{Cov}(X, Y) = E(XY) - E(X)E(Y) = \frac{2}{5} - \frac{1}{2} \times \frac{3}{4} = \frac{2}{5} - \frac{3}{8} = \frac{1}{40} > 0$（因为 $X < Y$ 捆绑，两者正相关）。

**易错提醒**：看看 $E(XY) = E[Y E(X \mid Y)]$ 这一步有多省劲——既然第（2）问已经算出了 $E(X \mid Y) = \frac{2}{3}Y$，直接乘 $Y$ 用一维矩就能拿结果，根本不用回头重做二重积分！

</details>

**思考与小练**：【综合题 3 · 卡方比值与 F / Beta 变换原型】设 $X_1, X_2, X_3$ 相互独立且均服从标准正态分布 $N(0, 1)$。令 $U = X_1^2 + X_2^2 + X_3^2$，$V = \frac{X_1^2}{X_1^2 + X_2^2 + X_3^2}$。（1）不写积分，直接利用本课学过的变换定理指出 $U$ 与 $V$ 各自服从什么精确分布，二者是否独立？（2）据此直接写出 $E(V)$、$\operatorname{Var}(V)$ 以及 $E\left(\frac{X_1^2}{X_1^2 + X_2^2 + X_3^2} \cdot (X_1^2 + X_2^2 + X_3^2)^2\right)$ 的值！

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：把 $X_1^2$ 看作 $A \sim \chi^2(1) = Ga(1/2, 1/2)$，把 $X_2^2 + X_3^2$ 看作 $B \sim \chi^2(2) = Ga(1, 1/2)$！两者相互独立且**同率参数 $\lambda = 1/2$**，直接命中第 8 讲的 Gamma-Beta 黄金定理！

**完整解答**：

1. **识别分布与独立性**：
   由标准正态平方性质与卡方再生性，令 $A = X_1^2 \sim Ga\left(\frac{1}{2}, \frac{1}{2}\right)$，$B = X_2^2 + X_3^2 \sim Ga\left(1, \frac{1}{2}\right)$。因 $X_1 \perp (X_2, X_3)$，故 $A \perp B$。
   此时 $U = A + B$，$V = \frac{A}{A + B}$。由同率伽马变换定理：
   - **$U \sim Ga\left(\frac{3}{2}, \frac{1}{2}\right) = \chi^2(3)$**；
   - **$V \sim Be\left(\frac{1}{2}, 1\right)$**；
   - 且 **$U$ 与 $V$ 相互独立**！

2. **秒算数字特征**：
   对 $V \sim Be(a, b)\ (a = 1/2,\ b = 1,\ a + b = 3/2)$，直接套贝塔矩公式：

   $$
   E(V) = \frac{1/2}{3/2} = \frac{1}{3} \quad (\text{亦可由 } X_1, X_2, X_3 \text{ 对称性 } 3E(V) = 1 \text{ 一秒看出!}),
   $$

   $$
   \operatorname{Var}(V) = \frac{\frac{1}{2} \times 1}{\left(\frac{3}{2}\right)^2 \left(\frac{3}{2} + 1\right)} = \frac{1/2}{\frac{9}{4} \times \frac{5}{2}} = \frac{4}{45}.
   $$

   对于最后一个期望 $E(V \cdot U^2)$，既可以拆回 $E[X_1^2(X_1^2 + X_2^2 + X_3^2)]$，更可以直接利用 **$U \perp V$ 拆成乘积** $E(V) E(U^2)$！对 $U \sim \chi^2(3)$ 有 $EU = 3,\ \operatorname{Var}(U) = 6 \implies E(U^2) = 6 + 9 = 15$，故

   $$
   E(V U^2) = E(V) E(U^2) = \frac{1}{3} \times 15 = 5.
   $$

**易错提醒**：对称性 + Gamma-Beta 独立性是处理正态平方占比与高阶混合矩的降维杀器：换作硬写三重球坐标积分要算十五分钟，认出结构只需三十秒。

</details>

**思考与小练**：【综合题 4 · 几何平均的大数定律与 Slutsky 渐近正态】设 $X_1, X_2, \dots, X_n$ 独立同服从区间 $(0, 1)$ 上的均匀分布 $U(0, 1)$。（1）令样本几何平均 $G_n = \left(\prod_{i=1}^n X_i\right)^{1/n}$，证明当 $n \to \infty$ 时 $G_n \xrightarrow{P} c$，并求出极限常数 $c$；（2）进一步求 $\sqrt{n}(\ln G_n - \ln c)$ 的渐近极限分布（提示：取对数把连乘变成独立和，看看 $-\ln X_i$ 服从什么熟悉分布！）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：遇到连乘积 $\prod_{i=1}^n X_i$，第一反应永远是**两边取自然对数** $\ln G_n = \frac{1}{n} \sum_{i=1}^n \ln X_i$！由第 6 讲逆变换性质，当 $X_i \sim U(0, 1)$ 时，$Y_i = -\ln X_i \sim \operatorname{Exp}(1)$！

**完整解答**：

1. **求几何平均的依概率极限 $c$**：
   令 $Y_i = -\ln X_i\ (i = 1, \dots, n)$。对 $y > 0$，$P(Y_i \le y) = P(X_i \ge e^{-y}) = 1 - e^{-y}$，故 $Y_1, \dots, Y_n$ 独立同服从标准指数分布 $\operatorname{Exp}(1)$，满足 $E(Y_i) = 1,\ \operatorname{Var}(Y_i) = 1$。
   由辛钦（或切比雪夫）大数定律，算术平均满足

   $$
   -\ln G_n = \frac{1}{n} \sum_{i=1}^{n} Y_i = \overline{Y}_n \xrightarrow{P} E(Y_1) = 1 \implies \ln G_n \xrightarrow{P} -1.
   $$

   因为指数函数 $u \mapsto e^u$ 在 $\mathbb{R}$ 上处处连续，由依概率收敛的连续映射定理：

   $$
   G_n = \exp(\ln G_n) \xrightarrow{P} e^{-1} = \frac{1}{e}, \qquad \text{即 } c = \frac{1}{e}.
   $$

   *（注：算术平均 $\overline{X}_n \xrightarrow{P} \frac{1}{2} = 0.5$，而几何平均 $G_n \xrightarrow{P} \frac{1}{e} \approx 0.3679 < 0.5$，在概率层面印证了均值不等式！）*

2. **求对数偏差的渐近分布**：
   因为 $\ln c = -1$，故 $\sqrt{n}(\ln G_n - \ln c) = \sqrt{n}(-\overline{Y}_n + 1) = -\frac{\sum_{i=1}^n Y_i - n \cdot 1}{\sqrt{n} \cdot 1}$。
   由林德伯格–列维中心极限定理，$\frac{\sum_{i=1}^n Y_i - n}{\sqrt{n}} \xrightarrow{d} Z \sim N(0, 1)$；而 $-Z$ 依然服从标准正态分布 $N(0, 1)$，故

   $$
   \sqrt{n}(\ln G_n + 1) \xrightarrow{d} N(0, 1).
   $$

**易错提醒**：本题第（1）问源自 2025 秋第 13 次作业第 6 题。“取对数把乘积化为求和 $\to$ 套大数定律或中心极限定理 $\to$ 用连续映射定理或 Delta 方法指数还原”，是连接概率极限定理与下学期《数理统计》极大似然渐近理论的核心纽带。

</details>
