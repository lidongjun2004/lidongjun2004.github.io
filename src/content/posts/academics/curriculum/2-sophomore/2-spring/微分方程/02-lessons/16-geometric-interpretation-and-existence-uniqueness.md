---
title: "第 16 讲：几何解释与解的存在唯一性"
description: "从分叉反例看清连续性与 Lipschitz 条件的本质分工，拆解等价积分方程、Picard 逐次逼近序列与局部存在唯一性定理的完整证明链。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

前面十五讲我们都在想办法求显式解，但正如我们在 Riccati 方程和变系数方程里领教过的，自然界绝大多数非线性微分方程 $y' = f(x, y)$ 根本没有初等解析解。当工程师把方程交给计算机跑数值模拟（比如第 1 讲的 Euler 折线）之前，必须先从数学上拿到两张“准生证”：**过给定的初值点 $(x_0, y_0)$ 到底有没有解？如果计算机算出了一条轨迹，它是不是唯一的真实轨迹，会不会在某个地方悄无声息地劈叉出另一条完全不同的解？**

这就是第四章定性基本定理要正面回答的根基问题。

## 为什么光滑连续还挡不住解曲线“半路劈叉”？

直觉上很容易觉得：只要右端斜率场 $f(x, y)$ 处处连续，没有断裂跳跃，从一点 $(x_0, y_0)$ 顺着箭头走出去怎么可能走出两条不同的路？

看看北航 2025 春第 15 周作业里的这个反例，你的直觉就会被彻底刷新：考察初值问题

$$
\frac{\mathrm{d}y}{\mathrm{d}x} = \sqrt{\lvert y\rvert}, \qquad y(0) = 0
$$

右端函数 $f(x, y) = \sqrt{\lvert y\rvert}$ 在整个平面 $\mathbb{R}^2$ 上**处处连续**！我们来找过原点 $(0, 0)$ 的解：

1. 首先，水平直线 **$y_1(x) \equiv 0$** 显然满足 $0 = \sqrt{0}$ 且 $y_1(0) = 0$，是一条解；
2. 但在 $y > 0$ 上分离变量 $\frac{\mathrm{d}y}{\sqrt{y}} = \mathrm{d}x$，积分得 $2\sqrt{y} = x - c \implies y = \frac{1}{4}(x - c)^2\ (x > c)$。注意在接合点 $x = c$ 处，左导数是 $0$，右导数 $\left.\frac{1}{2}(x - c)\right\rvert_{x=c} = 0$，一阶导数严丝合缝连续且等于 $\sqrt{0} = 0$！这意味着对**任意挑的起飞时刻 $c \ge 0$**，分段光滑函数

   $$
   y_c(x) = \begin{cases}
   0, & x \le c \\[4pt]
   \dfrac{1}{4}(x - c)^2, & x > c
   \end{cases}
   $$

   **全都是该初值问题合法的解**！过同一个原点竟然长出了无穷多条解曲线（物理上称为“漏水桶时间反演悖论”：看着一个流干的空桶，你根本无法倒推出水是在哪一秒刚刚流干的）。

### 连续保存在，Lipschitz 保唯一

罪魁祸首在哪儿？就在 $y = 0$ 处 $\sqrt{\lvert y\rvert}$ 的图像切线是**竖直的**——当 $y$ 从 $0$ 发生极其微小的扰动 $\Delta y > 0$ 时，斜率增量与位置增量之比 $\frac{\sqrt{\Delta y} - 0}{\Delta y} = \frac{1}{\sqrt{\Delta y}} \to +\infty$！斜率放大倍率失控，微小的偏离瞬间被吹大成宏观分离的抛物线。

这就划清了两个经典定理的职责边界：

