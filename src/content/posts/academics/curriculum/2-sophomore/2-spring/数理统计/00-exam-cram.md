---
title: "速成 · 数理统计"
description: "串联抽样分布、点估计、UMVUE、贝叶斯决策、置信区间、假设检验、方差分析与回归分析，汇总北航数理统计核心公式速查表、必考题型固定套路与跨章自测题。"
date: 2026-08-27
updated: 2026-12-03
tags: ["速成"]
---

考前复习《数理统计》，最忌讳把第 5～8 章和贝叶斯推断拆成几十个互不相干的零散公式硬背。整门课其实只围着同一件事打转：**手头拿到一组独立同分布样本 $X_1, \dots, X_n \overset{\text{i.i.d.}}{\sim} F_\theta$，怎样在不丢信息的前提下，把背后未知的总体规律挖出来、量化误差并作出可靠判决。**

顺着下面这条五步决策主线往下捋，每一章为什么存在、上下游怎么咬合，一眼就能看通透：

1. **第 5 章（统计量与抽样分布）——造零件、探底牌**：先把 $n$ 维样本无损浓缩成**充分统计量**（因子分解定理）或排成**次序统计量**；再摸清样本均值、样本方差组装出的 $\chi^2, t, F$ **三大抽样分布**与正态样本 Fisher 正交分解结论，给后续所有推断铺好概率标尺。
2. **第 6 章前半 + 贝叶斯（点估计与评价）——报出一个最靠谱的数**：频率学派用**矩估计**和**极大似然估计（MLE）**造点估计，再用无偏性、均方误差、相合性与渐近正态性挑好坏，并用 **Rao–Blackwell / Lehmann–Scheffé** 或 **Cramér–Rao 下界**锁定最优无偏估计 **UMVUE**；贝叶斯学派则乘上先验分布算出**后验分布**，按平方损失（后验均值）、加权平方损失或绝对值损失（后验中位数）做最小后验风险决策。
3. **第 6 章后半（区间估计）——给猜测套上误差护栏**：把点估计与待估参数拼成分布完全已知且不含未知参数的**枢轴量 $G(X; \theta)$**，卡住 $1 - \alpha$ 分位数反解不等式，得到单总体或两总体的置信区间。
4. **第 7 章（假设检验）——控制误判风险拍板“是或否”**：把第一类错误（拒真）概率锁死在显著性水平 $\alpha$ 以内，简单假设用 **Neyman–Pearson 引理**求 UMP 拒绝域，复合假设用枢轴量对偶或**广义似然比检验（GLRT）**；若连分布族都存疑，则上 **Pearson $\chi^2$ 拟合优度 / 列联表独立性检验**、正态性检验与游程/符号/秩和**非参数检验**。
5. **第 8 章（方差分析与回归分析）——拆解多组与变量关系的波动**：总离差平方和正交分解为“模型解释波动 $+$ 随机残差波动”，在分类自变量下化为比较 $r$ 个均值的 **ANOVA $F$ 检验**（配方差齐性检验与多重比较），在连续自变量下化为**线性回归最小二乘估计**、显著性检验与预测区间。

## 一、概率论基础分布核、期望与方差速查表

矩估计列方程、C-R 下界求导、贝叶斯后验“只盯核配常数”全靠这张表打底。考场拿到指数或伽马分布，**第一秒必须核对参数在分子还是分母**！

| 分布名称与记号 | 概率函数 / 密度函数（及其参数核） | 期望 $E(X)$ | 方差 $\mathrm{Var}(X)$ | 考场关键关联与可加性 |
| --- | --- | --- | --- | --- |
| 二项分布 $B(n, p)$ | $\binom{n}{k} p^k (1-p)^{n-k}$ | $np$ | $np(1-p)$ | 独立同 $p$ 可加；共轭先验 $\mathrm{Beta}(a, b)$ |
| 泊松分布 $P(\lambda)$ | $\dfrac{\lambda^k}{k!}e^{-\lambda}$ | $\lambda$ | $\lambda$ | 独立可加 $\sum X_i \sim P(n\lambda)$；共轭先验 $\mathrm{Ga}(\alpha, \beta)$ |
| 几何分布 $G(p)$ | $p(1-p)^{k-1}\;(k=1,2,\dots)$ | $\dfrac{1}{p}$ | $\dfrac{1-p}{p^2}$ | $P(X \le k) = 1 - q^k,\; P(X \ge k) = q^{k-1}\;(q=1-p)$ |
| 均匀分布 $U(a, b)$ | $\dfrac{1}{b-a} I(a < x < b)$ | $\dfrac{a+b}{2}$ | $\dfrac{(b-a)^2}{12}$ | 支撑集含参，**不满足 C-R 正则条件**；极值求导失效 |
| 指数（速率型）$\mathrm{Exp}(\lambda)$ | $\lambda e^{-\lambda x} I(x > 0)$ | $\dfrac{1}{\lambda}$ | $\dfrac{1}{\lambda^2}$ | 即 $\mathrm{Ga}(1, \lambda)$；$2\lambda \sum_{i=1}^n X_i \sim \chi^2(2n)$ |
| 指数（均值型）$\mathrm{Exp}(1/\theta)$ | $\dfrac{1}{\theta}e^{-x/\theta} I(x > 0)$ | $\theta$ | $\theta^2$ | $\dfrac{2}{\theta}\sum_{i=1}^n X_i \sim \chi^2(2n)$；共轭先验 $\mathrm{IG}(\alpha, \lambda)$ |
| 伽马分布 $\mathrm{Ga}(\alpha, \lambda)$ | $\dfrac{\lambda^\alpha}{\Gamma(\alpha)} x^{\alpha-1} e^{-\lambda x}\;(x>0)$ | $\dfrac{\alpha}{\lambda}$ | $\dfrac{\alpha}{\lambda^2}$ | **同速率 $\lambda$ 形状可加**；数乘 $cX \sim \mathrm{Ga}(\alpha, \lambda/c)$ |
| 逆伽马 $\mathrm{IG}(\alpha, \lambda)$ | $\dfrac{\lambda^\alpha}{\Gamma(\alpha)} \theta^{-(\alpha+1)} e^{-\lambda/\theta}\;(\theta>0)$ | $\dfrac{\lambda}{\alpha - 1}\;(\alpha>1)$ | $\dfrac{\lambda^2}{(\alpha-1)^2(\alpha-2)}$ | $Y \sim \mathrm{Ga}(\alpha, \lambda) \iff \theta = 1/Y \sim \mathrm{IG}(\alpha, \lambda)$ |
| 贝塔分布 $\mathrm{Beta}(a, b)$ | $\dfrac{\Gamma(a+b)}{\Gamma(a)\Gamma(b)} x^{a-1}(1-x)^{b-1}$ | $\dfrac{a}{a+b}$ | $\dfrac{ab}{(a+b)^2(a+b+1)}$ | $U(0,1)$ 第 $k$ 次序统计量 $\sim \mathrm{Beta}(k, n-k+1)$ |
| 正态分布 $N(\mu, \sigma^2)$ | $\dfrac{1}{\sqrt{2\pi}\sigma}e^{-\frac{(x-\mu)^2}{2\sigma^2}}$ | $\mu$ | $\sigma^2$ | $I(\mu) = \dfrac{1}{\sigma^2},\; I(\sigma^2) = \dfrac{1}{2\sigma^4}$（单样本信息量） |

