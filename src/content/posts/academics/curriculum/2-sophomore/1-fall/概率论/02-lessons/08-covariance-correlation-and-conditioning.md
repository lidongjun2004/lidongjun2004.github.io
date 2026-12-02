---
title: "第 9 讲 · 协方差、相关系数、条件分布与全期望公式"
description: "透彻理解协方差与相关系数的线性度量本质及不相关与独立的区别，掌握分层条件分布建模、全期望定律（塔式法则）与全方差公式"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

前面两讲我们已经能把联合密度翻来覆去积分，但在实际建模和考场压轴题里，经常面临两个痛点：第一，不想每次都摆出整张二维联合分布，能不能像“用方差度量一维离散度”那样，**只用一个数字刻画两个变量是同向共振还是反向对冲**？第二，很多复杂随机过程是**分层发生**的（比如先随机来 $N$ 位顾客，每位顾客再随机消费 $X_i$ 元；或者先从均匀分布抽参数 $X$，再以 $X$ 为率参数生成指数寿命 $Y$），直接硬求无条件分布难如登天，怎样顺着条件链条一层层剥开？这一讲用**协方差与相关系数**回答第一个问题，用**条件分布、全期望与全方差公式**彻底解决第二个问题。

## 1. 多维 LOTUS、协方差与相关系数

### 1.1 多维无意识统计学家定律（LOTUS）

求随机向量函数 $Z = g(X, Y)$ 的数学期望时，**完全不需要先按第 8 讲去求 $Z$ 的分布**——只要级数或积分绝对收敛，直接对 $(X, Y)$ 的联合分布求和或重积分即可：

$$
E[g(X, Y)] = \sum_{i} \sum_{j} g(x_i, y_j) p_{ij}, \qquad E[g(X, Y)] = \int_{-\infty}^{+\infty} \int_{-\infty}^{+\infty} g(x, y) f(x, y)\,\mathrm{d}x\,\mathrm{d}y.
$$

例如在长 $a$ 的线段 $[0, a]$ 上独立均匀任取两点 $X, Y$，求两点间的平均距离 $E\lvert X - Y \rvert$（课件 §3.4 课堂练习）：联合密度在正方形 $(0, a)^2$ 上为 $\frac{1}{a^2}$，被积函数 $\lvert x - y \rvert$ 关于对角线 $y = x$ 对称，直接取右下半三角形（$0 < y < x < a$）乘 $2$ 倍积分：

$$
E\lvert X - Y \rvert = \frac{2}{a^2} \int_{0}^{a} \left(\int_{0}^{x} (x - y)\,\mathrm{d}y\right) \mathrm{d}x = \frac{2}{a^2} \int_{0}^{a} \frac{x^2}{2}\,\mathrm{d}x = \frac{a}{3}.
$$

### 1.2 协方差的物理机制与双线性展开规则

为什么两个变量和的方差一般不等于各自方差之和？把 $\operatorname{Var}(X + Y)$ 按定义展开：

$$
\begin{aligned}
\operatorname{Var}(X \pm Y) &= E\bigl[(X \pm Y - EX \mp EY)^2\bigr] = E\bigl[((X - EX) \pm (Y - EY))^2\bigr] \\
&= \operatorname{Var}(X) + \operatorname{Var}(Y) \pm 2 E\bigl[(X - EX)(Y - EY)\bigr].
\end{aligned}
$$

交叉项里的 $E[(X - EX)(Y - EY)]$ 决定了总波动是被放大还是被抵消！我们定义它为 $X$ 与 $Y$ 的**协方差（Covariance）**，并推导出手算最常用的展开式：

$$
\operatorname{Cov}(X, Y) = E\bigl[(X - EX)(Y - EY)\bigr] = E(XY) - E(X)E(Y).
$$

看一眼中心化乘积 $(X - EX)(Y - EY)$ 的正负号，几何直觉就全通了：

- 若 $X$ 高于均值时 $Y$ 大概率也高于均值、$X$ 低于均值时 $Y$ 也低于均值（第一、三象限同号相乘为正），则 **$\operatorname{Cov}(X, Y) > 0$**（同向变动，叠加放大波动）；
- 若 $X$ 高于均值时 $Y$ 倾向于低于均值（第二、四象限异号相乘为负），则 **$\operatorname{Cov}(X, Y) < 0$**（反向对冲，这就是马科维茨投资组合选负相关资产分散风险的原理！）。

协方差的运算规则只需记住四个字——**双线性（跟向量内积完全一样，且常数与任何变量的协方差恒为 $0$）**：

1. **自身协方差即方差**：$\operatorname{Cov}(X, X) = \operatorname{Var}(X)$；对称性 $\operatorname{Cov}(X, Y) = \operatorname{Cov}(Y, X)$；
2. **去常数、提系数、拆加号**：$\operatorname{Cov}(aX + b,\ cY + d) = ac \operatorname{Cov}(X, Y)$，更一般地

   $$
   \operatorname{Cov}\left(\sum_{i=1}^{m} a_i X_i,\ \sum_{j=1}^{n} b_j Y_j\right) = \sum_{i=1}^{m} \sum_{j=1}^{n} a_i b_j \operatorname{Cov}(X_i, Y_j);
   $$

