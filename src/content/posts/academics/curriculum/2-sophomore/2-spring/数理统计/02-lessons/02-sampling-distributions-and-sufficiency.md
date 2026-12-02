---
title: "第 2 讲：抽样分布、三大分布与充分统计量"
description: "梳理伽马分布族与三大抽样分布构造，用正交变换几何直觉证明正态样本 Fisher 定理，掌握充分统计量的条件分布定义法与因子分解定理。"
date: 2026-08-27
updated: 2026-12-03
tags: ["数学"]
---

上一讲我们造出了样本均值 $\bar{X}$、样本方差 $S^2$ 和次序统计量，但光算出一个数还没法做区间估计或假设检验——要判断“算出来的样本均值偏离目标值算不算反常”，我们必须先摸清这些统计量自身的概率分布（即**抽样分布**）。与此同时，把 $n$ 个原始数据压缩成一两个统计量时，我们会不会不小心把关于未知参数 $\theta$ 的关键信息弄丢了？这两个核心追问，分别引出了**三大抽样分布**与**充分统计量**。

## 预备积木：伽马分布族与常见分布速查

在推导卡方分布、指数分布检验和贝叶斯共轭后验之前，必须先把**伽马（Gamma）分布**的两个参数脾气摸透。北航教材与课件采用的是**形状-速率参数化** $\mathrm{Ga}(\alpha, \lambda)$（$\alpha > 0$ 为形状参数，$\lambda > 0$ 为速率参数）：

$$
p(x; \alpha, \lambda) = \frac{\lambda^\alpha}{\Gamma(\alpha)} x^{\alpha - 1} e^{-\lambda x}, \quad x > 0
$$

其中伽马函数 $\Gamma(\alpha) = \int_0^{+\infty} t^{\alpha-1} e^{-t}\,\mathrm{d}t$ 满足递推式 **$\Gamma(\alpha + 1) = \alpha\Gamma(\alpha)$**，对正整数 $n$ 有 $\Gamma(n) = (n-1)!$，且特殊值 $\Gamma(1/2) = \sqrt{\pi}$。利用正规性积分 $\int_0^{+\infty} x^{\alpha-1}e^{-\lambda x}\,\mathrm{d}x = \dfrac{\Gamma(\alpha)}{\lambda^\alpha}$，很容易算出它的期望与方差，并串起三大特例与两条运算律：

- **数字特征**：$E(X) = \dfrac{\alpha}{\lambda}$，$\mathrm{Var}(X) = \dfrac{\alpha}{\lambda^2}$。
- **两个核心特例**：当 $\alpha = 1$ 时，$\mathrm{Ga}(1, \lambda) = \mathrm{Exp}(\lambda)$（指数分布，注意部分题目记密度为 $\frac{1}{\theta}e^{-x/\theta}$，此时均值是 $\theta = 1/\lambda$，审题务必先看指数上是 $-\lambda x$ 还是 $-x/\theta$！）；当 $\alpha = \dfrac{n}{2}, \lambda = \dfrac{1}{2}$ 时，$\mathrm{Ga}\left(\dfrac{n}{2}, \dfrac{1}{2}\right) = \chi^2(n)$（自由度为 $n$ 的卡方分布）。
- **形状参数可加性（同速率才可加）**：若 $X \sim \mathrm{Ga}(\alpha_1, \lambda)$，$Y \sim \mathrm{Ga}(\alpha_2, \lambda)$ 且相互独立，则 $X + Y \sim \mathrm{Ga}(\alpha_1 + \alpha_2, \lambda)$。特别地，$n$ 个独立同分布的 $\mathrm{Exp}(\lambda)$ 之和 $T = \sum_{i=1}^n X_i \sim \mathrm{Ga}(n, \lambda)$。注意：若两个伽马变量速率参数 $\lambda_1 \ne \lambda_2$，指数项 $e^{-\lambda_1 x}$ 与 $e^{-\lambda_2 y}$ 在卷积积分中无法合并提公因式，**对不同速率（尺度）参数绝不具有可加性**！
- **数乘伸缩性**：若 $X \sim \mathrm{Ga}(\alpha, \lambda)$，对常数 $c > 0$ 有 $cX \sim \mathrm{Ga}\left(\alpha, \dfrac{\lambda}{c}\right)$。由此立得一个后文反复使用的黄金变换：若 $X_1, \dots, X_n \overset{\text{i.i.d.}}{\sim} \mathrm{Exp}(1/\theta)$，则 $\sum_{i=1}^n X_i \sim \mathrm{Ga}(n, 1/\theta)$，乘以 $\dfrac{2}{\theta}$ 后变成 $\mathrm{Ga}(n, 1/2)$，即 **$\dfrac{2}{\theta}\sum_{i=1}^n X_i \sim \chi^2(2n)$**！

## 三大抽样分布：怎么拼出来的、分位数怎么查

数理统计的精确小样本推断几乎全建在正态分布地基上。把标准正态随机变量 $Z \sim N(0, 1)$ 当作基本原子，按三种运算组装，就得到**三大抽样分布**（期末复习不需要死背 $t$ 和 $F$ 的复杂密度系数，但必须烂熟它们的**构造式、独立性前提与分位数性质**）。

