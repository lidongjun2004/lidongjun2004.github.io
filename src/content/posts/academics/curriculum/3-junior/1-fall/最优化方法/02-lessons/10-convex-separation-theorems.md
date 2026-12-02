---
title: "凸集分离：投影、Farkas 与 Gordan 定理"
description: "从闭凸集最近点投影的钝角变分不等式出发，建立点与凸集、两凸集的超平面分离定理，并完整推导 Farkas 与 Gordan 择一定理"
date: 2026-08-24
updated: 2026-12-03
tags: ["数学"]
---

## 为什么要研究“在两个集合中间插一块平板”

在前面的线性规划里，我们证明强对偶定理靠的是单纯形表主元消去法——这是一种纯代数的构造。到了非线性规划（第 13、14 讲的 Fritz John 条件、KKT 条件与 Lagrange 强对偶），不再有单纯形表可用了！那时我们要面对的核心推理全长这样：

> “在局部极小点 $\bar{x}$ 处，下降方向集 $F_0$ 与内可行方向锥 $G_0$ 不相交（$F_0 \cap G_0 = \emptyset$）——怎么从**两个集合不相交（某个不等式组无解）**，变魔术一样推出**存在一组非负乘子 $w_i \ge 0$ 让梯度线性组合等于零**？”

搭起这座从“几何不相交 / 不等式无解”通往“存在非负乘子解方程”的唯一桥梁，就是**凸集分离定理（Hyperplane Separation Theorem）**及其派生的 **Farkas 引理**与 **Gordan 定理**。

几何直觉其实一眼就能看穿：拿桌上一个实心圆盘（凸集 $S$）和圆盘外的一颗玻璃珠（点 $y \notin S$），你一定能在桌上摆一把直尺（超平面 $p^T x = \alpha$），把圆盘严严实实挡在直尺左边，把玻璃珠隔在直尺右边。但注意：**如果那个集合不是凸集**（比如一弯新月形，玻璃珠刚好嵌在月牙凹进去的怀抱里），任何一把直尺穿过去都会把月牙切破，根本分不开！

怎么用严谨的数学把那把“分界直尺”的法向量 $p$ 造出来？最自然的办法就是：**先从点 $y$ 往闭凸集 $S$ 作垂线，找到距离最近的投影点 $\bar{x} \in S$，然后直接拿连线向量 $p = y - \bar{x}$ 当超平面的法向量！**

## 奠基石：闭凸集最近点投影定理与钝角不等式

沿着上面的作图思路，我们完整证明陆玫课件第 8 章的**定理 1（最近点投影定理）**。

### 定理 1：存在唯一性与钝角充要判据

设 $S \subset \mathbb{R}^n$ 是**非空闭凸集**，点 $y \notin S$。则：

1. **存在唯一性**：必存在**唯一**的点 $\bar{x} \in S$，使得点 $y$ 到 $S$ 的距离在 $\bar{x}$ 处达到正最小值：

   $$
   \lVert y - \bar{x} \rVert = \inf_{x \in S} \lVert y - x \rVert = r > 0
   $$

2. **几何钝角充要条件**：点 $\bar{x} \in S$ 是这一最小距离点的充要条件是，对**一切** $x \in S$ 都有：

   $$
   (y - \bar{x})^T (\bar{x} - x) \ge 0 \qquad \Big(\text{即 }(y - \bar{x})^T (x - \bar{x}) \le 0\Big)
   $$

先看第 2 条式子的几何图像：向量 $y - \bar{x}$ 是从投影点指向外部点 $y$ 的垂线段，向量 $x - \bar{x}$ 是从投影点指向集内任意点 $x$ 的弦。两者的内积 $(y - \bar{x})^T (x - \bar{x}) \le 0$ 意思是**它们的夹角恒大于等于 $90^\circ$（直角或钝角）**！如果夹角是锐角，顺着弦往里滑一点点距离还能更短。

**完整搭桥证明（考试常考局部步骤）**：