3. **线性组合方差通式**：

   $$
   \operatorname{Var}\left(\sum_{i=1}^{n} a_i X_i + c\right) = \sum_{i=1}^{n} a_i^2 \operatorname{Var}(X_i) + 2 \sum_{1 \le i < j \le n} a_i a_j \operatorname{Cov}(X_i, X_j).
   $$

### 1.3 相关系数 $\rho_{XY}$：为什么它只度量“线性关系”

协方差有个致命缺陷：它带着量纲！如果把身高从“米”改成“厘米”（乘以 $100$），两个变量之间的真实耦合关系明明一丝没变，协方差却凭空暴涨了 $100$ 倍。为了消除量纲和尺度干扰，先把 $X, Y$ 各自标准化为 $X^* = \frac{X - EX}{\sigma_X},\ Y^* = \frac{Y - EY}{\sigma_Y}$（要求 $\sigma_X > 0, \sigma_Y > 0$），再算它们的协方差，就定义为**相关系数**（记作 $\rho_{XY}$ 或 $\operatorname{Corr}(X, Y)$）：

$$
\rho_{XY} = \operatorname{Corr}(X, Y) = \operatorname{Cov}(X^*, Y^*) = \frac{\operatorname{Cov}(X, Y)}{\sqrt{\operatorname{Var}(X)}\sqrt{\operatorname{Var}(Y)}}.
$$

**核心定理（施瓦茨不等式与完全线性判据）**：对任意方差有限且正的 $X, Y$，恒有 **$-1 \le \rho_{XY} \le 1$**；且 **$\lvert \rho_{XY} \rvert = 1$ 的充要条件是存在常数 $a \ne 0, b$ 使得 $P(Y = aX + b) = 1$**（其中 $a > 0$ 时 $\rho_{XY} = 1$，$a < 0$ 时 $\rho_{XY} = -1$）。

**三行搭桥证明（判别式法，顺带拿下真题必考的柯西-施瓦茨不等式 $\lvert E(UV) \rvert \le \sqrt{E(U^2)E(V^2)}$）**：
令中心化变量 $U = X - EX,\ V = Y - EY$。对任意实数 $t \in \mathbb{R}$，平方非负变量的期望恒非负，构造关于 $t$ 的一元二次函数：

$$
h(t) = E\bigl[(tU + V)^2\bigr] = E(U^2)\,t^2 + 2 E(UV)\,t + E(V^2) \ge 0, \qquad \forall t \in \mathbb{R}.
$$

开口向上（$E(U^2) = \sigma_X^2 > 0$）的抛物线恒大于等于 $0$，其判别式必须小于等于 $0$：

$$
\Delta = 4\bigl[E(UV)\bigr]^2 - 4 E(U^2) E(V^2) \le 0 \iff \bigl[\operatorname{Cov}(X, Y)\bigr]^2 \le \operatorname{Var}(X)\operatorname{Var}(Y) \iff \lvert \rho_{XY} \rvert \le 1!
$$

什么时候取等号 $\lvert \rho_{XY} \rvert = 1$（即 $\Delta = 0$）？当且仅当抛物线有唯一实根 $t_0 = -\frac{\operatorname{Cov}(X,Y)}{\sigma_X^2} \ne 0$ 使 $h(t_0) = E[(t_0 U + V)^2] = 0$。由于均值已为 $0$，平方期望为 $0$ 等价于几乎处处恒为 $0$，即 $P(t_0(X - EX) + (Y - EY) = 0) = 1 \iff P(Y = aX + b) = 1$（斜率 $a = -t_0 = \rho_{XY}\frac{\sigma_Y}{\sigma_X}$ 与 $\rho_{XY}$ 同号）！

### 1.4 独立 vs 不相关的终极辨析与经典反例

当 $\rho_{XY} = 0$（等价于 $\operatorname{Cov}(X, Y) = 0$，或 $E(XY) = E(X)E(Y)$，或 $\operatorname{Var}(X + Y) = \operatorname{Var}(X) + \operatorname{Var}(Y)$）时，称 $X$ 与 $Y$ **不相关**。请把下面这组单向箭头刻进脑海（2025 秋期末选择第 4 题刚考过！）：

- **若 $X$ 与 $Y$ 相互独立（且二阶矩存在）$\implies$ 必有 $E(XY) = EX \cdot EY \implies \operatorname{Cov}(X, Y) = 0$（一定不相关）**；因此“$\operatorname{Var}(X + Y) = \operatorname{Var}(X) + \operatorname{Var}(Y)$”是“$X, Y$ 相互独立”的**必要非充分条件**，同时是“$X, Y$ 不相关”的**充要条件**！
- **反过来，“不相关（$\rho_{XY} = 0$）”一般绝不能推出“相互独立”！** 因为 $\rho_{XY} = 0$ 仅仅说明 $X$ 和 $Y$ 之间没有**一次线性斜率趋势**，却完全挡不住剧烈的二次抛物线或圆周非线性绑定！
  - **必背反例一（抛物线完全函数绑定）**：设 $X \sim N(0, 1)$（或 $U(-1, 1)$ 等任意均值和三阶矩存在且对称的分布），令 **$Y = X^2$**。一方面，$Y$ 由 $X$ 百分之百确定，毫无独立性可言（例如 $P(Y > 1 \mid \lvert X \rvert < 0.5) = 0 \ne P(Y > 1)$）；另一方面，由奇函数对称性 $E(X) = 0$ 且 $E(XY) = E(X^3) = 0$，故 $\operatorname{Cov}(X, X^2) = 0 - 0 = 0$，严格不相关！
  - **必背反例二（圆周均匀）**：设 $\Theta \sim U(0, 2\pi)$，令 $X = \cos\Theta,\ Y = \sin\Theta$。两者被锁死在单位圆 $X^2 + Y^2 = 1$ 上，显然不独立；但 $E(X) = E(Y) = 0$，$E(XY) = \frac{1}{2\pi}\int_0^{2\pi} \frac{1}{2}\sin(2\theta)\,\mathrm{d}\theta = 0$，同样不相关！
