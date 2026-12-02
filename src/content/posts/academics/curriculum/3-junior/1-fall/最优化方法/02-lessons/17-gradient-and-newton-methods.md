---
title: "最速下降法与 Newton 法"
description: "剖析最速下降法相邻方向正交引发的锯齿震荡与条件数瓶颈，推导 Newton 法二阶收敛与二次终止性，并掌握阻尼与正定修正策略"
date: 2026-08-24
updated: 2026-12-03
tags: ["数学"]
---

## 两个“局部最优选择”拼在一起，为什么反而走得很慢

求解无约束极小化问题 $\min_{x \in \mathbb{R}^n} f(x)$ 时，最符合直觉的贪心设计莫过于 Cauchy 在 1847 年提出的**最速下降法（Steepest Descent Method，又称梯度法）**：

1. **选局部最好的方向**：第 12 讲已经证明，在点 $x^{(k)}$ 的无穷小邻域球上，负梯度 **$d^{(k)} = -\nabla f(x^{(k)})$** 是方向导数最负的方向；
2. **配一条射线上最好的步长**：沿方向 $d^{(k)}$ 做精确一维搜索，取 $\lambda_k = \arg\min_{\lambda \ge 0} f(x^{(k)} + \lambda d^{(k)})$，更新 $x^{(k+1)} = x^{(k)} - \lambda_k \nabla f(x^{(k)})$。

陆玫老师在课件里抛出了一个直击核心的追问：**每一步方向是局部最好的，每一步步长也是射线上最好的——这两个“最好”拼出来的算法，为什么在实战中反而很慢？**

只要等值线稍微扁一点（比如极小化 $f(x_1, x_2) = x_1^2 + 25 x_2^2$），最速下降法起步第一脚迈得很猛，紧接着就会贴着谷底两侧来回走 **$90^\circ$ 直角“之”字锯齿（Zigzagging）**，几百步都磨不到中心 $(0, 0)^T$。

走出死板 $90^\circ$ 锯齿的原因两行就能证出：由第 15 讲的**精确一维搜索正交定理**，新点梯度必与上一步搜索方向垂直 $\nabla f(x^{(k+1)})^T d^{(k)} = 0$。把 $d^{(k)} = -\nabla f(x^{(k)})$ 和 $d^{(k+1)} = -\nabla f(x^{(k+1)})$ 代入：

$$
\big(d^{(k+1)}\big)^T d^{(k)} = \nabla f(x^{(k+1)})^T \nabla f(x^{(k)}) = 0
$$

**相邻两步的移动方向永远互相垂直。** 如果真正的谷底在正东方，而第一步因为起点等值线倾斜往东南方迈出，那么第二步**没有资格直接拐向正东**，被迫只能往东北方（与东南成 $90^\circ$）迈；第三步又被迫拐回东南方，始终在正东方向两侧来回横跳。

## 最速下降法的二次函数步长、条件数与收敛性

### 正定二次函数的闭式步长与锯齿算例

对正定二次函数 $f(x) = \dfrac{1}{2} x^T A x + b^T x + c$（$A \succ 0$），记当前梯度为 $g_k = \nabla f(x^{(k)}) = A x^{(k)} + b$。当 $g_k \ne 0$ 时，将 $d^{(k)} = -g_k$ 代入二次函数精确步长公式 $\lambda_k = -\dfrac{g_k^T d^{(k)}}{(d^{(k)})^T A d^{(k)}}$，即得最速下降法的闭式步长：

$$
\lambda_k = \frac{g_k^T g_k}{g_k^T A g_k}, \qquad x^{(k+1)} = x^{(k)} - \frac{g_k^T g_k}{g_k^T A g_k} g_k
$$

看两个对比鲜明的数字算例（取自陆玫课件）：

