---
title: "期末速成：最优化方法考点总览"
description: "对标北航最优化方法期末真题题型，串联线性规划、凸分析、KKT 最优性条件与无约束/约束算法，汇总符号防坑表、公式速查与标准解题套路"
date: 2026-08-24
updated: 2026-12-03
tags: ["速成"]
---

## 期末考情与全书一条主线鸟瞰

北航大三秋《最优化方法》课程总评中，平时占 $5\%$、每周手写作业占 $20\%$、**期末闭卷笔试占 $75\%$**。对照近几年的北航期末真题（2020 春、2021 秋、2022 秋），卷面题型结构非常稳定：

| 卷面模块 | 分值占比 | 固定必考母题 | 对应正课讲次 |
| --- | --- | --- | --- |
| **一、综合填空题** | $40 \sim 48$ 分 | (1) 起作用约束、可行方向、下降方向与带集约束 $D=\{x \ge 0\}$ 的 Lagrange 对偶；(2) 最速下降方向、Newton 方向及是否为下降方向判别、$A$-共轭方向构造、精确一维搜索步长；(3) 含参 LP 互补松弛反推参数与对偶最优解 | 第 06, 13, 14, 16, 17, 18 讲 |
| **二、线性规划全链条大题** | $18 \sim 30$ 分 | 两阶段法 / 大 $M$ 法 / 对偶单纯形法求最优解 $\to$ 写混合形式对偶问题 $\to$ 互补松弛定理求对偶最优解 $\to$ 价格系数 $c_j$ 保优范围 $\to$ 右端向量 $b \to b'$ 变化后用对偶单纯形法重算新最优解 | 第 03, 04, 05, 06, 07, 08 讲 |
| **三、KKT 最优性条件大题** | $14 \sim 20$ 分 | 列出完整 KKT 方程组求出全部 KKT 点（或检验给定候选点是否为最优解），并用**凸规划一阶充分条件**或**临界锥 $G$ 上的二阶充分/必要条件**筛选局部/全局极小点 | 第 11, 12, 13 讲 |
| **四、核心理论证明题** | $10 \sim 20$ 分（$1 \sim 2$ 题） | 凸函数一维限制等价定理、凸规划全局最优与 Lagrange 最小化充要条件、可分离资源分配 KKT 边际均等定理、Wolfe 既约梯度下降可行性与 KKT 等价证明、Farkas/Gordan 择一应用 | 第 10, 11, 13, 14, 22 讲 |

整门课二十一讲围绕两个核心问题展开：**“站在点 $\bar{x}$ 处如何判断四周没有可行下降方向（最优性条件与对偶）”**，以及**“未达极小点时如何选取方向 $d^{(k)}$ 和步长 $\lambda_k$ 迭代下降（优化算法）”**。

| 问题类型 | 最优性条件与对偶理论 | 核心求解算法 |
| --- | --- | --- |
| **线性规划** $\min\{c^T x \mid Ax=b, x \ge 0\}$ | 极点 $\Leftrightarrow$ 基本可行解；判别数 $\Delta_j = z_j - c_j \le 0$；强对偶 $c^T x^* = b^T w^*$ 与互补松弛 | 原始单纯形表、两阶段法、大 $M$ 法、对偶单纯形法、椭球法与仿射尺度内点法 |
| **无约束非线性** $\min_{x \in \mathbb{R}^n} f(x)$ | 一阶必要 $\nabla f = 0$；二阶必要 $\nabla^2 f \succeq 0$；二阶充分 $\nabla^2 f \succ 0$（凸函数驻点即全局最小） | 线搜索（0.618 / Fibonacci / Newton / 三次插值 / Wolfe）+ 最速下降、Newton、FR 共轭梯度、DFP 拟牛顿、Powell 直接法 |
| **约束非线性** $\min\{f(x) \mid g_i(x) \ge 0, h_j(x)=0\}$ | Fritz John 条件 + LICQ $\Rightarrow$ KKT 一阶必要；凸规划 KKT 一阶充分；非凸临界锥 $G$ 上 $\nabla_{xx}^2 L$ 二阶条件；Lagrange 对偶与鞍点 | Zoutendijk 可行方向法（配 Topkis-Veinott 修正）、Rosen 梯度投影法、Wolfe 既约梯度法 |

## 进考场前必背：两处最易写反的正负号防坑表

不同年份参考答案或不同教材的符号差异集中在以下两处。考场上统一采用北航陈宝林教材与陆玫课件官方标准记号最稳妥：

### 防坑表 1：单纯形表底行判别数的两种相反约定（针对 $\min\ c^T x$）