- **Peano（皮亚诺）存在定理**：只要 $f(x, y)$ 在包含 $(x_0, y_0)$ 的区域 $G$ 内**连续**，初值问题 $y' = f(x, y),\ y(x_0) = y_0$ 在 $x_0$ 的某邻域内就**至少存在一个解**（只保存在，不保唯一！证明思路是用第 1 讲的 Euler 折线族配合 Ascoli-Arzelà 列紧性定理抽收敛子列）。
- **Lipschitz（利普希茨）条件**：设 $f(x, y)$ 定义在区域 $D$ 上。如果存在常数 $L > 0$，使得对 $D$ 内**同一横坐标 $x$** 的任意两点 $(x, y_1), (x, y_2) \in D$，恒有

  $$
  \lvert f(x, y_1) - f(x, y_2)\rvert \le L\lvert y_1 - y_2\rvert
  $$

  就称 $f(x, y)$ 在 $D$ 上关于 $y$ 满足 **Lipschitz 条件**，$L$ 称为 Lipschitz 常数（若对区域 $G$ 内每一点都有一个小邻域满足该不等式，常数 $L$ 可随邻域变化，则称为**局部 Lipschitz 条件**）。

它的几何含义清清楚楚：**固定 $x$ 时，$f(x, y)$ 关于 $y$ 的任意割线斜率绝对值都不超过常数 $L$**！这样刚才 $\sqrt{\lvert y\rvert}$ 在零点割线斜率冲向无穷大的漏洞就被彻底堵死了。

### 四层光滑性强弱阶梯与必考反例（选择/判断题核心！）

考场上判断一个具体方程满不满足 Lipschitz 条件，没必要每次都硬凑绝对值不等式！由拉格朗日中值定理 $f(x, y_1) - f(x, y_2) = f_y(x, \xi)(y_1 - y_2)$，只要区域关于 $y$ 凸（如矩形域）且偏导数 $\frac{\partial f}{\partial y}$ 有界（特别地，闭矩形上 $f_y$ 连续必有界，取 $L = \max \lvert f_y\rvert$），就自动满足 Lipschitz 条件！牢记下面这条**单向蕴含链（箭头全部不可逆！）**：

$$
\text{闭凸域 } R \text{ 上 } \frac{\partial f}{\partial y} \text{ 连续} \implies R \text{ 上关于 } y \text{ 满足 Lipschitz 条件} \implies \text{关于 } y \text{ 一致连续}
$$

把三个不可逆的经典反例装进口袋（北航 2007 秋选择题第 1、2 题原味考法）：

1. **满足 Lipschitz 但不可偏导**：$f(x, y) = \lvert y\rvert$。由三角不等式 $\bigl\lvert \lvert y_1\rvert - \lvert y_2\rvert \bigr\rvert \le \lvert y_1 - y_2\rvert$，它在全平面满足 $L = 1$ 的全局 Lipschitz 条件（初值解唯一！），但在 $y = 0$ 处 $\frac{\partial f}{\partial y}$ 不存在；
2. **连续但不满足局部 Lipschitz**：$f(x, y) = \lvert y\rvert^\alpha$（当 **$0 < \alpha < 1$** 时，在 $y = 0$ 的任何邻域内都不满足 Lipschitz 条件，过 $(x_0, 0)$ 解不唯一；当 **$\alpha \ge 1$** 时满足局部 Lipschitz 条件，全平面初值解唯一！）；
3. **局部 Lipschitz 但不满足全局 Lipschitz**：$f(x, y) = y^2$。偏导 $f_y = 2y$ 在全平面连续，所以在**任意有界闭矩形**上都满足 Lipschitz 条件（局部解唯一！）；但在整个无界平面 $\mathbb{R}^2$ 上，$\frac{\lvert y_1^2 - y_2^2\rvert}{\lvert y_1 - y_2\rvert} = \lvert y_1 + y_2\rvert \to +\infty$，不存在全局统一的常数 $L$！（另外注意：仅假设关于 $y$ 满足 Lipschitz 条件，只能推出固定 $x$ 时关于 $y$ 连续，不能自动推出对 $(x, y)$ 联合连续，例如 $f(x, y) = \operatorname{sgn}(x)$ 对 $y$ 满足 $L = 0$ 的 Lipschitz 条件却对 $x$ 不连续。）

## 等价积分方程与 Picard 逐次逼近定理

