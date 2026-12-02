---
title: "一维搜索：黄金分割、Newton 与三次插值"
description: "证明精确一维搜索映射的闭性，从对称等比点复用推导 0.618 法与 Fibonacci 法，掌握一维 Newton、三次插值及 Armijo-Wolfe 非精确准则"
date: 2026-08-24
updated: 2026-12-03
tags: ["数学"]
---

## 把高维下山切成一串“沿直线找最低点”的一元子问题

几乎所有高维优化算法在定好当前搜索方向 $d^{(k)} \ne 0$ 后，都要立刻面对同一个一元子问题——沿着射线 $x = x^{(k)} + \lambda d^{(k)}$（$\lambda \ge 0$）走多远最划算：

$$
\min_{\lambda \ge 0} \varphi(\lambda) = f\big(x^{(k)} + \lambda d^{(k)}\big)
$$

这个求步长 $\lambda_k$ 的过程就叫**一维搜索（Line Search，又称线搜索）**。

上一讲我们刚学完 Zangwill 全局收敛定理：要想让复合算法 $A = M \circ D$ 全局收敛，一维搜索映射 $M(x, d) = \{y \mid y = x + \bar{\lambda} d,\ \varphi(\bar{\lambda}) = \min_{\lambda \ge 0} \varphi(\lambda)\}$ 本身首先得是个**闭映射**！我们先用 5 行推完陆玫课件第 9 章开篇这个漂亮的**精确一维搜索闭性定理**，给后续算法吃下一颗定心丸：

### 定理：精确一维搜索映射 $M(x, d)$ 的闭性

设 $f: \mathbb{R}^n \to \mathbb{R}$ 连续，且极限方向 **$d \ne 0$**，则映射 $M$ 在 $(x, d)$ 处是**闭的**。

**证明**：设点列 $(x^{(k)}, d^{(k)}) \to (x, d)$，且后继点 $y^{(k)} \in M(x^{(k)}, d^{(k)})$ 收敛于 $y^{(k)} \to y$。要证 $y \in M(x, d)$：

1. 对每个 $k$，存在最优步长 $\lambda_k \ge 0$ 使 $y^{(k)} = x^{(k)} + \lambda_k d^{(k)}$。因为 **$d \ne 0$**，当 $k$ 充分大时 $\lVert d^{(k)} \rVert > \dfrac{1}{2}\lVert d \rVert > 0$，两边取范数得：

   $$
   \lambda_k = \frac{\lVert y^{(k)} - x^{(k)} \rVert}{\lVert d^{(k)} \rVert} \xrightarrow{k \to \infty} \frac{\lVert y - x \rVert}{\lVert d \rVert} = \bar{\lambda} \ge 0
   $$

2. 在 $y^{(k)} = x^{(k)} + \lambda_k d^{(k)}$ 中令 $k \to \infty$，得 $y = x + \bar{\lambda} d$。
3. 由 $y^{(k)} \in M(x^{(k)}, d^{(k)})$ 的最优性定义，对**任意固定的测试步长 $\lambda \ge 0$**，每个 $k$ 都有 $f(y^{(k)}) \le f(x^{(k)} + \lambda d^{(k)})$。因为 $f$ 连续，令 $k \to \infty$ 取极限即得对一切 $\lambda \ge 0$ 有 **$f(y) = f(x + \bar{\lambda} d) \le f(x + \lambda d)$**，故 $y \in M(x, d)$！

（注意看第 1 步为什么死死要求 **$d \ne 0$**！如果方向序列 $d^{(k)} \to 0$，分母趋于 $0$ 会导致步长 $\lambda_k$ 失控发散！）

具体怎么在计算机里算出这个极小点？如果 $\varphi(\lambda)$ 是个简单二次多项式（期末填空题最常考！），直接求导 $\varphi'(\lambda) = 0$ 一秒解出解析解；可如果 $\varphi(\lambda) = e^{-\lambda} + \lambda^2$ 甚至连导数都算不出来呢？这就衍生出两条实战路线：**区间试探缩减法（0.618 法与 Fibonacci 法）**和**局部曲线逼近法（一维 Newton 法与三次插值法）**。

