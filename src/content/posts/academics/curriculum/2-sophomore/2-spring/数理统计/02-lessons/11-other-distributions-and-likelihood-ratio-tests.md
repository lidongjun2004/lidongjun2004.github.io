---
title: "第 11 讲：其他分布的检验与似然比方法"
description: "掌握指数分布精确卡方检验、比例与泊松参数的大小样本检验，并用广义似然比方法完整推导正态均值和方差双侧检验及 Wilks 渐近定理。"
date: 2026-08-27
updated: 2026-12-03
tags: ["数学"]
---

前两讲的主角要么是已知参数值之间的简单二选一（Neyman–Pearson 引理），要么是自带三大抽样分布光环的正态总体。一旦走出这两个舒适区，我们马上会撞上两类棘手的真问题：

第一，如果总体是**指数分布、二项分布或泊松分布**（比如检验电子元件平均寿命达不达标、抽检产品废品率超没超标、建筑工地日均事故数是否合规），检验统计量怎么造？离散分布卡不住整点 $\alpha$ 怎么办？
第二，面对既有待检参数又有**未知干扰参数**的复合双侧假设（比如 2022 秋北航期末真题第 6 题：正态总体均值 $\mu$ 未知，检验方差 $H_0 : \sigma^2 = \sigma_0^2 \text{ vs } H_1 : \sigma^2 \ne \sigma_0^2$），N-P 引理用不上，有没有一台像极大似然估计那样通用的机器，能把检验统计量和拒绝域自动推导出来？

本讲前半程解决常见非正态分布的精确与大样本检验，后半程拆解这台通用制导机器——**广义似然比检验（GLRT）**。

## 指数分布、二项比例与泊松参数的假设检验

### 1. 指数分布参数的精确卡方检验

设元件寿命 $X_1, \dots, X_n \overset{\text{i.i.d.}}{\sim} \mathrm{Exp}(1/\theta)$，密度为 $p(x; \theta) = \dfrac{1}{\theta}e^{-x/\theta} I(x > 0)$（平均寿命为 $\theta > 0$）。检验平均寿命是否达到标准 $\theta_0$，直接搬出第 2 讲证过的精确变换：当边界 $\theta = \theta_0$ 成立时，

$$
\chi^2 = \frac{2}{\theta_0}\sum_{i=1}^n X_i = \frac{2n\bar{X}}{\theta_0} \sim \chi^2(2n)
$$

看准 $\bar{X}$ 在分子、已知常数 $\theta_0$ 在分母，备择假设指向哪头，拒绝域就开在哪头：

- 右侧检验 $H_0 : \theta \le \theta_0 \text{ vs } H_1 : \theta > \theta_0 \implies W = \big\{\chi^2 \ge \chi^2_{1 - \alpha}(2n)\big\}$；
- 左侧检验 $H_0 : \theta \ge \theta_0 \text{ vs } H_1 : \theta < \theta_0 \implies W = \big\{\chi^2 \le \chi^2_\alpha(2n)\big\}$；
- 双侧检验 $H_0 : \theta = \theta_0 \text{ vs } H_1 : \theta \ne \theta_0 \implies W = \big\{\chi^2 \le \chi^2_{\alpha/2}(2n) \text{ 或 } \chi^2 \ge \chi^2_{1 - \alpha/2}(2n)\big\}$。

例如课件例 7.3.1：检验某型元件平均寿命不小于 $6000$ 小时（立 $H_0 : \theta \ge 6000 \text{ vs } H_1 : \theta < 6000$），测得 $n = 5$ 个失效时间均值 $\bar{x} = 4462.6$ 小时。虽然样本均值 $4462.6$ 看起来比 $6000$ 低了一截，但算出统计量 $\chi^2 = \dfrac{10 \times 4462.6}{6000} = 7.4377$，对比水平 $\alpha = 0.05$ 的左尾临界值 $\chi^2_{0.05}(10) = 3.940$，由于 $7.4377 > 3.940$ 未落入拒绝域，说明小样本下这点波动完全在正常范围内，保留 $H_0$！

### 2. 二项比例的小样本精确检验与离散临界值现象