### 1. 卡方分布（平方和积木）

设 $Z_1, Z_2, \dots, Z_n \overset{\text{i.i.d.}}{\sim} N(0, 1)$，定义

$$
\chi^2 = Z_1^2 + Z_2^2 + \dots + Z_n^2 \sim \chi^2(n)
$$

为什么要造它？因为方差和误差平方和里全是平方项！单个 $Z_1^2$ 通过变量变换可证服从 $\mathrm{Ga}(1/2, 1/2)$，由伽马分布的形状可加性，$n$ 个独立平方和就服从 $\mathrm{Ga}(n/2, 1/2)$，密度函数为 $p(y) = \dfrac{(1/2)^{n/2}}{\Gamma(n/2)} y^{n/2-1} e^{-y/2}$（$y > 0$）。由此直接读出：

- **期望与方差**：$E(\chi^2) = n$，$\mathrm{Var}(\chi^2) = 2n$；
- **独立可加性**：若 $U \sim \chi^2(m), V \sim \chi^2(n)$ 且**相互独立**，则 $U + V \sim \chi^2(m + n)$；
- **分位数记号（北航教材约定左尾概率）**：满足 $P(\chi^2 \le \chi^2_p(n)) = p$ 的点记作 $\chi^2_p(n)$（即下侧 $p$ 分位数）。因为卡方分布只取正值且右偏不对称，双侧区间必须分别查左尾 $\chi^2_{\alpha/2}(n)$ 和右尾 $\chi^2_{1-\alpha/2}(n)$ 两个数，它们之间没有相反数或倒数关系。

### 2. t 分布（消掉未知标准差的商）

当我们想推断正态均值 $\mu$ 时，$Z = \dfrac{\bar{X} - \mu}{\sigma/\sqrt{n}} \sim N(0, 1)$ 里卡着一个未知的总体标准差 $\sigma$。如果拿样本标准差 $S$ 替换 $\sigma$，分母也变成了随机抖动的量，商还会服从正态分布吗？

定义：设 $Z \sim N(0, 1)$，$U \sim \chi^2(n)$，且 **$Z$ 与 $U$ 相互独立**，则称

$$
T = \frac{Z}{\sqrt{U / n}} \sim t(n)
$$

为自由度为 $n$ 的 $t$ 分布。看清它的构造要求：分子必须是**均值为 $0$、方差为 $1$ 的标准正态**，分母根号下必须是**卡方变量除以它自己的自由度**，而且**分子与分母必须相互独立**（哪怕相关系数为 $0$ 但不独立，或者分母卡方里混进了分子的平方，都不服从 $t$ 分布！）。

![自由度为 4 的 t 分布与标准正态分布的形状对比](/images/academics/mathematical-statistics/lessons/t-versus-normal.png)

观察图像，$t(n)$ 密度与 $N(0,1)$ 一样关于 $0$ 对称（故分位数满足 **$t_\alpha(n) = -t_{1-\alpha}(n)$**；当 $n=1$ 时 $t(1)$ 就是柯西分布），但峰更低、两侧尾巴更厚——分母 $U/n$ 的随机波动放大了出现极端比值的概率。当自由度 $n \to \infty$ 时，由大数定律 $U/n \xrightarrow{P} 1$，$t(n)$ 逼近标准正态 $N(0,1)$。

### 3. F 分布（比较两份随机方差的比）

如果要比较两台机床的加工波动 $\sigma_1^2$ 与 $\sigma_2^2$ 谁大，或者在方差分析中比较组间波动与组内波动，作差消不掉未知尺度，**作比**才能把公共方差 $\sigma^2$ 约掉！

定义：设 $U \sim \chi^2(m)$，$V \sim \chi^2(n)$，且 **$U$ 与 $V$ 相互独立**，则称

$$
F = \frac{U / m}{V / n} \sim F(m, n)
$$

为第一（分子）自由度为 $m$、第二（分母）自由度为 $n$ 的 $F$ 分布。从构造式直接推出三条考场高频变换：

1. **倒数对称律**：若 $F \sim F(m, n)$，把分子分母颠倒立得 $\dfrac{1}{F} \sim F(n, m)$。由此导出查表救命公式（附表通常只给右尾 $1-\alpha$ 分位数，不给左尾 $\alpha$ 分位数）：

   $$
   F_\alpha(m, n) = \frac{1}{F_{1-\alpha}(n, m)}
   $$

   千万看准：取倒数的同时，**分子自由度 $m$ 和分母自由度 $n$ 必须互换位置**！特别地，若 $X \sim F(n, n)$，则 $1/X \sim F(n, n)$ 同分布，故 $P(X < 1) = P(1/X < 1) = P(X > 1)$，由于连续分布单点概率为 $0$，立得 **$P(X < 1) = 0.5$**（即 $F_{0.5}(n, n) = 1$）。