- **两大例外特权家族**：① **二元正态分布** $(X, Y) \sim N(\mu_1, \mu_2, \sigma_1^2, \sigma_2^2, \rho)$ 下，不相关 $\iff \rho = 0 \iff$ 相互独立；② **两个均只取两个值的离散（0-1 型）随机变量**，不相关也等价于相互独立！

### 1.5 协方差矩阵 $\Sigma$ 与多元正态线性变换

对 $n$ 维列随机向量 $X = (X_1, \dots, X_n)^\top$，记均值向量 $\mu = E(X) = (EX_1, \dots, EX_n)^\top$，定义 $n \times n$ **协方差矩阵**为

$$
\Sigma = \operatorname{Cov}(X) = E\bigl[(X - \mu)(X - \mu)^\top\bigr] = \begin{pmatrix} \operatorname{Var}(X_1) & \operatorname{Cov}(X_1, X_2) & \cdots & \operatorname{Cov}(X_1, X_n) \\ \operatorname{Cov}(X_2, X_1) & \operatorname{Var}(X_2) & \cdots & \operatorname{Cov}(X_2, X_n) \\ \vdots & \vdots & \ddots & \vdots \\ \operatorname{Cov}(X_n, X_1) & \operatorname{Cov}(X_n, X_2) & \cdots & \operatorname{Var}(X_n) \end{pmatrix}.
$$

它有三条做矩阵大题必用的核心性质：

1. **对称且半正定（非负定）**：$\Sigma^\top = \Sigma$；且对任意实列向量 $\alpha \in \mathbb{R}^n$，二次型 $\alpha^\top \Sigma \alpha = \operatorname{Var}(\alpha^\top X) \ge 0$！
2. **仿射变换三明治公式**：对任意常数矩阵 $A_{m \times n}$ 与常向量 $b_{m \times 1}$，令 $Y = AX + b$，则 **$E(Y) = A\mu + b$**，且 **$\operatorname{Cov}(Y) = A \Sigma A^\top$**。
3. **多元正态线性不变性与独立性**：若 $X \sim N_n(\mu, \Sigma)$，则线性变换 **$Y = AX + b \sim N_m(A\mu + b,\ A \Sigma A^\top)$**！特别地，$X$ 的两个线性组合 $Y_1 = \alpha^\top X$ 与 $Y_2 = \beta^\top X$ 拼在一起仍是二元正态，因此 **$Y_1 \perp Y_2 \iff \operatorname{Cov}(Y_1, Y_2) = \alpha^\top \Sigma \beta = 0$**！

---

## 2. 条件分布、条件密度与分层生成模型

### 2.1 条件分布列与条件密度函数

回到开篇第二个问题：当观测到 $X = x$ 之后，$Y$ 的分布怎么更新？

- **离散型条件分布列**：当 $P(X = x_i) = p_{i\cdot} > 0$ 时，直接按条件概率重归一化第 $i$ 行：

  $$
  P(Y = y_j \mid X = x_i) = \frac{P(X = x_i,\ Y = y_j)}{P(X = x_i)} = \frac{p_{ij}}{p_{i\cdot}}, \qquad j = 1, 2, \dots
  $$

  **必考结论（独立泊松给定总和变二项，2024 秋期末第六大题）**：设 $X \sim P(\lambda_1),\ Y \sim P(\lambda_2)$ 独立，则 $X + Y \sim P(\lambda_1 + \lambda_2)$。在已知总和 $X + Y = n$ 的条件下，对 $k = 0, 1, \dots, n$：

  $$
  P(X = k \mid X + Y = n) = \frac{P(X = k)P(Y = n - k)}{P(X + Y = n)} = \frac{\frac{\lambda_1^k}{k!}e^{-\lambda_1} \cdot \frac{\lambda_2^{n-k}}{(n-k)!}e^{-\lambda_2}}{\frac{(\lambda_1 + \lambda_2)^n}{n!}e^{-(\lambda_1 + \lambda_2)}} = \binom{n}{k}\left(\frac{\lambda_1}{\lambda_1 + \lambda_2}\right)^k \left(\frac{\lambda_2}{\lambda_1 + \lambda_2}\right)^{n-k},
  $$

  即 **$X \mid (X + Y = n) \sim b\left(n,\ \frac{\lambda_1}{\lambda_1 + \lambda_2}\right)$**！知道全天共来了 $n$ 位顾客后，每一位来自一号门还是二号门，就等价于成功率按流量占比分配的二项分布。
