---
title: "投影与既约梯度法"
description: "推导 Rosen 梯度投影矩阵与负乘子离墙判据，建立 Wolfe 既约梯度基消元框架，完整证明 KKT 等价定理并掌握迭代手算全流程"
date: 2026-08-24
updated: 2026-12-03
tags: ["数学"]
---

## 不解线性规划子问题：直接靠矩阵投影与基消元造方向

Zoutendijk 可行方向法每走一步都要解一个线性规划子问题。面对线性约束非线性规划，两套无需解 LP、直接用矩阵运算构造可行下降方向的经典算法构成了本课的收官双璧：

1. **Rosen 梯度投影法（1960）**：走**几何投影**路线——用正交投影矩阵 $P$ 把负梯度 $-\nabla f(x)$ 垂直投到起作用墙壁的交界面上滑行；若投影为零，检验乘子正负以决定停机还是松开某面墙往内走。
2. **Wolfe 既约梯度法（1963）**：走**代数消元**路线——把单纯形法的“基变量与非基变量划分”搬进非线性规划 $\min\{f(x) \mid Ax = b,\ x \ge 0\}$，消去基变量后沿负既约梯度（带防越界截断）下降。

## 第一把利剑：Rosen 梯度投影法

考虑线性约束非线性规划 $\min\{f(x) \mid Ax \ge b,\ Ex = e\}$。在可行点 $x$ 处拆出起作用紧约束 $A_1 x = b_1$（松弛部分 $A_2 x > b_2$），拼成总有效矩阵 $M = \begin{pmatrix} A_1 \\ E \end{pmatrix}$，假定 $M$ **行满秩**（满足 LICQ，$M M^T$ 可逆；若 $M$ 为空则置 $P = I$）。

### 正交投影矩阵 $P$ 的推导与性质

将 $-\nabla f(x)$ 正交分解为切向分量 $d \in \{d \mid Md = 0\}$ 与法向分量：$-\nabla f(x) = d - M^T W$。左乘 $M$ 由 $Md = 0$ 解出乘子估计向量 **$W = (M M^T)^{-1} M \nabla f(x) = \begin{pmatrix} u \\ v \end{pmatrix}$**（其中 $u$ 对应 $A_1$，$v$ 对应 $E$），代回即得**正交投影矩阵**：

$$
P = I - M^T (M M^T)^{-1} M
$$

投影矩阵 $P$ 满足三条基本性质：(1) **对称性** $P^T = P$；(2) **幂等性** $P^2 = P$ 且 $M P = 0$；(3) **半正定性** $z^T P z = \lVert P z \rVert_2^2 \ge 0$。

**定理 1**：若 $P \nabla f(x) \ne 0$，令 **$d = -P \nabla f(x)$**，则因 $M d = 0$（故 $A_1 d = 0 \ge 0,\ Ed = 0$）且 $\nabla f(x)^T d = -\nabla f(x)^T P^T P \nabla f(x) = -\lVert P \nabla f(x) \rVert_2^2 < 0$，$d$ 必为**下降可行方向**。

### 当投影为零 $P \nabla f(x) = 0$ 时的去留判据（陆玫课件定理 2）

若 $P \nabla f(x) = \nabla f(x) - M^T W = 0$，即 $\nabla f(x) - A_1^T u - E^T v = 0$，检查对应不等式 $A_1$ 的乘子向量 $u$：

1. **若全体 $u \ge 0$**：当前点 $x$ 已满足全部 KKT 条件，**即为 KKT 点，停机**；
2. **若存在某个负分量 $u_j < 0$**：从 $A_1$ 中**删去 $u_j < 0$ 对应的行 $a_j^T$** 得到 $\hat{A}_1$，令 $\hat{M} = \begin{pmatrix} \hat{A}_1 \\ E \end{pmatrix}$，重算投影矩阵 $\hat{P} = I - \hat{M}^T (\hat{M}\hat{M}^T)^{-1} \hat{M}$ 并取 **$d = -\hat{P} \nabla f(x)$**。
   **证明新方向可行且下降**：由 $\nabla f(x) = \hat{M}^T \hat{w} + u_j a_j$ 左乘 $\hat{P}$（因 $\hat{P}\hat{M}^T = 0$）得 $\hat{P} \nabla f(x) = u_j \hat{P} a_j \ne 0$（因 $M$ 行满秩，$\hat{P} a_j \ne 0$）。于是 $\nabla f(x)^T d = -\lVert \hat{P} \nabla f(x) \rVert^2 < 0$ 严格下降；同时 $\hat{M} d = 0$，且对刚删去的那面墙有 $a_j^T d = -u_j \lVert \hat{P} a_j \rVert^2 > 0$（严格往墙内离开），故 $A_1 d \ge 0,\ Ed = 0$ 成立，$d$ 必为下降可行方向。

