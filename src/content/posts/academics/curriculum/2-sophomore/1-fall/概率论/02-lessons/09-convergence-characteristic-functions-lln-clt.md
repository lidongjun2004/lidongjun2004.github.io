---
title: "第 10 讲 · 随机变量收敛性、特征函数与极限定理"
description: "厘清依概率收敛、依分布收敛与几乎处处收敛的强弱关系与反例，精通特征函数求矩与唯一性定理，打通四大数定律与中心极限定理正态近似应用"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

学到这里，前九讲处理的都是单个随机变量或固定两三个随机变量。可一旦把试验独立重复 $n$ 次，考察无穷序列 $X_1, X_2, \dots, X_n, \dots$ 的累加和 $S_n = \sum_{i=1}^n X_i$ 与算术平均 $\overline{X}_n = \frac{1}{n} S_n$，两个困扰了数学家两百年的根本问题就浮出水面：

1. **为什么长期平均会抹平随机波动？** 掷硬币一万次，正面频率为什么几乎铁定贴在 $0.5$ 附近？（**大数定律**）
2. **为什么万千不同分布相加都会长成正态钟形曲线？** 一家蛋糕店每天卖出 300 只单价离散跳变的蛋糕，全天总营业额为什么能直接查正态分布表算概率？（**中心极限定理**）

如果硬靠第 8 讲的卷积公式去算 300 个变量的和，你要做 299 重积分，人力根本无法企及。这一讲先定义清楚“一列随机变量趋近于极限”到底是什么意思，再引入把多重卷积瞬间变成普通乘法的傅里叶利器——**特征函数**，一鼓作气证透两大极限定理并拿下期末压轴应用题。

## 1. 随机变量序列的三种收敛性与反例图谱

微积分里一列实数 $a_n \to a$ 只有一种含义；但随机变量 $X_n(\omega)$ 既是样本点 $\omega$ 的函数，又带着概率测度 $P$ 和分布函数 $F_{X_n}(x)$。从不同层面衡量“$X_n$ 靠近 $X$”，会产生强弱截然不同的收敛概念。

### 1.1 依概率收敛 $X_n \xrightarrow{P} X$（大数定律的语言）

设 $\{X_n\}$ 与 $X$ 定义在同一概率空间上。若对**任意给定的正数 $\varepsilon > 0$**，偏差超出容忍带宽 $\varepsilon$ 的概率随着 $n \to \infty$ 趋于零：

$$
\lim_{n \to \infty} P(\lvert X_n - X \rvert \ge \varepsilon) = 0 \iff \lim_{n \to \infty} P(\lvert X_n - X \rvert < \varepsilon) = 1,
$$

则称序列 $\{X_n\}$ **依概率收敛**于 $X$，记作 $X_n \xrightarrow{P} X$。

理解依概率收敛要抓住三点实战工具：

1. **四则运算与连续函数保持性**：若 $X_n \xrightarrow{P} X,\ Y_n \xrightarrow{P} Y$，则 $X_n \pm Y_n \xrightarrow{P} X \pm Y$，$X_n Y_n \xrightarrow{P} XY$（特别地当极限是常数 $a, b$ 且 $b \ne 0$ 时，$X_n / Y_n \xrightarrow{P} a / b$）；对任意连续函数 $g(\cdot)$，有 **$g(X_n) \xrightarrow{P} g(X)$**（连续映射定理）。例如证出了样本均值 $\overline{X}_n \xrightarrow{P} \mu$ 和二阶样本矩 $\frac{1}{n}\sum X_i^2 \xrightarrow{P} \sigma^2 + \mu^2$，立刻推出样本方差 $S_n^2 = \frac{1}{n}\sum X_i^2 - (\overline{X}_n)^2 \xrightarrow{P} \sigma^2$（2024 秋第 8 次作业原题）！
2. **有界期望等价判据（2024 秋作业必考证明）**：$X_n \xrightarrow{P} X$ 的充要条件是

   $$
   \lim_{n \to \infty} E\left(\frac{\lvert X_n - X \rvert}{1 + \lvert X_n - X \rvert}\right) = 0.
   $$

   （因为函数 $u \mapsto \frac{u}{1 + u}$ 在 $[0, +\infty)$ 上严格递增且有界 $< 1$：反向由马尔可夫不等式 $P(\lvert X_n - X \rvert \ge \varepsilon) = P\left(\frac{\lvert X_n-X \rvert}{1+\lvert X_n-X \rvert} \ge \frac{\varepsilon}{1+\varepsilon}\right) \le \frac{1+\varepsilon}{\varepsilon} E[\cdots] \to 0$ 立得；正向把积分拆成 $\lvert X_n - X \rvert < \varepsilon$（被积函数 $< \varepsilon$）和 $\ge \varepsilon$（被积函数 $< 1$）两块，期望不超过 $\varepsilon + P(\lvert X_n - X \rvert \ge \varepsilon)$，先令 $n \to \infty$ 再利用 $\varepsilon$ 任意小即得。）
3. **重磅反例警报：依概率收敛推不出数学期望收敛（$X_n \xrightarrow{P} 0 \not\Rightarrow E(X_n) \to 0$）！**
   看 2025 秋第 13 次作业第 8 题：设 $X_n$ 以 $1 - \frac{1}{n}$ 的概率取 $0$，以 $\frac{1}{n}$ 的极小概率取巨额数值 $n$。
   - 对任意 $\varepsilon > 0$，只要 $n > \varepsilon$，$P(\lvert X_n - 0 \rvert \ge \varepsilon) = P(X_n = n) = \frac{1}{n} \to 0$，故严格满足 **$X_n \xrightarrow{P} 0$**；
   - 然而算每一步的期望：$E(X_n) = 0 \times \left(1 - \frac{1}{n}\right) + n \times \frac{1}{n} \equiv 1 \not\to 0$！（概率虽然缩向 $0$，但取值同步膨胀到 $n$，乘积力矩不衰减。反过来，若已知**均方收敛** $E[(X_n - X)^2] \to 0$，由马尔可夫不等式 $P(\lvert X_n - X \rvert \ge \varepsilon) \le \frac{E[(X_n - X)^2]}{\varepsilon^2} \to 0$，则**必定能推出 $X_n \xrightarrow{P} X$**！）

### 1.2 依分布收敛 $X_n \xrightarrow{d} X$（中心极限定理的语言）