- **连续型条件概率密度**：连续变量单点概率 $P(X = x) = 0$ 不能直接作分母，但用小邻域极限 $\lim_{\varepsilon \to 0^+} P(Y \le y \mid x < X \le x + \varepsilon)$ 上下同除 $\varepsilon$，自然导出当边际密度 $f_X(x) > 0$ 时的**条件密度函数**：

  $$
  f_{Y \mid X}(y \mid x) = \frac{f(x, y)}{f_X(x)}, \qquad F_{Y \mid X}(y \mid x) = \int_{-\infty}^{y} f_{Y \mid X}(v \mid x)\,\mathrm{d}v.
  $$

  **几何直觉**：沿着竖直平面 $X = x$ 一刀切开联合密度曲面 $z = f(x, y)$，得到一条截面曲线；这条截面曲线下的面积是 $f_X(x)$，除以 $f_X(x)$ 就是把截面曲线的面积重新放大/缩小归一化为 $1$！因此写 $f_{Y \mid X}(y \mid x)$ 时，**不仅要把式子相除，还必须写清固定该 $x$ 时 $y$ 的截面支撑集范围**！
  例如在三角形区域 $0 < y < x < 1$ 上 $f(x, y) = 3x$：积出 $f_X(x) = \int_0^x 3x\,\mathrm{d}y = 3x^2\ (0 < x < 1)$，相除得

  $$
  f_{Y \mid X}(y \mid x) = \frac{3x}{3x^2} = \frac{1}{x}, \qquad 0 < y < x!
  $$

  看清这个范围 $0 < y < x$——给定 $X = x$ 后，$Y$ 根本不是一团乱麻，而是服从区间 $(0, x)$ 上的**均匀分布 $U(0, x)$**，连积分都不用算就看出条件均值是中点 $E(Y \mid X = x) = \frac{x}{2}$！

  再回到第 7 讲二元正态的配方分解式 $f(x, y) = f_X(x) \cdot (\text{右边大括号})$，两边除以 $f_X(x)$，一秒读出**二元正态的条件分布仍是正态**：

  $$
  Y \mid (X = x) \sim N\left(\mu_2 + \rho \frac{\sigma_2}{\sigma_1}(x - \mu_1),\ (1 - \rho^2)\sigma_2^2\right).
  $$

  （条件均值是关于 $x$ 的线性回归直线，条件方差缩小为原来的 $(1 - \rho^2)$ 倍！）

### 2.2 分层模型反求联合与无条件分布（连续版全概率公式）

把条件密度公式倒过来乘过去，就是连续与混合场景下威力无穷的**分层乘法与连续全概率公式**：

$$
f(x, y) = f_X(x) f_{Y \mid X}(y \mid x), \qquad f_Y(y) = \int_{-\infty}^{+\infty} f_X(x) f_{Y \mid X}(y \mid x)\,\mathrm{d}x.
$$

离散与混合分层同理：$P(Y = k) = \sum_{n} P(X = n) P(Y = k \mid X = n)$ 或 $\int f_X(x) P(Y = k \mid X = x)\,\mathrm{d}x$。
比如韦卫课件例 3.5.3（**泊松客流稀疏化定理**）：一段时间内进店顾客总数 $X \sim P(\lambda)$，每位顾客独立以概率 $p$ 购买商品，则在给定进店 $X = n$ 人的条件下，实际购买人数 $Y \mid (X = n) \sim b(n, p)$（$n \ge k$）。求实际购买人数 $Y$ 的无条件分布：

$$
\begin{aligned}
P(Y = k) &= \sum_{n=k}^{\infty} P(X = n) P(Y = k \mid X = n) = \sum_{n=k}^{\infty} \frac{\lambda^n}{n!} e^{-\lambda} \binom{n}{k} p^k (1 - p)^{n - k} \\
&= \frac{(\lambda p)^k}{k!} e^{-\lambda} \sum_{n=k}^{\infty} \frac{[\lambda(1 - p)]^{n - k}}{(n - k)!} = \frac{(\lambda p)^k}{k!} e^{-\lambda} \cdot e^{\lambda(1 - p)} = \frac{(\lambda p)^k}{k!} e^{-\lambda p}, \qquad k = 0, 1, \dots
\end{aligned}
$$

经过概率 $p$ 独立筛过一遍后，购买人数 $Y$ 依然严格服从泊松分布 **$P(\lambda p)$**！（而且未购买人数 $X - Y \sim P(\lambda(1 - p))$，且买与不买两组人数居然**相互独立**！）

---

## 3. 重期望公式（全期望定律）与全方差公式

### 3.1 分清“普通函数 $g(x)$”与“随机变量 $E(Y \mid X)$”

给定 $X = x$ 时，按条件分布算出的期望是一个依赖于实数 $x$ 的确定性函数：

$$
g(x) = E(Y \mid X = x) = \begin{cases} \displaystyle\sum_{j} y_j P(Y = y_j \mid X = x), & \text{离散场合}, \\[10pt] \displaystyle\int_{-\infty}^{+\infty} y f_{Y \mid X}(y \mid x)\,\mathrm{d}y, & \text{连续场合}. \end{cases}
$$

