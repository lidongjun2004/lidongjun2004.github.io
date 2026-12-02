---
title: "第 10 讲：参数曲线、Bézier 曲线与曲面"
description: "从三次 Hermite 与 Catmull-Rom 样条出发，推导 Bézier 曲线的 de Casteljau 递归算法、Bernstein 基性质、分段连续条件及双三次张量积曲面"
date: 2026-08-27
updated: 2026-12-02
---

无论是屏幕上无限放大都不起锯齿的矢量字体（TrueType / SVG）、摄像机在场景中平滑穿梭的飞行轨迹，还是汽车引擎盖与经典的犹他茶壶（Utah Teapot）流线型外壳，背后都依赖一套只需少量控制点就能构造光滑轮廓的显式工具——**参数曲线与参数曲面**。

## 1. 为什么自由曲线采用参数形式

在平面上描述一条曲线有三种常见数学写法：

- **显式方程 $y = f(x)$**：每个横坐标 $x$ 最多只能对应一个 $y$，连竖直线 $x = 2$ 和闭合整圆都无法表示，稍微旋转一个角度函数关系就可能失效；
- **隐式方程 $g(x, y) = 0$**：能表示圆 $x^2 + y^2 - R^2 = 0$，但不便顺着曲线按序枚举采样点，也难以控制动画物体沿曲线运动的速度；
- **参数方程 $\boldsymbol{p}(t) = \bigl(x(t), y(t), z(t)\bigr)^T, \; t \in [0, 1]$**：将空间各维坐标分别表示为独立标量参数 $t$（可视为时间）的函数。它不仅能自然表达三维闭合或自交曲线，对 $t$ 求一阶导 $\boldsymbol{p}'(t) = \bigl(x'(t), y'(t), z'(t)\bigr)^T$ 直接给出曲线的**切向量（瞬时速度）**，均匀划分 $t$ 代入即可生成折线近似绘制。

## 2. 从线性插值到三次 Hermite 与 Catmull-Rom 样条

### 为什么优先选用三次多项式

连接两点 $\boldsymbol{p}_0, \boldsymbol{p}_1$ 最直接的是线性插值 $\boldsymbol{p}(t) = (1 - t)\boldsymbol{p}_0 + t\boldsymbol{p}_1$，但多段折线拼接在拐点处切线方向突变，会出现明显折角。

为了让曲线段在两端平滑衔接，我们希望同时指定 $t = 0$ 和 $t = 1$ 两端的**位置**与**一阶切向量**：

$$
\boldsymbol{p}(0) = \boldsymbol{p}_0, \quad \boldsymbol{p}(1) = \boldsymbol{p}_1, \quad \boldsymbol{p}'(0) = \boldsymbol{m}_0, \quad \boldsymbol{p}'(1) = \boldsymbol{m}_1
$$

一共 **4 个独立约束条件**，恰好唯一确定含 4 个待定系数的**三次多项式** $\boldsymbol{p}(t) = \boldsymbol{a}t^3 + \boldsymbol{b}t^2 + \boldsymbol{c}t + \boldsymbol{d}$（二次多项式只有 3 个系数，无法独立控制两端切线；更高阶多项式则易出现剧烈振荡）。将 $t = 0, 1$ 代入 $\boldsymbol{p}(t)$ 和 $\boldsymbol{p}'(t) = 3\boldsymbol{a}t^2 + 2\boldsymbol{b}t + \boldsymbol{c}$ 解出系数，即得**三次 Hermite 曲线**：

$$
\boldsymbol{p}(t) = (2t^3 - 3t^2 + 1)\boldsymbol{p}_0 + (t^3 - 2t^2 + t)\boldsymbol{m}_0 + (-2t^3 + 3t^2)\boldsymbol{p}_1 + (t^3 - t^2)\boldsymbol{m}_1
$$

写成课件第 11 讲统一的单式基乘样条矩阵形式：