| 核对项 | **北航教材/课件标准** $\Delta_j = z_j - c_j$（推荐采用） | 相对成本写法 $\sigma_j = c_j - z_j$ |
| --- | --- | --- |
| 计算公式 | $\Delta_j = c_B^T B^{-1} p_j - c_j = c_B^T y_j - c_j$ | $\sigma_j = c_j - c_B^T y_j = -\Delta_j$ |
| **最优表判据** | 全体非基变量 **$\Delta_j \le 0$** | 全体非基变量 **$\sigma_j \ge 0$** |
| **原始单纯形进基** | 挑 **$\Delta_k > 0$** 最大者进基 | 挑 **$\sigma_k < 0$** 最负者进基 |
| **对偶单纯形进基** | 对出基行 $y_{rj} < 0$ 的列，选 $\min\{\Delta_j / y_{rj} \mid y_{rj} < 0\}$ | 对 $y_{rj} < 0$ 的列，选 $\min\{-\sigma_j / y_{rj} \mid y_{rj} < 0\}$ |
| **表右下角格数值** | **直接等于当前目标值 $+z_0 = c_B^T \bar{b}$**（与整表同行变换） | 等于当前目标值的**相反数 $-z_0$** |

### 防坑表 2：KKT 条件与凸规划中不等式约束的两种朝向（针对 $\min\ f(x)$）

| 核对项 | **北航标准朝向** $g_i(x) \ge 0,\ h_j(x) = 0$（计算题统一移成此式） | 反向朝向 $g_i(x) \le 0,\ h_j(x) = 0$（如 2022 秋第五题） |
| --- | --- | --- |
| **凸规划判据** | $f$ **凸**，$g_i$ **凹**，$h_j$ **线性** | $f$ **凸**，$g_i$ **凸**，$h_j$ **线性** |
| **Lagrange 函数** | $L(x, w, v) = f(x) \mathbf{-} \sum w_i g_i(x) - \sum v_j h_j(x)$ | $L(x, \mu, v) = f(x) \mathbf{+} \sum \mu_i g_i(x) + \sum v_j h_j(x)$ |
| **梯度平衡与符号** | $\nabla f(\bar{x}) - \sum w_i \nabla g_i(\bar{x}) - \sum v_j \nabla h_j(\bar{x}) = 0,\ w_i \ge 0$ | $\nabla f(\bar{x}) + \sum \mu_i \nabla g_i(\bar{x}) + \sum v_j \nabla h_j(\bar{x}) = 0,\ \mu_i \ge 0$ |
| **二阶临界锥 $G$** | $w_i > 0 \Rightarrow \nabla g_i^T d = 0$；$w_i = 0\ (i \in I) \Rightarrow \nabla g_i^T d \ge 0$ | $\mu_i > 0 \Rightarrow \nabla g_i^T d = 0$；$\mu_i = 0\ (i \in I) \Rightarrow \nabla g_i^T d \le 0$ |

## 核心公式与定理速查手册

### 板块一：线性规划、对偶与灵敏度分析

1. **极点与方向充要条件**（$S = \{x \mid Ax = b, x \ge 0\}$，$\operatorname{rank}(A) = m$）：
   - $x \in S$ 是**极点** $\Longleftrightarrow$ $x$ 是**基本可行解** $\Longleftrightarrow$ $x$ 的正分量所对应的列向量组**线性无关**。
   - $d \ne 0$ 是 $S$ 的**方向** $\Longleftrightarrow Ad = 0$ 且 $d \ge 0$；当 $S \ne \emptyset$ 时存在有限最优解 $\Longleftrightarrow$ 对一切方向有 $c^T d \ge 0$。
2. **混合形式线性规划对偶转换表**（左 $\min\ c^T x$ $\longleftrightarrow$ 右 $\max\ b^T w$，系数矩阵转置 $A \leftrightarrow A^T$）：
   - 原约束 $a_i^T x \ge b_i \iff w_i \ge 0$；$a_i^T x \le b_i \iff w_i \le 0$；$a_i^T x = b_i \iff w_i$ 无约束。
   - 原变量 $x_j \ge 0 \iff p_j^T w \le c_j$；$x_j \le 0 \iff p_j^T w \ge c_j$；$x_j$ 无约束 $\iff p_j^T w = c_j$。
3. **对偶关系与互补松弛**：
   - 弱对偶：$b^T w \le c^T x$（一侧无界必推对侧不可行；但两侧可**同时不可行**）。
   - 强对偶：一侧有最优解则另一侧必有最优解且 $c^T x^* = b^T w^*$，单纯形最优基对应对偶最优解 $(w^*)^T = c_B^T B^{-1}$。
   - 互补松弛：$x_j^* > 0 \implies$ 第 $j$ 条对偶约束取等号；第 $i$ 条原约束严格松弛 $\implies w_i^* = 0$（反向亦然）。