1. **正圆等值线（$A$ 的特征值全相等）**：$\min\ (x_1 - 1)^2 + (x_2 - 1)^2$，初点 $x^{(1)} = (0, 0)^T$。
   梯度 $g_1 = (-2, -2)^T$，负梯度 $d^{(1)} = (2, 2)^T$ 直指圆心 $(1, 1)^T$，算得 $\lambda_1 = \dfrac{1}{2}$，$x^{(2)} = (1, 1)^T$，**仅用 1 步直接命中极小点**。
2. **扁平椭圆等值线（特征值相差 $25$ 倍）**：$\min\ f(x) = x_1^2 + 25 x_2^2$（$A = \operatorname{diag}(2, 50)$），初点 $x^{(1)} = (2, 2)^T$。
   - $k=1$：$g_1 = (4, 100)^T$，$d^{(1)} = (-4, -100)^T$（几乎贴着纵轴往下走），$\lambda_1 = \dfrac{16 + 10000}{32 + 500000} \approx 0.0200$，得 $x^{(2)} \approx (1.920,\ -0.0038)^T$；
   - $k=2$：$g_2 \approx (3.84, -0.19)^T$，方向拐 $90^\circ$ 变成 $d^{(2)} \approx (-3.84, 0.19)^T$，步长突增至 $\lambda_2 \approx 0.482$，得 $x^{(3)} \approx (0.070,\ 0.088)^T$，一步大一步小地锯齿逼近原点。

### Kantorovich 收敛率定理：条件数如何制约收敛速度

设对称正定矩阵 $A$ 的最大特征值为 $\lambda_{\max}$，最小特征值为 $\lambda_{\min} > 0$，定义矩阵的**谱条件数**：

$$
\kappa(A) = \frac{\lambda_{\max}}{\lambda_{\min}} \ge 1
$$

几何上，二次等值面椭球最长半轴与最短半轴的比值恰好是 $\sqrt{\kappa(A)}$。利用矩阵分析中的 **Kantorovich 不等式**，可以严格证明最速下降法满足线性收敛上界：

$$
f(x^{(k+1)}) - f(x^*) \le \left( \frac{\kappa(A) - 1}{\kappa(A) + 1} \right)^2 \big( f(x^{(k)}) - f(x^*) \big)
$$

看这个收敛比 **$\beta = \left(\dfrac{\kappa - 1}{\kappa + 1}\right)^2$**：

- 当 $\kappa = 1$（正圆球）时，$\beta = 0$，一步到位；
- 当 $\kappa = 10$ 时，$\beta = (9/11)^2 \approx 0.67$，几步就能降一位精度；
- 当 $\kappa = 1000$（狭长山谷）时，$\beta = (999/1001)^2 \approx 0.9960$，走 $500$ 步误差才缩小到原来的 $13\%$。

尽管速度受条件数拖累只具**线性收敛率**（且无二次终止性），但用第 15 讲的 **Zangwill 全局收敛定理**容易验证：只要 $f \in C^1$ 且水平集有界，最速下降法**从任意初点出发都具有稳健的全局收敛性**（每个聚点必为驻点 $\nabla f(\hat{x}) = 0$）。

## Newton 法：用二阶曲率把椭圆一步拉圆

最速下降法走锯齿，是因为它只用一阶切平面近似函数，忽略了二阶曲率信息。引入二阶泰勒展开后便得到 **Newton 法**。

### 牛顿方向的推导与二次终止性

在当前点 $x^{(k)}$ 附近，将二阶连续可微的 $f(x)$ 近似为二次函数 $q_k(x)$：

$$
f(x) \approx q_k(x) = f(x^{(k)}) + \nabla f(x^{(k)})^T (x - x^{(k)}) + \frac{1}{2} (x - x^{(k)})^T \nabla^2 f(x^{(k)}) (x - x^{(k)})
$$

当 Hessian 矩阵 $\nabla^2 f(x^{(k)})$ 可逆时，令近似二次模型的梯度为零：