在试验开始前，$X$ 会开出哪个数还没定，把随机变量 $X$ 代进函数 $g(\cdot)$ 里得到的 **$g(X) = E(Y \mid X)$ 就是一个名副其实的随机变量（它是 $X$ 的函数，不再含 $Y$！）**。

对这个随机变量 $E(Y \mid X)$ 再求一次关于 $X$ 的期望，就得到全书最好用的降维公式——**重期望公式（全期望定律 / 塔式法则）**：

$$
E(Y) = E\bigl[E(Y \mid X)\bigr] = \begin{cases} \displaystyle\sum_{i} E(Y \mid X = x_i) P(X = x_i), \\[10pt] \displaystyle\int_{-\infty}^{+\infty} E(Y \mid X = x) f_X(x)\,\mathrm{d}x. \end{cases}
$$

（连续型两行即证：$E[E(Y\mid X)] = \int_{-\infty}^{+\infty} \left[\int_{-\infty}^{+\infty} y \frac{f(x,y)}{f_X(x)}\,\mathrm{d}y\right] f_X(x)\,\mathrm{d}x = \iint y f(x,y)\,\mathrm{d}y\,\mathrm{d}x = E(Y)$。）
更一般地，给定 $X = x$ 时任何只含 $X$ 的项 $h(X)$ 都相当于已知常数可以直接提到条件期望外面（“已知项抽出性质”）：$E[h(X)Y \mid X] = h(X)E(Y \mid X)$，再套全期望即得 **$E[h(X)Y] = E\bigl[h(X)E(Y \mid X)\bigr]$**。

### 3.2 全方差公式（Eve's Law）

同理，定义条件方差 $\operatorname{Var}(Y \mid X) = E\bigl[(Y - E(Y \mid X))^2 \mid X\bigr] = E(Y^2 \mid X) - [E(Y \mid X)]^2$（这也是 $X$ 的随机函数！）。要算无条件总方差 $\operatorname{Var}(Y)$，千万别漏项，它遵循对称优美的 **EV + VE 全方差公式**：

$$
\operatorname{Var}(Y) = E\bigl[\operatorname{Var}(Y \mid X)\bigr] + \operatorname{Var}\bigl(E(Y \mid X)\bigr).
$$

**三行看穿为什么是两项相加**：把 $Y - EY$ 拆成“组内偏差 $\bigl(Y - E(Y\mid X)\bigr)$”加上“组均值偏差 $\bigl(E(Y\mid X) - EY\bigr)$”：

- 第一项平方的期望：$E\bigl[(Y - E(Y\mid X))^2\bigr] = E\Bigl[E\bigl[(Y - E(Y\mid X))^2 \mid X\bigr]\Bigr] = E[\operatorname{Var}(Y \mid X)]$（**组内平均波动**）；
- 第二项平方的期望：$E\bigl[(E(Y\mid X) - E[E(Y\mid X)])^2\bigr] = \operatorname{Var}(E(Y \mid X))$（**组间中心波动**）；
- 交叉项期望：给定 $X$ 时第二项 $h(X) = E(Y\mid X) - EY$ 是已知项抽出，而 $E[Y - E(Y\mid X) \mid X] = E(Y\mid X) - E(Y\mid X) = 0$，交叉项恒等于 $0$！

### 3.3 两大王牌实战：随机个数求和 $S_N$ 与状态重置递归期望

1. **随机个独立同分布变量之和（复合随机过程，2024 秋 & 2025 秋作业必做题）**：
   设 $X_1, X_2, \dots$ 独立同分布（记 $E(X_1) = \mu,\ \operatorname{Var}(X_1) = \sigma^2$），非负整数值随机变量 $N$ 与序列 $\{X_i\}$ 相互独立（如一天进店人数 $N$ 是随机的，第 $i$ 人的消费额为 $X_i$），求总金额 $S_N = \sum_{i=1}^{N} X_i$（约定 $S_0 = 0$）的期望与方差。
   对随机个数 $N$ 取条件！当给定 $N = n$ 时，由 $N$ 与 $\{X_i\}$ 独立：

   $$
   E(S_N \mid N = n) = E\left(\sum_{i=1}^{n} X_i\right) = n \mu \implies E(S_N \mid N) = \mu N,
   $$

   $$
   \operatorname{Var}(S_N \mid N = n) = \operatorname{Var}\left(\sum_{i=1}^{n} X_i\right) = n \sigma^2 \implies \operatorname{Var}(S_N \mid N) = \sigma^2 N.
   $$

   直接套全期望与全方差公式，两行搞定：

   $$
   E(S_N) = E(\mu N) = E(N) E(X_1),
   $$

   $$
   \operatorname{Var}(S_N) = E(\sigma^2 N) + \operatorname{Var}(\mu N) = E(N)\operatorname{Var}(X_1) + \operatorname{Var}(N)\bigl[E(X_1)\bigr]^2!
   $$

   （很多同学猜方差只写前一项 $E(N)\operatorname{Var}(X_1)$，忘了即使每个人固定花 $\mu$ 元毫无波动（$\sigma^2 = 0$），只要进店人数 $N$ 在波动，总营业额照样有方差 $\mu^2 \operatorname{Var}(N)$！）