4. **从最终表提取 $B^{-1}$ 与灵敏度保优公式**：
   - 初始单位阵 $+e_i$ 所在列（如 $+x_s$ 松弛列）在终表里直接是 $B^{-1}$ 第 $i$ 列；减剩余变量 $-e_i$ 列整列取反即为 $B^{-1}$ 第 $i$ 列。
   - **非基价格 $c_k \to c'_k$**：保优充要条件 $\Delta'_k = z_k - c'_k \le 0 \iff c'_k \ge c_k + \Delta_k$（解与值均不变）。
   - **基变量价格 $c_{B_r} \to c_{B_r} + \delta$**：保优充要条件为**全体非基列**（含松弛变量）满足 $\Delta_j + \delta y_{rj} \le 0$（解 $x^*$ 不变，最优值变为 $z^* + \delta \bar{b}_r$）。
   - **右端向量 $b \to b'$**：判别数不变，算 $\bar{b}' = B^{-1} b'$；若 $\bar{b}' \ge 0$ 则基不变，若含负数则替换右端列接**对偶单纯形法**。
   - **新增约束**：原 $x^*$ 不满足时添新行加松弛变量，**先用原基行把新行里的基变量列消成 $0$**，再接对偶单纯形法。

### 板块二：凸集分离、凸函数与最优性条件

1. **投影与择一定理**：
   - 闭凸集 $S$ 外一点 $y \notin S$ 的唯一最近点 $\bar{x} \in S$ 充要条件：$(y - \bar{x})^T (x - \bar{x}) \le 0\ (\forall x \in S)$；取 $p = y - \bar{x}$ 严格分离 $y$ 与 $S$。
   - **Farkas 定理**：$Ax \le 0,\ c^T x > 0$ 有解 $\Longleftrightarrow A^T y = c,\ y \ge 0$ 无解。
   - **Gordan 定理**：$Ax < 0$ 有解 $\Longleftrightarrow A^T y = 0,\ y \ge 0,\ y \ne 0$ 无解。
2. **凸函数三大判据**（凸集 $S$）：
   - 定义：$f(\alpha x + (1-\alpha)y) \le \alpha f(x) + (1-\alpha)f(y)$，$\forall \alpha \in [0, 1]$（等价于一维截面函数 $\varphi(\alpha)$ 在 $[0,1]$ 上凸）。
   - 一阶充要：$f(y) \ge f(x) + \nabla f(x)^T (y - x)$（严格凸对 $y \ne x$ 取 $>$）。
   - 二阶判据：开凸集上 $f$ 凸 $\Longleftrightarrow \nabla^2 f(x) \succeq 0$；若 $\nabla^2 f(x) \succ 0$ 则 $f$ 严格凸（反之未必，如 $x^4$；唯独二次函数严格凸 $\iff A \succ 0$）。
3. **约束极小一阶与二阶条件**（标准形 $\min f,\ g_i \ge 0,\ h_j = 0$）：
   - **Fritz John 必要条件**：无须约束规范，存在不全为零的 $(w_0, w, v)$（$w_0, w_i \ge 0$）使 $w_0 \nabla f - \sum w_i \nabla g_i - \sum v_j \nabla h_j = 0,\ w_i g_i = 0$。
   - **LICQ 约束规范**：$\{\nabla g_i(\bar{x})\ (i \in I(\bar{x})),\ \nabla h_j(\bar{x})\}$ 线性无关 $\implies w_0 > 0 \implies$ **KKT 必要条件**（线性约束自动无需验 LICQ）。
   - **二阶充分（必要）条件**：在 KKT 点 $(\bar{x}, w, v)$ 处，若 $\nabla_{xx}^2 L(\bar{x}, w, v)$ 在临界锥 $G = \{d \ne 0 \mid \nabla g_i^T d = 0\ (i \in I, w_i > 0),\ \nabla g_i^T d \ge 0\ (i \in I, w_i = 0),\ \nabla h_j^T d = 0\}$ 上满足 $d^T \nabla_{xx}^2 L d > 0$（必要条件：在 LICQ 下 $\ge 0$），则为严格局部极小点。
4. **Lagrange 对偶与鞍点**：
   - 给定集约束 $x \in D$，对偶函数 $\theta(w, v) = \inf_{x \in D} \{f(x) - w^T g(x) - v^T h(x)\}$ **恒为凹函数**；弱对偶 $\theta(w, v) \le f(x)$（$w \ge 0$）。
   - $(\bar{x}, \bar{w}, \bar{v})$ 为鞍点 $\iff \bar{x}$ 极小化 $L(\cdot, \bar{w}, \bar{v})$ 于 $D$、原始可行且互补松弛 $\implies$ 强对偶零间隙 $f^* = \theta^*$。

### 板块三：收敛性、一维搜索与无约束/约束迭代算法