2. **$t$ 与 $F$ 的平方桥**：若 $T \sim t(n)$，两边平方得 $T^2 = \dfrac{Z^2 / 1}{U / n} \sim F(1, n)$。
3. **Beta 与 $F$ 的分式桥**：若 $Y \sim F(m, n)$，统计量 $\dfrac{mY}{n + mY}$（例如第 3 周作业第 10 题中 $m=n=1$ 时的 $\dfrac{Y}{1+Y} = \dfrac{(X_1+X_2)^2}{(X_1+X_2)^2 + (X_1-X_2)^2}$）是 $Y$ 的严格单调递增函数，求分位数直接解不等式 $\dfrac{Y}{1+Y} > k \iff Y > \dfrac{k}{1-k}$ 查 $F$ 表即可。

## 正态样本 Fisher 定理：为什么均值与方差独立

设 $X_1, X_2, \dots, X_n \overset{\text{i.i.d.}}{\sim} N(\mu, \sigma^2)$，课本定理 5.4.1（常称 Fisher 引理）给出了支撑起半部《数理统计》的三条核心结论：

1. $\bar{X} \sim N\left(\mu, \dfrac{\sigma^2}{n}\right)$；
2. $\dfrac{(n-1)S^2}{\sigma^2} = \dfrac{1}{\sigma^2}\sum_{i=1}^n (X_i - \bar{X})^2 \sim \chi^2(n-1)$；
3. **$\bar{X}$ 与 $S^2$ 相互独立**。

很多同学背下了结论，却一直纳闷：$S^2 = \frac{1}{n-1}\sum (X_i - \bar{X})^2$ 表达式里明明写着 $\bar{X}$，它俩怎么可能相互独立？卡方自由度又为什么从 $n$ 掉到了 $n-1$？

我们用课件作业与 2022 秋附加题都在考的**正交变换几何法**一次性把底牌掀开。把样本写成列向量 $X = (X_1, \dots, X_n)^\top$。在 $\mathbb{R}^n$ 空间里取第一根单位向量指向“全 $1$ 对角线方向”：

$$
a_1^\top = \left(\frac{1}{\sqrt{n}}, \frac{1}{\sqrt{n}}, \dots, \frac{1}{\sqrt{n}}\right)
$$

再用施密特正交化在它的 $(n-1)$ 维正交补空间（满足坐标和为 $0$ 的超平面）里任取 $n-1$ 根两两正交的单位向量 $a_2^\top, \dots, a_n^\top$（例如第 2 行可取 $\left(\sqrt{\frac{n-1}{n}}, -\frac{1}{\sqrt{n(n-1)}}, \dots, -\frac{1}{\sqrt{n(n-1)}}\right)$），拼成一个 $n \times n$ **正交矩阵 $A$**（满足 $A^\top A = I_n$，行列式绝对值 $\lvert\det A\rvert = 1$）。作线性变换 $Y = AX$：

- **看第 1 个新坐标**：$Y_1 = a_1^\top X = \sqrt{n}\,\bar{X}$，期望 $E(Y_1) = \sqrt{n}\mu$。
- **看后 $n-1$ 个新坐标**：因为 $a_i$（$i \ge 2$）与全 $1$ 向量 $a_1$ 正交，元素和为 $0$，故 $E(Y_i) = \mu \sum_{j=1}^n a_{ij} = 0$！
- **看独立性与方差**：正交变换保持欧氏长度不变，即 $\sum_{i=1}^n Y_i^2 = Y^\top Y = X^\top A^\top A X = X^\top X = \sum_{i=1}^n X_i^2$，雅可比行列式为 $1$。把联合密度配平方：

  $$
  \sum_{i=1}^n (x_i - \mu)^2 = \sum_{i=1}^n x_i^2 - 2n\mu\bar{x} + n\mu^2 = \sum_{i=1}^n y_i^2 - 2\sqrt{n}\mu y_1 + n\mu^2 = (y_1 - \sqrt{n}\mu)^2 + \sum_{i=2}^n y_i^2
  $$

  于是 $Y$ 的联合密度完美拆成 $n$ 个单变量正态密度的乘积：

  $$
  p(y_1, \dots, y_n) = \frac{1}{\sqrt{2\pi}\sigma}e^{-\frac{(y_1 - \sqrt{n}\mu)^2}{2\sigma^2}} \cdot \prod_{i=2}^n \frac{1}{\sqrt{2\pi}\sigma}e^{-\frac{y_i^2}{2\sigma^2}}
  $$

这幅几何图景再清晰不过了：**$Y_1, Y_2, \dots, Y_n$ 相互独立**，其中 $Y_1 \sim N(\sqrt{n}\mu, \sigma^2)$，而 $Y_2, \dots, Y_n \overset{\text{i.i.d.}}{\sim} N(0, \sigma^2)$！再看离差平方和：

$$
(n-1)S^2 = \sum_{i=1}^n X_i^2 - n\bar{X}^2 = \sum_{i=1}^n Y_i^2 - Y_1^2 = Y_2^2 + Y_3^2 + \dots + Y_n^2
$$