2. **矿工逃生递归期望（韦卫课件例 3.5.7）**：
   矿工被困在有 3 扇门的井底：选门 1 走 $3$ 小时到达地面安全区；选门 2 走 $5$ 小时绕一圈回到原井底；选门 3 走 $7$ 小时也绕回原井底。假设矿工没有记忆，每次都在 3 扇门中等可能（各 $1/3$）盲选一扇，求他平均需要多少小时脱险？
   正面写无穷几何树会绕晕，改设逃生总耗时为 $T$，以**第一次选哪扇门 $X \in \{1, 2, 3\}$** 为条件套全期望：
   - 选门 1：$E(T \mid X = 1) = 3$；
   - 选门 2：白走 $5$ 小时回到井底，从那一刻起面临的局面与最初一模一样，剩余期望耗时仍是 $E(T)$！故 $E(T \mid X = 2) = 5 + E(T)$；
   - 选门 3：同理 $E(T \mid X = 3) = 7 + E(T)$。

   列出全期望一元一次方程：

   $$
   E(T) = \frac{1}{3} \times 3 + \frac{1}{3}\bigl[5 + E(T)\bigr] + \frac{1}{3}\bigl[7 + E(T)\bigr] = 5 + \frac{2}{3} E(T) \implies \frac{1}{3} E(T) = 5 \implies E(T) = 15 \text{（小时）}.
   $$

**思考与小练**：（2023 秋期末第五大题）设二维随机变量 $(X, Y) \sim N(0, 0, 1, 1, \rho)$（即两个标准正态，相关系数为 $\rho$）。（1）求 $E[\max(X, Y)]$（提示：千万别去对不独立的二元正态硬积 $\max$，善用代数恒等式 $\max(x, y) = \frac{1}{2}(x + y + \lvert x - y \rvert)$！）；（2）求 $X - Y$ 与 $XY$ 的协方差及相关系数。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第（1）问用 $\max(X, Y) = \frac{1}{2}(X + Y + \lvert X - Y \rvert)$ 把二维极值直接降维成一维正态变量 $D = X - Y \sim N(0, 2(1 - \rho))$ 的绝对值期望；第（2）问展开协方差后观察 $(X, Y)$ 与 $(Y, X)$ 的完全对称性！

**完整解答**：

1. **求 $E[\max(X, Y)]$**：
   由恒等式 $\max(X, Y) = \frac{1}{2}(X + Y + \lvert X - Y \rvert)$ 及 $EX = EY = 0$，有 $E[\max(X, Y)] = \frac{1}{2} E\lvert X - Y \rvert$。
   因为 $(X, Y)$ 服从二元正态，线性组合 $D = X - Y$ 仍服从一维正态，其均值为 $0$，方差为

   $$
   \sigma_D^2 = \operatorname{Var}(X - Y) = \operatorname{Var}(X) + \operatorname{Var}(Y) - 2\operatorname{Cov}(X, Y) = 1 + 1 - 2\rho = 2(1 - \rho).
   $$

   对零均值正态 $D \sim N(0, \sigma_D^2)$（当 $\rho = 1$ 时 $D = 0$ 公式仍成立），第 5 讲/真题已算熟绝对一阶矩 $E\lvert D \rvert = \sqrt{\frac{2}{\pi}} \sigma_D$（即 $2\int_0^{+\infty} \frac{u}{\sqrt{2\pi}\sigma_D} e^{-u^2/(2\sigma_D^2)}\,\mathrm{d}u = \sqrt{\frac{2}{\pi}}\sigma_D$）。代回立得：

   $$
   E[\max(X, Y)] = \frac{1}{2} \sqrt{\frac{2}{\pi}} \sqrt{2(1 - \rho)} = \sqrt{\frac{1 - \rho}{\pi}}.
   $$

2. **求 $\operatorname{Cov}(X - Y,\ XY)$ 与相关系数**：
   因为 $E(X - Y) = EX - EY = 0$，按定义：

   $$
   \operatorname{Cov}(X - Y,\ XY) = E\bigl[(X - Y)XY\bigr] - 0 \cdot E(XY) = E(X^2 Y) - E(Y^2 X).
   $$

   由于 $(X, Y) \sim N(0, 0, 1, 1, \rho)$ 的联合密度关于互换 $x$ 与 $y$ 完全对称，$(X, Y)$ 与 $(Y, X)$ 同分布，必有 $E(X^2 Y) = E(Y^2 X)$（事实上中心二元正态一切三阶混合矩均为 $0$）！因此

   $$
   \operatorname{Cov}(X - Y,\ XY) = 0, \qquad \operatorname{Corr}(X - Y,\ XY) = 0\ (\text{当 } \lvert \rho \rvert < 1 \text{ 分母非零时}).
   $$

**易错提醒**：记住这对黄金恒等式 $\max(X, Y) = \frac{X + Y + \lvert X - Y \rvert}{2}$ 与 $\min(X, Y) = \frac{X + Y - \lvert X - Y \rvert}{2}$，遇到二元正态求极值期望时能救命！

</details>

**思考与小练**：（2024 秋期末第八大题）设三维正态随机向量 $X = (X_1, X_2, X_3)^\top \sim N_3(\mu, \Sigma)$，其中

