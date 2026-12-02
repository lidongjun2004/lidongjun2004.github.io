---
title: "第 6 讲：Bayes 估计、统计决策与共轭先验"
description: "切换至贝叶斯与统计决策视角，掌握四大共轭先验核匹配速算法，推导平方、加权平方与绝对值损失下的后验最优解，并衔接可信区间与序贯决策。"
date: 2026-08-27
updated: 2026-12-03
tags: ["数学"]
---

前五讲我们一直站在**频率学派（经典学派）**的立场上：未知参数 $\theta$ 是一个客观存在的固定常数（没有概率分布可言），只有抽出来的样本 $X$ 是随机变量。这套框架在小样本却拥有宝贵历史经验时，往往显得束手束脚——比如发射一颗新型通信卫星，同型号以前在地面做过上百次寿命台架试验，这次在轨只测到 $2$ 个新数据，难道要把积累多年的历史规律一笔勾销、只靠这 $2$ 个点硬算 MLE 吗？

**贝叶斯（Bayes）学派**换了一副眼镜看世界：除了总体信息（分布族）和样本信息（本次观测数据）之外，还正式引入**第三种信息——先验信息**。在观测到样本之前，我们对未知参数 $\theta$ 的历史经验、专家判断或不确定程度，统一用一个概率分布 $\pi(\theta)$ 来刻画，**把未知参数 $\theta$ 也当作随机变量处理**！

## 从先验到后验：“只盯参数核，常数最后配”

贝叶斯推断的引擎只有一条连续（或离散）型**贝叶斯公式**：

- **先验分布 $\pi(\theta)$**：抽样前关于 $\theta$ 的分布；
- **样本条件分布（似然）$p(x_1, \dots, x_n \mid \theta) = \prod_{i=1}^n p(x_i \mid \theta)$**：给定 $\theta$ 时样本出现的概率密度（或概率）；
- **联合分布与样本边缘分布**：联合密度 $h(x, \theta) = p(x \mid \theta)\pi(\theta)$，对 $\theta$ 积分消元得到样本的边缘密度 $m(x) = \int_\Theta p(x \mid \theta)\pi(\theta)\,\mathrm{d}\theta$；
- **后验分布 $\pi(\theta \mid x)$**：观测到样本 $x = (x_1, \dots, x_n)$ 之后，更新得到的关于 $\theta$ 的条件密度：

  $$
  \pi(\theta \mid x_1, \dots, x_n) = \frac{p(x_1, \dots, x_n \mid \theta)\,\pi(\theta)}{\int_\Theta p(x_1, \dots, x_n \mid \vartheta)\,\pi(\vartheta)\,\mathrm{d}\vartheta}
  $$

初学者一看到分母那个积分 $\int_\Theta \dots \mathrm{d}\vartheta$ 头就大了，在考场上吭哧吭哧算半天积分还算错。记住北航复习指南反复强调的**考场第一黄金口诀**：当样本 $x$ 已经给定时，分母 $m(x)$ 只是一个**不含 $\theta$ 的归一化常数**！推导后验分布时，把一切不含 $\theta$ 的因子（如 $(2\pi)^{-n/2}, x_i!, \Gamma(\alpha)$ 等）统统扔进正比号 $\propto$ 里，**只保留含 $\theta$ 的函数骨架（称为分布的“核”）**：

$$
\pi(\theta \mid x) \propto p(x_1, \dots, x_n \mid \theta) \cdot \pi(\theta)
$$

只要乘出来的 $\theta$ 核长成了我们认识的熟面孔（伽马、逆伽马、贝塔、正态），后验分布的名称、参数、归一化系数乃至期望方差，一秒钟直接默写出来，**一笔积分都不用算**！

## 共轭先验四大家族与无信息先验

如果先验分布 $\pi(\theta)$ 与更新出来的后验分布 $\pi(\theta \mid x)$ 属于**同一个分布族**（仅仅是超参数随着样本数据发生了代数更新），就称该先验分布族是相应总体似然的**共轭先验分布族**。把课程课件与真题出现过的四对共轭搭档列成一张对照表，把“核怎么变、超参数怎么加”一眼看穿：