## 二、抽样分布、充分性与点估计核心定理速查

### 1. 样本数字特征、次序统计量与三大分布

- **无分布假设通式**（只要二阶矩存在）：$E(\bar{X}) = \mu$，$\mathrm{Var}(\bar{X}) = \dfrac{\sigma^2}{n}$，$E(S^2) = \sigma^2$（展开桥：$\sum (X_i - \bar{X})^2 = \sum (X_i - \mu)^2 - n(\bar{X} - \mu)^2$）；若三阶中心矩 $\nu_3$ 存在，$\mathrm{Cov}(\bar{X}, S^2) = \dfrac{\nu_3}{n}$。
- **次序统计量 $X_{(1)} \le \dots \le X_{(n)}$**：
  - 连续型单个密度：$p_k(x) = \dfrac{n!}{(k-1)!(n-k)!}[F(x)]^{k-1}[1 - F(x)]^{n-k}p(x)$；
  - 极值分布函数：$F_{X_{(n)}}(x) = [F(x)]^n$，$F_{X_{(1)}}(x) = 1 - [1 - F(x)]^n$；
  - **离散型极值分布列（严禁套连续密度公式！）**：$P(X_{(n)} = k) = [P(X \le k)]^n - [P(X \le k-1)]^n$，$P(X_{(1)} = k) = [P(X \ge k)]^n - [P(X \ge k+1)]^n$。
- **三大抽样分布构造与分位数性质**（北航教材分位数统一为**左尾累积概率** $P(Y \le y_p) = p$）：
  - **卡方分布**：$Z_i \overset{\text{i.i.d.}}{\sim} N(0,1) \implies \sum_{i=1}^n Z_i^2 \sim \chi^2(n) = \mathrm{Ga}(n/2, 1/2)$，$E = n,\; \mathrm{Var} = 2n$；
  - **$t$ 分布**：$Z \sim N(0,1),\; U \sim \chi^2(n)$ 且 **$Z \perp U$** $\implies T = \dfrac{Z}{\sqrt{U/n}} \sim t(n)$，对称性 $t_\alpha(n) = -t_{1-\alpha}(n)$；
  - **$F$ 分布**：$U \sim \chi^2(m),\; V \sim \chi^2(n)$ 且 **$U \perp V$** $\implies F = \dfrac{U/m}{V/n} \sim F(m, n)$，倒数查表律 **$F_\alpha(m, n) = \dfrac{1}{F_{1-\alpha}(n, m)}$**（自由度互换！），且 $T \sim t(n) \implies T^2 \sim F(1, n)$。
- **正态样本 Fisher 正交分解定理**：$X_1, \dots, X_n \overset{\text{i.i.d.}}{\sim} N(\mu, \sigma^2) \implies$（1）$\bar{X} \sim N(\mu, \sigma^2/n)$；（2）$\dfrac{(n-1)S^2}{\sigma^2} \sim \chi^2(n-1)$；（3）**$\bar{X} \perp S^2$**。特别警惕：单个残差 $X_1 - \bar{X}$ 与 $S^2$ **不独立**，剥离后构造出的是 $t(n-2)$，满足 $\dfrac{(n-1)^2}{n\xi^2} - 1 = \dfrac{n-2}{T^2}$（其中 $\xi = \frac{X_1 - \bar{X}}{S},\; T \sim t(n-2)$）。
- **充分统计量因子分解定理**：$p(x_1, \dots, x_n; \theta) = g(T(x); \theta)\cdot h(x_1, \dots, x_n)$（**支撑集含参数时必须写成示性函数 $I(\{\cdot\})$ 乘进去**！）。

### 2. 点估计构造、评价标准、UMVUE 与贝叶斯推断

