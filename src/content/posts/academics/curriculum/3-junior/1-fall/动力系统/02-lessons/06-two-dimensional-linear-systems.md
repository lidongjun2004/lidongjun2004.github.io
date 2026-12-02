---
title: "二维线性系统与相图分类：迹-行列式平面与特征方向手绘法"
description: "从直线轨线假设导出特征值与特征向量，完整建立迹-行列式（τ-Δ）全分类地图，讲透快慢特征方向相切规律、重根退化结点及李雅普诺夫稳定定义"
date: 2026-08-24
updated: 2026-12-03
tags: ["数学"]
---

走出一维世界进入二维平面 $\mathbb{R}^2$，状态点不再被卡死在一根数轴上前进后退——它可以拐弯、盘旋、沿着一条直线逼近原点后又拐上另一条直线飞走。

研究复杂二维非线性系统的第一步，是先把**二维常系数线性自治系统**彻底摸透：

$$
\dot{\boldsymbol{x}} = A\boldsymbol{x}, \qquad \boldsymbol{x} = \begin{pmatrix} x \\ y \end{pmatrix},\quad A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}
$$

它既是谐振子、LRC 电路（作业 5.2.12）的直接控制方程，又是下一讲把任意非线性不动点放到显微镜下观察时的**局部底片**。

表面上看，矩阵 $A$ 有 $a, b, c, d$ 四个自由实参数，似乎有无穷多种千奇百怪的相图；但只要抓住“哪些方向上的轨线不拐弯”这一个几何突破口，整个二维线性世界就会整整齐齐归结到一张只由**迹 $\tau$** 和**行列式 $\Delta$** 决定的平面地图上。

## 特征解从哪来：寻找相平面上“不拐弯”的直线轨线

在弯曲交错的相平面里，最简单的轨线莫过于**穿过原点的直线射线**。沿着固定非零方向向量 $\boldsymbol{v} \ne \boldsymbol{0}$ 伸缩而不改变方向的解，一定长成“标量时间函数乘固定向量”的分离形式：

$$
\boldsymbol{x}(t) = e^{\lambda t}\boldsymbol{v}
$$

把它代进微分方程 $\dot{\boldsymbol{x}} = A\boldsymbol{x}$，两边消去永不为零的指数因子 $e^{\lambda t}$，立刻得到线性代数里最熟悉的特征值方程：

$$
\lambda e^{\lambda t}\boldsymbol{v} = e^{\lambda t}A\boldsymbol{v} \iff A\boldsymbol{v} = \lambda\boldsymbol{v}
$$

原来矩阵 $A$ 的**特征向量 $\boldsymbol{v}$** 在动力系统里的几何身份，就是相平面上**保持方向不变的直线轨线（不变子空间）**！而对应的**特征值 $\lambda$** 直接掌管这条直线上的速度与方向：

- 若 $\lambda < 0$，$e^{\lambda t} \to 0$，直线上箭头**指向原点**；
- 若 $\lambda > 0$，$e^{\lambda t} \to +\infty$，直线上箭头**背离原点**；
- 若 $\lambda = 0$，$e^{0\cdot t} = 1$，整条特征直线上的点全都一动不动，全是**非孤立不动点**！

当矩阵 $A$ 拥有两个线性无关的特征向量 $\boldsymbol{v}_1, \boldsymbol{v}_2$ 时，由线性方程的叠加原理，任意初值 $\boldsymbol{x}(0) = c_1\boldsymbol{v}_1 + c_2\boldsymbol{v}_2$ 出发的通解就是两者的线性组合：

$$
\boldsymbol{x}(t) = c_1 e^{\lambda_1 t}\boldsymbol{v}_1 + c_2 e^{\lambda_2 t}\boldsymbol{v}_2
$$

## 迹 $\tau$ 与行列式 $\Delta$：不用解根就能一秒定性的两个不变量

展开 $2\times 2$ 矩阵的特征方程 $\det(A - \lambda I) = (a - \lambda)(d - \lambda) - bc = 0$，得到：

$$
\lambda^2 - \tau\lambda + \Delta = 0
$$

这里的两个系数在任何线性坐标变换下都保持不变：

- **迹（Trace）**：$\tau = \operatorname{tr}A = a + d = \lambda_1 + \lambda_2$（两根之和，同时也是线性向量场的散度 $\nabla\cdot(A\boldsymbol{x})$）；
- **行列式（Determinant）**：$\Delta = \det A = ad - bc = \lambda_1 \lambda_2$（两根之积）；
- **判别式**：$D = \tau^2 - 4\Delta$，求根公式写为：

$$
\lambda_{1,2} = \frac{\tau \pm \sqrt{\tau^2 - 4\Delta}}{2}
$$

在期末考场上拿到一个二维矩阵，**第一眼永远先算 $\Delta$，第二眼算 $\tau$ 和 $D = \tau^2 - 4\Delta$**。下面我们按 $(\Delta, \tau)$ 平面的各个象限和分界抛物线 $\tau^2 = 4\Delta$，把每一类相图的画法与真题算例逐个攻克。