怎么在“$f$ 连续 $+$ 关于 $y$ 满足 Lipschitz 条件”下把那个唯一的真实解亲手造出来？法国数学家 Picard 给出了整门课理论最漂亮的一套构造方案。

### 第 1 步：微分初值问题等价转化为积分方程

对初值问题 $\frac{\mathrm{d}y}{\mathrm{d}x} = f(x, y),\ y(x_0) = y_0$，假设 $f$ 连续。两边从 $x_0$ 到 $x$ 积分，微分方程連同初值条件被合并成**唯一一个积分方程**：

$$
y(x) = y_0 + \int_{x_0}^x f\bigl(s, y(s)\bigr)\,\mathrm{d}s
$$

反过来，如果连续函数 $y(x)$ 满足这个积分方程，代 $x = x_0$ 立得 $y(x_0) = y_0$；又因被积函数 $f(s, y(s))$ 连续，变上限积分可导，求导即得 $y'(x) = f(x, y(x))$！为什么放着求导不用偏要改成积分？因为**求导会放大毛刺和误差，而积分具有天然的平滑与压缩误差效应**！

### 第 2 步：构造 Picard 逐次逼近序列 $\{\varphi_n(x)\}$

既然真解满足不动点关系 $\varphi(x) = y_0 + \int_{x_0}^x f(s, \varphi(s))\,\mathrm{d}s$，我们从最粗糙的常数初值猜测出发，一遍遍代进积分号里迭代修正：

$$
\begin{aligned}
\varphi_0(x) &= y_0 \\
\varphi_1(x) &= y_0 + \int_{x_0}^x f\bigl(s, \varphi_0(s)\bigr)\,\mathrm{d}s \\
\varphi_2(x) &= y_0 + \int_{x_0}^x f\bigl(s, \varphi_1(s)\bigr)\,\mathrm{d}s \\
&\;\;\vdots \\
\varphi_n(x) &= y_0 + \int_{x_0}^x f\bigl(s, \varphi_{n-1}(s)\bigr)\,\mathrm{d}s \quad (n = 1, 2, \dots)
\end{aligned}
$$

先用北航 **2025 春第 15 周作业原题**亲手算三步感受它的威力：求 $y' = x^2 + y^2,\ y(0) = 0$ 的三次 Picard 逼近 $\varphi_3(x)$：

- 第 $0$ 次：$\varphi_0(x) = 0$；
- 第 $1$ 次：$\varphi_1(x) = 0 + \int_0^x (s^2 + 0^2)\,\mathrm{d}s = \frac{1}{3}x^3$；
- 第 $2$ 次：$\varphi_2(x) = 0 + \int_0^x \left(s^2 + \left(\frac{1}{3}s^3\right)^2\right)\mathrm{d}s = \int_0^x \left(s^2 + \frac{1}{9}s^6\right)\mathrm{d}s = \frac{1}{3}x^3 + \frac{1}{63}x^7$；
- 第 $3$ 次：

  $$
  \begin{aligned}
  \varphi_3(x) &= \int_0^x \left[s^2 + \left(\frac{1}{3}s^3 + \frac{1}{63}s^7\right)^2\right]\mathrm{d}s = \int_0^x \left(s^2 + \frac{1}{9}s^6 + \frac{2}{189}s^{10} + \frac{1}{3969}s^{14}\right)\mathrm{d}s \\
  &= \frac{1}{3}x^3 + \frac{1}{63}x^7 + \frac{2}{2079}x^{11} + \frac{1}{59535}x^{15}
  \end{aligned}
  $$

  哪怕这个 Riccati 方程写不出初等解，Picard 迭代像自动机床一样把真解在原点附近的泰勒级数高次项一批批精确吐了出来！

### 第 3 步：Picard 存在唯一性定理与四大证明桥接点

**定理（Picard 局部存在唯一性定理）**：设函数 $f(x, y)$ 在闭矩形区域

$$
R = \bigl\{(x, y) \mid \lvert x - x_0\rvert \le a,\ \lvert y - y_0\rvert \le b\bigr\}
$$

