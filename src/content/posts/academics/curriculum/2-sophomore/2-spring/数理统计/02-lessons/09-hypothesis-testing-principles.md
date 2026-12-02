---
title: "第 9 讲：假设检验、两类错误、功效与 p 值"
description: "从概率反证法建立假设检验逻辑，讲透原假设设定原则、两类错误与势函数、单双侧 p 值计算，以及 Neyman–Pearson 引理推导一致最大功效（UMP）检验。"
date: 2026-08-27
updated: 2026-12-03
tags: ["数学"]
---

参数估计回答的是“未知参数 $\theta$ 大概是多少”，而现实工程管理往往要求直接拍板回答**“是”或“否”**：工厂规定合金平均强度不得低于 $110\text{ Pa}$，今天抽测 $25$ 块算得均值 $\bar{x} = 108\text{ Pa}$（已知总体标准差 $\sigma = 4$），这到底是正常的随机抽样波动，还是生产线真的出故障了？

这类对参数所属集合 $\Theta_0$ 与 $\Theta_1$ 作出非此即彼判决的统计推断，称为**假设检验**。

## 概率反证法与原假设、备择假设该怎么立

数学上证明一个全称命题很难，但推翻它只需举出一个反例；统计上因为存在随机抽样误差，哪怕拿到一组看起来偏离的样本，也不能百分之百断定命题必假，只能退一步采用**带有小概率容错的反证法（小概率原理）**：

> 先假定**原假设 $H_0 : \theta \in \Theta_0$** 成立；如果在这个前提下，手头这组观测样本落入了一个发生概率极小（不超过事先给定的小阈值 $\alpha$，如 $0.05$ 或 $0.01$）的极端区域 $W$，我们就认为“一次试验不太可能刚好撞上小概率事件”，从而**拒绝 $H_0$，接受备择假设 $H_1 : \theta \in \Theta_1$**；反之若没落入 $W$，则没有足够证据推翻 $H_0$，选择保留（习惯称接受）$H_0$。

这里使 $H_0$ 被拒绝的样本子集 $W$ 称为**拒绝域**，其补集 $W^c$ 称为接受域（更准确的名字叫保留域）。

做应用题时，初学者第一道难关是：**到底把哪个不等号放进原假设 $H_0$，哪个放进备择假设 $H_1$？** 记住三条铁打的工程与数学准则，永远不会立反：

1. **等号永远归原假设 $H_0$**：不管是双侧 $H_0: \theta = \theta_0$，还是单侧 $H_0: \theta \ge \theta_0$ 或 $H_0: \theta \le \theta_0$，边界点 $\theta_0$ 必须包含在 $H_0$ 内，因为我们需要卡住边界点 $\theta = \theta_0$ 的精确分布去算临界值！
2. **“受保护现状 / 无罪推定”放 $H_0$，“想靠强有力证据证实的新突破 / 异常指控”放 $H_1$**：由于小概率反证法把错判 $H_0$ 的风险严格锁死在 $\alpha = 0.05$ 以内，拒绝 $H_0$ 门槛极高、说服力极强，而保留 $H_0$ 只是“证据不足、维持原判”。因此：
   - 若要证明“新工艺使硬度**显著提高**”（$\mu_1 > \mu_2$）或“新药确实有效”，必须把“无效 / 未提高（$\mu_1 \le \mu_2$）”放在 $H_0$，把你渴望证实的“显著提高（$\mu_1 > \mu_2$）”放在 **$H_1$**！这样一旦拒绝 $H_0$，就能理直气壮宣布新工艺以 $95\%$ 以上把握确实有效；
   - 若工厂正常生产标准是 $\theta \ge 110$，日常例行巡检“不轻易停产整顿，除非出现确凿劣质证据”，就把正常状态 $H_0 : \theta \ge 110$ 放原假设，异常报警 $H_1 : \theta < 110$ 放备择假设；反之若是采购方收货验收，“除非卖方拿出铁证证明废品率确实低于 $p_0$，否则绝不签收”，就把不达标 $H_0 : p \ge p_0$ 放原假设，达标 $H_1 : p < p_0$ 放备择假设！
3. **严禁看完样本数据后再反过来挑单侧方向**：单侧还是双侧完全由试验目的在抽样前决定。

## 两类错误、势函数与显著性水平

