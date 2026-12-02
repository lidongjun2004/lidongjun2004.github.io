---
title: "第 5 讲：UMVUE、Rao–Blackwell 与 Cramér–Rao 下界"
description: "打通求解一致最小方差无偏估计（UMVUE）的三条核心路线：零无偏正交判据、Rao–Blackwell 与 Lehmann–Scheffé 定理、Fisher 信息量与 Cramér–Rao 不等式。"
date: 2026-08-27
updated: 2026-12-03
tags: ["数学"]
---

上一讲我们定义了无偏估计之间的“有效性”对比，比如在 $U(0, \theta)$ 里，$\frac{n+1}{n}X_{(n)}$ 的方差比 $2\bar{X}$ 小得多。可心里的疑问还没落地：**会不会还有某个别人藏着掖着的古怪无偏估计，方差比 $\frac{n+1}{n}X_{(n)}$ 还要小？无偏估计的方差能不能一路降到 $0$，还是底下横着一块凿不穿的物理铁板？**

本讲就是要把“最好（方差最小）的无偏估计”彻底抓出来。这一块既是全书理论含金量最高的一节，也是北航期末试卷压轴计算与证明的常客（如 2022 秋真题第 4(2) 问直接考求指数分布参数的 UMVUE）。

## UMVUE 的定义与零无偏估计正交判据

设参数函数 $g(\theta)$ 存在无偏估计。如果无偏估计 $\hat{g} = \hat{g}(X_1, \dots, X_n)$ 满足 $\mathrm{Var}_\theta(\hat{g}) < \infty$，且对 $g(\theta)$ 的**任意另一个**无偏估计 $\tilde{g}$，在**整个参数空间一切 $\theta \in \Theta$** 上都有

$$
\mathrm{Var}_\theta(\hat{g}) \le \mathrm{Var}_\theta(\tilde{g}), \qquad \forall \theta \in \Theta
$$

则称 $\hat{g}$ 是 $g(\theta)$ 的**一致最小方差无偏估计**，简记为 **UMVUE**（Uniformly Minimum Variance Unbiased Estimator）。注意“一致（Uniformly）”二字分量极重：它必须在所有可能的真值 $\theta$ 处全面胜出，而不能只在某一个点胜出。此外，如果 UMVUE 存在，它在几乎处处相等意义下必然**唯一**（若 $\hat{g}_1, \hat{g}_2$ 都是 UMVUE，取平均 $\frac{\hat{g}_1 + \hat{g}_2}{2}$ 方差为 $\frac{1}{4}[2v + 2\,\mathrm{Cov}(\hat{g}_1, \hat{g}_2)] \ge v \implies \rho = 1 \implies \hat{g}_1 = \hat{g}_2$ a.s.）。

怎么判断手头一个无偏估计 $\hat{g}$ 是不是 UMVUE？**路线一**是课件定理 6.3.1 给出的**零无偏估计正交充要判据**：设 $E_\theta(\hat{g}) = g(\theta)$ 且方差有限，则 $\hat{g}$ 是 $g(\theta)$ 的 UMVUE，当且仅当对**任意满足 $E_\theta[\varphi(X)] = 0,\; \mathrm{Var}_\theta[\varphi(X)] < \infty$（$\forall \theta \in \Theta$）的零无偏估计 $\varphi(X)$**，恒有

$$
\mathrm{Cov}_\theta(\hat{g}, \varphi) = E_\theta(\hat{g}\varphi) = 0, \qquad \forall \theta \in \Theta
$$

这个定理的证明只有三行，本质就是内积空间的正交投影：任取另一个无偏估计 $\tilde{g}$，两者之差 $\varphi = \hat{g} - \tilde{g}$ 就是一个期望恒为 $0$ 的零无偏估计！反之，对任意零无偏估计 $\varphi$ 和任意实数 $\lambda \in \mathbb{R}$，$\hat{g} + \lambda\varphi$ 都是 $g(\theta)$ 的无偏估计，若 $\hat{g}$ 方差最小，二次函数

$$
\mathrm{Var}_\theta(\hat{g} + \lambda\varphi) = \mathrm{Var}_\theta(\hat{g}) + 2\lambda\,\mathrm{Cov}_\theta(\hat{g}, \varphi) + \lambda^2 \mathrm{Var}_\theta(\varphi) \ge \mathrm{Var}_\theta(\hat{g})
$$

必须在 $\lambda = 0$ 处取极小值，一阶导数 $2\,\mathrm{Cov}_\theta(\hat{g}, \varphi)$ 必为 $0$！