设 $X_n$ 与 $X$ 的分布函数分别为 $F_n(x)$ 与 $F(x)$。若在极限分布函数 **$F(x)$ 的每一个连续点 $x$** 上，都有

$$
\lim_{n \to \infty} F_n(x) = F(x),
$$

则称分布函数列 $\{F_n\}$ **弱收敛**于 $F$，相应称随机变量序列 $\{X_n\}$ **依分布收敛**（或按分布收敛）于 $X$，记作 $X_n \xrightarrow{d} X$（茆诗松教材与韦卫课件常记作 $X_n \xrightarrow{L} X$）。

**为什么定义里非要加上“在 $F(x)$ 的连续点上”，要求处处收敛不行吗？**
看一个最简单的确定性数列：令 $X_n \equiv \frac{1}{n}$，$X \equiv 0$。白痴都看得出来 $\frac{1}{n}$ 收敛到 $0$！可一旦写出它们的退化分布函数：$F_n(x) = \mathbf{1}_{\{x \ge 1/n\}}$，$F(x) = \mathbf{1}_{\{x \ge 0\}}$。在 $x < 0$ 处 $0 \to 0$，在 $x > 0$ 处（当 $n > 1/x$ 时）$1 \to 1$，**唯独在跳点 $x = 0$ 处**，$F_n(0) = P\left(\frac{1}{n} \le 0\right) \equiv 0$，而 $F(0) = P(0 \le 0) = 1$！如果在间断点也强求收敛，连 $\frac{1}{n} \to 0$ 这种天经地义的收敛都会被开除出局。因此在间断点处免检，只看连续点是唯一合理的定义。

### 1.3 几乎处处收敛 $X_n \xrightarrow{\text{a.s.}} X$ 与强弱关系全景

还有一种更强的轨道级收敛：若使得实数列 $\lim_{n \to \infty} X_n(\omega) = X(\omega)$ 收敛的样本点集合概率等于 $1$，即

$$
P\bigl(\{\omega \in \Omega \colon \lim_{n \to \infty} X_n(\omega) = X(\omega)\}\bigr) = 1,
$$

则称 $X_n$ **几乎处处收敛**（或以概率 $1$ 收敛，用于强大数定律）于 $X$，记作 $X_n \xrightarrow{\text{a.s.}} X$。

把这几种收敛排成一条严密的逻辑链，记住**正向推导**与**反向不成立的标准反例**：

$$
X_n \xrightarrow{\text{a.s.}} X \implies X_n \xrightarrow{P} X \implies X_n \xrightarrow{d} X; \qquad \text{且 } E\bigl[(X_n - X)^2\bigr] \to 0 \implies X_n \xrightarrow{P} X.
$$

- **唯一能反向打通的特例（定理 4.1.3，高频考点！）**：当极限是一个退化**常数 $c$** 时，**依分布收敛与依概率收敛完全等价**：

  $$
  X_n \xrightarrow{d} c \iff X_n \xrightarrow{P} c!
  $$

  （因为常数 $c$ 的分布函数 $F_c(x) = \mathbf{1}_{\{x \ge c\}}$ 除 $c$ 外处处连续，故 $P(\lvert X_n - c \rvert \ge \varepsilon) \le P(X_n \le c - \varepsilon) + P(X_n > c + \varepsilon/2) = F_n(c - \varepsilon) + [1 - F_n(c + \varepsilon/2)] \to 0 + (1 - 1) = 0$！）
- **反例一（极限非常数时，$X_n \xrightarrow{d} X \not\Rightarrow X_n \xrightarrow{P} X$）**：取 $X \sim N(0, 1)$，令 $X_n = -X\ (\forall n)$。因为 $-X$ 与 $X$ 同服从 $N(0, 1)$，分布函数一模一样，天然 $X_n \xrightarrow{d} X$；但两者在每个样本点上背道而驰，$P(\lvert X_n - X \rvert \ge 1) = P(2\lvert X \rvert \ge 1) = P(\lvert X \rvert \ge 0.5) > 0$ 根本不趋于 $0$！记住：**依分布收敛只管分布长相接近，甚至不要求 $X_n$ 和 $X$ 定义在同一个样本空间上**。
- **反例二（$X_n \xrightarrow{P} 0 \not\Rightarrow X_n \xrightarrow{\text{a.s.}} 0$，滑块扫描反例）**：在 $\Omega = [0, 1]$ 均匀分布上，构造一列宽度递减但循环往复扫满 $[0, 1]$ 的小区间：$I_1 = [0, 1]$；$I_2 = [0, 1/2],\ I_3 = [1/2, 1]$；$I_4 = [0, 1/3],\ I_5 = [1/3, 2/3],\ I_6 = [2/3, 1]$……令 $X_n(\omega) = \mathbf{1}_{I_n}(\omega)$。第 $n$ 个区间的长度趋于 $0$，故 $P(X_n = 1) \to 0$，严格依概率收敛 $X_n \xrightarrow{P} 0$；但固定 $[0, 1]$ 里**任何一个点 $\omega$**，每一轮全扫描都会踩中它一次、又离开它，数列 $X_n(\omega)$ 永远含无穷多个 $1$ 和无穷多个 $0$，处处不收敛，$P(X_n \to 0) = 0 \ne 1$！
- **斯卢茨基（Slutsky）混合运算定理**（做统计渐近题神器）：若 $X_n \xrightarrow{d} X$ 且 **$Y_n \xrightarrow{P} c$（其中一个必须收敛到常数 $c$！）**，则 $X_n + Y_n \xrightarrow{d} X + c$，$X_n Y_n \xrightarrow{d} cX$，且当 $c \ne 0$ 时 $X_n / Y_n \xrightarrow{d} X / c$。

---

## 2. 特征函数：把卷积变乘法、把积分变求导

### 2.1 定义与“为什么特征函数永远存在”

对任意随机变量 $X$ 及任意实参 $t \in (-\infty, +\infty)$，利用虚数单位 $i = \sqrt{-1}$ 与欧拉公式 $e^{itX} = \cos(tX) + i\sin(tX)$，定义 $X$ 的**特征函数（Characteristic Function）**为复值期望：

