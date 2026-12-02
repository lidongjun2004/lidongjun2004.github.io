---
title: "第 7 讲：单总体参数的置信区间"
description: "澄清置信区间的频率学覆盖率含义，用枢轴量法推导正态均值、方差、均匀分布最短区间及比例的大样本置信区间与样本量设计。"
date: 2026-08-27
updated: 2026-12-03
tags: ["数学"]
---

点估计虽然干脆利落，但只报出一个孤零零的数字 $\hat{\theta} = 14.71$，决策者心里依然没底：这批样本只有 $10$ 个数据，还是一万个数据？真实参数 $\theta$ 离 $14.71$ 大概差 $0.05$，还是可能差出 $5$ 以外？连续型随机变量单点命中真值的概率恒等于 $0$，负责任的工程报告在报出估计值的同时，必须附带由抽样波动决定的**误差范围**——把点估计扩成一个随机区间 $[\hat{\theta}_L, \hat{\theta}_U]$，这就是**区间估计**。

## 置信水平的频率学真义与单双侧定义

设总体含未知参数 $\theta \in \Theta$，给定小概率 $\alpha \in (0, 1)$。如果两个统计量 $\hat{\theta}_L = \hat{\theta}_L(X_1, \dots, X_n)$ 和 $\hat{\theta}_U = \hat{\theta}_U(X_1, \dots, X_n)$ 对一切 $\theta \in \Theta$ 满足

$$
P_\theta\big( \hat{\theta}_L \le \theta \le \hat{\theta}_U \big) \ge 1 - \alpha
$$

就称随机区间 $[\hat{\theta}_L, \hat{\theta}_U]$ 为 $\theta$ 的**置信水平为 $1 - \alpha$ 的双侧置信区间**；若对一切 $\theta \in \Theta$ 等号恒成立（连续总体下通常都能做到，把置信度名额用足），则称为 **$1 - \alpha$ 同等置信区间**。

初学者在概念题里十有八九会踩同一个坑：算完一组具体数据得到 $\mu$ 的 $0.95$ 置信区间为 $[13.64, 15.77]$，能不能写成 $P(13.64 \le \mu \le 15.77) = 0.95$，或者解释成“真实参数 $\mu$ 有 $95\%$ 的概率落在这个具体区间里”？

**绝对不能！** 在经典频率学派里，真实参数 $\mu$（比如课件模拟中的真值 $\mu = 15$）是一个**纹丝不动的常数**！一旦把样本数字代进去算出了 $[13.64, 15.77]$，两端也是常数，$15$ 在里面概率就是 $1$，不在里面概率就是 $0$，根本没有随机性可言。概率 $1 - \alpha$ 描述的是**抽样之前随机区间 $[\hat{\theta}_L(X), \hat{\theta}_U(X)]$ 这个构造程序本身的长期命中率**：

![重复抽样得到的一百个置信区间及其对参数真值的覆盖情况](/images/academics/mathematical-statistics/lessons/confidence-interval-coverage.png)

看上面这张课件模拟图：横线是固定真值 $\mu = 15$，我们按同一套公式独立重复抽样 $100$ 次，每次算出一条竖直区间。因为每次抽到的样本均值和标准差都在随机晃动，区间的位置和长短也跟着上下跳动——取 $1-\alpha = 0.90$ 时，$100$ 条竖线里有 $91$ 条穿过了水平真值线，有 $9$ 条没套中。“$95\%$ 置信度”就像套圈游戏：靶桩固定在地上不动，你手里这套扔圈手法长期扔下去，大约 $95\%$ 的圈能把桩套住。

很多工程场景只关心一头的安全边界：比如考核轮胎寿命 $\mu$ 越长越好，只需报出一个保底的**单侧置信下限** $\hat{\theta}_L$，满足 $P_\theta(\theta \ge \hat{\theta}_L) \ge 1 - \alpha$（等价于区间 $[\hat{\theta}_L, +\infty)$）；考核有毒杂质方差 $\sigma^2$ 越小越好，只需报出一个封顶的**单侧置信上限** $\hat{\theta}_U$，满足 $P_\theta(\theta \le \hat{\theta}_U) \ge 1 - \alpha$（等价于区间 $(0, \hat{\theta}_U]$）。千万留神：**单侧置信限把全部犯错风险 $\alpha$ 集中放在一侧尾巴上，查表分位数下标是 $1 - \alpha$（或 $\alpha$），绝不能写成双侧的 $1 - \alpha/2$！**

