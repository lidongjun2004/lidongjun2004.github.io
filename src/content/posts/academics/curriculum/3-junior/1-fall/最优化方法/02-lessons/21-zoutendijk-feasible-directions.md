---
title: "Zoutendijk 可行方向法"
description: "刻画线性与非线性约束下的可行下降方向锥，将寻向子问题归约为线性规划并连接 KKT/Fritz John 判据，掌握最大合法步长截断计算与防锯齿修正"
date: 2026-08-24
updated: 2026-12-03
tags: ["数学"]
---

## 撞上约束墙壁之后，怎么贴着墙继续往低处走

最后两讲解决一般约束非线性规划 $\min_{x \in S} f(x)$ 的迭代算法。从初始可行点 $x^{(1)} \in S$ 出发，工程上常要求**“步步可行、步步下降”**：每一步 $x^{(k+1)} = x^{(k)} + \lambda_k d^{(k)} \in S$ 且 $f(x^{(k+1)}) < f(x^{(k)})$。

当迭代点撞上起作用约束墙壁时，负梯度 $-\nabla f(x^{(k)})$ 往往指向墙外。Zoutendijk 在 1960 年提出的**可行方向法**给出了清晰的模块化策略：**每到一点 $x^{(k)}$，先解一个小型线性规划（LP）子问题挑出“不撞墙且下降最快”的可行下降方向 $d^{(k)}$；再算出不撞穿前方松弛墙壁的最大合法步长 $\lambda_{\max}$，在闭区间 $[0, \lambda_{\max}]$ 上做受限一维搜索。**

## 第一篇：线性约束下的 Zoutendijk 可行方向法

考虑带线性不等式与线性等式约束的非线性规划（$f$ 连续可微）：

$$
(NLP_1) \quad \begin{aligned}
\min \quad & f(x) \\
\text{s.t.} \quad & A x \ge b \\
& E x = e
\end{aligned}
$$

### 第 1 步：拆分起作用行与松弛行，刻画可行方向充要条件

给定当前可行点 $x^{(k)} \in S$，把不等式矩阵 $A$ 和右端 $b$ 按是否取等号上下拆成两块：

$$
A = \begin{pmatrix} A_1 \\ A_2 \end{pmatrix}, \quad b = \begin{pmatrix} b_1 \\ b_2 \end{pmatrix}, \qquad \text{使得 } A_1 x^{(k)} = b_1 \ (\text{起作用紧约束}), \quad A_2 x^{(k)} > b_2 \ (\text{严格松弛约束})
$$

**定理 1（线性约束可行方向充要判据）**：非零向量 $d \ne 0$ 是点 $x^{(k)}$ 处的可行方向，**当且仅当**：

$$
A_1 d \ge 0, \qquad E d = 0
$$

**双向证明**：

- **“$\Rightarrow$”**：若对充分小的 $\lambda > 0$ 有 $x^{(k)} + \lambda d \in S$，则 $A_1 (x^{(k)} + \lambda d) = b_1 + \lambda A_1 d \ge b_1$ 且 $E(x^{(k)} + \lambda d) = e + \lambda Ed = e$，消去常数并除以 $\lambda > 0$ 得 $A_1 d \ge 0,\ Ed = 0$。
- **“$\Leftarrow$”**：若 $A_1 d \ge 0,\ Ed = 0$，则对任意 $\lambda > 0$ 都有 $A_1(x^{(k)} + \lambda d) \ge b_1$ 及 $E(x^{(k)} + \lambda d) = e$；而对严格松弛块 $A_2 x^{(k)} > b_2$，取充分小的 $\delta > 0$，当 $\lambda \in (0, \delta)$ 时 $A_2 x^{(k)} + \lambda A_2 d \ge b_2$ 自然成立，故 $d$ 为可行方向。

### 第 2 步：方向寻优线性规划子问题与 KKT 充要判据

为防止锥 $A_1 d \ge 0,\ Ed = 0$ 无界并保持纯线性结构，加上无穷范数盒约束 $-1 \le d_j \le 1$，构造 **Zoutendijk 寻向线性规划子问题**：

$$
(LP_k) \quad \begin{aligned}
\min_d \quad & \nabla f(x^{(k)})^T d \\
\text{s.t.} \quad & A_1 d \ge 0 \\
& E d = 0 \\
& -1 \le d_j \le 1, \quad j = 1, 2, \dots, n
\end{aligned}
$$