| 总体样本分布（似然关于 $\theta$ 的核） | 共轭先验分布（先验核） | 后验分布 $\pi(\theta \mid x)$（更新后参数） | 后验均值 $E(\theta \mid x)$ |
| --- | --- | --- | --- |
| 二点/二项 $B(1, \theta)$：$\theta^{\sum x_i}(1-\theta)^{n - \sum x_i}$ | 贝塔 $\mathrm{Beta}(a, b)$：$\theta^{a-1}(1-\theta)^{b-1}$ | $\mathrm{Beta}\left(a + \sum x_i,\; b + n - \sum x_i\right)$ | $\dfrac{a + \sum x_i}{a + b + n}$ |
| 泊松 $P(\lambda)$ 或指数 $\mathrm{Exp}(\lambda)$：$\lambda^S e^{-T\lambda}$ | 伽马 $\mathrm{Ga}(\alpha, \beta)$：$\lambda^{\alpha-1} e^{-\beta\lambda}$ | 泊松：$\mathrm{Ga}\left(\alpha + \sum x_i,\; \beta + n\right)$；指数：$\mathrm{Ga}\left(\alpha + n,\; \beta + \sum x_i\right)$ | 泊松：$\dfrac{\alpha + \sum x_i}{\beta + n}$；指数：$\dfrac{\alpha + n}{\beta + \sum x_i}$ |
| 指数均值型 $\frac{1}{\theta}e^{-x/\theta}$：$\theta^{-n} e^{-\frac{\sum x_i}{\theta}}$ | 逆伽马 $\mathrm{IG}(\alpha, \lambda)$：$\theta^{-(\alpha+1)} e^{-\lambda/\theta}$ | $\mathrm{IG}\left(\alpha + n,\; \lambda + \sum x_i\right)$ | $\dfrac{\lambda + \sum x_i}{\alpha + n - 1}$（需 $\alpha + n > 1$） |
| 正态均值 $N(\theta, \sigma^2)$（$\sigma^2$ 已知） | 正态 $N(\mu_0, \tau^2)$ | $N\left( \dfrac{\frac{n}{\sigma^2}\bar{x} + \frac{1}{\tau^2}\mu_0}{\frac{n}{\sigma^2} + \frac{1}{\tau^2}},\; \dfrac{1}{\frac{n}{\sigma^2} + \frac{1}{\tau^2}} \right)$ | $\dfrac{n\tau^2}{n\tau^2 + \sigma^2}\bar{x} + \dfrac{\sigma^2}{n\tau^2 + \sigma^2}\mu_0$ |

我们挑最容易背串符号的最后两行，把物理含义和手算核对过程拆解清楚：

1. **逆伽马分布 $\mathrm{IG}(\alpha, \lambda)$（2022 秋北航期末真题第 4(3) 问原题！）**：若随机变量 $Y \sim \mathrm{Ga}(\alpha, \lambda)$，令倒数 $\theta = 1/Y$，由雅可比行列式 $\lvert \mathrm{d}y/\mathrm{d}\theta \rvert = \theta^{-2}$ 立得逆伽马密度：

   $$
   \pi(\theta) = \frac{\lambda^\alpha}{\Gamma(\alpha)} \theta^{-(\alpha + 1)} e^{-\lambda / \theta}, \qquad \theta > 0
   $$

   怎么算它的数学期望而不背错公式？直接积分并套 $\Gamma(\alpha) = (\alpha - 1)\Gamma(\alpha - 1)$（当 $\alpha > 1$）：

   $$
   E(\theta) = \int_0^{+\infty} \theta \cdot \frac{\lambda^\alpha}{\Gamma(\alpha)}\theta^{-(\alpha+1)}e^{-\lambda/\theta}\,\mathrm{d}\theta = \frac{\lambda^\alpha}{\Gamma(\alpha)} \cdot \frac{\Gamma(\alpha - 1)}{\lambda^{\alpha - 1}} = \frac{\lambda}{\alpha - 1}
   $$

   （同理，对正态 $N(\mu_0, \theta)$ 已知均值 $\mu_0$ 估方差 $\theta = \sigma^2$ 时，似然核是 $\theta^{-n/2} e^{-\frac{\sum (x_i - \mu_0)^2}{2\theta}}$，乘上 $\mathrm{IG}(\alpha, \lambda)$ 后验直接变成 $\mathrm{IG}\left(\alpha + \frac{n}{2},\; \lambda + \frac{1}{2}\sum (x_i - \mu_0)^2\right)$！）
