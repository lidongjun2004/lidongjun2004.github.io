---
title: "第 3 讲：函数极限与连续"
description: "打通函数极限的去心邻域与海涅归结原理，吃透等价无穷小加减安全判据、幂指函数极限、间断点分类、闭区间连续性质与一致连续证明套路。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

第 2 讲的数列极限只在正整数格点 $1, 2, 3, \dots$ 上单向往前跳；而函数的自变量 $x$ 可以在实数轴上连续滑动——既可以从左边蹭过来，也可以从右边蹭过来，甚至一左一右交替跳着逼近 $x_0$。这种自由度带来了三个新挑战：怎么确认所有逼近路径都指向同一个值？计算复杂未定式时，为什么乘除能随便换等价无穷小、一做加减就翻车？同样是连续函数，为什么 $\sin x$ 在 $(0, 1)$ 上很温顺，而 $\ln x$ 和 $\frac{1}{x}$ 在 $(0, 1)$ 左端却失控了？

这一讲把函数极限的计算规范、间断点排雷、闭区间连续定理和期中必考大题——**一致连续**全部串成一条线。

## 六类函数极限过程与左右极限判据

函数在有限点 $x_0$ 处的双侧极限 $\lim_{x \to x_0} f(x) = A$，用 $\varepsilon\text{-}\delta$ 语言表述为：

$$
\forall \varepsilon > 0,\ \exists \delta > 0,\ \forall x \in \mathring{U}(x_0, \delta)\ (\text{即 } 0 < |x - x_0| < \delta):\quad |f(x) - A| < \varepsilon.
$$

只要抓住“给定纵坐标误差管道 $\varepsilon$，能找到横坐标去心邻域半径 $\delta$”，另外五种极限过程（单侧 $x \to x_0^+,\ x \to x_0^-$，以及无穷远 $x \to +\infty,\ x \to -\infty,\ x \to \infty$）只需把“靠得多近”替换成对应的自变量范围：

| 极限记号 | 自变量限制条件（存在正数 $\delta$ 或 $X$） | 易混点提醒 |
| --- | --- | --- |
| $\lim_{x \to x_0^-} f(x) = A$ | $x_0 - \delta < x < x_0$（仅从左侧靠近） | 常简记为 $f(x_0 - 0)$ 或 $f(x_0^-)$ |
| $\lim_{x \to x_0^+} f(x) = A$ | $x_0 < x < x_0 + \delta$（仅从右侧靠近） | 常简记为 $f(x_0 + 0)$ 或 $f(x_0^+)$ |
| $\lim_{x \to +\infty} f(x) = A$ | $x > X$（只沿正半轴奔向无穷） | $e^x$ 在 $x \to +\infty$ 为 $+\infty$，在 $x \to -\infty$ 为 $0$ |
| $\lim_{x \to \infty} f(x) = A$ | $\lvert x \rvert > X$（正负两个无穷方向**同时**趋于同一个 $A$！） | $\arctan x$ 在 $+\infty$ 为 $\frac{\pi}{2}$、在 $-\infty$ 为 $-\frac{\pi}{2}$，故 $\lim_{x\to\infty}\arctan x$ **不存在**！ |

连接双侧与单侧的铁律是：

$$
\lim_{x \to x_0} f(x) = A \iff \lim_{x \to x_0^-} f(x) = \lim_{x \to x_0^+} f(x) = A.
$$

**什么时候做题必须自觉拆成左右极限？** 考场上看到以下四类表达式在临界点求极限或判间断点，不拆左右极限必错：

1. **分段函数的分界点**（左右两侧解析式本来就不同）；
2. **绝对值 $|x - x_0|$**（例如 $\frac{\sin x}{|x|}$ 在 $x \to 0^+$ 极限为 $1$，在 $x \to 0^-$ 极限为 $-1$）；
3. **指数爆炸项 $e^{1/(x-x_0)}$**（$x \to x_0^+$ 时 $\frac{1}{x-x_0} \to +\infty \implies e^{1/(x-x_0)} \to +\infty$；而 $x \to x_0^-$ 时 $\frac{1}{x-x_0} \to -\infty \implies e^{1/(x-x_0)} \to 0$！天壤之别！）；
4. **反正切跳跃项 $\arctan \frac{1}{x-x_0}$**（右极限 $+\frac{\pi}{2}$，左极限 $-\frac{\pi}{2}$）以及**取整函数 $[x]$**（在整数 $n$ 处右极限为 $n$，左极限为 $n - 1$）。

## 海涅（Heine）归结原理：用数列打穿函数极限

