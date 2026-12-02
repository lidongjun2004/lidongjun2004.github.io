---
title: "Lagrange 对偶与对偶间隙"
description: "从集约束下的 Lagrange 松弛构造凹对偶函数，打通弱对偶、对偶间隙、鞍点充要条件与 Slater 强对偶，手把手攻克期末求对偶高频真题"
date: 2026-08-24
updated: 2026-12-03
tags: ["数学"]
---

## 把线性规划的“配乘子凑下界”推广到一切非线性问题

在第 06 讲里，我们给线性不等式乘上非负权重 $w_i \ge 0$ 凑出了原问题的下界，顺手变出了线性规划的对偶问题。到了非线性规划，还能故技重施吗？

完全可以，而且威力更大！考虑带底层**集约束 $x \in D$**（例如期末卷最爱指定的非负象限 $D = \{x \in \mathbb{R}^n \mid x \ge 0\}$，或者全空间 $D = \mathbb{R}^n$）的一般原问题 $(P)$：

$$
\begin{aligned}
\min \quad & f(x) \\
\text{s.t.} \quad & g_i(x) \ge 0, \quad i = 1, 2, \dots, m \\
& h_j(x) = 0, \quad j = 1, 2, \dots, l \\
& x \in D
\end{aligned}
$$

记原可行域为 $S = \{x \in D \mid g(x) \ge 0,\ h(x) = 0\}$，原问题最优值为 $f^* = \inf_{x \in S} f(x)$。

为什么要把约束拆成“显式函数约束 $g(x) \ge 0, h(x) = 0$”和“集约束 $x \in D$”两半？假设某些耦合约束（比如工厂总预算 $\sum x_j \ge 4$）把原本互相独立的 $n$ 个变量死死绑在了一起，而 $x \in D$（比如每个变量各自满足 $x_j \ge 0$）却非常简单。我们只把讨厌的耦合约束“软化”成罚款塞进目标函数，保留简单的 $x \in D$，定义 **Lagrange 函数**：

$$
L(x, w, v) = f(x) - w^T g(x) - v^T h(x), \qquad w \in \mathbb{R}_+^m \ (w \ge 0),\ v \in \mathbb{R}^l
$$

## Lagrange 对偶函数与凹性奇迹

固定一组乘子 $(w, v)$（其中 $w \ge 0$），让 $x$ 在简单集合 $D$ 里自由挑选最小值，就定义了 **Lagrange 对偶函数**（陆玫课件有时记作 $\theta(w, v)$ 或 $g(w)$）：

$$
\theta(w, v) = \inf_{x \in D} L(x, w, v) = \inf_{x \in D} \left\{ f(x) - w^T g(x) - v^T h(x) \right\}
$$

（若对某组 $(w, v)$ 下确界无下界，则记 $\theta(w, v) = -\infty$。）

### 性质 1：弱对偶定理（永远可靠的全局下界）

对任意原问题可行解 $x \in S$（满足 $x \in D,\ g(x) \ge 0,\ h(x) = 0$）和任意满足 **$w \ge 0$** 的乘子 $(w, v)$，因为 $w^T g(x) \ge 0$ 且 $v^T h(x) = 0$，必有：

$$
\theta(w, v) = \inf_{z \in D} L(z, w, v) \le L(x, w, v) = f(x) - \underbrace{w^T g(x)}_{\ge 0} - \underbrace{v^T h(x)}_{=0} \le f(x)
$$

两边分别对 $(w, v)$ 取上确界、对 $x \in S$ 取下确界，立即得到无论原问题多么非凸怪异都永恒成立的**弱对偶不等式**：

$$
\theta^* = \sup_{w \ge 0,\, v} \theta(w, v) \le \inf_{x \in S} f(x) = f^*
$$

于是，为了找出最紧的那个下界，我们顺理成章地写出原问题 $(P)$ 的 **Lagrange 对偶问题 $(LD)$**：

$$
\begin{aligned}
\max \quad & \theta(w, v) \\
\text{s.t.} \quad & w \ge 0, \quad v \in \mathbb{R}^l
\end{aligned}
$$

（对照：若原不等式写成 $g_i(x) \le 0$，则 $L(x, \mu, v) = f(x) + \mu^T g(x) + v^T h(x)$，对偶问题同样是 $\max_{\mu \ge 0, v} \inf_{x \in D} L(x, \mu, v)$！）

### 性质 2：对偶函数的全局凹性