- **证存在性（平行四边形恒等式造 Cauchy 列）**：
  因为 $S$ 是闭集且 $y \notin S$，必有下确界 $r = \inf_{x \in S} \lVert y - x \rVert > 0$。由下确界定义，存在点列 $\{x^{(k)}\} \subset S$ 使 $\lVert x^{(k)} - y \rVert \to r$。
  注意 $S$ 未必有界，不能直接套紧集！我们用欧氏范数的**平行四边形恒等式** $\lVert a - b \rVert^2 + \lVert a + b \rVert^2 = 2(\lVert a \rVert^2 + \lVert b \rVert^2)$（取 $a = x^{(k)} - y,\ b = x^{(m)} - y$）：

  $$
  \lVert x^{(k)} - x^{(m)} \rVert^2 = 2 \lVert x^{(k)} - y \rVert^2 + 2 \lVert x^{(m)} - y \rVert^2 - 4 \left\lVert \frac{x^{(k)} + x^{(m)}}{2} - y \right\rVert^2
  $$

  关键一步来了：**因为 $S$ 是凸集**，中点 $\dfrac{x^{(k)} + x^{(m)}}{2} \in S$！既然在 $S$ 里，它到 $y$ 的距离平方至少是 $r^2$！于是：

  $$
  \lVert x^{(k)} - x^{(m)} \rVert^2 \le 2 \lVert x^{(k)} - y \rVert^2 + 2 \lVert x^{(m)} - y \rVert^2 - 4 r^2 \xrightarrow{k, m \to \infty} 2r^2 + 2r^2 - 4r^2 = 0
  $$

  故 $\{x^{(k)}\}$ 是 $\mathbb{R}^n$ 中的 Cauchy 列，必收敛于某极限点 $\bar{x}$；又**因为 $S$ 是闭集**，$\bar{x} \in S$，且由范数连续性得 $\lVert y - \bar{x} \rVert = r$！（你看，“闭”和“凸”两个条件一个都不能少：不闭则极限掉在外面，不凸则比如圆环圆心到圆环整圈都是最近点，不唯一！）

- **证唯一性（中点严格缩短距离）**：
  若另有 $\hat{x} \in S$ 也使 $\lVert y - \hat{x} \rVert = r$，则中点 $\dfrac{\bar{x} + \hat{x}}{2} \in S$。由三角不等式：

  $$
  r \le \left\lVert y - \frac{\bar{x} + \hat{x}}{2} \right\rVert = \left\lVert \frac{1}{2}(y - \bar{x}) + \frac{1}{2}(y - \hat{x}) \right\rVert \le \frac{1}{2} \lVert y - \bar{x} \rVert + \frac{1}{2} \lVert y - \hat{x} \rVert = r
  $$

  三角不等式被迫取等号，说明 $y - \bar{x}$ 与 $y - \hat{x}$ 同向共线；又因两者模长相等皆为 $r$，故 $y - \bar{x} = y - \hat{x}$，即 $\hat{x} = \bar{x}$。

- **证钝角充要条件**：
  - **必要性（“$\Rightarrow$”）**：对任意 $x \in S$ 和任意 $\lambda \in (0, 1)$，凸性保证 $\bar{x} + \lambda(x - \bar{x}) \in S$，故距离平方不小于 $\lVert y - \bar{x} \rVert^2$：

    $$
    \lVert y - \bar{x} - \lambda(x - \bar{x}) \rVert^2 = \lVert y - \bar{x} \rVert^2 - 2\lambda (y - \bar{x})^T (x - \bar{x}) + \lambda^2 \lVert x - \bar{x} \rVert^2 \ge \lVert y - \bar{x} \rVert^2
    $$

    消去 $\lVert y - \bar{x} \rVert^2$ 后同除以正数 $\lambda > 0$，得 $\lambda \lVert x - \bar{x} \rVert^2 - 2(y - \bar{x})^T (x - \bar{x}) \ge 0$。令 $\lambda \to 0^+$，立即得到 $(y - \bar{x})^T (\bar{x} - x) \ge 0$！
  - **充分性（“$\Leftarrow$”）**：若对一切 $x \in S$ 有 $(y - \bar{x})^T (\bar{x} - x) \ge 0$，直接拆平方：

    $$
    \lVert y - x \rVert^2 = \lVert (y - \bar{x}) + (\bar{x} - x) \rVert^2 = \lVert y - \bar{x} \rVert^2 + \lVert \bar{x} - x \rVert^2 + 2(y - \bar{x})^T (\bar{x} - x) \ge \lVert y - \bar{x} \rVert^2
    $$

    故 $\bar{x}$ 必为最小距离点。

