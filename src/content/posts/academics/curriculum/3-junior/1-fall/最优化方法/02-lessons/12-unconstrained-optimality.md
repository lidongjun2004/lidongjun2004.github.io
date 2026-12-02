---
title: "无约束最优性条件"
description: "从方向导数与下降方向锥出发，严格推导无约束极小的一阶、二阶必要与充分条件，剖析正定二次函数解及半正定退化驻点的判别方法"
date: 2026-08-24
updated: 2026-12-03
tags: ["数学"]
---

## 站在高维曲面上，怎么判断脚下是不是谷底

从这一讲开始，我们正式跨入非线性优化的世界，先拿掉所有约束墙壁，考察最纯粹的**无约束最优化问题**：

$$
\min_{x \in \mathbb{R}^n} f(x)
$$

在一元微积分里，找极小点的口诀人人倒背如流：“一阶导数 $f'(\bar{x}) = 0$，二阶导数 $f''(\bar{x}) > 0$”。可一旦自变量扩展到 $n$ 维空间 $\mathbb{R}^n$，站在某一点 $\bar{x}$ 环顾四周，不再只有“往左”和“往右”两个方向，而是有无穷多个四面八方的射线方向 $d \in \mathbb{R}^n\ (d \ne 0)$！

你可能沿着 $x_1$ 轴切开看是个碗底（$\dfrac{\partial^2 f}{\partial x_1^2} > 0$），沿着 $x_2$ 轴切开看也是个碗底（$\dfrac{\partial^2 f}{\partial x_2^2} > 0$），结果斜着 $45^\circ$ 沿直线 $x_1 = x_2$ 切一刀却是一条往下滑的陡坡！因此，我们必须用**任意方向上的微小扰动 $x = \bar{x} + \lambda d$（$\lambda > 0$）**配合多元泰勒展开，把一阶梯度与二阶 Hessian 矩阵如何控制全部方向说个透彻。

## 方向导数、下降方向与最速下降直觉

设 $f: \mathbb{R}^n \to \mathbb{R}$ 在点 $\bar{x}$ 处可微。任给一个非零向量 $d \ne 0$：

- **下降方向定义**：若存在正数 $\delta > 0$，使得对一切步长 $\lambda \in (0, \delta)$ 都有严格不等式：

$$
f(\bar{x} + \lambda d) < f(\bar{x})
$$

  则称 $d$ 为 $f(x)$ 在点 $\bar{x}$ 处的一个**下降方向**。

怎么不画图、直接用代数算式揪出下降方向？把 $f(\bar{x} + \lambda d)$ 对步长 $\lambda > 0$ 做一阶泰勒展开：

$$
f(\bar{x} + \lambda d) - f(\bar{x}) = \lambda \nabla f(\bar{x})^T d + o(\lambda) = \lambda \left[ \nabla f(\bar{x})^T d + \frac{o(\lambda)}{\lambda} \right]
$$

其中极限 $\lim_{\lambda \to 0^+} \dfrac{f(\bar{x} + \lambda d) - f(\bar{x})}{\lambda} = \nabla f(\bar{x})^T d$ 就是 $f$ 在 $\bar{x}$ 处沿方向 $d$ 的**方向导数**。盯住方括号里的主部 $\nabla f(\bar{x})^T d$：

1. **一阶下降充分条件**：只要 **$\nabla f(\bar{x})^T d < 0$**（即方向 $d$ 与梯度 $\nabla f(\bar{x})$ 的夹角大于 $90^\circ$ 为钝角），当 $\lambda > 0$ 充分小时，$\dfrac{o(\lambda)}{\lambda}$ 的绝对值必然小于 $\dfrac{1}{2} \lvert \nabla f(\bar{x})^T d \rvert$，方括号整体严格为负，从而 $f(\bar{x} + \lambda d) < f(\bar{x})$ 恒成立。我们把满足一阶严格下降的全体方向记作**一阶下降方向锥**：

   $$
   F_0(\bar{x}) = \{ d \in \mathbb{R}^n \mid \nabla f(\bar{x})^T d < 0 \}
   $$