函数极限的局部有界性、局部保号性、夹逼定理和 Cauchy 准则，全都与第 2 讲数列极限一一对应。真正把离散数列与连续函数焊成一体的，是 **Heine（海涅）定理**：

> 设 $f(x)$ 在 $\mathring{U}(x_0, r)$ 内有定义。则 $\lim_{x \to x_0} f(x) = A$ 存在的充分必要条件是：对**任意**一列满足 **$x_n \in \mathring{U}(x_0, r)$（特别注意 $x_n \neq x_0$！）且 $\lim_{n\to\infty} x_n = x_0$** 的数列 $\{x_n\}$，对应的函数值数列都满足 $\lim_{n\to\infty} f(x_n) = A$。

Heine 定理在考场上是双向武器：

- **正向借力（连续帮离散）**：算离散极限时，若把整数 $n$ 换成连续实数 $x$ 能用等价无穷小、泰勒或洛必达算出 $\lim_{x \to 0^+} g(x) = A$，那么取特例 $x_n = \frac{1}{n} \to 0^+$，立刻得到 $\lim_{n\to\infty} g(\frac{1}{n}) = A$。（注意：反过来由单独一列 $\lim_{n\to\infty} f(\frac{1}{n}) = A$ **绝不能**推出 $\lim_{x \to 0^+} f(x) = A$！例如 $f(x) = \sin \frac{\pi}{x}$，取 $x_n = \frac{1}{n}$ 时 $f(x_n) = \sin(n\pi) \equiv 0$，但函数在 $0$ 右侧剧烈振荡没有极限。）
- **逆向证伪（离散杀连续——证函数极限不存在的头号利器）**：只要挑出两列趋于 $x_0$（且不等于 $x_0$）的特殊点列 $\{x_n\}$ 和 $\{y_n\}$，算出来 $\lim f(x_n) \neq \lim f(y_n)$（或者单挑一列使 $f(x_n)$ 发散），就能一剑封喉证出 $\lim_{x \to x_0} f(x)$ 不存在！例如对 $\cos \frac{1}{x}\ (x \to 0)$，取 $x_n = \frac{1}{2n\pi} \to 0$ 得 $f(x_n) \equiv 1$，取 $y_n = \frac{1}{(2n+1)\pi} \to 0$ 得 $f(y_n) \equiv -1$，$1 \neq -1$，故极限不存在。

## 两个重要极限、等价无穷小配阶与幂指函数

整个微积分求极限的计算大厦立在两个重要极限上：

$$
\lim_{x \to 0} \frac{\sin x}{x} = 1, \qquad \lim_{x \to 0} (1 + x)^{\frac{1}{x}} = \lim_{y \to \infty} \left(1 + \frac{1}{y}\right)^y = e.
$$

第一个由单位圆扇形面积不等式 $\sin x < x < \tan x\ (0 < x < \frac{\pi}{2})$ 变形为 $\cos x < \frac{\sin x}{x} < 1$ 夹逼即得；第二个先对正整数证明单调递增数列 $a_n = (1 + \frac{1}{n})^n$ 有上界 $3$ 收敛于 $e$，再用取整夹逼 $[y] \le y < [y] + 1$ 推广到连续实变量 $y \to \pm\infty$。

### 一阶到三阶必背等价无穷小全表

当 $\square \to 0$ 时（广义化：只要框里的整体趋于 $0$ 就能用！），按阶数归类记牢下面三层等价无穷小，做选择填空和分式化简快如闪电：

- **一阶无穷小（$\sim \square$ 家族）**：

$$
\sin \square \sim \tan \square \sim \arcsin \square \sim \arctan \square \sim \ln(1 + \square) \sim e^\square - 1 \sim \square,
$$

$$
a^\square - 1 = e^{\square \ln a} - 1 \sim (\ln a)\,\square, \qquad (1 + \square)^\alpha - 1 \sim \alpha \square\ (\alpha \neq 0).
$$

- **二阶无穷小（$\sim c\square^2$ 家族）**：

$$
1 - \cos \square = 2\sin^2\frac{\square}{2} \sim \frac{1}{2}\square^2, \qquad x - \ln(1 + x) \sim \frac{1}{2}x^2\ (x \to 0).
$$

- **三阶无穷小（一阶相减抵消后的真身，李其玲总结与期中选择题高频考点！）**：当 $x \to 0$ 时，

$$
x - \sin x \sim \frac{1}{6}x^3, \qquad \arcsin x - x \sim \frac{1}{6}x^3,
$$

$$
\tan x - x \sim \frac{1}{3}x^3, \qquad x - \arctan x \sim \frac{1}{3}x^3, \qquad \tan x - \sin x = \tan x(1 - \cos x) \sim \frac{1}{2}x^3.
$$