设 $n$ 次独立伯努利试验中事件发生总次数为 $T = \sum_{i=1}^n X_i \sim B(n, p)$。当样本量较小（如课件例 7.3.2 抽检 $n = 20$ 件产品检验优质品率 $H_0 : p = 0.4 \text{ vs } H_1 : p \ne 0.4$，$\alpha = 0.05$）时，正态近似误差较大，应直接查二项分布累积概率表做**精确检验**。

这里有一个所有离散型分布假设检验共有的现象：**由于 $T$ 只取整数，尾部累积概率是一格一格跳跃的，通常找不到整数临界值让尾概率恰好等于 $\alpha/2 = 0.025$**！为了严守“犯第一类错误概率不超过 $\alpha$”的红线，临界值必须**往更极端的外侧收紧**：

- 左临界值 $c_1$ 取满足 $\sum_{k=0}^{c_1} \binom{20}{k} 0.4^k 0.6^{20-k} \le 0.025$ 的**最大整数**：查得 $P(T \le 3) = 0.0160 \le 0.025 < P(T \le 4) = 0.0510$，故只能取 **$c_1 = 3$**（不能取 $4$，取 $4$ 就超标了！）；
- 右临界值 $c_2$ 取满足 $\sum_{k=c_2}^{20} \binom{20}{k} 0.4^k 0.6^{20-k} \le 0.025$ 的**最小整数**：查得 $P(T \ge 12) = 0.0210 \le 0.025 < P(T \ge 11) = 0.0565$，故只能取 **$c_2 = 12$**。

于是拒绝域为 $W = \{T \le 3 \text{ 或 } T \ge 12\}$，该检验的**真实第一类错误概率**为 $0.0160 + 0.0210 = 0.0370 < 0.05$。若换用 $p$ 值法就省事多了：实测 $t_0 = 7$ 件优质品，直接算双侧 $p = 2\min\{P_{0.4}(T \le 7),\; P_{0.4}(T \ge 7)\} = 0.8318 > 0.05$，一眼保留 $H_0$。

### 3. 比例与泊松参数的大样本 u 检验（分母易错点辨析！）

当样本容量 $n$ 充分大时，设总体均值为 $\theta$、总体方差是参数的函数 $\sigma^2(\theta)$，由中心极限定理知在原假设边界 $\theta = \theta_0$ 成立下：

$$
u = \frac{\sqrt{n}(\bar{X} - \theta_0)}{\sigma(\theta_0)} \overset{\cdot}{\sim} N(0, 1)
$$

直接拿标准正态分位数 $u_{1-\alpha}$ 或 $u_{1-\alpha/2}$ 即可做单双侧检验！最常考两个特例：

- **二项比例 $B(1, p)$ 检验 $p = p_0$**：此时 $\sigma^2(p_0) = p_0(1 - p_0)$，检验统计量为

  $$
  u = \frac{\hat{p} - p_0}{\sqrt{p_0(1 - p_0) / n}}
  $$

  **千万看清这里的考场经典大坑**：第 7 讲求比例 $p$ 的 Wald **置信区间**时，因为完全不知道 $p$ 是多少，分母被迫用估计值 $\sqrt{\hat{p}(1 - \hat{p})/n}$；而在做单总体比例**假设检验**时，一切推导都建立在“假定 $H_0 : p = p_0$ 为真”的反证前提下，此时总体方差就是精确已知的常数 $p_0(1 - p_0)$，**分母必须代已知的 $p_0(1 - p_0)$**，不要手滑代成 $\hat{p}(1 - \hat{p})$！（注：若是检验**两个总体比例相等** $H_0 : p_1 = p_2$，因公共值 $p$ 未知，需先用合并比例 $\hat{p}_w = \frac{m\hat{p}_1 + n\hat{p}_2}{m + n}$ 估出分母 $\sqrt{\hat{p}_w(1-\hat{p}_w)(1/m + 1/n)}$。）
- **泊松参数 $P(\lambda)$ 检验 $\lambda = \lambda_0$**：泊松分布均值和方差都是 $\lambda_0$，统计量为 **$u = \dfrac{\sqrt{n}(\bar{X} - \lambda_0)}{\sqrt{\lambda_0}}$**。如课件例 7.3.4：建筑公司宣称日均事故数 $\lambda \le 0.6$，记录 $n = 200$ 天算得日均 $\bar{x} = 0.74$ 起，检验 $H_0 : \lambda \le 0.6 \text{ vs } H_1 : \lambda > 0.6$。算得 $u = \dfrac{\sqrt{200}(0.74 - 0.6)}{\sqrt{0.6}} = 2.556 > u_{0.95} = 1.645$，拒绝 $H_0$，判定该公司宣称不实。

