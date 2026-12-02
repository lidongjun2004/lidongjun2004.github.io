---
title: "约束最优性条件：可行方向、Fritz John 与 KKT"
description: "从起作用约束与可行下降方向集空交出发，用 Gordan 定理推导 Fritz John 条件，剖析 LICQ 约束规范如何导出 KKT 一阶与二阶条件并演练历年真题"
date: 2026-08-24
updated: 2026-12-03
tags: ["数学"]
---

## 站在墙壁角落里，为什么梯度不为零也是极小点

回到整门课第一讲提出的那个问题：当变量被不等式和等式墙壁围住时，考察北航课程标准形式的非线性规划 $(NP)$：

$$
\begin{aligned}
\min \quad & f(x) \\
\text{s.t.} \quad & g_i(x) \ge 0, \quad i = 1, 2, \dots, m \\
& h_j(x) = 0, \quad j = 1, 2, \dots, l
\end{aligned}
$$

记可行域为 $S = \{x \in \mathbb{R}^n \mid g_i(x) \ge 0\ (i=1,\dots,m),\ h_j(x) = 0\ (j=1,\dots,l)\}$。

想象一个小球顺着斜坡滚到两面墙的交角 $\bar{x}$ 处停稳了。此时重力（负梯度 $-\nabla f(\bar{x})$）明明还在使劲往墙外拉它，**$\nabla f(\bar{x}) \ne 0$**！小球为什么滚不动了？因为墙壁提供了指向墙内的**支持力** $\sum w_i \nabla g_i(\bar{x})$（注意墙只能往里“推”小球而不能往外“吸”小球，所以支持力系数必须非负 $w_i \ge 0$！），把向外的拉力 $-\nabla f(\bar{x})$ 严丝合缝地平衡抵消了：

$$
-\nabla f(\bar{x}) + \sum_{i \in I(\bar{x})} w_i \nabla g_i(\bar{x}) = 0 \iff \nabla f(\bar{x}) - \sum_{i \in I(\bar{x})} w_i \nabla g_i(\bar{x}) = 0, \qquad w_i \ge 0
$$

而那些离小球还隔着十万八千里的墙壁（在 $\bar{x}$ 处严格满足 $g_i(\bar{x}) > 0$，压根没挨着小球），当然不可能给小球施加任何支持力，它们的乘子必然是 **$w_i = 0$**！

这幅中学生都能听懂的“墙壁受力平衡图”，就是大名鼎鼎的 **Karush-Kuhn-Tucker（KKT）条件**的全部物理真相！接下来我们用第 10 讲铸好的 Gordan 定理把这幅图像变成滴水不漏的数学定理，尤其要看清一个惊心动魄的细节：**在什么样的畸形墙角处，这套受力平衡会突然失灵？**

## 起作用约束、可行方向锥与几何必要条件

### 起作用约束（积极约束 / 紧约束）

给定可行点 $\bar{x} \in S$，所有的不等式约束 $g_i(x) \ge 0$ 在点 $\bar{x}$ 处立刻分化成两个阵营：

- **起作用约束（Active Constraint，亦称紧约束或积极约束）**：在 $\bar{x}$ 处恰好卡在边界等号上的约束 **$g_i(\bar{x}) = 0$**。我们将起作用不等式约束的下标集合记为：

  $$
  I(\bar{x}) = \{ i \in \{1, 2, \dots, m\} \mid g_i(\bar{x}) = 0 \}
  $$

  所有的等式约束 $h_j(\bar{x}) = 0$ 天生永远起作用。
- **非起作用约束（松约束）**：满足严格不等式 $g_i(\bar{x}) > 0$ 的约束（$i \notin I(\bar{x})$）。只要 $g_i$ 在 $\bar{x}$ 处连续，在 $\bar{x}$ 的一个小邻域内恒有 $g_i(x) > 0$，它们对 $\bar{x}$ 附近的微小移动**没有任何阻拦作用**！

（考场填空题提醒：2021 秋、2022 秋期末卷第一题都考了“在点 $(4,0)^T$ 处起作用的约束有哪些”——**千万别漏抄非负变量约束里的 $x_2 \ge 0$**！把每一条满足等号的原始不等式完整写上去！）

### 可行方向锥 $D(\bar{x})$ 与内方向锥 $G_0(\bar{x})$

站在可行点 $\bar{x} \in S$，往哪个非零方向 $d \ne 0$ 迈小步不会撞出可行域？

- **可行方向定义**：设 $d \ne 0$，若存在正数 $\delta > 0$，使得对**一切**步长 $\lambda \in (0, \delta)$ 都有 $\bar{x} + \lambda d \in S$，则称 $d$ 为集合 $S$ 在点 $\bar{x}$ 处的**可行方向**；全体可行方向构成的集合记作**可行方向锥 $D(\bar{x})$**。
- **几何必要条件（定理 1）**：若 $\bar{x} \in S$ 是局部极小点，则 $\bar{x}$ 处**绝不存在既是可行方向又是下降方向的向量**（可行下降方向集为空）：