## 单峰函数与 0.618 法（黄金分割法）：为什么偏偏是 $0.618$

### 单峰区间与两点消去原理

在使用试探法之前，通常先用简单的“进退法（加步探索）”找到三个点 $\lambda_1 < \lambda_2 < \lambda_3$ 满足**“两头高、中间低”** $\varphi(\lambda_1) > \varphi(\lambda_2) < \varphi(\lambda_3)$，从而框出一个包含极小点的闭区间 $[a, b]$。

**定义（单峰函数 Unimodal Function）**：称一元函数 $\varphi(x)$ 在 $[a, b]$ 上是**单峰**的，是指存在唯一的极小点 $x^* \in [a, b]$，使得在 $x^*$ 左侧严格单调递减（对 $a \le x_1 < x_2 \le x^*$ 有 $\varphi(x_1) > \varphi(x_2)$），在 $x^*$ 右侧严格单调递增（对 $x^* \le x_1 < x_2 \le b$ 有 $\varphi(x_1) < \varphi(x_2)$）。（注意：**单峰函数甚至不需要连续或可微**！折线 V 字谷也是单峰函数。）

为什么单峰区间里要算**两个**内点 $\lambda < \mu$（$a < \lambda < \mu < b$）才能砍区间，只算中点一个点不行？试想你只算了中点 $\varphi(\tfrac{a+b}{2})$，你根本不知道极小点在它左边还是右边！而只要算出两个内点的函数值一比大小，由单调性立刻砍掉一截绝不含 $x^*$ 的废区间：

- **若 $\varphi(\lambda) > \varphi(\mu)$**：左边比右边高，极小点 $x^*$ 绝不可能在 $[a, \lambda)$ 里（否则在 $\lambda < \mu$ 上应该递增 $\varphi(\lambda) < \varphi(\mu)$，矛盾！），直接砍掉左头，保留新区间 **$[a_{\text{new}}, b_{\text{new}}] = [\lambda, b]$**！
- **若 $\varphi(\lambda) \le \varphi(\mu)$**：同理极小点绝不在 $(\mu, b]$ 里，直接砍掉右头，保留新区间 **$[a_{\text{new}}, b_{\text{new}}] = [a, \mu]$**！

### 完整推导黄金比例 $\alpha = \dfrac{\sqrt{5}-1}{2} \approx 0.618$

假设第 $k$ 轮当前区间为 $[a_k, b_k]$，我们在里面挑两个试探点 $a_k < \lambda_k < \mu_k < b_k$。如果我们傻乎乎地随便挑两个点，下一轮进到新区间 $[a_{k+1}, b_{k+1}]$ 时又要重新算两个新内点的函数值（每轮调 $2$ 次函数，太浪费！）。

怎么设计位置比例，才能同时满足下面**三条苛刻愿望**？

1. **左右对称**：$b_k - \mu_k = \lambda_k - a_k$（无论砍左边还是砍右边，剩下的区间一样长，公平对待！）；
2. **每步固定压缩比 $\alpha \in (0.5, 1)$**：$b_{k+1} - a_{k+1} = \alpha (b_k - a_k)$；
3. **老点完美复用（每轮只算 1 次新函数值！）**：留在新区间里的那个老试探点，**不偏不倚正好落在下一轮的一个新试探点位置上**！

我们两行代数就把这个神奇常数解出来：

- 由愿望 1 和愿望 2，无论砍左留 $[\lambda_k, b_k]$（长 $b_k - \lambda_k = \alpha(b_k - a_k)$）还是砍右留 $[a_k, \mu_k]$（长 $\mu_k - a_k = \alpha(b_k - a_k)$），两试探点公式必然是：

$$
\lambda_k = a_k + (1 - \alpha)(b_k - a_k), \qquad \mu_k = a_k + \alpha(b_k - a_k)
$$

- 现在看愿望 3：假如本轮 $\varphi(\lambda_k) \le \varphi(\mu_k)$，新区间变为 $[a_{k+1}, b_{k+1}] = [a_k, \mu_k]$，老点 $\lambda_k$ 还留在里面！在下一轮区间 $[a_k, \mu_k]$ 中，右试探点的位置应该是：