上**连续**，且关于 $y$ 满足 **Lipschitz 条件**（常数为 $L$）。记 $M = \max_{(x, y) \in R}\lvert f(x, y)\rvert$（闭有界域上连续函数必有最大值），并取步长半径

$$
h = \min\!\left\{a,\ \frac{b}{M}\right\} \quad (\text{若 } M = 0 \text{ 直接取 } h = a)
$$

则初值问题 $y' = f(x, y),\ y(x_0) = y_0$ 在闭区间 **$[x_0 - h, x_0 + h]$ 上存在唯一的解** $y = \varphi(x)$。

整套证明由四个环环相扣的精妙桥接组成（其中第 2、4 步是北航作业与考题常考的独立证明题！）：

1. **为什么步长半径必须截断成 $h = \min\{a, b/M\}$？（防出界保护锁）**：
   要想计算 $\varphi_n(x) = y_0 + \int_{x_0}^x f(s, \varphi_{n-1}(s))\,\mathrm{d}s$，前提是上一步算出来的曲线点 $(s, \varphi_{n-1}(s))$ **不能跑出 $f$ 有定义的矩形框 $R$**（即纵向偏离必须满足 $\lvert\varphi_{n-1}(s) - y_0\rvert \le b$）！由于最大斜率不超过 $M$，当 $\lvert x - x_0\rvert \le h$ 时，归纳立得

   $$
   \lvert\varphi_n(x) - y_0\rvert = \left\lvert\int_{x_0}^x f(s, \varphi_{n-1}(s))\,\mathrm{d}s\right\rvert \le M\lvert x - x_0\rvert \le M h \le M \cdot \frac{b}{M} = b
   $$

   几何上就是从 $(x_0, y_0)$ 张开斜率为 $\pm M$ 的双锥形扇区，在撞上上下顶盖 $y_0 \pm b$ 之前及时在 $x_0 \pm \frac{b}{M}$ 处刹住车，保证无穷次迭代永远关在矩形框 $R$ 里！

2. **数学归纳法控制相邻逼近差（阶乘分母压倒指数幂！）**：
   在 $[x_0 - h, x_0 + h]$ 上，先看第 $1$ 步：$\lvert\varphi_1(x) - \varphi_0(x)\rvert \le M\lvert x - x_0\rvert$。
   假设第 $k$ 步已成立 $\lvert\varphi_k(x) - \varphi_{k-1}(x)\rvert \le \frac{M L^{k-1}}{k!}\lvert x - x_0\rvert^k$，算第 $k + 1$ 步（利用 Lipschitz 条件把积分内的函数差放大为 $L$ 乘上一步差，不妨设 $x \ge x_0$，$x < x_0$ 加绝对值完全对称）：

   $$
   \begin{aligned}
   \lvert\varphi_{k+1}(x) - \varphi_k(x)\rvert &\le \int_{x_0}^x \bigl\lvert f(s, \varphi_k(s)) - f(s, \varphi_{k-1}(s))\bigr\rvert\,\mathrm{d}s \le L\int_{x_0}^x \lvert\varphi_k(s) - \varphi_{k-1}(s)\rvert\,\mathrm{d}s \\
   &\le L\int_{x_0}^x \frac{M L^{k-1}}{k!}(s - x_0)^k\,\mathrm{d}s = \frac{M L^k}{(k + 1)!}(x - x_0)^{k+1}
   \end{aligned}
   $$

   每次积分自动把 $(s - x_0)^k$ 积成 $\frac{(x - x_0)^{k+1}}{k + 1}$，分母凭空长出 $(k + 1)!$！