$$
F_0(\bar{x}) \cap D(\bar{x}) = \emptyset, \qquad \text{其中 } F_0(\bar{x}) = \{ d \mid \nabla f(\bar{x})^T d < 0 \}
$$

（否则取 $d \in F_0(\bar{x}) \cap D(\bar{x})$，对充分小的 $\lambda > 0$ 既有 $\bar{x} + \lambda d \in S$ 又有 $f(\bar{x} + \lambda d) < f(\bar{x})$，直接推翻局部极小！）

但非线性不等式围出的 $D(\bar{x})$ 可能带有弯曲边界不好直接套线性代数，我们先把不等式约束（暂时先看纯不等式问题 $\min\{f(x) \mid g_i(x) \ge 0\}$）做一次一阶线性化，定义**局部内方向锥**：

$$
G_0(\bar{x}) = \big\{ d \in \mathbb{R}^n \;\big|\; \nabla g_i(\bar{x})^T d > 0,\ \forall i \in I(\bar{x}) \big\}
$$

为什么 $G_0(\bar{x}) \subseteq D(\bar{x})$？因为对起作用约束 $i \in I(\bar{x})$，$g_i(\bar{x}) = 0$，只要方向导数 $\nabla g_i(\bar{x})^T d > 0$，迈出微小正步长 $\lambda \in (0, \delta_1)$ 就有 $g_i(\bar{x} + \lambda d) > g_i(\bar{x}) = 0$（往墙里走了！）；而对非起作用约束 $i \notin I(\bar{x})$，原本 $g_i(\bar{x}) > 0$，由连续性在 $\lambda \in (0, \delta_2)$ 内依然保持 $>0$！取 $\delta = \min(\delta_1, \delta_2)$，便证得 $G_0(\bar{x}) \subseteq D(\bar{x})$，从而局部极小点必然满足：

$$
F_0(\bar{x}) \cap G_0(\bar{x}) = \emptyset
$$

## Fritz John 条件与约束规范：为什么会有 $w_0 = 0$ 的尖点陷阱

### 用 Gordan 定理三行导出 Fritz John 必要条件

把刚得到的 $F_0(\bar{x}) \cap G_0(\bar{x}) = \emptyset$ 翻译成向量不等式：在局部极小点 $\bar{x}$ 处，关于方向 $d \in \mathbb{R}^n$ 的严格线性不等式组：

$$
\begin{cases}
\nabla f(\bar{x})^T d < 0 \\
-\nabla g_i(\bar{x})^T d < 0, \quad \forall i \in I(\bar{x})
\end{cases}
\qquad (\text{即矩阵形式 } A d < 0)
$$

**无解**！直接呼叫第 10 讲的 **Gordan 定理**：$Ad < 0$ 无解 $\Longleftrightarrow$ 存在**不全为零的非负实数** $w_0 \ge 0$ 及 $w_i \ge 0\ (i \in I(\bar{x}))$，使得 $A^T w = 0$，展开就是 **Fritz John（FJ）一阶必要条件**（补上等式约束和互补松弛写全）：

$$
\begin{cases}
w_0 \nabla f(\bar{x}) - \sum_{i=1}^m w_i \nabla g_i(\bar{x}) - \sum_{j=1}^l v_j \nabla h_j(\bar{x}) = 0 \\
w_i g_i(\bar{x}) = 0, \quad i = 1, \dots, m \\
w_0 \ge 0, \quad w_i \ge 0 \ (i=1,\dots,m), \quad (w_0, w_1, \dots, w_m, v_1, \dots, v_l) \ne 0
\end{cases}
$$

### 致命缺陷：如果 $w_0 = 0$ 会发生什么？（陆玫课件两大经典反例）

仔细盯住 Fritz John 式子最前面的目标乘子 **$w_0 \ge 0$**！

- 如果 **$w_0 > 0$**，我们把整条方程两边同除以正数 $w_0$（重新令 $\tilde{w}_i = w_i / w_0 \ge 0,\ \tilde{v}_j = v_j / w_0$），$w_0$ 变成漂亮的 $1$，当场就得到了 KKT 条件！
- 可万一 **$w_0 = 0$** 呢？！一旦 $w_0 = 0$，$0 \cdot \nabla f(\bar{x}) = 0$ **把目标函数 $f(x)$ 彻底抹杀了**！不管你优化什么目标函数，只要约束自己在那儿拧巴着让 $\sum_{i \in I} w_i \nabla g_i(\bar{x}) = 0$，它就自动混成了 Fritz John 点！看课件里的两个震撼反例：