## 超平面分离定理家族：从点到双凸集

手握最近点 $\bar{x}$ 和钝角不等式，后面四个分离定理就像多米诺骨牌一样顺次倒下！先明确定义：对非空集合 $S_1, S_2 \subset \mathbb{R}^n$，若存在非零法向量 $p \ne 0$ 和实数 $\alpha$，使得超平面 $H = \{x \mid p^T x = \alpha\}$ 满足对一切 $x^{(1)} \in S_1$ 有 $p^T x^{(1)} \ge \alpha$，对一切 $x^{(2)} \in S_2$ 有 $p^T x^{(2)} \le \alpha$，则称 $H$ **分离** $S_1$ 与 $S_2$；若存在 $\varepsilon > 0$ 使 $\inf_{S_1} p^T x \ge \alpha + \varepsilon > \alpha \ge \sup_{S_2} p^T x$，则称为**严格分离**。

### 定理 2：点与闭凸集的严格分离定理（全章最核心的一步！）

设 $S \subset \mathbb{R}^n$ 是**非空闭凸集**，$y \notin S$。则存在非零向量 $p \ne 0$ 及正数 $\varepsilon > 0$，使得对一切 $x \in S$ 都有：

$$
p^T y \ge p^T x + \varepsilon > p^T x
$$

**三行构造证明**：由定理 1 取出 $y$ 在 $S$ 上的最近点 $\bar{x} \in S$，直接令 **$p = y - \bar{x} \ne 0$**，**$\varepsilon = \lVert y - \bar{x} \rVert^2 > 0$**！对任意 $x \in S$，拆项代入钝角不等式：

$$
p^T (y - x) = p^T (y - \bar{x}) + p^T (\bar{x} - x) = \lVert y - \bar{x} \rVert^2 + (y - \bar{x})^T (\bar{x} - x) \ge \varepsilon + 0 = \varepsilon
$$

移项即得 $p^T y \ge p^T x + \varepsilon$！（几何上就是过垂线段中点且垂直于 $y - \bar{x}$ 的超平面，把点 $y$ 和闭凸集 $S$ 隔开了至少 $\lVert y - \bar{x} \rVert$ 的安全距离！）

### 定理 3 与定理 5：支撑超平面与两不相交凸集的分离

如果点 $y$ 恰好贴在凸集 $S$ 的边界 $\partial S$ 上（或者 $y \notin S$ 但 $S$ 不是闭集，比如 $y=(1,0)$ 而 $S$ 是开单位圆盘），还能严格分离吗？显然不能严格分离，但用外侧逼近点列 $\{y^{(k)}\} \notin \operatorname{cl} S$（$y^{(k)} \to y$）对应的**单位法向量** $\lVert p^{(k)} \rVert = 1$ 在单位球面（紧集！）上取收敛子列 $p^{(k_j)} \to p$（$\lVert p \rVert = 1 \ne 0$），取极限 $>$ 变成 $\ge$，就得到：

- **支撑超平面定理（定理 3）**：设 $S$ 为非空凸集，$y \in \partial S$（或 $y \notin S$），则存在非零向量 $p \ne 0$，使对一切 $x \in \operatorname{cl} S$ 有 $p^T y \ge p^T x$。
- **两凸集分离定理（定理 5）**：设 $S_1, S_2 \subset \mathbb{R}^n$ 是两个**不相交**的非空凸集（$S_1 \cap S_2 = \emptyset$），则存在非零向量 $p \ne 0$，使得：

$$
\inf_{x \in S_1} p^T x \ge \sup_{z \in S_2} p^T z \qquad (\text{即 } \forall x \in S_1,\ \forall z \in S_2,\ p^T x \ge p^T z)
$$