$$
\boldsymbol{p}(t) = \begin{pmatrix} t^3 & t^2 & t & 1 \end{pmatrix} \begin{pmatrix} 2 & -2 & 1 & 1 \\ -3 & 3 & -2 & -1 \\ 0 & 0 & 1 & 0 \\ 1 & 0 & 0 & 0 \end{pmatrix} \begin{pmatrix} \boldsymbol{p}_0 \\ \boldsymbol{p}_1 \\ \boldsymbol{m}_0 \\ \boldsymbol{m}_1 \end{pmatrix}
$$

当两端速度均设为零（$\boldsymbol{m}_0 = \boldsymbol{m}_1 = \boldsymbol{0},\; p_0 = 0, p_1 = 1$）时，上式退化为 $f(t) = 3t^2 - 2t^3$，即 GLSL 内置函数 `smoothstep`（**Ease Function 缓入缓出函数**），使动画物体从静止柔和加速、到终点柔和减速停止。

### Catmull-Rom 样条：由相邻点自动估算切向量

设计相机轨迹时，往往只希望指定必经路标点 $\boldsymbol{p}_0, \boldsymbol{p}_1, \boldsymbol{p}_2, \boldsymbol{p}_3, \dots$ 而不手工输入导数。**Catmull-Rom 样条**用前后相邻控制点的中心差分自动定义切向量：

$$
\boldsymbol{m}_i = \frac{1}{2}(\boldsymbol{p}_{i+1} - \boldsymbol{p}_{i-1})
$$

将 $\boldsymbol{p}_i, \boldsymbol{p}_{i+1}$ 与自动算出的 $\boldsymbol{m}_i, \boldsymbol{m}_{i+1}$ 代入 Hermite 公式，生成的样条曲线**精确穿过所有给定控制点**，且在各节点处自动达到 $C^1$ 连续。

## 3. 贝塞尔曲线（Bézier Curve）：de Casteljau 算法与四大性质

20 世纪 60 年代汽车工程师 Pierre Bézier 与数学家 Paul de Casteljau 将抽象导数转化为直观的**几何控制点手柄**，提出了广泛应用至今的 **Bézier 曲线**。

### de Casteljau 递归线性插值算法

给定 $n + 1$ 个有序控制点 $\boldsymbol{P}_0, \boldsymbol{P}_1, \dots, \boldsymbol{P}_n$ 和参数 $t \in [0, 1]$，**de Casteljau 算法**不直接展开多项式，而是反复在相邻线段上按同一比例 $t$ 执行线性插值：

1. 在原控制折线的每条边上插值得到 $n$ 个第一层分点 $\boldsymbol{P}_i^{(1)}(t) = (1 - t)\boldsymbol{P}_i + t\boldsymbol{P}_{i+1}$；
2. 将这 $n$ 个点依次连接，在每条新边上继续按比例 $t$ 取分点，得到 $n - 1$ 个第二层分点；
3. 重复 $n$ 轮直至只剩唯一一点，递推通式为：

   $$
   \boldsymbol{P}_i^{(r)}(t) = (1 - t)\boldsymbol{P}_i^{(r-1)}(t) + t\boldsymbol{P}_{i+1}^{(r-1)}(t), \qquad r = 1, 2, \dots, n, \quad i = 0, \dots, n - r
   $$

   最终金字塔顶点 $\boldsymbol{P}_0^{(n)}(t)$ 即为参数 $t$ 处的曲线点 $\boldsymbol{B}(t)$（对应第三次作业 `task1.py` 中的 `de_casteljau` 函数）：

![三次贝塞尔曲线的 de Casteljau 逐层线性插值](/images/academics/computer-graphics/lessons/de-casteljau-cubic.webp)

### 最小手算算例：4 控制点三次 Bézier 在 $t = 0.5$ 处的求值

设四个控制点为 $\boldsymbol{P}_0(0, 0),\; \boldsymbol{P}_1(0, 4),\; \boldsymbol{P}_2(8, 4),\; \boldsymbol{P}_3(8, 0)$，求 $t = 0.5$（每步取中点）处的曲线点：