课件例 6.3.1 展示了如何用积分号下求导直接套这条判据：对 $X_1, \dots, X_n \overset{\text{i.i.d.}}{\sim} \mathrm{Exp}(1/\theta)$，任取零无偏估计 $\varphi(X)$，则 $\int_{\mathbb{R}_+^n} \varphi(x) \theta^{-n} e^{-n\bar{x}/\theta}\,\mathrm{d}x = 0$，先乘以 $\theta^n$ 化为 $\int \varphi(x) e^{-n\bar{x}/\theta}\,\mathrm{d}x = 0$，两边对 $\theta$ 求导立得 $\int \frac{n\bar{x}}{\theta^2} \varphi(x) e^{-n\bar{x}/\theta}\,\mathrm{d}x = 0$，即 $E_\theta(\bar{X}\varphi) = 0$，立刻证出 $\bar{X}$ 是 $\theta$ 的 UMVUE！

## Rao–Blackwell 与 Lehmann–Scheffé：向充分完备统计量投影

靠猜出估计量再去验正交性还不算自动化。如果手里只有一个非常粗糙的无偏估计（比如只用了前两个样本点），能不能用一台机器自动把它打磨成 UMVUE？这就是**路线二：充分完备统计量法**。

### 1. Rao–Blackwell 定理（条件期望过滤器）

设 $T = T(X_1, \dots, X_n)$ 是参数 $\theta$ 的**充分统计量**，$\hat{g}_0(X_1, \dots, X_n)$ 是 $g(\theta)$ 的任意一个方差有限的粗糙无偏估计。构造条件期望：

$$
\tilde{g}(T) = E\big[ \hat{g}_0(X_1, \dots, X_n) \mid T \big]
$$

**Rao–Blackwell 定理**断言三件事：

1. **$\tilde{g}(T)$ 是一个合法的统计量**！初看条件期望外面挂着期望号，似乎会依赖未知参数 $\theta$；但别忘了 **$T$ 是充分统计量**！按第 2 讲充分性的定义，给定 $T=t$ 后样本的条件分布**与 $\theta$ 完全无关**，算出来的 $\tilde{g}(t)$ 自然不含任何未知参数！
2. **保持无偏性**：由全期望公式（重期望恒等式），$E_\theta[\tilde{g}(T)] = E_\theta\big[ E(\hat{g}_0 \mid T) \big] = E_\theta(\hat{g}_0) = g(\theta)$；
3. **方差严格不增**：由概率论中的**全方差公式**，

   $$
   \mathrm{Var}_\theta(\hat{g}_0) = \mathrm{Var}_\theta\big(E[\hat{g}_0 \mid T]\big) + E_\theta\big[\mathrm{Var}(\hat{g}_0 \mid T)\big] = \mathrm{Var}_\theta\big(\tilde{g}(T)\big) + E_\theta\big[\mathrm{Var}(\hat{g}_0 \mid T)\big] \ge \mathrm{Var}_\theta\big(\tilde{g}(T)\big)
   $$

   只要粗糙估计 $\hat{g}_0$ 还掺杂了 $T$ 以外的无关噪声（例如打靶命中顺序），条件方差 $\mathrm{Var}(\hat{g}_0 \mid T) > 0$，取条件期望就把那团跟 $\theta$ 无关的随机噪音彻底平均抹平了，方差当场下降！这也说明：**若 UMVUE 存在，它必定是充分统计量 $T$ 的函数**。

看课件例 6.3.2 的精妙实战：设 $X_1, \dots, X_n \overset{\text{i.i.d.}}{\sim} B(1, p)$（$n \ge 2$），充分统计量是总成功次数 $T = \sum_{i=1}^n X_i \sim B(n, p)$。现在想求非线性参数 **$g(p) = p^2$** 的无偏估计。直接拿 $\bar{X}^2$ 是有偏的（$E(\bar{X}^2) = p^2 + \frac{p(1-p)}{n}$），怎么一招造出基于 $T$ 的无偏估计？

先随手抓最笨的粗糙无偏估计：令 $\hat{g}_0 = I(X_1 = 1, X_2 = 1) = X_1 X_2$。由于 $X_1, X_2$ 独立，$E(\hat{g}_0) = P(X_1=1)P(X_2=1) = p^2$，确实无偏！但它白白扔掉了后面 $n-2$ 个样本。现在启动 Rao–Blackwell 机器，对充分统计量 $T = t$ 求条件期望：

$$
\tilde{g}(t) = E(X_1 X_2 \mid T = t) = P(X_1 = 1, X_2 = 1 \mid T = t) = \frac{P(X_1 = 1, X_2 = 1,\; \sum_{i=3}^n X_i = t - 2)}{P(T = t)}
$$