看懂了吗？原始 $n$ 维空间被正交拆成了互相垂直的两块：均值 $\bar{X} = Y_1 / \sqrt{n}$ 独占了第 $1$ 维（吸收掉了未知均值 $\mu$，消耗掉 $1$ 个自由度），而样本方差 $S^2$ 完全由垂直超平面上的后 $n-1$ 个独立零均值正态坐标 $Y_2, \dots, Y_n$ 平方相加而成！因为 $Y_1$ 与 $(Y_2, \dots, Y_n)$ 相互独立，它们的函数 **$\bar{X}$ 与 $S^2$ 必然相互独立**，同时 $\dfrac{(n-1)S^2}{\sigma^2} = \sum_{i=2}^n \left(\dfrac{Y_i}{\sigma}\right)^2 \sim \chi^2(n-1)$！

有了这三条核心结论，立刻顺推出单正态总体和两独立正态总体的三大抽样分布推论：

- **单样本 $t$ 统计量**：$\dfrac{\bar{X} - \mu}{S / \sqrt{n}} = \dfrac{(\bar{X}-\mu)/(\sigma/\sqrt{n})}{\sqrt{[(n-1)S^2/\sigma^2]/(n-1)}} \sim t(n-1)$；
- **两独立正态样本方差比 $F$ 统计量**：设 $X_1,\dots,X_m \sim N(\mu_1, \sigma_1^2)$ 与 $Y_1,\dots,Y_n \sim N(\mu_2, \sigma_2^2)$ 独立，则 $\dfrac{S_X^2 / \sigma_1^2}{S_Y^2 / \sigma_2^2} \sim F(m-1, n-1)$；
- **两独立等方差正态样本合并 $t$ 统计量**：若 $\sigma_1^2 = \sigma_2^2 = \sigma^2$，定义合并样本方差 $S_w^2 = \dfrac{(m-1)S_X^2 + (n-1)S_Y^2}{m+n-2}$，由卡方独立可加性知 $\dfrac{(m+n-2)S_w^2}{\sigma^2} \sim \chi^2(m+n-2)$ 且与 $\bar{X}, \bar{Y}$ 独立，从而

  $$
  \frac{(\bar{X} - \bar{Y}) - (\mu_1 - \mu_2)}{S_w \sqrt{\dfrac{1}{m} + \dfrac{1}{n}}} \sim t(m + n - 2)
  $$

**思考与小练 1（2022 秋北航期末试卷附加题 10 分原题——独立性头号陷阱！）**：
设 $X_1, X_2, \dots, X_n$（$n \ge 3$）独立同分布服从 $N(\mu, \sigma^2)$，$\bar{X} = \frac{1}{n}\sum_{i=1}^n X_i$，$S^2 = \frac{1}{n-1}\sum_{i=1}^n (X_i - \bar{X})^2$。记标准化残差 $\xi = \dfrac{X_1 - \bar{X}}{S}$，试找出 $\xi$ 与 $t$ 分布的精确函数联系。（提示：千万警惕！$X_1 - \bar{X}$ 虽然与 $\bar{X}$ 独立，但它与 $S^2$ **不独立**，绝对不能直接套 $t(n-1)$！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：为什么某份流传手写答案写出 $\sqrt{\frac{n}{n-1}}\xi \sim t(n-1)$ 是错的？代 $n=2$ 一验便知：$X_1 - \bar{X} = \frac{1}{2}(X_1 - X_2)$，而 $S = \sqrt{\frac{1}{1}[(\frac{X_1-X_2}{2})^2 + (\frac{X_2-X_1}{2})^2]} = \frac{\lvert X_1 - X_2\rvert}{\sqrt{2}}$，此时 $\lvert\xi\rvert \equiv \frac{1}{\sqrt{2}}$ 是有界常数，绝不可能是无界的 $t(1)$ 分布！原因就在于正交变换后 $X_1 - \bar{X}$ 对应 $Y_2$，而 $(n-1)S^2 = Y_2^2 + Y_3^2 + \dots + Y_n^2$ 里**包含了 $Y_2^2$**，分子分母不独立！必须把 $Y_2^2$ 从分母里剥离出去，用剩下的 $Y_3^2 + \dots + Y_n^2$ 构造自由度为 **$n-2$** 的 $t$ 分布。

**完整解答**：

按上文构造正交矩阵 $A$，其中前两行显式取单位正交向量：

- 第 1 行：$a_1^\top = \left(\dfrac{1}{\sqrt{n}}, \dfrac{1}{\sqrt{n}}, \dots, \dfrac{1}{\sqrt{n}}\right)$，故 $Y_1 = \sqrt{n}\,\bar{X}$；
- 第 2 行：$a_2^\top = \left(\sqrt{\dfrac{n-1}{n}}, -\dfrac{1}{\sqrt{n(n-1)}}, \dots, -\dfrac{1}{\sqrt{n(n-1)}}\right)$，验证内积 $a_1^\top a_2 = 0$，模长平方 $\dfrac{n-1}{n} + (n-1)\cdot\dfrac{1}{n(n-1)} = 1$，且

  $$
  Y_2 = a_2^\top X = \sqrt{\frac{n-1}{n}} X_1 - \frac{1}{\sqrt{n(n-1)}}(n\bar{X} - X_1) = \sqrt{\frac{n}{n-1}}(X_1 - \bar{X})
  $$