## 1. $\Delta < 0$：鞍点（Saddle Point）

只要算出 **$\Delta = \lambda_1\lambda_2 < 0$**，连判别式都不用算（因为 $\tau^2 - 4\Delta > \tau^2 \ge 0$ 恒正），两个特征值必定是**一正一负的实数**：$\lambda_1 < 0 < \lambda_2$！

相图骨架由两条穿过原点的特征直线撑开：

- 负特征值 $\lambda_1 < 0$ 对应的直线 $L_{\text{stable}} = \operatorname{span}\{\boldsymbol{v}_1\}$ 上，轨线从两侧直奔原点（$t \to +\infty$ 时唯一能进入原点的通道），称为**稳定流形（Stable Manifold）**；
- 正特征值 $\lambda_2 > 0$ 对应的直线 $L_{\text{unstable}} = \operatorname{span}\{\boldsymbol{v}_2\}$ 上，轨线从原点向两侧逃逸，称为**不稳定流形（Unstable Manifold）**；
- 其余不在两条特征直线上的初值（$c_1 \ne 0,\ c_2 \ne 0$），在 $t \to -\infty$ 时贴着稳定流形飞来，到原点附近拐个弯，在 $t \to +\infty$ 时贴着不稳定流形飞走，在四个扇区里画出四簇双曲线状轨线。鞍点永远是**不稳定**的。

### 真题算例：2023 秋期末第 5 题

> 判断平面系统 $\dot{x} = 2x + 7y,\ \dot{y} = 2x - 3y$ 的平衡点类型并画出原点附近的相图。

1. 系数矩阵 $A = \begin{pmatrix} 2 & 7 \\ 2 & -3 \end{pmatrix}$，口算 $\Delta = (2)(-3) - (7)(2) = -20 < 0$，一秒断定原点是**鞍点**，$\tau = 2 - 3 = -1$。
2. 画相图必须算出精确特征直线！解 $\lambda^2 + \lambda - 20 = (\lambda + 5)(\lambda - 4) = 0$，得 $\lambda_1 = -5,\ \lambda_2 = 4$：
   - 对 $\lambda_1 = -5$：$(A + 5I)\boldsymbol{v}_1 = \begin{pmatrix} 7 & 7 \\ 2 & 2 \end{pmatrix}\boldsymbol{v}_1 = \boldsymbol{0} \implies \boldsymbol{v}_1 = \begin{pmatrix} 1 \\ -1 \end{pmatrix}$，即直线 **$y = -x$**，标上**指向原点**的箭头；
   - 对 $\lambda_2 = 4$：$(A - 4I)\boldsymbol{v}_2 = \begin{pmatrix} -2 & 7 \\ 2 & -7 \end{pmatrix}\boldsymbol{v}_2 = \boldsymbol{0} \implies \boldsymbol{v}_2 = \begin{pmatrix} 7 \\ 2 \end{pmatrix}$，即直线 **$y = \frac{2}{7}x$**，标上**背离原点**的箭头；
   - 在两条直线切出的四个扇区里各画一条光滑双曲线，顺着 $y = -x$ 进、顺着 $y = \frac{2}{7}x$ 出，满分收工！

## 2. $\Delta > 0$ 且 $\tau^2 - 4\Delta > 0$：结点（Node）与“快慢相切法则”

当 $\Delta > 0$ 且 $D = \tau^2 - 4\Delta > 0$ 时，两个特征值是**同号互异实数**：

- 若 **$\tau < 0$**：$\lambda_1 < \lambda_2 < 0$，两路全收缩，原点是**稳定结点（Stable Node）**；
- 若 **$\tau > 0$**：$0 < \lambda_2 < \lambda_1$，两路全发散，原点是**不稳定结点（Unstable Node）**。

画结点相图时最容易画错的一笔是：**弯曲轨线靠近原点时，究竟是跟哪条特征直线相切？**千万别乱画成随手弯曲，我们来算清楚背后的“快方向 vs 慢方向”铁律（作业 5.1.2 的推广）！

### 真题算例：2024 秋期末第 5 题

> 判断平面系统 $\dot{x} = -3x + 2y,\ \dot{y} = x - 2y$ 的不动点类型并画出相图。