2. **正态-正态共轭的“精度加权”直觉**：把方差的倒数称为**精度（Precision）**——先验精度是 $w_0 = 1/\tau^2$，样本均值 $\bar{X} \sim N(\theta, \sigma^2/n)$ 的精度是 $w_n = n/\sigma^2$。配平方合并指数项 $-\frac{n(\theta - \bar{x})^2}{2\sigma^2} - \frac{(\theta - \mu_0)^2}{2\tau^2}$ 就会发现：**后验总精度等于先验精度加样本精度** $w_{\text{post}} = w_n + w_0$，而后验均值正是样本均值 $\bar{x}$ 与先验均值 $\mu_0$ 按各自精度占比的**加权平均**！当 $n \to \infty$（样本海量）时权重全倒向 $\bar{x}$，先验影响自动消退；当 $\tau^2 \to 0$（先验极其确信）时权重倒向 $\mu_0$。
3. **无信息先验（Non-informative Prior）**：如果抽样前对 $\theta$ 一无所知怎么办？有界区间 $[a, b]$（如二项比例 $\theta \in [0, 1]$）直接取均匀分布 $U(0, 1) = \mathrm{Beta}(1, 1)$（拉普拉斯不充分理由原则）。若在无界空间上：位置参数 $p(x - \theta)$ 要求平移不变，取广义平坦先验 $\pi(\theta) \propto 1$；正尺度参数 $\frac{1}{\sigma}p(x/\sigma)$ 要求量纲伸缩不变，取 $\pi(\sigma) \propto 1/\sigma$；更通用的参数变换不变构造是 **Jeffreys 先验**：$\pi(\theta) \propto \sqrt{I(\theta)}$（其中 $I(\theta)$ 为 Fisher 信息量）。

## Wald 统计决策框架：为什么损失函数决定最终答案

求出了完整的后验分布 $\pi(\theta \mid x)$，如果题目只让你交出**一个数**作为贝叶斯点估计 $\hat{\theta}_B(x)$，你到底该交后验均值、后验中位数，还是后验众数（峰值点）？

北航《贝叶斯方法与统计决策》课件用 Abraham Wald 的**统计决策四要素**给出了彻底统一的回答：

1. **样本空间与分布族** $(\mathcal{X}, \{p(x \mid \theta) : \theta \in \Theta\})$；
2. **行动（决策）空间 $\mathcal{A}$**：点估计中 $\mathcal{A} = \Theta$（选一个数值 $a$ 猜 $\theta$）；假设检验中 $\mathcal{A} = \{a_0, a_1\}$（$a_0$ 接受 $H_0$，$a_1$ 拒绝 $H_0$）；样本到行动的映射 $\delta(x) \in \mathcal{A}$ 称为**决策函数**；
3. **损失函数 $L(\theta, a) \ge 0$**：当真实自然状态为 $\theta$ 而你采取行动 $a$ 时付出的代价；
4. **先验分布 $\pi(\theta)$**。

对决策函数 $\delta(X)$，先固定 $\theta$ 对样本 $X$ 求平均损失，得到经典**风险函数** $R(\theta, \delta) = E_{X \mid \theta}[L(\theta, \delta(X))]$；再按先验 $\pi(\theta)$ 对 $\theta$ 求平均，就得到总体的 **Bayes 风险**：