如果原问题 $f(x)$ 是个坑坑洼洼的非凸函数，算出来的对偶问题 $\max_{w \ge 0} \theta(w, v)$ 会不会也是非凸的？**绝对不会！**

**定理（对偶函数的凹性）**：设 $D$ 为任意非空集合，$f, g, h$ 为**任意函数**（甚至不需要连续，也不需要任何凸性！），对偶函数 $\theta(w, v)$ 在其有效域上**必定是凹函数**！

**四行证明**：任取两组乘子 $(w^{(1)}, v^{(1)}),\ (w^{(2)}, v^{(2)})$ 及任意 $\alpha \in [0, 1]$。对固定的每一个 $x \in D$，$L(x, w, v) = f(x) - w^T g(x) - v^T h(x)$ 关于 $(w, v)$ 是纯粹的**仿射（线性）函数**！故对一切 $x \in D$：

$$
\begin{aligned}
L\big(x,\ \alpha w^{(1)} + (1-\alpha)w^{(2)},\ \alpha v^{(1)} + (1-\alpha)v^{(2)}\big)
&= \alpha L(x, w^{(1)}, v^{(1)}) + (1-\alpha) L(x, w^{(2)}, v^{(2)}) \\
&\ge \alpha \inf_{z \in D} L(z, w^{(1)}, v^{(1)}) + (1-\alpha) \inf_{z \in D} L(z, w^{(2)}, v^{(2)}) \\
&= \alpha \theta(w^{(1)}, v^{(1)}) + (1-\alpha) \theta(w^{(2)}, v^{(2)})
\end{aligned}
$$

既然左边对一切 $x \in D$ 都大于等于右边那个与 $x$ 无关的常数，对左边的 $x \in D$ 取下确界依然保持不等号：

$$
\theta\big(\alpha w^{(1)} + (1-\alpha)w^{(2)},\ \alpha v^{(1)} + (1-\alpha)v^{(2)}\big) \ge \alpha \theta(w^{(1)}, v^{(1)}) + (1-\alpha) \theta(w^{(2)}, v^{(2)})
$$

证毕！几何上，对偶函数是一族超平面取下包络（逐点下确界），削出来的顶部永远是碗口朝下的凹形状——所以**最大化凹函数 $\theta(w, v)$ 永远是一个凸优化问题**！

## 对偶间隙、鞍点定理与 Slater 强对偶

在线性规划里，只要原对偶都有可行解，最优值必定相等（$f^* = \theta^*$）。但在一般非线性（尤其是非凸）规划里，差值 **$f^* - \theta^* \ge 0$** 完全可能严格大于 $0$，这个正差值就叫做**对偶间隙（Duality Gap）**！

看一个一眼就能算出来的**正对偶间隙反例**：设离散集约束 $D = \{-1, 1\}$（只有两个点），求 $\min\ f(x) = x$，$\text{s.t. } g(x) = x \ge 0,\ x \in D$：

- **原问题**：在 $D = \{-1, 1\}$ 中满足 $x \ge 0$ 的唯一可行点是 $x^* = 1$，故 **$f^* = 1$**；
- **对偶函数**：对 $w \ge 0$，$\theta(w) = \min_{x \in \{-1, 1\}} (x - wx) = \min_{x \in \{-1, 1\}} (1 - w)x = -\lvert 1 - w \rvert$！
- **对偶最优值**：$\max_{w \ge 0} (-\lvert 1 - w \rvert) = 0$（在 $w^* = 1$ 处取到），故 **$\theta^* = 0$**！
你看：$\theta^* = 0 < 1 = f^*$，出现了整整 **$f^* - \theta^* = 1 > 0$** 的对偶间隙！

那什么时候保证**零对偶间隙（强对偶 $f^* = \theta^*$）**？靠下面两个支柱定理！

### 定理 1：鞍点充要定理（连接 2022 秋期末压轴证明题！）

称三元组 $(\bar{x}, \bar{w}, \bar{v}) \in D \times \mathbb{R}_+^m \times \mathbb{R}^l$ 为 Lagrange 函数 $L$ 的**鞍点（Saddle Point）**，如果对一切 $x \in D$ 和一切 $w \ge 0,\ v \in \mathbb{R}^l$ 都有：

$$
L(\bar{x}, w, v) \le L(\bar{x}, \bar{w}, \bar{v}) \le L(x, \bar{w}, \bar{v})
$$

**鞍点等价刻画定理**：$(\bar{x}, \bar{w}, \bar{v})$（其中 $\bar{x} \in D,\ \bar{w} \ge 0$）是 $L$ 的鞍点，**当且仅当**以下三条同时成立：