**证明神来之笔（Minkowski 差集归零法）**：构造差集 $S = S_2 - S_1 = \{z - x \mid x \in S_1,\ z \in S_2\}$。第 02 讲我们证过两个凸集的差集 $S$ 依然是非空凸集！而且因为 $S_1 \cap S_2 = \emptyset$，**原点 $0 \notin S$**！直接套用点 $0$ 与凸集 $S$ 的非严格分离推论，存在 $p \ne 0$ 使对一切 $w \in S$ 有 $p^T (w - 0) \le 0$，代回 $w = z - x$ 即得 $p^T z \le p^T x$！

**必记反例：为什么两个不相交的闭凸集也不一定能“严格分离”？**
在二维平面上取双曲线的右上支上境集 $S_1 = \{(x_1, x_2)^T \mid x_1 > 0,\ x_1 x_2 \ge 1\}$ 与横轴 $S_2 = \{(x_1, x_2)^T \mid x_2 = 0\}$。两者都是非空**闭凸集**，且 $S_1 \cap S_2 = \emptyset$；但当 $x_1 \to +\infty$ 时两者渐近贴死，唯一能分开它们的超平面就是横轴本身 $x_2 = 0$，无法留出正缝隙 $\varepsilon > 0$！（只有当 $S_1$ 闭凸、$S_2$ **紧凸**，即再加一个有界条件时，$S_2 - S_1$ 才是闭凸集，才能保证严格分离！）

## 择一定理双子星：Farkas 定理与 Gordan 定理

现在我们用刚铸好的分离定理大刀，砍开最优化理论中最著名的两个“非此即彼（有且仅有一个系统有解）”定理！

### Farkas 定理：线性不等式有解 vs 非负锥表出

**定理叙述**：设 $A \in \mathbb{R}^{m \times n}$，$c \in \mathbb{R}^n$。以下两个系统**有且仅有一个有解**（即 (I) 有解 $\Longleftrightarrow$ (II) 无解）：

$$
\text{(I)} \quad \begin{cases} A x \le 0 \\ c^T x > 0 \end{cases} \quad (x \in \mathbb{R}^n) \qquad \longleftrightarrow \qquad \text{(II)} \quad \begin{cases} A^T y = c \\ y \ge 0 \end{cases} \quad (y \in \mathbb{R}^m)
$$

先看几何画面：把 $A^T = (a_1, a_2, \dots, a_m)$ 的列（即 $A$ 的各行转置）看成 $\mathbb{R}^n$ 里的 $m$ 根竹竿，系统 (II) 有解就是说目标向量 $c = \sum_{i=1}^m y_i a_i$（$y_i \ge 0$）恰好落在这 $m$ 根竹竿张成的**非负多面凸锥** $K = \{A^T y \mid y \ge 0\}$ 内部；而如果 $c \notin K$（系统 II 无解），因为多面锥 $K$ 是非空**闭凸集**，由定理 2 必能找到一个分离超平面法向量 $x$，它跟目标向量 $c$ 成**锐角**（$c^T x > 0$），同时跟所有 $m$ 根竹竿都成**直角或钝角**（$a_i^T x \le 0 \iff Ax \le 0$）！

**完整严谨证明（北航期末/复习串讲必背）**：

1. **证不能同时有解（“(I) 有解 $\Rightarrow$ (II) 无解”，两行反证）**：
   设 $x$ 满足 $Ax \le 0,\ c^T x > 0$。若同时存在 $y \ge 0$ 使 $A^T y = c$，则：

   $$
   0 < c^T x = (A^T y)^T x = y^T (Ax) \le 0 \qquad (\because y \ge 0,\ Ax \le 0)
   $$

   得出 $0 < 0$ 矛盾！故 (II) 必无解。