**定理 2（停机即 KKT 点充要定理）**：可行点 $x^{(k)}$ 是 $(NLP_1)$ 的 **KKT 点**，**当且仅当**子问题 $(LP_k)$ 的最优目标值等于 $0$（即 $\nabla f(x^{(k)})^T d^{(k)} = 0$）。

**证明**：$(LP_k)$ 最优值等于 $0$ $\Longleftrightarrow$ 系统 $\begin{pmatrix} -A_1 \\ -E \\ E \end{pmatrix} d \le 0,\ (-\nabla f(x^{(k)}))^T d > 0$ 无解。由第 10 讲 **Farkas 定理**，该系统无解 $\Longleftrightarrow$ 存在非负向量 $w \ge 0,\ p \ge 0,\ q \ge 0$ 使得：

$$
\nabla f(x^{(k)}) - A_1^T w - E^T (p - q) = 0
$$

令 $v = p - q$（对未起作用的 $A_2$ 补零乘子），恰为 $x^{(k)}$ 处的 KKT 条件。

### 第 3 步：最大合法步长 $\lambda_{\max}$ 与受限一维搜索

解出满足 $\nabla f(x^{(k)})^T d^{(k)} < 0$ 的方向 $d^{(k)}$ 后，起作用约束 $A_1(x^{(k)} + \lambda d^{(k)}) \ge b_1$ 与等式 $E(x^{(k)} + \lambda d^{(k)}) = e$ 对一切 $\lambda \ge 0$ 自动满足；步长上限只受松弛约束 $A_2(x^{(k)} + \lambda d^{(k)}) \ge b_2$ 限制。
记 **$\hat{b} = b_2 - A_2 x^{(k)} < 0$**，**$\hat{d} = A_2 d^{(k)}$**，则不等式化为 $\lambda \hat{d} \ge \hat{b}$。只对 $\hat{d}_i < 0$ 的逼近行除过去取最小比值，得**最大合法步长公式**：

$$
\lambda_{\max} = \begin{cases}
\min_i \left\{ \dfrac{\hat{b}_i}{\hat{d}_i} \;\middle|\; \hat{d}_i < 0 \right\}, & \text{若 } \hat{d} = A_2 d^{(k)} \text{ 中存在负分量} \\[10pt]
+\infty, & \text{若 } \hat{d} = A_2 d^{(k)} \ge 0
\end{cases}
$$

随后求解受限一维搜索 **$\lambda_k = \arg\min_{0 \le \lambda \le \lambda_{\max}} f(x^{(k)} + \lambda d^{(k)})$**，更新 $x^{(k+1)} = x^{(k)} + \lambda_k d^{(k)}$。

## 完整手算示范：北航第 12 章作业第 3(1) 题

用 Zoutendijk 可行方向法求解：

$$
\begin{aligned}
\min \quad & f(x) = x_1^2 + 4x_2^2 - 34x_1 - 32x_2 \\
\text{s.t.} \quad & -2x_1 - x_2 \ge -6, \quad -x_2 \ge -2, \quad x_1 \ge 0, \quad x_2 \ge 0
\end{aligned}
$$

给定初始可行点 $x^{(1)} = (1, 2)^T$。

### 第 1 轮迭代（从 $x^{(1)} = (1, 2)^T$ 出发）

1. **拆分 $A_1, A_2$ 并算梯度**：在 $(1, 2)^T$ 处，仅第 2 式 $-x_2 = -2$ 起作用。故 $A_1 = (0, -1),\ b_1 = -2$；$A_2 = \begin{pmatrix} -2 & -1 \\ 1 & 0 \\ 0 & 1 \end{pmatrix},\ b_2 = \begin{pmatrix} -6 \\ 0 \\ 0 \end{pmatrix}$。梯度 $\nabla f(x^{(1)}) = (2(1)-34,\ 8(2)-32)^T = (-32, -16)^T$。
2. **解寻向子问题 $(LP_1)$**：$\min\ -32 d_1 - 16 d_2$，$\text{s.t. } -d_2 \ge 0,\ -1 \le d_1, d_2 \le 1$。
   要使 $-32d_1$ 最小取 $d_1 = 1$；要使 $-16d_2$ 在 $d_2 \in [-1, 0]$ 上最小取 $d_2 = 0$，得 **$d^{(1)} = (1, 0)^T$**（最优值 $-32 < 0$）。