1. **$\bar{x}$ 极小化 Lagrange 函数**：$L(\bar{x}, \bar{w}, \bar{v}) = \min_{x \in D} L(x, \bar{w}, \bar{v}) = \theta(\bar{w}, \bar{v})$；
2. **原始可行性**：$g(\bar{x}) \ge 0$ 且 $h(\bar{x}) = 0$；
3. **互补松弛性**：$\bar{w}^T g(\bar{x}) = 0$（即每个 $\bar{w}_i g_i(\bar{x}) = 0$）。

而且**一旦 $(\bar{x}, \bar{w}, \bar{v})$ 是鞍点，则必有强对偶 $f(\bar{x}) = f^* = \theta^* = \theta(\bar{w}, \bar{v})$**，$\bar{x}$ 是原问题 $(P)$ 的全局最优解，$(\bar{w}, \bar{v})$ 是对偶问题 $(LD)$ 的全局最优解！（注意这个结论从鞍点推全局最优**不需要任何凸性假设**！）

**证明左边不等式怎么逼出可行性与互补松弛**：左边不等式 $L(\bar{x}, w, v) \le L(\bar{x}, \bar{w}, \bar{v})$ 展开消去 $f(\bar{x})$ 即：

$$
(\bar{w} - w)^T g(\bar{x}) + (\bar{v} - v)^T h(\bar{x}) \le 0, \qquad \forall w \ge 0,\ \forall v \in \mathbb{R}^l
$$

- 若 $h_j(\bar{x}) \ne 0$，固定 $w = \bar{w}$，令 $v_j$ 往反号无穷大跑立刻冲破 $\le 0$，故必有 **$h(\bar{x}) = 0$**；
- 若某个 $g_i(\bar{x}) < 0$，令 $w_i \to +\infty$，则 $(\bar{w}_i - w_i) g_i(\bar{x}) \to +\infty$ 冲破 $\le 0$，故必有 **$g(\bar{x}) \ge 0$**；
- 取特殊值 $w = 0 \ge 0$ 代入得 $\bar{w}^T g(\bar{x}) \le 0$；又因 $\bar{w} \ge 0, g(\bar{x}) \ge 0$ 有 $\bar{w}^T g(\bar{x}) \ge 0$，夹逼得 **$\bar{w}^T g(\bar{x}) = 0$**！代回第 1 条即得 $\theta(\bar{w}, \bar{v}) = L(\bar{x}, \bar{w}, \bar{v}) = f(\bar{x})$，零间隙成立！

### 定理 2：凸规划下的 Slater 条件与强对偶定理

反过来，如果原问题 $(P)$ 有全局最优解 $\bar{x}$，什么时候保证一定存在对偶最优乘子 $(\bar{w}, \bar{v})$ 构成鞍点并消除对偶间隙？
设 $D$ 为凸集，$f$ 在 $D$ 上凸，$g_i$ 在 $D$ 上凹，$h(x) = Ax - b$ 为线性等式（即**凸规划**）。若满足 **Slater 约束规范**——**存在严格可行点 $\hat{x} \in \operatorname{int}(D)$（或相对内点），使得所有非线性不等式严格成立 $g_i(\hat{x}) > 0$（对 $\ge 0$ 写法）且 $A\hat{x} = b$**，且 $f^* > -\infty$ 有限，则**强对偶定理成立**（利用第 10 讲两凸集分离定理在图像值域空间 $\{(u, t) \mid g(x) \ge u, f(x) \le t\}$ 中分离原点与可行域像集即可证明）：

$$
\min_{x \in S} f(x) = \max_{w \ge 0,\, v} \theta(w, v)
$$

且对偶端最大值确实能够达到！

## 期末必拿满分流水线：手算带 $D = \{x \ge 0\}$ 的 Lagrange 对偶

2020 春、2021 秋、2022 秋连续三年北航期末试卷都考了同一个母题：**给定二次目标与线性不等式约束，指定集约束 $D = \{(x_1, x_2)^T \mid x_1 \ge 0, x_2 \ge 0\}$，写出该问题的 Lagrange 对偶问题！**

我们拿 **2021 秋期末填空第 1 题**做标准示范，千万盯紧**驻点符号检验**这一步：

$$
\begin{aligned}
\min \quad & f(x) = x_1^2 + x_2^2 - 4x_1 - 4x_2 \\
\text{s.t.} \quad & x_1 + 2x_2 \ge 4 \\
& D = \{(x_1, x_2)^T \mid x_1 \ge 0,\ x_2 \ge 0\}
\end{aligned}
$$