## 枢轴量法：三步通杀流水线与区间择优

手头没有先验分布时，怎么凭空造出满足 $P_\theta(\hat{\theta}_L \le \theta \le \hat{\theta}_U) = 1 - \alpha$ 的上下限统计量？整门课最核心的武器就是**枢轴量法（Pivotal Quantity Method）**，严格按固定三步走：

1. **第 1 步：造枢轴量 $G(X_1, \dots, X_n; \theta)$**。构造一个同时包含样本统计量（通常是充分统计量或点估计）和待估参数 $\theta$、不含其他未知干扰参数的函数 $G$，使得 **$G$ 的精确概率分布完全已知且不依赖任何未知参数**！注意：$G$ 里含有未知参数 $\theta$，所以 **$G$ 不是统计量，而是枢轴量**。
2. **第 2 步：卡常数分位点 $c < d$**。由于 $G$ 的分布已知且不含未知参数，选定两个常数 $c, d$ 使 $P(c \le G(X; \theta) \le d) = 1 - \alpha$。
3. **第 3 步：等价反解不等式分离出 $\theta$**。若 $G(x; \theta)$ 关于 $\theta$ 严格单调，把括号内的双边不等式 $c \le G(X; \theta) \le d$ 等价变形为 $\hat{\theta}_L(X) \le \theta \le \hat{\theta}_U(X)$（**特别警惕：如果 $\theta$ 在分母或带负号，移项取倒数/乘负号时，原来的右分位点 $d$ 会翻到左端点，原来的左分位点 $c$ 会翻到右端点！**），立得 $1 - \alpha$ 同等置信区间 $[\hat{\theta}_L, \hat{\theta}_U]$。

这里藏着一个很关键的优化问题：满足 $P(c \le G \le d) = 1 - \alpha$ 的常数对 $(c, d)$ 有无穷多组（左边截 $\alpha/3$、右边截 $2\alpha/3$ 加起来也是 $1-\alpha$），到底选哪一组最好？同为 $95\%$ 置信度，区间越窄说明定位越精准！我们追求**平均区间长度 $E(\hat{\theta}_U - \hat{\theta}_L)$ 最短**，这在不同分布形状下分三种策略：

- **单峰对称分布（如 $N(0,1)$ 和 $t(n-1)$）**：当区间长度正比于 $d - c$ 时，要截住固定面积 $1-\alpha$ 而底边 $d - c$ 最短，必须卡在中间峰最高的对称区域（两边密度相等），即左右各截 $\alpha/2$：**对称等尾区间同时就是最短置信区间**！
- **有界单调分布（课件例 6.4.2 必考母题：$U(0, \theta)$ 的最短置信区间）**：设 $X_1, \dots, X_n \overset{\text{i.i.d.}}{\sim} U(0, \theta)$。由尺度缩放知枢轴量 $G = \dfrac{X_{(n)}}{\theta} \sim \mathrm{Beta}(n, 1)$，分布函数为 $F_G(y) = y^n$（$0 < y < 1$），密度 $p_G(y) = n y^{n-1}$ 单调递增越靠右越高！任取 $0 < c < d \le 1$ 满足 $P(c \le X_{(n)}/\theta \le d) = d^n - c^n = 1 - \alpha$，反解得区间 $\left[\dfrac{X_{(n)}}{d},\; \dfrac{X_{(n)}}{c}\right]$，平均长度为 $\left(\dfrac{1}{c} - \dfrac{1}{d}\right) E[X_{(n)}]$。代入 $c = (d^n - 1 + \alpha)^{1/n}$，对 $d \in [(1-\alpha)^{1/n}, 1]$ 求导可知 $\frac{1}{c} - \frac{1}{d}$ 关于 $d$ 严格单调递减！因此**把右界推到顶 $d = 1$、左界取 $c = \alpha^{1/n}$ 时区间最短**，得到最短 $1-\alpha$ 置信区间：

  $$
  \left[ X_{(n)},\; \frac{X_{(n)}}{\alpha^{1/n}} \right]
  $$

  （直觉极其通透：既然已知真值 $\theta$ 百分百不可能小于样本最大值 $X_{(n)}$，把左界再往 $X_{(n)}$ 左边退纯属浪费长度，不如把错误概率 $\alpha$ 全押在左尾 $G < \alpha^{1/n}$ 上！）