### 为什么加减法会翻车？安全替换的精确边界

很多同学背过“乘除可以等价代换，加减绝对不行”，但不知道为什么。我们把等价关系 $\alpha \sim \tilde{\alpha}$ 拆开看它的底层定义：$\lim \frac{\alpha}{\tilde{\alpha}} = 1 \iff \alpha = \tilde{\alpha} + o(\tilde{\alpha})$。也就是说，**等价代换本质上是扔掉了比它高阶的小尾巴 $o(\tilde{\alpha})$**。

- 在**整个极限式的乘除因子**中：$\frac{\alpha \cdot \gamma}{\beta} = \frac{\tilde{\alpha}(1 + o(1)) \cdot \gamma}{\tilde{\beta}(1 + o(1))}$，括号里的 $1 + o(1) \to 1$ 永远不会变成 $0$，放心大胆换！
- 在**加减运算 $\alpha - \beta$** 中：写成 $(\tilde{\alpha} - \tilde{\beta}) + o(\tilde{\alpha}) + o(\tilde{\beta})$。
  - **翻车情形**：如果主部恰好抵消（$\tilde{\alpha} = \tilde{\beta}$，即 $\lim \frac{\tilde{\alpha}}{\tilde{\beta}} = 1$），比如 $\tan x - \sin x$ 若都换成 $x - x = 0$，就把真正的三阶主角 $\frac{1}{2}x^3$ 连同小 $o(x)$ 一起误杀了，算出 $\lim_{x\to 0} \frac{\tan x - \sin x}{x^3} = 0$ 的荒唐结果！
  - **安全判据**：如果 $\alpha \sim \tilde{\alpha},\ \beta \sim \tilde{\beta}$，且**两者主部不抵消（$\lim \frac{\tilde{\alpha}}{\tilde{\beta}} \neq 1$）**，那么 $\alpha - \beta \sim \tilde{\alpha} - \tilde{\beta}$ 完全正确！例如 $\tan 2x - \sin x$，前者主部 $2x$，后者主部 $x$，相减主部是 $x \neq 0$，小尾巴 $o(x)$ 翻不起浪，直接得 $\tan 2x - \sin x \sim 2x - x = x$。但考场上写大题，一旦拿不准会不会抵消，最稳妥的做法永远是**往上多写一阶泰勒展开带 $+ o(x^k)$**！

### 幂指函数极限 $u(x)^{v(x)}$ 的三步直通车

只要底数和指数同时含变量 $x$（且 $u(x) > 0$），**严禁把底数先取完极限变成常数 $1$ 再算指数**（参考 2022 秋期中选 3C 的经典错解：把 $1^\infty$ 未定式的底数先算成 $1$ 就丢掉了指数耦合项）！统一走以下三步：

- **第一步（指数化）**：利用恒等式 $u(x)^{v(x)} = \exp\bigl(v(x) \ln u(x)\bigr)$，由于指数函数 $\exp(\cdot)$ 处处连续，极限可以直接钻进指数里：$\lim u^v = \exp\bigl(\lim v(x)\ln u(x)\bigr)$；
- **第二步（拆一用对数等价）**：若是 $1^\infty$ 型（即 $u(x) \to 1, v(x) \to \infty$），立刻拆一用对数等价**：因为 $u(x) - 1 \to 0$，所以

$$
\ln u(x) = \ln\bigl[1 + (u(x) - 1)\bigr] \sim u(x) - 1,
$$

直接转化为算乘积极限 $L = \lim v(x)[u(x) - 1]$；

- **第三步（还原答案）**：原极限等于 $e^L$（若 $L = +\infty$ 则原极限为 $+\infty$；若 $L = -\infty$ 则原极限为 $0$）。

**思考与小练 1**（2021 秋期中 & 2024 秋期中真题融合）：求下列两个极限：

1. $\lim_{x \to 0} \left(\frac{\ln(1 + x)}{x}\right)^{\frac{1}{e^x - 1}}$；
2. 当 $x \to 0$ 时，无穷小量 $\frac{\left(1 + \frac{1}{2}\sin x\right)^x - 1}{\tan x}$ 是 $x$ 的几阶无穷小？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第 1 题当 $x \to 0$ 时底数 $\frac{\ln(1+x)}{x} \to 1$，指数 $\frac{1}{e^x - 1} \to \infty$，标准 $1^\infty$ 型！直接套 $L = \lim v(x)[u(x) - 1]$，注意分子 $\ln(1+x) - x$ 主部抵消了，要用到二阶等价 $-\frac{1}{2}x^2$。第 2 题分子是 $e^{x \ln(1 + \frac{1}{2}\sin x)} - 1$，属于 $e^\square - 1 \sim \square$ 结构，层层剥皮即可看清阶数。

