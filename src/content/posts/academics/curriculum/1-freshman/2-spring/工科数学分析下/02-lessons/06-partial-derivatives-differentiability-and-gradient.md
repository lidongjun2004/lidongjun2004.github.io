---
title: "第 6 讲：偏导数、全微分、方向导数与梯度"
description: "打通偏导存在、连续、可微与偏导连续的四层逻辑链与四大经典反例，掌握可微判别三步法、方向导数单位化规则与梯度的几何意义。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

在一元微积分里，“可导”和“可微”完全是一回事，而且“可导必连续”天经地义。可一进入二元函数 $z = f(x, y)$，你会在第 15 章第一节撞见一连串颠覆常识的现象：

- 一个函数在原点处对 $x$ 的偏导数存在，对 $y$ 的偏导数也存在，甚至沿平面上**每一条直线的方向导数全都存在**，它竟然可以在原点**连连续都不是**！
- 一个函数既连续、两个偏导数也都存在，图像在原点依然可能像折纸一样戳出一个尖棱，根本**没有切平面（不可微）**！

为什么会这样？一句话就能捅破窗户纸：**偏导数只偷看了东西、南北两条坐标轴十字架上的切片，而“可微”要求用一张平坦的切平面一次性贴合 $360^\circ$ 所有方向上的曲面！**

## 一、偏导数与全微分：十字切片斜率 vs 局部切平面贴合

### 1. 偏导数：冻住其他变量，只看坐标轴切片

设 $z = f(x, y)$ 在 $(x_0, y_0)$ 邻域有定义。把 $y$ 死死冻住在 $y_0$（相当于拿竖直平面 $y = y_0$ 把曲面 $z = f(x, y)$ 劈开，截出一条平面曲线），这条截线在 $x_0$ 处的切线斜率就是**对 $x$ 的偏导数**：

$$
f_x(x_0, y_0) = \left.\frac{\partial f}{\partial x}\right|_{(x_0, y_0)} = \lim_{\Delta x \to 0} \frac{f(x_0 + \Delta x, y_0) - f(x_0, y_0)}{\Delta x} = \left.\frac{\mathrm{d}}{\mathrm{d}x} f(x, y_0)\right|_{x=x_0}.
$$

同理，冻住 $x = x_0$ 对 $y$ 求导就得到 $f_y(x_0, y_0) = \lim_{\Delta y \to 0} \frac{f(x_0, y_0 + \Delta y) - f(x_0, y_0)}{\Delta y}$。

**考场保命操作（先代值再求导！）**：求分段函数在分界点 $(0, 0)$ 处的偏导数 $f_x(0, 0)$ 时，千万别傻乎乎地先对那坨复杂的二元分式求偏导再取极限！直接把 $y = 0$ 代入函数，算出十字切片上的一元表达式 $g(x) = f(x, 0)$，再求一元导数 $g'(0)$（若 $g(x)$ 自身还在 $0$ 处分段，用一元导数定义 $\lim_{x \to 0} \frac{f(x, 0) - f(0, 0)}{x}$），三秒钟搞定，绝不出错！

### 2. 全微分：用一张平面逼近整块曲面增量

既然只看十字架两条线镇不住全场，怎么定义二元函数在 $(x_0, y_0)$ 处真正光滑？模仿一元的线性主部思想，考察全增量 $\Delta z = f(x_0 + \Delta x, y_0 + \Delta y) - f(x_0, y_0)$。

记距离 $\rho = \sqrt{(\Delta x)^2 + (\Delta y)^2}$。若存在与 $\Delta x, \Delta y$ 无关的两个常数 $A, B$，使得当 $(\Delta x, \Delta y) \to (0, 0)$ 时：

$$
\Delta z = A \Delta x + B \Delta y + o(\rho), \quad \text{即} \quad \lim_{(\Delta x, \Delta y) \to (0, 0)} \frac{\Delta z - (A \Delta x + B \Delta y)}{\sqrt{(\Delta x)^2 + (\Delta y)^2}} = 0,
$$

则称 $f(x, y)$ 在点 $(x_0, y_0)$ **可微**，线性部分 $\mathrm{d}z = A\,\mathrm{d}x + B\,\mathrm{d}y$ 称为**全微分**。

拆穿式子里的每一项：