- **偏态分布（如 $\chi^2$ 分布和 $F$ 分布）**：最短区间方程超越不可解且无现成数表，工程与考试一律退而求其次采用**等尾置信区间**——硬性规定左尾与右尾各截去 $\alpha/2$ 的概率，即 $P(G < c) = P(G > d) = \alpha/2$。

## 单个正态总体参数的三大标准置信区间

设 $X_1, \dots, X_n \overset{\text{i.i.d.}}{\sim} N(\mu, \sigma^2)$，按“枢轴量 $\to$ 等尾/单侧分位点 $\to$ 反解”把三个公式一次排清（表中分位数统一按北航教材左尾概率记号 $P(Y \le y_p) = p$）：

| 待估参数与条件 | 枢轴量 $G$ 及精确分布 | 双侧 $1 - \alpha$ 置信区间 | 单侧 $1 - \alpha$ 下限 / 上限 |
| --- | --- | --- | --- |
| 均值 $\mu$（$\sigma^2$ 已知） | $U = \dfrac{\bar{X} - \mu}{\sigma / \sqrt{n}} \sim N(0, 1)$ | $\bar{X} \pm u_{1 - \alpha/2}\dfrac{\sigma}{\sqrt{n}}$ | 下限 $\bar{X} - u_{1-\alpha}\dfrac{\sigma}{\sqrt{n}}$；上限 $\bar{X} + u_{1-\alpha}\dfrac{\sigma}{\sqrt{n}}$ |
| 均值 $\mu$（$\sigma^2$ 未知） | $T = \dfrac{\bar{X} - \mu}{S / \sqrt{n}} \sim t(n - 1)$ | $\bar{X} \pm t_{1 - \alpha/2}(n - 1)\dfrac{S}{\sqrt{n}}$ | 下限 $\bar{X} - t_{1-\alpha}(n-1)\dfrac{S}{\sqrt{n}}$；上限 $\bar{X} + t_{1-\alpha}(n-1)\dfrac{S}{\sqrt{n}}$ |
| 方差 $\sigma^2$（$\mu$ 未知） | $Q = \dfrac{(n - 1)S^2}{\sigma^2} \sim \chi^2(n - 1)$ | $\left[ \dfrac{(n-1)S^2}{\chi^2_{1 - \alpha/2}(n-1)},\; \dfrac{(n-1)S^2}{\chi^2_{\alpha/2}(n-1)} \right]$ | 下限 $\dfrac{(n-1)S^2}{\chi^2_{1-\alpha}(n-1)}$；上限 $\dfrac{(n-1)S^2}{\chi^2_{\alpha}(n-1)}$ |

额外提醒两个手算细节：

1. 若题目在**均值 $\mu = \mu_0$ 已知**的特殊前提下求方差 $\sigma^2$ 的置信区间，就不要再用 $\bar{X}$ 浪费 $1$ 个自由度了！直接用枢轴量 $Q_0 = \dfrac{1}{\sigma^2}\sum_{i=1}^n (X_i - \mu_0)^2 \sim \chi^2(n)$，把上表第三行的分子换成 $\sum (X_i - \mu_0)^2$、自由度从 $n-1$ 换成 **$n$**，区间更短更准；
2. 若题目求的是**标准差 $\sigma$** 的 $1-\alpha$ 置信区间，因为 $\sigma > 0$ 单调递增，$a \le \sigma^2 \le b \iff \sqrt{a} \le \sigma \le \sqrt{b}$，把算出来的 $\sigma^2$ 区间左右端点直接开算术平方根即可！