**完整解答**：

**（1）** 原式为 $1^\infty$ 型未定式，改写为 $\exp\left(\lim_{x \to 0} \frac{1}{e^x - 1} \ln \frac{\ln(1+x)}{x}\right)$。因为 $\frac{\ln(1+x)}{x} - 1 \to 0$，利用 $\ln u \sim u - 1$ 及分母因子 $e^x - 1 \sim x$，指数部分的极限为：

$$
L = \lim_{x \to 0} \frac{1}{e^x - 1} \left(\frac{\ln(1 + x)}{x} - 1\right) = \lim_{x \to 0} \frac{\ln(1 + x) - x}{x(e^x - 1)} = \lim_{x \to 0} \frac{-\frac{1}{2}x^2 + o(x^2)}{x \cdot x} = -\frac{1}{2}.
$$

故原极限等于 $e^{-1/2} = \frac{1}{\sqrt{e}}$。

**（2）** 将分子的幂指项改写为指数形式：

$$
\left(1 + \frac{1}{2}\sin x\right)^x - 1 = e^{x \ln\left(1 + \frac{1}{2}\sin x\right)} - 1.
$$

当 $x \to 0$ 时，指数框 $x \ln\left(1 + \frac{1}{2}\sin x\right) \to 0$，故由 $e^\square - 1 \sim \square$、$\ln(1 + \triangle) \sim \triangle$ 及 $\sin x \sim x,\ \tan x \sim x$ 得：

$$
\frac{\left(1 + \frac{1}{2}\sin x\right)^x - 1}{\tan x} \sim \frac{x \ln\left(1 + \frac{1}{2}\sin x\right)}{x} = \ln\left(1 + \frac{1}{2}\sin x\right) \sim \frac{1}{2}\sin x \sim \frac{1}{2}x.
$$

它与 $x^1$ 比值趋于非零常数 $\frac{1}{2}$，因此是 $x$ 的 **$1$ 阶无穷小**。

**易错提醒**：第 2 题千万别忘了分母还有个 $\tan x$ 除掉了分子的一个 $x$！分子本身 $\sim \frac{1}{2}x^2$ 是 2 阶，除以一阶分母 $\tan x$ 后降成了 1 阶，审题看清问的是整个分式还是仅分子。

</details>

## 连续性与间断点精准排雷

函数 $f(x)$ 在点 $x_0$ 处**连续**，浓缩成一句话就是**极限符号能与函数符号交换顺序**：

$$
\lim_{x \to x_0} f(x) = f(x_0) \iff f(x_0^-) = f(x_0^+) = f(x_0).
$$

只要这三条（在 $x_0$ 有定义、双侧极限存在、极限值等于 $f(x_0)$）缺了任何一条，且 $f$ 在 $x_0$ 的某去心邻域内有定义，$x_0$ 就是**间断点**。按**左右极限是否都存在且有限**，所有间断点整齐划一地归入两大类四小种：

- **第一类间断点（左极限 $f(x_0^-)$ 与右极限 $f(x_0^+)$ 都存在且为有限实数！）**：
  1. **可去间断点**：$f(x_0^-) = f(x_0^+) = A$，但 $f(x_0)$ 无定义或 $f(x_0) \neq A$（只要补定义或改定义 $f(x_0) = A$ 就能把洞补平）；
  2. **跳跃间断点**：$f(x_0^-) \neq f(x_0^+)$（图像在此断开错位，差值 $|f(x_0^+) - f(x_0^-)|$ 就是跃度）。
- **第二类间断点（左极限与右极限中至少有一个不存在或为 $\infty$！）**：
  3. **无穷间断点**：至少一侧极限为 $+\infty$ 或 $-\infty$（注意：哪怕一侧极限有限、另一侧为 $\infty$，比如 $e^{1/x}$ 在 $x = 0$ 处左极限为 $0$、右极限为 $+\infty$，依然是第二类无穷间断点，不是跳跃间断点！）；
  4. **振荡间断点**：如 $\sin \frac{1}{x}$ 在 $x = 0$ 处两侧无限次在 $[-1, 1]$ 间震荡。