后 $n-2$ 行补齐为正交矩阵 $A$。由正交变换性质，$Y_2, Y_3, \dots, Y_n \overset{\text{i.i.d.}}{\sim} N(0, \sigma^2)$，且总残差平方和满足：

$$
(n-1)S^2 = Y_2^2 + Y_3^2 + \dots + Y_n^2
$$

此时 $Z = Y_2 / \sigma \sim N(0, 1)$ 与 $U = \dfrac{Y_3^2 + \dots + Y_n^2}{\sigma^2} = \dfrac{(n-1)S^2 - Y_2^2}{\sigma^2} \sim \chi^2(n-2)$ **真正相互独立**！构造合法的 $t$ 统计量：

$$
T = \frac{Y_2 / \sigma}{\sqrt{U / (n-2)}} = \frac{Y_2}{\sqrt{\dfrac{Y_3^2 + \dots + Y_n^2}{n-2}}} \sim t(n - 2)
$$

现在把 $\xi = \dfrac{X_1 - \bar{X}}{S}$ 用 $Y_2$ 和 $T$ 表出。由 $X_1 - \bar{X} = \sqrt{\dfrac{n-1}{n}} Y_2$，代入得：

$$
\xi = \frac{\sqrt{\dfrac{n-1}{n}} Y_2}{\sqrt{\dfrac{Y_2^2 + (Y_3^2 + \dots + Y_n^2)}{n-1}}} = \frac{n-1}{\sqrt{n}} \cdot \frac{Y_2}{\sqrt{Y_2^2 + \dfrac{n-2}{T^2} Y_2^2}} = \frac{(n-1)T}{\sqrt{n(n - 2 + T^2)}}
$$

（两边注意 $Y_2$ 与 $T$ 同号，消去 $\lvert Y_2\rvert$ 时保留 $T$ 的正负号。）反解等价关系式即为：

$$
T = \frac{\sqrt{n(n-2)}\,\xi}{\sqrt{(n-1)^2 - n\xi^2}} \sim t(n-2), \qquad \text{或写成 } \frac{(n-1)^2}{n\xi^2} - 1 = \frac{n-2}{T^2}
$$

**易错提醒**：看清上式根号下 $(n-1)^2 - n\xi^2 > 0$，它自然揭示了单样本最大标准化残差绝对值永远不超过 $\dfrac{n-1}{\sqrt{n}}$（在统计学上称为汤姆森异常值检验分布）！每次拼 $t$ 或 $F$ 时，务必多问一句：**分子里的随机成分有没有偷偷混在分母平方和里？**

</details>

## 充分统计量：无损压缩样本信息

回到本讲开头的第二个核心问题。运动员打靶 $10$ 次，观测记录为 $(1, 1, 0, 1, 1, 0, 1, 1, 1, 1)$。这份记录包含两层信息：（1）总共命中 $T = \sum_{i=1}^{10} X_i = 8$ 次；（2）脱靶的 $2$ 次恰好发生在第 $3$ 枪和第 $6$ 枪。如果我们只想推断运动员的真实命中率 $\theta$，第（2）层关于出场顺序的信息有用吗？

直观上一点用也没有！数学上怎么严格刻画“保留 $T$ 就保留了样本中关于 $\theta$ 的全部信息”？看条件概率：一旦给定总命中次数 $T = t$，在 $x_i \in \{0, 1\}$ 且 $\sum_{i=1}^n x_i = t$ 的任意一条具体序列上，

$$
P_\theta(X_1 = x_1, \dots, X_n = x_n \mid T = t) = \frac{\theta^{\sum x_i}(1-\theta)^{n - \sum x_i}}{\binom{n}{t} \theta^t (1-\theta)^{n-t}} = \frac{\theta^t (1-\theta)^{n-t}}{\binom{n}{t} \theta^t (1-\theta)^{n-t}} = \frac{1}{\binom{n}{t}}
$$

发现了吗？$\theta$ 被干脆利落地上下约光了！已知 $T=t$ 后，所有含 $t$ 个 $1$ 的样本序列呈等可能的古典均匀分布，再看具体是哪几枪脱靶，对了解 $\theta$ 提供不了半点增量信息。

**充分统计量的定义**：设总体分布族含未知参数 $\theta$（可为向量），若在给定统计量 $T = T(X_1, \dots, X_n) = t$ 的条件下，样本 $(X_1, \dots, X_n)$ 的条件分布**与参数 $\theta$ 无关**，则称 $T$ 为 $\theta$ 的**充分统计量**。

统计学中的**充分性原则**指出：只要存在充分统计量，一切关于 $\theta$ 的点估计、区间估计和假设检验都只需基于 $T$ 进行，无需再回头翻阅原始 $n$ 维样本。

### Neyman-Fisher 因子分解定理（考场主力判据）

每次都去算 $n$ 维条件分布太繁琐了。**因子分解定理**给出了充要的代数判据：统计量 $T(X_1, \dots, X_n)$ 对 $\theta$ 充分，当且仅当样本的联合密度（或联合分布列）对一切 $\theta$ 和一切样本点 $(x_1, \dots, x_n)$ 可分解为两项乘积：