只要样本容量 $n$ 有限，任何判决规则 $W$ 都免不了犯错。对照真实状态与判决动作，错误严格分为两类：

| 样本判决 \ 客观真情 | $H_0$ 为真（$\theta \in \Theta_0$） | $H_0$ 为假，$H_1$ 为真（$\theta \in \Theta_1$） |
| --- | --- | --- |
| 样本落入拒绝域 $X \in W$（拒绝 $H_0$） | **第一类错误（弃真 / 拒真错误）**，概率 $\alpha(\theta)$ | 正确判决（检验功效 / 敏锐度 $1 - \beta(\theta)$） |
| 样本落入接受域 $X \in W^c$（接受 $H_0$） | 正确判决 | **第二类错误（取伪 / 受伪错误）**，概率 $\beta(\theta)$ |

为了把两类错误装进同一个数学函数里分析，课件定义 7.1.1 引入了贯穿全章的核心工具——**势函数（Power Function，又称功效函数）**：

$$
g(\theta) = P_\theta\big( (X_1, \dots, X_n) \in W \big), \qquad \theta \in \Theta = \Theta_0 \cup \Theta_1
$$

看清势函数 $g(\theta)$ 的统一威力：它就是“当真实参数为 $\theta$ 时，样本落进拒绝域 $W$ 的概率”！因此在两个参数子集上，它分别化身两类错误的标尺：

$$
g(\theta) = \begin{cases}
\alpha(\theta) \quad (\text{犯第一类错误的概率}), & \theta \in \Theta_0 \\
1 - \beta(\theta) \quad (\text{正确拒绝伪假设的功效}), & \theta \in \Theta_1
\end{cases}
$$

我们希望理想检验的势函数像一堵悬崖：在 $\Theta_0$ 上贴近 $0$（$\alpha(\theta)$ 极小），一跨进 $\Theta_1$ 立刻飙升贴近 $1$（$\beta(\theta)$ 极小，功效极高）。但在**样本容量 $n$ 固定**时，$\alpha$ 与 $\beta$ 是一对此消彼长的跷跷板！

拿开头合金强度例题看个通透：$X_1, \dots, X_{25} \sim N(\theta, 16)$，检验 $H_0: \theta \ge 110 \text{ vs } H_1: \theta < 110$，拒绝域形如 $W = \{\bar{X} \le c\}$。由于 $\bar{X} \sim N(\theta, 16/25)$（标准误 $4/5 = 0.8$），势函数精确写出为：

$$
g(\theta) = P_\theta(\bar{X} \le c) = \Phi\left( \frac{c - \theta}{0.8} \right)
$$

一眼看出：若为了严防冤假错案（压低第一类错误 $\alpha$），就必须把门槛 $c$ 往左调小；可 $c$ 一减小，对任何 $\theta_1 < 110$，$\Phi((c-\theta_1)/0.8)$ 也跟着变小，导致漏放次品的第二类错误 $\beta(\theta_1) = 1 - g(\theta_1)$ 必然升高！**想在固定 $\alpha$ 的同时把 $\beta$ 也压下去，唯一办法是增大样本容量 $n$**。

面对固定样本下的两难，Neyman 与 Pearson 制定了沿用至今的工业标准——**先死卡第一类错误上界**：若检验对**一切 $\theta \in \Theta_0$** 都满足

$$
g(\theta) \le \alpha \qquad \Big(\text{等价于 } \sup_{\theta \in \Theta_0} g(\theta) \le \alpha\Big)
$$

就称其为**显著性水平为 $\alpha$ 的检验**。在上例中，$g(\theta) = \Phi((c - \theta)/0.8)$ 关于 $\theta$ 严格单调递减，故在 $\Theta_0 = [110, +\infty)$ 上的最大值恰在边界点 $\theta = 110$ 处取到！只需令边界处 $g(110) = \Phi((c - 110)/0.8) = 0.05$，查表 $u_{0.05} = -1.645$ 立得临界值 $c = 110 - 0.8 \times 1.645 = 108.684$。当日实测 $\bar{x} = 108 \le 108.684$（或标准化统计量 $u = (108-110)/0.8 = -2.5 \le -1.645$），落入拒绝域，当场判定生产异常！

## 检验的 p 值：不用事先争论选 0.05 还是 0.01