$$
\mu_{k+1} = a_{k+1} + \alpha(b_{k+1} - a_{k+1}) = a_k + \alpha(\mu_k - a_k) = a_k + \alpha^2 (b_k - a_k)
$$

要想让老点直接变新点 **$\mu_{k+1} = \lambda_k$**（省掉重算 $\varphi(\mu_{k+1})$！），对比两式的系数，当场逼出黄金分割方程：

$$
\alpha^2 = 1 - \alpha \implies \alpha^2 + \alpha - 1 = 0 \implies \alpha = \frac{\sqrt{5} - 1}{2} \approx 0.618034, \qquad 1 - \alpha \approx 0.382
$$

（同理若砍左留 $[\lambda_k, b_k]$，同样由 $\alpha^2 = 1 - \alpha$ 自动保证 $\lambda_{k+1} = \mu_k$！）

这就是 **0.618 法**的全部精髓：**除了第 1 步需要算 $\varphi(\lambda_1), \varphi(\mu_1)$ 共 $2$ 次函数值，此后每缩一次区间（长度乘以 $0.618$）永远只需要算 $1$ 次新函数值**！算满 $n$ 次函数值后，区间长度缩小为初始长度的 **$(0.618)^{n-1}$** 倍。当 $b_k - a_k \le L$（目标精度）时停机，取区间中点 $\dfrac{a_k + b_k}{2}$ 作为近似极小点。

### Fibonacci 法（斐波那契法）：固定求值次数 $n$ 下的理论极限

如果实验测试代价极贵，老板死命令“最多只准测 $n$ 次函数值”，能不能比 $(0.618)^{n-1}$ 缩得更短一点点？可以！这就是允许每一步比例动态微调的 **Fibonacci 法**。定义斐波那契数列：

$$
F_0 = F_1 = 1, \qquad F_m = F_{m-1} + F_{m-2} \quad (m \ge 2) \implies 1, 1, 2, 3, 5, 8, 13, 21, \dots
$$

给定初始区间 $[a_1, b_1]$ 和要求缩短到的最大精度 $L$，先由 **$F_n \ge \dfrac{b_1 - a_1}{L}$** 确定最少需要的函数求值总次数 $n$。在第 $k$ 轮（$k = 1, 2, \dots, n-2$）取对称试探点：

$$
\lambda_k = a_k + \frac{F_{n-1-k}}{F_{n+1-k}} (b_k - a_k), \qquad \mu_k = a_k + \frac{F_{n-k}}{F_{n+1-k}} (b_k - a_k)
$$

由 $F_{n-1-k} + F_{n-k} = F_{n+1-k}$ 知两点完美对称且同样每步完美复用老点！唯独到了**最后一步（第 $n-1$ 轮）**，$dfrac{F_1}{F_2} = \dfrac{1}{2}$ 使 $\lambda_{n-1}$ 与 $\mu_{n-1}$ 重合在了中点！为了能比大小砍最后一刀，只需将 $\mu_{n-1}$ 往右轻轻拨开一个极小正数 $\varepsilon$（即 $\mu_{n-1} = \lambda_{n-1} + \varepsilon$），算完最后一次函数值后，最终区间长度缩至约 **$\dfrac{1}{F_n}(b_1 - a_1)$**（在所有只用函数值的单峰搜索算法里，这是信息论证明的绝对最优下界！）。

## 局部曲线插值法：一维 Newton 法与三次插值法

如果函数 $\varphi(x)$ 光滑可微，只比大小扔掉了宝贵的斜率和曲率信息（0.618 法仅以收敛比 $0.618$ 线性收敛）。利用导数做局部多项式逼近能把速度拉升到超线性甚至二阶！

### 一维 Newton 法（二阶泰勒抛物线逼近）

在当前点 $x^{(k)}$ 处做二阶泰勒展开 $\varphi(x) \approx \varphi(x^{(k)}) + \varphi'(x^{(k)})(x - x^{(k)}) + \dfrac{1}{2}\varphi''(x^{(k)})(x - x^{(k)})^2$，求这条近似抛物线的驻点（等同于对导方程 $\varphi'(x) = 0$ 用求根牛顿法），当 $\varphi''(x^{(k)}) \ne 0$ 时得迭代公式：