1. **Zangwill 全局收敛定理**：点列在紧集中 + 连续下降函数 $\alpha(x)$ + 算法映射 $A$ 在 $X \setminus \Omega$ 上**闭** $\implies$ 任一聚点 $\in \Omega$。
   - **收敛级 $p$**：$\limsup \dfrac{\lVert e_{k+1} \rVert}{\lVert e_k \rVert^p} = \beta < \infty$ 的上确界。$p=1, 0<\beta<1$ 线性；$p>1$ 或 $(p=1, \beta=0)$ 超线性（如 $k^{-k}$）；$p=2$ 二阶。
2. **一维搜索核心公式**：
   - 精确搜索正交性质：$\nabla f(x^{(k+1)})^T d^{(k)} = 0$；正定二次函数精确步长 **$\lambda_k = -\dfrac{\nabla f(x^{(k)})^T d^{(k)}}{(d^{(k)})^T A d^{(k)}}$**。
   - **0.618 法**：$\lambda_k = a_k + 0.382(b_k - a_k),\ \mu_k = a_k + 0.618(b_k - a_k)$（源于对称等比点复用方程 $\alpha^2 = 1 - \alpha$）。
   - **Fibonacci 法**：$\lambda_k = a_k + \dfrac{F_{n-1-k}}{F_{n+1-k}}(b_k - a_k),\ \mu_k = a_k + \dfrac{F_{n-k}}{F_{n+1-k}}(b_k - a_k)$，末步微偏 $\varepsilon$，总缩减比 $1/F_n$。
   - **一维 Newton 法**：$x^{(k+1)} = x^{(k)} - \varphi'(x^{(k)}) / \varphi''(x^{(k)})$；**Wolfe 准则**：充分下降 + 斜率变缓 $\varphi'(\lambda) \ge c_2 \varphi'(0)$（保 $p^T q > 0$）。
3. **无约束与约束算法核心更新式对照**：
   - **最速下降法**：$d^{(k)} = -g_k$，相邻方向正交，无二次终止性，二次收敛比 $\left(\dfrac{\kappa-1}{\kappa+1}\right)^2$。
   - **Newton 法**：$d_N^{(k)} = -[\nabla^2 f(x^{(k)})]^{-1} g_k$（下降充要判据：$g_k^T [\nabla^2 f]^{-1} g_k > 0$）；正定移位修正 $B_k = \nabla^2 f + \varepsilon_k I \succ 0$。
   - **FR 共轭梯度法**：$d^{(1)} = -g_1$，$d^{(k)} = -g_k + \beta_{k-1} d^{(k-1)}$，其中 **$\beta_{k-1} = \dfrac{\lVert g_k \rVert^2}{\lVert g_{k-1} \rVert^2} = \dfrac{(d^{(k-1)})^T A g_k}{(d^{(k-1)})^T A d^{(k-1)}}$**（$\le n$ 步二次终止；若 $A$ 有 $r$ 个不同特征值则 $\le r$ 步终止）。
   - **DFP 拟牛顿法**：$p^{(k)} = x^{(k+1)} - x^{(k)},\ q^{(k)} = g_{k+1} - g_k$，满足割线方程 $H_{k+1} q^{(k)} = p^{(k)}$：

     $$
     H_{k+1} = H_k + \frac{p^{(k)}(p^{(k)})^T}{(p^{(k)})^T q^{(k)}} - \frac{H_k q^{(k)}(q^{(k)})^T H_k}{(q^{(k)})^T H_k q^{(k)}}
     $$

   - **Powell 直接法**：每轮沿 $d^{(k,1)}, \dots, d^{(k,n)}$ 搜完得 $x^{(k,n)}$，再沿加速连线 $d^{(k,n+1)} = x^{(k,n)} - x^{(k,0)}$ 做第 $n+1$ 次搜索。
   - **Zoutendijk 可行方向法**（线性约束 $Ax \ge b, Ex=e$）：拆 $A_1 x = b_1, A_2 x > b_2$，解 $\min\{\nabla f^T d \mid A_1 d \ge 0, Ed=0, \lvert d_j \rvert \le 1\}$（最优值为 $0 \iff$ KKT 点），步长上限 $\lambda_{\max} = \min\{(b_2 - A_2 x)_i / (A_2 d)_i \mid (A_2 d)_i < 0\}$。
   - **Rosen 梯度投影法**：$M = \begin{pmatrix} A_1 \\ E \end{pmatrix}$，$P = I - M^T(MM^T)^{-1}M$；若 $P \nabla f = 0$，算 $W = (MM^T)^{-1} M \nabla f = \begin{pmatrix} u \\ v \end{pmatrix}$，$u \ge 0$ 为 KKT 点，否则删 $u_j < 0$ 行重投。
   - **Wolfe 既约梯度法**（$Ax=b, x \ge 0$）：选最大 $m$ 个正分量作基 $x_B > 0$，**$r(x_N) = \nabla_N f - (B^{-1}N)^T \nabla_B f$**；当 $r_j > 0$ 取 $d_{N_j} = -x_{N_j} r_j$，当 $r_j \le 0$ 取 $d_{N_j} = -r_j$，$d_B = -B^{-1}N d_N$（$d=0 \iff$ KKT 点）。