1. **反例 A（无关点全混成 FJ 点）**：$\min\ (x_1 - 1)^2 + (x_2 - 1)^2$，$\text{s.t. } g_1(x) = (1 - x_1 - x_2)^3 \ge 0,\ x_1, x_2 \ge 0$。真正最优解只有 $(\tfrac{1}{2}, \tfrac{1}{2})^T$ 一个点；但在整条斜边 $x_1 + x_2 = 1$ 上的**每一个点**，都有 $\nabla g_1(x) = -3(1-x_1-x_2)^2 (1, 1)^T = (0, 0)^T$！于是只要取 $w_0 = 0, w_1 = 1 > 0, w_2=w_3=0$，斜边上无穷多个非最优解全都混成了 Fritz John 点！
2. **反例 B（全局最优解居然不是 KKT 点！——Kuhn-Tucker 尖点反例）**：

$$
\min\ f(x) = -x_1, \qquad \text{s.t. } g_1(x) = -x_2 + (1 - x_1)^3 \ge 0,\ g_2(x) = x_2 \ge 0
$$

  画图一看：可行域夹在横轴 $x_2 = 0$ 上方与三次曲线 $x_2 = (1 - x_1)^3$ 下方，向右收束成一个极其尖锐的鸭嘴尖角，最右端顶点 $\bar{x} = (1, 0)^T$ 毫无疑问是**唯一全局最优解**（最小目标值 $-1$）！
  可是我们在最优解 $\bar{x} = (1, 0)^T$ 处算梯度（两条约束都起作用 $I = \{1, 2\}$）：

$$
\nabla f(1,0) = \begin{pmatrix} -1 \\ 0 \end{pmatrix}, \qquad \nabla g_1(1,0) = \begin{pmatrix} 0 \\ -1 \end{pmatrix}, \qquad \nabla g_2(1,0) = \begin{pmatrix} 0 \\ 1 \end{pmatrix}
$$

  代进 FJ 方程 $w_0 \begin{pmatrix}-1\\0\end{pmatrix} - w_1 \begin{pmatrix}0\\-1\end{pmatrix} - w_2 \begin{pmatrix}0\\1\end{pmatrix} = \begin{pmatrix}0\\0\end{pmatrix}$：第一行 $-w_0 = 0$ **无情地逼死 $w_0 = 0$**（取 $w_1 = w_2 = 1$ 是 FJ 点）！如果我们强令 $w_0 = 1$ 写 KKT 方程 $\begin{pmatrix}-1\\0\end{pmatrix} = w_1 \begin{pmatrix}0\\-1\end{pmatrix} + w_2 \begin{pmatrix}0\\1\end{pmatrix}$，第一行 $-1 = 0$ **直接无解**！也就是说，全局最优解 $(1,0)^T$ **根本不是 KKT 点**！

罪魁祸首在哪儿？就在 $(1,0)^T$ 处两个起作用约束的梯度 $\nabla g_1 = (0,-1)^T$ 与 $\nabla g_2 = (0,1)^T$ **共线反向（线性相关）**！

### 线性无关约束规范（LICQ）与 KKT 一阶必要条件

为了封杀 $w_0 = 0$ 这种病态几何尖角，我们加上最常用、最好验的**约束规范（Constraint Qualification，简称 CQ）**——**线性无关约束规范（LICQ）**：

在可行点 $\bar{x}$ 处，全体**起作用不等式约束的梯度与全体等式约束的梯度构成的向量组**线性无关：

$
\big\{ \nabla g_i(\bar{x}) \ (i \in I(\bar{x})),\ \nabla h_j(\bar{x}) \ (j = 1, \dots, l) \big\} \quad \text{线性无关}
$

一旦 LICQ 成立，再看 Fritz John 方程 $w_0 \nabla f(\bar{x}) - \sum_{i \in I} w_i \nabla g_i(\bar{x}) - \sum_{j=1}^l v_j \nabla h_j(\bar{x}) = 0$：假如 $w_0 = 0$，由线性无关性立刻迫使所有 $w_i = 0$ 且所有 $v_j = 0$，与乘子“不全为零”矛盾！因此必有 **$w_0 > 0$**，两边同除以 $w_0$ 即得 **KKT 一阶必要条件**！

引入**广义 Lagrange 函数** $L(x, w, v) = f(x) - \sum_{i=1}^m w_i g_i(x) - \sum_{j=1}^l v_j h_j(x)$，标准 KKT 条件由四大块共五组式子组成：

$$
\begin{cases}
\nabla_x L(\bar{x}, w, v) = \nabla f(\bar{x}) - \sum_{i=1}^m w_i \nabla g_i(\bar{x}) - \sum_{j=1}^l v_j \nabla h_j(\bar{x}) = 0 & (\text{梯度平衡方程}) \\
g_i(\bar{x}) \ge 0 \ (i=1,\dots,m), \quad h_j(\bar{x}) = 0 \ (j=1,\dots,l) & (\text{原始可行性}) \\
w_i \ge 0, \quad i = 1, 2, \dots, m & (\text{不等式乘子非负 } v_j \text{ 无符号限制}) \\
w_i g_i(\bar{x}) = 0, \quad i = 1, 2, \dots, m & (\text{互补松弛条件})
\end{cases}
$$