**固定四步操作套路**：

1. **只把 $D$ 以外的显式约束放进 $L(x, w)$**（千万别把 $x_1 \ge 0, x_2 \ge 0$ 也乘乘子塞进去！它们留在 $\inf_{x \in D}$ 底下当定义域）：
   显式约束为 $g(x) = x_1 + 2x_2 - 4 \ge 0$，引入标量乘子 $w \ge 0$：

   $$
   L(x, w) = x_1^2 + x_2^2 - 4x_1 - 4x_2 - w(x_1 + 2x_2 - 4)
   $$

2. **按变量分离拆成独立的一元二次函数求下确界**：

   $$
   \theta(w) = \inf_{x_1 \ge 0,\, x_2 \ge 0} L(x, w) = \inf_{x_1 \ge 0} \big\{ x_1^2 - (4 + w) x_1 \big\} + \inf_{x_2 \ge 0} \big\{ x_2^2 - (4 + 2w) x_2 \big\} + 4w
   $$

3. **生死关键步：求一元抛物线对称轴，检验是否落在 $[0, +\infty)$ 内！**
   对一元开口向上抛物线 $\phi(t) = a t^2 - b t$（$a > 0$），无约束对称轴在 $t_0 = \dfrac{b}{2a}$：
   - **若对称轴 $t_0 \ge 0$**：在 $t = t_0$ 处取到最小值 $-\dfrac{b^2}{4a}$；
   - **若对称轴 $t_0 < 0$（掉在负半轴外面了！）**：在 $[0, +\infty)$ 上单调递增，只能在左边界 **$t = 0$** 处取到最小值 **$0$**！

   看本题：因为对偶约束已知 **$w \ge 0$**，两个对称轴分别为：

   $$
   x_1^*(w) = \frac{4 + w}{2} > 0, \qquad x_2^*(w) = \frac{4 + 2w}{2} = 2 + w > 0
   $$

   由于 $w \ge 0$，两个对称轴恒大于 $0$，全都稳稳落在 $D$ 内！直接代回得：

   $$
   \theta(w) = -\frac{(4 + w)^2}{4} - (2 + w)^2 + 4w = -\left(4 + 2w + \frac{w^2}{4}\right) - (4 + 4w + w^2) + 4w = -\frac{5}{4} w^2 - 2w - 8
   $$

4. **规范写出最终 Lagrange 对偶问题**（别漏写 $\max$ 和 $w \ge 0$！）：

   $$
   \begin{aligned}
   \max \quad & \theta(w) = -\frac{5}{4} w^2 - 2w - 8 \\
   \text{s.t.} \quad & w \ge 0
   \end{aligned}
   $$

   （你甚至可以顺手一眼看出对偶最优解：开口向下抛物线对称轴在 $w = -\dfrac{4}{5} < 0$，故在 $w \ge 0$ 上于边界 **$w^* = 0$** 处取最大值 **$-8$**，对应原问题无约束极小点 $(2, 2)^T$ 本身就满足 $2 + 2(2) = 6 \ge 4$，最小值为 $-8$，强对偶严丝合缝！）

**思考与小练 1**：如果把上面那道真题的目标函数加号改一下：求 $\min\ f(x) = x_1^2 + x_2^2 + 2x_1 - 4x_2$，$\text{s.t. } x_1 + x_2 \ge 3$，同样取集约束 $D = \{x \mid x_1 \ge 0, x_2 \ge 0\}$。写出它的 Lagrange 对偶问题（**小心这里 $x_1$ 的对称轴不总是大于等于 $0$ 了！**）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：写出 $x_1^2 + (2 - w) x_1$，对称轴是 $\dfrac{w - 2}{2}$——当 $0 \le w \le 2$ 时对称轴 $\le 0$，极小点卡在 $x_1 = 0$；当 $w > 2$ 时对称轴 $> 0$，对偶函数是一个**分段凹函数**！

**完整解答**：