## 广义似然比检验（GLRT）：通用假设检验发生器

现在攻克本讲的重头戏。设总体密度（或分布列）为 $p(x; \theta)$，$\theta \in \Theta$（$\Theta$ 可为多维参数空间），考虑一般复合假设检验问题：

$$
H_0 : \theta \in \Theta_0 \quad \text{vs} \quad H_1 : \theta \in \Theta_1 = \Theta \setminus \Theta_0
$$

Neyman 与 Pearson 提出了一个极其自然的对比思路：分别求两个极大似然值——

1. **全空间无约束最大似然值** $\sup_{\theta \in \Theta} L(\theta)$：允许参数在整个 $\Theta$ 里自由挑选最契合数据的全局 MLE $\hat{\theta}$；
2. **原假设约束下的最大似然值** $\sup_{\theta \in \Theta_0} L(\theta)$：把参数捆在原假设子集 $\Theta_0$ 内部挑选受限 MLE $\hat{\theta}_0$。

注意因为 $\Theta_0 \subset \Theta$，无约束最大值永远大于等于受约束最大值！如果原假设 $H_0$ 真的是对的，把参数限制在 $\Theta_0$ 里并不会让似然值损失多少，两者的比值应该接近 $1$；反之，如果全空间最大似然值**远远甩开**了 $\Theta_0$ 上的最大似然值，说明死守 $H_0$ 把数据解释得很差，必须拒绝 $H_0$！

**特别注意两种完全等价的分子分母记号约定**（北航课件与 2022 秋真题答案采用第一种，部分外校教材采用第二种，考场上写清定义就绝不会乱）：

- **课件约定（比值恒 $\ge 1$，过大拒绝）**：定义广义似然比统计量

  $$
  \Lambda(X) = \frac{\sup_{\theta \in \Theta} L(\theta; X)}{\sup_{\theta \in \Theta_0} L(\theta; X)} \ge 1, \qquad \text{拒绝域形如 } W = \big\{ \Lambda(X) \ge c \big\}
  $$

  （注：课件文字偶写分子为 $\sup_{\theta \in \Theta_1} L(\theta)$，对连续光滑似然函数且 $\Theta_1$ 在 $\Theta$ 中稠密时，$\sup_{\Theta_1} L = \sup_{\Theta} L$ 完全相等，实际代入计算时分子一律代全空间无约束 MLE！）
- **倒数约定（比值 $\Lambda' = 1/\Lambda \in (0, 1]$，过小拒绝）**：$\Lambda'(X) = \dfrac{\sup_{\theta \in \Theta_0} L(\theta)}{\sup_{\theta \in \Theta} L(\theta)} \le c'$。二者互为倒数，导出的最终拒绝域一模一样！

### 经典推导 1：正态未知方差下均值双侧检验自动还原 t 检验

设 $X_1, \dots, X_n \overset{\text{i.i.d.}}{\sim} N(\mu, \sigma^2)$，$\mu, \sigma^2$ 均未知，求 $H_0 : \mu = \mu_0 \text{ vs } H_1 : \mu \ne \mu_0$ 的似然比检验。

- **算分子（全空间 $\Theta$ 无约束最大化）**：第 3 讲已求出全局 MLE 为 $\hat{\mu} = \bar{X},\; \hat{\sigma}^2 = S_n^2 = \frac{1}{n}\sum_{i=1}^n (X_i - \bar{X})^2$。代回似然函数 $L(\mu, \sigma^2) = (2\pi\sigma^2)^{-n/2} \exp\left(-\frac{\sum (X_i - \mu)^2}{2\sigma^2}\right)$，指数部分直接变成 $-n/2$：

  $$
  \sup_{\mu, \sigma^2} L(\mu, \sigma^2) = \big(2\pi S_n^2\big)^{-n/2} e^{-n/2}
  $$