$$
\mu = \begin{pmatrix} 2 \\ -3 \\ 1 \end{pmatrix}, \qquad \Sigma = \begin{pmatrix} 1 & 1 & 1 \\ 1 & 2 & 2 \\ 1 & 2 & 3 \end{pmatrix}.
$$

（1）求线性组合 $Y_1 = 2X_1 - X_2 + 3X_3$ 的精确分布；（2）求常数 $a, b$ 满足的条件，使得 $X_3$ 与 $X_3 + aX_1 + bX_2$ 相互独立。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：（1）行向量 $\alpha = (2, -1, 3)$，直接算矩阵乘法 $Y_1 \sim N(\alpha \mu,\ \alpha \Sigma \alpha^\top)$；（2）多元正态的任意两个线性组合拼成二元正态，因此它们**相互独立当且仅当协方差等于 $0$**！

**完整解答**：

1. **求 $2X_1 - X_2 + 3X_3$ 的分布**：
   记 $\alpha = (2, -1, 3)$，则 $Y_1 = \alpha X$ 仍服从一维正态分布：

   $$
   E(Y_1) = \alpha \mu = 2 \times 2 + (-1) \times (-3) + 3 \times 1 = 4 + 3 + 3 = 10,
   $$

   $$
   \operatorname{Var}(Y_1) = \alpha \Sigma \alpha^\top = (2, -1, 3) \begin{pmatrix} 1 & 1 & 1 \\ 1 & 2 & 2 \\ 1 & 2 & 3 \end{pmatrix} \begin{pmatrix} 2 \\ -1 \\ 3 \end{pmatrix} = (4, 6, 9) \begin{pmatrix} 2 \\ -1 \\ 3 \end{pmatrix} = 8 - 6 + 27 = 29.
   $$

   故 $2X_1 - X_2 + 3X_3 \sim N(10, 29)$。

2. **定参数使两线性组合独立**：
   令 $W_1 = X_3,\ W_2 = aX_1 + bX_2 + X_3$。由于 $(W_1, W_2)^\top = \begin{pmatrix} 0 & 0 & 1 \\ a & b & 1 \end{pmatrix} X$ 服从二元正态分布，$W_1 \perp W_2 \iff \operatorname{Cov}(W_1, W_2) = 0$。从矩阵 $\Sigma$ 第 3 行读出 $\operatorname{Cov}(X_3, X_1) = 1,\ \operatorname{Cov}(X_3, X_2) = 2,\ \operatorname{Var}(X_3) = 3$，展开双线性协方差：

   $$
   \operatorname{Cov}(X_3,\ aX_1 + bX_2 + X_3) = a \operatorname{Cov}(X_3, X_1) + b \operatorname{Cov}(X_3, X_2) + \operatorname{Var}(X_3) = a + 2b + 3 = 0.
   $$

   故对满足 **$a + 2b + 3 = 0$** 的任意实常数 $a, b$，都有 $X_3$ 与 $X_3 + aX_1 + bX_2$ 相互独立。

**易错提醒**：做第（2）问时一定要在卷面上写明那句关键桥梁：“因为 $X$ 服从三维正态，故 $(W_1, W_2)^\top$ 服从二元正态，从而独立与不相关等价”——没有多元正态前提，协方差为 $0$ 是推不出独立的，这句理由通常占 2 分步骤分！

</details>

**思考与小练**：（2024 秋期末第七大题：分层模型结合二维变换）设随机变量 $X$ 服从区间 $(1, 2)$ 上的均匀分布；在给定 $X = x$ 的条件下，随机变量 $Y$ 的条件分布是率参数为 $x$ 的指数分布 $\operatorname{Exp}(x)$。试写出 $(X, Y)$ 的联合概率密度，并证明乘积 $U = XY$ 服从参数为 $1$ 的指数分布 $\operatorname{Exp}(1)$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先用分层乘法 $f(x, y) = f_X(x) f_{Y \mid X}(y \mid x)$ 写出联合密度与支撑域 $\{1 < x < 2,\ y > 0\}$，再用增补变量法（配 $V = X$）或条件概率缩放性质直接证出结论。

**完整解答**：

1. **写联合密度**：
   已知 $f_X(x) = 1\ (1 < x < 2)$；给定 $X = x \in (1, 2)$ 时，$f_{Y \mid X}(y \mid x) = x e^{-xy}\ (y > 0)$。相乘得联合密度：

   $$
   f(x, y) = f_X(x) f_{Y \mid X}(y \mid x) = \begin{cases} x e^{-xy}, & 1 < x < 2,\ y > 0, \\ 0, & \text{其他}. \end{cases}
   $$