2. **哪个方向下降得最猛**：固定单位长度 $\lVert d \rVert_2 = 1$，由 Cauchy-Schwarz 不等式：

   $$
   \nabla f(\bar{x})^T d \ge -\lVert \nabla f(\bar{x}) \rVert_2 \cdot \lVert d \rVert_2 = -\lVert \nabla f(\bar{x}) \rVert_2
   $$

  当且仅当 $d = -\dfrac{\nabla f(\bar{x})}{\lVert \nabla f(\bar{x}) \rVert_2}$（即**负梯度方向** $-\nabla f(\bar{x})$）时取到最负的下界！这就是“梯度指向函数增长最快方向，负梯度指向函数局部下降最快方向”的精确来源。

（留心一个小细节：“$\nabla f(\bar{x})^T d < 0$”是 $d$ 为下降方向的**充分条件，而非必要条件**！例如 $f(x) = -x^3$ 在 $\bar{x} = 0$ 处 $f'(0) = 0$，虽然 $f'(0) d = 0$ 没有严格小于 $0$，但 $d = 1$ 依然是下降方向。不过反过来，若 $d$ 是下降方向，令 $\lambda \to 0^+$ 取极限必有 $\nabla f(\bar{x})^T d \le 0$。）

## 无约束极小的一阶与二阶最优性定理

既然站在局部极小点 $\bar{x}$ 上，四周**绝不允许存在哪怕一个下降方向**，一套严丝合缝的必要与充分判据便顺理成章地推导出来。

### 定理 1：一阶必要条件（Fermat 引理）

设 $f(x)$ 在 $\bar{x} \in \mathbb{R}^n$ 处可微。若 $\bar{x}$ 是 $f(x)$ 的局部极小点，则必有：

$$
\nabla f(\bar{x}) = 0
$$

满足 $\nabla f(\bar{x}) = 0$ 的点统称为 $f$ 的**驻点（Stationary Point）**。
**反证法一行证完**：假如 $\nabla f(\bar{x}) \ne 0$，直接取负梯度方向 $d = -\nabla f(\bar{x}) \ne 0$，则 $\nabla f(\bar{x})^T d = -\lVert \nabla f(\bar{x}) \rVert^2 < 0$，故 $d$ 是下降方向，存在小步长 $\lambda > 0$ 使 $f(\bar{x} + \lambda d) < f(\bar{x})$，与 $\bar{x}$ 是局部极小点矛盾！

### 定理 2：二阶必要条件

设 $f(x)$ 在 $\bar{x}$ 的某邻域内二阶连续可微。若 $\bar{x}$ 是局部极小点，则必同时满足：

$$
\nabla f(\bar{x}) = 0, \qquad \text{且 Hessian 矩阵 } \nabla^2 f(\bar{x}) \text{ 半正定 } (\nabla^2 f(\bar{x}) \succeq 0)
$$

**证明**：一阶条件已给出 $\nabla f(\bar{x}) = 0$。现反证 $\nabla^2 f(\bar{x}) \succeq 0$：假设 $\nabla^2 f(\bar{x})$ 不是半正定的，则存在某个非零方向 $d \ne 0$ 使得二次型 $d^T \nabla^2 f(\bar{x}) d < 0$。对任意充分小的步长 $\lambda > 0$，将 $f(\bar{x} + \lambda d)$ 做二阶泰勒展开（代入 $\nabla f(\bar{x}) = 0$）：

$$
f(\bar{x} + \lambda d) - f(\bar{x}) = \frac{1}{2} \lambda^2 d^T \nabla^2 f(\bar{x}) d + o(\lambda^2) = \lambda^2 \left[ \frac{1}{2} d^T \nabla^2 f(\bar{x}) d + \frac{o(\lambda^2)}{\lambda^2} \right]
$$

当 $\lambda \to 0^+$ 时，$\dfrac{o(\lambda^2)}{\lambda^2} \to 0$，方括号的符号由严格负数 $\dfrac{1}{2} d^T \nabla^2 f(\bar{x}) d < 0$ 主导，从而 $f(\bar{x} + \lambda d) < f(\bar{x})$，与 $\bar{x}$ 局部极小矛盾！

### 定理 3：二阶充分条件

设 $f(x)$ 在 $\bar{x}$ 的某邻域内二阶连续可微。若在 $\bar{x}$ 处满足：

