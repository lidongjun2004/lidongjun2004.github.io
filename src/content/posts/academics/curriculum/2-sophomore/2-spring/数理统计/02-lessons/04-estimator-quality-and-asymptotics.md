---
title: "第 4 讲：估计量的评价、均方误差与渐近性质"
description: "拆解小样本下的无偏性、有效性与均方误差偏差-方差分解，掌握大样本下的相合性判据与极大似然估计的渐近正态性。"
date: 2026-08-27
updated: 2026-12-03
tags: ["数学"]
---

上一讲我们看到，针对同一个未知参数 $\theta$，矩估计能造出一个统计量，极大似然估计能造出另一个统计量，甚至随便抓第一个样本点 $X_1$ 也能当估计量。考场上和工程里自然要问：**这么多候选估计量摆在面前，到底按什么尺子评判谁好谁坏？**

千万记住一条前提：估计量 $\hat{\theta}(X_1, \dots, X_n)$ 是随机变量，绝不能拿某一次抽样凑巧蒙得准不准来论英雄（哪怕一个永远输出常数 $5$ 的废品估计量，在真值碰巧等于 $5$ 时误差也是 $0$！），所有评价标准都必须站在**抽样分布整体表现**和**参数空间全局 $\theta \in \Theta$** 上说话。课程将这套尺子分为两大类：**有限样本准则**（无偏性、有效性、均方误差）与**大样本渐近准则**（相合性、渐近正态性）。

## 无偏性与渐近无偏性：准星有没有偏

打靶时最怕瞄准镜本身歪了——不管打多少发，弹着点中心永远偏在靶心左边。统计上要求估计量的数学期望对参数空间内**每一个**可能的真值 $\theta \in \Theta$ 都正好对准 $\theta$：

$$
E_\theta(\hat{\theta}) = \theta, \qquad \forall \theta \in \Theta
$$

满足上式的 $\hat{\theta}$ 称为 $\theta$ 的**无偏估计**；差值 $\mathrm{Bias}_\theta(\hat{\theta}) = E_\theta(\hat{\theta}) - \theta$ 称为偏差（系统误差）。若小样本下有偏，但满足 $\lim_{n \to \infty} E_\theta(\hat{\theta}_n) = \theta$，则退一步称为**渐近无偏估计**。

拿到一个估计量验算无偏性时，如果发现 $E_\theta(\hat{\theta}) = c_n \theta$（其中系数 $c_n$ 只依赖样本量 $n$、不含未知参数 $\theta$），只需两边同除以 $c_n$，就能立刻通过**修偏技术**造出无偏估计 $\hat{\theta}_{\text{修}} = \hat{\theta} / c_n$！我们核对三个最常考的修偏案例：

1. **总体方差估计**：样本二阶中心矩 $S_n^2 = \frac{1}{n}\sum (X_i - \bar{X})^2$ 满足 $E(S_n^2) = \frac{n-1}{n}\sigma^2$，有偏但渐近无偏；乘以 $\frac{n}{n-1}$ 修偏即得无偏样本方差 $S^2$。
2. **均匀分布 $U(0, \theta)$ 的上界估计**：MLE 为 $X_{(n)}$，其密度为 $p_n(y) = \frac{n}{\theta^n}y^{n-1} I(0 < y < \theta)$。积分算期望：

   $$
   E[X_{(n)}] = \int_0^\theta y \cdot \frac{n}{\theta^n} y^{n-1}\,\mathrm{d}y = \frac{n}{n+1}\theta < \theta
   $$

   这很符合直觉：$n$ 个点全落在 $(0, \theta)$ 内部，最大值 $X_{(n)}$ 永远小于 $\theta$，期望自然偏小！它是渐近无偏估计，乘上修偏系数 $\dfrac{n+1}{n}$ 立得无偏估计 **$\hat{\theta}_1 = \dfrac{n+1}{n}X_{(n)}$**。