- **为什么 $A, B$ 必定就是偏导数？** 如果已经可微，令 $\Delta y = 0, \Delta x \to 0$，则 $\rho = \lvert \Delta x \rvert$，两边除以 $\Delta x$ 立得 $A = f_x(x_0, y_0)$；同理 $B = f_y(x_0, y_0)$。所以可微函数的全微分唯一写成 $\mathrm{d}z = f_x(x_0, y_0)\,\mathrm{d}x + f_y(x_0, y_0)\,\mathrm{d}y$。
- **几何含义是什么？** 方程 $Z - z_0 = A(x - x_0) + B(y - y_0)$ 在三维空间里是一张过点 $(x_0, y_0, z_0)$ 的**平面**。$o(\rho)$ 意味着：无论动点从哪个方向靠近 $(x_0, y_0)$，真实曲面与这张平面的竖直缝隙比水平距离 $\rho$ 缩得更快——这张平面就是曲面的**切平面**！

---

## 二、多元微分四大概念逻辑网与经典反例全家桶

期中考试几乎每年第一道大题或选择题，都在考“偏导连续、可微、连续、偏导存在”这四个概念之间的推演与证伪。先把**唯一合法的推导链**记死：

$$
\text{一阶偏导数在邻域存在且在该点连续 } (C^1) \implies \text{可微} \implies \begin{cases} \text{函数在该点连续} \\ \text{各一阶偏导数存在} \\ \text{沿任意方向的方向导数都存在} \end{cases}
$$

**注意所有箭头的反向统统不成立，右侧花括号里的三兄弟之间也互不蕴含！** 为什么偏导连续只是可微的**充分条件**而非必要条件？怎么举反例一击必杀？把下面这张“四大金刚反例表”存进脑海，所有概念辨析题通杀：

| 经典反例函数（规定 $(0,0)$ 处函数值均为 $0$） | 在 $(0,0)$ 连续吗 | 在 $(0,0)$ 偏导存在吗 | 在 $(0,0)$ 可微吗 | 偏导在 $(0,0)$ 连续吗 | 它专门用来击穿哪条错误命题 |
| --- | --- | --- | --- | --- | --- |
| $f_1 = \dfrac{xy}{x^2 + y^2}$ | **否**（沿 $y=x$ 为 $1/2$） | **是**（$f(x,0)=f(0,y)=0 \Rightarrow f_x=f_y=0$） | **否**（不连续必不可微） | **否** | 击穿“偏导存在 $\Rightarrow$ 连续”与“偏导存在 $\Rightarrow$ 可微” |
| $f_2 = \sqrt{x^2 + y^2}$（圆锥尖顶） | **是**（$\le r \to 0$） | **否**（$f(x,0) = \lvert x \rvert$ 在 $0$ 不可导） | **否** | **否** | 击穿“连续 $\Rightarrow$ 偏导存在” |
| $f_3 = \dfrac{x^2 y}{x^2 + y^2}$（或 $\sqrt{\lvert xy \rvert}$） | **是**（$\lvert f_3 \rvert \le \frac{1}{2}\lvert y \rvert \to 0$） | **是**（$f_x(0,0)=f_y(0,0)=0$） | **否**（算 $\frac{\Delta z - 0}{\rho}$ 沿 $y=x$ 为 $\frac{1}{2\sqrt{2}} \ne 0$） | **否** | 击穿“**连续 + 偏导存在（甚至全方向导数存在）$\Rightarrow$ 可微**”！ |
| $f_4 = (x^2 + y^2)\sin\dfrac{1}{\sqrt{x^2+y^2}}$ | **是** | **是**（$f_x(0,0)=f_y(0,0)=0$） | **是**（$\frac{\lvert \Delta z \rvert}{\rho} = \rho\lvert\sin\frac{1}{\rho}\rvert \to 0$） | **否**（非零处 $f_x$ 含 $-\frac{x}{\rho}\cos\frac{1}{\rho}$ 振荡无极限！） | 击穿“**可微 $\Rightarrow$ 偏导数连续**”！ |

### 考场大题固定套路：判定 $(0,0)$ 处可微性的标准三步法

遇到 10 分解答题“讨论分段函数 $f(x,y)$ 在 $(0,0)$ 处的连续性、偏导数存在性与可微性”，严格按下面三步书写：

**第 1 步（查连续性）**：求重极限 $\lim_{(x,y)\to(0,0)} f(x, y)$ 是否等于 $f(0,0)$。若不连续，直接推得不可微（但偏导数仍可能存在，需继续算第 2 步！）。

**第 2 步（用定义求两个偏导数）**：分别计算