传统报法只给一句“在 $\alpha = 0.05$ 下拒绝 $H_0$”，可如果换一个更严苛的质检员坚持用 $\alpha = 0.01$，同一个统计量 $u = 2.10$（介于 $u_{0.95}=1.645$ 与 $u_{0.99}=2.326$ 之间）在甲手里被判拒绝，在乙手里却被判接受！与其只报二值结论，不如把**手头这组观测数据能做出“拒绝 $H_0$”判决的最小显著性水平**直接算出来报给大家，这个临界水平就叫做**检验的 $p$ 值（p-value）**！

直觉上，$p$ 值就是在原假设边界 $\theta_0$ 成立的前提下，**出现像当前观测值 $t_0$ 一样极端、甚至比 $t_0$ 更倾向于 $H_1$ 的尾部总概率**。一旦算出 $p$ 值，任何人拿自己心里的标准 $\alpha$ 一比立刻得出结论：**若 $p \le \alpha$ 则拒绝 $H_0$；若 $p > \alpha$ 则保留 $H_0$**（口诀：“**$p$ 小拒绝**”——越反常，$p$ 越小，越该推翻 $H_0$）。

按备择假设方向，$p$ 值的精确算式分为三类（设原假设边界下检验统计量为 $T$，实测值为 $t_0$）：

- **右侧检验（拒绝域 $\{T \ge c\}$）**：$p = P_{H_0}(T \ge t_0)$；
- **左侧检验（拒绝域 $\{T \le c\}$）**：$p = P_{H_0}(T \le t_0)$；
- **双侧等尾检验（重点防坑！）**：
  - 若 $T$ 分布关于 $0$ 对称（如 $N(0,1)$ 或 $t$ 分布）：$p = P_{H_0}(\lvert T \rvert \ge \lvert t_0 \rvert) = 2 P_{H_0}(T \ge \lvert t_0 \rvert)$；
  - 若 $T$ 是不对称偏态分布（如课件例 7.2.8 的 $F$ 检验、$\chi^2$ 检验或非对称二项检验）：因为等尾拒绝域要求左右两尾各占 $\alpha/2$，能刚好把 $t_0$ 卡进单侧尾巴的最小半尾概率是较小的那一端，乘以 $2$ 即得双侧 $p$ 值：

    $$
    p = 2 \min\big\{ P_{H_0}(T \le t_0),\; P_{H_0}(T \ge t_0) \big\}
    $$

    例如双侧方差比检验 $F \sim F(8, 10)$ 实测 $F_0 = 3.4494$，右尾概率 $P(F \ge 3.4494) = 0.0354 < 0.5$，双侧 $p$ 值必须乘 $2$ 得 **$p = 2 \times 0.0354 = 0.0708 > 0.05$**，在 $0.05$ 水平下**不能拒绝 $H_0$**！忘了乘 $2$ 就会直接判反！

## Neyman–Pearson 引理与一致最大功效（UMP）检验

固定显著性水平 $\alpha$ 后，满足 $\sup_{\theta \in \Theta_0} P_\theta(X \in W) \le \alpha$ 的拒绝域 $W$ 也有无穷多个（比如你可以拒右尾、拒中间一小截、甚至掷骰子拒）。哪一个拒绝域能在严守 $\alpha$ 红线的同时，对一切备择参数 $\theta \in \Theta_1$ 把功效 $g(\theta) = 1 - \beta(\theta)$ 拉到最高（即犯第二类错误的概率一致最小）？

**定义（UMP 检验）**：设 $W^*$ 是水平为 $\alpha$ 的拒绝域，若对任意另一个水平也为 $\alpha$ 的拒绝域 $W$，恒有

$$
P_\theta(X \in W^*) \ge P_\theta(X \in W), \qquad \forall \theta \in \Theta_1
$$

则称 $W^*$ 为水平 $\alpha$ 的**一致最大功效（Uniformly Most Powerful, UMP）拒绝域**。

### 1. 简单假设对简单假设：Neyman–Pearson 基本引理

先看最纯粹的二选一对决：**$H_0 : \theta = \theta_0 \quad \text{vs} \quad H_1 : \theta = \theta_1$**（$\theta_0 \ne \theta_1$ 均为已知常数）。怎么挑点放进拒绝域 $W^*$ 最划算？