## 第二把利剑：Wolfe 既约梯度法

考虑标准等式与非负约束下的非线性规划：

$$
(NLP_2) \quad \min\ f(x), \qquad \text{s.t. } A x = b,\ x \ge 0
$$

其中 $A \in \mathbb{R}^{m \times n}$，$\operatorname{rank}(A) = m < n$，假定非退化（任何可行解至少有 $m$ 个正分量）。

### 基变量消元与既约梯度 $r(x_N)$ 公式

在可行点 $x$ 处选最大的 $m$ 个严格正分量作为**基变量 $x_B > 0$**（对应可逆基矩阵 $B$），其余为**非基变量 $x_N \ge 0$**。由 $x_B = B^{-1} b - B^{-1} N x_N$ 消去 $x_B$ 得约化函数 $F(x_N) = f(B^{-1} b - B^{-1} N x_N,\ x_N)$，按链式法则求得**既约梯度**：

$$
r(x_N) = \nabla F(x_N) = \nabla_N f(x) - (B^{-1} N)^T \nabla_B f(x)
$$

为防止贴在边界 $x_{N_j} = 0$ 且 $r_j(x_N) > 0$ 的非基变量往负数越界，按分段规则定义搜索方向 $d = (d_B^T, d_N^T)^T$：

$$
d_{N_j} = \begin{cases}
-x_{N_j} r_j(x_N), & \text{当 } r_j(x_N) > 0 \\
-r_j(x_N), & \text{当 } r_j(x_N) \le 0
\end{cases} \quad (j \in J_N), \qquad d_B = -B^{-1} N d_N
$$

### 定理 3：下降可行性与 KKT 充要定理证明

设可行解 $x = (x_B^T, x_N^T)^T$ 满足 **$x_B > 0$**，$B$ 可逆。则：(1) 若 $d \ne 0$，则 $d$ 是下降可行方向；(2) **$d = 0 \Longleftrightarrow x$ 是 $(NLP_2)$ 的 KKT 点**。

**完整证明**：

1. **当 $d \ne 0$ 时**：$A d = B(-B^{-1} N d_N) + N d_N = 0$；因 $x_B > 0$，且当 $x_{N_j} = 0$ 时必有 $d_{N_j} \ge 0$，故 $d$ 为可行方向。又因 $d \ne 0 \implies d_N \ne 0$，方向导数为：

   $$
   \nabla f(x)^T d = \nabla_B f(x)^T (-B^{-1} N d_N) + \nabla_N f(x)^T d_N = r(x_N)^T d_N = \sum_{j \in J_N} r_j(x_N) d_{N_j} < 0
   $$

2. **证 $d = 0 \Longleftrightarrow x$ 为 KKT 点**：
   - **“$\Rightarrow$”**：$d = 0 \implies d_N = 0$，对照分段定义知必有 **$r(x_N) \ge 0$** 且 **$x_N^T r(x_N) = 0$**。令乘子 **$w_B = 0,\ v = (B^T)^{-1} \nabla_B f(x),\ w_N = r(x_N) \ge 0$**，代入验证 $\nabla_B f - B^T v - w_B = 0$、$\nabla_N f - N^T v - w_N = r(x_N) - r(x_N) = 0$ 且互补松弛成立，故 $x$ 为 KKT 点。
   - **“$\Leftarrow$”**：若 $x$ 为 KKT 点，因 $x_B > 0$，由 $w_B^T x_B = 0,\ w_B \ge 0$ 得 $w_B = 0 \implies v = (B^T)^{-1} \nabla_B f(x) \implies w_N = r(x_N) \ge 0$ 且 $x_N^T r(x_N) = 0$，代回分段式得 $d_N = 0 \implies d = 0$。

算出 $d^{(k)} \ne 0$ 后，由 **$\lambda_{\max} = \min\left\{ -\dfrac{x_j^{(k)}}{d_j^{(k)}} \;\middle|\; d_j^{(k)} < 0 \right\}$**（若 $d^{(k)} \ge 0$ 则 $+\infty$）定步长上限，在 $[0, \lambda_{\max}]$ 上做一维搜索，下一轮重新挑最大的 $m$ 个分量选基（推广至非线性等式 $h(x)=0$ 即为工业求解器常用的广义既约梯度法 GRG）。

## 完整手算示范：Wolfe 既约梯度法两步求解（陆玫课件原题）

用 Wolfe 既约梯度法求解 $\min\ f(x) = 2x_1^2 + x_2^2$，$\text{s.t. } x_1 - x_2 + x_3 = 2,\ -2x_1 + x_2 + x_4 = 1,\ x_1, x_2, x_3, x_4 \ge 0$，初点 $x^{(1)} = (1, 3, 4, 0)^T$。