1. 对 $w \ge 0$，$L(x, w) = \big[x_1^2 + (2 - w)x_1\big] + \big[x_2^2 - (4 + w)x_2\big] + 3w$。
2. 对 $x_2 \ge 0$：对称轴 $x_2^*(w) = \dfrac{4 + w}{2} > 0$（$\forall w \ge 0$），故下确界恒为 $-\dfrac{(4 + w)^2}{4}$。
3. 对 $x_1 \ge 0$：对称轴为 $t_0 = \dfrac{w - 2}{2}$，按 $w$ 与 $2$ 的大小分两段：
   - 当 **$0 \le w \le 2$** 时：$t_0 \le 0$，函数 $x_1^2 + (2-w)x_1$ 在 $[0, +\infty)$ 上递增，在 **$x_1 = 0$** 处取最小值 **$0$**；
   - 当 **$w > 2$** 时：$t_0 > 0$，在 $x_1 = \dfrac{w-2}{2}$ 处取最小值 **$-\dfrac{(w - 2)^2}{4}$**。
4. 合并得到分段光滑的凹对偶函数：

   $$
   \theta(w) = \begin{cases}
   -\dfrac{1}{4} w^2 + w - 4, & 0 \le w \le 2 \\[8pt]
   -\dfrac{1}{2} w^2 + 2w - 5, & w > 2
   \end{cases}
   $$

   Lagrange 对偶问题为 $\max_{w \ge 0} \theta(w)$。（验算分段衔接：在 $w=2$ 处上式 $=-1+2-4=-3$，下式 $=-2+4-5=-3$ 连续；且第二段导数 $-w+2$ 在 $w=2$ 处为 $0$，第一段在 $w=2$ 处达到峰值 $\theta(2) = -3$，正好等于原问题在 $(0, 3)^T$ 处的最优值 $0 + 9 + 0 - 12 = -3$！）

**易错提醒**：凡是在 $D = \{x \ge 0\}$ 上求下确界，一旦忘了查对称轴符号直接套 $-b^2/(4a)$，在 $0 \le w \le 2$ 段就会算错答案！养成每次必检 $x_j^*(w) \ge 0$ 的肌肉记忆。

</details>

**思考与小练 2**：（2022 秋北航期末第五大题，10 分证明题）考虑凸规划问题 $\min\ f(x)$，$\text{s.t. } g_i(x) \le 0\ (i=1,\dots,m)$，其中 $f$ 和每个 $g_i$ 都是在 $\mathbb{R}^n$ 上一阶连续可微的**凸函数**（假定满足 Slater 条件）。设 $x^*$ 是可行解，证明：$x^*$ 是原问题全局最优解的充要条件是，存在乘子 $\mu_i \ge 0\ (i=1,\dots,m)$，使得：

$$
f(x^*) = \min_{x \in \mathbb{R}^n} \big\{ f(x) + \mu_1 g_1(x) + \cdots + \mu_m g_m(x) \big\}, \qquad \text{且 } \mu_i g_i(x^*) = 0 \ (i=1,\dots,m)
$$

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：注意本题约束是 $\le 0$，所以 $L(x, \mu) = f(x) + \sum \mu_i g_i(x)$ 关于 $x$ 是非负组合的**凸函数**！凸函数在 $\mathbb{R}^n$ 上取无约束最小值的充要条件就是梯度 $\nabla_x L(x^*, \mu) = 0$！

**完整解答**：

记 $L(x, \mu) = f(x) + \sum_{i=1}^m \mu_i g_i(x)$。当 $\mu_i \ge 0$ 时，由于 $f$ 与 $g_i$ 均为可微凸函数，$L(x, \mu)$ 关于 $x \in \mathbb{R}^n$ 也是可微**凸函数**！

1. **证必要性（“$\Rightarrow$”）**：设可行解 $x^*$（已知 $g_i(x^*) \le 0$）为全局最优解。在凸规划约束规范下，$x^*$ 满足 KKT 必要条件：存在 $\mu_1, \dots, \mu_m \ge 0$，使得：

   $$
   \nabla_x L(x^*, \mu) = \nabla f(x^*) + \sum_{i=1}^m \mu_i \nabla g_i(x^*) = 0, \qquad \text{且 } \mu_i g_i(x^*) = 0 \ (i=1,\dots,m)
   $$

   因为 $L(\cdot, \mu)$ 是 $\mathbb{R}^n$ 上的可微凸函数，由第 12 讲定理 4（凸函数驻点即全局极小点），$\nabla_x L(x^*, \mu) = 0$ 直接推出 $x^*$ 是 $L(x, \mu)$ 在 $\mathbb{R}^n$ 上的全局最小点！再代入互补松弛 $\sum \mu_i g_i(x^*) = 0$，即得：

   $$
   \min_{x \in \mathbb{R}^n} L(x, \mu) = L(x^*, \mu) = f(x^*) + \sum_{i=1}^m \mu_i g_i(x^*) = f(x^*)
   $$