$$
\nabla q_k(x) = \nabla f(x^{(k)}) + \nabla^2 f(x^{(k)}) (x - x^{(k)}) = 0
$$

解出下一步迭代点，即**经典（纯）Newton 法**（步长固定取 $\lambda_k = 1$）：

$$
x^{(k+1)} = x^{(k)} + d_N^{(k)}, \qquad \text{其中牛顿方向 } d_N^{(k)} = -\big[ \nabla^2 f(x^{(k)}) \big]^{-1} \nabla f(x^{(k)})
$$

看它在任意正定二次函数 $f(x) = \dfrac{1}{2} x^T A x + b^T x + c$（$A \succ 0$）上的表现：从**任意初点** $x^{(0)} \in \mathbb{R}^n$ 出发：

$$
x^{(1)} = x^{(0)} - A^{-1} (A x^{(0)} + b) = -A^{-1} b = x^*
$$

**一步直接命中全局极小点（1 步二次终止）**！左乘逆矩阵 $[\nabla^2 f]^{-1} = A^{-1}$ 本质上把每个坐标轴按曲率倒数做了重缩放——前面 $x_1^2 + 25x_2^2$ 在 $(2, 2)^T$ 处，$\nabla f = (4, 100)^T$，左乘 $-\operatorname{diag}(1/2,\ 1/50)$ 直接得到牛顿方向 $(-2, -2)^T$，从 $(2,2)^T$ 一步跳回 $(0,0)^T$。

对于一般光滑函数（$f \in C^3$），只要初点 $x^{(1)}$ 充分靠近满足二阶充分条件（$\nabla f(x^*)=0,\ \nabla^2 f(x^*) \succ 0$）的极小点 $x^*$，Newton 法具有**至少二阶（平方）局部收敛速度**。

## 期末高频必考点：Newton 法的软肋与下降性判别

Newton 法在远离极小点时存在**四项缺陷**（前三条是简答与填空题常客）：

1. **计算与存储开销大**：每步需计算 $\dfrac{n(n+1)}{2}$ 个二阶偏导数并求解 $n$ 阶线性方程组（时间 $O(n^3)$，内存 $O(n^2)$）。
2. **Hessian 矩阵可能奇异不可逆**：例如 $f(x) = 4x_1^2 + x_2^2 - x_1^2 x_2$ 在初点 $x_C = (2, 0)^T$ 处，$\nabla^2 f(2, 0) = \begin{pmatrix} 8 & -4 \\ -4 & 2 \end{pmatrix}$ 行列式为 $0$，无法求逆。
3. **牛顿方向未必是下降方向，甚至可能收敛到鞍点或极大点（2021 秋、2022 秋连续两年期末填空必考）**：
   判断点 $x^{(k)}$ 处的牛顿方向 $d_N^{(k)} = -[\nabla^2 f(x^{(k)})]^{-1} g_k$（$g_k \ne 0$）**是否为下降方向**，只需计算方向导数的符号：

   $$
   \nabla f(x^{(k)})^T d_N^{(k)} = -g_k^T \big[ \nabla^2 f(x^{(k)}) \big]^{-1} g_k
   $$

   - **若 $\nabla^2 f(x^{(k)}) \succ 0$（正定）**：其逆矩阵也正定，对任意 $g_k \ne 0$ 恒有 $-g_k^T [\nabla^2 f]^{-1} g_k < 0$，**牛顿方向必定是严格下降方向**。
   - **若 $\nabla^2 f(x^{(k)})$ 负定或不定**：算出的 $\nabla f(x^{(k)})^T d_N^{(k)}$ 可能 $\ge 0$，此时牛顿方向**不是下降方向**（例如 $4x_1^2 + x_2^2 - x_1^2 x_2$ 从初点 $(3, 4)^T$ 出发，3 步就收敛到了鞍点 $(2\sqrt{2}, 4)^T$）。