1. 矩阵 $A = \begin{pmatrix} -3 & 2 \\ 1 & -2 \end{pmatrix}$，算得 $\tau = -5 < 0$，$\Delta = 6 - 2 = 4 > 0$，$D = 25 - 16 = 9 > 0$，原点为**稳定结点**。
2. 解 $\lambda^2 + 5\lambda + 4 = 0$ 得 **$\lambda_1 = -4$（快衰减方向）**与 **$\lambda_2 = -1$（慢衰减方向）**：
   - 对 $\lambda_1 = -4$：$(A + 4I)\boldsymbol{v}_1 = \begin{pmatrix} 1 & 2 \\ 1 & 2 \end{pmatrix}\boldsymbol{v}_1 = \boldsymbol{0} \implies \boldsymbol{v}_1 = \begin{pmatrix} 2 \\ -1 \end{pmatrix}$（快直线 $y = -\frac{1}{2}x$）；
   - 对 $\lambda_2 = -1$：$(A + I)\boldsymbol{v}_2 = \begin{pmatrix} -2 & 2 \\ 1 & -1 \end{pmatrix}\boldsymbol{v}_2 = \boldsymbol{0} \implies \boldsymbol{v}_2 = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$（慢直线 $y = x$）。
3. **看通解在 $t \to +\infty$ 时谁活到最后**：

$$
\boldsymbol{x}(t) = c_1 e^{-4t}\begin{pmatrix} 2 \\ -1 \end{pmatrix} + c_2 e^{-t}\begin{pmatrix} 1 \\ 1 \end{pmatrix} = e^{-t}\left[c_1 e^{-3t}\begin{pmatrix} 2 \\ -1 \end{pmatrix} + c_2\begin{pmatrix} 1 \\ 1 \end{pmatrix}\right]
$$

只要初值不在快直线上（$c_2 \ne 0$），当 $t \to +\infty$ 时，$e^{-4t}$ 比 $e^{-t}$ 衰减快得多（比值 $e^{-3t} \to 0$），快分量早早就灭绝了，剩下的主导项全是 $c_2 e^{-t}(1, 1)^T$！所以**当 $t \to +\infty$ 扎进稳定结点时，所有一般轨线都与慢特征方向（$\lvert\lambda\rvert$ 较小的 $y = x$）相切**；而往回倒推 $t \to -\infty$ 在远处时，轨线平行于快特征方向 $y = -\frac{1}{2}x$！

把口诀彻底记牢：**无论稳定结点还是不稳定结点，在原点处，弯曲轨线永远与“$\lvert\lambda\rvert$ 较小（靠近 $0$）”的那条慢特征直线相切；在无穷远处，永远平行于“$\lvert\lambda\rvert$ 较大”的那条快特征直线！**（对不稳定结点 $0 < \lambda_{\text{slow}} < \lambda_{\text{fast}}$，$t \to +\infty$ 往远处跑时快指数 $e^{\lambda_{\text{fast}}t}$ 称霸，往回倒退 $t \to -\infty$ 缩回原点时恰恰是慢方向占优，几何图像完全统一！）

## 3. $\Delta > 0$ 且 $\tau^2 - 4\Delta < 0$：焦点（Spiral）与中心（Center）

当判别式 $D < 0$ 时，特征值是一对共轭复数：

$$
\lambda_{1,2} = \alpha \pm i\omega, \qquad \alpha = \frac{\tau}{2},\quad \omega = \frac{\sqrt{4\Delta - \tau^2}}{2} > 0
$$

相平面上不再有实特征向量（没有任何一条直线能保持方向不变，所有轨线都在绕原点旋转！）。用欧拉公式 $e^{(\alpha + i\omega)t} = e^{\alpha t}(\cos\omega t + i\sin\omega t)$ 拆出实部与虚部，在合适的坐标基下，解的极径按 $e^{\alpha t}$ 伸缩，极角以角频率 $\omega$ 旋转：

- **$\tau < 0$（即 $\alpha < 0$）**：振幅 $e^{\alpha t} \to 0$，轨线一圈圈向内盘旋收缩进原点，称为**稳定焦点 / 稳定螺旋点（Stable Spiral / Focus）**；
- **$\tau > 0$（即 $\alpha > 0$）**：振幅 $e^{\alpha t} \to +\infty$，轨线向外盘旋发散，称为**不稳定焦点（Unstable Spiral）**；
- **$\tau = 0$（即 $\alpha = 0,\ \Delta > 0$）**：纯虚特征值 $\lambda = \pm i\omega$，$e^{0\cdot t} = 1$ 不增不减！所有非零轨线都是围绕原点的**同心闭合椭圆族**，周期均为 $T = \frac{2\pi}{\omega} = \frac{2\pi}{\sqrt{\Delta}}$，称为**中心（Center）**。

### 一秒判断顺时针还是逆时针

画焦点或中心时，千万不能凭感觉随便画顺时针还是逆时针，也完全不需要费劲求复特征向量！只需在正半轴上挑最简单的点 **$(x, y) = (1, 0)$** 代入原方程 $\dot{y} = cx + dy$，看纵速度 $\dot{y}\big|_{(1,0)} = c$ 的符号：

- 若 **$c > 0$**：在 $x$ 正半轴 $(1,0)$ 处箭头指向上方（第一象限），必定是**逆时针旋转**；
- 若 **$c < 0$**：在 $(1,0)$ 处箭头指向下方（第四象限），必定是**顺时针旋转**！
（若恰好 $c = 0$？不可能！因为中心或焦点满足 $ad - bc = \Delta > 0$ 且 $\tau^2 - 4\Delta = (a-d)^2 + 4bc < 0 \implies bc < 0$，$b$ 和 $c$ 必定异号且绝不为零！）