拿课件例 6.4.6 验算一遍防错：测得 $n = 9$ 个零件重量样本方差 $s^2 = 0.0325$，求标准差 $\sigma$ 的 $0.95$ 置信区间。先算分子 $(n-1)s^2 = 8 \times 0.0325 = 0.26$；查自由度 $8$ 的卡方表得左尾 $\chi^2_{0.025}(8) = 2.1797$，右尾 $\chi^2_{0.975}(8) = 17.5345$。**大的分位数放分母得左端点，小的分位数放分母得右端点**：$\sigma^2$ 区间为 $[0.26 / 17.5345,\; 0.26 / 2.1797] = [0.0148, 0.1193]$，两边开方得 $\sigma$ 的 $0.95$ 置信区间为 $[0.1218, 0.3454]$。

## 大样本近似区间与样本容量反算

如果总体不是正态分布（如二点分布 $B(1, p)$ 或泊松分布 $P(\lambda)$），样本容量 $n$ 充分大时，中心极限定理给出近似枢轴量：

$$
U = \frac{\bar{X} - p}{\sqrt{p(1 - p) / n}} \overset{\cdot}{\sim} N(0, 1)
$$

令 $\lvert U \rvert \le u_{1 - \alpha/2}$，两边平方得到关于未知参数 $p$ 的一元二次不等式 $(n + \lambda)p^2 - (2n\bar{X} + \lambda)p + n\bar{X}^2 \le 0$（其中记 $\lambda = u_{1-\alpha/2}^2$）。直接用求根公式解出两个根，得到精确解不等式的 **Wilson 置信区间**（课件 6.4.4 原式）：

$$
\frac{1}{1 + \dfrac{\lambda}{n}} \left[ \bar{X} + \frac{\lambda}{2n} \pm \sqrt{ \frac{\bar{X}(1 - \bar{X})\lambda}{n} + \frac{\lambda^2}{4n^2} } \right]
$$

当 $n$ 很大时，$\lambda / n$ 和 $\lambda^2 / (4n^2)$ 都是高阶小量，工程与考题中通常略去它们（等价于在枢轴量分母里直接用相合估计 $\bar{X}(1-\bar{X})$ 替换 $p(1-p)$，由 Slutsky 定理保证渐近正态），化简为最常用的 **Wald 大样本近似置信区间**：

$$
\left[ \bar{X} - u_{1 - \alpha/2}\sqrt{\frac{\bar{X}(1 - \bar{X})}{n}},\quad \bar{X} + u_{1 - \alpha/2}\sqrt{\frac{\bar{X}(1 - \bar{X})}{n}} \right]
$$

### 精度、置信度与样本容量的“三体权衡”

看均值区间半宽 $u_{1-\alpha/2}\frac{\sigma}{\sqrt{n}}$：样本量 $n$ 固定时，想要更高的置信水平 $1 - \alpha$（更保险），分位数 $u_{1-\alpha/2}$ 变大，区间必然变宽（更模糊）——“既要十拿九稳，又要精确到毫厘”，唯一的出路是**增大样本容量 $n$**，而且半宽按 **$1/\sqrt{n}$** 衰减（想把区间宽度砍半，样本量必须翻 **$4$ 倍**！）。

课件例 6.4.8 给出了考场常考的**调查比例最小样本量公式**：若要求收视率 $p$ 的 $1-\alpha$ 置信区间总长度 $L = 2 u_{1-\alpha/2}\sqrt{\frac{\bar{X}(1-\bar{X})}{n}} \le d_0$，由于抽样前还不知道 $\bar{X}$ 会是多少，我们利用均值不等式放缩最不利上界——对一切 $\bar{X} \in [0, 1]$ 恒有 **$\bar{X}(1 - \bar{X}) \le 0.5 \times 0.5 = \dfrac{1}{4}$**！于是总长度 $L \le 2 u_{1-\alpha/2} \cdot \dfrac{1}{2\sqrt{n}} = \dfrac{u_{1-\alpha/2}}{\sqrt{n}}$。令其不超过 $d_0$，解得保守稳妥的最小样本量：

$$
n \ge \left( \frac{u_{1 - \alpha/2}}{d_0} \right)^2
$$