（**正负号防坑口诀**：北航标准用 $g_i(x) \ge 0$ 配 $-w_i g_i(x)$，$w_i \ge 0$；如果某道题像 2022 秋第五题那样写成 **$g_i(x) \le 0$**，只需改号为 $-g_i(x) \ge 0$，Lagrange 函数自动变成 **$f(x) + \sum \mu_i g_i(x)$（$\mu_i \ge 0$）**！考场做计算题时，我强烈建议**第一步先把所有不等式统统移项整理成 $g_i(x) \ge 0$**，永远只套一套 $\nabla f - \sum w_i \nabla g_i - \sum v_j \nabla h_j = 0,\ w_i \ge 0$，一辈子不会写反符号！）

（补充提醒：除了 LICQ 外，如果所有约束 $g_i, h_j$ 本身全是**线性函数**——称为线性约束规范 LCQ——哪怕梯度线性相关，无需 LICQ 也直接保证局部最优解必满足 KKT 条件！）

## KKT 何时足够判最优：凸规划一阶充分与非凸二阶条件

算出了 KKT 点 $\bar{x}$，它是不是极小点？跟无约束驻点一样，KKT 本身只是“一阶必要条件”（比如圆上求最小值时，最大值点也是 KKT 点！）。要完成最后一击判定“是极小点”，走下面两条大道：

### 大道一：凸规划 KKT 一阶充分定理（最省力王牌！）

**定理（一阶充分条件）**：在标准问题 $(NP)$ 中，若 **$f(x)$ 是凸函数、每个 $g_i(x)$ 是凹函数、每个 $h_j(x)$ 是线性函数**（即 $(NP)$ 为**凸规划**），且可行点 $\bar{x}$ 满足 KKT 条件，则 $\bar{x}$ **直接就是全局最优解**（连 Hessian 都不用算）！

**四行漂亮证明（期末必背）**：任取可行点 $x \in S$（满足 $g_i(x) \ge 0,\ h_j(x) = 0$）。

1. 由 $f$ 凸的一阶切线不等式：$f(x) \ge f(\bar{x}) + \nabla f(\bar{x})^T (x - \bar{x})$；
2. 代入 KKT 梯度平衡式 $\nabla f(\bar{x}) = \sum_{i \in I(\bar{x})} w_i \nabla g_i(\bar{x}) + \sum_{j=1}^l v_j \nabla h_j(\bar{x})$：

   $$
   f(x) \ge f(\bar{x}) + \sum_{i \in I(\bar{x})} w_i \nabla g_i(\bar{x})^T (x - \bar{x}) + \sum_{j=1}^l v_j \nabla h_j(\bar{x})^T (x - \bar{x})
   $$

3. 对 $i \in I(\bar{x})$，因为 **$g_i$ 是凹函数**（即 $-g_i$ 凸），有 $g_i(x) \le g_i(\bar{x}) + \nabla g_i(\bar{x})^T (x - \bar{x})$，移项结合 $g_i(\bar{x})=0$ 与 $g_i(x) \ge 0$ 得 **$\nabla g_i(\bar{x})^T (x - \bar{x}) \ge g_i(x) - 0 \ge 0$**（再乘 $w_i \ge 0$ 仍 $\ge 0$！）；
4. 对线性函数 $h_j$，恒有 $\nabla h_j(\bar{x})^T (x - \bar{x}) = h_j(x) - h_j(\bar{x}) = 0 - 0 = 0$！
代回第 2 步立即得到对一切 $x \in S$ 有 **$f(x) \ge f(\bar{x})$**，全局最优得证！

### 大道二：一般非凸规划的二阶必要与二阶充分条件（临界锥 $G$）

如果原问题**不是**凸规划（比如含非线性等式 $x_1^2 + x_2^2 - 1 = 0$，或者目标非凸），就必须请出广义 Lagrange 函数对 $x$ 的二阶 Hessian 矩阵：

$$
\nabla_{xx}^2 L(\bar{x}, w, v) = \nabla^2 f(\bar{x}) - \sum_{i=1}^m w_i \nabla^2 g_i(\bar{x}) - \sum_{j=1}^l v_j \nabla^2 h_j(\bar{x})
$$

**核心关键点**：无约束极小要求 $\nabla^2 f(\bar{x})$ 在整个空间 $\mathbb{R}^n$ 上正定；而约束极小**绝不要求 $\nabla_{xx}^2 L$ 在全空间正定**，只需要它在沿着约束切面移动的**临界锥（切子空间）$G$** 上正定！按陆玫课件标准定义：