3. **无偏性不具备非线性传递性（头号判断题雷区）**！已知 $E(S^2) = \sigma^2$，那么样本标准差 $S = \sqrt{S^2}$ 是总体标准差 $\sigma$ 的无偏估计吗？**绝对不是！** 因为平方根函数 $g(u) = \sqrt{u}$ 是严格凹函数，只要随机变量 $S^2$ 不退化为常数，由严格 **Jensen 不等式**必有：

   $$
   E(S) = E\big[\sqrt{S^2}\big] < \sqrt{E(S^2)} = \sigma
   $$

   在正态总体 $N(\mu, \sigma^2)$ 下，我们可以借助 $U = \frac{(n-1)S^2}{\sigma^2} \sim \chi^2(n-1) = \mathrm{Ga}\left(\frac{n-1}{2}, \frac{1}{2}\right)$ 精确算出修偏系数：

   $$
   E(S) = \frac{\sigma}{\sqrt{n-1}} E\big(U^{1/2}\big) = \frac{\sigma}{\sqrt{n-1}} \int_0^{+\infty} u^{1/2} \frac{(1/2)^{(n-1)/2}}{\Gamma\big(\frac{n-1}{2}\big)} u^{\frac{n-1}{2} - 1} e^{-u/2}\,\mathrm{d}u = \sqrt{\frac{2}{n-1}}\frac{\Gamma(n/2)}{\Gamma\big(\frac{n-1}{2}\big)}\,\sigma
   $$

   令 $c_n = \sqrt{\dfrac{n-1}{2}}\dfrac{\Gamma\big(\frac{n-1}{2}\big)}{\Gamma(n/2)}$，则 $c_n S$ 才是正态标准差 $\sigma$ 的无偏估计（当 $n \to \infty$ 时由斯特林公式可证 $c_n \to 1$，$S$ 渐近无偏）。同理，$E(\bar{X}) = \lambda$ 时，$1/\bar{X}$ 也绝不是 $1/\lambda$ 的无偏估计。**只有线性函数 $a\hat{\theta} + b$ 才能直接保持无偏性**。

## 有效性与均方误差（MSE）：平衡“准”与“稳”

### 1. 有效性（无偏俱乐部内部的比武）

如果两个估计量 $\hat{\theta}_1$ 和 $\hat{\theta}_2$ **都是 $\theta$ 的无偏估计**（准星都对准了靶心），自然谁的弹着点更密集（方差更小）谁就更优。若对一切 $\theta \in \Theta$ 都有

$$
\mathrm{Var}_\theta(\hat{\theta}_1) \le \mathrm{Var}_\theta(\hat{\theta}_2)
$$

且至少存在一个 $\theta_0 \in \Theta$ 使严格不等号成立，则称 **$\hat{\theta}_1$ 比 $\hat{\theta}_2$ 有效**。

看课件例 6.2.3 的惊人对比：对 $U(0, \theta)$，修偏后的极值估计 $\hat{\theta}_1 = \frac{n+1}{n}X_{(n)}$ 与矩估计 $\hat{\theta}_2 = 2\bar{X}$（因 $E(X)=\theta/2$）都是 $\theta$ 的无偏估计。算它俩的方差：

- 对 $\hat{\theta}_2 = 2\bar{X}$：单个 $U(0, \theta)$ 方差为 $\theta^2/12$，故 $\mathrm{Var}(\hat{\theta}_2) = 4\,\mathrm{Var}(\bar{X}) = 4 \cdot \dfrac{\theta^2}{12n} = \dfrac{\theta^2}{3n}$；
- 对 $\hat{\theta}_1 = \frac{n+1}{n}X_{(n)}$：先算 $E[X_{(n)}^2] = \int_0^\theta y^2 \frac{n}{\theta^n}y^{n-1}\,\mathrm{d}y = \frac{n}{n+2}\theta^2$，故 $\mathrm{Var}(X_{(n)}) = \left[\frac{n}{n+2} - \left(\frac{n}{n+1}\right)^2\right]\theta^2 = \frac{n}{(n+1)^2(n+2)}\theta^2$，乘以 $\left(\frac{n+1}{n}\right)^2$ 立得

  $$
  \mathrm{Var}(\hat{\theta}_1) = \frac{\theta^2}{n(n + 2)}
  $$

当 $n > 1$ 时，$n(n+2) > 3n$，$\hat{\theta}_1$ 比 $\hat{\theta}_2$ 有效得多！假如有 $n = 100$ 个样本点，$\mathrm{Var}(2\bar{X}) = \theta^2 / 300$，而 $\mathrm{Var}\big(\frac{101}{100}X_{(100)}\big) = \theta^2 / 10200$，方差直接小了三十多倍！原因在于充分统计量是 $X_{(n)}$，矩估计 $2\bar{X}$ 把大量中间点的无用随机抖动搀和了进来，方差只能按 $O(1/n)$ 衰减，而边界极值估计方差按 **$O(1/n^2)$** 超高速衰减。