分子是 $p^2 \cdot \binom{n-2}{t-2} p^{t-2}(1-p)^{n-t}$，分母是 $\binom{n}{t} p^t (1-p)^{n-t}$，上下约掉 $p^t(1-p)^{n-t}$（充分性显灵！），化简组合数：

$$
\tilde{g}(t) = \frac{\binom{n-2}{t-2}}{\binom{n}{t}} = \frac{t(t - 1)}{n(n - 1)} \implies \tilde{g}(T) = \frac{T(T - 1)}{n(n - 1)}
$$

看清组合直觉：已知 $n$ 次里总共成功 $t$ 次，随机挑前两次都成功的古典超几何概率不就是 $\frac{t}{n}\cdot\frac{t-1}{n-1}$ 吗！

### 2. Lehmann–Scheffé 定理（完备性一锤定音）

经 Rao–Blackwell 改进出来的 $\tilde{g}(T)$ 一定是最终的 UMVUE 吗？如果充分统计量 $T$ 还是**完备统计量**（即 $E_\theta[u(T)] = 0,\, \forall \theta \implies u(T) = 0$ a.s.），那么 $g(\theta)$ 由 $T$ 表出的无偏估计**全世界只有一个**！为什么？假设有两个无偏估计 $u_1(T)$ 和 $u_2(T)$，则 $E_\theta[u_1(T) - u_2(T)] = g(\theta) - g(\theta) = 0$ 对一切 $\theta$ 成立，由完备性必有 $u_1(T) = u_2(T)$（a.s.）！既然所有好估计都得是 $T$ 的函数，而 $T$ 的无偏函数又只有独苗一根，它不拿 UMVUE 谁拿？

这就是 **Lehmann–Scheffé 定理**：**若 $T$ 是完备充分统计量，只要你能找到（或由 Rao–Blackwell 算出）任何一个只由 $T$ 构成的 $g(\theta)$ 的无偏估计 $h(T)$，那么 $h(T)$ 必定就是 $g(\theta)$ 唯一的 UMVUE！**

考场上哪些统计量可以直接援引“完备充分统计量”？

- **单参数/多参数满秩指数族**：两点分布/二项分布的 $\sum X_i$、泊松分布的 $\sum X_i$、指数分布与已知形状伽马分布的 $\sum X_i$、正态 $N(\mu, \sigma_0^2)$ 的 $\bar{X}$、正态 $N(0, \sigma^2)$ 的 $\sum X_i^2$、双参数正态 $N(\mu, \sigma^2)$ 的 $(\bar{X}, S^2)$，它们的自然参数空间都包含内点（开区间），**全部是完备充分统计量**！
- **均匀边界族**：$U(0, \theta)$ 的 $X_{(n)}$ 也是完备充分统计量（因为 $\int_0^\theta u(y) n y^{n-1}\,\mathrm{d}y = 0,\, \forall \theta > 0$，两边对 $\theta$ 求导立得 $u(\theta) = 0$ a.e.），由此直接锁死第 4 讲的 **$\dfrac{n+1}{n}X_{(n)}$ 就是 $U(0, \theta)$ 中 $\theta$ 的 UMVUE**！（而对称均匀分布 $U(-\theta, \theta)$ 的充分统计量 $(X_{(1)}, X_{(n)})$ 不完备，因为 $E[X_{(n)} + X_{(1)}] = 0$，需进一步压缩到 $\max\{\lvert X_{(1)}\rvert, \lvert X_{(n)}\rvert\}$ 才完备。）

## Fisher 信息量与 Cramér–Rao 不等式：方差的物理铁板

**路线三**不依赖完备性，直接从概率分布对参数变化的“敏感度”出发，算出一切无偏估计方差的理论下界。

### 1. 五条正则条件与 Fisher 信息量的两种算式

为什么有的参数很好估，有的参数很难估？把对数密度关于 $\theta$ 的一阶偏导 $S(X; \theta) = \dfrac{\partial \ln p(X; \theta)}{\partial \theta}$ 称为**得分函数（Score Function）**。它衡量参数 $\theta$ 轻轻拨动一点点时，对数概率密度陡然变化的相对剧烈程度。变化越剧烈，观测数据暴露出的 $\theta$ 信息就越丰富！

课件定义 6.3.2 严格列出了**五条正则条件**：

1. 参数空间 $\Theta$ 是实轴上的开区间；
2. **支撑集 $S = \{x : p(x; \theta) > 0\}$ 与参数 $\theta$ 无关**（**生死红线**：均匀分布 $U(0, \theta)$ 和位移指数分布在这一点直接出局，绝不能套 C-R 下界！）；
3. 偏导数 $\dfrac{\partial p(x; \theta)}{\partial \theta}$ 对一切 $\theta \in \Theta$ 存在；
4. 对 $p(x; \theta)$ 的积分（或无穷级数求和）可与关于 $\theta$ 的微分交换次序；
5. 期望 $I(\theta) = E_\theta\left[\left(\dfrac{\partial \ln p(X; \theta)}{\partial \theta}\right)^2\right]$ 存在且大于 $0$。