注意上式中的 $d_0$ 是置信区间的**总长度**；若题目给出的是半宽误差上限 $e = d_0 / 2$，则对应公式为 $n \ge \dfrac{u_{1 - \alpha/2}^2}{4e^2}$。

例如要求 $95\%$ 置信区间全长不超过 $d_0 = 0.04$（即正负误差不超过 $2\%$），代入 $u_{0.975} = 1.96$ 得 $n \ge (1.96 / 0.04)^2 = 49^2 = 2401$ 户。

**思考与小练 1（指数分布参数的精确置信区间与单侧置信下限）**：设某型航天继电器寿命 $X_1, \dots, X_n$ 独立同分布于指数分布 $p(x; \theta) = \dfrac{1}{\theta}e^{-x/\theta} I(x > 0)$（平均寿命 $\theta > 0$ 未知）。试利用第 2 讲的伽马-卡方变换构造精确枢轴量，求出平均寿命 $\theta$ 的置信水平为 $1 - \alpha$ 的双侧等尾置信区间与单侧置信下限。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：回忆第 2 讲黄金变换——$X_i \sim \mathrm{Exp}(1/\theta) = \mathrm{Ga}(1, 1/\theta)$，求和 $\sum X_i \sim \mathrm{Ga}(n, 1/\theta)$，乘上 $\dfrac{2}{\theta}$ 变成 $\mathrm{Ga}(n, 1/2) = \chi^2(2n)$！把 $G = \dfrac{2n\bar{X}}{\theta}$ 当枢轴量反解 $\theta$ 即可。

**完整解答**：

第 1 步（构造枢轴量）：因为 $X_i \overset{\text{i.i.d.}}{\sim} \mathrm{Ga}(1, 1/\theta)$，由形状参数可加性与尺度伸缩性知

$$
G = \frac{2}{\theta}\sum_{i=1}^n X_i = \frac{2n\bar{X}}{\theta} \sim \chi^2(2n)
$$

其分布仅依赖已知自由度 $2n$，与未知参数 $\theta$ 无关，故 $G$ 为枢轴量。

第 2 步（求双侧等尾置信区间）：由 $P\left( \chi^2_{\alpha/2}(2n) \le \dfrac{2n\bar{X}}{\theta} \le \chi^2_{1 - \alpha/2}(2n) \right) = 1 - \alpha$，不等式各项均为正，取倒数并同乘 $2n\bar{X}$ 反解出 $\theta$：

$$
\left[ \frac{2n\bar{X}}{\chi^2_{1 - \alpha/2}(2n)},\quad \frac{2n\bar{X}}{\chi^2_{\alpha/2}(2n)} \right]
$$

第 3 步（求单侧置信下限）：要找 $\hat{\theta}_L$ 使得 $P(\theta \ge \hat{\theta}_L) = 1 - \alpha$。因为 $\theta$ 在 $G = 2n\bar{X}/\theta$ 的分母上，“$\theta$ 大于下限”对应“$G$ 小于右尾分位点”！即由

$$
P\left( \frac{2n\bar{X}}{\theta} \le \chi^2_{1 - \alpha}(2n) \right) = 1 - \alpha \iff P\left( \theta \ge \frac{2n\bar{X}}{\chi^2_{1 - \alpha}(2n)} \right) = 1 - \alpha
$$

得 $\theta$ 的 $1 - \alpha$ 同等单侧置信下限为 **$\hat{\theta}_L = \dfrac{2n\bar{X}}{\chi^2_{1 - \alpha}(2n)}$**。

**易错提醒**：求分母型参数的单侧下限时最容易把 $\chi^2_{1-\alpha}$ 错写成 $\chi^2_\alpha$！自检秘诀：当 $\alpha = 0.05$ 且 $2n = 10$ 时，$\chi^2_{0.95}(10) = 18.31 > 10$，除完后下限 $\frac{10\bar{X}}{18.31} \approx 0.55\bar{X} < \bar{X}$，保底下限当然应该比点估计 $\bar{X}$ 小！如果错除以 $\chi^2_{0.05}(10) = 3.94$，算出来的“保底下限”变成 $2.54\bar{X}$ 比平均值还高两倍半，一眼就能抓出写反了！

</details>