$$
\nabla f(\bar{x}) = 0, \qquad \text{且 Hessian 矩阵 } \nabla^2 f(\bar{x}) \text{ 正定 } (\nabla^2 f(\bar{x}) \succ 0)
$$

则 $\bar{x}$ 必定是 $f(x)$ 的**严格局部极小点**！

**紧集球面最小值证明（不要漏掉一致下界！）**：
因为实对称矩阵 $\nabla^2 f(\bar{x})$ 正定，它在单位球面紧集 $S_1 = \{u \in \mathbb{R}^n \mid \lVert u \rVert_2 = 1\}$ 上的连续二次型函数 $u^T \nabla^2 f(\bar{x}) u$ 必取得严格正的最小值 $\mu_{\min} > 0$（其实就是 $\nabla^2 f(\bar{x})$ 的最小特征值！）。因此对任意非零位移 $p = x - \bar{x} \ne 0$，将 $u = \dfrac{p}{\lVert p \rVert}$ 代入即得一致正下界 **$p^T \nabla^2 f(\bar{x}) p \ge \mu_{\min} \lVert p \rVert^2$**！
代入二阶泰勒展开（$\nabla f(\bar{x}) = 0$）：

$$
f(x) - f(\bar{x}) = \frac{1}{2} (x - \bar{x})^T \nabla^2 f(\bar{x}) (x - \bar{x}) + o(\lVert x - \bar{x} \rVert^2) \ge \left( \frac{\mu_{\min}}{2} + \frac{o(\lVert x - \bar{x} \rVert^2)}{\lVert x - \bar{x} \rVert^2} \right) \lVert x - \bar{x} \rVert^2
$$

取足够小的邻域半径 $\delta > 0$，使对一切 $0 < \lVert x - \bar{x} \rVert < \delta$ 都有 $\left\lvert \dfrac{o(\lVert x - \bar{x} \rVert^2)}{\lVert x - \bar{x} \rVert^2} \right\rvert < \dfrac{\mu_{\min}}{4}$，则：

$$
f(x) - f(\bar{x}) > \frac{\mu_{\min}}{4} \lVert x - \bar{x} \rVert^2 > 0
$$

证得 $\bar{x}$ 是严格局部极小点！

### 凸函数与正定二次函数的全局升级

把上一讲的凸函数一阶性质拿过来，局部判据立刻升级为全局充要判据：

- **定理 4（凸函数驻点充要定理）**：设 $f(x)$ 是 $\mathbb{R}^n$ 上的可微**凸函数**，则 $\bar{x}$ 是**全局极小点** $\Longleftrightarrow \nabla f(\bar{x}) = 0$。
- **正定二次函数闭式解公式**：对二次函数 $f(x) = \dfrac{1}{2} x^T A x + b^T x + c$，若对称矩阵 $A \succ 0$（正定），则 $f$ 严格凸，令 $\nabla f(x) = A x + b = 0$，得全空间**唯一全局极小点**：

$$
x^* = -A^{-1} b, \qquad f(x^*) = c - \frac{1}{2} b^T A^{-1} b
$$

## 考场分类全表与“半正定盲区”破局术

驻点 $\nabla f(\bar{x}) = 0$ 求出来之后，考场上按 $\nabla^2 f(\bar{x})$ 的定性对号入座：

| $\nabla^2 f(\bar{x})$ 的定性 | 对驻点 $\bar{x}$ 的精确结论 | 是否还需看高阶项 |
| --- | --- | --- |
| **正定**（$\succ 0$） | **严格局部极小点** | 不需要，当场定案 |
| **负定**（$\prec 0$） | **严格局部极大点** | 不需要，当场定案 |
| **不定**（既有正特征值又有负特征值） | **鞍点**（既非局部极小也非局部极大） | 不需要，当场定案 |
| **半正定但非正定**（含 $0$ 特征值，其余 $\ge 0$） | **二阶判据失效（待定区）**！可能是极小点，也可能是鞍点 | **必须沿零特征向量方向展开看三/四阶项** |