2. **证明 $U = XY \sim \operatorname{Exp}(1)$**：
   - **方法一（标准增补变量雅可比法）**：令 $U = XY,\ V = X$，则反变换为 $x = v,\ y = \frac{u}{v}$，支撑域变为矩形 $\{1 < v < 2,\ u > 0\}$。雅可比行列式为

     $$
     J = \begin{vmatrix} 0 & 1 \\[6pt] \dfrac{1}{v} & -\dfrac{u}{v^2} \end{vmatrix} = -\frac{1}{v} \implies \lvert J \rvert = \frac{1}{v}.
     $$

     于是联合密度为 $f_{U, V}(u, v) = v e^{-v \cdot (u/v)} \cdot \frac{1}{v} = e^{-u}\ (1 < v < 2,\ u > 0)$！对 $v$ 在 $(1, 2)$ 上积分求边际：

     $$
     f_U(u) = \int_{1}^{2} e^{-u}\,\mathrm{d}v = e^{-u}, \qquad u > 0 \quad (u \le 0 \text{ 时为 } 0),
     $$

     即 $XY \sim \operatorname{Exp}(1)$（甚至还顺带发现 $XY$ 与 $X$ 居然相互独立！）。
   - **方法二（条件分布缩放一眼看穿法）**：在给定 $X = x$ 条件下，$Y \mid (X = x) \sim \operatorname{Exp}(x)$，由第 6 讲指数缩放性质，$xY \mid (X = x) \sim \operatorname{Exp}(1)$，这个条件分布完全不依赖于具体的 $x$ 值！用连续全概率公式对 $x$ 积分：$F_{XY}(u) = \int_1^2 P(xY \le u \mid X = x) f_X(x)\,\mathrm{d}x = \int_1^2 (1 - e^{-u}) \cdot 1\,\mathrm{d}x = 1 - e^{-u}\ (u > 0)$，一秒得证！

**易错提醒**：只要条件分布 $g(X, Y) \mid (X = x)$ 化简后与 $x$ 无关，那么不仅无条件分布就是该分布，而且 $g(X, Y)$ 与 $X$ 必定相互独立——这是分层模型里非常优雅的通性。

</details>

**思考与小练**：（综合韦卫课件例 3.5.8 与 2025 秋第 12 次作业）（1）口袋中有编号为 $1, 2, \dots, n$ 的 $n$ 个球，每次等可能任取一球：若取到 $1$ 号球则得 $1$ 分并**停止摸球**；若取到 $k$ 号球（$k \ge 2$）则得 $k$ 分，将球**放回口袋**继续重摸。求最终获得的总分数 $S$ 的数学期望 $E(S)$。（2）某保险公司一天接到的理赔报案次数 $N \sim P(\lambda)$，每笔报案的赔付金额 $X_i$（万元）相互独立且与 $N$ 独立，均服从率参数为 $\frac{1}{2}$ 的指数分布 $\operatorname{Exp}(1/2)$，求该公司一天总赔付额 $Y = \sum_{i=1}^N X_i$ 的期望与方差。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第（1）问同矿工逃生模型，以第一次摸到的球号 $X \in \{1, 2, \dots, n\}$ 取条件列递归方程；第（2）问认准 $\operatorname{Exp}(1/2)$ 的均值是 $2$、方差是 $4$，套随机和 $S_N$ 的全期望与全方差公式。

**完整解答**：

1. **循环摸球总得分期望**：
   设第 1 次摸到的球号为 $X$，则 $P(X = k) = \frac{1}{n}\ (k = 1, \dots, n)$。
   - 若 $X = 1$，得 $1$ 分立刻结束，$E(S \mid X = 1) = 1$；
   - 若 $X = k\ (k \ge 2)$，先拿走 $k$ 分，球放回后口袋恢复原状，后续期望得分依然是 $E(S)$，故 $E(S \mid X = k) = k + E(S)$。

   由全期望公式（因为总次数服从几何分布 $Ge(1/n)$，单次得分有界，$E(S) < \infty$ 确实存在）：

   $$
   E(S) = \frac{1}{n} \cdot 1 + \sum_{k=2}^{n} \frac{1}{n}\bigl[k + E(S)\bigr] = \frac{1}{n} \sum_{k=1}^{n} k + \frac{n - 1}{n} E(S).
   $$

   移项消去 $\frac{n-1}{n} E(S)$ 得 $\frac{1}{n} E(S) = \frac{1}{n} \cdot \frac{n(n + 1)}{2}$，两边乘 $n$ 立得 **$E(S) = \frac{n(n + 1)}{2}$**！（神奇吧：平均总得分竟然恰好等于把 $1$ 到 $n$ 所有球号加起来的总和！）

2. **复合泊松理赔总期望与总方差**：
   已知 $N \sim P(\lambda)$，故 $E(N) = \lambda,\ \operatorname{Var}(N) = \lambda$；单笔赔付 $X_i \sim \operatorname{Exp}(1/2)$，故 $E(X_1) = \frac{1}{1/2} = 2$，$\operatorname{Var}(X_1) = \frac{1}{(1/2)^2} = 4$。代入随机和公式：

   $$
   E(Y) = E(N) E(X_1) = 2\lambda,
   $$

   $$
   \operatorname{Var}(Y) = E(N)\operatorname{Var}(X_1) + \operatorname{Var}(N)\bigl[E(X_1)\bigr]^2 = \lambda \times 4 + \lambda \times 2^2 = 8\lambda.
   $$

**易错提醒**：在列递归期望方程 $E(S) = \cdots + \frac{n-1}{n}E(S)$ 时，背后默认了 $E(S) < +\infty$（否则 $\infty = c + \infty$ 不能移项相减）；只要每次有正常数概率 $p > 0$ 终止且单步收益期望有限，由随机和公式知总期望必有限，可放心移项求解。

</details>