把这想成“背包性价比问题”：把一个小区域 $\mathrm{d}x$ 塞进拒绝域，你要付出的“第一类错误预算成本”是 $L(\theta_0; x)\mathrm{d}x$，而你赚到的“备择功效收益”是 $L(\theta_1; x)\mathrm{d}x$！总预算上限锁死为 $\alpha$，要让总收益最大，当然要按**收益成本比（即似然比 $\dfrac{L(\theta_1; x)}{L(\theta_0; x)}$）从高到低优先装入背包**，直到把预算 $\alpha$ 刚好花光为止！

**定理（Neyman–Pearson 引理）**：在连续型（或存在常数 $c > 0$ 恰能用足水平）场合，若常数 $c > 0$ 使得拒绝域

$$
W^* = \left\{ (x_1, \dots, x_n) : \frac{L(\theta_1; x_1, \dots, x_n)}{L(\theta_0; x_1, \dots, x_n)} \ge c \right\}
$$

满足 $P_{\theta_0}(X \in W^*) = \alpha$，则 $W^*$ 必为检验 $H_0 : \theta = \theta_0 \text{ vs } H_1 : \theta = \theta_1$ 水平为 $\alpha$ 的**最大功效拒绝域**！

**三行优雅证明（考场必会）**：任取另一个满足 $P_{\theta_0}(X \in W) \le \alpha$ 的拒绝域 $W$。记示性函数 $\phi^*(x) = I(x \in W^*)$ 与 $\phi(x) = I(x \in W)$。观察全空间上每一点 $x$ 的符号：

- 若 $x \in W^*$，则 $\phi^*(x) = 1 \ge \phi(x)$，且根据 $W^*$ 定义有 $L(\theta_1; x) - c L(\theta_0; x) \ge 0$；
- 若 $x \notin W^*$，则 $\phi^*(x) = 0 \le \phi(x)$，且必有 $L(\theta_1; x) - c L(\theta_0; x) < 0$。

无论在哪一点，两括号**永远同号或至少一个为 $0$**！故乘积在全空间上恒非负：

$$
\big[ \phi^*(x) - \phi(x) \big] \big[ L(\theta_1; x) - c L(\theta_0; x) \big] \ge 0, \qquad \forall x
$$

两边在整个样本空间上积分，立即拆出概率差：

$$
\big[ P_{\theta_1}(X \in W^*) - P_{\theta_1}(X \in W) \big] - c \big[ P_{\theta_0}(X \in W^*) - P_{\theta_0}(X \in W) \big] \ge 0
$$

由于 $c > 0$ 且 $P_{\theta_0}(X \in W^*) = \alpha \ge P_{\theta_0}(X \in W)$，第二项中括号非负，移项即得 $P_{\theta_1}(X \in W^*) \ge P_{\theta_1}(X \in W)$，证毕！

### 2. 单侧复合假设怎么求 UMP：单调转化三步套路

考场上拿到 N-P 引理题（包含北航 2026 春期末重点复习指南点名的指数分布母题），**绝对不要去求奇形怪状的似然比本身的分布**，严格走以下固定四步：

1. **写似然比**：写出 $\Lambda(x) = \dfrac{L(\theta_1; x)}{L(\theta_0; x)}$ 并化简（取对数往往更清爽）；
2. **单调脱壳**：利用 $\theta_1$ 与 $\theta_0$ 的大小关系（注意正负号！），把 $\Lambda(x) \ge c$ **等价转化为某个熟知统计量 $T(x)$ 的简单不等式**（如 $T(x) \ge k$ 或 $T(x) \le k$）；
3. **在 $H_0$（即 $\theta = \theta_0$）下定临界值 $k$**：利用 $T(X)$ 在 $\theta_0$ 下的精确分布（正态、卡方等），由 $P_{\theta_0}(T(X) \in W^*) = \alpha$ 查出常数 $k$；
4. **推广到单侧复合假设（如 $H_0 : \theta = \theta_0 \text{ vs } H_1 : \theta > \theta_0$）**：检查算出来的最终拒绝域 $W^*$ 里**含不含具体备择值 $\theta_1$**！如果不含 $\theta_1$（对一切 $\theta_1 > \theta_0$ 导出的都是同一个拒绝域 $W^*$），那么 $W^*$ 自动在每一个 $\theta_1 > \theta_0$ 处都拿到最大功效，故它就是单侧检验的 **UMP 拒绝域**！（注：正因 $\theta_1 > \theta_0$ 给右尾拒绝域、$\theta_1 < \theta_0$ 给左尾拒绝域，两者方向相反，**双侧假设 $H_1 : \theta \ne \theta_0$ 通常不存在无条件 UMP 检验**！）