4. **纯步长 $\lambda = 1$ 可能迈过头导致函数值上升**：远离谷底时高次项显著，固定 $\lambda = 1$ 可能导致发散。

### 两大加固方案：阻尼 Newton 法与修正 Newton 法

1. **阻尼 Newton 法（Damped Newton Method）**：算出牛顿方向 $d_N^{(k)}$ 后，**配上一维搜索**求步长 $\lambda_k = \arg\min_{\lambda \ge 0} f(x^{(k)} + \lambda d_N^{(k)})$，令 $x^{(k+1)} = x^{(k)} + \lambda_k d_N^{(k)}$。
   - **阻尼法的盲区（陆玫课件反例）**：阻尼救不了 Hessian 不定。例如 $f(x) = x_1^4 + x_1 x_2 + (1 + x_2)^2$ 在 $x^{(1)} = (0, 0)^T$ 处：$g_1 = (0, 2)^T$，$\nabla^2 f(0,0) = \begin{pmatrix} 0 & 1 \\ 1 & 2 \end{pmatrix}$ 不定，牛顿方向为 $d^{(1)} = (-2, 0)^T$。由于 $g_1^T d^{(1)} = 0$（与梯度垂直），沿 $(-2, 0)^T$ 线搜索 $\varphi(\lambda) = 16\lambda^4 + 1$ 得最优步长 $\lambda_1 = 0$，原地卡死。
2. **修正 Newton 法（Levenberg-Marquardt 正定移位修正）**：当 $G_k = \nabla^2 f(x^{(k)})$ 奇异或非正定时，加上正数对角移位 $\varepsilon_k I$（$\varepsilon_k \ge 0$）构造**对称正定矩阵**：

$$
B_k = \nabla^2 f(x^{(k)}) + \varepsilon_k I \succ 0, \qquad d^{(k)} = -B_k^{-1} \nabla f(x^{(k)})
$$

再沿 $d^{(k)}$ 做一维搜索。远离极小点时 $\varepsilon_k$ 较大，平稳偏向最速下降方向保底全局收敛；靠近极小点 $\nabla^2 f \succ 0$ 时置 $\varepsilon_k = 0$，恢复二阶极速收敛。

**思考与小练 1**：（2021 秋与 2022 秋北航期末填空题双真题合练）
(1) 设 $f_1(x) = 2x_1^2 + 2x_2^2 - 2x_1 x_2 + 4x_1 + 6x_2$，求点 $(1, 1)^T$ 处的最速下降方向与牛顿方向，并判断该牛顿方向**是不是**点 $(1, 1)^T$ 处的下降方向；
(2) 设 $f_2(x) = -2x_1^2 - 2x_2^2 - 2x_1 x_2 + 4x_1 + 6x_2$，同样求点 $(1, 1)^T$ 处的最速下降方向与牛顿方向，并判断此时牛顿方向**是不是**下降方向。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：二阶方阵求逆用 $\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1} = \dfrac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$；算完牛顿方向后必定拿内积 $\nabla f(1,1)^T d_N$ 检验正负！

**完整解答**：

1. **对 $f_1(x)$（2021 秋真题）**：
   - 梯度 $\nabla f_1(x) = (4x_1 - 2x_2 + 4,\ -2x_1 + 4x_2 + 6)^T$，在 $(1, 1)^T$ 处 $\nabla f_1(1,1) = (6, 8)^T$，故最速下降方向为 **$(-6, -8)^T$**。
   - Hessian 为 $\nabla^2 f_1 = \begin{pmatrix} 4 & -2 \\ -2 & 4 \end{pmatrix} \succ 0$，逆矩阵为 $\begin{pmatrix} 1/3 & 1/6 \\ 1/6 & 1/3 \end{pmatrix}$。
   - 牛顿方向为 $d_N = -\begin{pmatrix} 1/3 & 1/6 \\ 1/6 & 1/3 \end{pmatrix} \begin{pmatrix} 6 \\ 8 \end{pmatrix} = \left(-\dfrac{10}{3},\ -\dfrac{11}{3}\right)^T$。
   - 判下降性：$\nabla f_1(1,1)^T d_N = 6\left(-\dfrac{10}{3}\right) + 8\left(-\dfrac{11}{3}\right) = -\dfrac{148}{3} < 0$，故该方向**是**点 $(1,1)^T$ 处的下降方向。