$$
A = f_x(0, 0) = \lim_{x \to 0} \frac{f(x, 0) - f(0, 0)}{x}, \qquad B = f_y(0, 0) = \lim_{y \to 0} \frac{f(0, y) - f(0, 0)}{y}.
$$

只要其中有一个极限不存在，立刻断定**不可微**。

**第 3 步（验全微分余项二元重极限）**：若 $A, B$ 都算出来了，写出检测试纸

$$
L = \lim_{(x, y) \to (0, 0)} \frac{[f(x, y) - f(0, 0)] - A x - B y}{\sqrt{x^2 + y^2}}.
$$

- 若用极坐标或不等式夹逼证出 **$L = 0$** $\implies$ **可微**，且 $\mathrm{d}f(0, 0) = A\,\mathrm{d}x + B\,\mathrm{d}y$；
- 若沿某条直线 $y = kx$ 或曲线算出 **$L \ne 0$（或极限不存在）** $\implies$ **不可微**！

---

## 三、方向导数与梯度 $\nabla f$：最快爬坡指南针

### 1. 方向导数：朝任意指定方位迈步的变化率

偏导数只管正东（$x$ 轴正向）和正北（$y$ 轴正向）。如果我们站在山坡点 $P_0(x_0, y_0)$ 上，面朝任意一个方向向量 $\mathbf{l}$ 迈出步长 $t > 0$，海拔高度的变化率是多少？

先把方向向量**单位化**（化成长度为 $1$ 的纯方向尺子，这步漏做必错！）：

$$
\mathbf{e}_l = \frac{\mathbf{l}}{\lVert \mathbf{l} \rVert} = (\cos\alpha, \cos\beta) \quad (\text{三维时为 } (\cos\alpha, \cos\beta, \cos\gamma), \ \cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1).
$$

按北航教材定义，$f$ 在 $P_0$ 处沿方向 $\mathbf{l}$ 的**方向导数**为射线单侧极限（部分参考书采用 $t \to 0$ 双侧极限，可微时两者完全一致）：

$$
\left.\frac{\partial f}{\partial l}\right|_{P_0} = \lim_{t \to 0^+} \frac{f(x_0 + t\cos\alpha, y_0 + t\cos\beta) - f(x_0, y_0)}{t}.
$$

（注意单侧定义的微妙之处：圆锥 $f(x, y) = \sqrt{x^2 + y^2}$ 在原点偏导数不存在，但对任意单位方向，$\lim_{t \to 0^+} \frac{\sqrt{t^2}}{t} = 1$，单侧方向导数处处为 $1$！）

**可微时的秒算公式**：若 $f$ 在 $P_0$ **可微**，把 $\Delta x = t\cos\alpha, \Delta y = t\cos\beta, \rho = t$ 代入全微分定义 $\Delta f = f_x \Delta x + f_y \Delta y + o(t)$，除以 $t$ 令 $t \to 0^+$，立刻得到点积公式：

$$
\frac{\partial f}{\partial l} = f_x(P_0)\cos\alpha + f_y(P_0)\cos\beta = (f_x, f_y) \cdot (\cos\alpha, \cos\beta).
$$

**高危警告**：这个点积公式**只有在 $f$ 可微时才能用**！如果函数在 $(0,0)$ 不可微（比如前面的 $f_3 = \frac{x^2 y}{x^2 + y^2}$，两偏导均为 $0$），盲目套点积公式会算出所有方向导数都是 $0$，但用定义算 $\lim_{t \to 0^+} \frac{t^3 \cos^2\alpha\sin\alpha}{t^3} = \cos^2\alpha\sin\alpha$，根本不是 $0$！

### 2. 梯度 $\operatorname{grad} f = \nabla f$ 的三大几何与物理铁律

刚才点积公式左边拎出来的那个由全体一阶偏导数排成的固定向量，就叫做 $f$ 在 $P_0$ 处的**梯度**：

$$
\operatorname{grad} f(P_0) = \nabla f(P_0) = \left(f_x(P_0),\ f_y(P_0),\ f_z(P_0)\right).
$$

把可微函数的方向导数写成夹角 $\theta$ 的形式（$\theta$ 是前进方向 $\mathbf{e}_l$ 与梯度 $\nabla f$ 的夹角，注意 $\lVert \mathbf{e}_l \rVert = 1$）：

$$
\frac{\partial f}{\partial l} = \nabla f \cdot \mathbf{e}_l = \lVert \nabla f \rVert \cdot 1 \cdot \cos\theta = \lVert \nabla f \rVert \cos\theta.
$$