**思考与小练 2**（2023 秋期中真题）：求函数 $f(x) = \frac{x - 1}{1 - e^{(x - 1)/x}}$ 的全部间断点，并逐一判别其类型。（提示：找间断点先盯住**所有使分母为零或子表达式无意义的点**，别漏掉指数分母上的 $x = 0$！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：初等函数在定义域内处处连续，间断点只可能出现在无定义点：① 指数 $\frac{x-1}{x}$ 的分母为零给出 $x = 0$；② 总分母 $1 - e^{(x-1)/x} = 0 \iff \frac{x-1}{x} = 0$ 给出 $x = 1$。在 $x = 0$ 处指数为 $\frac{x-1}{x} = 1 - \frac{1}{x}$，含 $\frac{1}{x}$ 必分左右极限！在 $x = 1$ 处是 $\frac{0}{0}$ 型，等价无穷小秒杀。

**完整解答**：函数在 $x = 0$ 和 $x = 1$ 两点无定义，其余点均为初等函数的定义域内点，处处连续。

**（1）考察 $x = 0$（必须分左右极限）**：

- 当 $x \to 0^+$ 时，$\frac{x - 1}{x} = 1 - \frac{1}{x} \to -\infty$，于是 $e^{(x-1)/x} \to 0$，得右极限

$$
\lim_{x \to 0^+} \frac{x - 1}{1 - e^{(x - 1)/x}} = \frac{0 - 1}{1 - 0} = -1;
$$

- 当 $x \to 0^-$ 时，$\frac{x - 1}{x} = 1 - \frac{1}{x} \to +\infty$，于是 $e^{(x-1)/x} \to +\infty$，分母趋于 $-\infty$ 而分子趋于 $-1$，得左极限

$$
\lim_{x \to 0^-} \frac{x - 1}{1 - e^{(x - 1)/x}} = 0.
$$

左右极限均存在有限但不相等（$-1 \neq 0$），故 **$x = 0$ 是第一类跳跃间断点**。

**（2）考察 $x = 1$**：当 $x \to 1$ 时，$\frac{x - 1}{x} \to 0$，利用 $1 - e^\square \sim -\square$，得

$$
\lim_{x \to 1} \frac{x - 1}{1 - e^{(x - 1)/x}} = \lim_{x \to 1} \frac{x - 1}{-\dfrac{x - 1}{x}} = \lim_{x \to 1} (-x) = -1.
$$

双侧极限存在有限（等于 $-1$），故 **$x = 1$ 是第一类可去间断点**。

**易错提醒**：在 $x \to 0^-$ 时看到 $e^{(x-1)/x} \to +\infty$，千万别脱口而出说“$x=0$ 是无穷间断点”！那个 $+\infty$ 躺在大分数的**分母**里，$-1$ 除以 $-\infty$ 算出来是规规矩矩的有限数 $0$！

</details>

## 闭区间连续函数的性质与加权介值套路

一旦函数 $f(x)$ 戴上了“在**有限闭区间 $[a, b]$** 上**连续**”这顶金钟罩（记作 $f \in C[a, b]$），立刻解锁四条全局硬核性质：

1. **有界性定理**：存在 $K > 0$，使 $\forall x \in [a, b],\ |f(x)| \le K$。（开区间反例：$f(x) = \frac{1}{x}$ 在 $(0, 1)$ 连续却无界。）
2. **最值定理（Weierstrass）**：必存在 $x_{\min}, x_{\max} \in [a, b]$，使 $f(x_{\min}) = \min_{[a,b]} f,\ f(x_{\max}) = \max_{[a,b]} f$。（开区间反例：$f(x) = x$ 在 $(0, 1)$ 有界，却既取不到最大值 $1$ 也取不到最小值 $0$。）
3. **零点存在定理与介值定理**：
   - 若 $f(a) \cdot f(b) < 0$（两端异号），则至少存在一点 $\xi \in (a, b)$ 使 $f(\xi) = 0$；
   - 对介于最小值 $m$ 与最大值 $M$ 之间的**任意**实数 $\mu \in [m, M]$，必存在 $\xi \in [a, b]$ 使 $f(\xi) = \mu$（连绵不断的山脉从最低谷爬到最高峰，中间每一米海拔都至少踩过一次）。
4. **Cantor 定理**：$f(x)$ 在 $[a, b]$ 上必**一致连续**。

### 真题高频题型：两类必会证明模板

- **模板一：正系数加权和找中点**（如 2025 秋期中真题：$f \in C[0, 2]$，$f(0) + 2f(1) + 3f(2) = 12$，证 $\exists c \in [0, 2],\ f(c) = 2$）。
  只要系数全正（$c_i > 0$），设 $m, M$ 为 $f$ 在闭区间上的最小值与最大值，则 $m \le f(x_i) \le M$，乘正系数相加再除以系数总和 $C = \sum c_i$：