2. **对 $f_2(x)$（2022 秋真题）**：
   - 梯度 $\nabla f_2(x) = (-4x_1 - 2x_2 + 4,\ -2x_1 - 4x_2 + 6)^T$，在 $(1, 1)^T$ 处 $\nabla f_2(1,1) = (-2, 0)^T$，故最速下降方向为 **$(2, 0)^T$**。
   - Hessian 为 $\nabla^2 f_2 = \begin{pmatrix} -4 & -2 \\ -2 & -4 \end{pmatrix} \prec 0$（负定），行列式为 $12$，逆矩阵为 $\begin{pmatrix} -1/3 & 1/6 \\ 1/6 & -1/3 \end{pmatrix}$。
   - 牛顿方向为 $d_N = -\begin{pmatrix} -1/3 & 1/6 \\ 1/6 & -1/3 \end{pmatrix} \begin{pmatrix} -2 \\ 0 \end{pmatrix} = \left(-\dfrac{2}{3},\ \dfrac{1}{3}\right)^T$。
   - 判下降性：计算方向导数 $\nabla f_2(1,1)^T d_N = (-2)\left(-\dfrac{2}{3}\right) + 0 = +\dfrac{4}{3} > 0$（正冲向凹函数的极大点），故该牛顿方向**不是**点 $(1,1)^T$ 处的下降方向。

**易错提醒**：牛顿方向公式前面永远带着负号 $-(\nabla^2 f)^{-1}\nabla f$；判是否为下降方向只需检验内积 $\nabla f^T d_N < 0$ 是否成立。

</details>

**思考与小练 2**：（北航第 10 章作业第 3 题）用最速下降法求解二次问题 $\min\ f(x) = x_1^2 - 2x_1 x_2 + 4x_2^2 + x_1 - 3x_2$，取初点 $x^{(1)} = (1, 1)^T$，完整手算迭代两次求出 $x^{(2)}$ 和 $x^{(3)}$，并验证两步方向互相正交。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：写出 $A = \begin{pmatrix} 2 & -2 \\ -2 & 8 \end{pmatrix},\ b = \begin{pmatrix} 1 \\ -3 \end{pmatrix}$，直接套闭式步长 $\lambda_k = \dfrac{g_k^T g_k}{g_k^T A g_k}$。

**完整解答**：

梯度公式为 $\nabla f(x) = (2x_1 - 2x_2 + 1,\ -2x_1 + 8x_2 - 3)^T$，对称正定矩阵 $A = \begin{pmatrix} 2 & -2 \\ -2 & 8 \end{pmatrix}$。

1. **第 1 次迭代（从 $x^{(1)} = (1, 1)^T$ 出发）**：
   - $g_1 = \nabla f(1, 1) = (1, 3)^T$，搜索方向 $d^{(1)} = -g_1 = (-1, -3)^T$。
   - 计算步长：$g_1^T g_1 = 10$；$A g_1 = (-4, 22)^T$，$g_1^T A g_1 = -4 + 66 = 62$。
   - 得 $\lambda_1 = \dfrac{10}{62} = \dfrac{5}{31}$，更新点：

     $$
     x^{(2)} = \begin{pmatrix} 1 \\ 1 \end{pmatrix} + \frac{5}{31} \begin{pmatrix} -1 \\ -3 \end{pmatrix} = \begin{pmatrix} \tfrac{26}{31} \\[3pt] \tfrac{16}{31} \end{pmatrix}
     $$