为什么开篇提醒你“沿 $x_1$ 轴和 $x_2$ 轴都是碗底，斜切却能下滑”？比如 $f(x_1, x_2) = x_1^2 + x_2^2 - 4x_1 x_2$ 在 $(0,0)^T$ 处：$\dfrac{\partial^2 f}{\partial x_1^2} = 2 > 0,\ \dfrac{\partial^2 f}{\partial x_2^2} = 2 > 0$，但二阶顺序主子式 $\det \begin{pmatrix}2&-4\\-4&2\end{pmatrix} = -12 < 0$ 不定——沿着 $x_1 = x_2 = t$ 切开是 $f(t,t) = -2t^2 < 0$，是个标准的马鞍点！

那万一真的撞上了最后一行的**“半正定盲区”**（行列式等于 $0$！）怎么破？只需把**使二次型等于 $0$ 的方向曲线**代回原函数看正负即可！对比下面三个在原点 $(0,0)^T$ 处梯度同为 $0$、Hessian 同为半正定矩阵 $\begin{pmatrix} 2 & 0 \\ 0 & 0 \end{pmatrix}$ 的函数：

1. $f_1(x_1, x_2) = x_1^2 + x_2^4$：对一切 $(x_1, x_2) \ne (0,0)$ 恒有 $x_1^2 + x_2^4 > 0 = f_1(0,0)$，是**严格局部（且全局）极小点**；
2. $f_2(x_1, x_2) = x_1^2 - x_2^4$：沿 $x_2=0$ 有 $f_2(x_1, 0) = x_1^2 > 0$，而沿零特征向量 $x_1=0$ 有 $f_2(0, x_2) = -x_2^4 < 0$，可正可负，是**鞍点**！
3. $f_3(x_1, x_2) = x_1^2 + x_2^3$：沿 $x_1=0$ 取 $x_2 < 0$ 时 $x_2^3 < 0$，同样是**鞍点**！

## 完整手算示例：求出全部驻点并分类极小点与鞍点

我们完整演算陆玫老师课件第 10 章的经典非凸三次多项式例题：求函数 $f(x_1, x_2) = 4x_1^2 + x_2^2 - x_1^2 x_2$ 的全部驻点，并逐一判别它们是局部极小点、局部极大点还是鞍点。

### 第 1 步：求一阶梯度，解方程组找全所有驻点

$$
\nabla f(x) = \begin{pmatrix} 8x_1 - 2x_1 x_2 \\ 2x_2 - x_1^2 \end{pmatrix} = \begin{pmatrix} 2x_1 (4 - x_2) \\ 2x_2 - x_1^2 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}
$$

由第 1 式因式分解分两支讨论（千万不要随手约掉 $x_1$ 漏根）：

- **分支 A（$x_1 = 0$）**：代入第 2 式 $2x_2 - 0 = 0 \implies x_2 = 0$，得第 1 个驻点 **$x^{(0)} = (0, 0)^T$**；
- **分支 B（$4 - x_2 = 0 \implies x_2 = 4$）**：代入第 2 式 $8 - x_1^2 = 0 \implies x_1 = \pm 2\sqrt{2}$，得另外两个驻点 **$x^{(1)} = (2\sqrt{2},\ 4)^T$** 与 **$x^{(2)} = (-2\sqrt{2},\ 4)^T$**。

### 第 2 步：求 Hessian 矩阵通式，逐点代顺序主子式定性

$$
\nabla^2 f(x) = \begin{pmatrix} 8 - 2x_2 & -2x_1 \\ -2x_1 & 2 \end{pmatrix}
$$

1. **在 $x^{(0)} = (0, 0)^T$ 处**：$\nabla^2 f(0,0) = \begin{pmatrix} 8 & 0 \\ 0 & 2 \end{pmatrix}$，$\Delta_1 = 8 > 0,\ \Delta_2 = 16 > 0$，矩阵正定！由二阶充分条件，$(0, 0)^T$ 是**严格局部极小点**（局部极小值 $f(0,0) = 0$）。
   （顺便问一句：它是**全局**极小点吗？**不是**！看原函数 $-x_1^2 x_2$ 三次项：取 $x_1 = 10, x_2 = 10$，则 $f(10,10) = 400 + 100 - 1000 = -500 \to -\infty$，该函数在整个平面上无下界，不存在全局极小点！）