例如作业 5.2.7：$\dot{x} = 5x + 2y,\ \dot{y} = -17x - 5y$。口算 $\tau = 5 - 5 = 0$，$\Delta = -25 - (-34) = +9 > 0$，原点是**中心**（椭圆周期 $T = \frac{2\pi}{3}$）；代入 $(1, 0)$ 得 $\dot{y} = -17 < 0$（向下走），一秒定出椭圆**顺时针**旋转！

## 4. 两条分界线上的退化与边界情形

在 $(\Delta, \tau)$ 平面上，还有两条厚度为零的分界线：抛物线 $\tau^2 - 4\Delta = 0$ 和纵轴 $\Delta = 0$。

### 边界一：重实特征值 $\tau^2 - 4\Delta = 0$（$\lambda_1 = \lambda_2 = \lambda = \frac{\tau}{2} \ne 0$）

此时稳定性依然由 $\lambda$ 的正负决定（$\tau < 0$ 渐近稳定，$\tau > 0$ 不稳定），但几何相图按**线性无关特征向量的个数**劈成两种：

1. **有两个线性无关特征向量（必有矩阵 $A = \begin{pmatrix} \lambda & 0 \\ 0 & \lambda \end{pmatrix} = \lambda I$）**：平面上**每一个方向都是特征方向**！所有轨线都是笔直进出原点的射线，像光芒四射的星星，称为**星形结点（Star Node / Proper Node）**。
2. **仅有一个线性无关特征向量 $\boldsymbol{v}_1$（$A \ne \lambda I$，不可对角化）**：称为**退化结点 / 临界结点（Degenerate / Improper Node）**。第二个独立解怎么找？解**广义特征向量方程** $(A - \lambda I)\boldsymbol{v}_2 = \boldsymbol{v}_1$，通解中会出现代数长期项 $te^{\lambda t}$：

$$
\boldsymbol{x}(t) = c_1 e^{\lambda t}\boldsymbol{v}_1 + c_2 e^{\lambda t}(t\boldsymbol{v}_1 + \boldsymbol{v}_2)
$$

（直接求导验证：$\dot{\boldsymbol{x}} = \lambda\boldsymbol{x} + c_2 e^{\lambda t}\boldsymbol{v}_1$，而 $A\boldsymbol{x} = c_1\lambda e^{\lambda t}\boldsymbol{v}_1 + c_2 e^{\lambda t}(t\lambda\boldsymbol{v}_1 + \lambda\boldsymbol{v}_2 + \boldsymbol{v}_1)$，两者恒等！）由于无论是 $t \to +\infty$ 还是 $t \to -\infty$，$t\boldsymbol{v}_1$ 在方向上都压倒常向量 $\boldsymbol{v}_2$，轨线在近处和远处都贴向唯一特征直线 $\boldsymbol{v}_1$，走出“S”形单切线扭曲曲线（见思考题 2 的作业 5.2.5 手算）。

### 边界二：存在零特征值 $\Delta = 0$（非孤立不动点）

当 $\det A = \Delta = 0$ 时，矩阵秩小于 $2$，原点不再是孤零零的一个不动点：

- 若 **$\tau \ne 0$**（一个特征值 $\lambda_1 = 0$，另一个 $\lambda_2 = \tau \ne 0$，如作业 5.2.9 $\dot{x} = 4x - 3y,\ \dot{y} = 8x - 6y$）：对应 $\lambda_1 = 0$ 的核空间整条直线 $4x - 3y = 0$ 上每一点都是静止的不动点！其余所有轨线都是平行于 $\boldsymbol{v}_2 = (1, 2)^T$ 的平行直线段（当 $\tau = -2 < 0$ 时斜向汇入不动点直线；当 $\tau > 0$ 时从不动点直线射出）。
- 若 **$\tau = 0$ 且 $\Delta = 0$**（双零特征值）：若 $A = 0$ 则全平面静止；若 $A \ne 0$（如剪切流 $\dot{x} = y,\ \dot{y} = 0$），解为 $x(t) = x_0 + y_0 t,\ y(t) = y_0$，$x$ 轴全是不动点，上半平面水平向右匀速漂移，下半平面水平向左漂移。

## 迹-行列式 $(\Delta, \tau)$ 全景分类速查表