$$
p(x_1, x_2, \dots, x_n; \theta) = g\big(T(x_1, \dots, x_n); \theta\big) \cdot h(x_1, x_2, \dots, x_n)
$$

其中函数 $g(t; \theta)$ **只通过统计量 $T$ 的取值来依赖样本**，而函数 $h(x_1, \dots, x_n)$ **绝对不含未知参数 $\theta$**（哪怕 $h \equiv 1$ 也完全合法）。此外，若 $T$ 是充分统计量，且统计量 $S$ 与 $T$ **一一对应**（双射可逆），则 $S$ 也是充分统计量。

做题时只要严格遵守一套**三步标准动作**，绝不会丢分：

1. **写出完整联合密度，必须把定义域（支撑集）写成示性函数 $I(\{\cdot\})$ 乘在后面**！千万不能写成“$,\; 0 < x_i < \theta$”扔在式子外头不管——一旦支撑集含参数，参数就藏在示性函数里；
2. **合并同类项**：把所有同时牵扯到 $x_i$ 和 $\theta$ 的部分（指数项、幂次项、含参示性函数）捏合在一起，识别出最少需要哪几个关于 $x$ 的汇总函数 $T(x)$；
3. **显式指明 $g(t; \theta)$ 和 $h(x_1, \dots, x_n)$ 的表达式**，声明“由因子分解定理知 $T$ 为充分统计量”。

我们对比三个最典型的模型，一眼看穿各类机关：

- **双参数正态总体 $N(\mu, \sigma^2)$（参数 $\theta = (\mu, \sigma^2)$ 均未知）**：

  $$
  p(x_1, \dots, x_n; \mu, \sigma^2) = (2\pi\sigma^2)^{-n/2} \exp\left(-\frac{n\mu^2}{2\sigma^2}\right) \exp\left( -\frac{1}{2\sigma^2}\sum_{i=1}^n x_i^2 + \frac{\mu}{\sigma^2}\sum_{i=1}^n x_i \right)
  $$

  这里需要两个汇总量 $T = \left(\sum_{i=1}^n X_i,\; \sum_{i=1}^n X_i^2\right)$（取 $h(x) \equiv 1$），故二维统计量 $T$ 充分。又因 $\bar{X} = \frac{1}{n}\sum X_i$ 且 $S^2 = \frac{1}{n-1}\big(\sum X_i^2 - n\bar{X}^2\big)$ 与 $T$ 一一对应，故常用的 **$( \bar{X}, S^2 )$ 也是 $(\mu, \sigma^2)$ 的充分统计量**。（但注意：单独一个 $\bar{X}$ 不是双参数 $(\mu, \sigma^2)$ 的充分统计量；仅当 $\sigma^2$ 已知时，$\bar{X}$ 才是 $\mu$ 的充分统计量！）
- **边界含参型 $U(0, \theta)$ 与 $U(\theta_1, \theta_2)$**：
  对 $U(0, \theta)$，单点密度是 $\frac{1}{\theta} I(0 < x_i < \theta)$。“每个 $x_i$ 都处在 $(0, \theta)$ 内”等价于“最小值大于 $0$ 且最大值小于 $\theta$”，即 $\prod_{i=1}^n I(0 < x_i < \theta) = I(x_{(1)} > 0) \cdot I(x_{(n)} < \theta)$！于是联合密度化为：

  $$
  p(x_1, \dots, x_n; \theta) = \underbrace{\theta^{-n} I(x_{(n)} < \theta)}_{g(x_{(n)};\, \theta)} \cdot \underbrace{I(x_{(1)} > 0)}_{h(x_1, \dots, x_n)}
  $$

  因此最大次序统计量 **$T = X_{(n)}$** 是 $\theta$ 的充分统计量！同理，对双参数均匀分布 $U(\theta_1, \theta_2)$，$\prod_{i=1}^n I(\theta_1 < x_i < \theta_2) = I(\theta_1 < x_{(1)}) I(x_{(n)} < \theta_2) I(x_{(1)} \le x_{(n)})$，二维极值对 **$T = (X_{(1)}, X_{(n)})$** 是 $(\theta_1, \theta_2)$ 的充分统计量。

### 顺带预告：充分不等于完备

后文第 5 讲寻找一致最小方差无偏估计（UMVUE）时，光有“充分性（不丢信息）”还不够，还需要统计量没有多余的内部冗余自由度，这叫做**完备性（Completeness）**：若对函数 $u(T)$，只要 $E_\theta[u(T)] = 0$ 对一切 $\theta \in \Theta$ 恒成立，就能推出 $P_\theta(u(T) = 0) = 1$，则称统计量 $T$ 是完备的。例如 $X_1, \dots, X_n \sim N(0, \sigma^2)$ 时，原始样本本身当然充分，但 $E[X_1] = 0$ 而 $X_1 \not\equiv 0$，它不完备；压缩到 $T = \sum_{i=1}^n X_i^2$ 后，作为自然参数跑遍开区间的单参数指数族统计量，它就既是充分统计量又是完备统计量。