![梯度垂直于等值线并指向函数最快上升方向](/images/academics/math-analysis-2/gradient-level-set.svg)

看着 $\lVert \nabla f \rVert \cos\theta$ 这短短一项，三条高频必考结论破土而出：

1. **最快上升方向（$\theta = 0$）**：当 $\mathbf{e}_l$ 与**梯度 $\nabla f$ 同向**时，$\cos\theta = 1$，方向导数达到**最大值 $\lVert \nabla f \rVert$**！也就是说，梯度指明了函数值增长最陡峭的上坡方向，梯度的模就是最大爬坡斜率。
2. **最快下降方向（$\theta = \pi$）**：当 $\mathbf{e}_l$ 与**负梯度 $-\nabla f$ 同向**时，$\cos\theta = -1$，方向导数达到**最小值 $-\lVert \nabla f \rVert$**（机器学习里的“梯度下降法”名字正源于此！）。
3. **等值线/等值面正交方向（$\theta = \frac{\pi}{2}$）**：沿着等高线 $f(x, y) = c$（或三维等值面 $f(x, y, z) = c$）的切线方向行走时，海拔高度不变，变化率为 $0$，故 $\nabla f \cdot \mathbf{T} = 0$——**梯度永远垂直于过该点的等值线（或等值面），并指向函数值更大的一侧**！这直接打通了第 8 讲求曲面切平面的法向量公式。

---

**思考与小练 1（方向导数未单位化陷阱与梯度最值真题）**：设 $f(x, y, z) = 2xy - z^2$，已知空间两点 $A(2, -1, 1)$ 与 $B(3, 1, -1)$。求 $f$ 在点 $A$ 处沿由 $A$ 指向 $B$ 方向的方向导数，并指出在点 $A$ 处沿什么单位方向的方向导数最小、最小值是多少。（改编自北航复习重点与 2023 春期中选择题第 2 题）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：多项式处处可微，可放心使用梯度点积公式。第一步先算梯度 $\nabla f(A)$，第二步算出向量 $\overrightarrow{AB} = B - A$ **并除以它的模长单位化**（2023 春期中选择题正是把未除 $\sqrt{2}$ 的结果设成错误选项抓粗心考生！），第三步点乘即得。

**完整解答**：

**第 1 步**，**求点 $A(2, -1, 1)$ 处的梯度**：
$\nabla f(x, y, z) = (2y,\ 2x,\ -2z)$，代入 $A(2, -1, 1)$ 得

$$
\nabla f(A) = (-2,\ 4,\ -2).
$$

**第 2 步**，**将方向向量 $\overrightarrow{AB}$ 单位化**：
$\overrightarrow{AB} = (3 - 2,\ 1 - (-1),\ -1 - 1) = (1,\ 2,\ -2)$，其模长 $\lVert \overrightarrow{AB} \rVert = \sqrt{1^2 + 2^2 + (-2)^2} = 3$。故单位方向向量为

$$
\mathbf{e}_{AB} = \left(\frac{1}{3},\ \frac{2}{3},\ -\frac{2}{3}\right).
$$

**第 3 步**，**计算方向导数与最小方向导数**：

$$
\left.\frac{\partial f}{\partial \overrightarrow{AB}}\right|_{A} = \nabla f(A) \cdot \mathbf{e}_{AB} = (-2)\cdot\frac{1}{3} + 4\cdot\frac{2}{3} + (-2)\cdot\left(-\frac{2}{3}\right) = \frac{-2 + 8 + 4}{3} = \frac{10}{3}.
$$

梯度模长为 $\lVert \nabla f(A) \rVert = \sqrt{(-2)^2 + 4^2 + (-2)^2} = \sqrt{24} = 2\sqrt{6}$。
故沿负梯度单位方向 $-\frac{\nabla f(A)}{\lVert \nabla f(A) \rVert} = \left(\frac{1}{\sqrt{6}},\ -\frac{2}{\sqrt{6}},\ \frac{1}{\sqrt{6}}\right)$ 时方向导数最小，**最小值为 $-2\sqrt{6}$**。

**易错提醒**：方向向量是“终点减起点” $B - A$ 而不是 $A - B$；点乘前忘记除以模长 $3$ 会把答案算成 $10$，白白丢掉一半分！

</details>