| 判别条件 | 特征值性质 | 不动点类型 | 稳定性结论 |
| --- | --- | --- | --- |
| $\Delta < 0$ | 一正一负实根 $\lambda_1 < 0 < \lambda_2$ | 鞍点（Saddle） | 不稳定 |
| $\Delta > 0,\ \tau < 0,\ \tau^2 - 4\Delta > 0$ | 两互异负实根 $\lambda_1 < \lambda_2 < 0$ | 稳定结点（Stable Node） | 渐近稳定（沿慢方向切入） |
| $\Delta > 0,\ \tau > 0,\ \tau^2 - 4\Delta > 0$ | 两互异正实根 $0 < \lambda_2 < \lambda_1$ | 不稳定结点（Unstable Node） | 不稳定（沿慢方向切出） |
| $\Delta > 0,\ \tau < 0,\ \tau^2 - 4\Delta < 0$ | 共轭复根 $\alpha \pm i\omega\ (\alpha < 0)$ | 稳定焦点（Stable Spiral） | 渐近稳定 |
| $\Delta > 0,\ \tau > 0,\ \tau^2 - 4\Delta < 0$ | 共轭复根 $\alpha \pm i\omega\ (\alpha > 0)$ | 不稳定焦点（Unstable Spiral） | 不稳定 |
| $\Delta > 0,\ \tau = 0$ | 纯虚根 $\pm i\sqrt{\Delta}$ | 中心（Center） | 李雅普诺夫稳定（中性稳定，不吸引） |
| $\tau^2 - 4\Delta = 0\ (\tau \ne 0)$ | 重实根 $\lambda = \tau/2$ | 星形结点（$A=\lambda I$）或退化结点 | $\tau < 0$ 渐近稳定；$\tau > 0$ 不稳定 |
| $\Delta = 0$ | 至少一个零根 $\lambda_1 = 0$ | 整条直线非孤立不动点（或全平面） | $\tau < 0$ 李雅普诺夫稳定（不渐近稳定）；$\tau \ge 0\ (A\ne 0)$ 不稳定 |

## 严格概念辨析：吸引、李雅普诺夫稳定与渐近稳定

平时口语说“稳定”，在数学定义里必须拆成两件独立的事（作业 5.1.10 专考概念题）：设 $\boldsymbol{x}^*$ 是不动点。

1. **李雅普诺夫稳定（Lyapunov Stable，简称稳定）**：对任意给定的允许误差圈 $\varepsilon > 0$，都能找到一个初始出发圈 $\delta > 0$，只要 $\lVert \boldsymbol{x}(0) - \boldsymbol{x}^* \rVert < \delta$，则在**未来一切时刻 $t \ge 0$** 轨迹都老老实实待在误差圈里：$\lVert \boldsymbol{x}(t) - \boldsymbol{x}^* \rVert < \varepsilon$。——它要求“**全程不跑远**”，但并不要求最后缩回 $\boldsymbol{x}^*$！
2. **吸引（Attractive）**：存在 $\delta > 0$，只要 $\lVert \boldsymbol{x}(0) - \boldsymbol{x}^* \rVert < \delta$，当 $t \to +\infty$ 时最终收敛回不动点：$\lim_{t\to+\infty} \boldsymbol{x}(t) = \boldsymbol{x}^*$。——它只看“**大结局回没回来**”，不管中途兜了多大圈子！
3. **渐近稳定（Asymptotically Stable）**：**既李雅普诺夫稳定，又吸引**！

把刚才的线性分类代进来一对就透亮了：

- **稳定结点、稳定焦点、稳定星形/退化结点**：既不跑远、最终又归零 $\implies$ **渐近稳定**；
- **中心**（如 $\dot{x} = y,\ \dot{y} = -4x$）和**负特征值伴随零特征值的非孤立线**（如 $\dot{x} = 0,\ \dot{y} = -y$，从 $(\delta/2, \delta/2)$ 出发停在 $(\delta/2, 0)$，没跑远但也没回原点 $(0,0)$）：**李雅普诺夫稳定，但不吸引（故不渐近稳定，常称中性稳定）**；
- 顺带提一句：在线性系统里“吸引”必然蕴含“渐近稳定”；但在圆周或高维**非线性**系统里，真的存在“吸引却不李雅普诺夫稳定”的例子！回想第 05 讲圆周上的半稳定点 $\dot{\theta} = 1 - \cos\theta$（不动点 $\theta^* = 0$）：任何初值 $\theta_0 \ne 0$ 绕圆周一圈最后都会满足 $\lim_{t\to+\infty}\theta(t) = 0$（全局吸引！），可从 $\theta_0 = +0.0001$ 出发的点必须先绕过大半个圆周经过对径点 $\theta = \pi$ 才能回来，中途远远跑出了小邻域 $\varepsilon$，因此它**吸引但李雅普诺夫不稳定**！

---

### 思考与小练

**思考题 1（LRC 电路过阻尼、临界阻尼与欠阻尼分类：作业 5.2.12）**：串联 LRC 电路满足二阶微分方程

$$
L\ddot{I} + R\dot{I} + \frac{1}{C}I = 0
$$