**思考与小练 1（北航课件第 7 章作业 & 2026 春期末重点复习指南原题）**：设 $X_1, \dots, X_n$ 是来自参数为 $\lambda$ 的指数分布 $p(x; \lambda) = \lambda e^{-\lambda x} I(x > 0)$ 的简单随机样本，给定显著性水平 $\alpha \in (0, 1)$。
（1）求简单假设检验问题 $H_0 : \lambda = 1 \text{ vs } H_1 : \lambda = 2$ 的水平 $\alpha$ 最大功效（MP）拒绝域；
（2）若备择假设改为 $H_1 : \lambda = \lambda_1$（其中 $\lambda_1 > 1$ 为任意给定常数），拒绝域变不变？由此写出单侧复合假设 $H_0 : \lambda \le 1 \text{ vs } H_1 : \lambda > 1$ 的水平 $\alpha$ 一致最大功效（UMP）拒绝域。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：千万注意指数分布的参数化！这里密度是 $\lambda e^{-\lambda x}$，期望 $E(X) = 1/\lambda$！当速率 $\lambda$ 从 $1$ 增大到 $2$ 时，平均寿命变短，样本和 $\sum X_i$ 必然显著**偏小**！顺着似然比指数项前面的负号走，绝不会把不等号弄反。

**完整解答**：

（1）对任意固定备择值 $\lambda_1 > 1$（第（1）问中 $\lambda_1 = 2$），样本在 $x_i > 0$ 上的似然比为：

$$
\Lambda(x) = \frac{L(\lambda_1; x_1, \dots, x_n)}{L(1; x_1, \dots, x_n)} = \frac{\lambda_1^n \exp\left(-\lambda_1 \sum_{i=1}^n x_i\right)}{1^n \exp\left(-\sum_{i=1}^n x_i\right)} = \lambda_1^n \exp\left\{ -(\lambda_1 - 1)\sum_{i=1}^n x_i \right\}
$$

由 Neyman–Pearson 引理，最大功效拒绝域形如 $\{\Lambda(x) \ge c\}$。两边取对数，注意 **$\lambda_1 - 1 > 0$，前面带负号**，除以 $-(\lambda_1 - 1)$ 时不等号翻转：

$$
n\ln\lambda_1 - (\lambda_1 - 1)\sum_{i=1}^n x_i \ge \ln c \iff \sum_{i=1}^n x_i \le \frac{n\ln\lambda_1 - \ln c}{\lambda_1 - 1} \triangleq k
$$

现在在 $H_0$（即 $\lambda = 1$）下确定常数 $k$！当 $\lambda = 1$ 时，$X_i \overset{\text{i.i.d.}}{\sim} \mathrm{Exp}(1) = \mathrm{Ga}(1, 1)$，故 $2\sum_{i=1}^n X_i \sim \mathrm{Ga}(n, 1/2) = \chi^2(2n)$。令犯第一类错误的概率等于 $\alpha$：

$$
P_{\lambda = 1}\left( \sum_{i=1}^n X_i \le k \right) = P_{\lambda = 1}\left( 2\sum_{i=1}^n X_i \le 2k \right) = \alpha \implies 2k = \chi^2_\alpha(2n) \implies k = \frac{1}{2}\chi^2_\alpha(2n)
$$

故 $H_0 : \lambda = 1 \text{ vs } H_1 : \lambda = 2$ 的水平 $\alpha$ 最大功效拒绝域为：

$$
W^* = \left\{ (x_1, \dots, x_n) : 2\sum_{i=1}^n x_i \le \chi^2_\alpha(2n) \right\} \quad \left(\text{即 } \sum_{i=1}^n x_i \le \frac{1}{2}\chi^2_\alpha(2n)\right)
$$

（2）观察上式：$W^*$ 的表达式**仅依赖样本量 $n$ 和水平 $\alpha$，与具体的 $\lambda_1 > 1$ 完全无关**！因此对一切 $\lambda_1 > 1$，$W^*$ 同时达到最大功效。进一步检查 $\lambda \le 1$ 时的第一类错误：当真实参数 $\lambda \in (0, 1]$ 时，$2\lambda\sum_{i=1}^n X_i \sim \chi^2(2n)$，故势函数为