**思考与小练 2（双参数均匀分布区间长度与中点的置信区间，源自北航《收集问题解答》习题 6.6.17）**：设 $X_1, \dots, X_n$（$n \ge 2$）是来自双参数均匀总体 $U(\theta_1, \theta_2)$（$\theta_1 < \theta_2$ 均未知）的简单随机样本。试利用极差 $R_n = X_{(n)} - X_{(1)}$ 构造区间跨度 $\Delta = \theta_2 - \theta_1$ 的 $1 - \alpha$ 置信区间。（进阶思考：若要构造区间中点 $M = \frac{\theta_1 + \theta_2}{2}$ 的枢轴量，该怎么消去未知的 $\theta_1, \theta_2$？）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：作线性标准化 $U_i = \dfrac{X_i - \theta_1}{\theta_2 - \theta_1}$，则 $U_1, \dots, U_n \overset{\text{i.i.d.}}{\sim} U(0, 1)$！保持单调顺序不变，故 $U_{(n)} - U_{(1)} = \dfrac{X_{(n)} - X_{(1)}}{\theta_2 - \theta_1}$，直接调用第 1 讲证过的标准均匀极差服从 $\mathrm{Beta}(n-1, 2)$，连二重积分都省了！

**完整解答**：

令 $U_i = \dfrac{X_i - \theta_1}{\theta_2 - \theta_1}$（$i = 1, \dots, n$）。因 $\theta_2 - \theta_1 > 0$，严格递增线性变换保持大小次序不变，且 $U_1, \dots, U_n \overset{\text{i.i.d.}}{\sim} U(0, 1)$。于是：

$$
V = \frac{X_{(n)} - X_{(1)}}{\theta_2 - \theta_1} = U_{(n)} - U_{(1)}
$$

由第 1 讲标准均匀分布极差结论，知 $V \sim \mathrm{Beta}(n - 1, 2)$，其密度函数为 $p_V(v) = n(n - 1) v^{n-2}(1 - v)$（$0 < v < 1$），完全不含未知参数 $\theta_1, \theta_2$，故 $V$ 是 $\Delta = \theta_2 - \theta_1$ 的枢轴量！

取 $\mathrm{Beta}(n-1, 2)$ 的等尾分位数 $b_{\alpha/2}$ 与 $b_{1 - \alpha/2}$（或者像 $U(0,\theta)$ 那样因真实跨度必大于等于观测极差 $X_{(n)} - X_{(1)}$，亦可取右端 $d=1$ 构造 $[X_{(n)}-X_{(1)},\; (X_{(n)}-X_{(1)})/c]$，其中 $\int_0^c n(n-1)v^{n-2}(1-v)\,\mathrm{d}v = n c^{n-1} - (n-1)c^n = \alpha$）。按标准等尾分位数写法，由 $P\left(b_{\alpha/2} \le \dfrac{X_{(n)} - X_{(1)}}{\theta_2 - \theta_1} \le b_{1 - \alpha/2}\right) = 1 - \alpha$ 反解得 $\theta_2 - \theta_1$ 的 $1 - \alpha$ 置信区间为：

$$
\left[ \frac{X_{(n)} - X_{(1)}}{b_{1 - \alpha/2}},\quad \frac{X_{(n)} - X_{(1)}}{b_{\alpha/2}} \right]
$$

**进阶提示（中点 $M = \frac{\theta_1 + \theta_2}{2}$ 的枢轴量）**：仿照 $t$ 统计量“中心偏差除以随机尺度”的思想，分子用样本中程 $\frac{X_{(n)} + X_{(1)}}{2} - \frac{\theta_1 + \theta_2}{2}$，分母用样本极差 $X_{(n)} - X_{(1)}$ 约掉未知跨度 $\theta_2 - \theta_1$：

$$
Z = \frac{X_{(n)} + X_{(1)} - (\theta_1 + \theta_2)}{2(X_{(n)} - X_{(1)})} = \frac{U_{(n)} + U_{(1)} - 1}{2(U_{(n)} - U_{(1)})}
$$