其中电感 $L > 0$、电容 $C > 0$、电阻 $R \ge 0$。令 $x = I,\ y = \dot{I}$ 将其化为二维线性系统，计算迹 $\tau$、行列式 $\Delta$ 与判别式 $D$，讨论 $R = 0$ 及 $R > 0$ 时依 $R^2C - 4L$ 符号变化的不动点类型与稳定性。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先写出状态矩阵 $A$，求出 $\tau = -R/L$ 与 $\Delta = 1/(LC)$，由于 $L, C > 0$ 保证了 $\Delta > 0$ 恒在右半平面，只随 $R$ 向下穿越横轴与抛物线。

**完整解答**：

令 $x = I,\ y = \dot{I}$，则 $\dot{x} = y$，$\dot{y} = -\frac{1}{LC}x - \frac{R}{L}y$，矩阵形式为：

$$
\begin{pmatrix} \dot{x} \\ \dot{y} \end{pmatrix} = \begin{pmatrix} 0 & 1 \\ -\dfrac{1}{LC} & -\dfrac{R}{L} \end{pmatrix} \begin{pmatrix} x \\ y \end{pmatrix}
$$

计算不变量：

$$
\tau = -\frac{R}{L} \le 0, \qquad \Delta = \frac{1}{LC} > 0, \qquad D = \tau^2 - 4\Delta = \frac{R^2}{L^2} - \frac{4}{LC} = \frac{R^2C - 4L}{L^2C}
$$

分类如下：

1. **当 $R = 0$（无损耗理想 LC 振荡回路）**：$\tau = 0,\ \Delta > 0$，特征值为 $\pm \frac{i}{\sqrt{LC}}$，原点为**中心**，李雅普诺夫稳定（中性稳定，不渐近稳定）。
2. **当 $R > 0$ 时**：恒有 $\tau < 0,\ \Delta > 0$，两特征值实部均为负，原点一律**渐近稳定**，细分为三种物理阻尼态：
   - 若 **$R^2C - 4L < 0$（欠阻尼）**：$D < 0$，原点为**稳定焦点**（电流阻尼振荡衰减，且在 $(1, 0)$ 处 $\dot{y} = -\frac{1}{LC} < 0$，相图顺时针盘旋入原点）；
   - 若 **$R^2C - 4L = 0$（临界阻尼）**：$D = 0$，由于矩阵右上角为 $1 \ne 0$（$A \ne \lambda I$），只有一个特征向量，原点为**稳定退化结点**；
   - 若 **$R^2C - 4L > 0$（过阻尼）**：$D > 0$，原点为**稳定结点**（无振荡单调衰减）。

**易错提醒**：临界阻尼 $D = 0$ 时千万别误判成星形结点！星形结点要求矩阵本身是对角标量阵 $A = \lambda I$，而二阶振子改写出的伴随矩阵右上角元素恒为 $1$，永远不可对角化，必定是退化结点。

</details>

**思考题 2（退化结点广义特征向量与精确初值解：作业 5.2.5 深化）**：考虑线性系统

$$
\dot{x} = 3x - 4y, \qquad \dot{y} = x - y
$$

判断原点不动点的类型，求出它的特征向量与广义特征向量，并写出满足初值 $(x(0), y(0)) = (1, 0)$ 的精确解 $(x(t), y(t))$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先算 $\tau = 2,\ \Delta = 1 \implies D = 0$，发现二重根 $\lambda = 1$ 且 $A \ne I$；解 $(A - I)\boldsymbol{v}_1 = \boldsymbol{0}$ 定唯一特征直线，再解 $(A - I)\boldsymbol{v}_2 = \boldsymbol{v}_1$ 拼出含 $te^t$ 的通解。

**完整解答**：

矩阵 $A = \begin{pmatrix} 3 & -4 \\ 1 & -1 \end{pmatrix}$，$\tau = 3 - 1 = 2 > 0$，$\Delta = -3 - (-4) = 1 > 0$，判别式 $D = 2^2 - 4(1) = 0$。
特征方程为 $(\lambda - 1)^2 = 0$，重特征值 $\lambda_1 = \lambda_2 = 1 > 0$。由于 $A \ne I$，原点为**不稳定退化结点**。

1. **求特征向量 $\boldsymbol{v}_1$**：
   解 $(A - I)\boldsymbol{v}_1 = \begin{pmatrix} 2 & -4 \\ 1 & -2 \end{pmatrix}\boldsymbol{v}_1 = \boldsymbol{0}$，取 $\boldsymbol{v}_1 = \begin{pmatrix} 2 \\ 1 \end{pmatrix}$（唯一不变特征直线 $y = \frac{1}{2}x$，箭头背离原点）。
2. **求广义特征向量 $\boldsymbol{v}_2$**：
   解 $(A - I)\boldsymbol{v}_2 = \boldsymbol{v}_1$，即 $\begin{pmatrix} 2 & -4 \\ 1 & -2 \end{pmatrix}\begin{pmatrix} u \\ w \end{pmatrix} = \begin{pmatrix} 2 \\ 1 \end{pmatrix}$，满足 $u - 2w = 1$ 即可，最简取 $w = 0,\ u = 1$，得 $\boldsymbol{v}_2 = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$。