满足以上条件时，称 $I(\theta)$ 为**单个观测值（总体分布）的 Fisher 信息量**。

先看正则条件第 4 条带来的神奇副产品：因为全空间概率恒为 $1$，即 $\int p(x; \theta)\,\mathrm{d}x = 1$，两边对 $\theta$ 求导并交换积分与求导次序：

$$
0 = \frac{\mathrm{d}}{\mathrm{d}\theta}\int p(x; \theta)\,\mathrm{d}x = \int \frac{\partial p(x; \theta)}{\partial \theta}\,\mathrm{d}x = \int \left(\frac{\partial \ln p(x; \theta)}{\partial \theta}\right) p(x; \theta)\,\mathrm{d}x = E_\theta\left[\frac{\partial \ln p(X; \theta)}{\partial \theta}\right]
$$

**得分函数的期望恒等于 $0$！** 因此 $I(\theta)$ 其实就是得分函数的方差 $\mathrm{Var}_\theta\left(\frac{\partial \ln p}{\partial \theta}\right)$。若二阶偏导也允许在积分号下求导，对 $\int \frac{\partial \ln p}{\partial \theta} p\,\mathrm{d}x = 0$ 再关于 $\theta$ 求一次导：

$$
0 = \int \left[ \frac{\partial^2 \ln p}{\partial \theta^2} p + \left(\frac{\partial \ln p}{\partial \theta}\right) \frac{\partial p}{\partial \theta} \right]\mathrm{d}x = E_\theta\left[\frac{\partial^2 \ln p(X; \theta)}{\partial \theta^2}\right] + E_\theta\left[\left(\frac{\partial \ln p(X; \theta)}{\partial \theta}\right)^2\right]
$$

移项即得考场上**算起来快一倍的二阶导公式**（同时注意 $n$ 个 i.i.d. 样本的总信息量具有可加性 $I_n(\theta) = n I(\theta)$）：

$$
I(\theta) = E_\theta\left[\left(\frac{\partial \ln p(X; \theta)}{\partial \theta}\right)^2\right] = -E_\theta\left[\frac{\partial^2 \ln p(X; \theta)}{\partial \theta^2}\right]
$$

（小窍门：指数族求两次导往往直接把随机变量 $X$ 消成常数或线性项，算期望不费吹灰之力！但千万记得二阶导公式前面有个**负号**，算出来的 $I(\theta)$ 必须恒为正数！）

### 2. Cramér–Rao 不等式的柯西-施瓦茨证明与有效估计

**定理（Cramér–Rao 不等式）**：在正则条件下，设 $T = T(X_1, \dots, X_n)$ 是可微函数 $g(\theta)$ 的任一无偏估计，且 $\int T(x) p(x_1, \dots, x_n; \theta)\,\mathrm{d}x = g(\theta)$ 允许在积分号下对 $\theta$ 求导，则必有