- **第 1 层（3 个中点）**：$\boldsymbol{P}_0^{(1)} = (0, 2)$，$\; \boldsymbol{P}_1^{(1)} = (4, 4)$，$\; \boldsymbol{P}_2^{(1)} = (8, 2)$；
- **第 2 层（2 个中点）**：$\boldsymbol{P}_0^{(2)} = (2, 3)$，$\; \boldsymbol{P}_1^{(2)} = (6, 3)$；
- **第 3 层（曲线点）**：$\boldsymbol{B}(0.5) = \boldsymbol{P}_0^{(3)} = (4, 3)$。

该算法还附带**曲线精确二分**功能：金字塔左斜腰四个点 $\bigl[\boldsymbol{P}_0, \boldsymbol{P}_0^{(1)}, \boldsymbol{P}_0^{(2)}, \boldsymbol{P}_0^{(3)}\bigr] = [(0,0), (0,2), (2,3), (4,3)]$ 恰好是左半段曲线的新控制点，右斜腰四个点 $\bigl[\boldsymbol{P}_0^{(3)}, \boldsymbol{P}_1^{(2)}, \boldsymbol{P}_2^{(1)}, \boldsymbol{P}_3\bigr] = [(4,3), (6,3), (8,2), (8,0)]$ 恰好是右半段曲线的新控制点。

### Bernstein 多项式代数式与四大性质

将 de Casteljau 递归式逐层展开，得到用 $n$ 次 **Bernstein 基多项式** $B_i^n(t)$ 表示的显式公式：

$$
\boldsymbol{B}(t) = \sum_{i=0}^n B_i^n(t) \boldsymbol{P}_i, \qquad B_i^n(t) = \binom{n}{i} (1 - t)^{n-i} t^i, \quad t \in [0, 1]
$$

当 $n = 3$ 时即为最常用的**三次贝塞尔曲线**：

$$
\boldsymbol{B}(t) = (1 - t)^3 \boldsymbol{P}_0 + 3(1 - t)^2 t \boldsymbol{P}_1 + 3(1 - t) t^2 \boldsymbol{P}_2 + t^3 \boldsymbol{P}_3
$$

Bézier 曲线具有四条核心性质：

1. **端点插值性**：$\boldsymbol{B}(0) = \boldsymbol{P}_0$，$\boldsymbol{B}(1) = \boldsymbol{P}_n$，首尾精确经过首末控制点，中间控制点一般不在曲线上。
2. **端点相切性**：一阶导数在两端点满足

   $$
   \boldsymbol{B}'(0) = n(\boldsymbol{P}_1 - \boldsymbol{P}_0), \qquad \boldsymbol{B}'(1) = n(\boldsymbol{P}_n - \boldsymbol{P}_{n-1})
   $$

   三次曲线下为 **$\boldsymbol{B}'(0) = 3(\boldsymbol{P}_1 - \boldsymbol{P}_0),\; \boldsymbol{B}'(1) = 3(\boldsymbol{P}_3 - \boldsymbol{P}_2)$**（正好给出与 Hermite 切向量的换算关系）。
3. **凸包性（Convex Hull Property）**：当 $t \in [0, 1]$ 时，$B_i^n(t) \ge 0$ 且由二项式定理 $\sum_{i=0}^n B_i^n(t) = \bigl((1-t) + t\bigr)^n = 1$。曲线上每一点都是控制点的凸组合，因此整条曲线完全包含在控制点构成的最小凸包之内（便于快速做包围盒裁剪与求交剔除）。
4. **仿射不变性（Affine Invariance）**：因基函数之和恒为 $1$，对整条曲线施加仿射变换 $A\boldsymbol{B}(t) + \boldsymbol{c}$，严格等价于**先对有限个控制点做仿射变换 $A\boldsymbol{P}_i + \boldsymbol{c}$ 再生成 Bézier 曲线**。注意**普通多项式 Bézier 曲线不满足透视投影不变性**，透视投影下需采用带权重的有理贝塞尔曲线（Rational Bézier）。