**思考与小练 2（含绝对值因子的抽象可微性证明真题）**：设二元函数 $f(x, y) = \lvert x - y \rvert \varphi(x, y)$，其中 $\varphi(x, y)$ 在点 $(0, 0)$ 的某个邻域内连续且 $\varphi(0, 0) = 0$。证明 $f(x, y)$ 在点 $(0, 0)$ 处可微。（2025 春期中真题第 二.4 题，提示：在绝对值不可导的折痕上乘一个在此处取零的连续函数，能不能把尖角磨平？）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：题设只给了 $\varphi$ 连续，没给 $\varphi$ 可导，所以绝不能对乘积求导，**必须严格走定义三步法**！先用定义算出 $f_x(0,0)$ 和 $f_y(0,0)$，再把 $\frac{\lvert x - y \rvert}{\sqrt{x^2+y^2}}$ 用三角不等式或 Cauchy-Schwarz 不等式框在常数以内，靠 $\varphi(x,y) \to 0$ 把余项极限压成 $0$！

**完整解答**：

**第 1 步**，**按定义求 $(0, 0)$ 处的两个一阶偏导数**：已知 $f(0, 0) = 0$。

$$
f_x(0, 0) = \lim_{x \to 0} \frac{f(x, 0) - f(0, 0)}{x} = \lim_{x \to 0} \frac{\lvert x \rvert \varphi(x, 0)}{x}.
$$

因 $\left\lvert \frac{\lvert x \rvert}{x} \right\rvert = 1$ 有界，且由 $\varphi$ 在 $(0,0)$ 连续知 $\lim_{x\to 0} \varphi(x, 0) = \varphi(0, 0) = 0$（有界量乘无穷小），故 **$f_x(0, 0) = 0$**。
同理，$f_y(0, 0) = \lim_{y \to 0} \frac{\lvert -y \rvert \varphi(0, y)}{y} = 0$。

**第 2 步**，**验证全微分定义余项极限**：对 $(x, y) \ne (0, 0)$，考察

$$
\left\lvert \frac{f(x, y) - f(0, 0) - 0 \cdot x - 0 \cdot y}{\sqrt{x^2 + y^2}} \right\rvert = \frac{\lvert x - y \rvert}{\sqrt{x^2 + y^2}} \cdot \lvert \varphi(x, y) \rvert.
$$

由不等式 $(x - y)^2 \le 2(x^2 + y^2)$，得 $0 \le \frac{\lvert x - y \rvert}{\sqrt{x^2 + y^2}} \le \sqrt{2}$。于是

$$
0 \le \left\lvert \frac{f(x, y) - 0}{\sqrt{x^2 + y^2}} \right\rvert \le \sqrt{2} \lvert \varphi(x, y) \rvert.
$$

因 $\varphi(x, y)$ 在 $(0, 0)$ 连续且 $\varphi(0, 0) = 0$，当 $(x, y) \to (0, 0)$ 时 $\sqrt{2}\lvert \varphi(x, y) \rvert \to 0$。由夹逼定理知

$$
\lim_{(x,y)\to(0,0)} \frac{f(x, y) - f(0, 0) - f_x(0,0)x - f_y(0,0)y}{\sqrt{x^2 + y^2}} = 0,
$$

故 $f(x, y)$ 在点 $(0, 0)$ 处**可微**（且 $\mathrm{d}f(0, 0) = 0$）。

**易错提醒**：算 $f_x(0,0)$ 时绝对值是 $\lvert x \rvert$ 而不是 $x$，$\frac{\lvert x \rvert}{x}$ 左右极限是 $\pm 1$ 不存在，全靠后面的 $\varphi(x,0) \to 0$ 救场才让偏导数等于 $0$；如果 $\varphi(0,0) \ne 0$，偏导数当场不存在！

</details>

**思考与小练 3（连续、偏导与可微综合判定压轴真题）**：分别讨论下列两个真题函数在原点 $(0, 0)$ 处的连续性、偏导数存在性与可微性：
(1) $f(x, y) = \begin{cases} \frac{x y^3}{x^2 + y^4}, & (x, y) \ne (0, 0), \\ 0, & (x, y) = (0, 0) \end{cases}$（2023 春期中第 六 题）；
(2) $g(x, y) = \begin{cases} \frac{\sin(x^3 + y^3)}{x^2 + y^2}, & (x, y) \ne (0, 0), \\ 0, & (x, y) = (0, 0) \end{cases}$（2024 春期中第 七 题）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：这两道题是北航期中最后一道大题的双生模板，正好一正一反！(1) 分母 $x^2+y^4$ 约掉 $x^2 sim y^4$ 后分子是 $y^5$，连续且偏导都为 $0$，但除以 $\rho = \sqrt{x^2+y^2}$ 后分母多乘了一个 $y$，在可微这一步轰然倒塌；(2) 注意当 $y=0$ 时 $g(x,0) = \frac{\sin x^3}{x^2} \sim x$，所以**一阶偏导不是 $0$ 而是 $1$**！千万别漏减 $1 \cdot x + 1 \cdot y$！