$$
\mathrm{Var}_\theta(T) \ge \frac{[g'(\theta)]^2}{n I(\theta)}
$$

特别地，当估计参数本身 $g(\theta) = \theta$（此时 $g'(\theta) = 1$）时，一切无偏估计 $\hat{\theta}$ 的方差满足 **$\mathrm{Var}_\theta(\hat{\theta}) \ge \dfrac{1}{n I(\theta)}$**。

**证明桥怎么搭（短短四步，建议亲手默写一遍）**：
记联合密度为 $L = \prod_{i=1}^n p(x_i; \theta)$，总得分函数为 $V = \dfrac{\partial \ln L}{\partial \theta} = \sum_{i=1}^n \dfrac{\partial \ln p(X_i; \theta)}{\partial \theta}$。
第 1 步：由单样本结论及独立同分布，立知 $E_\theta(V) = 0$，且 $\mathrm{Var}_\theta(V) = \sum_{i=1}^n \mathrm{Var}_\theta\left(\frac{\partial \ln p(X_i; \theta)}{\partial \theta}\right) = n I(\theta)$。
第 2 步：对无偏性等式 $\int T(x) L(x; \theta)\,\mathrm{d}x = g(\theta)$ 两边关于 $\theta$ 求导：

$$
g'(\theta) = \int T(x) \frac{\partial L(x; \theta)}{\partial \theta}\,\mathrm{d}x = \int T(x) \left(\frac{\partial \ln L(x; \theta)}{\partial \theta}\right) L(x; \theta)\,\mathrm{d}x = E_\theta(T \cdot V)
$$

第 3 步：因为 $E_\theta(V) = 0$，所以协方差 $\mathrm{Cov}_\theta(T, V) = E_\theta(TV) - E_\theta(T)E_\theta(V) = g'(\theta)$！
第 4 步：直接套概率论的**柯西-施瓦茨（相关系数绝对值不超过 $1$）不等式** $[\mathrm{Cov}(T, V)]^2 \le \mathrm{Var}(T)\,\mathrm{Var}(V)$：

$$
[g'(\theta)]^2 \le \mathrm{Var}_\theta(T) \cdot n I(\theta) \implies \mathrm{Var}_\theta(T) \ge \frac{[g'(\theta)]^2}{n I(\theta)}
$$

而且柯西-施瓦茨不等式取等号的条件也一并浮出水面：**当且仅当统计量 $T$ 与总得分函数 $\frac{\partial \ln L}{\partial \theta}$ 成精确线性关系**，即存在仅依赖 $(n, \theta)$ 的函数 $k(\theta)$ 使

$$
\frac{\partial \ln L(X; \theta)}{\partial \theta} = k(\theta) \big[ T(X) - g(\theta) \big]
$$

时，$\mathrm{Var}_\theta(T)$ 才能严丝合缝贴到 C-R 下界！在北航教材中，**能够达到 C-R 下界的无偏估计称为“有效估计”**。既然有效估计已经踩到了所有无偏估计方差的天花板（地板），**有效估计必定是 UMVUE**！

### 3. 灵魂拷问：达不到 C-R 下界，是不是就没有 UMVUE 了

**大错特错！** 这是期末复习最容易混淆的逻辑链：

- **有效估计（达到 C-R 下界） $\Longrightarrow$ 一定是 UMVUE**（充分不必要条件！）；
- **UMVUE $\nRightarrow$ 一定达到 C-R 下界**！事实上，能够达到 C-R 下界的参数函数 $g(\theta)$ 极少（只能是与自然指数族充分统计量期望成线性的那一个参数化方向）。

看两个铁证反例：

1. **正则条件下达不到 C-R 下界（课件例 6.3.7）**：设 $X_1, \dots, X_n \overset{\text{i.i.d.}}{\sim} N(0, \sigma^2)$，令参数 $\theta = \sigma^2$，已知 $I(\sigma^2) = \dfrac{1}{2\sigma^4}$。
   - 若估计方差 $g(\sigma^2) = \sigma^2$，C-R 下界为 $\dfrac{1^2}{n / (2\sigma^4)} = \dfrac{2\sigma^4}{n}$，无偏估计 $\frac{1}{n}\sum_{i=1}^n X_i^2$ 方差恰好是 $\dfrac{2\sigma^4}{n}$，达到下界，是有效估计也是 UMVUE；
   - 若改估标准差 $g(\sigma^2) = \sqrt{\sigma^2} = \sigma$，导数 $g'(\sigma^2) = \dfrac{1}{2\sigma}$，算出 C-R 下界为 $\dfrac{(1/2\sigma)^2}{n / (2\sigma^4)} = \dfrac{\sigma^2}{2n}$。但由完备充分统计量 $T = \sum_{i=1}^n X_i^2$ 和 Lehmann–Scheffé 定理，唯一的 UMVUE 是修偏后的 $\hat{\sigma} = \frac{\Gamma(n/2)}{\sqrt{2}\,\Gamma((n+1)/2)}\sqrt{\sum_{i=1}^n X_i^2}$，它的方差等于 $\sigma^2 \left[1 - \frac{2}{n}\left(\frac{\Gamma((n+1)/2)}{\Gamma(n/2)}\right)^2\right] > \dfrac{\sigma^2}{2n}$（例如 $n=1$ 时下界为 $0.5\sigma^2$，而 UMVUE 方差为 $(1 - 2/\pi)\sigma^2 \approx 0.363$？不对，$n=1$ 时 $\hat{\sigma} = \sqrt{\pi/2}\lvert X_1 \rvert$，$E(\hat{\sigma}^2) = \frac{\pi}{2}\sigma^2$，方差为 $(\frac{\pi}{2} - 1)\sigma^2 \approx 0.5708\sigma^2 > 0.5\sigma^2$！）。也就是说，**世界上根本不存在达到 $\sigma^2/(2n)$ 的无偏估计，但 UMVUE 照样稳稳存在**！
2. **非正则条件下方差甚至能击穿“伪 C-R 下界”**：对 $U(0, \theta)$，若无视“支撑集不含参数”红线强行对 $\ln(1/\theta) = -\ln\theta$ 求导算得伪信息量 $1/\theta^2$、伪下界 $\theta^2/n$，可第 4 讲我们明明算出了无偏估计 $\frac{n+1}{n}X_{(n)}$ 的真实方差是 $\dfrac{\theta^2}{n(n+2)}$，当 $n \ge 1$ 时比 $\theta^2/n$ 还小！原因正是 $\int_0^\theta \dots \mathrm{d}x$ 上限含 $\theta$，求导多了莱布尼茨边界项，C-R 不等式根本不成立。

## 考场求 UMVUE 的双保险行动路线

遇到“求某参数（或参数函数）的 UMVUE”大题，按以下优先级出手最快最稳：

1. **先试 C-R 捷径（专攻一阶线性主参数）**：若支撑集不含 $\theta$，且你手头现成有一个自然无偏估计 $\hat{\theta}$（如样本均值 $\bar{X}$ 或样本方差 $S^2$），花一分钟算出 $I(\theta)$ 和 C-R 下界 $\frac{[g'(\theta)]^2}{nI(\theta)}$。如果 $\mathrm{Var}(\hat{\theta})$ **正好等于** C-R 下界，直接写“达到 C-R 下界，故为有效估计，从而必为 UMVUE”，收工！（注意：正态双参数未知时求 $S^2$ 的 UMVUE 不能用单参数 C-R，因 $S^2$ 方差 $\frac{2\sigma^4}{n-1}$ 大于单参数下界 $\frac{2\sigma^4}{n}$，此时走第 2 步！）
2. **通杀主干道 Lehmann–Scheffé 法（专攻非线性函数 $g(\theta)$、未知双参数、边界型）**：
   - 第 1 步：由因子分解定理写出充分统计量 $T$，并指明它属于满秩指数族（或 $U(0, \theta)$ 极值）故**完备**；
   - 第 2 步：**凑期望修偏**（利用已知 $T$ 的分布算出 $E_\theta[h(T)] = g(\theta)$，如算 $E(T^2)$ 凑 $p^2$ 或 $\lambda^2$，或算 $e^{-cT}$ 的矩母函数凑 $e^{-\theta}$），或者随便抓一个笨无偏估计 $\hat{g}_0$ 做一次 **Rao–Blackwell 条件期望 $E[\hat{g}_0 \mid T]$**；
   - 第 3 步：引用 Lehmann–Scheffé 定理宣告该 $h(T)$ 即为唯一 UMVUE。

**思考与小练 1（2022 秋北航期末真题第 4 题前两问，20 分）**：设 $x_1, x_2, \dots, x_n$ 是来自指数分布 $p(x; \theta) = \dfrac{1}{\theta}e^{-x/\theta}$（$x > 0, \theta > 0$）的样本。
（1）求参数 $\theta$ 的矩估计与极大似然估计；
（2）求参数 $\theta$ 的一致最小方差无偏估计（UMVUE），并求 $\theta^2$ 的 UMVUE。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第（1）问基础送分；第（2）问求 $\theta$ 的 UMVUE 可直接用 C-R 下界秒证 $\bar{X}$ 达界（也可顺带点明完备充分性双保险），而加问的 $\theta^2$ 达不到 C-R 下界，正好用 $T = \sum_{i=1}^n X_i \sim \mathrm{Ga}(n, 1/\theta)$ 凑二阶矩结合 Lehmann–Scheffé 定理拿下！

**完整解答**：

（1）总体密度为均值参数化的指数分布，故 $E(X) = \theta,\; \mathrm{Var}(X) = \theta^2$。

- **矩估计**：令 $E(X) = \bar{X}$，得 $\hat{\theta}_{\text{矩}} = \bar{X}$。
- **极大似然估计**：对 $x_i > 0$，对数似然函数为 $\ell(\theta) = -n\ln\theta - \dfrac{1}{\theta}\sum_{i=1}^n x_i$。求导令为 $0$：

  $$
  \frac{\mathrm{d}\ell(\theta)}{\mathrm{d}\theta} = -\frac{n}{\theta} + \frac{\sum_{i=1}^n x_i}{\theta^2} = 0 \implies \hat{\theta}_{\text{MLE}} = \bar{X}
  $$

  且当 $\theta < \bar{x}$ 时 $\ell'(\theta) > 0$，当 $\theta > \bar{x}$ 时 $\ell'(\theta) < 0$，故 $\bar{X}$ 为全局最大值点。

（2）**求 $\theta$ 的 UMVUE**：验证单样本密度满足五条正则条件（$\Theta = (0, +\infty)$ 为开区间，支撑集 $(0, +\infty)$ 与 $\theta$ 无关）。计算单样本 Fisher 信息量：

$$
\frac{\partial \ln p(X; \theta)}{\partial \theta} = -\frac{1}{\theta} + \frac{X}{\theta^2} = \frac{X - \theta}{\theta^2} \implies I(\theta) = E\left[\left(\frac{X - \theta}{\theta^2}\right)^2\right] = \frac{\mathrm{Var}(X)}{\theta^4} = \frac{\theta^2}{\theta^4} = \frac{1}{\theta^2}
$$

故 $\theta$ 的无偏估计的 C-R 下界为 $\dfrac{1}{n I(\theta)} = \dfrac{\theta^2}{n}$。而样本均值 $\bar{X}$ 满足 $E(\bar{X}) = \theta$（无偏），且方差

$$
\mathrm{Var}(\bar{X}) = \frac{\mathrm{Var}(X)}{n} = \frac{\theta^2}{n}
$$

恰好达到 C-R 下界！因此 $\bar{X}$ 是 $\theta$ 的有效估计，从而必为 $\theta$ 的 UMVUE：$\hat{\theta}_{\text{UMVUE}} = \bar{X}$。

**补充求 $\theta^2$ 的 UMVUE**：该分布属于单参数指数族，自然参数 $-1/\theta$ 取遍开区间 $(-\infty, 0)$，故 $T = \sum_{i=1}^n X_i$ 是完备充分统计量。由伽马分布可加性知 $T \sim \mathrm{Ga}(n, 1/\theta)$，其期望 $E(T) = n\theta$，方差 $\mathrm{Var}(T) = n\theta^2$，从而二阶原点矩为：

$$
E(T^2) = \mathrm{Var}(T) + [E(T)]^2 = n\theta^2 + n^2\theta^2 = n(n + 1)\theta^2
$$

修偏构造统计量 $h(T) = \dfrac{T^2}{n(n+1)} = \dfrac{n}{n+1}\bar{X}^2$，满足 $E[h(T)] = \theta^2$。由 Lehmann–Scheffé 定理，$\dfrac{n}{n+1}\bar{X}^2$ 是 $\theta^2$ 的 UMVUE。（顺便验证：它的方差为 $\frac{(4n+6)\theta^4}{n(n+1)}$，严格大于 $\theta^2$ 的 C-R 下界 $\frac{(2\theta)^2}{n/\theta^2} = \frac{4\theta^4}{n}$，再次印证非线性函数 UMVUE 通常不达 C-R 下界！）

**易错提醒**：2022 秋真题考场上不少同学把密度 $\frac{1}{\theta}e^{-x/\theta}$ 错看成 $\theta e^{-\theta x}$，把期望写成了 $1/\theta$，后面 30 分一错到底！动笔第一秒务必核清 $\theta$ 在指数的分母还是分子。

</details>

**思考与小练 2（Rao–Blackwell 实战：泊松分布零事件概率 $e^{-\lambda}$ 的 UMVUE）**：设某交换台每分钟收到的呼叫次数 $X_1, \dots, X_n \overset{\text{i.i.d.}}{\sim} P(\lambda)$（$\lambda > 0$）。试求“一分钟内没有收到任何呼叫的概率” $g(\lambda) = P(X_1 = 0) = e^{-\lambda}$ 的极大似然估计与 UMVUE，并说明其 MLE 是否无偏。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：MLE 用不变性一秒写出 $e^{-\bar{X}}$；求 UMVUE 则先抓粗糙无偏估计 $\hat{g}_0 = I(X_1 = 0)$，再对完备充分统计量 $T = \sum_{i=1}^n X_i \sim P(n\lambda)$ 求条件概率 $P(X_1 = 0 \mid T = t)$！

**完整解答**：

**求 MLE**：已知泊松参数 $\lambda$ 的 MLE 为 $\hat{\lambda} = \bar{X}$，由 MLE 的函数不变性，$g(\lambda) = e^{-\lambda}$ 的极大似然估计为 $\hat{g}_{\text{MLE}} = e^{-\bar{X}}$。因为 $h(u) = e^{-u}$ 是严格凸函数，由严格 Jensen 不等式有 $E\big[e^{-\bar{X}}\big] > e^{-E(\bar{X})} = e^{-\lambda}$，故 **MLE 有偏**（严格高估 $e^{-\lambda}$）。

**求 UMVUE**：由单参数指数族性质，$T = \sum_{i=1}^n X_i$ 是 $\lambda$ 的完备充分统计量，且由泊松分布独立可加性知 $T \sim P(n\lambda)$，边缘部分和 $T - X_1 = \sum_{i=2}^n X_i \sim P((n-1)\lambda)$ 且与 $X_1$ 独立。

取粗糙示性统计量 $\hat{g}_0 = I(X_1 = 0)$，显然 $E_\lambda(\hat{g}_0) = P_\lambda(X_1 = 0) = e^{-\lambda}$ 为无偏估计。应用 Rao–Blackwell 定理求条件期望，对任意非负整数 $t \ge 0$：

$$
\tilde{g}(t) = E(\hat{g}_0 \mid T = t) = P(X_1 = 0 \mid T = t) = \frac{P(X_1 = 0) \cdot P\left(\sum_{i=2}^n X_i = t\right)}{P(T = t)}
$$

代入各自的泊松概率公式：

$$
\tilde{g}(t) = \frac{e^{-\lambda} \cdot \dfrac{[(n-1)\lambda]^t}{t!} e^{-(n-1)\lambda}}{\dfrac{(n\lambda)^t}{t!} e^{-n\lambda}} = \left(\frac{n - 1}{n}\right)^t = \left(1 - \frac{1}{n}\right)^t
$$

由 Lehmann–Scheffé 定理，**$\hat{g}_{\text{UMVUE}} = \left(1 - \dfrac{1}{n}\right)^{\sum_{i=1}^n X_i} = \left(1 - \dfrac{1}{n}\right)^{n\bar{X}}$** 即为 $e^{-\lambda}$ 唯一的 UMVUE！（看大样本渐近联系：当 $n \to \infty$ 时，$\left(1 - \frac{1}{n}\right)^{n\bar{X}} \to e^{-\bar{X}}$，有限样本的 UMVUE 在渐近极限下正好与 MLE 汇合！）

**易错提醒**：当 $n = 1$ 时（只有一个样本），上式约定 $0^0 = 1$，退化为 $\tilde{g}(X_1) = I(X_1 = 0)$：看见 $X_1=0$ 就估 $1$，看见 $X_1 \ge 1$ 就估 $0$——虽然单次看起来极端，却是全球唯一能对所有 $\lambda > 0$ 做到期望严格等于 $e^{-\lambda}$ 的统计量！

</details>

**思考与小练 3（双参数正态总体下均值与方差函数的 UMVUE）**：设 $X_1, \dots, X_n$（$n \ge 2$）来自正态总体 $N(\mu, \sigma^2)$，$\mu \in \mathbb{R}$ 与 $\sigma^2 > 0$ 均未知。证明 $S^2$ 是 $\sigma^2$ 的 UMVUE，并求 $\mu^2$ 的 UMVUE。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第 2 讲证过 $(\bar{X}, S^2)$ 是双参数正态分布的完备充分统计量！只要能用 $\bar{X}$ 和 $S^2$ 拼出期望等于目标参数的组合，直接搬出 Lehmann–Scheffé 定理一锤定音。

**完整解答**：

对双参数正态族 $N(\mu, \sigma^2)$（$-\infty < \mu < +\infty, \sigma^2 > 0$），二维统计量 $T = (\bar{X}, S^2)$ 是完备充分统计量。

1. 已知样本方差 $S^2$ 是 $T$ 的函数，且满足 $E(S^2) = \sigma^2$。由 Lehmann–Scheffé 定理，$S^2$ 必为 $\sigma^2$ 唯一的 UMVUE。
2. 求 $\mu^2$ 的无偏估计：注意到 $\bar{X} \sim N(\mu, \sigma^2/n)$，其二阶原点矩为

   $$
   E(\bar{X}^2) = \mathrm{Var}(\bar{X}) + [E(\bar{X})]^2 = \frac{\sigma^2}{n} + \mu^2
   $$

   多出来的尾巴 $\dfrac{\sigma^2}{n}$ 恰好可以用 $\dfrac{S^2}{n}$ 无偏抵消！构造只依赖 $(\bar{X}, S^2)$ 的统计量：

   $$
   h(\bar{X}, S^2) = \bar{X}^2 - \frac{S^2}{n}
   $$

   验证期望：$E\left(\bar{X}^2 - \dfrac{S^2}{n}\right) = \left(\mu^2 + \dfrac{\sigma^2}{n}\right) - \dfrac{\sigma^2}{n} = \mu^2$。由 Lehmann–Scheffé 定理，**$\bar{X}^2 - \dfrac{S^2}{n}$** 是 $\mu^2$ 的 UMVUE。

**易错提醒**：这里顺便揭示了 UMVUE 的一个有趣局限——当样本方差很大而均值接近 $0$ 时，$\bar{X}^2 - S^2/n$ 有可能算出**负数**来估计非负的 $\mu^2$！为了死保全局严格无偏，有时不得不付出单次取值越界的代价。

</details>