3. **写通解并代入初值**：
   通解为 $\boldsymbol{x}(t) = c_1 e^t \begin{pmatrix} 2 \\ 1 \end{pmatrix} + c_2 e^t \left[t\begin{pmatrix} 2 \\ 1 \end{pmatrix} + \begin{pmatrix} 1 \\ 0 \end{pmatrix}\right]$。
   代入 $t = 0$ 初值 $\begin{pmatrix} 1 \\ 0 \end{pmatrix} = c_1\begin{pmatrix} 2 \\ 1 \end{pmatrix} + c_2\begin{pmatrix} 1 \\ 0 \end{pmatrix}$，由第二行立得 $c_1 = 0$，再由第一行得 $c_2 = 1$！因此精确解为：

$$
\begin{pmatrix} x(t) \\ y(t) \end{pmatrix} = e^t \begin{pmatrix} 2t + 1 \\ t \end{pmatrix}
$$

观察斜率 $\frac{y(t)}{x(t)} = \frac{t}{2t + 1}$：当 $t \to +\infty$ 时趋向 $\frac{1}{2}$，当 $t \to -\infty$ 时也趋向 $\frac{1}{2}$，两头都贴向唯一特征直线 $y = \frac{1}{2}x$！

**易错提醒**：如果记不住广义特征向量公式，考场上直接设 $\boldsymbol{x}(t) = (\boldsymbol{a} + \boldsymbol{b}t)e^{\lambda t}$ 代回 $\dot{\boldsymbol{x}} = A\boldsymbol{x}$ 比较 $e^{\lambda t}$ 和 $te^{\lambda t}$ 的系数，同样两行就能解出 $\boldsymbol{a}, \boldsymbol{b}$。

</details>

**思考题 3（稳定性细微概念判别：作业 5.1.10 精选）**：对下面四个平面系统，逐一判断原点 $(0,0)$ 是否是“吸引的”、“李雅普诺夫稳定的”、“渐近稳定的”，还是“以上都不是”：
(a) $\dot{x} = 0,\ \dot{y} = x$；
(b) $\dot{x} = 0,\ \dot{y} = -y$；
(c) $\dot{x} = 2y,\ \dot{y} = x$；
(d) $\dot{x} = -x,\ \dot{y} = -5y$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：这四个系统都能直接口算初值 $(x_0, y_0)$ 对应的精确解 $(x(t), y(t))$，把精确解代进 $\lVert\boldsymbol{x}(t)\rVert$ 检验是否跑远、是否归零最为直观。

**完整解答**：

- **(a) $\dot{x} = 0,\ \dot{y} = x$**：精确解为 $x(t) = x_0,\ y(t) = y_0 + x_0 t$。只要初值取 $x_0 = \delta/2 \ne 0,\ y_0 = 0$（无论 $\delta$ 多小），随着 $t \to +\infty$ 都有 $y(t) \to +\infty$ 跑向无穷远！故既不吸引也不李雅普诺夫稳定，答案为**以上都不是**（不稳定剪切流）。
- **(b) $\dot{x} = 0,\ \dot{y} = -y$**：精确解为 $x(t) = x_0,\ y(t) = y_0 e^{-t}$。对任意 $t \ge 0$，距离原点 $\sqrt{x_0^2 + y_0^2 e^{-2t}} \le \sqrt{x_0^2 + y_0^2}$，因此取 $\delta = \varepsilon$ 即保证永远不跑出 $\varepsilon$-球，**是李雅普诺夫稳定的**；但当 $x_0 \ne 0$ 时 $\lim_{t\to+\infty}(x(t), y(t)) = (x_0, 0) \ne (0,0)$，回不到原点，故**不吸引、也不渐近稳定**。
- **(c) $\dot{x} = 2y,\ \dot{y} = x$**：矩阵 $A = \begin{pmatrix} 0 & 2 \\ 1 & 0 \end{pmatrix}$，$\Delta = -2 < 0$ 为鞍点，存在正特征值 $\lambda = +\sqrt{2}$，沿特征方向指数发散，故**以上都不是**。
- **(d) $\dot{x} = -x,\ \dot{y} = -5y$**：精确解 $x(t) = x_0 e^{-t},\ y(t) = y_0 e^{-5t}$，距离单调不增且指数趋于 $(0,0)$，故同时满足吸引、李雅普诺夫稳定，即**渐近稳定**。

**易错提醒**：(a) 和 (b) 都有零特征值 $\Delta = 0$，但结局截然相反：(b) 的另一个特征值为 $-1 < 0$ 且可对角化，能保住李雅普诺夫稳定；(a) 是不可对角化的双零 Jordan 块，线性项 $x_0 t$ 会把轨线吹到无穷远，破坏稳定性！

</details>

**思考题 4（2022 秋期末真题 T3：三维常系数线性系统求一般解）**：求下述三维线性微分方程组的一般解，并指出相空间 $\mathbb{R}^3$ 中所有不动点构成的几何集合：