- **算分母（原假设 $\Theta_0 : \mu = \mu_0$ 约束下最大化）**：$\mu$ 被锁死为 $\mu_0$，只剩 $\sigma^2 > 0$ 可调！对 $\ln L(\mu_0, \sigma^2) = -\frac{n}{2}\ln(2\pi\sigma^2) - \frac{1}{2\sigma^2}\sum_{i=1}^n (X_i - \mu_0)^2$ 关于 $\sigma^2$ 求导令为 $0$，得受限 MLE 为 $\hat{\sigma}_0^2 = \dfrac{1}{n}\sum_{i=1}^n (X_i - \mu_0)^2$。代回似然函数，指数部分**同样变成 $-n/2$**！

  $$
  \sup_{\sigma^2 > 0} L(\mu_0, \sigma^2) = \big(2\pi \hat{\sigma}_0^2\big)^{-n/2} e^{-n/2}
  $$

- **作商并利用平方和恒等式脱壳**：上下约光 $(2\pi)^{-n/2} e^{-n/2}$，再利用 $\sum (X_i - \mu_0)^2 = \sum (X_i - \bar{X})^2 + n(\bar{X} - \mu_0)^2 = (n-1)S^2 + n(\bar{X} - \mu_0)^2$：

  $$
  \Lambda = \left( \frac{\hat{\sigma}_0^2}{S_n^2} \right)^{n/2} = \left( \frac{(n-1)S^2 + n(\bar{X} - \mu_0)^2}{(n-1)S^2} \right)^{n/2} = \left( 1 + \frac{t^2}{n - 1} \right)^{n/2}
  $$

  其中 $t = \dfrac{\sqrt{n}(\bar{X} - \mu_0)}{S}$！因为 $\left(1 + \frac{u}{n-1}\right)^{n/2}$ 关于 $u = t^2 \ge 0$ 严格单调递增，不等式 $\Lambda \ge c$ 当场等价化为 $t^2 \ge k \iff \lvert t \rvert \ge \sqrt{k}$！在 $H_0$ 下 $t \sim t(n-1)$，定出临界值即得拒绝域 **$\big\{\lvert t \rvert \ge t_{1 - \alpha/2}(n - 1)\big\}$**——双侧 $t$ 检验直接从广义似然比机器里长了出来！

### 经典推导 2：正态方差双侧似然比检验（2022 秋北航期末真题第 6 题原题！）

再看 2022 秋真题第 6 题（10 分）：设 $x_1, \dots, x_n$ 来自 $N(\mu, \sigma^2)$（$\mu$ 未知），求水平为 $\alpha$ 时假设 $H_0 : \sigma^2 = \sigma_0^2 \text{ vs } H_1 : \sigma^2 \ne \sigma_0^2$ 的似然比检验。

- **分子（全空间 $\Theta$ 无约束最大化）**：同上，$\hat{\mu} = \bar{x},\; \hat{\sigma}^2 = S_n^2 = \frac{1}{n}\sum_{i=1}^n (x_i - \bar{x})^2$，最大值为 $(2\pi S_n^2)^{-n/2} e^{-n/2}$；
- **分母（原假设 $\Theta_0 : \sigma^2 = \sigma_0^2$ 约束下最大化）**：$\sigma^2$ 锁死为 $\sigma_0^2$，对 $\mu$ 求导得受限 MLE 依然是 $\hat{\mu}_0 = \bar{x}$！注意此时指数保留原样：

  $$
  \sup_{\mu \in \mathbb{R}} L(\mu, \sigma_0^2) = L(\bar{x}, \sigma_0^2) = \big(2\pi \sigma_0^2\big)^{-n/2} \exp\left\{ -\frac{1}{2\sigma_0^2}\sum_{i=1}^n (x_i - \bar{x})^2 \right\}
  $$

- **作商化为单统计量函数**：令卡方统计量 **$u = \dfrac{\sum_{i=1}^n (x_i - \bar{x})^2}{\sigma_0^2} = \dfrac{(n - 1)s^2}{\sigma_0^2} > 0$**，则 $S_n^2 / \sigma_0^2 = u / n$。代入似然比：

  $$
  \Lambda = \frac{(2\pi S_n^2)^{-n/2} e^{-n/2}}{(2\pi\sigma_0^2)^{-n/2} e^{-u/2}} = \left(\frac{u}{n}\right)^{-n/2} e^{\frac{u - n}{2}}
  $$