$$
m \le \frac{c_1 f(x_1) + c_2 f(x_2) + \cdots + c_k f(x_k)}{c_1 + c_2 + \cdots + c_k} \le M.
$$

题中 $\frac{f(0) + 2f(1) + 3f(2)}{1 + 2 + 3} = \frac{12}{6} = 2 \in [m, M]$，由介值定理一行证得 $\exists c \in [0, 2],\ f(c) = 2$！（注意：若要求证 $c$ 落在**开区间 $(0, 2)$** 内，只需讨论 $m = M = 2$ 恒等于 $2$，或 $m < M$ 时等号不可能同时在两端取满即可。）

- **模板二：开区间/无穷区间“远端收敛 + 中段闭区间”拼全局有界**（2024 秋期中真题四）：
  已知 $f \in C(-\infty, +\infty)$，且 $\lim_{x\to -\infty} f(x) = A,\ \lim_{x\to +\infty} f(x) = B$ 均有限，证 $f$ 在 $\mathbb{R}$ 上有界。
  套路极其干脆：取特定精度 $\varepsilon = 1$！由 $x \to +\infty$ 极限定义，存在 $X_1 > 0$，当 $x > X_1$ 时 $|f(x)| < |B| + 1$；由 $x \to -\infty$ 极限定义，存在 $X_2 > 0$，当 $x < -X_2$ 时 $|f(x)| < |A| + 1$。取 $X = \max\{X_1, X_2\}$，中间剩下的**有限闭区间 $[-X, X]$** 上 $f$ 连续，由闭区间有界性定理存在 $M_0$ 使 $|f(x)| \le M_0$。最后令 $M = \max\{|A|+1, |B|+1, M_0\}$，三段合体覆盖整个 $\mathbb{R}$！（同理，若 $f$ 在有限开区间 $(a, b)$ 连续且两端单侧极限 $f(a^+), f(b^-)$ 均存在有限，补定义端点后直接变成闭区间连续函数，必在 $(a, b)$ 上有界且一致连续！）

## 一致连续：一把尺子量遍全区间

为什么“在区间 $I$ 上每一点都连续”还不叫“一致连续”？我们拿 $f(x) = \frac{1}{x}$ 在开区间 $I = (0, 1)$ 上算一笔实在账。

固定精度 $\varepsilon = 0.1$。在 $x_0 = 0.5$ 附近，曲线斜率是 $-4$，横坐标偏移 $\delta \approx 0.02$ 就能保证纵坐标误差小于 $0.1$；可一旦往左走到 $x_0 = 0.01$ 附近，曲线几乎垂直竖起来（斜率飙升到 $-10000$），横坐标哪怕只动 $0.0001$，函数值就从 $100$ 掉到了 $99$，差了整整 $1$！越往 $0$ 靠，你手里的横坐标尺子 $\delta(x_0, \varepsilon)$ 就被迫缩得越短，**在整个 $(0, 1)$ 上根本交不出一把所有位置通用的正数尺子 $\delta(\varepsilon) > 0$**。

把两个定义的量词摆在一起对比，高低立判：

- **区间 $I$ 上逐点连续**：$\forall \varepsilon > 0,\ \mathbf{\forall x_0 \in I,\ \exists \delta(x_0, \varepsilon) > 0},\ \forall x \in I:\ |x - x_0| < \delta \implies |f(x) - f(x_0)| < \varepsilon$（尺子 $\delta$ 看人下菜碟，允许依赖位置 $x_0$）；
- **区间 $I$ 上一致连续**：$\forall \varepsilon > 0,\ \mathbf{\exists \delta(\varepsilon) > 0,\ \forall x_1, x_2 \in I}:\ |x_1 - x_2| < \delta \implies |f(x_1) - f(x_2)| < \varepsilon$（一把公共尺子 $\delta$ 只看 $\varepsilon$，在区间任何角落随便抓两点，只要距离小于 $\delta$，函数差必小于 $\varepsilon$）。

### 考场实战：证明 vs 否定一致连续的完整武器库

北航期中卷几乎年年有一道一致连续证明题，对号入座选下面这四招，十拿九稳：

#### 1. 证有限区间一致连续（延拓 Cantor 法）

- 闭区间 $[a, b]$ 上连续 $\implies$ 直接引用 **Cantor 定理**得一致连续；
- **有限开区间 $(a, b)$ 上连续的函数，在 $(a, b)$ 上一致连续 $\iff$ 左右端点极限 $\lim_{x\to a^+} f(x)$ 与 $\lim_{x\to b^-} f(x)$ 都存在且有限**！证明时只需令 $\tilde{f}(x)$ 在 $(a,b)$ 等于 $f(x)$，补定义 $\tilde{f}(a) = f(a^+),\ \tilde{f}(b) = f(b^-)$，则 $\tilde{f} \in C[a, b]$，由 Cantor 定理知 $\tilde{f}$ 在 $[a,b]$ 一致连续，限制回子集 $(a,b)$ 自然一致连续！