$$
G = \left\{ d \in \mathbb{R}^n \setminus \{0\} \;\middle|\; \begin{aligned}
\nabla g_i(\bar{x})^T d &= 0, && \forall i \in I(\bar{x}) \text{ 且 } w_i > 0 \\
\nabla g_i(\bar{x})^T d &\ge 0, && \forall i \in I(\bar{x}) \text{ 且 } w_i = 0 \\
\nabla h_j(\bar{x})^T d &= 0, && j = 1, 2, \dots, l
\end{aligned} \right\}
$$

（为什么 $w_i > 0$ 的起作用不等式会收紧成等式 $\nabla g_i(\bar{x})^T d = 0$？因为如果往墙内走 $\nabla g_i^T d > 0$，一阶方向导数 $\nabla f(\bar{x})^T d = \sum w_i \nabla g_i^T d > 0$ 一阶就已经严格上升了！只有贴着 $w_i > 0$ 的墙面切向滑行使一阶变化归零 $\nabla f^T d = 0$ 的那些临界方向 $d \in G$，才需要靠二阶曲率 $d^T \nabla_{xx}^2 L d$ 来定生死！）

- **二阶必要条件**：设 $\bar{x}$ 为局部最优解，$f, g_i, h_j \in C^2$ 且在 $\bar{x}$ 处满足 LICQ，则存在乘子 $(w, v)$ 使 $(\bar{x}, w, v)$ 满足 KKT 条件，且对一切 $d \in G$ 有 **$d^T \nabla_{xx}^2 L(\bar{x}, w, v) d \ge 0$**（在 $G$ 上半正定）。
- **二阶充分条件**：设可行点 $\bar{x}$ 存在乘子 $(w, v)$ 满足 KKT 条件，且对**一切非零向量 $d \in G$** 都有严格正性 **$d^T \nabla_{xx}^2 L(\bar{x}, w, v) d > 0$**（在 $G$ 上正定；特例：若算出来 $G = \emptyset$，空集上条件真空成立，直接是严格局部极小点！），则 $\bar{x}$ 必为**严格局部最优解**！

## 真题完整手算示范：2022 秋北航期末第三大题（14 分）

> 用 KKT 条件求解约束问题 $\min\ f(x) = x_1 x_2$，$\text{s.t. } h(x) = x_1^2 + x_2^2 - 1 = 0$（要求：求出所有 KKT 点，并判断哪些点是局部最优）。

**第 1 步：验证 LICQ 并列出 KKT 方程组**
计算梯度：$\nabla f(x) = (x_2, x_1)^T$，$\nabla h(x) = (2x_1, 2x_2)^T$。在单位圆 $x_1^2 + x_2^2 = 1$ 上任意点 $(x_1, x_2) \ne (0,0)$，单个非零向量 $\nabla h(x) \ne 0$ 恒线性无关（LICQ 处处成立！）。
构造 $L(x, v) = x_1 x_2 - v(x_1^2 + x_2^2 - 1)$，KKT 方程组为：

$$
\begin{cases}
x_2 - 2v x_1 = 0 \\
x_1 - 2v x_2 = 0 \\
x_1^2 + x_2^2 - 1 = 0
\end{cases}
$$

**第 2 步：不漏根解出全部 4 组 KKT 点**
将第 1 式 $x_2 = 2v x_1$ 代入第 2 式得 $x_1 (1 - 4v^2) = 0$。若 $x_1 = 0$ 则 $x_2 = 0$ 违背圆方程 $x_1^2 + x_2^2 = 1$！故 $x_1 \ne 0$，必有 $4v^2 = 1 \implies v = \pm \dfrac{1}{2}$：

- 当 **$v = \dfrac{1}{2}$** 时：$x_2 = x_1$，代入 $2x_1^2 = 1$ 得两组 KKT 点：
  ① $x^{(1)} = \left(\dfrac{1}{\sqrt{2}},\ \dfrac{1}{\sqrt{2}}\right)^T,\ v = \dfrac{1}{2}$；② $x^{(2)} = \left(-\dfrac{1}{\sqrt{2}},\ -\dfrac{1}{\sqrt{2}}\right)^T,\ v = \dfrac{1}{2}$。
- 当 **$v = -\dfrac{1}{2}$** 时：$x_2 = -x_1$，代入 $2x_1^2 = 1$ 得另外两组 KKT 点：
  ③ $x^{(3)} = \left(\dfrac{1}{\sqrt{2}},\ -\dfrac{1}{\sqrt{2}}\right)^T,\ v = -\dfrac{1}{2}$；④ $x^{(4)} = \left(-\dfrac{1}{\sqrt{2}},\ \dfrac{1}{\sqrt{2}}\right)^T,\ v = -\dfrac{1}{2}$。

**第 3 步：用临界切子空间 $G$ 二阶条件逐一宣判**
注意本题含非线性等式，不是凸规划，必须用二阶条件！写出 $\nabla_{xx}^2 L(x, v) = \begin{pmatrix} -2v & 1 \\ 1 & -2v \end{pmatrix}$：