$$
g(\lambda) = P_\lambda\left( 2\sum_{i=1}^n X_i \le \chi^2_\alpha(2n) \right) = P_\lambda\left( 2\lambda\sum_{i=1}^n X_i \le \lambda\,\chi^2_\alpha(2n) \right) \le P\big(\chi^2(2n) \le \chi^2_\alpha(2n)\big) = \alpha
$$

在 $\Theta_0 = (0, 1]$ 上确实一致不超过 $\alpha$！因此 $W^* = \left\{ 2\sum_{i=1}^n X_i \le \chi^2_\alpha(2n) \right\}$ 即为 $H_0 : \lambda \le 1 \text{ vs } H_1 : \lambda > 1$ 水平 $\alpha$ 的 **UMP 拒绝域**。

**易错提醒**：再三核对方向！这里检验 $H_1 : \lambda > 1$ 得出的是**左尾** $\chi^2_\alpha(2n)$；如果题目换一种密度写法 $p(x;\theta) = \frac{1}{\theta}e^{-x/\theta}$ 检验 $H_1 : \theta > 1$，指数项变成 $+\big(1 - \frac{1}{\theta_1}\big)\sum x_i$，就会反过来得到**右尾** $\left\{\frac{2}{1}\sum X_i \ge \chi^2_{1-\alpha}(2n)\right\}$！不背左右结论，每次老老实实列一遍似然比看符号，百分之百不错。

</details>

**思考与小练 2（固定两类错误概率同时反求临界值与最小样本容量）**：某车间包装奶粉净重 $X \sim N(\mu, 4)$（单位：g，即 $\sigma = 2$）。标准要求平均净重 $\mu = 500$，现检验 $H_0 : \mu \ge 500 \text{ vs } H_1 : \mu < 500$，拒绝域形如 $W = \{\bar{X} \le c\}$。若要求在 $\mu = 500$ 时犯第一类错误的概率不超过 $\alpha = 0.05$，同时当真实均值跌至 $\mu = 498.5$ 时犯第二类错误的概率不超过 $\beta = 0.01$，试确定所需的最小样本容量 $n$ 与临界值 $c$。（已知 $u_{0.95} = 1.645,\; u_{0.99} = 2.326$）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：写出势函数 $g(\mu) = \Phi\left(\frac{c - \mu}{2/\sqrt{n}}\right)$，利用边界两个条件 $g(500) \le 0.05$ 和 $1 - g(498.5) \le 0.01$（即 $g(498.5) \ge 0.99$）列出关于 $(n, c)$ 的两条不等式，消去 $c$ 即可解出 $n$！

**完整解答**：

由 $\bar{X} \sim N(\mu, 4/n)$，检验的势函数为 $g(\mu) = P_\mu(\bar{X} \le c) = \Phi\left(\dfrac{\sqrt{n}(c - \mu)}{2}\right)$。

1. 控制第一类错误：$g(500) = \Phi\left(\dfrac{\sqrt{n}(c - 500)}{2}\right) \le 0.05 = \Phi(-1.645) \implies c \le 500 - \dfrac{2 \times 1.645}{\sqrt{n}}$；
2. 控制第二类错误：$\beta(498.5) = 1 - g(498.5) \le 0.01 \iff g(498.5) = \Phi\left(\dfrac{\sqrt{n}(c - 498.5)}{2}\right) \ge 0.99 = \Phi(2.326) \implies c \ge 498.5 + \dfrac{2 \times 2.326}{\sqrt{n}}$。

要使满足两条不等式的临界值 $c$ 存在，下界必须小于等于上界：

$$
498.5 + \frac{4.652}{\sqrt{n}} \le 500 - \frac{3.290}{\sqrt{n}} \iff \frac{7.942}{\sqrt{n}} \le 1.5 \implies \sqrt{n} \ge \frac{7.942}{1.5} \approx 5.2947 \implies n \ge 28.03
$$

向上取整得最小样本容量 **$n_{\min} = 29$**！代入 $n = 29$（$\sqrt{29} \approx 5.3852$），临界值 $c$ 任取区间 $[498.5 + 4.652/5.3852,\; 500 - 3.290/5.3852] = [499.3638,\; 499.3891]$ 内的值（若把第一类错误精准卡在 $0.05$，取右端 $c = 499.389\text{ g}$）即可同时达标。