$$
r(\pi, \delta) = \int_\Theta R(\theta, \delta)\pi(\theta)\,\mathrm{d}\theta = \int_\mathcal{X} \left[ \int_\Theta L\big(\theta, \delta(x)\big)\,\pi(\theta \mid x)\,\mathrm{d}\theta \right] m(x)\,\mathrm{d}x
$$

看清最精彩的一步（利用 $p(x \mid \theta)\pi(\theta) = \pi(\theta \mid x) m(x)$ 交换积分次序）：因为外层边缘密度 $m(x) \ge 0$，要使总积分 $r(\pi, \delta)$ 最小，只需对**每一个观测到的样本 $x$**，单独挑选行动 $a = \delta(x)$ 去最小化中括号里的**后验风险（后验期望损失）** $R(a \mid x) = \int_\Theta L(\theta, a)\pi(\theta \mid x)\,\mathrm{d}\theta$！

把课件考纲里的四类损失函数逐一代入最小化 $R(a \mid x)$，四大贝叶斯估计量应声而出：

1. **平方损失 $L(\theta, a) = (a - \theta)^2$（默认考法！若题目只说“求贝叶斯估计”未指明损失，默认就是平方损失即后验均值估计）**：

   $$
   R(a \mid x) = E\big[(a - \theta)^2 \mid x\big] = \mathrm{Var}(\theta \mid x) + \big[a - E(\theta \mid x)\big]^2 \implies \hat{\theta}_B(x) = E(\theta \mid x) \quad (\text{后验均值})
   $$

   看一眼二项分布 $B(n, \theta)$ 配均匀先验 $U(0,1) = \mathrm{Beta}(1,1)$：后验是 $\mathrm{Beta}(k+1, n-k+1)$，后验均值为 **$\dfrac{k + 1}{n + 2}$**（拉普拉斯继承律）！当打靶 $3$ 次全中（$k=3, n=3$）时，MLE 武断地给出命中率 $100\%$，而贝叶斯估计冷静地给出 $4/5 = 80\%$，有效修正了小样本极端观测。
2. **加权平方损失 $L(\theta, a) = w(\theta)(a - \theta)^2$（其中 $w(\theta) > 0$，复习笔记重点定理）**：展开对 $a$ 求导：

   $$
   \frac{\mathrm{d}}{\mathrm{d}a} \int_\Theta w(\theta)(a - \theta)^2 \pi(\theta \mid x)\,\mathrm{d}\theta = 2a \int_\Theta w(\theta)\pi(\theta \mid x)\,\mathrm{d}\theta - 2\int_\Theta \theta w(\theta)\pi(\theta \mid x)\,\mathrm{d}\theta = 0 \implies \hat{\theta}_B(x) = \frac{E\big[\theta w(\theta) \mid x\big]}{E\big[w(\theta) \mid x\big]}
   $$

3. **绝对值损失 $L(\theta, a) = \lvert a - \theta \rvert$**：将积分在 $a$ 处拆成 $(-\infty, a)$ 和 $(a, +\infty)$ 两段用变限积分求导：

   $$
   \frac{\mathrm{d}}{\mathrm{d}a}\left[ \int_{-\infty}^a (a - \theta)\pi(\theta\mid x)\,\mathrm{d}\theta + \int_a^{+\infty} (\theta - a)\pi(\theta\mid x)\,\mathrm{d}\theta \right] = \int_{-\infty}^a \pi(\theta\mid x)\,\mathrm{d}\theta - \int_a^{+\infty} \pi(\theta\mid x)\,\mathrm{d}\theta = 0
   $$

   即后验左尾概率等于右尾概率 $F_{\theta\mid x}(a) = \dfrac{1}{2}$，最优解是**后验中位数**！
4. **0-1 小邻域损失（容忍半宽 $\varepsilon \to 0^+$）**：损失在 $\lvert a - \theta \rvert \le \varepsilon$ 内为 $0$、外为 $1$，最小化损失等价于最大化窗口概率 $\int_{a-\varepsilon}^{a+\varepsilon} \pi(\theta\mid x)\,\mathrm{d}\theta \approx 2\varepsilon\,\pi(a \mid x)$，最优解是使后验密度取最大值的**最大后验估计（MAP，即后验众数）**：$\hat{\theta}_{\text{MAP}} = \arg\max_{\theta} \pi(\theta \mid x)$。（当先验为均匀常数时，MAP 直接退化为极大似然估计 MLE；当先验为高斯 $N(0, \tau^2)$ 时，MAP 就是带 $L_2$ 正则项的最大似然！）