2. **证至少一个有解（“(II) 无解 $\Rightarrow$ (I) 有解”，点与闭凸锥严格分离）**：
   设 $A^T y = c,\ y \ge 0$ 无解。构造有限生成凸锥 $S = \{z \in \mathbb{R}^n \mid z = A^T y,\ y \ge 0\}$，则 $c \notin S$。
   已知有限生成多面锥 $S$ 是非空闭凸集。由**定理 2（点与闭凸集严格分离）**，存在非零向量 $x \in \mathbb{R}^n$ 及 $\varepsilon > 0$，使得对一切 $z = A^T y \in S$（即对**一切** $y \ge 0$）都有：

   $$
   c^T x \ge z^T x + \varepsilon > y^T (A x), \qquad \forall y \ge 0 \quad (*)
   $$

   接下来用两个漂亮的特殊取值从 $(*)$ 式榨出全部结论：
   - **取 $y = 0 \ge 0$ 代入 $(*)$**：立刻得到 **$c^T x > 0$**！
   - **固定这个定数 $c^T x$，反证必有 $Ax \le 0$**：假如 $Ax$ 的某个第 $i$ 个分量 $(Ax)_i > 0$，我们取 $y = t e_i \ge 0$（第 $i$ 分量为正数 $t$，其余为 $0$），令 $t \to +\infty$，则右端 $y^T (Ax) = t (Ax)_i \to +\infty$，迟早冲破左边固定的常数 $c^T x$，与 $(*)$ 对一切 $y \ge 0$ 恒成立矛盾！故对每个 $i$ 必有 $(Ax)_i \le 0$，即 **$Ax \le 0$**！
   证毕，$x$ 就是系统 (I) 的解！

### Gordan 定理：严格不等式有解 vs 正组合归零（附课件经典正误辨析）

**定理叙述**：设 $A \in \mathbb{R}^{m \times n}$。以下两个系统**有且仅有一个有解**（即 $Ax < 0$ 有解 $\Longleftrightarrow$ 不存在非零向量 $y \ge 0$ 使 $A^T y = 0$）：

$$
\text{(I)} \quad A x < 0 \quad (x \in \mathbb{R}^n) \qquad \longleftrightarrow \qquad \text{(II)} \quad A^T y = 0,\ y \ge 0,\ y \ne 0 \quad (y \in \mathbb{R}^m)
$$

（第 13 讲证明 Fritz John 一阶必要条件时，就是直接把 $\nabla f(\bar{x})^T d < 0,\ -\nabla g_i(\bar{x})^T d < 0$ 塞进 Gordan 定理一招制敌！）

**完整严谨证明**：

1. **“(I) 有解 $\Rightarrow$ (II) 无解”**：若存在 $x$ 使 $Ax < 0$（每个分量严格为负），同时存在 $y \ge 0$ 且 $y \ne 0$（至少一个分量 $y_k > 0$）使 $A^T y = 0$，则 $0 = (A^T y)^T x = \sum_{i=1}^m y_i (Ax)_i < 0$（非负数与严格负数相乘，且至少第 $k$ 项 $y_k (Ax)_k < 0$），矛盾！
2. **“(I) 无解 $\Rightarrow$ (II) 有解”（两不相交凸集分离法）**：
   设 $Ax < 0$ 无解。在 $\mathbb{R}^m$ 中构造两个非空凸集：线性子空间像集 $S_1 = \{z \mid z = Ax,\ x \in \mathbb{R}^n\}$ 与严格负开卦限 $S_2 = \{z \in \mathbb{R}^m \mid z < 0\}$。
   因为 $Ax < 0$ 无解，必有 $S_1 \cap S_2 = \emptyset$！由**定理 5（两凸集分离定理）**，存在**非零向量** $y \in \mathbb{R}^m$（$y \ne 0$），使得：

   $$
   y^T (A x) \ge y^T z, \qquad \forall x \in \mathbb{R}^n,\ \forall z < 0 \quad (**)
   $$

   同样分三步收网：
   - 取 $x = 0$，得对一切 $z < 0$ 有 $y^T z \le 0$。若某个分量 $y_i < 0$，令 $z_i \to -\infty$（其余分量取 $-1$）会使 $y^T z \to +\infty$，矛盾！故必有 **$y \ge 0$**（且已知 $y \ne 0$）。
   - 在 $(**)$ 中固定 $x \in \mathbb{R}^n$，令 $z = (-\tfrac{1}{k}, \dots, -\tfrac{1}{k})^T \to 0$，取极限得对**一切** $x \in \mathbb{R}^n$ 都有 $y^T A x \ge 0$。
   - 既然对任意 $x$ 成立，直接代入特殊点 **$x = -A^T y$**，得 $-(A^T y)^T (A^T y) = -\lVert A^T y \rVert^2 \ge 0 \implies \lVert A^T y \rVert = 0 \implies$ **$A^T y = 0$**！证毕。