### 2. 均方误差（MSE）：当有偏估计反超无偏估计

如果一个估计量带有一丁点偏差，但方差却大幅下降，怎么跟无偏估计同台比高低？我们直接度量估计值偏离真值 $\theta$ 的平均平方距离，定义**均方误差（Mean Squared Error）**：

$$
\mathrm{MSE}_\theta(\hat{\theta}) = E_\theta\big[(\hat{\theta} - \theta)^2\big]
$$

在括号里插进一个自身期望 $E(\hat{\theta})$ 拆平方，交叉项 $2\big[E(\hat{\theta}) - \theta\big] E\big[\hat{\theta} - E(\hat{\theta})\big] = 0$，立刻得到贯穿现代统计学与机器学习的**偏差-方差分解公式**：

$$
\mathrm{MSE}_\theta(\hat{\theta}) = E_\theta\Big[\big(\hat{\theta} - E(\hat{\theta}) + E(\hat{\theta}) - \theta\big)^2\Big] = \mathrm{Var}_\theta(\hat{\theta}) + \big[\mathrm{Bias}_\theta(\hat{\theta})\big]^2
$$

千万不要产生“无偏估计一定比有偏估计好”的执念！我们亲手算一个颠覆直觉的例子：设 $X_1, \dots, X_n \overset{\text{i.i.d.}}{\sim} N(\mu, \sigma^2)$，我们在形如 $T_c = c \sum_{i=1}^n (X_i - \bar{X})^2 = c(n-1)S^2$ 的统计量族中寻找使 $\mathrm{MSE}(T_c)$ 最小的常数 $c$。

已知 $U = \frac{(n-1)S^2}{\sigma^2} \sim \chi^2(n-1)$，故 $E(U) = n-1,\; \mathrm{Var}(U) = 2(n-1)$。而 $T_c = c\sigma^2 U$，于是：

$$
\mathrm{MSE}(T_c) = \mathrm{Var}(c\sigma^2 U) + \big[E(c\sigma^2 U) - \sigma^2\big]^2 = \sigma^4 \Big[ 2(n-1)c^2 + \big((n-1)c - 1\big)^2 \Big]
$$

对 $c$ 求导令其为 $0$：$4(n-1)c + 2(n-1)\big[(n-1)c - 1\big] = 0 \implies 2c + (n-1)c - 1 = 0$，解得全局最优系数为 **$c^* = \dfrac{1}{n + 1}$**！对比三个经典系数的均方误差：

| 估计量 | 形式 | 是否有偏 | 均方误差 $\mathrm{MSE}$ |
| --- | --- | --- | --- |
| 无偏样本方差 $S^2$ | $\dfrac{1}{n-1}\sum (X_i - \bar{X})^2$ | 无偏 | $\dfrac{2}{n-1}\sigma^4$ |
| 极大似然估计 $S_n^2$ | $\dfrac{1}{n}\sum (X_i - \bar{X})^2$ | 有偏 | $\dfrac{2n - 1}{n^2}\sigma^4$ |
| 最优压缩估计 $T_{c^*}$ | $\dfrac{1}{n+1}\sum (X_i - \bar{X})^2$ | 有偏 | $\dfrac{2}{n+1}\sigma^4$ |

看清楚了：对一切 $\sigma^2 > 0$ 和 $n \ge 2$，都有 $\dfrac{2}{n+1} < \dfrac{2n-1}{n^2} < \dfrac{2}{n-1}$！不仅除以 $n+1$ 击败了无偏估计 $S^2$，就连有偏的 MLE $S_n^2$ 在均方误差意义下也严格击败了无偏估计 $S^2$！适度向零收缩（引入微小负偏差）换取方差更大幅度的下降，正是第 14 讲多元回归中**岭回归（Ridge）与 Lasso 正则化**的底层数学机制。

## 大样本底线：相合性及其两大判据

样本容量有限时允许有一点误差，但如果样本量 $n \to \infty$ 源源不断涌入，估计量 $\hat{\theta}_n$ 还不肯收敛到真值 $\theta$（比如不管抽多少个样本，永远只看第一个数 $\hat{\theta}_n = X_1$，虽然它完全无偏，但误差永远不减小！），这种估计量在统计上直接判死刑。