## 贝叶斯可信区间、假设检验与序贯决策延伸

站在后验分布 $\pi(\theta \mid x)$ 上，区间估计与假设检验比经典频率方法还要直白：

- **可信区间（Credible Interval）**：给定样本 $x$ 后，由于 $\theta$ 本身是服从 $\pi(\theta \mid x)$ 的随机变量，若常数区间 $[\hat{\theta}_L(x), \hat{\theta}_U(x)]$ 满足 $\int_{\hat{\theta}_L}^{\hat{\theta}_U} \pi(\theta \mid x)\,\mathrm{d}\theta = 1 - \alpha$，就称其为可信水平 $1-\alpha$ 的**可信区间**。注意与第 7 讲经典置信区间的语义差异：在贝叶斯框架下，**确实可以直接说“给定当前观测数据后，参数 $\theta$ 落在该区间内的后验概率为 $1-\alpha$”**！
- **贝叶斯假设检验**：检验 $H_0 : \theta \in \Theta_0 \text{ vs } H_1 : \theta \in \Theta_1$，直接算两个集合的后验概率 $\alpha_0 = P(\theta \in \Theta_0 \mid x) = \int_{\Theta_0} \pi(\theta \mid x)\,\mathrm{d}\theta$ 与 $\alpha_1 = P(\theta \in \Theta_1 \mid x) = 1 - \alpha_0$。在对称 0-1 误判损失下，谁的后验概率大就选谁：若 **$\dfrac{\alpha_0}{\alpha_1} > 1$（即 $\alpha_0 > 1/2$）则接受 $H_0$，否则拒绝 $H_0$**。
- **延伸视野：Minimax 准则与有抽样成本的序贯决策（课程大作业衔接）**：如果没有可靠的先验分布，统计者为了稳妥，可以采取最小化“最坏自然状态下风险”的 **Minimax（极小化极大）准则**：$\inf_\delta \sup_{\theta \in \Theta} R(\theta, \delta)$（对应自然界选择最不利先验的零和博弈）。更进一步，Arrow、Blackwell 与 Girshick（1949）将抽样成本纳入了决策：每多抽一个样本要付检测费 $c$，总风险为 $E[L(\theta, D)] + E[C_T]$。每一步观察后更新后验概率，比较“立刻停止做最优决策的后验风险”与“付成本再多看一个样本的期望未来最小风险”。在二元假设下，这自然划出上下两条后验概率（或似然比）阈值：超出上界停机判 $H_1$，低于下界停机判 $H_0$，夹在中间则继续抽样——这与 Wald 著名的**序贯概率比检验（SPRT）**一脉相承。

**思考与小练 1（2022 秋北航期末真题第 4(3) 问原题，10 分）**：设 $x_1, x_2, \dots, x_n$ 是来自指数分布 $p(x \mid \theta) = \dfrac{1}{\theta}e^{-x/\theta}$（$x > 0, \theta > 0$）的样本。设参数 $\theta$ 的先验分布为逆伽马分布 $\mathrm{IG}(\alpha, \lambda)$，密度为

$$
\pi(\theta) = \frac{\lambda^\alpha}{\Gamma(\alpha)} \theta^{-(\alpha + 1)} e^{-\frac{\lambda}{\theta}}, \qquad \theta > 0 \quad (\alpha > 0, \lambda > 0)
$$

求参数 $\theta$ 的后验平均估计（即平方损失下的 Bayes 估计，已知 $\Gamma(z+1) = z\Gamma(z)$）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：用“只盯 $\theta$ 核”口诀写出似然核 $\theta^{-n} e^{-\sum x_i / \theta}$ 乘以先验核 $\theta^{-(\alpha+1)} e^{-\lambda / \theta}$，合并同底数幂和指数识别出新的逆伽马参数，最后用正规性算一次积分求出后验期望。