$$
\varphi_X(t) = E\bigl(e^{itX}\bigr) = E\bigl[\cos(tX)\bigr] + i E\bigl[\sin(tX)\bigr] = \begin{cases} \displaystyle\sum_{k} e^{it x_k} p_k, & \text{离散型}, \\[10pt] \displaystyle\int_{-\infty}^{+\infty} e^{itx} f(x)\,\mathrm{d}x, & \text{连续型}. \end{cases}
$$

从信号处理视角看，连续型特征函数就是概率密度函数 $f(x)$ 的**傅里叶变换**。为什么高年级概率论全面采用特征函数，而不用实指数的矩母函数 $M_X(t) = E(e^{tX})$？

因为实指数 $e^{tx}$ 在 $x \to +\infty$ 时呈指数爆炸，只要分布尾部不够轻（比如对数正态分布或柯西分布），$M_X(t)$ 在 $t \ne 0$ 处就直接积分发散不存在了！而加上虚数单位 $i$ 之后，复指数在单位圆上打转，其模长对一切实数恒等于 $1$：

$$
\lvert e^{itx} \rvert = \sqrt{\cos^2(tx) + \sin^2(tx)} \equiv 1!
$$

于是 $\int_{-\infty}^{+\infty} \lvert e^{itx} \rvert f(x)\,\mathrm{d}x = \int_{-\infty}^{+\infty} f(x)\,\mathrm{d}x = 1 < +\infty$——**宇宙间任何一个随机变量（哪怕连一阶期望都不存在的柯西分布，其特征函数为 $\varphi(t) = e^{-\lvert t \rvert}$），都在全实轴 $(-\infty, +\infty)$ 上拥有良定义且一致连续的特征函数！**

### 2.2 特征函数的五大运算性质

对齐茆诗松教材 §4.2，以下五条性质是考场推导的全部积木：

1. **有界与原点归一**：$\varphi(0) = E(e^0) = 1$，且对一切 $t \in \mathbb{R}$ 有 $\lvert \varphi(t) \rvert \le E\lvert e^{itX} \rvert = 1$。
2. **共轭对称与奇偶判据**：$\varphi(-t) = E(e^{-itX}) = \overline{E(e^{itX})} = \overline{\varphi(t)}$。进一步有必考充要条件（2022 秋补考大题）：**随机变量 $X$ 与 $-X$ 同分布（连续时即密度关于原点偶对称 $f(-x) = f(x)$）$\iff$ 其特征函数 $\varphi_X(t)$ 是纯实值的偶函数**（此时虚部 $E[\sin(tX)] = 0$，只剩 $\varphi_X(t) = E[\cos(tX)] = \varphi_X(-t)$）。
3. **线性变换法则**：对实常数 $a, b$，

   $$
   \varphi_{aX + b}(t) = E\bigl[e^{it(aX + b)}\bigr] = e^{ibt} E\bigl[e^{i(at)X}\bigr] = e^{ibt} \varphi_X(at).
   $$

   特别取 $a = -1, b = 0$，得 $\varphi_{-X}(t) = \varphi_X(-t) = \overline{\varphi_X(t)}$。
4. **独立和化卷积为乘积（核武器本尊！）**：若 $X$ 与 $Y$ **相互独立**，则 $e^{itX}$ 与 $e^{itY}$ 独立，乘积的期望拆成期望的乘积：

   $$
   \varphi_{X + Y}(t) = E\bigl[e^{it(X + Y)}\bigr] = E\bigl(e^{itX}\bigr) E\bigl(e^{itY}\bigr) = \varphi_X(t) \varphi_Y(t).
   $$

   推广到 $X_1, \dots, X_n$ 独立同分布，和 $S_n = \sum_{k=1}^n X_k$ 的特征函数直接就是 $n$ 次幂 **$\varphi_{S_n}(t) = [\varphi_{X_1}(t)]^n$**！