**完整解答**：

**对函数 (1) $f(x, y)$**：

1. **连续性**：当 $(x, y) \ne (0, 0)$ 时，由 $x^2 + y^4 \ge 2 \lvert x \rvert y^2$，有 $\lvert f(x, y) \rvert \le \frac{\lvert x \rvert \lvert y \rvert^3}{2 \lvert x \rvert y^2} = \frac{1}{2}\lvert y \rvert \to 0 = f(0, 0)$（$xy=0$ 时亦成立），故在 $(0, 0)$ **连续**。
2. **偏导数**：因 $f(x, 0) \equiv 0, f(0, y) \equiv 0$，故 **$f_x(0, 0) = 0,\ f_y(0, 0) = 0$**（均存在）。
3. **可微性**：考察余项比值 $I = \frac{x y^3}{(x^2 + y^4)\sqrt{x^2 + y^2}}$。令动点沿抛物线 $x = y^2\ (y > 0, y \to 0^+)$ 趋于 $(0, 0)$：

$$
\lim_{y \to 0^+} \frac{y^2 \cdot y^3}{(y^4 + y^4)\sqrt{y^4 + y^2}} = \lim_{y \to 0^+} \frac{y^5}{2 y^4 \cdot y \sqrt{y^2 + 1}} = \frac{1}{2} \ne 0!
$$

   余项极限不为 $0$（事实上沿 $x=0$ 为 $0$，极限不存在），故 $f(x, y)$ 在 $(0, 0)$ **不可微**！

**对函数 (2) $g(x, y)$**：

**第 1 步**，**连续性**：在 $(0, 0)$ 去心邻域内，利用 $\lvert \sin u \rvert \le \lvert u \rvert$ 及 $\lvert x \rvert \le r, \lvert y \rvert \le r$（$r = \sqrt{x^2+y^2}$）：

$$
\lvert g(x, y) \rvert \le \frac{\lvert x \rvert^3 + \lvert y \rvert^3}{r^2} \le \frac{2 r^3}{r^2} = 2r \xrightarrow{r \to 0^+} 0 = g(0, 0),
$$

故在 $(0, 0)$ **连续**。

**第 2 步**，**偏导数**：

$$
g_x(0, 0) = \lim_{x \to 0} \frac{g(x, 0) - 0}{x} = \lim_{x \to 0} \frac{\sin x^3}{x^3} = 1, \qquad g_y(0, 0) = \lim_{y \to 0} \frac{\sin y^3}{y^3} = 1.
$$

两个一阶偏导数均存在且**都等于 $1$**！

**第 3 步**，**可微性**：考察余项比值（必须减去 $1\cdot x + 1\cdot y$！）：

$$
\frac{g(x, y) - 0 - x - y}{\sqrt{x^2 + y^2}} = \frac{\sin(x^3 + y^3) - (x + y)(x^2 + y^2)}{(x^2 + y^2)^{3/2}}.
$$

当 $x = y > 0$ 且 $x \to 0^+$ 时，$\sin(2x^3) = 2x^3 + O(x^9)$，而 $(x+y)(x^2+y^2) = 2x \cdot 2x^2 = 4x^3$！代入分子并没有抵消干净：

$$
\lim_{x \to 0^+} \frac{2x^3 - 4x^3 + O(x^9)}{(2x^2)^{3/2}} = \lim_{x \to 0^+} \frac{-2x^3}{2\sqrt{2} x^3} = -\frac{1}{\sqrt{2}} \ne 0!
$$

因此 $g(x, y)$ 在 $(0, 0)$ 同样**不可微**！

**易错提醒**：第 (2) 题是考场上杀伤力极大的“伪装可微题”——很多人一见 $\sin(x^3+y^3) \sim x^3+y^3$ 分子三次、分母二次就以为光滑可微，却没算清楚 $(x^3+y^3) - (x+y)(x^2+y^2) = -xy(x+y)$ 依然是三次齐次式，除以 $\rho^3$ 根本不趋于 $0$！严格走完第三步验算才能躲过此劫。

</details>