## 北航期末必考题型考场固定流水线

### 流水线 1：填空第 1 题（起作用约束 + 方向三连问 + 集约束 Lagrange 对偶）

拿到 $\min f(x),\ \text{s.t. } g_i(x) \ge 0,\ x_1, x_2 \ge 0$ 及指定点 $\bar{x}$：

1. **填起作用约束**：把 $\bar{x}$ 代入**每一条不等式（包括 $x_1 \ge 0, x_2 \ge 0$）**，凡是左右相等的原不等式原样抄上（如 $x_1 + 2x_2 \ge 4$ 和 $x_2 \ge 0$）。
2. **填可行方向 / 下降方向 / 可行下降方向**：
   - 先算梯度 $\nabla f(\bar{x})$，以及起作用约束梯度 $\nabla g_i(\bar{x})\ (i \in I)$；
   - **可行方向**：挑一个非零向量 $d$ 满足对所有起作用线性约束有 $\nabla g_i(\bar{x})^T d \ge 0$（非线性约束严格 $>0$）；
   - **下降方向**：挑一个满足 $\nabla f(\bar{x})^T d < 0$ 的向量（最稳填 $-\nabla f(\bar{x})$）；
   - **可行下降方向**：挑一个同时满足上面两者的向量（若直接先凑出一个可行下降方向，前两空问同一点时还能一并复用）。
3. **填集约束 $D = \{x \ge 0\}$ 下的 Lagrange 对偶问题**：
   - 只给 $D$ 以外的主约束配乘子 $w \ge 0$ 写出 $L(x, w) = f(x) - w^T g(x)$；
   - 对每个 $x_j \ge 0$ 独立配方找抛物线对称轴 $t_j(w)$：**先检验在 $w \ge 0$ 下 $t_j(w)$ 是否恒 $\ge 0$**（恒 $\ge 0$ 代顶点值；可能 $<0$ 则分段在 $0$ 处截断）；
   - 最后**完整写上 $\max\ \theta(w),\ \text{s.t. } w \ge 0$**（切忌漏写 $\max$ 和 $w \ge 0$）。

### 流水线 2：KKT 求解与最优性判别大题四步曲

1. **统号移项**：把所有不等式统一移成 **$g_i(x) \ge 0$**，等式移成 $h_j(x) = 0$；顺手判断是否为**凸规划**（$f$ 凸、$g_i$ 凹、$h_j$ 线性）。
2. **列全 KKT 方程组**：写出 $\nabla f(x) - \sum w_i \nabla g_i(x) - \sum v_j \nabla h_j(x) = 0$、互补松弛 $w_i g_i(x) = 0$、$w_i \ge 0$ 及原约束。
3. **分类求解**：若检验给定点 $\bar{x}$，先把松弛约束对应的 $w_i$ 置 $0$，解线性方程组看其余 $w_i$ 是否全 $\ge 0$（若有负数，注明“在 $\bar{x}$ 处满足 LICQ，故不是局部最优解”）。
4. **定性收官**：
   - 若已是**凸规划**：直接写“原问题为凸规划，KKT 条件也是全局最优的充分条件，故该 KKT 点即为全局最优解”。
   - 若**不是凸规划**：算出 $\nabla_{xx}^2 L(\bar{x}, w, v)$ 和临界锥 $G$，把 $G$ 的关系式代入二次型 $d^T \nabla_{xx}^2 L d$ 化简——正定判严格局部极小，出现负值判非局部极小；若二次型恒等于 $0$，将约束曲线代回原函数看四阶项。

## 考前全真综合自测题（4 道跨章大串联）

**自测题 1（2022 秋北航期末填空第 2 题原题）**：已知非线性规划问题：

$$
\begin{aligned}
\min \quad & f(x) = x_1^2 + x_2^2 - x_1 - 2x_2 \\
\text{s.t.} \quad & x_1 + x_2 \ge 1 \\
& x_1,\ x_2 \ge 0
\end{aligned}
$$

则在点 $(1, 0)^T$ 处起作用的约束有 $\underline{\qquad}$，在点 $(1, 0)^T$ 处的一个下降方向为 $\underline{\qquad}$，在点 $(0, 1)^T$ 处的一个可行方向为 $\underline{\qquad}$；若取集约束 $D = \{(x_1, x_2)^T \mid x_1 \ge 0,\ x_2 \ge 0\}$，则该非线性规划问题的 Lagrange 对偶问题为 $\underline{\qquad}$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：按流水线 1 执行，注意第 3 空问的是另一个点 $(0, 1)^T$ 处的可行方向，第 4 空验证 $x_1, x_2$ 对称轴在 $w \ge 0$ 时均大于 $0$。

**完整解答**：