**思考与小练 2（2022 秋北航期末真题第 3 题原题）**：设 $x_1, x_2, \dots, x_n$ 是来自拉普拉斯（Laplace）分布 $p(x; \theta) = \dfrac{1}{2\theta}e^{-\frac{\lvert x \rvert}{\theta}}$（$x \in \mathbb{R}, \theta > 0$）的简单随机样本，试给出参数 $\theta$ 的一个充分统计量，并严格证明。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先检查支撑集 $x \in (-\infty, +\infty)$ 与 $\theta$ 无关，写出联合密度把指数上的绝对值求和合并，对照因子分解定理显式写出 $T$、$g(t; \theta)$ 和 $h(x)$ 即可拿满分。

**完整解答**：

由样本独立同分布，样本 $(x_1, \dots, x_n) \in \mathbb{R}^n$ 的联合概率密度函数为：

$$
p(x_1, x_2, \dots, x_n; \theta) = \prod_{i=1}^n \left( \frac{1}{2\theta} \exp\left\{-\frac{\lvert x_i \rvert}{\theta}\right\} \right) = (2\theta)^{-n} \exp\left\{ -\frac{1}{\theta}\sum_{i=1}^n \lvert x_i \rvert \right\}
$$

令统计量 $T(x_1, \dots, x_n) = \sum_{i=1}^n \lvert x_i \rvert$（不含未知参数，是合法统计量），并取函数：

$$
g(t; \theta) = (2\theta)^{-n} e^{-t / \theta}, \qquad h(x_1, \dots, x_n) \equiv 1
$$

则对任意 $\theta > 0$ 及任意 $(x_1, \dots, x_n) \in \mathbb{R}^n$，均有 $p(x_1, \dots, x_n; \theta) = g\big(T(x_1, \dots, x_n); \theta\big) \cdot h(x_1, \dots, x_n)$，其中 $h$ 与 $\theta$ 无关。由因子分解定理知，$T = \sum_{i=1}^n \lvert X_i \rvert$（或与之双射对应的 $\frac{1}{n}\sum_{i=1}^n \lvert X_i \rvert$）是 $\theta$ 的充分统计量。

**易错提醒**：千万别惯性手滑写成 $\sum_{i=1}^n X_i$ 或 $\bar{X}$！拉普拉斯分布关于 $0$ 对称，正负号直接相加会把尺度信息抵消掉，指数上出现的是绝对值之和 $\sum \lvert X_i \rvert$。

</details>

**思考与小练 3（用条件分布定义法直接验证充分性，源自北航复习补充题）**：设 $X_1, \dots, X_n \overset{\text{i.i.d.}}{\sim} \mathrm{Exp}(\lambda)$（密度 $p(x;\lambda)=\lambda e^{-\lambda x} I(x>0)$）。不借助因子分解定理，试直接按充分统计量的**定义**求给定 $T = \sum_{i=1}^n X_i = t$（$t > 0$）时，$(X_1, \dots, X_{n-1})$ 的条件概率密度，从而说明样本均值 $\bar{X}$ 是 $\lambda$ 的充分统计量。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：连续型随机向量已知和 $T = X_1 + \dots + X_n = t$，第 $n$ 个分量被约束为 $X_n = t - \sum_{i=1}^{n-1} X_i$。作可逆变量变换 $(X_1, \dots, X_{n-1}, X_n) \mapsto (X_1, \dots, X_{n-1}, T)$，求出联合密度再除以边缘密度 $p_T(t)$（已知 $T \sim \mathrm{Ga}(n, \lambda)$）。

**完整解答**：

第一步，求 $T = \sum_{i=1}^n X_i$ 的边缘密度。因为 $X_i \overset{\text{i.i.d.}}{\sim} \mathrm{Ga}(1, \lambda)$，由伽马分布可加性知 $T \sim \mathrm{Ga}(n, \lambda)$，当 $t > 0$ 时其密度为：

$$
p_T(t; \lambda) = \frac{\lambda^n}{\Gamma(n)} t^{n-1} e^{-\lambda t} = \frac{\lambda^n}{(n-1)!} t^{n-1} e^{-\lambda t}
$$

第二步，作一对一线性变换 $Y_1 = X_1, \dots, Y_{n-1} = X_{n-1}, T = X_1 + \dots + X_n$。逆变换为 $x_1 = y_1, \dots, x_{n-1} = y_{n-1}, x_n = t - \sum_{i=1}^{n-1} y_i$，其雅可比行列式为上三角阵行列式 $\lvert J \rvert = 1$。要使所有原始分量 $x_i > 0$，当且仅当 $(y_1, \dots, y_{n-1})$ 落在单纯形区域

$$
A_t = \left\{ (y_1, \dots, y_{n-1}) : y_1 > 0, \dots, y_{n-1} > 0,\; \sum_{i=1}^{n-1} y_i < t \right\}
$$

内。在区域 $A_t$ 上，$(Y_1, \dots, Y_{n-1}, T)$ 的联合密度为：