### 第 1 次迭代（从 $x^{(1)} = (1, 3, 4, 0)^T$ 出发）

1. **选基**：最大两个分量为 $x_2 = 3, x_3 = 4$，故 $J_B = \{2, 3\},\ J_N = \{1, 4\}$。

   $$
   B = (p_2, p_3) = \begin{pmatrix} -1 & 1 \\ 1 & 0 \end{pmatrix} \implies B^{-1} = \begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}, \quad N = (p_1, p_4) = \begin{pmatrix} 1 & 0 \\ -2 & 1 \end{pmatrix}, \quad B^{-1} N = \begin{pmatrix} -2 & 1 \\ -1 & 1 \end{pmatrix}
   $$

2. **算既约梯度**：$\nabla f(x^{(1)}) = (4, 6, 0, 0)^T$，重排 $\nabla_B f = (6, 0)^T,\ \nabla_N f = (4, 0)^T$：

   $$
   r(x_N^{(1)}) = \begin{pmatrix} 4 \\ 0 \end{pmatrix} - \begin{pmatrix} -2 & -1 \\ 1 & 1 \end{pmatrix} \begin{pmatrix} 6 \\ 0 \end{pmatrix} = \begin{pmatrix} 16 \\ -6 \end{pmatrix}
   $$

3. **算方向与步长**：$r_1 = 16 > 0 \implies d_1 = -x_1 r_1 = -16$；$r_4 = -6 \le 0 \implies d_4 = -r_4 = 6$；$d_B^{(1)} = (d_2, d_3)^T = -B^{-1} N (-16, 6)^T = (-38, -22)^T$。按原序排回得 **$d^{(1)} = (-16, -38, -22, 6)^T$**。
   $\lambda_{\max} = \min\left\{ \dfrac{1}{16}, \dfrac{3}{38}, \dfrac{4}{22} \right\} = \dfrac{1}{16}$，在 $[0, \tfrac{1}{16}]$ 上递减取边界 $\lambda_1 = \dfrac{1}{16}$，得 $x^{(2)} = \left(0,\ \dfrac{5}{8},\ \dfrac{21}{8},\ \dfrac{3}{8}\right)^T$。

### 第 2 次迭代（从 $x^{(2)}$ 出发收官）

1. 最大两分量仍为 $x_2, x_3$（基 $J_B = \{2, 3\}$ 不变）。此时 $\nabla f(x^{(2)}) = \left(0, \tfrac{5}{4}, 0, 0\right)^T$，算得 $r(x_N^{(2)}) = \left(\dfrac{5}{2},\ -\dfrac{5}{4}\right)^T$。
2. 因 $x_1 = 0$ 且 $r_1 = \dfrac{5}{2} > 0$，截断得 **$d_1 = -0 \times \dfrac{5}{2} = 0$**；$r_4 = -\dfrac{5}{4} \le 0 \implies d_4 = \dfrac{5}{4}$；$d_B^{(2)} = \left(-\dfrac{5}{4}, -\dfrac{5}{4}\right)^T$，即 **$d^{(2)} = \left(0, -\dfrac{5}{4}, -\dfrac{5}{4}, \dfrac{5}{4}\right)^T$**。
3. $\lambda_{\max} = \min\left\{ \dfrac{5/8}{5/4}, \dfrac{21/8}{5/4} \right\} = \dfrac{1}{2}$，取 $\lambda_2 = \dfrac{1}{2}$ 得 **$x^{(3)} = (0, 0, 2, 1)^T$**。第 3 轮换基为 $\{3, 4\}$ 后 $\nabla f = 0 \implies d^{(3)} = 0$，输出唯一最优解 $x^* = (0, 0, 2, 1)^T$。

**思考与小练 1**：（2020 春北航期末第五大题，20 分压轴证明题）考虑纯等式约束问题 $\min\ f(x),\ \text{s.t. } Ax = b$。令 $A = (B, N)$，$B$ 可逆，$x = (x_B^T, x_N^T)^T$，定义 $r_N = \nabla_N f - (B^{-1} N)^T \nabla_B f$，$d_N = -r_N,\ d_B = -B^{-1} N d_N$。证明：(1) 若 $d \ne 0$，则 $d$ 是下降可行方向；(2) $d = 0$ 当且仅当 $x$ 是该等式约束问题的 KKT 点。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：直接验证 $Ad = 0$、$\nabla f^T d = -\lVert r_N \rVert_2^2 < 0$，并用乘子 $v = (B^T)^{-1} \nabla_B f$ 建立与分块 KKT 方程的等价关系。

**完整解答**：