1. **点 $(1, 0)^T$ 处的起作用约束**：代入三条约束得 $1 + 0 = 1$（紧）、$x_1 = 1 > 0$（松）、$x_2 = 0$（紧）。故填：**$x_1 + x_2 \ge 1$ 和 $x_2 \ge 0$**。
2. **点 $(1, 0)^T$ 处的一个下降方向**：$\nabla f(x) = (2x_1 - 1,\ 2x_2 - 2)^T$，在 $(1,0)^T$ 处 $\nabla f(1, 0) = (1, -2)^T$。直接填负梯度 **$(-1, 2)^T$**。
3. **点 $(0, 1)^T$ 处的一个可行方向**：在 $(0, 1)^T$ 处起作用约束是 $x_1 + x_2 \ge 1$ 和 $x_1 \ge 0$，线性可行方向充要条件为 $d_1 + d_2 \ge 0$ 且 $d_1 \ge 0$（$d \ne 0$），可填 **$(1, 0)^T$**（或 $(3, 0)^T$、$(1, 1)^T$ 等任意满足条件的非零向量）。
4. **Lagrange 对偶问题**：对 $w \ge 0$，构造 $L(x, w) = x_1^2 + x_2^2 - x_1 - 2x_2 - w(x_1 + x_2 - 1)$。在 $D = \{x_1, x_2 \ge 0\}$ 上求下确界：

   $$
   \theta(w) = \inf_{x_1 \ge 0} \big\{x_1^2 - (1 + w)x_1\big\} + \inf_{x_2 \ge 0} \big\{x_2^2 - (2 + w)x_2\big\} + w
   $$

   因 $w \ge 0$，对称轴分别为 $x_1^* = \dfrac{1+w}{2} > 0$ 与 $x_2^* = \dfrac{2+w}{2} > 0$，均落在 $D$ 内，代回顶点值化简：

   $$
   \theta(w) = -\frac{(w + 1)^2}{4} - \frac{(w + 2)^2}{4} + w = -\frac{1}{2} w^2 - \frac{1}{2} w - \frac{5}{4}
   $$

   故填：**$\max\ -\dfrac{1}{2}w^2 - \dfrac{1}{2}w - \dfrac{5}{4},\ \text{s.t. } w \ge 0$**。

**易错提醒**：审题看准每一空指定的点坐标——第 2 空问 $(1,0)^T$，第 3 空换成了 $(0,1)^T$，若误拿 $(-1, 2)^T$ 填入第 3 空就会违反 $d_1 \ge 0$。

</details>

**自测题 2（线性规划全流程四问串联）**：给定原线性规划问题：

$$
\begin{aligned}
\min \quad & z = -3x_1 - 2x_2 \\
\text{s.t.} \quad & x_1 + x_2 \le 4 \\
& 2x_1 + x_2 \le 6 \\
& x_1, x_2 \ge 0
\end{aligned}
$$

(1) 用单纯形表求最优解与最优值；(2) 写出对偶问题并用互补松弛求对偶最优解；(3) 求基变量系数 $c_1 = -3$ 保持最优基不变的变化范围；(4) 若右端向量由 $b = (4, 6)^T$ 变为 $b' = (4, 10)^T$，用对偶单纯形法求新最优解。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：加松弛变量 $x_3, x_4 \ge 0$ 两步跑出最终表；从 $x_3, x_4$ 列直接抄出 $B^{-1}$ 处理第 (3)、(4) 问。

**完整解答**：

1. **单纯形表求解**：加松弛变量 $x_3, x_4 \ge 0$，初基 $\{x_3, x_4\}$，$\Delta = (3, 2, 0, 0)$。经两步换基（先 $x_1$ 进 $x_4$ 出，再 $x_2$ 进 $x_3$ 出）得最终最优表：

   | 基 | $x_1$ | $x_2$ | $x_3$ | $x_4$ | $\bar{b}$ |
   | --- | --- | --- | --- | --- | --- |
   | $x_2$ | $0$ | $1$ | $2$ | $-1$ | $2$ |
   | $x_1$ | $1$ | $0$ | $-1$ | $1$ | $2$ |
   | $\Delta = z_j - c_j$ | $0$ | $0$ | $-1$ | $-1$ | $-10$ |

   最优解为 $x^* = (2, 2)^T$，最小目标值 $z^* = -10$。
2. **对偶与互补松弛**：对偶问题为 $\max\ 4w_1 + 6w_2,\ \text{s.t. } w_1 + 2w_2 \le -3,\ w_1 + w_2 \le -2,\ w_1, w_2 \le 0$。
   因 $x_1^* = 2 > 0,\ x_2^* = 2 > 0$，两条对偶约束均取等号：$\begin{cases} w_1 + 2w_2 = -3 \\ w_1 + w_2 = -2 \end{cases} \implies w^* = (-1, -1)^T$（与终表底行松弛列判别数完全一致，对偶目标值 $-10$）。