1. **检验 ③ $x^{(3)} = \left(\tfrac{1}{\sqrt{2}}, -\tfrac{1}{\sqrt{2}}\right)^T$ 与 ④ $x^{(4)} = \left(-\tfrac{1}{\sqrt{2}}, \tfrac{1}{\sqrt{2}}\right)^T$（皆对应 $v = -\tfrac{1}{2}$）**：
   此时 $\nabla_{xx}^2 L = \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$（注意它在全空间 $\mathbb{R}^2$ 上行列式为 $0$ 并不是正定的，但在切子空间 $G$ 上却是正定的！）。
   切子空间为 $G = \{d = (d_1, d_2)^T \ne 0 \mid \nabla h^T d = 0\}$：对 ③ 有 $\sqrt{2}d_1 - \sqrt{2}d_2 = 0 \implies d_2 = d_1$；对 ④ 同样有 $-\sqrt{2}d_1 + \sqrt{2}d_2 = 0 \implies d_2 = d_1$！
   任取 $d = (t, t)^T \in G$（$t \ne 0$），代入二次型：

   $$
   d^T \nabla_{xx}^2 L d = \begin{pmatrix} t & t \end{pmatrix} \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix} \begin{pmatrix} t \\ t \end{pmatrix} = 4t^2 > 0
   $$

   二阶充分条件严格成立！故 **$x^{(3)}$ 和 $x^{(4)}$ 都是严格局部极小点**（由于圆周是紧集且函数连续，比较函数值 $-\tfrac{1}{2} < \tfrac{1}{2}$，它们同时也是全局最优解！）。
2. **检验 ① $x^{(1)}$ 与 ② $x^{(2)}$（皆对应 $v = \tfrac{1}{2}$）**：
   此时 $\nabla_{xx}^2 L = \begin{pmatrix} -1 & 1 \\ 1 & -1 \end{pmatrix}$，切子空间满足 $d_1 + d_2 = 0 \implies d = (t, -t)^T\ (t \ne 0)$。代入得 $d^T \nabla_{xx}^2 L d = -(t - (-t))^2 = -4t^2 < 0$，违背二阶必要条件（实际上是严格局部极大点），故 ① 和 ② **不是局部极小点**。

**思考与小练 1**：（2021 秋北航期末第三大题，20 分）给定非线性规划：

$$
\begin{aligned}
\min \quad & \frac{1}{4} x_1^2 - x_1 - \frac{1}{2} x_2 \\
\text{s.t.} \quad & x_1^2 + 2x_2^2 \le 1 \\
& x_1^2 \le x_2 \\
& x_1 \ge 0
\end{aligned}
$$

试问 $x^{(1)} = \left(\dfrac{1}{\sqrt{2}},\ \dfrac{1}{2}\right)^T$ 和 $x^{(2)} = (0, 0)^T$ 是否为上述问题的最优解？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第一步先把三条约束全部整理成标准 $\ge 0$ 形式！一眼看出这是**凸规划**（且在两点处均满足 LICQ），因此“最优解 $\Longleftrightarrow$ KKT 点”，解出乘子符号 $w_i \ge 0$ 立判生死！

**完整解答**：

1. **化标准形并验证凸规划**：整理为 $g_1(x) = 1 - x_1^2 - 2x_2^2 \ge 0$，$g_2(x) = x_2 - x_1^2 \ge 0$，$g_3(x) = x_1 \ge 0$。
   目标 $f$ 的 Hessian 为 $\operatorname{diag}(\tfrac{1}{2}, 0) \succeq 0$ 为凸函数；$g_1, g_2$ 的 Hessian 分别为 $\operatorname{diag}(-2,-4)$ 和 $\operatorname{diag}(-2,0)$ 均为凹函数，$g_3$ 线性——**原问题是标准凸规划**！
   计算梯度：$\nabla f = \left(\tfrac{1}{2}x_1 - 1,\ -\tfrac{1}{2}\right)^T$，$\nabla g_1 = (-2x_1, -4x_2)^T$，$\nabla g_2 = (-2x_1, 1)^T$，$\nabla g_3 = (1, 0)^T$。
2. **检验 $x^{(1)} = \left(\tfrac{1}{\sqrt{2}}, \tfrac{1}{2}\right)^T$**：
   代入验证 $g_1 = 1 - \tfrac{1}{2} - \tfrac{1}{2} = 0$，$g_2 = \tfrac{1}{2} - \tfrac{1}{2} = 0$，$g_3 = \tfrac{1}{\sqrt{2}} > 0$（可行，起作用集 $I = \{1, 2\}$，故 $w_3 = 0$）。列 KKT 梯度方程 $\nabla f - w_1 \nabla g_1 - w_2 \nabla g_2 = 0$：

   $$
   \begin{cases}
   \left(\frac{1}{2\sqrt{2}} - 1\right) - w_1 (-\sqrt{2}) - w_2 (-\sqrt{2}) = 0 \\
   -\frac{1}{2} - w_1 (-2) - w_2 (1) = 0
   \end{cases}
   \implies
   \begin{cases}
   w_1 + w_2 = \frac{\sqrt{2}}{2} - \frac{1}{4} \\
   2w_1 - w_2 = \frac{1}{2}
   \end{cases}
   $$

   两式相加得 $3w_1 = \dfrac{\sqrt{2}}{2} + \dfrac{1}{4} \implies w_1 = \dfrac{\sqrt{2}}{6} + \dfrac{1}{12} > 0$；代回得 $w_2 = \dfrac{\sqrt{2}}{3} - \dfrac{1}{3} = \dfrac{\sqrt{2}-1}{3} > 0$！全体乘子 $w_1, w_2, w_3 \ge 0$，KKT 条件成立。由凸规划一阶充分条件，**$x^{(1)}$ 是全局最优解**！