**课堂特别辨析（陆玫课件第 20 页追问：“模仿 Farkas 令 $S = \{A^T y \mid y \ge 0\}$ 说 $0 \notin S$，证法正确吗？”）**：
**大错特错！** 因为 $y = 0$ 本身满足 $y \ge 0$，所以零向量 $0 = A^T 0$ **永远躺在锥 $S$ 里面**，怎么可能 $0 \notin S$？！如果你想模仿点与紧凸集严格分离来证 Gordan 定理，必须把“$y \ge 0, y \ne 0$”做一次齐次归一化，改令紧凸集（单纯形映射像）为 $\hat{S} = \left\{ A^T y \;\middle|\; y \ge 0,\ \sum_{i=1}^m y_i = 1 \right\}$——排除了 $y=0$ 且有界闭之后，才能合法断言 $0 \notin \hat{S}$ 并严格分离出 $Ax < 0$！

**思考与小练 1**：设闭凸集为第一象限偏移圆盘或半平面 $S = \{(x_1, x_2)^T \in \mathbb{R}^2 \mid x_1 + 2x_2 \le 2\}$，外部点为 $y = (3, 4)^T \notin S$。求 $y$ 在 $S$ 上的最近投影点 $\bar{x}$，验证钝角不等式，并按定理 2 的构造写出严格分离 $y$ 与 $S$ 的超平面方程。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：过 $y=(3,4)^T$ 沿半平面法向量 $(1,2)^T$ 作垂线找交点 $\bar{x}$，再取 $p = y - \bar{x}$ 构造中点分离超平面。

**完整解答**：

1. **求最近点 $\bar{x}$**：先检验 $3 + 2(4) = 11 > 2$，故 $y \notin S$。半平面边界 $x_1 + 2x_2 = 2$ 的外法向为 $n = (1, 2)^T$。设 $\bar{x} = y - t n = (3 - t,\ 4 - 2t)^T$ 落在边界上：

   $$
   (3 - t) + 2(4 - 2t) = 2 \implies 11 - 5t = 2 \implies t = \frac{9}{5}
   $$

   得最近点 $\bar{x} = \left(\dfrac{6}{5},\ \dfrac{2}{5}\right)^T \in S$，最小距离 $\lVert y - \bar{x} \rVert = \dfrac{9}{\sqrt{5}}$。
2. **验证钝角不等式**：$y - \bar{x} = \dfrac{9}{5}(1, 2)^T$。对任意 $x \in S$（满足 $x_1 + 2x_2 \le 2$），有：

   $$
   (y - \bar{x})^T (\bar{x} - x) = \frac{9}{5} \big[ (\bar{x}_1 + 2\bar{x}_2) - (x_1 + 2x_2) \big] = \frac{9}{5} \big[ 2 - (x_1 + 2x_2) \big] \ge 0
   $$

   恒成立！
3. **构造严格分离超平面**：取法向量 $p = y - \bar{x} = \left(\dfrac{9}{5}, \dfrac{18}{5}\right)^T$（或约去正数 $\dfrac{9}{5}$ 取 $(1, 2)^T$），$p^T \bar{x} = \dfrac{18}{5}$，$p^T y = \dfrac{99}{5}$。取两者均值（过中点）$\alpha = \dfrac{117}{10}$，约分后严格分离超平面为 **$x_1 + 2x_2 = \dfrac{13}{2}$**（对一切 $x \in S$ 有 $x_1+2x_2 \le 2 < 6.5$，而对 $y$ 有 $3+8 = 11 > 6.5$）。

**易错提醒**：定理 2 证明中取的是 $p^T x \le p^T y - \varepsilon = p^T \bar{x}$，如果直接取 $\alpha = p^T \bar{x}$ 会贴住 $\bar{x}$；取 $\alpha = p^T \bar{x} + \dfrac{1}{2}\varepsilon$（中点）则对两边都是严格不等号 $<$ 和 $>$。

</details>