#### 2. 证任意区间一致连续（导数有界 / Lipschitz 法）

若 $f(x)$ 在区间 $I$（无论开闭、无论有限还是无穷！）上可导，且**导函数有界 $|f'(x)| \le M$**，则对任意 $x_1, x_2 \in I$，由下一章的 Lagrange 中值定理有

$$
|f(x_1) - f(x_2)| = |f'(\xi)| \cdot |x_1 - x_2| \le M |x_1 - x_2|.
$$

任给 $\varepsilon > 0$，直接取公共尺子 $\delta = \frac{\varepsilon}{M + 1} > 0$，两行搞定！（例如 $\sin x, \cos x, \arctan x, \sqrt{1 + x^2}$ 在整个 $\mathbb{R}$ 上导数绝对值都不超过 $1$，全都在 $\mathbb{R}$ 上一致连续；$\sqrt{x}$ 在 $[1, +\infty)$ 上导数 $\le \frac{1}{2}$ 一致连续，在 $[0, 1]$ 上用 Cantor 也一致连续，拼起来在 $[0, +\infty)$ 一致连续！）

#### 3. 证无穷区间 $(a, +\infty)$ 一致连续（截尾拼接法）

若 $f$ 在 $[a, +\infty)$ 连续且 $\lim_{x \to +\infty} f(x) = A$（有限），则 $f$ 在 $[a, +\infty)$ 上必一致连续！怎么拼？

- 先处理尾巴：任给 $\varepsilon > 0$，由极限定义（或 Cauchy 准则）存在 $X > a$，当 $x_1, x_2 \ge X$ 时，$|f(x_1) - f(x_2)| \le |f(x_1) - A| + |f(x_2) - A| < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon$（连距离都不挑！）；
- 再多盖一截重叠缓冲带：在有限闭区间 $[a, X + 1]$ 上 $f$ 连续，由 Cantor 定理存在 $\delta_1 > 0$，使 $[a, X+1]$ 内距离小于 $\delta_1$ 的两点函数差小于 $\varepsilon$；
- 取 $\delta = \min\{\delta_1, 1\} > 0$！这样只要 $|x_1 - x_2| < \delta \le 1$，两点**不可能**一个小于 $X$、另一个大于 $X + 1$，必定同时落在 $[a, X+1]$ 内或者同时落在 $[X, +\infty)$ 内，两边全稳！（这个缓冲带 $X + 1$ 技巧干净利落，比在分界点 $X$ 硬拆 $\frac{\varepsilon}{2}$ 还省事。）

#### 4. 否定一致连续（双点列爆破法）

把一致连续的定义取反，只要构造区间 $I$ 内的两列点 $\{x_n\}, \{y_n\}$，满足：

$$
\lim_{n\to\infty} |x_n - y_n| = 0, \qquad \text{但 } |f(x_n) - f(y_n)| \ge \varepsilon_0 > 0,
$$

就铁证如山推翻了一致连续！例如证 $y = \ln x$ 在 $(0, 1)$ 内不一致连续（2023 秋期中真题二(5)）：取 $x_n = \frac{1}{n},\ y_n = \frac{1}{2n}\ (n \ge 2)$，显然两者都在 $(0, 1)$ 内，且距离 $|x_n - y_n| = \frac{1}{2n} \to 0$；但函数值之差 $|\ln x_n - \ln y_n| = \ln 2 > 0$ 纹丝不动，故不一致连续！

**思考与小练 3**（2022 秋期中真题 & 经典反例对比）：

1. 证明函数 $f(x) = \frac{\sin x}{x}$ 在开区间 $(0, +\infty)$ 上一致连续；
2. 有人认为：“只要函数 $g(x)$ 在 $(0, +\infty)$ 上连续且**有界**，它就一定在 $(0, +\infty)$ 上一致连续。”请用 $g(x) = \sin(x^2)$ 判断该说法是否正确，并给出严格证明。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第 1 题有两个无懈可击的证法——方法 A（延拓 + 截尾拼接）：$x \to 0^+$ 极限为 $1$（可补齐左端点 $0$），$x \to +\infty$ 极限为 $0$（无穷远收敛），套上面的缓冲带拼接法；方法 B（导数有界，如果你已经熟悉导数）：$f'(x) = \frac{x\cos x - \sin x}{x^2}$ 在 $0^+$ 极限为 $0$、在 $+\infty$ 极限为 $0$，导数全区间有界！下面写出完全不超纲第 3 章知识的方法 A。第 2 题 $\sin(x^2)$ 虽然被关在 $[-1, 1]$ 里有界，但随着 $x \to +\infty$ 振荡频率越来越密，相邻波峰与零点的横坐标间距 $\to 0$，是不一致连续的经典反例！