**相合性（Consistency，又称一致性）定义**：设 $\hat{\theta}_n = \hat{\theta}_n(X_1, \dots, X_n)$ 为估计量序列，若对任意 $\varepsilon > 0$ 和任意 $\theta \in \Theta$，都有

$$
\lim_{n \to \infty} P_\theta\big( \lvert \hat{\theta}_n - \theta \rvert > \varepsilon \big) = 0 \qquad \big(\text{即 } \hat{\theta}_n \xrightarrow{P} \theta\big)
$$

则称 $\hat{\theta}_n$ 是 $\theta$ 的**相合估计**。考场上证明相合性绝不用硬算概率极限，专门抓牢以下三条武器：

1. **大数定律**：由辛钦大数定律，只要总体 $k$ 阶矩 $\mu_k = E(X^k)$ 有限，样本矩 $A_k = \frac{1}{n}\sum_{i=1}^n X_i^k \xrightarrow{P} \mu_k$ 必然成立！
2. **均方收敛判据（切比雪夫不等式推论，课件定理 6.2.1）**：由切比雪夫不等式 $P(\lvert \hat{\theta}_n - \theta \rvert > \varepsilon) \le \dfrac{E[(\hat{\theta}_n - \theta)^2]}{\varepsilon^2} = \dfrac{\mathrm{Var}(\hat{\theta}_n) + [\mathrm{Bias}(\hat{\theta}_n)]^2}{\varepsilon^2}$，只要同时验证两条极限：

   $$
   \lim_{n \to \infty} E_\theta(\hat{\theta}_n) = \theta \quad (\text{渐近无偏}), \qquad \lim_{n \to \infty} \mathrm{Var}_\theta(\hat{\theta}_n) = 0 \quad (\text{方差趋零})
   $$

   就立即证得 $\hat{\theta}_n$ 是 $\theta$ 的相合估计！例如证明 $U(0, \theta)$ 的 MLE $X_{(n)}$ 相合：$E[X_{(n)}] = \frac{n}{n+1}\theta \to \theta$，$\mathrm{Var}(X_{(n)}) = \frac{n}{(n+1)^2(n+2)}\theta^2 \to 0$，两行字直接证毕。
3. **连续映射定理（课件定理 6.2.2）**：若 $\hat{\theta}_{n1}, \dots, \hat{\theta}_{nk}$ 分别是 $\theta_1, \dots, \theta_k$ 的相合估计，且 $g(\theta_1, \dots, \theta_k)$ 是连续函数，则 $g(\hat{\theta}_{n1}, \dots, \hat{\theta}_{nk})$ 必是 $g(\theta_1, \dots, \theta_k)$ 的相合估计。结合大数定律立刻推出：**绝大多数连续反解得到的矩估计（样本均值、样本方差 $S^2$ 与 $S_n^2$、样本标准差 $S$、样本变异系数 $S/\bar{X}$）天然都是相合估计！**

## 渐近正态性与 MLE 的大样本王牌

相合性只回答了“最终会不会收敛到 $\theta$”，没回答“收敛速度有多快、大样本误差大概在什么范围”。如果存在趋于 $0$ 的正数序列 $\sigma_n(\theta) \to 0$，使得标准化误差依分布收敛于标准正态分布：

$$
\frac{\hat{\theta}_n - \theta}{\sigma_n(\theta)} \xrightarrow{d} N(0, 1) \quad (n \to \infty)
$$

我们就称 $\hat{\theta}_n$ 具有**渐近正态性**，记为 $\hat{\theta}_n \sim AN\big(\theta, \sigma_n^2(\theta)\big)$，其中 $\sigma_n^2(\theta)$ 称为**渐近方差**。（注意逻辑单向蕴涵：由于定义了 $\sigma_n(\theta) \to 0$，由 Slutsky 定理 $\hat{\theta}_n - \theta = \sigma_n(\theta) \cdot \frac{\hat{\theta}_n - \theta}{\sigma_n(\theta)} \xrightarrow{P} 0 \cdot Z = 0$，**渐近正态一定推出相合**；反之相合未必渐近正态，如 $U(0,\theta)$ 中 $n(\theta - X_{(n)}) \xrightarrow{d} \mathrm{Exp}(1/\theta)$，极限是指数分布而非正态分布！）