**思考与小练 1（改编自第三次作业 Task 1：四段三次 Bézier 逼近单位圆）**：在第一象限用一段三次 Bézier 曲线逼近从 $\boldsymbol{P}_0(1, 0)$ 到 $\boldsymbol{P}_3(0, 1)$ 的四分之一单位圆弧。由端点相切与对称性，中间两个控制点取为 $\boldsymbol{P}_1(1, k)$ 与 $\boldsymbol{P}_2(k, 1)$（$k > 0$）。若要求曲线中点 $\boldsymbol{B}(0.5)$ **精确落在单位圆 $45^\circ$ 点 $\left(\frac{\sqrt{2}}{2}, \frac{\sqrt{2}}{2}\right)$ 上**，最优系数 $k$ 等于多少？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：$t = 0.5$ 时三次 Bernstein 基权重依次为 $\frac{1}{8}, \frac{3}{8}, \frac{3}{8}, \frac{1}{8}$，代入横坐标方程令其等于 $\frac{\sqrt{2}}{2}$ 求解 $k$。

**完整解答**：

将 $x_0 = 1,\; x_1 = 1,\; x_2 = k,\; x_3 = 0$ 代入 $x(0.5)$：

$$
x(0.5) = \frac{1}{8}(1) + \frac{3}{8}(1) + \frac{3}{8}(k) + \frac{1}{8}(0) = \frac{4 + 3k}{8}
$$

令 $x(0.5) = \frac{\sqrt{2}}{2}$，解得：

$$
k = \frac{4(\sqrt{2} - 1)}{3} \approx 0.55228475
$$

在该参数下，逼近圆的最大径向相对误差小于 $0.03\%$；若近似取 $k = 0.5$，中点半径约为 $0.972$，圆弧中段会略微向内扁平。

**易错提醒**：有限次多项式 Bézier 曲线只能高精度逼近圆而无法代数精确等于圆；需引入有理分母权重（有理二次 Bézier / NURBS）才能零误差精确表示圆锥曲线。

</details>

## 4. 分段贝塞尔连续性（$C^0 / G^1 / C^1 / C^2$）与 B 样条

高次单段 Bézier 曲线计算复杂且**缺乏局部控制性**——在 $(0, 1)$ 内所有 $B_i^n(t) > 0$，移动任一控制点都会牵动整条曲线。工程中普遍采用**分段三次贝塞尔曲线**（Piecewise Cubic Bézier）拼接长轮廓。

设相邻两段三次 Bézier 控制点分别为 $\boldsymbol{P}_0, \boldsymbol{P}_1, \boldsymbol{P}_2, \boldsymbol{P}_3$ 与 $\boldsymbol{Q}_0, \boldsymbol{Q}_1, \boldsymbol{Q}_2, \boldsymbol{Q}_3$，接缝处的连续性条件如下：

| 连续等级 | 数学定义 | 三次 Bézier 控制点充要条件 | 几何与运动学表现 |
| :---: | :--- | :--- | :--- |
| **$C^0$（位置连续）** | $\boldsymbol{P}(1) = \boldsymbol{Q}(0)$ | **$\boldsymbol{P}_3 = \boldsymbol{Q}_0$** | 位置相连不断开，但允许存在尖锐折角 |
| **$G^1$（一阶几何连续）** | 两侧切向量**同向共线**（$k > 0$） | $\boldsymbol{P}_3 = \boldsymbol{Q}_0$，且 **$\boldsymbol{Q}_1 - \boldsymbol{Q}_0 = k(\boldsymbol{P}_3 - \boldsymbol{P}_2)$**（$k > 0$） | **外观轮廓光滑无折角**，但沿曲线运动的速度大小在接缝处跳变 |
| **$C^1$（一阶参数连续）** | 两侧一阶导向量完全相等 $\boldsymbol{P}'(1) = \boldsymbol{Q}'(0)$ | $\boldsymbol{P}_3 = \boldsymbol{Q}_0$，且 **$\boldsymbol{Q}_1 - \boldsymbol{Q}_0 = \boldsymbol{P}_3 - \boldsymbol{P}_2$**（即 $\boldsymbol{P}_3 = \frac{\boldsymbol{P}_2 + \boldsymbol{Q}_1}{2}$） | 外观光滑且速度连续：接缝锚点恰为前后两控制柄端点的**中点** |
| **$C^2$（二阶参数连续）** | 在 $C^1$ 基础上满足 $\boldsymbol{P}''(1) = \boldsymbol{Q}''(0)$ | 在 $C^1$ 基础上满足 **$\boldsymbol{P}_3 - 2\boldsymbol{P}_2 + \boldsymbol{P}_1 = \boldsymbol{Q}_2 - 2\boldsymbol{Q}_1 + \boldsymbol{Q}_0$** | 曲率与加速度均连续，表面高光反射条纹跨接缝不弯折 |