2. **第 2 次迭代（从 $x^{(2)}$ 出发）**：
   - 计算 $g_2 = \nabla f(x^{(2)}) = \dfrac{17}{31} \begin{pmatrix} 3 \\ -1 \end{pmatrix}$。验证正交：$(d^{(1)})^T d^{(2)} \propto (-1)(3) + (-3)(-1) = 0$。
   - 利用步长齐次性拿整数向量 $u = (3, -1)^T$ 算步长：$u^T u = 10$，$A u = (8, -14)^T$，$u^T A u = 24 + 14 = 38 \implies \lambda_2 = \dfrac{10}{38} = \dfrac{5}{19}$。
   - 更新得到 $x^{(3)}$：

     $$
     x^{(3)} = x^{(2)} - \lambda_2 g_2 = \begin{pmatrix} \tfrac{26}{31} \\[3pt] \tfrac{16}{31} \end{pmatrix} - \frac{5}{19} \cdot \frac{17}{31} \begin{pmatrix} 3 \\ -1 \end{pmatrix} = \begin{pmatrix} \tfrac{239}{589} \\[3pt] \tfrac{389}{589} \end{pmatrix} \approx \begin{pmatrix} 0.4058 \\ 0.6604 \end{pmatrix}
     $$

**易错提醒**：手算第 2 步 $\lambda_2 = \dfrac{g_2^T g_2}{g_2^T A g_2}$ 时，先把公因子 $\dfrac{17}{31}$ 约掉用整数向量 $u = (3, -1)^T$ 计算，可大幅减少大分数平方运算。

</details>

**思考与小练 3**：证明**牛顿方向的仿射不变性（Affine Invariance）**——为什么最速下降法害怕量纲缩放不均，而 Newton 法对任何可逆线性坐标变换 $x = T y$（$T \in \mathbb{R}^{n \times n}$ 可逆）产生的迭代轨迹完全不变？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：记变换后的函数为 $\tilde{f}(y) = f(T y)$，用链式法则写出 $\nabla \tilde{f}(y) = T^T \nabla f(x)$ 和 $\nabla^2 \tilde{f}(y) = T^T \nabla^2 f(x) T$ 代入牛顿公式。

**完整解答**：

设可逆线性换元 $x = T y$，在 $y$ 空间定义目标函数 $\tilde{f}(y) = f(T y)$。由链式求导法则：

$$
\nabla \tilde{f}(y) = T^T \nabla f(T y), \qquad \nabla^2 \tilde{f}(y) = T^T \nabla^2 f(T y) T
$$

设当前对应点为 $x^{(k)} = T y^{(k)}$。在 $y$ 空间运行一步纯 Newton 法：

$$
\begin{aligned}
y^{(k+1)} &= y^{(k)} - \big[ T^T \nabla^2 f(x^{(k)}) T \big]^{-1} \big( T^T \nabla f(x^{(k)}) \big) \\
&= y^{(k)} - T^{-1} \big[ \nabla^2 f(x^{(k)}) \big]^{-1} (T^T)^{-1} T^T \nabla f(x^{(k)}) \\
&= y^{(k)} - T^{-1} \big[ \nabla^2 f(x^{(k)}) \big]^{-1} \nabla f(x^{(k)})
\end{aligned}
$$

两边左乘 $T$ 映射回 $x$ 空间得 $T y^{(k+1)} = x^{(k)} - [\nabla^2 f(x^{(k)})]^{-1} \nabla f(x^{(k)}) = x^{(k+1)}$，点列一一精确对应。这正是 Newton 法不受条件数 $\kappa(A)$ 影响的深层几何本质。

**易错提醒**：矩阵乘积求逆需反转顺序 $(T^T H T)^{-1} = T^{-1} H^{-1} (T^T)^{-1}$，恰好将右侧的 $T^T$ 对消。

</details>