2. **在 $x^{(1)} = (2\sqrt{2},\ 4)^T$ 处**：$\nabla^2 f(x^{(1)}) = \begin{pmatrix} 0 & -4\sqrt{2} \\ -4\sqrt{2} & 2 \end{pmatrix}$，二阶行列式 $\Delta_2 = 0 - 32 = -32 < 0$（特征值一正一负），矩阵不定！故 $x^{(1)}$ 是**鞍点**。
3. **在 $x^{(2)} = (-2\sqrt{2},\ 4)^T$ 处**：$\nabla^2 f(x^{(2)}) = \begin{pmatrix} 0 & 4\sqrt{2} \\ 4\sqrt{2} & 2 \end{pmatrix}$，同样 $\Delta_2 = -32 < 0$ 不定，故 $x^{(2)}$ 也是**鞍点**（这正是第 17 讲演示 Newton 法如果从 $(3, 4)^T$ 出发会被吸进鞍点的原型例题！）。

**思考与小练 1**：求无约束问题 $\min\ f(x_1, x_2) = 2x_1^2 + 2x_2^2 - 2x_1 x_2 + 4x_1 + 6x_2$（2021 秋期末填空第 2 题函数）在全空间 $\mathbb{R}^2$ 上的全局最优解与最优值。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：写成二次型 $\dfrac{1}{2}x^T A x + b^T x$，先验 $A$ 正定，再解 $Ax + b = 0$ 一步到位！

**完整解答**：

1. 写成矩阵形式：$A = \begin{pmatrix} 4 & -2 \\ -2 & 4 \end{pmatrix}$，$b = \begin{pmatrix} 4 \\ 6 \end{pmatrix}$。
2. 检验正定性：顺序主子式 $\Delta_1 = 4 > 0$，$\Delta_2 = 16 - 4 = 12 > 0$，故 $A \succ 0$ 对称正定，$f(x)$ 在 $\mathbb{R}^2$ 上是严格凸函数。
3. 解一阶充要方程 $\nabla f(x) = Ax + b = 0$：

   $$
   \begin{cases}
   4x_1 - 2x_2 = -4 \\
   -2x_1 + 4x_2 = -6
   \end{cases}
   \implies x_1^* = -\frac{7}{3}, \quad x_2^* = -\frac{8}{3}
   $$

   唯一全局最优解为 $x^* = \left(-\dfrac{7}{3},\ -\dfrac{8}{3}\right)^T$，全局最小值为 $f(x^*) = \dfrac{1}{2} b^T x^* = 2\left(-\dfrac{7}{3}\right) + 3\left(-\dfrac{8}{3}\right) = -\dfrac{38}{3}$。

**易错提醒**：对齐次加一次项的二次函数 $f(x) = \dfrac{1}{2}x^T A x + b^T x + c$，在驻点 $Ax^* = -b$ 处代回算最优值有个超快技巧：$\dfrac{1}{2}(x^*)^T (-b) + b^T x^* + c = \dfrac{1}{2} b^T x^* + c$，不用把分数平方展开硬算！

</details>

**思考与小练 2**：判别点 $\bar{x} = (0, 1)^T$ 是否为函数 $f(x_1, x_2) = (x_2 - x_1^2)^2 + x_1^5$ 的局部极小点（注意先看它的 Hessian 矩阵是不是掉进了半正定盲区！）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第一步永远先代点检查梯度是否为零！随后再进一步判别真正的唯一驻点 $(0, 0)^T$ 是否为局部极小点。

**完整解答**：

计算梯度向量：

$$
\nabla f(x_1, x_2) = \begin{pmatrix} -4x_1 (x_2 - x_1^2) + 5x_1^4 \\ 2(x_2 - x_1^2) \end{pmatrix}
$$