3. **一致收敛取极限得真解 + 截断误差上界**：
   将 $\varphi_n(x)$ 改写为裂项级数部分和 $\varphi_0(x) + \sum_{k=1}^n [\varphi_k(x) - \varphi_{k-1}(x)]$。因为通项绝对值不超过 $\frac{M}{L}\frac{(Lh)^k}{k!}$，而常数项级数 $\sum \frac{(Lh)^k}{k!} = \mathrm{e}^{Lh} - 1$ 收敛，由 **Weierstrass 判别法**知 $\{\varphi_n(x)\}$ 在 $[x_0 - h, x_0 + h]$ 上**一致收敛**于连续函数 $\varphi(x)$！由 Lipschitz 连续性知 $f(s, \varphi_n(s))$ 也一致收敛于 $f(s, \varphi(s))$，在递推式两边取 $n \to \infty$ 极限与积分号合法交换顺序，证得 $\varphi(x)$ 满足积分方程，即为真解！
   同时对真解 $\varphi(x)$ 与 $\varphi_n(x)$ 完全模仿第 2 步归纳法（第 $0$ 步 $\lvert\varphi(x) - \varphi_0(x)\rvert \le M\lvert x - x_0\rvert$），立刻证出作业必考的**第 $n$ 次近似解误差估计式**：

   $$
   \lvert\varphi(x) - \varphi_n(x)\rvert \le \frac{M L^n}{(n + 1)!}\lvert x - x_0\rvert^{n+1} \le \frac{M L^n}{(n + 1)!}h^{n+1}
   $$

4. **Bellman 引理一锤定音证唯一性**：
   设 $\psi(x)$ 也是 $[x_0 - h, x_0 + h]$ 上的任意一个解（先由导数有界连续知在足够小邻域留在 $R$ 内），相减取绝对值得 $\lvert\varphi(x) - \psi(x)\rvert \le L\left\lvert\int_{x_0}^x \lvert\varphi(s) - \psi(s)\rvert\,\mathrm{d}s\right\rvert$。套用第 12 讲 Bellman 引理（$\delta = 0$），立得 $\lvert\varphi(x) - \psi(x)\rvert \equiv 0$，唯一性得证！

**思考与小练 1**：给定闭矩形区域 $R = \{(x, y) \mid \lvert x\rvert \le 1,\ \lvert y - 1\rvert \le 1\}$ 上的初值问题

$$
\frac{\mathrm{d}y}{\mathrm{d}x} = x + y^2, \qquad y(0) = 1
$$

1. 不求精确解，利用 Picard 定理确定该初值问题在 $R$ 内**必定存在唯一解**的闭区间 $[-h, h]$，并求出 Lipschitz 常数 $L$；
2. 计算二次 Picard 近似解 $\varphi_2(x)$，并给出在 $[-h, h]$ 上 $\lvert\varphi(x) - \varphi_2(x)\rvert$ 的最大误差上界。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：在矩形 $R$ 上，$x \in [-1, 1],\ y \in [0, 2]$（因为 $\lvert y - 1\rvert \le 1 \iff 0 \le y \le 2$！千万别错看成 $[-1, 1]$！），据此精确算出 $M = \max_R \lvert x + y^2\rvert$ 与 $L = \max_R \lvert 2y\rvert$。

**完整解答**：

1. **计算矩形参数 $a, b, M, L$ 与步长 $h$**：
   这里中心 $(x_0, y_0) = (0, 1)$，半宽 $a = 1,\ b = 1$，矩形范围是 $-1 \le x \le 1,\ 0 \le y \le 2$。
   - 右端 $f(x, y) = x + y^2$ 在 $R$ 上连续，最大模在右上角 $(1, 2)$ 处取到：

     $$
     M = \max_{(x, y) \in R}\lvert x + y^2\rvert = 1 + 2^2 = 5
     $$

   - 偏导数 $f_y(x, y) = 2y$ 在 $R$ 上连续，Lipschitz 常数可取

     $$
     L = \max_{(x, y) \in R}\lvert 2y\rvert = 2 \times 2 = 4
     $$

   - 步长半径为 $h = \min\!\left\{a,\ \frac{b}{M}\right\} = \min\!\left\{1,\ \frac{1}{5}\right\} = \frac{1}{5}$。故定理保证在闭区间 **$[-\frac{1}{5}, \frac{1}{5}]$** 上存在唯一解。