它纯粹是 $U(0,1)$ 次序统计量的函数，对联合密度做一次雅可比变换积分即得对称密度 $p_Z(z) = \dfrac{n - 1}{(1 + 2\lvert z \rvert)^n}$（$z \in \mathbb{R}$），积分得 $P(\lvert Z \rvert > c) = (1 + 2c)^{-(n-1)} = \alpha \implies c = \dfrac{\alpha^{-1/(n-1)} - 1}{2}$，直接显式写出中点置信区间 $\dfrac{X_{(n)} + X_{(1)}}{2} \pm \dfrac{\alpha^{-1/(n-1)} - 1}{2}\big(X_{(n)} - X_{(1)}\big)$！

**易错提醒**：凡遇位置-尺度族 $p(x; \mu, \sigma) = \frac{1}{\sigma}p_0\left(\frac{x - \mu}{\sigma}\right)$，只要做一次标准化 $U_i = (X_i - \mu)/\sigma$ 把它还原成无参标准分布 $p_0$，枢轴量就能像搭积木一样一眼拼出来。

</details>

**思考与小练 3（正态均值样本容量设计与未知方差单双侧转换）**：
（1）设零件尺寸 $X \sim N(\mu, 16)$，问至少抽取多少件样品 $n$，才能以不低于 $95\%$ 的概率保证样本均值 $\bar{X}$ 与真实均值 $\mu$ 的绝对误差小于 $1$？（已知 $u_{0.975} = 1.96$）
（2）某批铝合金棒测得 $n = 16$ 根的抗拉强度样本均值 $\bar{x} = 320\text{ MPa}$，样本标准差 $s = 12\text{ MPa}$。设强度服从正态分布，分别求真实平均强度 $\mu$ 的 $0.95$ 双侧置信区间与 $0.95$ 单侧置信下限。（已知 $t_{0.975}(15) = 2.1315,\; t_{0.95}(15) = 1.7531$）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第（1）问注意 $N(\mu, 16)$ 给的是方差 $\sigma^2 = 16$，标准差是 $\sigma = 4$，解完不等式若有小数必须**向上取整**；第（2）问对比双侧与单侧分位数差异。

**完整解答**：

（1）已知 $\sigma = \sqrt{16} = 4$，$\dfrac{\bar{X} - \mu}{4 / \sqrt{n}} \sim N(0, 1)$。由题意：

$$
P(\lvert \bar{X} - \mu \rvert < 1) = P\left( \left\lvert \frac{\bar{X} - \mu}{4/\sqrt{n}} \right\rvert < \frac{\sqrt{n}}{4} \right) = 2\Phi\left(\frac{\sqrt{n}}{4}\right) - 1 \ge 0.95
$$

即 $\Phi(\sqrt{n}/4) \ge 0.975 = \Phi(1.96)$，故 $\dfrac{\sqrt{n}}{4} \ge 1.96 \implies \sqrt{n} \ge 7.84 \implies n \ge 61.4656$。因为样本容量必为正整数，**向上取整得 $n_{\min} = 62$**。

（2）总体方差 $\sigma^2$ 未知，采用自由度 $n - 1 = 15$ 的 $t$ 枢轴量，标准误为 $s / \sqrt{n} = 12 / \sqrt{16} = 3$：

- **$0.95$ 双侧置信区间**：$\bar{x} \pm t_{0.975}(15)\dfrac{s}{\sqrt{n}} = 320 \pm 2.1315 \times 3 = 320 \pm 6.3945 = [313.6055,\; 326.3945]$（MPa）；
- **$0.95$ 单侧置信下限**：$\bar{x} - t_{0.95}(15)\dfrac{s}{\sqrt{n}} = 320 - 1.7531 \times 3 = 320 - 5.2593 = 314.7407$（MPa）。

**易错提醒**：两处高频扣分点——第一，$N(\mu, 16)$ 括号里第二项是 $\sigma^2=16$，千万别把 $16$ 当成 $\sigma$ 代进公式；第二，算样本容量算到 $n \ge 61.47$ 时，哪怕小数部分是 $.01$（如 $10.01$），四舍五入成 $10$ 也会使覆盖概率跌破 $0.95$，样本量永远执行**天花板向上取整 $\lceil \cdot \rceil$**！

</details>