为什么极大似然估计在统计学里地位如此显赫？课件定理 6.2.5 给出了答案：在支撑集不含参数、对数密度三阶可导且被可积函数控制、Fisher 信息量 $0 < I(\theta) = E\left[\left(\dfrac{\partial \ln p(X;\theta)}{\partial \theta}\right)^2\right] < \infty$ 的正则条件下，极大似然估计 $\hat{\theta}_n$ 不仅相合，而且自动拥有渐近正态性，且渐近方差恰好压到了下一讲要学的 Cramér-Rao 理论极限下界：

$$
\hat{\theta}_n \sim AN\left( \theta,\; \frac{1}{n I(\theta)} \right)
$$

例如正态分布 $N(\mu, \sigma^2)$ 中，单样本关于 $\sigma^2$ 的对数密度导数为 $\frac{\partial \ln p}{\partial (\sigma^2)} = \frac{(X-\mu)^2 - \sigma^2}{2\sigma^4}$，由于 $\frac{(X-\mu)^2}{\sigma^2} \sim \chi^2(1)$ 方差为 $2$，算得 $I(\sigma^2) = \frac{2\sigma^4}{4\sigma^8} = \frac{1}{2\sigma^4}$，直接读出方差 MLE 的大样本分布 $\hat{\sigma}^2 = S_n^2 \sim AN\left(\sigma^2,\; \dfrac{2\sigma^4}{n}\right)$。

## 核心概念辨析防错清单

考场概念辨析与判断题最爱把“无偏、渐近无偏、相合、极限期望”搅在一起设套，下面这组精确反例能帮你把边界划得清清楚楚：

- **无偏但不相合**：取 $\hat{\theta}_n = X_1$ 估计总体均值 $\mu$。对一切 $n$ 都有 $E(X_1) = \mu$（严格无偏），但 $\mathrm{Var}(X_1) = \sigma^2$ 不随 $n \to \infty$ 趋于 $0$，不收敛于常数 $\mu$，不相合！
- **有偏但相合**：正态方差 MLE $S_n^2$ 或均匀分布极值 $X_{(n)}$，有限样本有偏，但偏差与方差均随 $n \to \infty$ 趋于 $0$，完全相合。
- **相合但不无偏、甚至不渐近无偏（极易踩坑！）**：依概率收敛 $\hat{\theta}_n \xrightarrow{P} \theta$ **推不出**数学期望收敛 $E(\hat{\theta}_n) \to \theta$！构造反例：在 $\bar{X}_n \xrightarrow{P} \mu$ 基础上叠加一个“极小概率出现天价数值”的脉冲项 $Z_n$（令 $P(Z_n = e^n) = 1/n,\; P(Z_n = 0) = 1 - 1/n$），造出 $\hat{\theta}_n = \bar{X}_n + Z_n$。对任意 $\varepsilon > 0$，$P(Z_n > \varepsilon) = 1/n \to 0$，故 $\hat{\theta}_n \xrightarrow{P} \mu$ 依然是相合估计；然而 $E(\hat{\theta}_n) = \mu + \frac{e^n}{n} \to +\infty$，根本不渐近无偏！反过来，单靠渐近无偏但方差不趋于 $0$（如 $X_1 + 1/n$）也推不出相合。

**思考与小练 1（线性组合无偏估计的最优权重）**：设 $\hat{\theta}_1, \hat{\theta}_2$ 是未知参数 $\theta$ 的两个**相互独立**的无偏估计，已知方差分别为 $\sigma_1^2 = \mathrm{Var}(\hat{\theta}_1) > 0$ 和 $\sigma_2^2 = \mathrm{Var}(\hat{\theta}_2) > 0$。现构造线性组合估计 $\hat{\theta} = c_1 \hat{\theta}_1 + c_2 \hat{\theta}_2$：
（1）常数 $c_1, c_2$ 满足什么条件时，$\hat{\theta}$ 仍是 $\theta$ 的无偏估计？
（2）在保持无偏的前提下，如何选取 $c_1, c_2$ 使 $\hat{\theta}$ 最有效（方差最小）？最小方差是多少？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先对线性组合求期望，要求对**一切 $\theta$** 都等于 $\theta$ 导出权重和为 $1$；再消去 $c_2 = 1 - c_1$ 把方差写成关于 $c_1$ 的一元二次函数求极小值。