**完整解答**：

**（1）证明 $f(x) = \frac{\sin x}{x}$ 在 $(0, +\infty)$ 上一致连续**：补充定义 $\tilde{f}(x) = \begin{cases} \dfrac{\sin x}{x}, & x > 0, \\ 1, & x = 0. \end{cases}$ 由 $\lim_{x\to 0^+} \frac{\sin x}{x} = 1 = \tilde{f}(0)$ 知 $\tilde{f}(x)$ 在 $[0, +\infty)$ 上处处连续。

任给 $\varepsilon > 0$：

- 因为 $\lim_{x\to +\infty} \tilde{f}(x) = \lim_{x\to +\infty} \frac{\sin x}{x} = 0$，对 $\frac{\varepsilon}{2} > 0$，存在 $X > 0$，使得当 $x \ge X$ 时有 $|\tilde{f}(x)| < \frac{\varepsilon}{2}$。于是对任意 $x_1, x_2 \ge X$，恒有

$$
|\tilde{f}(x_1) - \tilde{f}(x_2)| \le |\tilde{f}(x_1)| + |\tilde{f}(x_2)| < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon.
$$

- 在有限闭区间 $[0, X + 1]$ 上，$\tilde{f}(x)$ 连续，由 Cantor 定理知它在 $[0, X + 1]$ 上一致连续：对上述 $\varepsilon > 0$，存在 $\delta_1 > 0$，使对任意 $x_1, x_2 \in [0, X + 1]$，当 $|x_1 - x_2| < \delta_1$ 时有 $|\tilde{f}(x_1) - \tilde{f}(x_2)| < \varepsilon$。
- 取 $\delta = \min\{\delta_1, 1\} > 0$。对任意 $x_1, x_2 \in (0, +\infty)$，只要 $|x_1 - x_2| < \delta$：若两者至少有一个 $\le X$，则另一个必 $< X + \delta \le X + 1$，从而 $x_1, x_2 \in [0, X + 1]$，得 $|f(x_1) - f(x_2)| < \varepsilon$；否则两者均 $> X$，同样有 $|f(x_1) - f(x_2)| < \varepsilon$。故 $f(x)$ 在 $(0, +\infty)$ 上一致连续。

**（2）该说法错误**：$g(x) = \sin(x^2)$ 在 $(0, +\infty)$ 上连续且有界（$|g(x)| \le 1$），但它**不一致连续**。 取点列 $x_n = \sqrt{2n\pi + \frac{\pi}{2}},\ y_n = \sqrt{2n\pi}\ (n \in \mathbb{N}^*)$，显然 $x_n, y_n \in (0, +\infty)$。计算两点距离（分子有理化）：

$$
|x_n - y_n| = \sqrt{2n\pi + \frac{\pi}{2}} - \sqrt{2n\pi} = \frac{\dfrac{\pi}{2}}{\sqrt{2n\pi + \frac{\pi}{2}} + \sqrt{2n\pi}} \to 0 \quad (n \to \infty).
$$

然而对应的函数值之差为

$$
|g(x_n) - g(y_n)| = \left|\sin\left(2n\pi + \frac{\pi}{2}\right) - \sin(2n\pi)\right| = |1 - 0| = 1 \ge 1 > 0.
$$

这与一致连续的定义矛盾，故 $g(x) = \sin(x^2)$ 在 $(0, +\infty)$ 上不一致连续。

**易错提醒**：对比这两个例子就能彻底顿悟：函数在无穷远处有界不顶用，但如果**极限存在**（像 $\frac{\sin x}{x} \to 0$，振荡幅度被压扁了），无穷远尾巴就一定驯服；而 $\sin(x^2)$ 振幅不衰减、波长却越挤越窄，斜率 $2x\cos(x^2)$ 无界飙升，一致连续就被破坏了。同样要注意：**导数无界也不一定破坏一致连续**！例如 $y = \sqrt{x}$ 在 $(0, 1)$ 上导数 $\frac{1}{2\sqrt{x}} \to +\infty$ 无界，但因为它两端极限 $0$ 和 $1$ 都有限，照样在 $(0, 1)$ 上一致连续（导数有界只是充分条件，不是必要条件）。

</details>