- **分析单调性定拒绝域形状（最关键一步！）**：取对数考察 $h(u) = \ln\Lambda = \frac{1}{2}(u - n - n\ln u + n\ln n)$。求导得 $h'(u) = \frac{1}{2}\left(1 - \frac{n}{u}\right)$：
  - 当 $0 < u < n$ 时 $h'(u) < 0$，$\Lambda(u)$ **严格单调递减**，且 $u \to 0^+$ 时 $\Lambda \to +\infty$；
  - 当 $u > n$ 时 $h'(u) > 0$，$\Lambda(u)$ **严格单调递增**，且 $u \to +\infty$ 时 $\Lambda \to +\infty$；
  - 在 $u = n$ 处取唯一极小值 $\Lambda(n) = 1$。

  画出这条两头翘起的“U 型碗”曲线立刻明白：**$\{\Lambda(u) \ge c\}$ 等价于“$u$ 太小掉进碗左边，或者 $u$ 太大冲上碗右边”**，即 $\{u \le c_1 \text{ 或 } u \ge c_2\}$！在 $H_0$ 成立时 $u = \dfrac{(n-1)s^2}{\sigma_0^2} \sim \chi^2(n - 1)$（本科考场标准答案直接采用等尾分位数），故水平 $\alpha$ 的拒绝域为：

  $$
  W = \left\{ \frac{(n - 1)s^2}{\sigma_0^2} \le \chi^2_{\alpha/2}(n - 1) \quad \text{或} \quad \frac{(n - 1)s^2}{\sigma_0^2} \ge \chi^2_{1 - \alpha/2}(n - 1) \right\}
  $$

### Wilks 渐近定理：当精确分布算不出来时的终极大招

如果遇到复杂的非线性模型或列联表模型，化简出来的 $\Lambda(X)$ 找不到精确的 $t$ 或 $\chi^2$ 替身怎么办？**Wilks 定理（1938）**给出了普适的大样本结论：在正则条件下，若全参数空间 $\Theta$ 是 $k$ 维开集，原假设 $\Theta_0$ 由 $d$ 条独立光滑等式约束界定（即 $\Theta_0$ 自由参数维度为 $k - d$，损失自由度 $d = \dim\Theta - \dim\Theta_0$），则当 $H_0$ 成立且 $n \to \infty$ 时，**两倍对数似然比**恒依分布收敛于卡方分布：

$$
2 \ln \Lambda(X) = 2\left[ \sup_{\theta \in \Theta} \ell(\theta) - \sup_{\theta \in \Theta_0} \ell(\theta) \right] \xrightarrow{d} \chi^2(d)
$$

直接令拒绝域为 $\big\{ 2\ln\Lambda(X) \ge \chi^2_{1 - \alpha}(d) \big\}$，任何正则模型的复合假设检验都能在大样本下求解。

**思考与小练 1（指数分布双侧似然比检验推导）**：设 $X_1, \dots, X_n \overset{\text{i.i.d.}}{\sim} \mathrm{Exp}(1/\theta)$（密度 $p(x;\theta) = \frac{1}{\theta}e^{-x/\theta} I(x>0)$）。试求假设 $H_0 : \theta = \theta_0 \text{ vs } H_1 : \theta \ne \theta_0$ 在显著性水平 $\alpha$ 下的广义似然比检验拒绝域。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：完全仿照上面正态方差真题的四步曲——先求全空间 MLE $\hat{\theta} = \bar{X}$ 代入分子，原假设下无未知参数直接把 $\theta_0$ 代入分母，令 $u = \frac{2n\bar{X}}{\theta_0} \sim \chi^2(2n)$ 分析单调碗形！

**完整解答**：

似然函数为 $L(\theta) = \theta^{-n} e^{-n\bar{X}/\theta}$（$\theta > 0$）。

1. 在全参数空间 $\Theta = (0, +\infty)$ 上，无约束 MLE 为 $\hat{\theta} = \bar{X}$，故分子 $\sup_{\theta > 0} L(\theta) = L(\bar{X}) = \bar{X}^{-n} e^{-n}$；
2. 在原假设 $\Theta_0 = \{\theta_0\}$ 上，分母直接为 $L(\theta_0) = \theta_0^{-n} e^{-n\bar{X}/\theta_0}$；
3. 记统计量 $u = \dfrac{2n\bar{X}}{\theta_0} > 0$（即 $\dfrac{\bar{X}}{\theta_0} = \dfrac{u}{2n}$），则似然比为：

   $$
   \Lambda = \frac{\bar{X}^{-n} e^{-n}}{\theta_0^{-n} e^{-n\bar{X}/\theta_0}} = \left(\frac{u}{2n}\right)^{-n} e^{\frac{u}{2} - n}
   $$