| 核心模块 | 关键公式与充要判据 | 考场必防雷区 |
| --- | --- | --- |
| **矩估计与 MLE** | 矩估计：$E(X^j) = A_j$（优先用低阶矩）；MLE：最大化 $L(\theta) = \prod p(x_i; \theta)$，具**函数不变性** $\widehat{g(\theta)} = g(\hat{\theta})$ | 支撑集含参数（如 $U(0,\theta)$、$x \ge c$）时 $\ln L$ 单调，**求导失效，极值卡在边界次序统计量上**！正态方差 MLE 为 $S_n^2$（分母 $n$） |
| **无偏、有效与 MSE** | 无偏：$E_\theta(\hat{\theta}) = \theta$；均方误差：$\mathrm{MSE}(\hat{\theta}) = \mathrm{Var}(\hat{\theta}) + [\mathrm{Bias}(\hat{\theta})]^2$ | 无偏性无非线性传递（$E(S^2)=\sigma^2$ 但 $E(S) < \sigma$）；有偏压缩估计（如 $\frac{n-1}{n+1}S^2$）的 MSE 可严格小于无偏估计 |
| **相合与渐近正态** | 相合：$\hat{\theta}_n \xrightarrow{P} \theta$（充分判据：$E(\hat{\theta}_n)\to\theta$ 且 $\mathrm{Var}(\hat{\theta}_n)\to 0$，加连续映射定理）；正则 MLE：$\hat{\theta}_n \sim AN\big(\theta, \frac{1}{nI(\theta)}\big)$ | 渐近正态 $\implies$ 相合；但无偏推不出相合（如 $X_1$ 或指数分布 $nX_{(1)}$），相合也推不出渐近无偏 |
| **UMVUE 三条路** | ① 零无偏正交：$\mathrm{Cov}_\theta(\hat{g}, \varphi) = 0$；② **Rao–Blackwell + Lehmann–Scheffé**：完备充分统计量 $T$ 的无偏函数 $h(T)$ 必为唯一 UMVUE；③ **C-R 下界**：$\mathrm{Var}(T) \ge \dfrac{[g'(\theta)]^2}{nI(\theta)}$，其中 $I(\theta) = E[(\partial_\theta \ln p)^2] = -E[\partial_\theta^2 \ln p]$ | C-R 必须满足**支撑集与 $\theta$ 无关**等五条正则条件！达到 C-R 下界（有效估计）$\implies$ UMVUE，但 **UMVUE 未必达到 C-R 下界**（如 $e^{-\lambda}, \theta^2, \sigma$） |
| **Bayes 决策推断** | 后验核 $\pi(\theta \mid x) \propto p(x \mid \theta)\pi(\theta)$；**平方损失** $\to$ 后验均值 $E(\theta \mid x)$；**加权平方** $w(\theta)(a-\theta)^2 \to \dfrac{E[\theta w(\theta)\mid x]}{E[w(\theta)\mid x]}$；**绝对值损失** $\to$ 后验中位数；MAP $\to$ 后验众数 | 默认未提损失函数即求**后验均值**；贝叶斯假设检验直接比后验概率 $\dfrac{P(\theta\in\Theta_0\mid x)}{P(\theta\in\Theta_1\mid x)} > 1$ 则接受 $H_0$ |

## 三、置信区间与假设检验全场景速查矩阵

记住对偶原理：**$1 - \alpha$ 双侧置信区间就是水平 $\alpha$ 双侧检验的接受域**！单侧检验拒绝域方向永远顺着备择假设 $H_1$ 的不等号指向（设参数在分子上）。

| 推断场景与条件 | 枢轴量 / $H_0$ 检验统计量与精确分布 | $1 - \alpha$ 双侧置信区间 | 双侧检验 $H_1 : \theta \ne \theta_0$ 拒绝域 $W$ |
| --- | --- | --- | --- |
| 单正态均值 $\mu$（$\sigma^2$ 已知） | $u = \dfrac{\bar{X} - \mu_0}{\sigma / \sqrt{n}} \sim N(0, 1)$ | $\bar{X} \pm u_{1-\alpha/2}\dfrac{\sigma}{\sqrt{n}}$ | $\lvert u \rvert \ge u_{1 - \alpha/2}$ |
| 单正态均值 $\mu$（$\sigma^2$ 未知） | $t = \dfrac{\bar{X} - \mu_0}{S / \sqrt{n}} \sim t(n - 1)$ | $\bar{X} \pm t_{1-\alpha/2}(n-1)\dfrac{S}{\sqrt{n}}$ | $\lvert t \rvert \ge t_{1 - \alpha/2}(n - 1)$ |
| 单正态方差 $\sigma^2$（$\mu$ 未知） | $\chi^2 = \dfrac{(n-1)S^2}{\sigma_0^2} \sim \chi^2(n - 1)$ | $\left[\dfrac{(n-1)S^2}{\chi^2_{1-\alpha/2}(n-1)},\; \dfrac{(n-1)S^2}{\chi^2_{\alpha/2}(n-1)}\right]$ | $\chi^2 \le \chi^2_{\alpha/2}(n-1)$ 或 $\chi^2 \ge \chi^2_{1-\alpha/2}(n-1)$ |
| 两独立正态均值差（$\sigma_1^2=\sigma_2^2$ 未知） | $t = \dfrac{\bar{X} - \bar{Y}}{S_w\sqrt{1/m + 1/n}} \sim t(m+n-2)$ | $(\bar{X} - \bar{Y}) \pm t_{1-\alpha/2}(m+n-2)S_w\sqrt{\frac{1}{m}+\frac{1}{n}}$ | $\lvert t \rvert \ge t_{1 - \alpha/2}(m + n - 2)$ |
| 成对样本均值差（$D_i = X_i - Y_i$） | $t = \dfrac{\bar{D}}{S_D / \sqrt{n}} \sim t(n - 1)$ | $\bar{D} \pm t_{1-\alpha/2}(n-1)\dfrac{S_D}{\sqrt{n}}$ | $\lvert t \rvert \ge t_{1 - \alpha/2}(n - 1)$ |
| 两独立正态方差比 $\sigma_1^2 / \sigma_2^2$ | $F = \dfrac{S_X^2 / \sigma_1^2}{S_Y^2 / \sigma_2^2} \sim F(m-1, n-1)$ | $\left[\dfrac{S_X^2 / S_Y^2}{F_{1-\alpha/2}(m-1,n-1)},\; \dfrac{S_X^2 / S_Y^2}{F_{\alpha/2}(m-1,n-1)}\right]$ | $F \le F_{\alpha/2}(m-1,n-1)$ 或 $F \ge F_{1-\alpha/2}(m-1,n-1)$ |
| 指数均值 $\theta$（$p=\frac{1}{\theta}e^{-x/\theta}$） | $\chi^2 = \dfrac{2n\bar{X}}{\theta_0} \sim \chi^2(2n)$ | $\left[\dfrac{2n\bar{X}}{\chi^2_{1-\alpha/2}(2n)},\; \dfrac{2n\bar{X}}{\chi^2_{\alpha/2}(2n)}\right]$ | $\chi^2 \le \chi^2_{\alpha/2}(2n)$ 或 $\chi^2 \ge \chi^2_{1-\alpha/2}(2n)$ |
| 二点比例 $p$（大样本 $n$ 大） | 检验用 $p_0$：$\dfrac{\hat{p}-p_0}{\sqrt{p_0(1-p_0)/n}} \overset{\cdot}{\sim} N(0,1)$ | 区间用 $\hat{p}$：$\hat{p} \pm u_{1-\alpha/2}\sqrt{\dfrac{\hat{p}(1-\hat{p})}{n}}$ | $\lvert u \rvert \ge u_{1 - \alpha/2}$ |

此外牢记第 7 章另外四大方法要点：

1. **Neyman–Pearson 引理（简单假设 UMP）**：拒绝域 $W^* = \left\{\dfrac{L(\theta_1; x)}{L(\theta_0; x)} \ge c\right\}$，取对数按单调性脱壳成简单统计量 $T(x)$ 不等式，在 $\theta_0$ 下由水平 $\alpha$ 定临界值；若最终拒绝域与具体 $\theta_1 > \theta_0$ 无关，即为单侧复合假设的 **UMP 拒绝域**。
2. **广义似然比检验（GLRT）**：$\Lambda(X) = \dfrac{\sup_{\theta \in \Theta} L(\theta)}{\sup_{\theta \in \Theta_0} L(\theta)} \ge c$。遇到双侧方差或指数参数时，$\Lambda(u)$ 关于卡方量 $u$ 呈先减后增“U 型碗”，自动导出双侧卡方拒绝域；大样本下 Wilks 定理给出 $2\ln\Lambda \xrightarrow{d} \chi^2(\dim\Theta - \dim\Theta_0)$。
3. **Pearson $\chi^2$ 拟合优度与列联表（一律单侧右尾拒绝！）**：$\chi^2 = \sum_{i=1}^k \dfrac{(n_i - n\hat{p}_i)^2}{n\hat{p}_i} \ge \chi^2_{1-\alpha}(k - r - 1)$（**先合并 $n\hat{p}_i < 5$ 的格子定 $k$，再扣未知参数个数 $r$，再减 $1$**）；$r \times c$ 列联表独立性检验期望频数 $e_{ij} = \dfrac{n_{i\cdot}n_{\cdot j}}{n}$，自由度 **$(r - 1)(c - 1)$**。
4. **正态性与非参数检验**：Shapiro–Wilk $W$ 检验越接近 $1$ 越正态，**左尾拒绝 $\{W \le W_\alpha\}$**；游程检验双侧防聚集或人为交替编造；符号检验 $S^+ = \sum I(X_i > x_0) \sim B(n, 1-p)$；Wilcoxon 符号秩检验对绝对值排秩求正号秩和 $W^+$。

## 四、方差分析（ANOVA）与一元线性回归双表对比

这两章底层共享同一套欧氏空间正交投影分解 $S_T = S_{\text{模型}} + S_e$：

| 对比维度 | 单因子方差分析（$r$ 个水平，总容量 $n = \sum m_i$） | 一元线性回归（$n$ 对数据 $(x_i, y_i)$） |
| --- | --- | --- |
| **统计模型** | $y_{ij} = \mu + a_i + \varepsilon_{ij},\; \sum m_i a_i = 0,\; \varepsilon_{ij} \overset{\text{i.i.d.}}{\sim} N(0, \sigma^2)$ | $Y_i = \beta_0 + \beta_1 x_i + \varepsilon_i,\; \varepsilon_i \overset{\text{i.i.d.}}{\sim} N(0, \sigma^2)$ |
| **参数点估计** | $\hat{\mu} = \bar{y},\; \hat{\mu}_i = \bar{y}_{i\cdot},\; \hat{a}_i = \bar{y}_{i\cdot} - \bar{y},\; \hat{\sigma}^2 = MS_e = \dfrac{S_e}{n-r}$ | $\hat{\beta}_1 = \dfrac{l_{xy}}{l_{xx}},\; \hat{\beta}_0 = \bar{y} - \hat{\beta}_1\bar{x},\; \hat{\sigma}^2 = MS_e = \dfrac{S_e}{n-2}$ |
| **平方和分解** | $S_T = S_A + S_e$，其中 $S_A = \sum \dfrac{T_i^2}{m_i} - \dfrac{T^2}{n}$ | $S_T = S_R + S_e$，其中 $S_T = l_{yy},\; S_R = \hat{\beta}_1^2 l_{xx} = \dfrac{l_{xy}^2}{l_{xx}}$ |
| **自由度分解** | $n - 1 = (r - 1) + (n - r)$ | $n - 1 = 1 + (n - 2)$（若过原点无截距则为 $1 + (n-1)$） |
| **原假设与检验** | $H_0 : a_1 = \dots = a_r = 0$，右尾 $F = \dfrac{S_A/(r-1)}{S_e/(n-r)} \ge F_{1-\alpha}(r-1, n-r)$ | $H_0 : \beta_1 = 0$，$F = \dfrac{S_R}{S_e/(n-2)} = t^2 \ge F_{1-\alpha}(1, n-2)$（等价 $r$ 检验） |
| **后续推断与配套** | 单水平区间 $\bar{y}_{i\cdot} \pm t_{1-\alpha/2}(n-r)\frac{\hat{\sigma}}{\sqrt{m_i}}$；等重复齐性 **Hartley** $H = \frac{\max S_i^2}{\min S_i^2}$、多重比较 **Tukey $T$ 法** $q_{1-\alpha}(r, f_e)\frac{\hat{\sigma}}{\sqrt{m}}$；不等重复 **Bartlett** 与 **Scheffé $S$ 法** | $x_0$ 处**均值 CI**：$\hat{y}_0 \pm t_{1-\alpha/2}(n-2)\hat{\sigma}\sqrt{\frac{1}{n} + \frac{(x_0-\bar{x})^2}{l_{xx}}}$；**新个体 PI**：根号下变为 $\sqrt{1 + \frac{1}{n} + \frac{(x_0-\bar{x})^2}{l_{xx}}}$ |

## 五、考前自测：四道跨章节全真串联压轴演练

动笔闭卷把下面四道串联大题从头算到尾，如果每一问都能不翻书顺畅写出关键步骤，期末这张卷子就稳稳攥在手里了。

**串联自测 1（指数/伽马模型全满贯：充分性 + 次序统计量 + UMVUE + 贝叶斯 + UMP 检验）**：设 $X_1, \dots, X_n$ 是来自指数分布 $p(x; \lambda) = \lambda e^{-\lambda x} I(x > 0)$（$\lambda > 0$）的简单随机样本，记 $T = \sum_{i=1}^n X_i$。
（1）证明 $T$ 是 $\lambda$ 的充分统计量，写出 $T$ 的精确概率密度，并求第二小次序统计量 $X_{(2)}$ 的期望；
（2）求参数 $\lambda$ 本身的极大似然估计 $\hat{\lambda}_{\text{MLE}}$，判断它是否无偏？若无偏请说明理由，若有偏请修偏给出 $\lambda$ 的 UMVUE（设 $n \ge 2$）；
（3）设 $\lambda$ 的先验分布为伽马分布 $\mathrm{Ga}(\alpha, \beta)$，求平方损失下 $\lambda$ 的 Bayes 估计；
（4）写出检验 $H_0 : \lambda = \lambda_0 \text{ vs } H_1 : \lambda > \lambda_0$ 在显著性水平 $\alpha_0$ 下的 UMP 拒绝域。

<details class="exam-answer">
<summary>先自己闭卷演练，再展开核对完整推导</summary>

**思路切入**：注意本题是**速率型**指数分布 $\mathrm{Exp}(\lambda)$（均值是 $1/\lambda$，不是 $\lambda$！）——第（2）问是最经典的反套路设问：$\bar{X}$ 是 $1/\lambda$ 的无偏估计，而 $\lambda$ 的 MLE 是倒数 **$1/\bar{X} = n/T$**！必须用 $T \sim \mathrm{Ga}(n, \lambda)$ 积分算出 $E(1/T) = \frac{\lambda}{n-1}$，修偏成 $\frac{n-1}{T}$ 才是 $\lambda$ 的 UMVUE！

**完整解答**：

（1）样本联合密度为 $p(x_1, \dots, x_n; \lambda) = \lambda^n e^{-\lambda \sum_{i=1}^n x_i} \prod_{i=1}^n I(x_i > 0) = g(T(x); \lambda) h(x)$，其中 $g(t; \lambda) = \lambda^n e^{-\lambda t}$，$h(x) = I(x_{(1)} > 0)$ 不含 $\lambda$，由因子分解定理知 $T$ 为充分统计量。因 $X_i \overset{\text{i.i.d.}}{\sim} \mathrm{Ga}(1, \lambda)$，由形状参数可加性知 $T \sim \mathrm{Ga}(n, \lambda)$，密度为：

$$
p_T(t; \lambda) = \frac{\lambda^n}{(n - 1)!} t^{n - 1} e^{-\lambda t}, \qquad t > 0
$$

由次序统计量密度（或指数分布无记忆性分段等待时间 $X_{(1)}$ 与 $X_{(2)} - X_{(1)}$），$E[X_{(2)}] = \dfrac{1}{n\lambda} + \dfrac{1}{(n - 1)\lambda} = \dfrac{2n - 1}{n(n - 1)\lambda}$。

（2）对数似然 $\ell(\lambda) = n\ln\lambda - \lambda T$，求导 $\ell'(\lambda) = \frac{n}{\lambda} - T = 0 \implies \hat{\lambda}_{\text{MLE}} = \dfrac{n}{T} = \dfrac{1}{\bar{X}}$。利用 $T \sim \mathrm{Ga}(n, \lambda)$（$n \ge 2$）计算 $E(1/T)$：

$$
E\left(\frac{1}{T}\right) = \int_0^{+\infty} t^{-1} \frac{\lambda^n}{\Gamma(n)} t^{n-1} e^{-\lambda t}\,\mathrm{d}t = \frac{\lambda^n}{\Gamma(n)} \cdot \frac{\Gamma(n - 1)}{\lambda^{n - 1}} = \frac{\lambda}{n - 1}
$$

故 $E(\hat{\lambda}_{\text{MLE}}) = \dfrac{n}{n - 1}\lambda \ne \lambda$，**有偏**！修偏令 $\tilde{\lambda} = \dfrac{n - 1}{T} = \dfrac{n - 1}{n\bar{X}}$，则 $E(\tilde{\lambda}) = \lambda$。又因单参数指数族自然参数 $-\lambda \in (-\infty, 0)$ 使 $T$ 为完备充分统计量，由 Lehmann–Scheffé 定理知 **$\hat{\lambda}_{\text{UMVUE}} = \dfrac{n - 1}{\sum_{i=1}^n X_i}$**。

（3）后验核为 $\pi(\lambda \mid x) \propto (\lambda^n e^{-\lambda T}) \cdot (\lambda^{\alpha - 1} e^{-\beta\lambda}) = \lambda^{\alpha + n - 1} e^{-(\beta + T)\lambda}$，识别出后验分布为 $\mathrm{Ga}\left(\alpha + n,\; \beta + \sum_{i=1}^n x_i\right)$。故平方损失下的 Bayes 估计（后验均值）为 **$\hat{\lambda}_B = \dfrac{\alpha + n}{\beta + \sum_{i=1}^n x_i}$**。

（4）任取 $\lambda_1 > \lambda_0$，似然比 $\dfrac{L(\lambda_1)}{L(\lambda_0)} = \left(\dfrac{\lambda_1}{\lambda_0}\right)^n e^{-(\lambda_1 - \lambda_0)T} \ge c \iff T \le k$（因 $\lambda_1 - \lambda_0 > 0$）。在 $\lambda = \lambda_0$ 下 $2\lambda_0 T \sim \chi^2(2n)$，令 $P_{\lambda_0}(2\lambda_0 T \le 2\lambda_0 k) = \alpha_0$，得与 $\lambda_1$ 无关的 UMP 拒绝域为 **$W^* = \big\{ 2\lambda_0 \sum_{i=1}^n X_i \le \chi^2_{\alpha_0}(2n) \big\}$**。

**易错提醒**：把本题第（2）问和 2022 秋真题对比记死——估均值 $\theta$ 时 MLE $\bar{X}$ 无偏且达 C-R 下界；估速率 $\lambda = 1/\theta$ 时 MLE $n/T$ 有偏，修偏后的 UMVUE 是 $(n-1)/T$，方差为 $\frac{\lambda^2}{n-2}$，严格大于 C-R 下界 $\frac{\lambda^2}{n}$！

</details>

**串联自测 2（边界含参位移指数模型：充分统计量 + 矩估计 + MLE + 相合性 + 最短置信区间）**：设总体密度为 $p(x; c) = e^{-(x - c)} I(x \ge c)$，其中位置阈值 $c \in \mathbb{R}$ 为未知参数（尺度已知为 $1$），$X_1, \dots, X_n$ 为简单随机样本。
（1）求 $c$ 的充分统计量、矩估计 $\hat{c}_{\text{矩}}$ 与极大似然估计 $\hat{c}_{\text{MLE}}$；
（2）分别求 $\hat{c}_{\text{矩}}$ 与 $\hat{c}_{\text{MLE}}$ 的数学期望和方差，判断谁的均方误差更小，并验证 $\hat{c}_{\text{MLE}}$ 的相合性；
（3）以 $G = X_{(1)} - c$ 为枢轴量，求 $c$ 的置信水平为 $1 - \alpha$ 的**最短置信区间**。

<details class="exam-answer">
<summary>先自己闭卷演练，再展开核对完整推导</summary>

**思路切入**：把 $X_i$ 看作 $c + Y_i$，其中 $Y_i \overset{\text{i.i.d.}}{\sim} \mathrm{Exp}(1)$！于是 $X_{(1)} - c = Y_{(1)} \sim \mathrm{Exp}(n)$，一切概率分布、期望、方差和最短区间全部迎刃而解！

**完整解答**：

（1）联合密度为 $p(x_1, \dots, x_n; c) = \exp\left(-\sum_{i=1}^n x_i + nc\right) \prod_{i=1}^n I(x_i \ge c) = \underbrace{e^{nc} I(c \le x_{(1)})}_{g(x_{(1)};\, c)} \cdot \underbrace{e^{-\sum x_i}}_{h(x)}$，由因子分解定理知最小次序统计量 **$X_{(1)}$ 是 $c$ 的充分统计量**。
因 $X = c + Y$（$Y \sim \mathrm{Exp}(1)$），$E(X) = c + 1$，令 $E(X) = \bar{X}$ 得矩估计 **$\hat{c}_{\text{矩}} = \bar{X} - 1$**。
似然函数 $L(c) = e^{-\sum x_i} e^{nc} I(c \le x_{(1)})$ 在 $(-\infty, x_{(1)}]$ 上随 $c$ 严格单调递增，故极大似然估计在右边界取到：**$\hat{c}_{\text{MLE}} = X_{(1)}$**。

（2）对矩估计：$E(\hat{c}_{\text{矩}}) = (c + 1) - 1 = c$（无偏），$\mathrm{MSE}(\hat{c}_{\text{矩}}) = \mathrm{Var}(\bar{X}) = \dfrac{1}{n}$。
对 MLE：因 $X_{(1)} - c = Y_{(1)} \sim \mathrm{Exp}(n)$，知 $E[X_{(1)}] = c + \dfrac{1}{n}$（有偏，偏差 $1/n$；顺手可知修偏后的 **$X_{(1)} - \dfrac{1}{n}$ 即为 $c$ 的 UMVUE**！），$\mathrm{Var}(X_{(1)}) = \dfrac{1}{n^2}$，故均方误差为：

$$
\mathrm{MSE}(X_{(1)}) = \mathrm{Var}(X_{(1)}) + \left(\frac{1}{n}\right)^2 = \frac{2}{n^2}
$$

当 $n > 2$ 时，$\dfrac{2}{n^2} < \dfrac{1}{n}$，$X_{(1)}$ 的均方误差远小于矩估计！同时因 $\lim_{n\to\infty} E[X_{(1)}] = c$ 且 $\lim_{n\to\infty} \mathrm{Var}(X_{(1)}) = 0$，由均方收敛判据知 $X_{(1)}$ 是 $c$ 的**相合估计**。

（3）枢轴量 $G = X_{(1)} - c \sim \mathrm{Exp}(n)$（取值于 $(0, +\infty)$，密度 $n e^{-ng}$ 严格单调递减）。任取 $0 \le a < b$ 使 $P(a \le X_{(1)} - c \le b) = e^{-na} - e^{-nb} = 1 - \alpha$，反解得区间 $[X_{(1)} - b,\; X_{(1)} - a]$，长度为 $L = b - a$。由 $e^{-nb} = e^{-na} - (1 - \alpha)$ 知 $b = -\frac{1}{n}\ln\big(e^{-na} - 1 + \alpha\big)$，求导 $\frac{\mathrm{d}(b - a)}{\mathrm{d}a} = \frac{e^{-na}}{e^{-na} - 1 + \alpha} - 1 = \frac{1 - \alpha}{e^{-na} - 1 + \alpha} > 0$，故 $b - a$ 关于 $a \ge 0$ 严格单调递增！**取左界 $a = 0$ 时区间长度最短**，此时 $e^{-nb} = \alpha \implies b = -\dfrac{\ln\alpha}{n}$，最短 $1 - \alpha$ 置信区间为：

$$
\left[ X_{(1)} + \frac{\ln\alpha}{n},\quad X_{(1)} \right] \qquad \left(\text{即 } \left[X_{(1)} - \frac{\ln(1/\alpha)}{n},\; X_{(1)}\right]\right)
$$

**易错提醒**：看这个最短区间 $[X_{(1)} - \frac{\ln(1/\alpha)}{n},\; X_{(1)}]$ 的物理合理性——既然所有观测点都满足 $X_i \ge c$，真值 $c$ 绝不可能超过 $X_{(1)}$，所以右端点死死顶住 $X_{(1)}$，宽度仅以 $O(1/n)$ 极速收缩！

</details>

**串联自测 3（正态双总体与广义似然比：均值已知方差 LRT vs 方差比与均值检验）**：设样本 $X_1, \dots, X_n \overset{\text{i.i.d.}}{\sim} N(0, \sigma^2)$（均值已知为 $0$，方差 $\sigma^2 > 0$ 未知）。
（1）求 $\sigma^2$ 的 UMVUE，并验证其是否达到 Cramér–Rao 下界；
（2）推导显著性水平为 $\alpha$ 时检验 $H_0 : \sigma^2 = \sigma_0^2 \text{ vs } H_1 : \sigma^2 \ne \sigma_0^2$ 的广义似然比检验拒绝域（注意自由度与均值未知时的区别！）。

<details class="exam-answer">
<summary>先自己闭卷演练，再展开核对完整推导</summary>

**思路切入**：均值已知为 $0$ 时，不用估计 $\mu$，不损失那 $1$ 个自由度！离差平方和直接是 $\sum_{i=1}^n X_i^2$，自由度全都是 **$n$**（切勿写成 $n - 1$）！

**完整解答**：

（1）单样本对数密度为 $\ln p(X; \sigma^2) = -\frac{1}{2}\ln(2\pi) - \frac{1}{2}\ln(\sigma^2) - \frac{X^2}{2\sigma^2}$。关于参数 $\theta = \sigma^2$ 求导：

$$
\frac{\partial \ln p}{\partial (\sigma^2)} = -\frac{1}{2\sigma^2} + \frac{X^2}{2\sigma^4} = \frac{1}{2\sigma^4}(X^2 - \sigma^2)
$$

因 $X / \sigma \sim N(0, 1) \implies X^2 / \sigma^2 \sim \chi^2(1)$（方差为 $2$），单样本 Fisher 信息量为 $I(\sigma^2) = \dfrac{\mathrm{Var}(X^2)}{4\sigma^8} = \dfrac{2\sigma^4}{4\sigma^8} = \dfrac{1}{2\sigma^4}$，故 C-R 下界为 $\dfrac{1}{n I(\sigma^2)} = \dfrac{2\sigma^4}{n}$。

取统计量 $\hat{\sigma}^2 = \dfrac{1}{n}\sum_{i=1}^n X_i^2$，满足 $E(\hat{\sigma}^2) = \sigma^2$（无偏），且由 $\frac{1}{\sigma^2}\sum_{i=1}^n X_i^2 \sim \chi^2(n)$ 知 $\mathrm{Var}(\hat{\sigma}^2) = \dfrac{\sigma^4}{n^2} \cdot 2n = \dfrac{2\sigma^4}{n}$，**恰好达到 C-R 下界**！因此 $\dfrac{1}{n}\sum_{i=1}^n X_i^2$ 是 $\sigma^2$ 的有效估计，也是其 UMVUE。

（2）似然函数为 $L(\sigma^2) = (2\pi\sigma^2)^{-n/2} \exp\left(-\dfrac{\sum_{i=1}^n X_i^2}{2\sigma^2}\right)$。全空间 MLE 为 $\hat{\sigma}^2 = \dfrac{1}{n}\sum_{i=1}^n X_i^2$，分子最大值为 $(2\pi\hat{\sigma}^2)^{-n/2} e^{-n/2}$；原假设下分母为 $(2\pi\sigma_0^2)^{-n/2} \exp\left(-\dfrac{\sum X_i^2}{2\sigma_0^2}\right)$。令 $w = \dfrac{\sum_{i=1}^n X_i^2}{\sigma_0^2} > 0$，则似然比为：

$$
\Lambda = \left(\frac{w}{n}\right)^{-n/2} e^{\frac{w - n}{2}}
$$

在 $(0, n)$ 上严格递减、在 $(n, +\infty)$ 上严格递增，故 $\{\Lambda \ge c\} \iff \{w \le c_1 \text{ 或 } w \ge c_2\}$。因 $H_0$ 下 **$w = \dfrac{1}{\sigma_0^2}\sum_{i=1}^n X_i^2 \sim \chi^2(n)$**（自由度为 $n$！），取等尾分位数得拒绝域为：

$$
W = \left\{ \frac{1}{\sigma_0^2}\sum_{i=1}^n X_i^2 \le \chi^2_{\alpha/2}(n) \quad \text{或} \quad \frac{1}{\sigma_0^2}\sum_{i=1}^n X_i^2 \ge \chi^2_{1 - \alpha/2}(n) \right\}
$$

**易错提醒**：看清自由度对比——当 $\mu$ 未知（2022 秋真题第 6 题）时，分子是 $(n-1)S^2$，自由度是 **$n - 1$**；当 $\mu = \mu_0$ 已知时，分子是 $\sum (X_i - \mu_0)^2$，自由度是 **$n$**！

</details>

**串联自测 4（第 8 章综合：ANOVA 自由度填空反推 + 回归相关系数与预测区间联动）**：
（1）在一项单因子方差分析试验中，共有 $r = 4$ 个水平，已知总试验次数 $n = 20$，总平方和 $S_T = 250$，误差均方 $MS_e = 10$。试反推出完整的方差分析表（求出 $f_A, f_e, S_e, S_A, MS_A$ 及 $F$ 统计量值），并在 $\alpha = 0.05$ 下作出检验结论（已知 $F_{0.95}(3, 16) = 3.24$）。
（2）在一元线性回归分析中，样本容量 $n = 18$，算得样本相关系数 $r = -0.6$，自变量均值 $\bar{x} = 10,\; l_{xx} = 100$，因变量均值 $\bar{y} = 50,\; l_{yy} = 400$。试求经验回归方程，并在 $\alpha = 0.05$ 下用 $F$ 检验判断回归方程是否显著（已知 $F_{0.95}(1, 16) = 4.49$）。

<details class="exam-answer">
<summary>先自己闭卷演练，再展开核对完整推导</summary>

**思路切入**：第（1）问顺着 $f_e = n - r \implies S_e = f_e \cdot MS_e \implies S_A = S_T - S_e$ 抽丝剥茧；第（2）问注意相关系数 $r = -0.6$ **带负号**！由 $r = \dfrac{l_{xy}}{\sqrt{l_{xx}l_{yy}}}$ 反解 $l_{xy}$ 时千万保留负号，再用 $F = \dfrac{(n-2)r^2}{1 - r^2}$ 一秒算出 $F$ 值！

**完整解答**：

（1）由 $r = 4,\; n = 20$，立得各自由度：

$$
f_A = r - 1 = 3, \qquad f_e = n - r = 20 - 4 = 16, \qquad f_T = n - 1 = 19
$$

由 $MS_e = S_e / f_e = 10$ 反解出 $S_e = 16 \times 10 = 160$；再由 $S_T = S_A + S_e$ 得 $S_A = 250 - 160 = 90$。从而因子均方 $MS_A = S_A / f_A = 90 / 3 = 30$，检验统计量：

$$
F = \frac{MS_A}{MS_e} = \frac{30}{10} = 3.00
$$

对比临界值 $F_{0.95}(3, 16) = 3.24$，因 $3.00 < 3.24$，在 $\alpha = 0.05$ 水平下保留 $H_0$，认为该因子各水平均值无显著差异。

（2）由样本相关系数定义 $r = \dfrac{l_{xy}}{\sqrt{l_{xx}l_{yy}}}$，反解混合离差和：

$$
l_{xy} = r \sqrt{l_{xx} l_{yy}} = -0.6 \times \sqrt{100 \times 400} = -0.6 \times 200 = -120
$$

于是最小二乘估计为 $\hat{\beta}_1 = \dfrac{l_{xy}}{l_{xx}} = \dfrac{-120}{100} = -1.2$，$\hat{\beta}_0 = \bar{y} - \hat{\beta}_1 \bar{x} = 50 - (-1.2) \times 10 = 62$，经验回归方程为 **$\hat{y} = 62 - 1.2x$**。

利用决定系数 $R^2 = r^2 = (-0.6)^2 = 0.36$，回归平方和 $S_R = R^2 l_{yy} = 0.36 \times 400 = 144$（$f_R = 1$），残差平方和 $S_e = 400 - 144 = 256$（$f_e = 18 - 2 = 16$），故检验统计量为：

$$
F = \frac{144 / 1}{256 / 16} = \frac{144}{16} = 9.00
$$

（考场也可直接套等价公式 $F = \dfrac{(n-2)r^2}{1 - r^2} = \dfrac{16 \times 0.36}{0.64} = 9.00$ 快速验算。）

因 $9.00 > F_{0.95}(1, 16) = 4.49$，拒绝 $H_0 : \beta_1 = 0$，判定一元线性回归方程显著。

**易错提醒**：给 $R^2 = 0.36$ 开方求斜率符号时必须看清数据是正相关还是负相关（$R^2$ 平方把正负号吃掉了！）；本题明确给了 $r = -0.6 < 0$，斜率 $\hat{\beta}_1$ 必定与 $r$ 同号为负，从而截距 $\bar{y} - \hat{\beta}_1\bar{x}$ 是 $50 + 12 = 62$，加减号一步都不能错。

</details>