1. **在 $\bar{x} = (0, 1)^T$ 处**：代入得 $\nabla f(0, 1) = (0, 2)^T \ne (0, 0)^T$！一阶必要条件直接不成立，$(0, 1)^T$ **绝不是局部极小点**（沿负梯度 $(0, -2)^T$ 即减小 $x_2$ 立马下降）。
2. **进一步考察真正的唯一驻点 $x^{(0)} = (0, 0)^T$**：此时 $\nabla f(0,0) = (0,0)^T$，$f(0,0) = 0$。计算原点处的 Hessian 矩阵：

   $$
   \nabla^2 f(0, 0) = \begin{pmatrix} 0 & 0 \\ 0 & 2 \end{pmatrix}
   $$

   它是半正定但非正定矩阵（掉入二阶盲区！）。使二次型归零的方向是 $x_2$ 变化率为 $0$，更精确地说，直接沿着抛物线轨迹 **$x_2 = x_1^2$** 逼近原点：在曲线 $x_2 = x_1^2$ 上，平方项 $(x_2 - x_1^2)^2 \equiv 0$ 彻底消失，函数变成 **$f(x_1, x_1^2) = x_1^5$**！
   当取 $x_1 = -\varepsilon < 0$（$\varepsilon \to 0^+$）时，点 $(-\varepsilon, \varepsilon^2)^T$ 可以离原点任意近，但函数值 $f(-\varepsilon, \varepsilon^2) = -\varepsilon^5 < 0 = f(0,0)$！故 $(0, 0)^T$ 也不是局部极小点，而是**鞍点**！

**易错提醒**：这道题展示了高维盲区最隐蔽的一招——甚至沿着所有**直线** $x_2 = k x_1$ 逼近原点时（当 $k \ne 0$ 时 $k^2 x_1^2$ 二阶正项主导；当 $k=0$ 时 $x_1^4$ 四阶正项主导！）看起来全像极小点，唯独沿着**弯曲抛物线 $x_2 = x_1^2$** 溜进去才露出 $-\varepsilon^5 < 0$ 的马脚！

</details>

**思考与小练 3**：（北航第 10 章作业第 1 题函数：经典 Rosenbrock 香蕉谷函数）给定 $f(x_1, x_2) = 100(x_2 - x_1^2)^2 + (1 - x_1)^2$。求它在点 $x^{(1)} = (0, 0)^T$ 处的最速下降方向，并求出 $f$ 在 $\mathbb{R}^2$ 上的全部驻点及全局极小点。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：最速下降方向即 $-\nabla f(x^{(1)})$；求驻点令 $\nabla f = 0$，由于函数本身是两个平方项之和 $\ge 0$，不用算 Hessian 也能秒判全局极小！

**完整解答**：

1. 求梯度向量：

   $$
   \nabla f(x) = \begin{pmatrix} -400 x_1 (x_2 - x_1^2) - 2(1 - x_1) \\ 200 (x_2 - x_1^2) \end{pmatrix}
   $$

   代入 $x^{(1)} = (0, 0)^T$ 得 $\nabla f(0, 0) = (-2, 0)^T$，故在 $(0, 0)^T$ 处的最速下降方向为 **$-\nabla f(0, 0) = (2, 0)^T$**（或单位化为 $(1, 0)^T$）。
2. 令 $\nabla f(x) = 0$：由第 2 式得 $x_2 = x_1^2$，代入第 1 式得 $-2(1 - x_1) = 0 \implies x_1 = 1,\ x_2 = 1$。故全平面只有**唯一驻点 $x^* = (1, 1)^T$**。
3. 因为对一切 $(x_1, x_2) \in \mathbb{R}^2$ 都有 $f(x_1, x_2) = 100(x_2 - x_1^2)^2 + (1 - x_1)^2 \ge 0$，且等号当且仅当 $x_1 = 1, x_2 = 1$ 时成立（$f(1,1) = 0$），故 $x^* = (1, 1)^T$ 是严格全局极小点（顺带验证 $\nabla^2 f(1,1) = \begin{pmatrix} 802 & -400 \\ -400 & 200 \end{pmatrix}$，$\Delta_1 = 802 > 0,\ \Delta_2 = 160400 - 160000 = 400 > 0$ 确为正定！注意 $f$ 本身并不是凸函数，但有唯一全局极小点）。

**易错提醒**：Rosenbrock 函数是测试优化算法的试金石——它在抛物线谷底 $x_2 = x_1^2$ 附近两边极陡、谷底极缓（在 $(1,1)^T$ 处 Hessian 条件数高达约 $2508$），最速下降法掉进谷底后会疯狂锯齿震荡几千步，而 Newton 法几步就能解出。

</details>