4. 对 $\ln\Lambda = -n\ln u + \frac{u}{2} + \text{const}$ 求导得 $\frac{\mathrm{d}\ln\Lambda}{\mathrm{d}u} = -\frac{n}{u} + \frac{1}{2}$：在 $(0, 2n)$ 上严格递减，在 $(2n, +\infty)$ 上严格递增，且两端趋于 $+\infty$。因此 $\{\Lambda \ge c\}$ 等价于 $\{u \le c_1 \text{ 或 } u \ge c_2\}$。因 $H_0$ 成立时 $u = \dfrac{2n\bar{X}}{\theta_0} \sim \chi^2(2n)$，采用等尾分位数得水平 $\alpha$ 的似然比拒绝域为：

   $$
   W = \left\{ \frac{2n\bar{X}}{\theta_0} \le \chi^2_{\alpha/2}(2n) \quad \text{或} \quad \frac{2n\bar{X}}{\theta_0} \ge \chi^2_{1 - \alpha/2}(2n) \right\}
   $$

**易错提醒**：顺便用本题验证 Wilks 定理！把 $u = 2n + \delta$ 在极小值点 $2n$ 附近做二阶泰勒展开：$2\ln\Lambda = u - 2n - 2n\ln\big(1 + \frac{\delta}{2n}\big) \approx \delta - 2n\big(\frac{\delta}{2n} - \frac{\delta^2}{8n^2}\big) = \frac{(u - 2n)^2}{4n}$。而 $u \sim \chi^2(2n)$ 期望为 $2n$、方差为 $4n$，故 $\frac{u - 2n}{\sqrt{4n}} \xrightarrow{d} N(0, 1)$，平方后 $2\ln\Lambda \xrightarrow{d} \chi^2(1)$，与损失 $d=1$ 个自由度的 Wilks 定理一致。

</details>

**思考与小练 2（比例的大样本检验与置信区间分母对比）**：某电商平台宣称其退货率不超过 $8\%$。市场监管部门随机抽查了 $n = 400$ 笔订单，发现有 $44$ 笔退货。
（1）在显著性水平 $\alpha = 0.05$ 下检验该平台的宣称是否可信（已知 $u_{0.95} = 1.645$）；
（2）计算该检验的大样本近似 $p$ 值（已知 $\Phi(2.21) = 0.9864$）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：监管抽查核验宣称，平台宣称 $p \le 0.08$ 放 $H_0$，超标 $p > 0.08$ 放 $H_1$（右侧检验）；算 $u$ 统计量时分母务必用 $p_0 = 0.08$！

**完整解答**：

（1）建立右侧假设 $H_0 : p \le 0.08 \text{ vs } H_1 : p > 0.08$。样本退货比例为 $\hat{p} = \dfrac{44}{400} = 0.11$。在原假设边界 $p_0 = 0.08$ 下，大样本检验统计量为：

$$
u = \frac{\hat{p} - p_0}{\sqrt{p_0(1 - p_0) / n}} = \frac{0.11 - 0.08}{\sqrt{0.08 \times 0.92 / 400}} = \frac{0.03}{\sqrt{0.0736} / 20} = \frac{0.6}{0.27129} \approx 2.2116
$$

水平 $\alpha = 0.05$ 的右侧拒绝域为 $W = \{u \ge u_{0.95}\} = \{u \ge 1.645\}$。因 $2.2116 > 1.645$，落入拒绝域，拒绝 $H_0$，认为平台退货率显著超过 $8\%$，其宣称不可信。

（2）右侧检验的大样本近似 $p$ 值为：

$$
p = P_{p = 0.08}(U \ge 2.21) \approx 1 - \Phi(2.21) = 1 - 0.9864 = 0.0136
$$

（可见即便在 $\alpha = 0.025$ 下依然拒绝 $H_0$，但在 $\alpha = 0.01$ 下保留 $H_0$。）

**易错提醒**：如果把分母错代成 $\sqrt{0.11 \times 0.89 / 400} = 0.01565$，算出的 $u$ 会变成 $1.917$，过程分会被扣！牢记“检验看 $H_0$ 代 $p_0$，区间无 $H_0$ 代 $\hat{p}$”。