$$
x^{(k+1)} = x^{(k)} - \frac{\varphi'(x^{(k)})}{\varphi''(x^{(k)})}
$$

- **优点**：在单根极小点附近（$\varphi'(x^*) = 0,\ \varphi''(x^*) > 0,\ \varphi \in C^3$）具有飞快的**二阶收敛速度**！
- **致命弱点（初值敏感与极大点吸引）**：
  1. 若某步 $\varphi''(x^{(k)}) < 0$（开口向下），牛顿步反而是在冲向**局部极大点**！
  2. 就算处处严格凸 $\varphi''(x) > 0$，初值远了照样可能发散！看陆玫课件经典反例 $\varphi(x) = \int_0^x \arctan t\,dt$（唯一极小点 $x^* = 0$，$\varphi'(x) = \arctan x$，$\varphi''(x) = \dfrac{1}{1+x^2} > 0$）：当取 $x^{(1)} = 1$ 时飞快收敛到 $0$；但当取 $x^{(1)} = 2$（只要 $\lvert x^{(1)} \rvert > 1.3917$）时，$\lvert x^{(k+1)} \rvert = \lvert x^{(k)} - (1+(x^{(k)})^2)\arctan x^{(k)} \rvert$ 每一步绝对值反而越跳越大，直接震荡发散到 $\pm\infty$！

### 三次插值法（Hermite 两点四条件拟合法）

不想算二阶导数 $\varphi''$，怎么既有高阶速度又稳稳锁在区间里？先框出区间端点 $x_1 < x_2$ 满足**左降右升** $\varphi'(x_1) < 0$ 且 $\varphi'(x_2) > 0$（介值定理保证中间必有极小点！）。
利用两个端点的函数值 $\varphi(x_1), \varphi(x_2)$ 和一阶导数值 $\varphi'(x_1), \varphi'(x_2)$ **共 4 个已知量**，唯一拟合一条三次多项式 $P_3(x) = a(x - x_1)^3 + b(x - x_1)^2 + c(x - x_1) + d$，解出满足 $P'_3(\bar{x}) = 0$ 且 $P''_3(\bar{x}) > 0$ 的唯一区间内极小点公式（课件标准写法）：

$$
\begin{aligned}
s &= \frac{3[\varphi(x_2) - \varphi(x_1)]}{x_2 - x_1}, \qquad z = s - \varphi'(x_1) - \varphi'(x_2), \qquad w = \sqrt{z^2 - \varphi'(x_1)\varphi'(x_2)} \\[4pt]
\bar{x} &= x_1 + (x_2 - x_1) \left( 1 - \frac{\varphi'(x_2) + w + z}{\varphi'(x_2) - \varphi'(x_1) + 2w} \right)
\end{aligned}
$$

算出 $\varphi'(\bar{x})$ 后，若 $\varphi'(\bar{x}) < 0$ 就用 $\bar{x}$ 替换左端点 $x_1$，若 $\varphi'(\bar{x}) > 0$ 就替换右端点 $x_2$，兼具区间的安全保底与超线性收敛速度！

## 非精确一维搜索：Armijo-Goldstein 与 Wolfe-Powell 准则

在训练神经网络或解千维非线性优化时，如果在每一步方向 $d^{(k)}$ 上都花十几次函数求值去做精确 0.618 搜索，95% 的算力都被浪费在了半山腰的过渡步上！现代优化实战几乎清一色采用**非精确一维搜索（Inexact Line Search）**——只要步长 $\lambda > 0$ “降得够实在，且步子没缩成苍蝇腿”，试一两次立刻收工迈向下一轮！

但千万不能只要求简单下降 $\varphi(\lambda) < \varphi(0)$（上一讲刚看过，只要求下降会被小碎步或擦边步卡死在半山腰！）。设当前下降方向满足初始斜率 $\varphi'(0) = \nabla f(x^{(k)})^T d^{(k)} < 0$，给定两个常数 $0 < c_1 < c_2 < 1$（通常取 $c_1 = 10^{-4},\ c_2 = 0.9$）：

1. **防步子迈太大越过谷底（Armijo 充分下降准则）**：要求函数值必须落入初始切线折减 $c_1$ 倍的直线下方：

   $$
   \varphi(\lambda) \le \varphi(0) + c_1 \lambda \varphi'(0) \qquad \Big(\text{即 } f(x^{(k)} + \lambda d^{(k)}) \le f(x^{(k)}) + c_1 \lambda \nabla f(x^{(k)})^T d^{(k)}\Big)
   $$

2. **防步子缩太小停在原地（二选一搭配 Armijo 使用）**：
   - **搭配 A（Armijo-Goldstein 准则）**：再用一条折减更多的切线（$c_2 \in (c_1, 1)$，通常取 $c_2 = 1 - c_1$）从下方托住函数值，不许 $\lambda$ 贴近 $0$：

     $$
     \varphi(\lambda) \ge \varphi(0) + c_2 \lambda \varphi'(0)
     $$

   - **搭配 B（Wolfe-Powell 准则，第 19 讲拟牛顿法的救命搭档！）**：不卡函数值下界，而是直接要求新点处的斜率比出发点平缓（负得更少）：

     $$
     \varphi'(\lambda) \ge c_2 \varphi'(0) \qquad \Big(\text{即 } \nabla f(x^{(k)} + \lambda d^{(k)})^T d^{(k)} \ge c_2 \nabla f(x^{(k)})^T d^{(k)}\Big)
     $$

   （提前剧透为什么第 19 讲 DFP / BFGS 拟牛顿法死心塌地爱用 Wolfe 准则：把上式两边减掉 $\nabla f(x^{(k)})^T d^{(k)}$ 再乘正数 $\lambda$，当场推出拟牛顿矩阵保持正定性梦寐以求的曲率条件 **$(q^{(k)})^T p^{(k)} \ge (1 - c_2) (-\lambda \varphi'(0)) > 0$**！）

**思考与小练 1**：（北航第 9 章作业第 1 题原题）分别用 **0.618 法**和 **Fibonacci 法**求解一维问题 $\min\ \varphi(x) = e^{-x} + x^2$，初始单峰区间为 $[0, 1]$，要求最终区间长度 $L \le 0.2$（计算保留 3 位小数，完整列出每一步的试探点与复用过程）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先验证 $0.618^3 \approx 0.236 > 0.2,\ 0.618^4 \approx 0.146 \le 0.2$ 知 0.618 法需缩 4 轮（共算 5 次函数值）；再看斐波那契数列 $F_0=1, F_1=1, F_2=2, F_3=3, F_4=5 \ge 1/0.2 = 5$，Fibonacci 法仅需 $n=4$ 次函数求值即可压进 $0.2$！

**完整解答**：

**一、0.618 法迭代步骤**：

- 第 1 轮：$[a_1, b_1] = [0, 1]$，$\lambda_1 = 0.382,\ \mu_1 = 0.618$。算得 $\varphi(0.382) = e^{-0.382} + 0.382^2 \approx 0.8284$，$\varphi(0.618) = e^{-0.618} + 0.618^2 \approx 0.9208$。
  因 $\varphi(\lambda_1) < \varphi(\mu_1)$，砍右留 $[a_2, b_2] = [0, 0.618]$（长 $0.618 > 0.2$），**复用 $\mu_2 = \lambda_1 = 0.382$**。
- 第 2 轮：只算新左点 $\lambda_2 = 0 + 0.382(0.618) \approx 0.236$，$\varphi(0.236) \approx 0.8455 > \varphi(0.382) = 0.8284$。
  因 $\varphi(\lambda_2) > \varphi(\mu_2)$，砍左留 $[a_3, b_3] = [0.236, 0.618]$（长 $0.382 > 0.2$），**复用 $\lambda_3 = \mu_2 = 0.382$**。
- 第 3 轮：只算新右点 $\mu_3 = 0.236 + 0.618(0.382) \approx 0.472$，$\varphi(0.472) \approx 0.8466 > \varphi(0.382) = 0.8284$。
  砍右留 $[a_4, b_4] = [0.236, 0.472]$（长 $0.236 > 0.2$），**复用 $\mu_4 = \lambda_3 = 0.382$**。
- 第 4 轮：只算新左点 $\lambda_4 = 0.236 + 0.382(0.236) \approx 0.326$，算得 $\varphi(0.326) \approx 0.8281 < \varphi(0.382) = 0.8284$。
  砍右留 **$[a_5, b_5] = [0.236, 0.382]$**，区间长度 $0.146 \le 0.2$ 停机！取中点得 $x^* \approx 0.309$（精确解满足 $2x = e^{-x}$ 为 $x^* \approx 0.3517$，包含在 $[0.236, 0.382]$ 内）。

**二、Fibonacci 法（取 $F_5 = 8$，缩减 $4$ 轮使最终长度 $\approx 1/8 = 0.125 < 0.2$）**：
用斐波那契数 $F_0=1, F_1=1, F_2=2, F_3=3, F_4=5, F_5=8$ 算分数试探点：

- 第 1 轮 $[0, 1]$：$\lambda_1 = \dfrac{3}{8} = 0.375$（$\varphi = 0.8279$），$\mu_1 = \dfrac{5}{8} = 0.625$（$\varphi = 0.9259$）$\implies$ 留 $\left[0, \dfrac{5}{8}\right]$；
- 第 2 轮：$\mu_2 = \dfrac{3}{8}$，新算 $\lambda_2 = \dfrac{2}{8} = 0.25$（$\varphi = 0.8413 > 0.8279$）$\implies$ 留 $\left[\dfrac{2}{8}, \dfrac{5}{8}\right]$；
- 第 3 轮：$\lambda_3 = \dfrac{3}{8}$，新算 $\mu_3 = \dfrac{2}{8} + \dfrac{2}{3}\cdot\dfrac{3}{8} = \dfrac{4}{8} = 0.5$（$\varphi = 0.8565 > 0.8279$）$\implies$ 留 $\left[\dfrac{2}{8}, \dfrac{4}{8}\right]$；
- 第 4 轮（末轮微偏）：中点为 $\dfrac{3}{8} = 0.375$，取 $\lambda_4 = 0.375 - 0.01 = 0.365$（$\varphi = 0.8273 < 0.8279$）$\implies$ 留 **$[0.25, 0.375]$**，长度 $0.125 < 0.2$！

**易错提醒**：手算 Fibonacci 法时把所有端点全通分成以 $F_n$（如分母 $8$）为分母的真分数，前 $n-2$ 轮试探点全在整数格点 $\tfrac{1}{8}, \tfrac{2}{8}, \dots, \tfrac{7}{8}$ 上跳，既准又快！

</details>

**思考与小练 2**：（北航第 9 章作业第 2(1) 题）对非凸四次函数 $\min\ \varphi(x) = 3x^4 - 4x^3 - 12x^2$，从初点 $x^{(0)} = -1.2$ 出发用一维 Newton 法迭代 $3$ 次，观察它的收敛速度与落脚点。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先算 $\varphi'(x) = 12x^3 - 12x^2 - 24x = 12x(x-2)(x+1)$ 知三个驻点为 $-1, 0, 2$（其中 $-1$ 和 $2$ 是极小点，$0$ 是极大点），再代 $x^{(k+1)} = x^{(k)} - \varphi'(x^{(k)}) / \varphi''(x^{(k)})$！

**完整解答**：

导数与二阶导数为：

$$
\varphi'(x) = 12x^3 - 12x^2 - 24x, \qquad \varphi''(x) = 36x^2 - 24x - 24
$$

从 $x^{(0)} = -1.2$（靠近局部极小点 $\bar{x} = -1$，此处 $\varphi''(-1) = 36 + 24 - 24 = 36 > 0$）迭代 3 次：

1. $k=0$：$\varphi'(-1.2) = -9.12$，$\varphi''(-1.2) = 56.64 > 0 \implies x^{(1)} = -1.2 - \dfrac{-9.12}{56.64} \approx -1.038983$（误差从 $0.2$ 缩至 $0.039$）；
2. $k=1$：$\varphi'(-1.038983) \approx -1.4979$，$\varphi''(-1.038983) \approx 39.797 \implies x^{(2)} \approx -1.001344$（误差平方级骤降至 $0.0013$！）；
3. $k=2$：$\varphi'(-1.001344) \approx -0.04855$，$\varphi''(-1.001344) \approx 36.129 \implies x^{(3)} \approx -1.0000017$（仅 3 步已精确到小数点后 6 位！）。

**易错提醒**：看到这个例子同时体会一维 Newton 法的双面性：它在局部极小点 $-1$ 附近 3 步直达 6 位精度，但它找到的只是**局部极小点** $x = -1$（$\varphi(-1) = -5$），而真正的**全局极小点**在 $x^* = 2$（$\varphi(2) = -32$）！而且如果初点不小心选在 $x^{(0)} = -0.1$，因为 $\varphi''(-0.1) = -21.24 < 0$，一步就会被吸向局部**极大点** $x = 0$！

</details>

**思考与小练 3**：（2021 秋与 2022 秋北航期末填空题高频母题：正定与不定二次函数的精确线搜索步长）
设 $f(x) = 2x_1^2 + 2x_2^2 - 2x_1 x_2 + 4x_1 + 6x_2$，从初点 $x^{(1)} = (0, 0)^T$ 出发，沿方向 $d^{(1)} = (0, -2)^T$ 进行精确一维搜索得到 $x^{(2)} = x^{(1)} + \lambda_1 d^{(1)}$，求 $\lambda_1$；并写出任意二次函数 $f(x) = \dfrac{1}{2}x^T A x + b^T x + c$ 在 $(d)^T A d > 0$ 时的精确线搜索通用步长公式。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：直接用正交定理 $\nabla f(x + \lambda d)^T d = 0$ 一行导出通用公式 $\lambda = -\dfrac{\nabla f(x)^T d}{d^T A d}$，或者把 $(0, -2\lambda)^T$ 代入原函数求导！

**完整解答**：

1. **直接代入法（考场最稳双验算）**：$x^{(1)} + \lambda d^{(1)} = (0, -2\lambda)^T$，代入 $f$ 得：

   $$
   \varphi(\lambda) = 2(0)^2 + 2(-2\lambda)^2 - 0 + 0 + 6(-2\lambda) = 8\lambda^2 - 12\lambda
   $$

   由于二次项系数 $8 > 0$ 开口向上，令 $\varphi'(\lambda) = 16\lambda - 12 = 0$，立得最优步长 **$\lambda_1 = \dfrac{12}{16} = \dfrac{3}{4}$**！
2. **通用二次精确步长公式（后面第 17、18 讲高频主力公式！）**：
   对 $f(x) = \dfrac{1}{2}x^T A x + b^T x + c$（$A$ 对称），当曲率 $d^T A d > 0$ 时，沿 $d$ 展开：

   $$
   \varphi(\lambda) = f(x + \lambda d) = f(x) + \lambda \nabla f(x)^T d + \frac{1}{2} \lambda^2 d^T A d
   $$

   令 $\varphi'(\lambda) = \nabla f(x)^T d + \lambda d^T A d = 0$，即得黄金步长公式：

   $$
   \lambda^* = -\frac{\nabla f(x)^T d}{d^T A d}
   $$

   （用本题核对：$A = \begin{pmatrix}4&-2\\-2&4\end{pmatrix}$，$\nabla f(0,0) = (4, 6)^T$，分子 $-\nabla f^T d = -(4\cdot 0 + 6(-2)) = 12$，分母 $d^T A d = 4(-2)^2 = 16$，$\lambda_1 = \dfrac{12}{16} = \dfrac{3}{4}$ 完全一致！）

**易错提醒**：套通用公式 $\lambda^* = -\dfrac{\nabla f^T d}{d^T A d}$ 前**务必看一眼 $d^T A d$ 的正负**！像 2022 秋填空第 4 题给的是负定矩阵 $A = \begin{pmatrix}-4&-2\\-2&-4\end{pmatrix}$，如果某方向使 $d^T A d < 0$，开口向下抛物线驻点是**极大点**而不是极小点（例如 2022 秋填空第 4 题沿 $d=(-1,1)^T$ 展开为 $\varphi(\lambda) = -2\lambda^2 + 2\lambda$，二次项系数为负，驻点 $\lambda = 1/2$ 实际是极大点而函数在 $\lambda \to +\infty$ 时趋于 $-\infty$；遇到非凸二次函数务必代入核对二次项系数符号）。

</details>