$$
p_{Y_1, \dots, Y_{n-1}, T}(y_1, \dots, y_{n-1}, t; \lambda) = \lambda^n e^{-\lambda \left(y_1 + \dots + y_{n-1} + t - \sum_{i=1}^{n-1} y_i\right)} \cdot 1 = \lambda^n e^{-\lambda t}
$$

第三步，求条件密度：当 $(x_1, \dots, x_{n-1}) \in A_t$ 时，

$$
p(x_1, \dots, x_{n-1} \mid T = t) = \frac{\lambda^n e^{-\lambda t}}{\dfrac{\lambda^n}{(n-1)!} t^{n-1} e^{-\lambda t}} = \frac{(n-1)!}{t^{n-1}}, \qquad (x_1, \dots, x_{n-1}) \in A_t
$$

（在 $A_t$ 外条件密度为 $0$，且 $X_n = t - \sum_{i=1}^{n-1} X_i$ 由前 $n-1$ 个变量确定性给出）。可以看到，条件密度是单纯形 $A_t$ 上的**均匀分布**常数，完全不含未知参数 $\lambda$！因此按定义 $T = \sum_{i=1}^n X_i$ 是充分统计量；又 $\bar{X} = T/n$ 与 $T$ 一一对应，故 $\bar{X}$ 也是 $\lambda$ 的充分统计量。

**易错提醒**：单纯形 $A_t$ 的边界约束 $\sum_{i=1}^{n-1} x_i < t$ 是从 $x_n = t - \sum_{i=1}^{n-1} x_i > 0$ 变出来的，写条件密度时切勿漏写这个定义域（它的 $(n-1)$ 维体积恰好是 $\dfrac{t^{n-1}}{(n-1)!}$，与条件密度相乘积分为 $1$）。

</details>

**思考与小练 4（综合抽样分布计算，改编自北航第 3 周作业）**：
（1）设 $X_1, \dots, X_n$ 来自 $N(\mu, \sigma^2)$，样本方差 $S^2 = \frac{1}{n-1}\sum_{i=1}^n (X_i - \bar{X})^2$，已知 $\chi^2_{0.95}(25) = 37.652,\; \chi^2_{0.95}(26) = 38.885$，求满足 $P\left(\dfrac{S^2}{\sigma^2} \le 1.5\right) \ge 0.95$ 的最小样本容量 $n$。
（2）设 $X_1, \dots, X_{2n}$ 来自 $N(\mu, \sigma^2)$，总均值为 $\bar{X} = \frac{1}{2n}\sum_{i=1}^{2n} X_i$，求统计量 $W = \sum_{i=1}^n (X_i + X_{n+i} - 2\bar{X})^2$ 的抽样分布与数学期望。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第（1）问配出 $(n-1)S^2/\sigma^2 \sim \chi^2(n-1)$ 对照分位数不等式；第（2）问把配对和 $U_i = X_i + X_{n+i}$ 看成容量为 $n$ 的新正态样本，观察 $2\bar{X}$ 恰好就是 $\bar{U}$！

**完整解答**：

（1）由 Fisher 定理知 $Q = \dfrac{(n-1)S^2}{\sigma^2} \sim \chi^2(n-1)$。不等式改写为：

$$
P\left( \frac{S^2}{\sigma^2} \le 1.5 \right) = P\big( Q \le 1.5(n-1) \big) \ge 0.95 \iff 1.5(n-1) \ge \chi^2_{0.95}(n-1)
$$

代入验证：当 $n - 1 = 25$（即 $n = 26$）时，$1.5 \times 25 = 37.5 < 37.652 = \chi^2_{0.95}(25)$，不满足；当 $n - 1 = 26$（即 $n = 27$）时，$1.5 \times 26 = 39.0 \ge 38.885 = \chi^2_{0.95}(26)$，满足！因此最小样本容量为 **$n_{\min} = 27$**。

（2）令 $U_i = X_i + X_{n+i}$（$i = 1, 2, \dots, n$）。因为 $X_1, \dots, X_{2n}$ 相互独立且同服从 $N(\mu, \sigma^2)$，这 $n$ 组不重叠配对和 $U_1, \dots, U_n$ 相互独立，且同服从 $N(2\mu, 2\sigma^2)$！同时，它们的样本均值为：

$$
\bar{U} = \frac{1}{n}\sum_{i=1}^n (X_i + X_{n+i}) = 2 \cdot \frac{1}{2n}\sum_{j=1}^{2n} X_j = 2\bar{X}
$$

于是 $W = \sum_{i=1}^n (U_i - \bar{U})^2$ 正好是新正态样本 $U_1, \dots, U_n \overset{\text{i.i.d.}}{\sim} N(2\mu, 2\sigma^2)$ 的离差平方和！直接套用定理得：

$$
\frac{W}{2\sigma^2} \sim \chi^2(n - 1) \implies E(W) = 2\sigma^2 \cdot E\big[\chi^2(n-1)\big] = 2(n - 1)\sigma^2
$$

**易错提醒**：遇到变形离差平方和，先尝试“合并同类随机变量重造一个独立同分布正态样本”，比硬拆平方和求两重求和期望快五倍且不易漏项。

</details>