3. **检验 $x^{(2)} = (0, 0)^T$**：
   代入得 $g_1(0,0) = 1 > 0$（松约束，$w_1 = 0$），$g_2(0,0) = 0,\ g_3(0,0) = 0$（起作用集 $I = \{2, 3\}$）。注意在 $(0,0)^T$ 处 $\nabla g_2(0,0) = (0, 1)^T$ 与 $\nabla g_3(0,0) = (1, 0)^T$ **线性无关（LICQ 成立！）**，若是局部最优解必满足 KKT 条件：

   $$
   \begin{pmatrix} -1 \\ -\tfrac{1}{2} \end{pmatrix} - w_2 \begin{pmatrix} 0 \\ 1 \end{pmatrix} - w_3 \begin{pmatrix} 1 \\ 0 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix} \implies w_3 = -1 < 0,\quad w_2 = -\frac{1}{2} < 0
   $$

   乘子为负，KKT 必要条件不成立！由于 LICQ 已满足，直接断定 **$x^{(2)} = (0, 0)^T$ 不是最优解**。

**易错提醒**：用“不是 KKT 点 $\implies$ 不是局部最优解”做否定判决时，**必须写上一句“在 $x^{(2)}$ 处起作用约束梯度 $(0,1)^T, (1,0)^T$ 线性无关（满足 LICQ）”**！否则万一像前面尖点反例那样不满足 LICQ，不是 KKT 点也可能是最优解！

</details>

**思考与小练 2**：（2021 秋北航期末第四大题，10 分证明题）设可分离非线性规划为 $\min\ \sum_{j=1}^n f_j(x_j)$，$\text{s.t. } \sum_{j=1}^n x_j = M,\ x_j \ge 0\ (j=1,\dots,n)$，其中每个 $f_j$ 可微，$M > 0$。证明：若可行解 $\bar{x}$ 是局部最优解，则存在实数 $\bar{v}$，使得当 $\bar{x}_j > 0$ 时 $f'_j(\bar{x}_j) = \bar{v}$；当 $\bar{x}_j = 0$ 时 $f'_j(\bar{x}_j) \ge \bar{v}$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：所有约束全是线性函数（线性约束规范自动成立！），写出广义 Lagrange 函数 $L = \sum f_j(x_j) - \sum w_j x_j - v(\sum x_j - M)$，列 KKT 条件按 $\bar{x}_j > 0$ 与 $\bar{x}_j = 0$ 拆互补松弛即证！

**完整解答**：

1. 原问题的等式约束 $h(x) = \sum_{j=1}^n x_j - M = 0$ 与不等式约束 $g_j(x) = x_j \ge 0$ **全为线性函数**（线性约束规范成立；亦可直接验证：因为 $M > 0$，$\bar{x}$ 至少有一个分量 $\bar{x}_k > 0$，起作用下标集 $I(\bar{x})$ 至多含 $n-1$ 个单位向量 $e_j$，与全 $1$ 向量 $\nabla h = (1,\dots,1)^T$ 必定线性无关，LICQ 严格成立！）。
2. 因为 $\bar{x}$ 是局部最优解，必满足 KKT 必要条件：存在实数 $\bar{v} \in \mathbb{R}$ 和非负乘子 $w_1, \dots, w_n \ge 0$，使得对每一个 $j = 1, 2, \dots, n$：

   $$
   \begin{cases}
   f'_j(\bar{x}_j) - w_j - \bar{v} = 0 \\
   w_j \bar{x}_j = 0, \quad w_j \ge 0
   \end{cases}
   $$

3. 分两种情况讨论：
   - 当 **$\bar{x}_j > 0$** 时：由互补松弛 $w_j \bar{x}_j = 0$ 必有 $w_j = 0$，代入第 1 式即得 $f'_j(\bar{x}_j) = \bar{v}$；
   - 当 **$\bar{x}_j = 0$** 时：由 $w_j \ge 0$ 及第 1 式移项得 $f'_j(\bar{x}_j) - \bar{v} = w_j \ge 0$，即 $f'_j(\bar{x}_j) \ge \bar{v}$。证毕！