3. **$c_1$ 的保优范围**：设 $c'_1 = -3 + \delta$。$x_1$ 在第 2 行，非基列 $x_3, x_4$ 在第 2 行系数为 $y_{23} = -1,\ y_{24} = 1$。令新判别数 $\le 0$：

   $$
   \begin{cases}
   \Delta'_3 = -1 + \delta(-1) \le 0 \implies \delta \ge -1 \\
   \Delta'_4 = -1 + \delta(1) \le 0 \implies \delta \le 1
   \end{cases}
   \implies -4 \le c'_1 \le -2
   $$

4. **右端变为 $b' = (4, 10)^T$**：由 $x_3, x_4$ 列读出 $B^{-1} = \begin{pmatrix} 2 & -1 \\ -1 & 1 \end{pmatrix}$，新右端列为 $\bar{b}' = B^{-1} \begin{pmatrix} 4 \\ 10 \end{pmatrix} = \begin{pmatrix} -2 \\ 6 \end{pmatrix}$。
   第 1 行 $\bar{b}'_1 = -2 < 0$，用**对偶单纯形法**令 **$x_2$ 出基**；第 1 行唯一负元为 $y_{14} = -1 < 0$，故 **$x_4$ 进基**，一步得新最优解 $x'^* = (4, 0)^T$（松弛 $x_3^*=0, x_4^*=2$），新最优值 $z'^* = -12$。

**易错提醒**：用互补松弛算完对偶最优解 $w^*$ 后，可对照单纯形终表底行松弛列下的判别数做双向核验。

</details>

**自测题 3（非凸约束 KKT 一阶与临界锥二阶综合判别）**：考虑含非线性等式与不等式的规划问题（陆玫课件第 9 章经典例题）：

$$
\begin{aligned}
\min \quad & f(x) = x_1 \\
\text{s.t.} \quad & g(x) = 3(x_1 - 3)^2 + x_2 \ge 0 \\
& h(x) = (x_1 - 3)^2 + x_2^2 - 10 = 0
\end{aligned}
$$

检验两个可行交点 $x^{(1)} = (2, -3)^T$ 与 $x^{(2)} = (4, -3)^T$ 是否为 KKT 点，并用二阶条件判别是否为局部最优解。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：两点处 $g$ 都起作用；解出 KKT 乘子 $(w, v)$ 后，对 $w > 0$ 的 KKT 点务必先检查**临界锥 $G$ 是否为空集**！

**完整解答**：

计算梯度：$\nabla f = (1, 0)^T$，$\nabla g(x) = \big(6(x_1 - 3),\ 1\big)^T$，$\nabla h(x) = \big(2(x_1 - 3),\ 2x_2\big)^T$。

1. **检验 $x^{(1)} = (2, -3)^T$**：$g(2,-3) = 0,\ h(2,-3) = 0$（可行且紧）。$\nabla g = (-6, 1)^T$ 与 $\nabla h = (-2, -6)^T$ 行列式为 $38 \ne 0$（LICQ 成立）。列 KKT 方程：

   $$
   \begin{pmatrix} 1 \\ 0 \end{pmatrix} - w \begin{pmatrix} -6 \\ 1 \end{pmatrix} - v \begin{pmatrix} -2 \\ -6 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix} \implies v = -\frac{1}{38},\quad w = 6v = -\frac{3}{19} < 0
   $$

   因不等式乘子 **$w < 0$**，$x^{(1)}$ **不是 KKT 点**，也不是局部最优解。
2. **检验 $x^{(2)} = (4, -3)^T$**：可行且紧，$\nabla g = (6, 1)^T$ 与 $\nabla h = (2, -6)^T$ 线性无关。列 KKT 方程：

   $$
   \begin{pmatrix} 1 \\ 0 \end{pmatrix} - w \begin{pmatrix} 6 \\ 1 \end{pmatrix} - v \begin{pmatrix} 2 \\ -6 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix} \implies v = \frac{1}{38},\quad w = 6v = \frac{3}{19} > 0
   $$

   $w > 0$，故 **$x^{(2)} = (4, -3)^T$ 是 KKT 点**。
3. **在 $x^{(2)}$ 处检查临界锥 $G$ 与二阶充分条件**：
   虽然 $\nabla_{xx}^2 L = \operatorname{diag}(-6w - 2v,\ -2v) = \operatorname{diag}(-1,\ -\tfrac{1}{19})$ 在全空间负定，但因为 $g$ 起作用且乘子严格正 **$w = \dfrac{3}{19} > 0$**，临界锥 $G$ 要求非零向量 $d \ne 0$ 同时满足两条等式：

   $$
   \begin{cases}
   \nabla g(4, -3)^T d = 6d_1 + d_2 = 0 \\
   \nabla h(4, -3)^T d = 2d_1 - 6d_2 = 0
   \end{cases}
   \implies d_1 = 0,\ d_2 = 0
   $$

   故**临界锥 $G = \emptyset$（空集）**！在空集上二阶正定条件真空成立，因此 **$x^{(2)} = (4, -3)^T$ 是严格局部极小点**。