5. **在 $t = 0$ 处求导算各阶原点矩与麦克劳林展开**：若 $E(\lvert X \rvert^k) < +\infty$，则在积分号下对 $t$ 连续求导 $k$ 次，每次从 $e^{itX}$ 掉下一个因子 $iX$：

   $$
   \varphi_X^{(k)}(t) = E\bigl[(iX)^k e^{itX}\bigr] \implies \varphi_X^{(k)}(0) = i^k E(X^k) \iff E(X^k) = i^{-k} \varphi_X^{(k)}(0).
   $$

   **考场防错口诀**（千万盯紧虚数幂 $i^1 = i,\ i^2 = -1,\ i^3 = -i,\ i^4 = 1$）：

   $$
   E(X) = \frac{\varphi'_X(0)}{i} = -i \varphi'_X(0), \qquad E(X^2) = -\varphi''_X(0)!
   $$

   并且当二阶矩有限时，$\varphi_X(t)$ 在 $t = 0$ 附近有极限定理证明必用的**二阶泰勒展开**：

   $$
   \varphi_X(t) = 1 + i t E(X) - \frac{t^2}{2} E(X^2) + o(t^2) \qquad (t \to 0).
   $$

### 2.3 常用特征函数速推与唯一性/连续性定理

不用死背，花两分钟看懂最核心的五个特征函数是怎么一眼算出来的：

- **二项分布 $b(n, p)$**：先看 0-1 变量 $X_1 \sim b(1, p)$，$\varphi_{X_1}(t) = p e^{it \cdot 1} + q e^{it \cdot 0} = p e^{it} + q$；$n$ 个独立求和直接取 $n$ 次方得 **$(p e^{it} + 1 - p)^n$**。
- **泊松分布 $P(\lambda)$**：$\sum_{k=0}^\infty e^{itk} \frac{\lambda^k}{k!} e^{-\lambda} = e^{-\lambda} \sum_{k=0}^\infty \frac{(\lambda e^{it})^k}{k!} = e^{-\lambda} e^{\lambda e^{it}} =$ **$e^{\lambda(e^{it} - 1)}$**。
- **指数 $\operatorname{Exp}(\lambda)$ 与伽马 $Ga(\alpha, \lambda)$**：对指数分布积分 $\int_0^{+\infty} \lambda e^{-(\lambda - it)x}\,\mathrm{d}x = \frac{\lambda}{\lambda - it} =$ **$\left(1 - \frac{it}{\lambda}\right)^{-1}$**；伽马分布同理凑核即得 **$\left(1 - \frac{it}{\lambda}\right)^{-\alpha}$**（特例卡方 $\chi^2(n) = Ga(n/2, 1/2)$ 的特征函数为 **$(1 - 2it)^{-n/2}$**）。
- **正态分布 $N(\mu, \sigma^2)$**：先对标准正态 $Z \sim N(0, 1)$ 配方（或利用微分方程 $\varphi'(t) = \int i z \frac{1}{\sqrt{2\pi}} e^{-z^2/2 + itz}\,\mathrm{d}z = -t \varphi(t)$ 且 $\varphi(0) = 1$）得 $\varphi_Z(t) = e^{-t^2/2}$；再对 $X = \sigma Z + \mu$ 用线性变换法则 $\varphi_X(t) = e^{i\mu t} \varphi_Z(\sigma t)$，立得 **$\exp\left(i\mu t - \frac{1}{2}\sigma^2 t^2\right)$**！

为什么算出和的特征函数就能直接宣布它服从什么分布？全靠傅里叶逆变换支撑的两座桥梁定理：

- **定理 1（唯一性定理）**：分布函数由其特征函数**唯一确定**（即 $F_X = F_Y \iff \varphi_X(t) \equiv \varphi_Y(t),\ \forall t \in \mathbb{R}$）。
  *（真题秒杀模板：如证独立 $X_k \sim P(\lambda_k)$ 之和服从 $P(\sum \lambda_k)$，只需写 $\varphi_{\sum X_k}(t) = \prod \exp\{\lambda_k(e^{it}-1)\} = \exp\{(\sum \lambda_k)(e^{it}-1)\}$，指明这恰是 $P(\sum \lambda_k)$ 的特征函数，再写一句“由特征函数唯一性定理知结论成立”，10 分满分到手！）*
- **定理 2（列维 Lévy 连续性定理）**：分布函数列弱收敛与特征函数列逐点收敛等价——若对一切 $t \in \mathbb{R}$ 有 $\lim_{n \to \infty} \varphi_{X_n}(t) = \varphi(t)$ 且极限函数 $\varphi(t)$ 在 $t = 0$ 处连续，则 $\varphi(t)$ 必为某随机变量 $X$ 的特征函数，且 **$X_n \xrightarrow{d} X$**！（注：相比之下，“各阶正整数矩完全相同”却未必能唯一决定重尾分布，课件 §4.2.4 指出对数正态分布可构造同矩不同分布的反例，唯独特征函数永不翻车。）

---

## 3. 四大数定律（LLN）：算术平均的稳定性

如果随机变量序列 $\{X_n\}$ 满足算术平均与期望平均之差依概率归零：

$$
\frac{1}{n} \sum_{i=1}^{n} X_i - \frac{1}{n} \sum_{i=1}^{n} E(X_i) \xrightarrow{P} 0 \qquad (n \to \infty),
$$

就称 $\{X_n\}$ **服从（弱）大数定律**。韦卫课件 §4.3 给出了条件宽严不同的四个定理，用一张表看清它们的包含逻辑与各自绝活：

| 定律名称 | 前提条件（注意需不需要独立、需不需要方差！） | 结论表达式 | 证明核心武器与适用题型 |
| --- | --- | --- | --- |
| **马尔可夫大数定律** | $EX_i$ 存在，且满足**马尔可夫条件** $\dfrac{1}{n^2} \operatorname{Var}\left(\sum_{i=1}^n X_i\right) \to 0$ | $\overline{X}_n - \dfrac{1}{n}\sum_{i=1}^n EX_i \xrightarrow{P} 0$ | **切比雪夫不等式一行即证**；专门对付**不独立/弱相关序列**（如仅相邻项相关、远距协方差趋零）！ |
| **切比雪夫大数定律** | $\{X_n\}$ **两两不相关**，且方差**一致有界** $\operatorname{Var}(X_i) \le C$ | $\overline{X}_n - \dfrac{1}{n}\sum_{i=1}^n EX_i \xrightarrow{P} 0$ | 马尔可夫的特例：$\frac{1}{n^2}\sum_{i=1}^n \operatorname{Var}(X_i) \le \frac{nC}{n^2} = \frac{C}{n} \to 0$；对付**独立但不同分布**序列 |
| **伯努利大数定律** | $n$ 重独立伯努利试验，成功次数 $\mu_n \sim b(n, p)$ | $\dfrac{\mu_n}{n} \xrightarrow{P} p$ | 切比雪夫与辛钦的共同特例（$X_i \sim b(1, p),\ \operatorname{Var}(X_i) = p(1-p) \le 1/4$）；严格锚定“频率稳定于概率” |
| **辛钦（Khinchin）大数定律** | $\{X_n\}$ **独立同分布（i.i.d.）**，且**仅需一阶矩存在** $E\lvert X_1 \rvert < \infty$（**不要求方差存在！**） | $\overline{X}_n \xrightarrow{P} \mu = E(X_1)$ | **特征函数一阶泰勒展开 + 列维定理 + 常数极限等价**！i.i.d. 场景下条件最弱、最好用 |

**花 30 秒把马尔可夫与辛钦这两座桥亲手搭通**：

- **证马尔可夫大数定律**：记 $S_n = \sum_{i=1}^n X_i$，对 $\overline{X}_n = S_n / n$ 直接套切比雪夫不等式：

  $$
  P\left(\left\lvert \overline{X}_n - E(\overline{X}_n) \right\rvert \ge \varepsilon\right) \le \frac{\operatorname{Var}(\overline{X}_n)}{\varepsilon^2} = \frac{1}{\varepsilon^2} \cdot \frac{1}{n^2} \operatorname{Var}\left(\sum_{i=1}^{n} X_i\right) \xrightarrow{n \to \infty} 0!
  $$

- **证辛钦大数定律**（方差可能无穷大，切比雪夫失效，换特征函数上场！）：当 $E\lvert X_1 \rvert < \infty,\ EX_1 = \mu$ 时，$\varphi_{X_1}(t) = 1 + i\mu t + o(t)\ (t \to 0)$。由独立同分布与线性变换性质，$\overline{X}_n = \frac{1}{n}\sum_{k=1}^n X_k$ 的特征函数对任意固定 $t$ 满足：

  $$
  \varphi_{\overline{X}_n}(t) = \left[\varphi_{X_1}\left(\frac{t}{n}\right)\right]^n = \left[1 + \frac{i\mu t}{n} + o\left(\frac{1}{n}\right)\right]^n \xrightarrow{n \to \infty} e^{i\mu t}.
  $$

  而 $e^{i\mu t}$ 恰好是退化常数 $\mu$ 的特征函数！由列维连续性定理得 $\overline{X}_n \xrightarrow{d} \mu$，再由 1.3 节“极限为常数时依分布收敛等价于依概率收敛”，立得 **$\overline{X}_n \xrightarrow{P} \mu$**！

这也奠定了**蒙特卡罗（Monte Carlo）数值积分**的理论根基：要算复杂定积分 $I = \int_0^1 g(x)\,\mathrm{d}x$，只需生成大量独立均匀随机数 $U_1, \dots, U_n \sim U(0, 1)$，由于 $E[g(U_i)] = \int_0^1 g(x)\,\mathrm{d}x = I$，由辛钦大数定律，样本均值 $\frac{1}{n}\sum_{i=1}^n g(U_i) \xrightarrow{P} I$！

---

## 4. 中心极限定理（CLT）与正态近似三类应用套路

大数定律告诉我们 $\overline{X}_n - \mu \to 0$，但误差缩小的速度有多快？如果把 $\overline{X}_n - \mu$ 放大 $n$ 倍（即总偏差 $\sum X_i - n\mu$），方差是 $n\sigma^2 \to \infty$ 会炸开；只有**精准放大 $\sqrt{n}$ 倍**（除以 $\sigma / \sqrt{n}$），方差才恰好恒定为 $1$，分布才会收敛到那条不胖不瘦的标准正态曲线！

### 4.1 林德伯格-列维（i.i.d.）与棣莫弗-拉普拉斯（二项）中心极限定理

**定理 1（林德伯格–列维中心极限定理）**：设 $X_1, X_2, \dots$ 独立同分布，数学期望 $E(X_i) = \mu$ 与非零有限方差 $0 < \operatorname{Var}(X_i) = \sigma^2 < +\infty$ 均存在，则标准化和依分布收敛于标准正态分布：

$$
Z_n = \frac{\sum_{i=1}^{n} X_i - n\mu}{\sqrt{n}\,\sigma} = \frac{\overline{X}_n - \mu}{\sigma / \sqrt{n}} \xrightarrow{d} N(0, 1) \iff \lim_{n \to \infty} P\left(\frac{\sum_{i=1}^{n} X_i - n\mu}{\sqrt{n}\,\sigma} \le z\right) = \Phi(z).
$$

**五行特征函数证明（2025 秋第 14 次作业原题，务必会默写！）**：
令单个标准化变量 $Y_k = \frac{X_k - \mu}{\sigma}$，则 $Y_k$ 独立同分布且 $E(Y_k) = 0,\ E(Y_k^2) = \operatorname{Var}(Y_k) = 1$，而 $Z_n = \frac{1}{\sqrt{n}} \sum_{k=1}^n Y_k$。将 $Y_1$ 的特征函数在 $0$ 处作二阶泰勒展开：

$$
\varphi_{Y_1}(u) = 1 + i u \cdot 0 - \frac{u^2}{2} \cdot 1 + o(u^2) = 1 - \frac{u^2}{2} + o(u^2) \qquad (u \to 0).
$$

固定任意实数 $t \in \mathbb{R}$，当 $n \to \infty$ 时 $u = \frac{t}{\sqrt{n}} \to 0$，代入 $Z_n$ 的特征函数：

$$
\varphi_{Z_n}(t) = \left[\varphi_{Y_1}\left(\frac{t}{\sqrt{n}}\right)\right]^n = \left[1 - \frac{t^2}{2n} + o\left(\frac{1}{n}\right)\right]^n \xrightarrow{n \to \infty} e^{-t^2 / 2}.
$$

由于 $e^{-t^2/2}$ 是标准正态分布 $N(0, 1)$ 的特征函数，由列维连续性定理立得 $Z_n \xrightarrow{d} N(0, 1)$！

**定理 2（棣莫弗–拉普拉斯中心极限定理）**：在定理 1 中取 $X_i \sim b(1, p)\ (0 < p < 1)$，则成功总次数 $S_n = \sum_{i=1}^n X_i \sim b(n, p)$（均值 $np$，方差 $np(1 - p)$）当 $n$ 充分大时满足

$$
\frac{S_n - np}{\sqrt{np(1 - p)}} \xrightarrow{d} N(0, 1).
$$

*（关于 $\pm 0.5$ 连续性修正的考场口径：理论上用连续正态近似离散整数区间 $P(k_1 \le S_n \le k_2)$ 时，把每个整数 $k$ 视为 $[k - 0.5, k + 0.5]$ 的单位直方柱写为 $\Phi\left(\frac{k_2 + 0.5 - np}{\sqrt{npq}}\right) - \Phi\left(\frac{k_1 - 0.5 - np}{\sqrt{npq}}\right)$ 精度更高（见课件 §4.4 第 8 页）；但在北航历年期末大题中，题目给定的 $\Phi(\cdot)$ 特定数值点往往是按**不加 $0.5$ 直接标准化**配好的整洁小数——考场上看一眼题目括号里给了哪个 $\Phi(z_0)$ 数值，对齐出题人给的表值点即可拿满分！）*

此外，若独立序列 $\{X_k\}$ **不同分布**（均值 $\mu_k$，方差 $\sigma_k^2$，记总方差 $B_n^2 = \sum_{k=1}^n \sigma_k^2$），只要没有某一项的波动独自垄断全局——即满足**林德伯格（Lindeberg）条件** $\frac{1}{B_n^2}\sum_{k=1}^n E[(X_k - \mu_k)^2 \mathbf{1}_{\{\lvert X_k - \mu_k \rvert > \tau B_n\}}] \to 0\ (\forall \tau > 0)$，或更容易用高阶绝对中心矩检验的**李雅普诺夫（Lyapunov）条件**（存在 $\delta > 0$ 使 $\frac{1}{B_n^{2+\delta}} \sum_{k=1}^n E\lvert X_k - \mu_k \rvert^{2+\delta} \to 0$），同样有 $\frac{\sum_{k=1}^n (X_k - \mu_k)}{B_n} \xrightarrow{d} N(0, 1)$。

### 4.2 期末必考：正态近似三类应用题固定SOP

拿到应用大题（装味精、卖蛋糕、超算供电、机床功率、测量次数、次品抽检），一律遵循四步流水线：

1. **拆原子变量**：写明“设第 $i$ 个独立个体的贡献为 $X_i$”，算出**单个个体**的期望 $\mu = E(X_1)$ 与方差 $\sigma^2 = \operatorname{Var}(X_1)$；
2. **聚合成总和 $S_n$（或均值 $\overline{X}_n$）**：总均值 $n\mu$，**总标准差 $\sqrt{n}\,\sigma$**（再次警告：分母带根号，绝不是方差 $n\sigma^2$！）；
3. **不等式两侧同步减 $n\mu$、除 $\sqrt{n}\,\sigma$**，化为标准正态 $\Phi(\cdot)$：
   - **类型一（给 $n$ 和阈值 $c$，求概率）**：如 $P(S_n > c) \approx 1 - \Phi\left(\frac{c - n\mu}{\sqrt{n}\,\sigma}\right)$；
   - **类型二（给 $n$ 和把握度 $1 - \alpha$，反求最小供应容量 $c$）**：由 $P(S_n \le c) \approx \Phi\left(\frac{c - n\mu}{\sqrt{n}\,\sigma}\right) \ge 1 - \alpha = \Phi(z_{1-\alpha})$，解出 $\frac{c - n\mu}{\sqrt{n}\,\sigma} \ge z_{1-\alpha} \implies c \ge n\mu + z_{1-\alpha}\sqrt{n}\,\sigma$；
   - **类型三（给双侧允许误差 $\varepsilon$ 和把握度 $1 - \alpha$，反求最小样本量 $n$）**：由 $P(\lvert \overline{X}_n - \mu \rvert < \varepsilon) \approx 2\Phi\left(\frac{\sqrt{n}\,\varepsilon}{\sigma}\right) - 1 \ge 1 - \alpha \iff \Phi\left(\frac{\sqrt{n}\,\varepsilon}{\sigma}\right) \ge 1 - \frac{\alpha}{2} = \Phi(z_{1-\alpha/2})$，解出

     $$
     n \ge \left(\frac{z_{1 - \alpha/2} \cdot \sigma}{\varepsilon}\right)^2,
     $$

     若调查未知比例 $p$ 无先验值时，用最保守方差上界 $p(1 - p) \le \frac{1}{4}$（即 $\sigma \le 0.5$）放缩；
4. **向上取整收尾**：凡是问“至少多少台机器、至少抽检多少件产品”，算出小数（哪怕是 $15.01$ 或 $196.1$）一律**向上进位取整数**！

**思考与小练**：（融合 2024 秋期末第五题与 2022 秋补考第五题）（1）设 $X \sim Ge(p)\ (0 < p < 1,\ q = 1 - p)$，求出 $X$ 的特征函数 $\varphi_X(t)$，并严格通过 $\varphi'_X(0)$ 与 $\varphi''_X(0)$ 推导 $E(X)$ 与 $\operatorname{Var}(X)$；（2）设连续随机变量 $Y$ 的概率密度为 $f(y)$，利用特征函数性质与唯一性定理证明：$f(y)$ 关于原点对称（$f(y) = f(-y)$）的充要条件是 $\varphi_Y(t)$ 为实偶函数。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第（1）问用公比为 $q e^{it}$ 的等比级数求和（模长 $\lvert q e^{it} \rvert = q < 1$ 必收敛！），求导代 $t = 0$ 时利用 $1 - q = p$ 大幅简化分母；第（2）问抓住桥梁恒等式 $\varphi_{-Y}(t) = \varphi_Y(-t) = \overline{\varphi_Y(t)}$。

**完整解答**：

1. **几何分布特征函数求矩**：
   按定义求和（因 $\lvert q e^{it} \rvert = q < 1$）：

   $$
   \varphi_X(t) = \sum_{k=1}^{\infty} e^{itk} q^{k - 1} p = p e^{it} \sum_{k=1}^{\infty} (q e^{it})^{k - 1} = \frac{p e^{it}}{1 - q e^{it}}.
   $$

   求一阶与二阶导数：

   $$
   \varphi'_X(t) = \frac{i p e^{it}(1 - q e^{it}) - p e^{it}(-i q e^{it})}{(1 - q e^{it})^2} = \frac{i p e^{it}}{(1 - q e^{it})^2},
   $$

   $$
   \varphi''_X(t) = \frac{i^2 p e^{it}(1 - q e^{it})^2 - i p e^{it} \cdot 2(1 - q e^{it})(-i q e^{it})}{(1 - q e^{it})^4} = -\frac{p e^{it}(1 + q e^{it})}{(1 - q e^{it})^3}.
   $$

   代入 $t = 0$（注意 $1 - q = p$）：$\varphi'_X(0) = \frac{ip}{p^2} = \frac{i}{p}$，$\varphi''_X(0) = -\frac{p(1 + q)}{p^3} = -\frac{1 + q}{p^2}$。故：

   $$
   E(X) = \frac{\varphi'_X(0)}{i} = \frac{1}{p}, \qquad E(X^2) = -\varphi''_X(0) = \frac{1 + q}{p^2}, \qquad \operatorname{Var}(X) = \frac{1 + q}{p^2} - \frac{1}{p^2} = \frac{q}{p^2} = \frac{1 - p}{p^2}.
   $$

2. **密度偶对称充要条件证明**：
   注意 $-Y$ 的密度函数为 $f_{-Y}(y) = f(-y)$，且特征函数恒满足 $\varphi_{-Y}(t) = E(e^{-itY}) = \varphi_Y(-t) = \overline{\varphi_Y(t)}$。
   - **必要性**：若 $f(y) = f(-y)$，则 $Y$ 与 $-Y$ 有相同的密度从而同分布，特征函数必相同：$\varphi_Y(t) = \varphi_{-Y}(t)$。由此一方面得 $\varphi_Y(t) = \varphi_Y(-t)$（偶函数），另一方面得 $\varphi_Y(t) = \overline{\varphi_Y(t)}$（虚部为零，纯实函数），故 $\varphi_Y(t)$ 是实偶函数。
   - **充分性**：若 $\varphi_Y(t)$ 是实偶函数，则 $\varphi_Y(t) = \varphi_Y(-t) = \varphi_{-Y}(t)\ (\forall t \in \mathbb{R})$。由特征函数唯一性定理知 $Y$ 与 $-Y$ 同分布，从而在连续点上有 $f(y) = f_{-Y}(y) = f(-y)$。

**易错提醒**：算 $\varphi'_X(t)$ 时先在分子合并同类项消掉一次 $(1 - q e^{it})$ 变成 $\frac{ip e^{it}}{(1 - q e^{it})^2}$，再去求二阶导，工作量直接减半！

</details>

**思考与小练**：（融合 2023 秋期末第六题与 2022 秋补考第八题）（1）设 $X_1, \dots, X_n$ 相互独立且 $X_k \sim Ga(\alpha_k, \lambda)$（同率参数 $\lambda$），用特征函数法证明 $\sum_{k=1}^n X_k \sim Ga\left(\sum_{k=1}^n \alpha_k,\ \lambda\right)$；（2）设 $X_1, X_2, \dots$ 独立同分布，平移指数密度为 $f(x) = e^{-(x - \alpha)}\ (x \ge \alpha)$，其余为 $0$。令 $Y_n = \min(X_1, \dots, X_n)$，严格按定义证明 $Y_n \xrightarrow{P} \alpha$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第（1）问写出单个伽马特征函数 $(1 - it/\lambda)^{-\alpha_k}$，连乘后指数相加，引用唯一性定理收尾；第（2）问注意每个 $X_i \ge \alpha$，因此最小值 $Y_n$ 也必定大于等于 $\alpha$（不可能比 $\alpha$ 小！），$\lvert Y_n - \alpha \rvert \ge \varepsilon$ 直接退化为单侧尾事件 $Y_n \ge \alpha + \varepsilon$！

**完整解答**：

1. **特征函数法证伽马可加性**：
   对每个 $X_k \sim Ga(\alpha_k, \lambda)$，其特征函数为

   $$
   \varphi_{X_k}(t) = \int_{0}^{+\infty} e^{itx} \frac{\lambda^{\alpha_k}}{\Gamma(\alpha_k)} x^{\alpha_k - 1} e^{-\lambda x}\,\mathrm{d}x = \left(1 - \frac{it}{\lambda}\right)^{-\alpha_k}.
   $$

   记 $S_n = \sum_{k=1}^n X_k$，由 $X_1, \dots, X_n$ 相互独立，有

   $$
   \varphi_{S_n}(t) = \prod_{k=1}^{n} \varphi_{X_k}(t) = \prod_{k=1}^{n} \left(1 - \frac{it}{\lambda}\right)^{-\alpha_k} = \left(1 - \frac{it}{\lambda}\right)^{-\sum_{k=1}^n \alpha_k}.
   $$

   这恰好是 $Ga\left(\sum_{k=1}^n \alpha_k,\ \lambda\right)$ 的特征函数。由特征函数唯一性定理，得 $S_n \sim Ga\left(\sum_{k=1}^n \alpha_k,\ \lambda\right)$。

2. **证明极值统计量 $Y_n \xrightarrow{P} \alpha$**：
   单个变量的生存函数在 $x \ge \alpha$ 时为 $P(X_i \ge x) = \int_x^{+\infty} e^{-(u - \alpha)}\,\mathrm{d}u = e^{-(x - \alpha)}$。
   由独立性，对任意 $x \ge \alpha$，$P(Y_n \ge x) = \prod_{i=1}^n P(X_i \ge x) = e^{-n(x - \alpha)}$。
   任取 $\varepsilon > 0$，由于 $P(Y_n < \alpha) = 0$，有

   $$
   P(\lvert Y_n - \alpha \rvert \ge \varepsilon) = P(Y_n - \alpha \ge \varepsilon) = P(Y_n \ge \alpha + \varepsilon) = e^{-n\varepsilon} \xrightarrow{n \to \infty} 0.
   $$

   由依概率收敛定义，证得 $Y_n \xrightarrow{P} \alpha$。

**易错提醒**：凡是证明极值 $X_{(1)}$ 或 $X_{(n)}$ 依概率收敛到区间端点，千万别傻算期望方差套切比雪夫——直接按定义算 $P(\lvert Y_n - c \rvert \ge \varepsilon)$ 只需要两行乘积，既精确又不用积分！

</details>

**思考与小练**：（融合 2024 秋期末第九题与 2023 秋期末第七题）（1）设 $X_1, X_2, \dots$ 独立同分布，$EX_k = \mu,\ \operatorname{Var}(X_k) = \sigma^2 > 0$。构造加权平均 $Y_n = \frac{2}{n(n + 1)} \sum_{k=1}^n k X_k$，求 $E(Y_n)$、$\operatorname{Var}(Y_n)$，并证明 $Y_n \xrightarrow{P} \mu$；（2）设序列 $\{X_n\}$ 方差一致有界 $\operatorname{Var}(X_n) \le C$，虽不独立，但当距离 $\lvert k - l \rvert \to +\infty$ 时一致地有 $\operatorname{Cov}(X_k, X_l) \to 0$，试验证马尔可夫条件证明 $\{X_n\}$ 服从大数定律。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第（1）问用到自然数求和 $\sum_{k=1}^n k = \frac{n(n+1)}{2}$ 与平方和 $\sum_{k=1}^n k^2 = \frac{n(n+1)(2n+1)}{6}$，算出 $\operatorname{Var}(Y_n) \to 0$ 后套切比雪夫不等式即证；第（2）问用微积分经典的“$\varepsilon$-$M$ 截断分拆法”把 $n^2$ 个协方差拆成“近邻带 $\lvert k - l \rvert \le M$（共 $O(n)$ 项）”与“远邻区 $\lvert k - l \rvert > M$（每项小于 $\varepsilon$）”两块分别控制！

**完整解答**：

1. **加权样本均值依概率收敛**：
   - 期望：$E(Y_n) = \frac{2}{n(n+1)} \sum_{k=1}^n k \mu = \frac{2}{n(n+1)} \cdot \frac{n(n+1)}{2}\mu = \mu$（无偏！）；
   - 方差（独立故无协方差项，系数平方提取）：

     $$
     \operatorname{Var}(Y_n) = \left[\frac{2}{n(n + 1)}\right]^2 \sum_{k=1}^{n} k^2 \sigma^2 = \frac{4}{n^2(n + 1)^2} \cdot \frac{n(n + 1)(2n + 1)}{6} \sigma^2 = \frac{2(2n + 1)}{3n(n + 1)} \sigma^2 \xrightarrow{n \to \infty} 0;
     $$

   - 依概率收敛：对任意 $\varepsilon > 0$，由切比雪夫不等式 $P(\lvert Y_n - \mu \rvert \ge \varepsilon) = P(\lvert Y_n - EY_n \rvert \ge \varepsilon) \le \frac{\operatorname{Var}(Y_n)}{\varepsilon^2} \to 0$，故 $Y_n \xrightarrow{P} \mu$。

2. **渐近不相关序列服从马尔可夫大数定律**：
   任给 $\varepsilon > 0$，由题设存在正整数 $M$，使得当 $\lvert k - l \rvert > M$ 时恒有 $\lvert \operatorname{Cov}(X_k, X_l) \rvert < \varepsilon$；而在近邻带 $\lvert k - l \rvert \le M$ 内，由施瓦茨不等式恒有 $\lvert \operatorname{Cov}(X_k, X_l) \rvert \le \sqrt{\operatorname{Var}(X_k)\operatorname{Var}(X_l)} \le C$，且对每个固定的 $k \in \{1, \dots, n\}$，满足 $\lvert k - l \rvert \le M$ 的下标 $l$ 至多只有 $2M + 1$ 个！展开和的方差：

   $$
   \begin{aligned}
   \frac{1}{n^2} \operatorname{Var}\left(\sum_{k=1}^{n} X_k\right)
   &= \frac{1}{n^2} \sum_{k=1}^{n} \sum_{l=1}^{n} \operatorname{Cov}(X_k, X_l) \\
   &\le \frac{1}{n^2} \sum_{k=1}^{n} \left(\sum_{l \colon \lvert k - l \rvert \le M} \lvert \operatorname{Cov}(X_k, X_l) \rvert + \sum_{l \colon \lvert k - l \rvert > M} \lvert \operatorname{Cov}(X_k, X_l) \rvert\right) \\
   &\le \frac{1}{n^2} \sum_{k=1}^{n} \bigl[(2M + 1)C + n\varepsilon\bigr] = \frac{(2M + 1)C}{n} + \varepsilon.
   \end{aligned}
   $$

   固定 $M$ 令 $n \to \infty$，得 $\limsup_{n \to \infty} \frac{1}{n^2}\operatorname{Var}(\sum_{k=1}^n X_k) \le \varepsilon$；由 $\varepsilon > 0$ 的任意性知该极限为 $0$，满足马尔可夫条件，故服从大数定律。

**易错提醒**：如果把韦卫课件例 4.3.3“仅相邻项相关（即 $\lvert k - l \rvert > 1$ 时协方差全为 $0$）”放进第（2）问，直接取 $M = 1, \varepsilon = 0$，一行就得到 $\frac{1}{n^2}\operatorname{Var}(\sum X_k) \le \frac{3C}{n} \to 0$！

</details>

**思考与小练**：（2025 秋期末两道中心极限定理真题连练）（1）某超算中心有 $2000$ 台超级计算机，每台独立以概率 $p = 0.6$ 开机，开机时单台耗电 $a$ 千瓦。求供电系统至少应提供多少千瓦电力，才能以不低于 $99.99\%$ 的概率满足全部开机超算需求？（已知 $\Phi(3.72) = 0.9999$。）（2）某厂产品次品率为 $p = 0.02$，随机抽取 $n$ 件检验，利用中心极限定理求至少抽取多少件产品，才能使样本中次品率低于 $4\%$ 的概率大于 $0.977$？（已知 $\Phi(2) = 0.977$。）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：两题都是二项分布套棣莫弗-拉普拉斯中心极限定理：（1）属于类型二（固定 $n = 2000$ 反求阈值台数 $m$）；（2）属于类型三（固定允许上限 $0.04$ 反求样本量 $n$，把比例不等式 $\frac{X}{n} < 0.04$ 两边同乘 $n$ 化为总件数 $X < 0.04n$ 最清爽）。

**完整解答**：

1. **超算中心供电容量设计**：
   设同时开机的台数为 $X$，则 $X \sim b(2000, 0.6)$，均值 $EX = 2000 \times 0.6 = 1200$，方差 $\operatorname{Var}(X) = 2000 \times 0.6 \times 0.4 = 480$，标准差 $\sqrt{480} \approx 21.9089$。
   设供电能力支持 $m$ 台超算同时运行（即提供 $ma$ 千瓦电力），要求：

   $$
   P(X \le m) \approx \Phi\left(\frac{m - 1200}{\sqrt{480}}\right) \ge 0.9999 = \Phi(3.72).
   $$

   由 $\Phi$ 单调递增，得 $\frac{m - 1200}{\sqrt{480}} \ge 3.72 \implies m \ge 1200 + 3.72 \times 21.9089 \approx 1281.50$。
   向上取整得 $m = 1282$，故供电系统至少应提供 **$1282a$ 千瓦**的电力。

2. **次品率抽检最小样本量**：
   设 $n$ 件样品中的次品数为 $X \sim b(n, 0.02)$，则 $EX = 0.02n$，方差 $\operatorname{Var}(X) = n \times 0.02 \times 0.98 = 0.0196n$，标准差恰好开方得整数小数 **$0.14\sqrt{n}$**！
   列不等式标准化：

   $$
   P\left(\frac{X}{n} < 0.04\right) = P(X < 0.04n) \approx \Phi\left(\frac{0.04n - 0.02n}{0.14\sqrt{n}}\right) = \Phi\left(\frac{0.02\sqrt{n}}{0.14}\right) = \Phi\left(\frac{\sqrt{n}}{7}\right) > 0.977 = \Phi(2).
   $$

   故需 $\frac{\sqrt{n}}{7} > 2 \implies \sqrt{n} > 14 \implies n > 196$。由于严格大于号，取最小正整数 **$n = 197$**。

**易错提醒**：看到 $0.02 \times 0.98 = 0.0196 = 0.14^2$、$0.6 \times 0.4 = 0.24$、$0.2 \times 0.8 = 0.16 = 0.4^2$ 这些出题老师精心凑好的完全平方数，就说明你的列式方向 100% 走对了！注意严格不等号 $n > 196$ 必须进位取 $197$ 而非 $196$。

</details>