</details>

**思考与小练 3（两独立正态等方差均值相等的似然比检验）**：设 $X_1, \dots, X_m \overset{\text{i.i.d.}}{\sim} N(\mu_1, \sigma^2)$ 与 $Y_1, \dots, Y_n \overset{\text{i.i.d.}}{\sim} N(\mu_2, \sigma^2)$ 相互独立，$\mu_1, \mu_2, \sigma^2$ 均未知。证明假设 $H_0 : \mu_1 = \mu_2 \text{ vs } H_1 : \mu_1 \ne \mu_2$ 的广义似然比检验等价于第 10 讲的两样本合并方差 $t$ 检验。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：全空间 $\Theta$ 下 $\mu_1, \mu_2$ 各自估成 $\bar{X}, \bar{Y}$，方差估成总组内离差和除以 $m+n$；原假设 $\Theta_0: \mu_1 = \mu_2 = \mu$ 下把两组样本直接合并成容量 $m+n$ 的同一正态总体，均值估成合并均值 $\bar{Z}$，再用第 1 讲思考题 1 的合并平方和分解式把差项拆出来！

**完整解答**：

联合似然函数为 $L(\mu_1, \mu_2, \sigma^2) = (2\pi\sigma^2)^{-(m+n)/2} \exp\left\{-\dfrac{1}{2\sigma^2}\left[\sum_{i=1}^m (X_i - \mu_1)^2 + \sum_{j=1}^n (Y_j - \mu_2)^2\right]\right\}$。

1. 在全空间 $\Theta$ 上，无约束 MLE 为 $\hat{\mu}_1 = \bar{X},\; \hat{\mu}_2 = \bar{Y},\; \hat{\sigma}^2 = \dfrac{Q_e}{m + n}$，其中 $Q_e = \sum_{i=1}^m (X_i - \bar{X})^2 + \sum_{j=1}^n (Y_j - \bar{Y})^2 = (m + n - 2)S_w^2$。最大似然值为 $\left(\dfrac{2\pi Q_e}{m+n}\right)^{-(m+n)/2} e^{-(m+n)/2}$。
2. 在原假设 $\Theta_0 : \mu_1 = \mu_2 = \mu$ 上，合并两组数据总均值为 $\bar{Z} = \dfrac{m\bar{X} + n\bar{Y}}{m + n}$，受限 MLE 为 $\hat{\mu}_0 = \bar{Z},\; \hat{\sigma}_0^2 = \dfrac{Q_0}{m + n}$，其中由第 1 讲合并平方和公式知：

   $$
   Q_0 = \sum_{i=1}^m (X_i - \bar{Z})^2 + \sum_{j=1}^n (Y_j - \bar{Z})^2 = Q_e + \frac{mn}{m + n}(\bar{X} - \bar{Y})^2
   $$

   受限最大似然值为 $\left(\dfrac{2\pi Q_0}{m+n}\right)^{-(m+n)/2} e^{-(m+n)/2}$。
3. 作商得广义似然比统计量：

   $$
   \Lambda = \left(\frac{Q_0}{Q_e}\right)^{(m+n)/2} = \left[ 1 + \frac{(\bar{X} - \bar{Y})^2 / \left(\frac{1}{m} + \frac{1}{n}\right)}{(m + n - 2)S_w^2} \right]^{(m+n)/2} = \left( 1 + \frac{t^2}{m + n - 2} \right)^{(m+n)/2}
   $$

   其中 $t = \dfrac{\bar{X} - \bar{Y}}{S_w \sqrt{1/m + 1/n}}$。因 $\Lambda$ 关于 $t^2$ 严格单调递增，$\{\Lambda \ge c\} \iff \big\{\lvert t \rvert \ge t_{1 - \alpha/2}(m + n - 2)\big\}$，与两独立样本 $t$ 检验完全等价！

**易错提醒**：这套“无约束残差平方和 $Q_e$ 对比受约束残差平方和 $Q_0$”的似然比结构极具普适性——第 13 讲单因子方差分析 $r$ 组均值检验的 $F = \frac{(Q_0 - Q_e)/(r-1)}{Q_e/(n-r)}$，同样是广义似然比检验直接导出的结果。

</details>