**易错提醒**：这道题有极美的经济学“边际成本均等化（注水原理）”含义：把总资源 $M$ 分给 $n$ 条生产线，所有真正开工（$\bar{x}_j > 0$）的产线边际成本 $f'_j(\bar{x}_j)$ 必须全部拉平等于同一个水准线 $\bar{v}$；而那些初始边际成本太高（$f'_j(0) \ge \bar{v}$）的产线则干脆关停置零（$\bar{x}_j = 0$）。

</details>

**思考与小练 3**：（2020 春北航期末第四大题 / 第 7 章作业第 9 题）考虑含参等式约束问题 $\min\ f(x) = (x_1 - 1)^2 + x_2^2$，$\text{s.t. } h(x) = x_1 - \dfrac{x_2^2}{\beta} = 0$，其中常数 $\beta > 0$。完整讨论对一切 $\beta > 0$，点 $\bar{x} = (0, 0)^T$ 是否为局部最优解（特别留意临界值 $\beta = 2$ 时二阶充分条件失效后怎么处理！）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先用 KKT 一二阶条件算出 $0 < \beta < 2$（负定排除）和 $\beta > 2$（正定入选）；而在 $\beta = 2$ 时切空间二次型等于 $0$，直接把约束 $x_1 = x_2^2 / \beta$ 代回目标函数看四次项符号一锤定音！

**完整解答**：

**方法一（KKT 二阶条件 + 临界点精确验证）**：

1. 在 $\bar{x} = (0, 0)^T$ 处，$\nabla f(0,0) = (-2, 0)^T$，$\nabla h(0,0) = (1, 0)^T \ne 0$（LICQ 成立）。列 KKT 方程 $\nabla f(0,0) - v \nabla h(0,0) = 0 \implies (-2 - v, 0)^T = (0, 0)^T \implies v = -2$，故对一切 $\beta > 0$，$(0,0)^T$ 都是 KKT 点。
2. 计算 $\nabla_{xx}^2 L(0, 0, -2)$ 与切子空间 $G$：
   因为 $L = (x_1 - 1)^2 + x_2^2 - (-2)\left(x_1 - \dfrac{x_2^2}{\beta}\right)$，二阶导矩阵与切空间为：

   $$
   \nabla_{xx}^2 L = \begin{pmatrix} 2 & 0 \\ 0 & 2 - \frac{4}{\beta} \end{pmatrix}, \qquad G = \{ d \ne 0 \mid \nabla h(0,0)^T d = d_1 = 0 \} = \{ (0, d_2)^T \mid d_2 \ne 0 \}
   $$

   对任意 $d = (0, d_2)^T \in G$，二次型为 **$d^T \nabla_{xx}^2 L d = \left(2 - \dfrac{4}{\beta}\right) d_2^2$**：
   - 当 **$\beta > 2$** 时：$2 - \dfrac{4}{\beta} > 0$，二阶充分条件成立，$(0,0)^T$ **是严格局部最优解**；
   - 当 **$0 < \beta < 2$** 时：$2 - \dfrac{4}{\beta} < 0$，违反二阶必要条件，$(0,0)^T$ **不是局部最优解**；
   - 当 **$\beta = 2$** 时：二次型等于 $0$，二阶判据无法下结论！将约束 $x_1 = \dfrac{x_2^2}{2}$ 代入原目标函数：

     $$
     f\left(\frac{x_2^2}{2}, x_2\right) = \left(\frac{x_2^2}{2} - 1\right)^2 + x_2^2 = 1 - x_2^2 + \frac{x_2^4}{4} + x_2^2 = 1 + \frac{x_2^4}{4} \ge 1 = f(0, 0)
     $$

     对一切 $(x_1, x_2) \ne (0,0)$ 严格大于 $1$！故 $\beta = 2$ 时 $(0,0)^T$ **依然是严格局部（且全局）最优解**！

**方法二（考场降维快解）**：对任意 $\beta > 0$，直接把 $x_1 = \dfrac{x_2^2}{\beta}$ 代入目标并令 $t = x_2^2 \ge 0$，得 $\phi(t) = 1 + \left(1 - \dfrac{2}{\beta}\right) t + \dfrac{t^2}{\beta^2}$。在 $t \ge 0$ 右邻域内，$t=0$ 为局部极小当且仅当 $1 - \dfrac{2}{\beta} \ge 0$，秒得 **$\beta \ge 2$ 时是局部最优解，$0 < \beta < 2$ 时不是**！

**易错提醒**：几何上看，我们是在求抛物线 $x_1 = x_2^2 / \beta$ 上离圆心 $(1, 0)$ 最近的点——圆 $(x_1-1)^2 + x_2^2 = 1$ 在原点处的曲率半径是 $1$，当抛物线开口比圆更平缓（$\beta \ge 2$）时整条抛物线都在圆外，原点最近；当抛物线扎进圆肚子里面（$0 < \beta < 2$）时原点就不再是最近点了！

</details>