若在分段三次 Bézier 上强制处处满足 $C^2$ 等式链，修改单个控制点又会波及整条曲线。**B 样条**（B-Splines）将基函数设计为仅在有限相邻节点区间非零的紧支集分段多项式，**同时兼顾天然 $C^2$ 连续性与严格的局部控制性**；进一步引入非均匀节点与有理权重即为工业 CAD 标准 **NURBS**。

## 5. 双三次贝塞尔张量积曲面（Tensor Product Bézier Patch）

将一维 Bézier 曲线扩展到双参数 $(u, v) \in [0, 1]^2$，由 **$4 \times 4 = 16$ 个控制点网格** $\boldsymbol{P}_{i,j}$（$i, j \in \{0, 1, 2, 3\}$）张成的曲面片即为**双三次贝塞尔张量积曲面**（第三次作业 Task 2 渲染 32 片 **Utah Teapot** 的核心公式）：

$$
\boldsymbol{S}(u, v) = \sum_{i=0}^3 \sum_{j=0}^3 B_i^3(u) \, B_j^3(v) \, \boldsymbol{P}_{i,j}, \qquad (u, v) \in [0, 1]^2
$$

给定 $(u_0, v_0)$，可用**可分离二维 de Casteljau 算法**分两步求值：

1. **沿行消去 $u_0$**：对 $i = 0, 1, 2, 3$ 四行控制点分别在参数 $u_0$ 处执行一维 de Casteljau 算法，得到 $4$ 个纵向临时点 $\boldsymbol{Q}_0(u_0), \dots, \boldsymbol{Q}_3(u_0)$；
2. **沿列代入 $v_0$**：对这 $4$ 个临时点在参数 $v_0$ 处再执行一次一维 de Casteljau 算法，即得曲面点 $\boldsymbol{S}(u_0, v_0)$。

需牢记两个性质：

- **仅插值四个角点**：16 个控制点中，曲面**只精确穿过四角控制点** $\boldsymbol{P}_{0,0}, \boldsymbol{P}_{3,0}, \boldsymbol{P}_{0,3}, \boldsymbol{P}_{3,3}$，其余边界与内部控制点一般不在曲面上；
- **解析法向量**：对 $u, v$ 分别求偏导得到切向量 $\boldsymbol{S}_u = \frac{\partial \boldsymbol{S}}{\partial u}$ 与 $\boldsymbol{S}_v = \frac{\partial \boldsymbol{S}}{\partial v}$，叉乘归一化即得单位法线：

  $$
  \hat{\boldsymbol{n}}(u, v) = \frac{\boldsymbol{S}_u(u, v) \times \boldsymbol{S}_v(u, v)}{\lVert \boldsymbol{S}_u(u, v) \times \boldsymbol{S}_v(u, v) \rVert}
  $$