2. **证充分性（“$\Leftarrow$”，甚至不用求导，三行不等式即证！）**：设可行解 $x^*$ 存在 $\mu_i \ge 0$ 满足题给两式。对原问题的**任意可行解** $x$（满足 $g_i(x) \le 0$），结合 $\mu_i \ge 0$ 知 $\sum_{i=1}^m \mu_i g_i(x) \le 0$，于是：

   $$
   f(x^*) = \min_{z \in \mathbb{R}^n} \left\{ f(z) + \sum_{i=1}^m \mu_i g_i(z) \right\} \le f(x) + \sum_{i=1}^m \mu_i g_i(x) \le f(x)
   $$

   故 $x^*$ 是原问题的全局最优解！证毕。

**易错提醒**：充分性的三行不等式证法完全等价于本讲的鞍点充分定理，连导数和凸性都不依赖，干净利落绝不扣分！

</details>

**思考与小练 3**：（2020 春北航期末第二大题综合）给定含实参数 $\kappa \in \mathbb{R}$ 的严格凸二次规划：

$$
\begin{aligned}
\min \quad & f(x) = \frac{1}{2} x_1^2 + \frac{1}{2} x_2^2 - x_1 - 2x_2 \\
\text{s.t.} \quad & x_1 + x_2 - \kappa \ge 0, \quad x_1, x_2 \ge 0
\end{aligned}
$$

分段求出对**一切实数 $\kappa \in \mathbb{R}$** 原问题的全局最优解 $x^*(\kappa)$（注意检查当 $\kappa$ 很大还是当 $\kappa$ 变化时 $x_1, x_2 \ge 0$ 会不会起作用！）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：几何上目标函数就是到圆心 $(1, 2)^T$ 的距离平方的一半减 $\tfrac{5}{2}$！无约束最低点 $(1, 2)^T$ 满足 $x_1+x_2 = 3$：当 $\kappa \le 3$ 时圆心本身就在可行域里；当 $\kappa > 3$ 时从 $(1,2)^T$ 往直线 $x_1+x_2=\kappa$ 作垂线投影即可！

**完整解答**：

目标函数配方为 $f(x) = \dfrac{1}{2}(x_1 - 1)^2 + \dfrac{1}{2}(x_2 - 2)^2 - \dfrac{5}{2}$，无约束唯一全局极小点为 $x^{(0)} = (1, 2)^T > 0$，满足 $x_1^{(0)} + x_2^{(0)} = 3$。分两段讨论：

1. **当 $\kappa \le 3$ 时**：点 $(1, 2)^T$ 满足 $1 + 2 - \kappa = 3 - \kappa \ge 0$ 且 $1>0, 2>0$（当 $\kappa < 3$ 时为可行域严格内点，$\kappa = 3$ 时恰在边界上）。既然全空间最小点已经在可行域内，它必然是约束问题的唯一全局最优解：

   $$
   x^*(\kappa) = (1, 2)^T, \qquad f^*(\kappa) = -\frac{5}{2} \qquad (\kappa \le 3)
   $$

2. **当 $\kappa > 3$ 时**：$(1, 2)^T$ 不再可行，主约束 $x_1 + x_2 - \kappa \ge 0$ 必须起作用取等号。令 $L = f(x) - w(x_1 + x_2 - \kappa)$，由 $\nabla_x L = 0$ 得 $x_1 = 1 + w,\ x_2 = 2 + w$。代入 $x_1 + x_2 = \kappa$：

   $$
   3 + 2w = \kappa \implies w = \frac{\kappa - 3}{2} > 0
   $$

   此时 $x_1^* = \dfrac{\kappa - 1}{2} > 1 > 0$，$x_2^* = \dfrac{\kappa + 1}{2} > 2 > 0$（自然满足非负约束，$x_1, x_2 \ge 0$ 永不起作用！），KKT 条件在凸规划下成立，故唯一全局最优解与最优值为：

   $$
   x^*(\kappa) = \left( \frac{\kappa - 1}{2},\ \frac{\kappa + 1}{2} \right)^T, \qquad f^*(\kappa) = \frac{\kappa^2 - 6\kappa - 1}{4} \qquad (\kappa > 3)
   $$

   （特取 $\kappa = 4 > 3$，即得题干第 1 问要求的 $x^*(4) = (1.5, 2.5)^T$！）

**易错提醒**：对二次规划先配方看几何距离，能瞬间免去盲目枚举 $2^3 = 8$ 种起作用约束组合的苦力活！

</details>