**易错提醒**：切忌只看 $\nabla_{xx}^2 L$ 对角元为负就误判非极小点——二阶条件只限制在临界锥 $G$ 上考察！

</details>

**自测题 4（四大无约束算法同题对比串联）**：设二维正定二次函数 $f(x_1, x_2) = x_1^2 + 2x_2^2 - 2x_1$，从同一起点 $x^{(1)} = (0, 1)^T$ 出发：
(1) 求一步**最速下降法**到达的点 $x_{\text{SD}}^{(2)}$；
(2) 求一步**纯 Newton 法**到达的点 $x_{\text{Newton}}^{(2)}$；
(3) 用 **FR 共轭梯度法**求第 2 步方向 $d_{\text{CG}}^{(2)}$；
(4) 取 $H_1 = I$，用 **DFP 拟牛顿法**求出更新矩阵 $H_2$ 及第 2 步方向 $d_{\text{DFP}}^{(2)}$，验证它与 $d_{\text{CG}}^{(2)}$ 同向。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：当 $H_1 = I$ 时，DFP、CG 与最速下降法的第 1 步完全相同；第 2 步比较共轭方向与拟牛顿矩阵方向。

**完整解答**：

写出 $A = \operatorname{diag}(2, 4)$，$\nabla f(x) = (2x_1 - 2,\ 4x_2)^T$，唯一极小点为 $x^* = (1, 0)^T$。在初点 $x^{(1)} = (0, 1)^T$ 处，$g_1 = (-2, 4)^T$。

1. **最速下降法（亦为 CG 与 DFP 的第 1 步）**：
   $d^{(1)} = -g_1 = (2, -4)^T$，步长 $\lambda_1 = \dfrac{4 + 16}{2(4) + 4(16)} = \dfrac{5}{18}$。
   到达 **$x_{\text{SD}}^{(2)} = \left(\dfrac{5}{9},\ -\dfrac{1}{9}\right)^T$**，新梯度为 $g_2 = \left(-\dfrac{8}{9},\ -\dfrac{4}{9}\right)^T$。
2. **纯 Newton 法（一步直达）**：
   $A^{-1} = \operatorname{diag}(\tfrac{1}{2}, \tfrac{1}{4})$，$d_N = -A^{-1} g_1 = (1, -1)^T$，**$x_{\text{Newton}}^{(2)} = (0, 1)^T + (1, -1)^T = (1, 0)^T = x^*$**。
3. **FR 共轭梯度法第 2 步**：
   $\beta_1 = \dfrac{\lVert g_2 \rVert^2}{\lVert g_1 \rVert^2} = \dfrac{80/81}{20} = \dfrac{4}{81}$，得共轭方向 **$d_{\text{CG}}^{(2)} = -g_2 + \beta_1 d^{(1)} = \dfrac{20}{81}\begin{pmatrix}4\\1\end{pmatrix}$**（正指向 $(1, 0)^T$）。
4. **DFP 拟牛顿法第 2 步**：
   差向量为 $p^{(1)} = \dfrac{5}{9}(1, -2)^T$，$q^{(1)} = g_2 - g_1 = \dfrac{10}{9}(1, -4)^T$。套 DFP 公式：

   $$
   H_2 = I + \frac{1}{18}\begin{pmatrix} 1 & -2 \\ -2 & 4 \end{pmatrix} - \frac{1}{17}\begin{pmatrix} 1 & -4 \\ -4 & 16 \end{pmatrix} = \frac{1}{306} \begin{pmatrix} 305 & 38 \\ 38 & 86 \end{pmatrix}
   $$

   计算第 2 步方向：

   $$
   d_{\text{DFP}}^{(2)} = -H_2 g_2 = -\frac{1}{306} \begin{pmatrix} 305 & 38 \\ 38 & 86 \end{pmatrix} \left(-\frac{4}{9}\right) \begin{pmatrix} 2 \\ 1 \end{pmatrix} = \frac{4}{17} \begin{pmatrix} 4 \\ 1 \end{pmatrix}
   $$

   **$d_{\text{DFP}}^{(2)}$ 与 $d_{\text{CG}}^{(2)}$ 严格同向（皆为 $(4, 1)^T$ 的正倍数）**，精确一维搜索后均在第 2 步精确命中 $(1, 0)^T$。

**易错提醒**：手算二维 DFP 算完 $d^{(2)}$ 时，立刻利用“与 $d^{(1)}$ 关于 $A$ 共轭的方向唯一”做交叉验算——若算出的 $d^{(2)}$ 与共轭方向不平行，必定是 $H_2$ 外积加减符号有误。

</details>