**思考与小练 2**：前一段三次 Bézier 曲线的控制点依次为 $\boldsymbol{P}_0(0, 0),\; \boldsymbol{P}_1(1, 3),\; \boldsymbol{P}_2(3, 4),\; \boldsymbol{P}_3(5, 2)$，后接第二段三次 Bézier 曲线 $\boldsymbol{Q}_0, \boldsymbol{Q}_1, \boldsymbol{Q}_2, \boldsymbol{Q}_3$：① 要满足 **$C^1$ 参数连续**，$\boldsymbol{Q}_0$ 和 $\boldsymbol{Q}_1$ 应取什么坐标？② 若将 $\boldsymbol{Q}_1$ 改为 $(6, 1)$ 或 $(4, 3)$，接缝处分别满足什么连续性？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先由 $C^0$ 确定 $\boldsymbol{Q}_0 = \boldsymbol{P}_3$，再根据 $\boldsymbol{Q}_1 - \boldsymbol{Q}_0 = k(\boldsymbol{P}_3 - \boldsymbol{P}_2)$ 检验比例系数 $k$ 的大小与正负号。

**完整解答**：

1. **$C^1$ 连续坐标**：$\boldsymbol{Q}_0 = \boldsymbol{P}_3 = (5, 2)$；因 $\boldsymbol{P}_3 - \boldsymbol{P}_2 = (2, -2)$，由 $\boldsymbol{Q}_1 - \boldsymbol{Q}_0 = (2, -2)$ 得 **$\boldsymbol{Q}_1 = (7, 0)$**。
2. **当 $\boldsymbol{Q}_1 = (6, 1)$ 时**：$\boldsymbol{Q}_1 - \boldsymbol{Q}_0 = (1, -1) = 0.5 \times (2, -2)$，比例系数 **$k = 0.5 > 0$**，切线同向但模长减半，满足 **$G^1$ 几何连续**（不满足 $C^1$）。
3. **当 $\boldsymbol{Q}_1 = (4, 3)$ 时**：$\boldsymbol{Q}_1 - \boldsymbol{Q}_0 = (-1, 1) = -0.5 \times (2, -2)$，系数 **$k = -0.5 < 0$**，切线反向折回形成尖点，**不满足 $G^1$，仅满足 $C^0$ 位置连续**。

**易错提醒**：判定 $G^1$ 不能只看三点共线，必须确认 $k > 0$（即接缝点 $\boldsymbol{P}_3$ 位于 $\boldsymbol{P}_2$ 与 $\boldsymbol{Q}_1$ 之间）。

</details>

**思考与小练 3**：一张双线性 Bézier 曲面片（$1 \times 1$ 次，共 $2 \times 2 = 4$ 个控制点）四角坐标分别为 $\boldsymbol{P}_{0,0}(0, 0, 0)$、$\boldsymbol{P}_{1,0}(2, 0, 0)$、$\boldsymbol{P}_{0,1}(0, 2, 0)$、$\boldsymbol{P}_{1,1}(2, 2, 4)$。求中心 $(u, v) = (0.5, 0.5)$ 处的三维坐标与单位法向量，并判断该曲面是否为平面。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：写出 $\boldsymbol{S}(u, v)$ 展开式，代入 $(0.5, 0.5)$ 求坐标，再对 $u, v$ 求偏导叉乘求法线。

**完整解答**：

1. **曲面方程与形状**：

   $$
   \boldsymbol{S}(u, v) = (2u, \; 2v, \; 4uv)^T
   $$

   消去参数得 $z = xy$，是一张弯曲的**双曲抛物面（马鞍面）**，不是平面。
2. **中心 $(0.5, 0.5)$ 坐标**：$\boldsymbol{S}(0.5, 0.5) = (1, \; 1, \; 1)^T$。
3. **单位法向量**：偏导切向量为 $\boldsymbol{S}_u(0.5, 0.5) = (2, 0, 2)^T$，$\boldsymbol{S}_v(0.5, 0.5) = (0, 2, 2)^T$，叉乘得 $(-4, -4, 4)^T$，归一化为：

   $$
   \hat{\boldsymbol{n}} = \left(-\frac{\sqrt{3}}{3}, \; -\frac{\sqrt{3}}{3}, \; \frac{\sqrt{3}}{3}\right)^T
   $$

**易错提醒**：空间不共面的四个点张成的双线性片是马鞍曲面而非平面，这也是渲染硬件要求把四边形拆分为两个共面三角形的原因。

</details>