2. **求 $\varphi_2(x)$ 与误差估计**：
   - $\varphi_0(x) = 1$；
   - $\varphi_1(x) = 1 + \int_0^x (s + 1^2)\,\mathrm{d}s = 1 + x + \frac{1}{2}x^2$；
   - $\varphi_2(x) = 1 + \int_0^x \left[s + \left(1 + s + \frac{1}{2}s^2\right)^2\right]\mathrm{d}s = 1 + \int_0^x \left(1 + 3s + 2s^2 + s^3 + \frac{1}{4}s^4\right)\mathrm{d}s$，积得

     $$
     \varphi_2(x) = 1 + x + \frac{3}{2}x^2 + \frac{2}{3}x^3 + \frac{1}{4}x^4 + \frac{1}{20}x^5
     $$

   - 在 $[-\frac{1}{5}, \frac{1}{5}]$ 上（$n = 2, M = 5, L = 4, h = \frac{1}{5}$），最大截断误差满足

     $$
     \lvert\varphi(x) - \varphi_2(x)\rvert \le \frac{M L^2}{(2 + 1)!}h^3 = \frac{5 \times 16}{6} \times \left(\frac{1}{5}\right)^3 = \frac{80}{6 \times 125} = \frac{8}{75} \approx 0.1067
     $$

**易错提醒**：审清矩形中心 $y_0 = 1$！$\lvert y - 1\rvert \le 1$ 意味着 $y$ 的最大值是 $1 + 1 = 2$ 而不是 $1$，漏加 $y_0$ 会把 $M$ 和 $L$ 全算小导致结果出错。

</details>

**思考与小练 2**：（北航 2025 春第 15 周作业习题 4.2 第 1(4) 题）设常数 $\alpha > 0$，全面讨论自治方程

$$
\frac{\mathrm{d}y}{\mathrm{d}x} = \lvert y\rvert^\alpha
$$

过平面上任一点 $(x_0, y_0) \in \mathbb{R}^2$ 的初值问题解的存在性与**唯一性**（按 $y_0 \ne 0$ 与 $y_0 = 0$，以及 $0 < \alpha < 1$ 与 $\alpha \ge 1$ 完整分类给出结论并证明）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：连续性在全平面显然成立（解处处存在）；唯一性分 $y_0 \ne 0$（偏导光滑）和 $y_0 = 0$（看 $\alpha$ 与 $1$ 的大小：$\alpha \ge 1$ 局部 Lipschitz 或分离积分发散保唯一，$0 < \alpha < 1$ 积分收敛可构造起飞非唯一解！）。

**完整解答**：

1. **存在性**：对一切 $\alpha > 0$，函数 $f(x, y) = \lvert y\rvert^\alpha$ 在全平面 $\mathbb{R}^2$ 上连续，由 Peano 存在定理，过任意点 $(x_0, y_0)$ 的初值问题局部解**总是存在的**。
2. **唯一性分类讨论**：
   - **情形 A（$y_0 \ne 0$）**：对任意 $\alpha > 0$，在不接触 $x$ 轴的开半平面 $y > 0$ 或 $y < 0$ 内，偏导数 $f_y = \alpha \lvert y\rvert^{\alpha - 1}\operatorname{sgn}(y)$ 存在且连续，满足局部 Lipschitz 条件，故当 **$y_0 \ne 0$ 时，无论 $\alpha > 0$ 取何值，局部解都唯一**！
   - **情形 B（$y_0 = 0$ 且 $\alpha \ge 1$）**：在闭带 $\lvert y\rvert \le 1$ 内，当 $\alpha = 1$ 时 $\bigl\lvert\lvert y_1\rvert - \lvert y_2\rvert\bigr\rvert \le \lvert y_1 - y_2\rvert$（$L = 1$）；当 $\alpha > 1$ 时 $f_y(y) = \alpha\lvert y\rvert^{\alpha - 1}\operatorname{sgn}(y)$ 在 $y = 0$ 处也连续（$f_y(0) = 0$），满足局部 Lipschitz 条件！因此 **$\alpha \ge 1$ 时过 $(x_0, 0)$ 的解唯一**（只能是恒零解 $y(x) \equiv 0$）。
   - **情形 C（$y_0 = 0$ 且 $0 < \alpha < 1$）**：此时过 $(x_0, 0)$ 的解**不唯一**（有无穷多个解）！直接构造反例：除恒零解 $y \equiv 0$ 外，任取 $c \ge x_0$，令

     $$
     y_c(x) = \begin{cases}
     0, & x \le c \\[4pt]
     \bigl[(1 - \alpha)(x - c)\bigr]^{\frac{1}{1 - \alpha}}, & x > c
     \end{cases}
     $$

     因 $\frac{1}{1 - \alpha} > 1$，$y_c(x)$ 在 $x = c$ 处可导且 $y_c'(c) = 0 = \lvert y_c(c)\rvert^\alpha$，在 $x > c$ 上 $y_c'(x) = \bigl[(1 - \alpha)(x - c)\bigr]^{\frac{\alpha}{1 - \alpha}} = \bigl(y_c(x)\bigr)^\alpha$，对无穷多个不同的 $c \ge x_0$ 均满足方程与 $y_c(x_0) = 0$！