**完整解答**：

样本联合密度为 $p(x_1, \dots, x_n \mid \theta) = \theta^{-n} \exp\left(-\dfrac{1}{\theta}\sum_{i=1}^n x_i\right)$。由贝叶斯公式，后验密度关于 $\theta$（$\theta > 0$）满足：

$$
\pi(\theta \mid x_1, \dots, x_n) \propto p(x_1, \dots, x_n \mid \theta)\,\pi(\theta) \propto \theta^{-n} e^{-\frac{1}{\theta}\sum_{i=1}^n x_i} \cdot \theta^{-(\alpha + 1)} e^{-\frac{\lambda}{\theta}} = \theta^{-(n + \alpha + 1)} \exp\left\{ -\frac{\lambda + \sum_{i=1}^n x_i}{\theta} \right\}
$$

对比逆伽马分布密度核可知，后验分布仍为逆伽马分布 $\mathrm{IG}\left(n + \alpha,\; \lambda + \sum_{i=1}^n x_i\right)$，补齐归一化常数后的精确后验密度为：

$$
\pi(\theta \mid x_1, \dots, x_n) = \frac{\left(\lambda + \sum_{i=1}^n x_i\right)^{n + \alpha}}{\Gamma(n + \alpha)} \theta^{-(n + \alpha + 1)} \exp\left\{ -\frac{\lambda + \sum_{i=1}^n x_i}{\theta} \right\}, \qquad \theta > 0
$$

下面计算后验均值（当 $n \ge 1, \alpha > 0$ 时必有 $n + \alpha > 1$，积分收敛）。记 $A = n + \alpha,\; B = \lambda + \sum_{i=1}^n x_i$：

$$
\hat{\theta}_B = E(\theta \mid x_1, \dots, x_n) = \int_0^{+\infty} \theta \cdot \frac{B^A}{\Gamma(A)} \theta^{-(A + 1)} e^{-B/\theta}\,\mathrm{d}\theta = \frac{B^A}{\Gamma(A)} \int_0^{+\infty} \theta^{-((A - 1) + 1)} e^{-B/\theta}\,\mathrm{d}\theta
$$

后面的积分正是 $\mathrm{IG}(A - 1, B)$ 的归一化常数倒数 $\dfrac{\Gamma(A - 1)}{B^{A - 1}}$！结合 $\Gamma(A) = (A - 1)\Gamma(A - 1)$：

$$
\hat{\theta}_B = \frac{B^A}{\Gamma(A)} \cdot \frac{\Gamma(A - 1)}{B^{A - 1}} = \frac{B}{A - 1} = \frac{\lambda + \sum_{i=1}^n x_i}{n + \alpha - 1}
$$

**易错提醒**：看清分母是 **$n + \alpha - 1$**（减 $1$！），而如果是 $\mathrm{Exp}(\lambda)$ 配伽马先验 $\mathrm{Ga}(\alpha, \beta)$ 求速率 $\lambda$ 的后验均值，结果则是 $\dfrac{\alpha + n}{\beta + \sum x_i}$（不减 $1$！）。考场上花 20 秒像上面那样用归一化核比一下幂次，永远不会记串。

</details>