3. **算 $\lambda_{\max}$ 与一维搜索**：$\hat{b} = b_2 - A_2 x^{(1)} = (-2, -1, -2)^T$，$\hat{d} = A_2 d^{(1)} = (-2, 1, 0)^T$，唯一负元 $\hat{d}_1 = -2 < 0 \implies \lambda_{\max} = \dfrac{-2}{-2} = 1$。
   一维函数 $\varphi(\lambda) = f(1 + \lambda, 2) = \lambda^2 - 32\lambda - 81$ 无约束极小点在 $\lambda = 16 > 1$，被墙截断取 **$\lambda_1 = 1$**，得 **$x^{(2)} = (2, 2)^T$**。

### 第 2 轮迭代（在 $x^{(2)} = (2, 2)^T$ 处验证最优停机）

1. 在 $(2, 2)^T$ 处，前两条约束均起作用：$A_1 = \begin{pmatrix} -2 & -1 \\ 0 & -1 \end{pmatrix}$，梯度 $\nabla f(2, 2) = (-30, -16)^T$。
2. 考察子问题 $(LP_2)$：$\min\ -30 d_1 - 16 d_2$，$\text{s.t. } -2d_1 - d_2 \ge 0,\ -d_2 \ge 0,\ -1 \le d_1, d_2 \le 1$。
   对任意满足约束的方向 $d$，将两条起作用不等式配正权重相加：

   $$
   -30 d_1 - 16 d_2 = 15(-2d_1 - d_2) + 1(-d_2) \ge 0
   $$

   故 $(LP_2)$ 最优解为 **$d^{(2)} = (0, 0)^T$，最优目标值等于 $0$**！由定理 2，$x^{(2)} = (2, 2)^T$ 已是 KKT 点；因原问题为严格凸规划，**$x^* = (2, 2)^T$ 即为唯一全局最优解**（$f^* = -112$）。

## 第二篇：非线性不等式约束、防擦边裕度 $z$ 与非闭修正

对于弯曲的非线性不等式 $\min\{f(x) \mid g_i(x) \ge 0,\ i=1,\dots,m\}$，不能只要求 $\nabla g_i(x^{(k)})^T d \ge 0$（沿凸圆盘切线 $\nabla g_i^T d = 0$ 迈任意小步都会飞出圆盘外），必须要求方向严格指向墙内 **$\nabla g_i(x^{(k)})^T d > 0$**。引入标量变量 $z$ 构造**非线性 Zoutendijk 子问题**：

$$
\begin{aligned}
\min_{z,\, d} \quad & z \\
\text{s.t.} \quad & \nabla f(x^{(k)})^T d - z \le 0 \\
& \nabla g_i(x^{(k)})^T d + z \ge 0, \quad \forall i \in I(x^{(k)}) \\
& -1 \le d_j \le 1, \quad j = 1, 2, \dots, n
\end{aligned}
$$

- **定理 3**：可行点 $x^{(k)}$ 是 **Fritz John 点** $\Longleftrightarrow$ 上述子问题最优值 **$z^* = 0$**。
- **非闭缺陷与 Topkis-Veinott 修正**：由于起作用集 $I(x)$ 在无限贴近墙壁但尚未触碰（$g_i(x^{(k)}) \to 0^+$）时发生突变，基本 Zoutendijk 方向映射**不是闭映射**，可能引发锯齿假收敛。**Topkis-Veinott 修正法**将全部 $m$ 条约束统一纳入子问题：$\nabla g_i(x^{(k)})^T d + z \ge -g_i(x^{(k)})\ (i=1,\dots,m)$，消除了指标集跳变并恢复全局收敛性。

**思考与小练 1**：（北航第 12 章作业第 2 题原题）考虑线性约束问题 $\min\ f(x) = x_1^2 + x_1 x_2 + 2x_2^2 - 6x_1 - 2x_2 - 12x_3$，$\text{s.t. } x_1 + x_2 + x_3 = 2,\ -x_1 + 2x_2 \le 3,\ x_1, x_2, x_3 \ge 0$。用 Zoutendijk 子问题求出在点 $\hat{x} = (1, 1, 0)^T$ 处的一个下降可行方向。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：在 $\hat{x} = (1, 1, 0)^T$ 处，起作用约束只有等式 $x_1+x_2+x_3=2$ 与非负边界 $x_3 = 0$；列出含 $d_1+d_2+d_3=0,\ d_3 \ge 0$ 的子问题求解。