**思考与小练 2**：利用经典 Farkas 定理，推导并证明**非齐次 Farkas 引理（线性不等式组无解证书）**：设 $A \in \mathbb{R}^{m \times n},\ b \in \mathbb{R}^m$，证明线性方程组 $Ax = b,\ x \ge 0$ 有解的充要条件是：对一切满足 $A^T y \le 0$ 的向量 $y \in \mathbb{R}^m$，都有 $b^T y \le 0$（等价于 $A^T y \le 0,\ b^T y > 0$ 无解）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：直接把经典 Farkas 定理里的矩阵和字母做一次对号入座替换（令经典定理里的 $A_{\text{old}} = A^T$、$c_{\text{old}} = b$、变量互换 $x \leftrightarrow y$）！

**完整解答**：

回顾本讲证过的经典 Farkas 定理：对任意矩阵 $M$ 和向量 $c$，系统 $\begin{cases} M u \le 0 \\ c^T u > 0 \end{cases}$ 有解 $\Longleftrightarrow$ 系统 $\begin{cases} M^T v = c \\ v \ge 0 \end{cases}$ 无解。

在此定理中，取 **$M = A^T \in \mathbb{R}^{n \times m}$**，**$c = b \in \mathbb{R}^m$**，自变量记为 $u = y \in \mathbb{R}^m$，非负乘子记为 $v = x \in \mathbb{R}^n$（注意 $M^T = (A^T)^T = A$！）。直接代入即得：

$$
\begin{cases} A^T y \le 0 \\ b^T y > 0 \end{cases} \text{ 有解} \quad \Longleftrightarrow \quad \begin{cases} A x = b \\ x \ge 0 \end{cases} \text{ 无解}
$$

两边同时取逻辑否定，即得：$Ax = b,\ x \ge 0$ 有解 $\Longleftrightarrow$ $A^T y \le 0,\ b^T y > 0$ 无解（亦即凡满足 $A^T y \le 0$ 的 $y$ 必满足 $b^T y \le 0$）。

**易错提醒**：Farkas 引理有四五种外观变体，考场上**千万不要死背五套形式**！只背最熟的一套（“$Ax \le 0, c^T x > 0$ 对立 $A^T y = c, y \ge 0$”），遇到等式拆正负、遇到自由变量拆 $x^+ - x^-$，30 秒内能推遍天下所有择一定理！

</details>

**思考与小练 3**：试用本讲的 Farkas 引理或 Gordan 定理，判断下列不等式组是否存在解 $x = (x_1, x_2)^T \in \mathbb{R}^2$，并给出严格的一行证明：

$$
\begin{cases}
x_1 - 2x_2 < 0 \\
-2x_1 + x_2 < 0 \\
x_1 + x_2 < 0
\end{cases}
$$

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：形如 $Ax < 0$，直接呼叫 Gordan 定理：去试探能不能找到一组不全为零的非负数 $y_1, y_2, y_3 \ge 0$ 把三行的系数加权抵消成 $(0, 0)$！

**完整解答**：

写出系数矩阵 $A = \begin{pmatrix} 1 & -2 \\ -2 & 1 \\ 1 & 1 \end{pmatrix}$。考察 Gordan 对立系统 $A^T y = 0,\ y \ge 0,\ y \ne 0$：

$$
\begin{cases}
y_1 - 2y_2 + y_3 = 0 \\
-2y_1 + y_2 + y_3 = 0
\end{cases}
$$

两式相减得 $3y_1 - 3y_2 = 0 \implies y_1 = y_2$，代回第 1 式得 $y_3 = y_1$。取 **$y = (1, 1, 1)^T \ge 0$ 且 $y \ne 0$**，恰有 $A^T y = (0, 0)^T$！

由 Gordan 定理（或直接将原三式按权重 $1:1:1$ 相加得 $0x_1 + 0x_2 < 0$ 矛盾），立即证得原严格不等式组**无解**。

**易错提醒**：这正是择一定理被称为“无解证书（Certificate of Infeasibility）”的原因——证明“有解”只需举出一个 $x$，而证明“全空间无穷多个点都无解”，只需举出一个对偶非负向量 $y = (1,1,1)^T$ 就一锤定音！

</details>