**思考与小练 2（加权平方损失与绝对值损失实战，改编自北航贝叶斯课件例题）**：
（1）设 $X_1, \dots, X_n \overset{\text{i.i.d.}}{\sim} N(0, \theta)$（即方差为 $\theta > 0$），$\theta$ 的先验分布为 $\mathrm{IG}(\alpha, \lambda)$。求尺度不变相对平方损失函数 $L(\theta, a) = \dfrac{(a - \theta)^2}{\theta^2}$ 下 $\theta$ 的 Bayes 估计。
（2）设单次二项试验 $X \sim B(2, \theta)$ 观测到 $X = 2$，先验分布为无信息均匀分布 $\theta \sim U(0, 1)$。分别求平方损失、绝对值损失、MAP 准则下 $\theta$ 的 Bayes 估计，并求 $\theta$ 的可信水平为 $1 - \alpha$ 的单侧可信下限。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第（1）问中损失函数属于加权平方损失 $w(\theta)(a - \theta)^2$，权重 $w(\theta) = \theta^{-2}$，套公式 $\hat{\theta}_B = \dfrac{E[\theta^{-1} \mid x]}{E[\theta^{-2} \mid x]}$（注意若 $\theta \sim \mathrm{IG}(A, B)$，其倒数 $Y = 1/\theta \sim \mathrm{Ga}(A, B)$，算正幂次期望快如闪电！）；第（2）问直接算 $\mathrm{Beta}(3, 1)$ 的密度 $3\theta^2$。

**完整解答**：

（1）样本似然核为 $\theta^{-n/2} \exp\left(-\dfrac{\sum_{i=1}^n x_i^2}{2\theta}\right)$，乘以先验核 $\theta^{-(\alpha+1)} e^{-\lambda/\theta}$ 得后验核：

$$
\pi(\theta \mid x) \propto \theta^{-\left(\alpha + \frac{n}{2} + 1\right)} \exp\left\{ -\frac{\lambda + \frac{1}{2}\sum_{i=1}^n x_i^2}{\theta} \right\} \implies \theta \mid x \sim \mathrm{IG}(A, B)
$$

其中 $A = \alpha + \dfrac{n}{2},\; B = \lambda + \dfrac{1}{2}\sum_{i=1}^n x_i^2$。令 $Y = 1/\theta$，则给定 $x$ 后 $Y \sim \mathrm{Ga}(A, B)$！因此 $E(Y \mid x) = \dfrac{A}{B}$，且 $E(Y^2 \mid x) = \mathrm{Var}(Y \mid x) + [E(Y \mid x)]^2 = \dfrac{A}{B^2} + \dfrac{A^2}{B^2} = \dfrac{A(A + 1)}{B^2}$。

由加权平方损失定理（$w(\theta) = \theta^{-2}$）：

$$
\hat{\theta}_B(x) = \frac{E\big[\theta \cdot \theta^{-2} \mid x\big]}{E\big[\theta^{-2} \mid x\big]} = \frac{E(Y \mid x)}{E(Y^2 \mid x)} = \frac{A / B}{A(A + 1) / B^2} = \frac{B}{A + 1} = \frac{\lambda + \frac{1}{2}\sum_{i=1}^n x_i^2}{\alpha + \frac{n}{2} + 1}
$$

（2）似然为 $P(X = 2 \mid \theta) = \theta^2$，先验为 $\pi(\theta) = 1$（$0 < \theta < 1$），故后验密度为 $\pi(\theta \mid X=2) = 3\theta^2$（$0 < \theta < 1$，即 $\mathrm{Beta}(3, 1)$），后验分布函数为 $F(\theta \mid X=2) = \int_0^\theta 3t^2\,\mathrm{d}t = \theta^3$。

- **平方损失（后验均值）**：$\hat{\theta}_{\text{mean}} = \int_0^1 \theta \cdot 3\theta^2\,\mathrm{d}\theta = \dfrac{3}{4} = 0.75$；
- **绝对值损失（后验中位数）**：令 $F(m \mid X=2) = m^3 = \dfrac{1}{2}$，解得 $\hat{\theta}_{\text{med}} = 2^{-1/3} \approx 0.7937$；
- **MAP 估计（后验众数）**：$3\theta^2$ 在 $[0, 1]$ 上单调递增，在右边界取最大，故 $\hat{\theta}_{\text{MAP}} = 1$；
- **$1 - \alpha$ 单侧可信下限 $\theta_L$**：要求 $P(\theta \ge \theta_L \mid X=2) = 1 - \theta_L^3 = 1 - \alpha \implies \theta_L^3 = \alpha$，故可信下限为 **$\theta_L = \alpha^{1/3}$**。