**易错提醒**：留意两条不等式里分位数的正负号——$g(500) = 0.05 < 0.5$ 对应**负分位点** $-u_{0.95} = -1.645$；$g(498.5) = 0.99 > 0.5$ 对应**正分位点** $+u_{0.99} = +2.326$！两者作差时正负相加合成 $(u_{1-\alpha} + u_{1-\beta})\sigma / \Delta\mu$，千万别写成相减。

</details>

**思考与小练 3（非正则均匀分布的 UMP 检验——边界示性函数的惊喜）**：设 $X_1, \dots, X_n \overset{\text{i.i.d.}}{\sim} U(0, \theta)$（$\theta > 0$）。对给定水平 $\alpha \in (0, 1)$，利用 Neyman–Pearson 思想求假设检验问题 $H_0 : \theta = \theta_0 \text{ vs } H_1 : \theta > \theta_0$（$\theta_0 > 0$ 已知）的 UMP 拒绝域，并写出其势函数 $g(\theta)$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：只要 $X_{(n)} > \theta_0$，在 $H_0$ 下发生的概率直接是 **$0$**（连第一类错误额度都不花，白送 100% 实锤证据拒绝 $H_0$）！剩下的第一类错误额度 $\alpha$ 再在 $X_{(n)} \le \theta_0$ 内部靠近 $\theta_0$ 的区域分配即可。

**完整解答**：

任取 $\theta_1 > \theta_0$，写出带示性函数的似然比（对 $x_{(1)} > 0$）：

$$
\Lambda(x) = \frac{\theta_1^{-n} I(x_{(n)} \le \theta_1)}{\theta_0^{-n} I(x_{(n)} \le \theta_0)} = \begin{cases}
+\infty, & \theta_0 < x_{(n)} \le \theta_1 \\
(\theta_0 / \theta_1)^n, & x_{(n)} \le \theta_0
\end{cases}
$$

凡满足 $x_{(n)} > \theta_0$ 的样本点必入拒绝域（在 $H_0$ 下概率为 $0$）；为凑足水平 $\alpha$ 并让大观测值优先拒绝，取形如 $W^* = \{X_{(n)} \ge c\}$（其中 $0 < c < \theta_0$）的拒绝域。在 $\theta = \theta_0$ 下，$P_{\theta_0}(X_{(n)} \le c) = (c / \theta_0)^n$，令

$$
P_{\theta_0}(X_{(n)} \ge c) = 1 - \left(\frac{c}{\theta_0}\right)^n = \alpha \implies c = \theta_0 (1 - \alpha)^{1/n}
$$

可以验证对任意其他满足 $P_{\theta_0}(W) \le \alpha$ 的拒绝域 $W$，在 $\theta_1 > \theta_0$ 下均有：

$$
P_{\theta_1}(W) = P_{\theta_1}(W \cap \{X_{(n)} \le \theta_0\}) + P_{\theta_1}(W \cap \{X_{(n)} > \theta_0\}) \le \left(\frac{\theta_0}{\theta_1}\right)^n \alpha + \left[1 - \left(\frac{\theta_0}{\theta_1}\right)^n\right] = 1 - (1 - \alpha)\left(\frac{\theta_0}{\theta_1}\right)^n = P_{\theta_1}(W^*)
$$

且 $W^* = \big\{X_{(n)} \ge \theta_0 (1 - \alpha)^{1/n}\big\}$ 与具体的 $\theta_1 > \theta_0$ 无关，故它就是 **UMP 拒绝域**！其全空间势函数为：

$$
g(\theta) = P_\theta\big(X_{(n)} \ge \theta_0(1-\alpha)^{1/n}\big) = \begin{cases}
0, & 0 < \theta \le \theta_0(1-\alpha)^{1/n} \\
1 - (1 - \alpha)\left(\dfrac{\theta_0}{\theta}\right)^n, & \theta > \theta_0(1-\alpha)^{1/n}
\end{cases}
$$

**易错提醒**：对比第 7 讲 $U(0, \theta)$ 的置信区间——若求 $H_0 : \theta \ge \theta_0 \text{ vs } H_1 : \theta < \theta_0$ 的左侧拒绝域，临界条件变成 $(c'/\theta_0)^n = \alpha \implies X_{(n)} \le \theta_0 \alpha^{1/n}$，接受域反解 $\theta_0$ 正好就是最短单侧置信上限 $\theta \ge X_{(n)}$ 的那一边！

</details>