$$
\begin{cases}
\dot{x} = 5x - 28y - 18z \\
\dot{y} = -x + 5y + 3z \\
\dot{z} = 3x - 16y - 10z
\end{cases}
$$

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：写出 $3\times 3$ 系数矩阵 $A$，通过三阶矩阵主不变量（迹 $I_1$、二阶主子式之和 $I_2$、行列式 $\det A$）写出特征多项式 $\lambda^3 - I_1\lambda^2 + I_2\lambda - \det A = 0$，求出三个特征值与特征向量。

**完整解答**：

系数矩阵为：

$$
A = \begin{pmatrix} 5 & -28 & -18 \\ -1 & 5 & 3 \\ 3 & -16 & -10 \end{pmatrix}
$$

1. **求特征多项式与特征值**：
   - 一阶迹：$I_1 = \operatorname{tr}A = 5 + 5 + (-10) = 0$；
   - 二阶主对角子式之和：

   $$
   I_2 = \begin{vmatrix} 5 & -28 \\ -1 & 5 \end{vmatrix} + \begin{vmatrix} 5 & 3 \\ -16 & -10 \end{vmatrix} + \begin{vmatrix} 5 & -18 \\ 3 & -10 \end{vmatrix} = (25 - 28) + (-50 + 48) + (-50 + 54) = -3 - 2 + 4 = -1
   $$

   - 三阶行列式：对 $A$ 作初等行变换，第 1 行加 $5\times$ 第 2 行得 $(0, -3, -3)$，第 3 行加 $3\times$ 第 2 行得 $(0, -1, -1)$，两行成比例，故 $\det A = 0$！

   特征方程化简为：

   $$
   \lambda^3 - I_1\lambda^2 + I_2\lambda - \det A = \lambda^3 - \lambda = \lambda(\lambda + 1)(\lambda - 1) = 0
   $$

   解得三个互异实特征值：**$\lambda_1 = 0,\ \lambda_2 = -1,\ \lambda_3 = 1$**。

2. **求对应特征向量**：
   - 对 **$\lambda_1 = 0$**：解 $A\boldsymbol{\xi}_1 = \boldsymbol{0}$，由 $-y - z = 0 \implies z = -y$ 及 $-x + 5y + 3z = 0 \implies x = 2y$，取 **$\boldsymbol{\xi}_1 = (2, 1, -1)^T$**；
   - 对 **$\lambda_2 = -1$**：解 $(A + I)\boldsymbol{\xi}_2 = \begin{pmatrix} 6 & -28 & -18 \\ -1 & 6 & 3 \\ 3 & -16 & -9 \end{pmatrix}\boldsymbol{\xi}_2 = \boldsymbol{0}$，第 3 行加 $3\times$ 第 2 行得 $2y = 0 \implies y = 0$，代回 $-x + 3z = 0$，取 **$\boldsymbol{\xi}_2 = (3, 0, 1)^T$**；
   - 对 **$\lambda_3 = 1$**：解 $(A - I)\boldsymbol{\xi}_3 = \begin{pmatrix} 4 & -28 & -18 \\ -1 & 4 & 3 \\ 3 & -16 & -11 \end{pmatrix}\boldsymbol{\xi}_3 = \boldsymbol{0}$，第 1 行加 $4\times$ 第 2 行得 $-12y - 6z = 0 \implies z = -2y$，代回 $-x + 4y - 6y = 0 \implies x = -2y$，取 $y = -1$ 得 **$\boldsymbol{\xi}_3 = (2, -1, 2)^T$**。

3. **写出一般解与不动点集**：
   一般解为（$k_1, k_2, k_3 \in \mathbb{R}$ 为任意常数）：

$$
\begin{pmatrix} x(t) \\ y(t) \\ z(t) \end{pmatrix} = k_1\begin{pmatrix} 2 \\ 1 \\ -1 \end{pmatrix} + k_2 e^{-t}\begin{pmatrix} 3 \\ 0 \\ 1 \end{pmatrix} + k_3 e^t\begin{pmatrix} 2 \\ -1 \\ 2 \end{pmatrix}
$$

   由于 $\lambda_1 = 0$ 是一重零特征值，相空间中所有不动点构成的集合是穿过原点、方向向量为 $(2, 1, -1)^T$ 的**一整条空间直线** $\{(2s, s, -s) \mid s \in \mathbb{R}\}$。

**易错提醒**：算 $3\times 3$ 特征多项式 $\lambda^3 - I_1\lambda^2 + I_2\lambda - I_3 = 0$ 时，二阶主子式 $I_2$ 必须严格取主对角线元素所在的行和列（即 $\{1,2\}$、$\{2,3\}$、$\{1,3\}$ 三个对角子块），算完特征向量务必花 10 秒代回 $A\boldsymbol{\xi}_i = \lambda_i\boldsymbol{\xi}_i$ 验算，只要全对就绝不可能丢分！

</details>