**完整解答**：

（1）计算期望：$E_\theta(\hat{\theta}) = c_1 E_\theta(\hat{\theta}_1) + c_2 E_\theta(\hat{\theta}_2) = (c_1 + c_2)\theta$。要使上式对参数空间中的未知真值恒等于 $\theta$（若参数空间含非零值），充要条件为 **$c_1 + c_2 = 1$**。

（2）将 $c_2 = 1 - c_1$ 代入方差，利用 $\hat{\theta}_1$ 与 $\hat{\theta}_2$ 相互独立：

$$
\mathrm{Var}(\hat{\theta}) = c_1^2 \sigma_1^2 + (1 - c_1)^2 \sigma_2^2 = (\sigma_1^2 + \sigma_2^2)c_1^2 - 2\sigma_2^2 c_1 + \sigma_2^2
$$

这是开口向上的二次函数，对 $c_1$ 求导令为 $0$：$2(\sigma_1^2 + \sigma_2^2)c_1 - 2\sigma_2^2 = 0$，解得最优权重为：

$$
c_1^* = \frac{\sigma_2^2}{\sigma_1^2 + \sigma_2^2} = \frac{1/\sigma_1^2}{1/\sigma_1^2 + 1/\sigma_2^2}, \qquad c_2^* = \frac{\sigma_1^2}{\sigma_1^2 + \sigma_2^2} = \frac{1/\sigma_2^2}{1/\sigma_1^2 + 1/\sigma_2^2}
$$

代回算得最小方差为 $\mathrm{Var}(\hat{\theta}^*) = \dfrac{\sigma_1^2 \sigma_2^2}{\sigma_1^2 + \sigma_2^2} = \dfrac{1}{1/\sigma_1^2 + 1/\sigma_2^2} < \min\{\sigma_1^2, \sigma_2^2\}$。

**易错提醒**：仔细品味这个最优权重的物理直觉——**谁的方差越小（精度 $1/\sigma_i^2$ 越高），就给谁越大的话语权**（即反方差/精度加权）！到第 6 讲推导正态-正态共轭先验的后验均值时，你会再次见到一模一样的精度加权结构。

</details>

**思考与小练 2（均匀分布极值的 MSE 最优压缩系数）**：设 $X_1, \dots, X_n \overset{\text{i.i.d.}}{\sim} U(0, \theta)$（$\theta > 0$）。对比极大似然估计 $X_{(n)}$ 与修偏无偏估计 $\frac{n+1}{n}X_{(n)}$，在形如 $T_c = c X_{(n)}$ 的一切线性缩放估计中，常数 $c$ 取何值时均方误差 $\mathrm{MSE}_\theta(T_c)$ 一致最小？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：直接用前文算好的 $E[X_{(n)}] = \frac{n}{n+1}\theta$ 和 $E[X_{(n)}^2] = \frac{n}{n+2}\theta^2$，把 $E[(cX_{(n)} - \theta)^2]$ 展开成关于 $c$ 的二次三项式求极小值点。

**完整解答**：

直接展开均方误差定义式：

$$
\mathrm{MSE}_\theta(cX_{(n)}) = E_\theta\big[(cX_{(n)} - \theta)^2\big] = c^2 E\big[X_{(n)}^2\big] - 2c\theta E\big[X_{(n)}\big] + \theta^2 = \theta^2 \left( \frac{n}{n+2}c^2 - \frac{2n}{n+1}c + 1 \right)
$$

对 $c$ 求导并令其等于 $0$：

$$
\frac{2n}{n+2}c - \frac{2n}{n+1} = 0 \implies c^* = \frac{n + 2}{n + 1}
$$

由于二次项系数 $\frac{n}{n+2} > 0$，且 $c^* = \dfrac{n+2}{n+1}$ 与未知参数 $\theta$ 无关，因此 **$\hat{\theta}_{\text{MSE}} = \dfrac{n+2}{n+1}X_{(n)}$** 在该类估计中具有一致最小均方误差！代入对比三者的 MSE：