**易错提醒**：其实从分离变量广义积分 $\int_0^\varepsilon \frac{\mathrm{d}y}{y^\alpha}$ 是否发散就能一眼看穿唯一性（这就是著名的 **Osgood 准则**）：当 $\alpha \ge 1$ 时零点反常积分发散到 $+\infty$，解逃离 $y = 0$ 需要无穷长时间，所以逃不出来（唯一！）；当 $0 < \alpha < 1$ 时零点反常积分收敛为有限时间，解在有限时间内就能从 $0$ 爬起来（不唯一！）。

</details>

**思考与小练 3**：试用 Picard 逐次逼近法求线性初值问题 $y' = 2x y,\ y(0) = 1$ 的前三次逼近 $\varphi_1(x), \varphi_2(x), \varphi_3(x)$，猜测第 $n$ 次逼近 $\varphi_n(x)$ 的通项并求 $\lim_{n \to \infty}\varphi_n(x)$，与变量分离精确解对比。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：利用 $\varphi_k(x) = 1 + \int_0^x 2s\,\varphi_{k-1}(s)\,\mathrm{d}s$ 迭代三步，你会亲眼看到指数函数 $\mathrm{e}^{x^2}$ 的泰勒级数是怎么一项不差地长出来的！

**完整解答**：

1. **计算前三次逼近**：初值 $\varphi_0(x) = 1$。
   - $\varphi_1(x) = 1 + \int_0^x 2s \cdot 1\,\mathrm{d}s = 1 + x^2$；
   - $\varphi_2(x) = 1 + \int_0^x 2s(1 + s^2)\,\mathrm{d}s = 1 + x^2 + \frac{1}{2}x^4$；
   - $\varphi_3(x) = 1 + \int_0^x 2s\left(1 + s^2 + \frac{1}{2}s^4\right)\mathrm{d}s = 1 + x^2 + \frac{x^4}{2!} + \frac{x^6}{3!}$。
2. **归纳第 $n$ 项与取极限**：由数学归纳法易证（因 $\int_0^x 2s \cdot \frac{s^{2k}}{k!}\,\mathrm{d}s = \frac{x^{2(k+1)}}{(k+1)!}$）：

   $$
   \varphi_n(x) = 1 + x^2 + \frac{x^4}{2!} + \cdots + \frac{(x^2)^n}{n!} = \sum_{k=0}^n \frac{(x^2)^k}{k!}
   $$

   令 $n \to \infty$，在任意有限区间上一致收敛于

   $$
   \varphi(x) = \lim_{n \to \infty}\varphi_n(x) = \sum_{k=0}^\infty \frac{(x^2)^k}{k!} = \mathrm{e}^{x^2}
   $$

   与分离变量 $\frac{\mathrm{d}y}{y} = 2x\,\mathrm{d}x,\ y(0) = 1$ 所得精确解 $y = \mathrm{e}^{x^2}$ 完全重合！

**易错提醒**：积分里被积变量请养成换用哑字母 $s$ 或 $t$ 的好习惯（写 $\int_0^x 2s\,\varphi_{k-1}(s)\,\mathrm{d}s$），不要上限和被积变量都写 $x$ 导致混淆。

</details>