**易错提醒**：看第（2）问三个数 $0.75 < 0.7937 < 1$ 的排列顺序——因为后验密度 $3\theta^2$ 是左偏分布（左边长尾拖向 $0$，峰值挤在右端 $1$），均值被左尾拉得最靠左，中位数居中，众数最靠右，三者只有在单峰对称后验分布（如正态后验）下才会完全重合！

</details>

**思考与小练 3（贝叶斯假设检验实战，源自北航贝叶斯课件例题）**：设二项抽样 $X \sim B(5, \theta)$，取无信息先验 $\theta \sim U(0, 1)$。考虑假设检验问题：

$$
H_0 : \theta \le \frac{1}{2} \quad \text{vs} \quad H_1 : \theta > \frac{1}{2}
$$

试求贝叶斯假设检验的判决法则（即观测到 $X = 0, 1, 2, 3, 4, 5$ 中哪些值时拒绝 $H_0$）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先写出给定 $X = k$ 后 $\theta$ 的后验分布 $\mathrm{Beta}(k+1, 6-k)$，利用 Beta 分布当两个参数大小关系互换时关于 $\theta = 1/2$ 的对称性，不用算积分就能直接判断 $P(\theta \le 1/2 \mid X = k)$ 跟 $1/2$ 谁大谁小！

**完整解答**：

给定观测值 $X = k$（$k \in \{0, 1, 2, 3, 4, 5\}$），似然为 $\binom{5}{k}\theta^k(1-\theta)^{5-k}$，乘以均匀先验 $\pi(\theta) = 1$ 后，后验分布为 **$\theta \mid (X = k) \sim \mathrm{Beta}(k + 1,\; 6 - k)$**，密度函数为：

$$
\pi(\theta \mid X = k) = \frac{6!}{k!(5-k)!} \theta^k (1 - \theta)^{5 - k}, \qquad 0 < \theta < 1
$$

我们要比较 $\alpha_0(k) = P(\theta \le 1/2 \mid X = k)$ 与 $\alpha_1(k) = P(\theta > 1/2 \mid X = k) = 1 - \alpha_0(k)$ 的大小。利用对称代换 $u = 1 - \theta$：

- 当 $k = 0, 1, 2$ 时，左指数 $k < 5 - k$（右指数），在 $\theta \in (0, 1/2)$ 上恒有 $\theta^k (1-\theta)^{5-k} > (1-\theta)^k \theta^{5-k}$，即左半区间密度严格高于右半区间对称位置密度！因此 $\alpha_0(k) > \frac{1}{2} > \alpha_1(k)$，后验比值 $\alpha_0 / \alpha_1 > 1$，**接受 $H_0$**；
- 当 $k = 3, 4, 5$ 时，左指数 $k > 5 - k$，右半区间 $(1/2, 1)$ 上密度严格占优，故 $\alpha_0(k) < \frac{1}{2} < \alpha_1(k)$（例如 $k=3$ 时 $\alpha_0(3) = \int_0^{1/2} 30\theta^3(1-\theta)^2\,\mathrm{d}\theta = \frac{5}{16} = 0.3125 < 0.5$），**拒绝 $H_0$**。

综上，贝叶斯检验的拒绝域为 **$W = \{X \in \{3, 4, 5\}\}$**（观测成功次数过半即判 $\theta > 1/2$）。

**易错提醒**：对比经典频率检验——在水平 $\alpha = 0.05$ 下检验 $H_0 : \theta \le 1/2$，就算 $5$ 次全成功（$X=5$），在 $\theta=1/2$ 下 $P(X=5) = (1/2)^5 = 0.03125 < 0.05$ 勉强拒绝，而 $X = 4$ 时 $P(X \ge 4) = 6/32 = 0.1875 > 0.05$ 根本不能拒绝 $H_0$！因为经典检验高度不对称地保护 $H_0$（宁可漏判绝不错杀），而对称 0-1 损失下的贝叶斯检验把 $H_0$ 和 $H_1$ 放在完全平等的天平上比后验概率。

</details>