1. **可行下降性**：$A d = B(-B^{-1} N d_N) + N d_N = 0$，故 $d$ 为可行方向。若 $d \ne 0$，必有 $d_N = -r_N \ne 0$，计算方向导数：

   $$
   \nabla f(x)^T d = \nabla_B f^T (-B^{-1} N d_N) + \nabla_N f^T d_N = r_N^T (-r_N) = -\lVert r_N \rVert_2^2 < 0
   $$

   故 $d$ 是下降可行方向。
2. **KKT 等价性**：等式问题 KKT 条件为存在 $v$ 使 $\nabla_B f - B^T v = 0$ 且 $\nabla_N f - N^T v = 0$。
   - 若 $d = 0$，则 $r_N = 0$。取 $v = (B^T)^{-1} \nabla_B f$，既有 $\nabla_B f - B^T v = 0$，又有 $\nabla_N f - N^T v = r_N = 0$，故 $x$ 为 KKT 点；
   - 反之，若存在 $v$ 满足上述两式，由第 1 式解出 $v = (B^T)^{-1} \nabla_B f$ 代入第 2 式得 $r_N = 0$，从而 $d_N = 0,\ d_B = 0$，即 $d = 0$。

**易错提醒**：书写分块转置时注意 $\big(B^{-1} N\big)^T = N^T (B^{-1})^T = N^T (B^T)^{-1}$，顺序不要写反。

</details>

**思考与小练 2**：用 **Rosen 梯度投影法**考察 $\min\ f(x) = (x_1 - 2)^2 + (x_2 - 3)^2$，$\text{s.t. } x_1 + x_2 \ge 1,\ -x_1 + x_2 \ge -1,\ x_1 \ge 0,\ x_2 \ge 0$。在顶点 $\hat{x} = (0, 1)^T$ 处求投影方向 $-P \nabla f(\hat{x})$；若为零，计算乘子 $u$ 并删去负乘子行求出下降可行方向。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：在二维极点 $(0,1)^T$ 处有两条紧约束 $x_1+x_2=1$ 与 $x_1=0$，$M$ 为 $2 \times 2$ 可逆方阵故 $P = 0$；解 $M^T u = \nabla f(\hat{x})$ 找出负乘子行删去重投。

**完整解答**：

1. 在 $\hat{x} = (0, 1)^T$ 处，紧约束为第 1 式 $a_1^T = (1, 1)$ 与第 3 式 $a_3^T = (1, 0)$，故 $M = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}$ 可逆，$P = 0 \implies -P \nabla f(\hat{x}) = (0, 0)^T$。
2. 算乘子：$\nabla f(\hat{x}) = (-4, -4)^T$，解 $M^T u = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix} \begin{pmatrix} u_1 \\ u_3 \end{pmatrix} = \begin{pmatrix} -4 \\ -4 \end{pmatrix}$ 得 **$u_1 = -4 < 0,\ u_3 = 0$**。
3. 删去 $u_1 < 0$ 对应的第 1 行，保留 $\hat{M} = (1, 0)$，则 $\hat{P} = I - e_1 e_1^T = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$，得下降可行方向 **$d = -\hat{P} \nabla f(\hat{x}) = (0, 4)^T$**。

**易错提醒**：在 $\mathbb{R}^n$ 的极点处 $M$ 是可逆方阵，直接解线性方程组 $M^T W = \nabla f$ 比硬算 $(M M^T)^{-1} M \nabla f$ 快得多。

</details>

**思考与小练 3**：对比 **Zoutendijk 可行方向法**、**Rosen 梯度投影法**与 **Wolfe 既约梯度法**各自的标准约束形式与单步核心算子。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：围绕“解 LP 子问题 vs 算正交投影矩阵 vs 基变量消元”归纳对比。

**完整解答**：

| 算法 | 标准适用约束形式 | 每步核心运算 | 主要特点 |
| --- | --- | --- | --- |
| **Zoutendijk 可行方向法** | $Ax \ge b,\ Ex = e$（及非线性 $g_i(x) \ge 0$） | 解含盒约束的**线性规划子问题** | 通吃非线性约束，但需调 LP 求解器并做防锯齿修正 |
| **Rosen 梯度投影法** | $Ax \ge b,\ Ex = e$ | 算 $(M M^T)^{-1}$ 正交投影及乘子检验 | 无需解 LP，起作用集增删可递推更新矩阵 |
| **Wolfe 既约梯度法** | **$Ax = b,\ x \ge 0$** | 算 $m \times m$ 逆基 $B^{-1}$ 及既约梯度 $r(x_N)$ | 复用单纯形法稀疏矩阵技术，推广为 GRG 后是工业界主力 |

**易错提醒**：若题目给不等式约束 $Ax \le b,\ x \ge 0$ 却要求用 Wolfe 既约梯度法求解，先引入松弛变量化为标准等式 $Ax = b,\ x \ge 0$ 即可。

</details>