**完整解答**：

1. 在 $\hat{x} = (1, 1, 0)^T$ 处，$-1+2 = 1 < 3$ 且 $x_1, x_2 > 0$ 松弛，仅等式与 $x_3 \ge 0$ 起作用；梯度 $\nabla f(\hat{x}) = (-3,\ 3,\ -12)^T$。
2. 列寻向 LP：$\min\ -3d_1 + 3d_2 - 12d_3$，$\text{s.t. } d_1 + d_2 + d_3 = 0,\ d_3 \ge 0,\ -1 \le d_1, d_2, d_3 \le 1$。
   消去 $d_1 = -d_2 - d_3$，目标化为 $6d_2 - 9d_3$。取 $d_3 = 1,\ d_2 = -1$（此时 $d_1 = 0 \in [-1, 1]$），得最优下降可行方向 **$d = (0, -1, 1)^T$**（方向导数 $-15 < 0$）。

**易错提醒**：别漏掉非负边界里的 $x_3 = 0$ 起作用约束，否则选出 $d_3 < 0$ 的方向一步就走出可行域。

</details>

**思考与小练 2**：在尖点反例 $\min\ -x_1$，$\text{s.t. } g_1(x) = -x_2 + (1 - x_1)^3 \ge 0,\ g_2(x) = x_2 \ge 0$ 的最优解 $\bar{x} = (1, 0)^T$ 处，写出非线性 Zoutendijk 子问题求最优值 $z^*$，说明为何定理 3 对应的是 Fritz John 点而非 KKT 点。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：代入 $\nabla g_1(1,0) = (0, -1)^T,\ \nabla g_2(1,0) = (0, 1)^T$，将两条约束 $-d_2 + z \ge 0$ 与 $d_2 + z \ge 0$ 相加。

**完整解答**：

子问题约束包含 $-d_1 - z \le 0,\ -d_2 + z \ge 0,\ d_2 + z \ge 0,\ \lvert d_j \rvert \le 1$。将后两式相加得 $2z \ge 0 \implies z \ge 0$；取 $d=0, z=0$ 可行，故 **$z^* = 0$**。然而 $(1, 0)^T$ 处 LICQ 失效，它只是 $w_0 = 0$ 的 Fritz John 点而非 KKT 点，验证了无约束规范时 $z^* = 0$ 等价于 Fritz John 点。

**易错提醒**：线性约束子问题不加变量 $z$（允许切向贴墙 $A_1 d = 0$），非线性约束子问题必须加 $+z$ 以保证方向严格指向弯曲边界内部。

</details>

**思考与小练 3**：若将正文作业第 3(1) 题的目标改为 $\min\ f(x) = x_1^2 + 4x_2^2 - 3x_1 - 32x_2$，同样从 $x^{(1)} = (1, 2)^T$ 沿 $d^{(1)} = (1, 0)^T$（$\lambda_{\max} = 1$）搜索，最优步长 $\lambda_1$ 是多少？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：求一元抛物线 $\varphi(\lambda) = f(1+\lambda, 2)$ 的无约束对称轴并与 $\lambda_{\max} = 1$ 比较。

**完整解答**：

沿 $(1 + \lambda, 2)^T$ 展开得 $\varphi(\lambda) = (1+\lambda)^2 - 3(1+\lambda) - 48 = \lambda^2 - \lambda - 50$（$0 \le \lambda \le 1$）。抛物线对称轴为 **$\lambda_{\text{unc}} = \dfrac{1}{2} \in [0, 1]$**，未受边界阻挡，故取内部极小步长 **$\lambda_1 = \dfrac{1}{2}$**，新点为 $x^{(2)} = \left(\dfrac{3}{2}, 2\right)^T$。

**易错提醒**：$\lambda_{\max}$ 只是可行域围栏上限，切忌不求导就直接令 $\lambda_k = \lambda_{\max}$。

</details>