- 极大似然估计（$c = 1$）：$\mathrm{MSE}(X_{(n)}) = \dfrac{2}{(n+1)(n+2)}\theta^2$；
- 无偏估计（$c = \frac{n+1}{n}$）：$\mathrm{MSE}\left(\frac{n+1}{n}X_{(n)}\right) = \dfrac{1}{n(n+2)}\theta^2$；
- 最优缩放估计（$c = \frac{n+2}{n+1}$）：$\mathrm{MSE}\left(\frac{n+2}{n+1}X_{(n)}\right) = \dfrac{1}{(n+1)^2}\theta^2$（严格小于前两者，因为 $(n+1)^2 = n^2+2n+1 > n(n+2) = n^2+2n$）。

**易错提醒**：$X_{(n)}$ 本身偏小（系数 $1$ 太保守），无偏估计乘 $\frac{n+1}{n}$ 一步修到位但略微放大了方差，折中乘一个稍小一点的放大倍数 $\frac{n+2}{n+1}$（注意 $\frac{n+2}{n+1} < \frac{n+1}{n}$），刚好实现偏差平方与方差的最佳平衡。

</details>

**思考与小练 3（验证双参数边界估计的相合性与渐近分布）**：设 $X_1, \dots, X_n \overset{\text{i.i.d.}}{\sim} \mathrm{Exp}(1/\theta)$（密度 $p(x;\theta) = \frac{1}{\theta}e^{-x/\theta} I(x>0)$）。
（1）设统计量 $T_n = n X_{(1)}$，判断 $T_n$ 是否为 $\theta$ 的无偏估计？是否为 $\theta$ 的相合估计？
（2）求 $\theta$ 的极大似然估计 $\hat{\theta}_n = \bar{X}$ 的渐近正态分布（包括当 $n=40$ 时的近似分布）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第（1）问先算 $X_{(1)}$ 的精确分布（第 1 讲已证 $X_{(1)} \sim \mathrm{Exp}(n/\theta)$），再看乘上 $n$ 以后的分布是否还跟 $n$ 有关！这是一个绝佳的“严格无偏却完全不相合”的自然统计量反例。

**完整解答**：

（1）由 $P(X_{(1)} > x) = [P(X_1 > x)]^n = (e^{-x/\theta})^n = e^{-nx/\theta}$（$x > 0$），知 $X_{(1)} \sim \mathrm{Exp}(n/\theta)$，其期望为 $\theta/n$，方差为 $\theta^2 / n^2$。

对 $T_n = n X_{(1)}$ 作数乘变换：$P(T_n > t) = P(X_{(1)} > t/n) = e^{-t/\theta}$，即对任意正整数 $n$，$T_n$ **恒服从与 $n$ 无关的指数分布 $\mathrm{Exp}(1/\theta)$**！于是：

- $E_\theta(T_n) = \theta$，故 $T_n$ **是 $\theta$ 的无偏估计**；
- 但 $\mathrm{Var}_\theta(T_n) = \theta^2$ 为正常数，对任意 $\varepsilon \in (0, \theta)$，$P(\lvert T_n - \theta \rvert > \varepsilon) \ge P(T_n > \theta + \varepsilon) = e^{-1 - \varepsilon/\theta} > 0$ 不趋于 $0$，故 $T_n$ **不是 $\theta$ 的相合估计**！

（2）总体均值 $E(X) = \theta$，方差 $\mathrm{Var}(X) = \theta^2$（同时单样本 Fisher 信息量 $I(\theta) = 1/\theta^2$）。由中心极限定理（或 MLE 渐近正态性定理），当 $n \to \infty$ 时：

$$
\frac{\sqrt{n}(\bar{X} - \theta)}{\theta} \xrightarrow{d} N(0, 1), \qquad \text{即 } \bar{X} \sim AN\left(\theta,\; \frac{\theta^2}{n}\right)
$$

特别地，当样本容量 $n = 40$ 时（北航第 2 周作业第 15 题），$\bar{X}$ 近似服从 $N\left(\theta,\; \dfrac{\theta^2}{40}\right)$。

**易错提醒**：看到 $n X_{(1)}$ 千万别以为带了 $n$ 就一定会收敛——$X_{(1)}$ 往 $0$ 缩小的速度刚好是 $1/n$，硬乘一个 $n$ 把尺度拉回原位后，随机涨落一点没消掉，和只抽 $1$ 个样本毫无二致！

</details>
