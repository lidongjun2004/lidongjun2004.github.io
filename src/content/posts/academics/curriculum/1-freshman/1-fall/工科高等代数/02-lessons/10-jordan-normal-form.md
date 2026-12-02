---
title: "第 10 讲 · Jordan 标准形"
description: "讲清不可对角化矩阵为何缺少特征向量，建立不变子空间与广义特征向量链的几何图景，并给出用幂零矩阵秩序列快速锁定各阶 Jordan 块个数的通用算法与 4×4 完整算例。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

在第 8 讲里我们知道，一个 $n$ 阶方阵想要相似于对角矩阵，充要条件是凑齐 $n$ 个线性无关的特征向量。但如果某个重特征值“不争气”——比如二阶剪切矩阵 $A = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}$，特征值 $\lambda = 2$ 明明重了 $2$ 次，解 $(A - 2I)\boldsymbol{x} = \boldsymbol{0}$ 却只解出孤零零的一条特征直线 $\boldsymbol{v}_1 = (1,0)^T$，找不到第二个独立特征方向——这时候我们还剩什么最简结构？

退一步海阔天空：虽然没法把主对角线以外的元素全清成 $0$，但在复数域 $\mathbb{C}$ 上，**任何方阵都一定能通过相似变换化到“只比对角阵在主对角线正上方多出若干个 $1$”的分块对角形态**——这就是线性代数有限维算子结构理论的终点站：**Jordan（若尔当）标准形**。

## 一、不可对角化矩阵差在哪里：Jordan 块与广义特征向量链

### 1. Jordan 块与 Jordan 标准形定理

以复数 $\lambda_0 \in \mathbb{C}$ 为特征值的 **$k$ 阶 Jordan 块**，是指主对角线全为 $\lambda_0$、紧贴主对角线上方的**超对角线全为 $1$**、其余位置全为 $0$ 的 $k\times k$ 上三角方阵：

$$
J_k(\lambda_0) = \begin{pmatrix}
\lambda_0 & 1 & 0 & \cdots & 0 \\
0 & \lambda_0 & 1 & \ddots & \vdots \\
\vdots & \ddots & \ddots & \ddots & 0 \\
0 & \cdots & 0 & \lambda_0 & 1 \\
0 & \cdots & \cdots & 0 & \lambda_0
\end{pmatrix}_{k\times k}
\qquad \bigl(\text{特别地，1 阶块就是单个元素 } J_1(\lambda_0) = (\lambda_0)\bigr).
$$

先盯紧一个 $k$ 阶 Jordan 块 $J_k(\lambda_0)$ 看清它的底细：

- 它的特征多项式是 $(\lambda - \lambda_0)^k$，代数重数为 $k$；
- 但减去 $\lambda_0 I_k$ 之后，$J_k(\lambda_0) - \lambda_0 I_k$ 右上方的 $k-1$ 列各有一个独立的 $1$，**秩恒等于 $k - 1$**！因此它的特征子空间维数 $\dim\ker(J_k(\lambda_0)-\lambda_0 I_k) = k - (k-1) = 1$——**不论一个 Jordan 块阶数 $k$ 有多大，它内部永远只含唯一 $1$ 个线性无关的特征向量** $(1,0,\dots,0)^T$！

把若干个这样的 Jordan 块沿主对角线拼成分块对角矩阵 $J = \operatorname{diag}\bigl(J_{k_1}(\lambda_1),\ J_{k_2}(\lambda_2),\ \dots,\ J_{k_s}(\lambda_s)\bigr)$，就称为 **Jordan 形矩阵**（注意不同块里的 $\lambda_i$ 允许相同！例如 $\operatorname{diag}(J_2(1), J_1(1)) = \begin{pmatrix}1&1&0\\0&1&0\\0&0&1\end{pmatrix}$ 由一个 $2$ 阶块和一个 $1$ 阶块组成，而 $\begin{pmatrix}1&1&0\\0&1&1\\0&0&1\end{pmatrix}$ 则是一个完整的 $3$ 阶块 $J_3(1)$，看的是超对角线上哪一格断成了 $0$！）。

**Jordan 标准形存在唯一性定理**：设 $A \in \mathbb{C}^{n\times n}$ 为复数域上的任意 $n$ 阶方阵，则必存在可逆矩阵 $P \in \mathbb{C}^{n\times n}$，使得 $P^{-1}AP = J$ 为 Jordan 形矩阵；且**如果不计各个 Jordan 块在主对角线上的排列先后次序，这个 Jordan 标准形 $J$ 是唯一确定的**。

对照对角化一看就通：**方阵 $A$（在 $\mathbb{C}$ 上）可相似对角化 $\iff$ 它的 Jordan 标准形全部由 $1$ 阶 Jordan 块组成**（超对角线上一个 $1$ 都没有）！

并且对于 $A$ 的任一特征值 $\lambda_i$，立刻锁定两条铁打的数量关系：

1. **属于 $\lambda_i$ 的所有 Jordan 块的阶数之和 $=$ $\lambda_i$ 的代数重数 $a_i$**；
2. **属于 $\lambda_i$ 的 Jordan 块的总个数 $=$ $\lambda_i$ 的几何重数 $d_1 = n - \operatorname{rank}(A - \lambda_i I)$**（因为每个块恰好贡献 $1$ 个线性无关特征向量！）。

### 2. 超对角线上的 $1$ 从哪来：不变子空间与广义特征向量链

为什么凑不齐普通特征向量时，补出来的基偏偏会在超对角线上留下 $1$？
设可逆矩阵 $P$ 把 $A$ 化成了单个 $k$ 阶块：$P^{-1}AP = J_k(\lambda) \iff AP = P J_k(\lambda)$。把 $P = (\boldsymbol{v}_1,\ \boldsymbol{v}_2,\ \dots,\ \boldsymbol{v}_k)$ 按列切开，逐列对照等式左右两边：

$$
\begin{aligned}
A\boldsymbol{v}_1 &= \lambda\boldsymbol{v}_1 & &\Longleftrightarrow & (A - \lambda I)\boldsymbol{v}_1 &= \boldsymbol{0} \quad (\boldsymbol{v}_1 \neq \boldsymbol{0}), \\
A\boldsymbol{v}_2 &= \boldsymbol{v}_1 + \lambda\boldsymbol{v}_2 & &\Longleftrightarrow & (A - \lambda I)\boldsymbol{v}_2 &= \boldsymbol{v}_1, \\
A\boldsymbol{v}_3 &= \boldsymbol{v}_2 + \lambda\boldsymbol{v}_3 & &\Longleftrightarrow & (A - \lambda I)\boldsymbol{v}_3 &= \boldsymbol{v}_2, \\
&\;\vdots & & & &\;\vdots \\
A\boldsymbol{v}_k &= \boldsymbol{v}_{k-1} + \lambda\boldsymbol{v}_k & &\Longleftrightarrow & (A - \lambda I)\boldsymbol{v}_k &= \boldsymbol{v}_{k-1}.
\end{aligned}
$$

真相大白！在这串向量构成的**不变子空间** $W = \operatorname{span}\{\boldsymbol{v}_1,\dots,\boldsymbol{v}_k\}$（满足 $A(W)\subseteq W$）里，只有排头兵 $\boldsymbol{v}_1$ 是真正的特征向量（被 $A-\lambda I$ 一步打成 $\boldsymbol{0}$）；排在后面的 $\boldsymbol{v}_2,\dots,\boldsymbol{v}_k$ 满足 $(A-\lambda I)^j\boldsymbol{v}_j = \boldsymbol{0}$ 但 $(A-\lambda I)^{j-1}\boldsymbol{v}_j \neq \boldsymbol{0}$，称为**广义特征向量**，整串向量 $(\boldsymbol{v}_1,\dots,\boldsymbol{v}_k)$ 称为一条长度为 $k$ 的 **Jordan 链（广义特征向量链）**。

算子 $(A - \lambda I)$ 就像一台**降级传送带**：把第 $k$ 级 $\boldsymbol{v}_k$ 送给 $\boldsymbol{v}_{k-1}$，把 $\boldsymbol{v}_{k-1}$ 送给 $\boldsymbol{v}_{k-2}$……最后把 $\boldsymbol{v}_1$ 送进零向量。每个后级向量 $\boldsymbol{v}_j$ 被 $A$ 作用时，除了在自己方向伸缩 $\lambda$ 倍，还会多出一个前级方向的分量 $1\cdot\boldsymbol{v}_{j-1}$——这就是超对角线上那个 $1$ 的几何真身！

**思考与小练 1**（改编自北航课件例题）：
（1）设 $6$ 阶复方阵 $A$ 的特征多项式为 $f(\lambda) = \lambda^2(\lambda + 2)(\lambda - 1)^3$，在不给更多信息时，列出 $A$ 所有可能的 Jordan 标准形（不计块的排列顺序）；
（2）设 $3$ 阶矩阵 $B = \begin{pmatrix}-1&0&1\\1&2&0\\-4&0&3\end{pmatrix}$，求 $B$ 的 Jordan 标准形。（提示：对三重及以下的重特征值，光靠代数重数与几何重数就能唯一锁死 Jordan 块！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第（1）问将每个特征值的代数重数做正整数无序拆分：$1$ 只有 $1$ 种拆法，$2 = 2$ 或 $1+1$（$2$ 种），$3 = 3$ 或 $2+1$ 或 $1+1+1$（$3$ 种），乘法原理组合即可；第（2）问算出特征值后查重特征值的几何重数 $3 - r(B - \lambda I)$ 定出块数。

**完整解答**：

（1）$A$ 的不同特征值为 $-2, 0, 1$，代数重数依次为 $1, 2, 3$：

- 属于单根 $\lambda = -2$ 的块唯一确定为 $1$ 阶块：$J_1(-2) = (-2)$；
- 属于二重根 $\lambda = 0$ 的块阶数之和为 $2$，有 **$2$ 种可能**：单个二阶块 $J_2(0) = \begin{pmatrix}0&1\\0&0\end{pmatrix}$，或两个一阶块 $\operatorname{diag}(0, 0)$；
- 属于三重根 $\lambda = 1$ 的块阶数之和为 $3$，有 **$3$ 种可能**：单个三阶块 $J_3(1) = \begin{pmatrix}1&1&0\\0&1&1\\0&0&1\end{pmatrix}$，一二阶配一一阶 $\operatorname{diag}(J_2(1), 1) = \begin{pmatrix}1&1&0\\0&1&0\\0&0&1\end{pmatrix}$，或三个一阶块 $\operatorname{diag}(1, 1, 1)$。

将三组独立组合拼成 $\operatorname{diag}(J_{(-2)}, J_{(0)}, J_{(1)})$，共有 $1 \times 2 \times 3 = 6$ 种可能的 Jordan 标准形。

（2）计算 $B$ 的特征多项式（按第 2 列展开最省力！）：

$$
\det(\lambda I - B) = \begin{vmatrix}
\lambda+1 & 0 & -1 \\
-1 & \lambda-2 & 0 \\
4 & 0 & \lambda-3
\end{vmatrix}
= (\lambda - 2)\begin{vmatrix} \lambda+1 & -1 \\ 4 & \lambda-3 \end{vmatrix}
= (\lambda - 2)(\lambda^2 - 2\lambda + 1) = (\lambda - 2)(\lambda - 1)^2.
$$

特征值为 $\lambda_1 = \lambda_2 = 1$（代数重数 $a_1 = 2$）和 $\lambda_3 = 2$（单根，对应 $1$ 阶块 $(2)$）。
检查二重根 $\lambda = 1$ 的几何重数：

$$
B - I = \begin{pmatrix}
-2 & 0 & 1 \\
1 & 1 & 0 \\
-4 & 0 & 2
\end{pmatrix}
\longrightarrow
\begin{pmatrix}
1 & 1 & 0 \\
-2 & 0 & 1 \\
0 & 0 & 0
\end{pmatrix}, \qquad r(B - I) = 2.
$$

属于 $\lambda = 1$ 的 Jordan 块个数为 $d_1 = 3 - r(B - I) = 3 - 2 = 1$ 个！阶数之和为 $2$ 且只有 $1$ 个块，只能是一个 $2$ 阶块 $J_2(1)$。故 $B$ 的 Jordan 标准形唯一（不计块序）为

$$
J = \begin{pmatrix}
1 & 1 & 0 \\
0 & 1 & 0 \\
0 & 0 & 2
\end{pmatrix}.
$$

**易错提醒**：凡是代数重数 $a_i \le 3$ 的特征值，**永远不需要算矩阵平方**！因为正整数 $3$ 的三种拆分 $3$（$1$ 个块）、$2+1$（$2$ 个块）、$1+1+1$（$3$ 个块）块数全不相同，单靠几何重数 $d_1 = n - r(A - \lambda_i I)$ 就能一锤定音！只有当 $a_i \ge 4$ 时才需要请出下一节的幂零秩序列算法。

</details>

## 二、幂零秩序列算法：快速锁定任意高阶 Jordan 块个数

### 1. 幂零块的秩衰减规律与二阶差分公式

当某个特征值 $\lambda$ 的代数重数达到 $4$、而算出来几何重数 $d_1 = n - r(A - \lambda I) = 2$（即共有 $2$ 个 Jordan 块）时，问题来了：把 $4$ 拆成 $2$ 个正整数相加，既可能是 **$3 + 1$**（即 $J_3(\lambda)\oplus J_1(\lambda)$），也可能是 **$2 + 2$**（即 $J_2(\lambda)\oplus J_2(\lambda)$）！怎么一招分出胜负？

看一个独立的 $m$ 阶幂零块 $N_m = J_m(0)$ 自乘时的秩怎么掉：

- $N_m^0 = I_m$，秩为 $m$；
- $N_m^1$ 超对角线有 $m-1$ 个 $1$，秩为 $m - 1$（掉了 $1$）；
- $N_m^2$ 的 $1$ 往右上平移到二次超对角线，剩 $m-2$ 个 $1$，秩为 $m - 2$（又掉了 $1$）；
- ……一直乘到 $N_m^m = O$，秩彻底归零，此后再乘 $N_m^{m+1}, N_m^{m+2}\dots$ 秩永远停在 $0$ 不再下降！

把整个矩阵 $A - \lambda I$ 相似变换到它的 Jordan 形 $J - \lambda I$ 看（相似不改任何次幂的秩！）：

- 属于**其他特征值 $\mu \neq \lambda$** 的块 $J_p(\mu - \lambda)$ 主对角元 $\mu - \lambda \neq 0$，**始终可逆满秩**，不管乘多少次方秩一分不掉（降幅恒为 $0$）！
- 属于**当前特征值 $\lambda$** 的某个 $m$ 阶块 $J_m(0)$，在次幂从 $k-1$ 升到 $k$ 时，**当且仅当它的阶数 $m \ge k$，它的秩才会减少 $1$**；一旦 $m < k$，它早就变成零矩阵躺平了，秩不再减少！

一句话点破天机！记秩序列 **$r_k = \operatorname{rank}\bigl((A - \lambda I)^k\bigr)$**（约定 $r_0 = \operatorname{rank}(I_n) = n$），相邻两次幂的秩降幅 $c_{\ge k} = r_{k-1} - r_k$ 恰好数出了**属于 $\lambda$ 且阶数大于等于 $k$ 的 Jordan 块总个数**：

$$
c_{\ge k} = (\text{属于 }\lambda\text{ 且阶数}\ge k\text{ 的块数}) = r_{k-1} - r_k \qquad (k = 1, 2, \dots).
$$

再把“阶数 $\ge k$ 的块数”减去“阶数 $\ge k+1$ 的块数”，就精准剥出了**属于 $\lambda$ 且阶数恰好等于 $k$ 的 Jordan 块个数 $m_k$**：

$$
m_k = c_{\ge k} - c_{\ge k+1} = r_{k-1} - 2r_k + r_{k+1} \qquad (k = 1, 2, \dots).
$$

（**直观杨表画点法**：实战时甚至不用背二阶差分符号——把每一步的秩降幅 $c_{\ge 1}, c_{\ge 2}, c_{\ge 3}, \dots$ 算出来，第 $1$ 列竖着画 $c_{\ge 1}$ 个圆点，第 $2$ 列竖着画 $c_{\ge 2}$ 个圆点，第 $3$ 列竖着画 $c_{\ge 3}$ 个圆点……画完之后**横着数每一行有几个圆点**，直接就是每一个 Jordan 块的阶数！）

### 2. 完整 $4\times 4$ 具体算例（从定块数到求过渡阵 $P$ 全流程）

求下列 $4$ 阶矩阵 $A$ 的 Jordan 标准形 $J$，并求可逆矩阵 $P$ 使得 $P^{-1}AP = J$：

$$
A = \begin{pmatrix}
1 & 1 & 0 & 0 \\
0 & 2 & 1 & 0 \\
1 & -1 & 3 & 0 \\
-1 & 1 & 0 & 2
\end{pmatrix}.
$$

**第 1 步：求特征多项式与特征值**
观察第 $4$ 列只有右下角一个非零元，按第 $4$ 列展开 $\det(\lambda I - A)$：

$$
\begin{aligned}
\det(\lambda I - A) &= (\lambda - 2)\begin{vmatrix}
\lambda - 1 & -1 & 0 \\
0 & \lambda - 2 & -1 \\
-1 & 1 & \lambda - 3
\end{vmatrix} \\[6pt]
&= (\lambda - 2)\Bigl[(\lambda - 1)\bigl((\lambda-2)(\lambda-3) + 1\bigr) - (-1)\cdot(-1)\Bigr] \\
&= (\lambda - 2)\bigl[(\lambda - 1)(\lambda^2 - 5\lambda + 7) - 1\bigr] = (\lambda - 2)(\lambda^3 - 6\lambda^2 + 12\lambda - 8) = (\lambda - 2)^4.
\end{aligned}
$$

$A$ 有唯一的四重特征值 $\lambda = 2$（代数重数 $a = 4$）。

**第 2 步：计算幂零矩阵 $N = A - 2I$ 的幂次与秩序列 $r_k$**
写出 $N = A - 2I$（约定 $r_0 = 4$）：

$$
N = A - 2I = \begin{pmatrix}
-1 & 1 & 0 & 0 \\
0 & 0 & 1 & 0 \\
1 & -1 & 1 & 0 \\
-1 & 1 & 0 & 0
\end{pmatrix}.
$$

- **算 $r_1 = r(N)$**：第 $4$ 行与第 $1$ 行相同，第 $3$ 行等于第 $2$ 行减第 $1$ 行，仅第 $1, 2$ 行线性无关，故 **$r_1 = 2$**！（此时已知共有 $c_{\ge 1} = r_0 - r_1 = 4 - 2 = 2$ 个 Jordan 块，但究竟是 $3+1$ 还是 $2+2$？继续算 $N^2$ 一锤定音！）
- **算 $r_2 = r(N^2)$**：直接做矩阵乘法

$$
N^2 = \begin{pmatrix}
-1 & 1 & 0 & 0 \\
0 & 0 & 1 & 0 \\
1 & -1 & 1 & 0 \\
-1 & 1 & 0 & 0
\end{pmatrix}
\begin{pmatrix}
-1 & 1 & 0 & 0 \\
0 & 0 & 1 & 0 \\
1 & -1 & 1 & 0 \\
-1 & 1 & 0 & 0
\end{pmatrix}
= \begin{pmatrix}
1 & -1 & 1 & 0 \\
1 & -1 & 1 & 0 \\
0 & 0 & 0 & 0 \\
1 & -1 & 1 & 0
\end{pmatrix}.
$$

三行非零行一模一样，故 **$r_2 = 1$**！（其实算到这里就已经做完了：因为只剩最后 $1$ 个阶数，必有 $r_3 = 0$，我们顺手验一下 $(1,-1,1,0)N = (-1+0+1,\ 1+0-1,\ 0-1+1,\ 0) = (0,0,0,0)$，确实 **$N^3 = O,\ r_3 = 0$**！）

**第 3 步：用秩降幅（或差分公式）读出各阶块个数**
列出秩序列：$r_0 = 4,\ r_1 = 2,\ r_2 = 1,\ r_3 = 0$。
相邻降幅依次为：

- $c_{\ge 1} = r_0 - r_1 = 4 - 2 = 2$（共 $2$ 个块）；
- $c_{\ge 2} = r_1 - r_2 = 2 - 1 = 1$（阶数 $\ge 2$ 的块有 $1$ 个）；
- $c_{\ge 3} = r_2 - r_3 = 1 - 0 = 1$（阶数 $\ge 3$ 的块有 $1$ 个）；
- $c_{\ge 4} = 0 - 0 = 0$。

代入精确块数公式：$m_1 = c_{\ge 1}-c_{\ge 2} = 2-1 = 1$ 个一阶块，$m_2 = c_{\ge 2}-c_{\ge 3} = 1-1 = 0$ 个二阶块，$m_3 = c_{\ge 3}-c_{\ge 4} = 1-0 = 1$ 个三阶块！（或者画点图：第 1 列 2 个点、第 2 列 1 个点、第 3 列 1 个点，第 1 行横数 3 个点、第 2 行横数 1 个点，即 $3 + 1$！）
故 $A$ 的 Jordan 标准形为

$$
J = \operatorname{diag}\bigl(J_3(2),\ J_1(2)\bigr) = \begin{pmatrix}
2 & 1 & 0 & 0 \\
0 & 2 & 1 & 0 \\
0 & 0 & 2 & 0 \\
0 & 0 & 0 & 2
\end{pmatrix}.
$$

**第 4 步（进阶）：怎么一步不卡壳地构造出过渡矩阵 $P = (\boldsymbol{p}_1, \boldsymbol{p}_2, \boldsymbol{p}_3, \boldsymbol{p}_4)$？**
求 Jordan 链的黄金诀窍是**“从链顶往链底顺流乘 $N$，绝不从链底往链顶硬解非齐次方程”**：

1. **找 $3$ 阶块的链顶 $\boldsymbol{p}_3$**：要求 $\boldsymbol{p}_3 \in \ker(N^3)$ 但 **$N^2\boldsymbol{p}_3 \neq \boldsymbol{0}$**！看上面的 $N^2$，它的第 $3$ 列是 $(1,1,0,1)^T \neq \boldsymbol{0}$，所以直接取标准基向量 **$\boldsymbol{p}_3 = (0, 0, 1, 0)^T$**！
2. **顺流左乘 $N$ 自动吐出 $\boldsymbol{p}_2$ 与 $\boldsymbol{p}_1$**：
   - $\boldsymbol{p}_2 = N\boldsymbol{p}_3 = N$ 的第 $3$ 列 $= (0, 1, 1, 0)^T$；
   - $\boldsymbol{p}_1 = N\boldsymbol{p}_2 = N^2\boldsymbol{p}_3 = N^2$ 的第 $3$ 列 $= (1, 1, 0, 1)^T$（且 $N\boldsymbol{p}_1 = N^3\boldsymbol{p}_3 = \boldsymbol{0}$，自动是真特征向量！）。
3. **补齐独立 $1$ 阶块的特征向量 $\boldsymbol{p}_4$**：在 $\ker(N)$（由 $-x_1+x_2=0,\ x_3=0$ 解得基为 $(1,1,0,0)^T$ 和 $(0,0,0,1)^T$）里挑一个与排头兵 $\boldsymbol{p}_1 = (1,1,0,1)^T$ 线性无关的特征向量，直接取 **$\boldsymbol{p}_4 = (0, 0, 0, 1)^T$**！

拼在一起检验行列式：

$$
P = (\boldsymbol{p}_1,\ \boldsymbol{p}_2,\ \boldsymbol{p}_3,\ \boldsymbol{p}_4) = \begin{pmatrix}
1 & 0 & 0 & 0 \\
1 & 1 & 0 & 0 \\
0 & 1 & 1 & 0 \\
1 & 0 & 0 & 1
\end{pmatrix}, \qquad \det(P) = 1 \neq 0,
$$

满秩可逆，且由构造天然满足 $AP = PJ \iff P^{-1}AP = J$！你看“从高次幂非零列倒推链顶”有多丝滑，连一个方程组都不用硬解。

## 三、最小多项式与不可对角化矩阵的高次幂

有了 Jordan 标准形，第 8 讲末尾的最小多项式和不可对角化矩阵函数计算全都被打通了：

### 1. 最小多项式重数等于最大 Jordan 块阶数

对每个不同特征值 $\lambda_i$，要让 $(\lambda - \lambda_i)^r$ 把所有属于 $\lambda_i$ 的 Jordan 块全都归零，指数 $r$ 必须也只需达到其中**最大那个 Jordan 块的阶数** $k_{\max}(\lambda_i)$！因此

$$
m_A(\lambda) = \prod_{i=1}^s (\lambda - \lambda_i)^{k_{\max}(\lambda_i)}.
$$

例如上面 $4\times 4$ 算例中，$A$ 的特征多项式是 $(\lambda-2)^4$，而属于 $2$ 的块是 $3$ 阶与 $1$ 阶，最大块阶数为 $3$，故其最小多项式直接读出为 $m_A(\lambda) = (\lambda - 2)^3$！

### 2. Jordan 块的高次幂公式

把 $k$ 阶 Jordan 块拆成可交换的对角阵加幂零阵 $J_k(\lambda) = \lambda I_k + N_k$（其中 $N_k^k = O$），二项式展开在 $j = k-1$ 处自动截断：

$$
J_k(\lambda)^m = \sum_{j=0}^{\min(m, k-1)} \binom{m}{j} \lambda^{m-j} N_k^j = \begin{pmatrix}
\lambda^m & \binom{m}{1}\lambda^{m-1} & \binom{m}{2}\lambda^{m-2} & \cdots & \binom{m}{k-1}\lambda^{m-k+1} \\
0 & \lambda^m & \binom{m}{1}\lambda^{m-1} & \cdots & \binom{m}{k-2}\lambda^{m-k+2} \\
\vdots & \ddots & \ddots & \ddots & \vdots \\
0 & \cdots & 0 & \lambda^m & \binom{m}{1}\lambda^{m-1} \\
0 & \cdots & \cdots & 0 & \lambda^m
\end{pmatrix},
$$

其中当 $m < j$ 时组合数 $\binom{m}{j}$ 取 $0$。再乘回 $A^m = P J^m P^{-1}$，任何不可对角化矩阵的任意高次幂都能精确写出闭式解。

**思考与小练 2**：设 $5$ 阶复矩阵 $A$ 满足 $(A - 3I)^5 = O$（即唯一特征值为 $\lambda = 3$，代数重数为 $5$），且测得秩序列为 $\operatorname{rank}(A - 3I) = 2$，$\operatorname{rank}((A - 3I)^2) = 0$。求 $A$ 的 Jordan 标准形与最小多项式 $m_A(\lambda)$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：列出 $r_0 = 5,\ r_1 = 2,\ r_2 = 0,\ r_3 = 0$，计算相邻差值 $c_{\ge k} = r_{k-1} - r_k$，用二阶差分或画点图一秒读出块大小。

**完整解答**：

由题设列出关于 $\lambda = 3$ 的秩序列：$r_0 = 5,\ r_1 = 2,\ r_2 = 0,\ r_3 = 0$。
计算各阶块数：

- $c_{\ge 1} = r_0 - r_1 = 5 - 2 = 3$（共有 $3$ 个 Jordan 块）；
- $c_{\ge 2} = r_1 - r_2 = 2 - 0 = 2$（阶数 $\ge 2$ 的块有 $2$ 个）；
- $c_{\ge 3} = r_2 - r_3 = 0 - 0 = 0$（没有 $3$ 阶及以上的块！）。

作差得精确块数：$m_1 = c_{\ge 1} - c_{\ge 2} = 3 - 2 = 1$ 个一阶块；$m_2 = c_{\ge 2} - c_{\ge 3} = 2 - 0 = 2$ 个二阶块（检验总阶数：$2 + 2 + 1 = 5$，完全吻合！）。
故 $A$ 的 Jordan 标准形（不计块序）为

$$
J = \operatorname{diag}\bigl(J_2(3),\ J_2(3),\ J_1(3)\bigr) = \begin{pmatrix}
3 & 1 & 0 & 0 & 0 \\
0 & 3 & 0 & 0 & 0 \\
0 & 0 & 3 & 1 & 0 \\
0 & 0 & 0 & 3 & 0 \\
0 & 0 & 0 & 0 & 3
\end{pmatrix},
$$

最大 Jordan 块的阶数为 $2$，故最小多项式为 $m_A(\lambda) = (\lambda - 3)^2$（事实上题设 $\operatorname{rank}((A-3I)^2)=0$ 直接告诉了 $(A-3I)^2 = O$ 且 $A-3I \neq O$，与公式完全印证！）。

**易错提醒**：算完 $m_1, m_2, \dots$ 后，第一件事永远是验算 $\sum k \cdot m_k$ 是否等于该特征值的代数重数 $a_i$，以及 $\sum m_k$ 是否等于几何重数 $n - r_1$。

</details>

**思考与小练 3**：已知 $2$ 阶矩阵 $A = \begin{pmatrix} 1 & -1 \\ 2 & -2 \end{pmatrix}$（2024 秋期末填空第 6 题）与不可对角化 $2$ 阶矩阵 $B = \begin{pmatrix} 3 & 1 \\ -1 & 1 \end{pmatrix}$，分别求 $A^{2025}$ 与 $B^n$（$n \ge 1$）。（提示：先看秩或特征值判断谁能用第 6 讲秩一法秒杀、谁需要走本讲 Jordan 块链！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：对 $A$，一眼看到第 2 行是第 1 行的 $2$ 倍，$r(A) = 1$，直接用第 6 讲秩一矩阵结合律一秒写出；对 $B$，$\operatorname{tr}(B)=4,\ \det(B)=4$，特征方程 $(\lambda-2)^2=0$ 有二重根 $2$ 且 $B\neq 2I$，不可对角化，既可求 Jordan 过渡阵 $P$，也可用 $(B - 2I)^2 = O$ 直接二项式截断秒杀！

**完整解答**：

**（1）计算 $A^{2025}$**：

因 $r(A) = 1$，拆为列乘行 $A = \begin{pmatrix}1\\2\end{pmatrix}(1, -1)$，标量迹 $c = \operatorname{tr}(A) = 1 + (-2) = -1$。于是

$$
A^2 = (-1)A = -A \implies A^{2025} = (-1)^{2024} A = A = \begin{pmatrix} 1 & -1 \\ 2 & -2 \end{pmatrix}.
$$

**（2）计算不可对角化矩阵 $B^n$（展示幂零分裂法与 Jordan 链法双解互验）**：

特征多项式 $\det(\lambda I - B) = (\lambda-3)(\lambda-1) + 1 = \lambda^2 - 4\lambda + 4 = (\lambda - 2)^2$，唯一二重特征值为 $\lambda = 2$。
**快解（Cayley-Hamilton / 幂零分裂法）**：由 Cayley-Hamilton 定理（或直接观察 $N = B - 2I = \begin{pmatrix}1&1\\-1&-1\end{pmatrix}$），必有 **$N^2 = (B - 2I)^2 = O$**！将 $B = 2I + N$ 二项式展开，第二项之后全为 $O$：

$$
B^n = (2I + N)^n = 2^n I + n 2^{n-1} N = \begin{pmatrix}2^n & 0 \\ 0 & 2^n\end{pmatrix} + n2^{n-1}\begin{pmatrix}1 & 1 \\ -1 & -1\end{pmatrix} = 2^{n-1}\begin{pmatrix} 2 + n & n \\ -n & 2 - n \end{pmatrix}.
$$

**标准 Jordan 链构造验证**：取链顶 $\boldsymbol{p}_2 = (1, 0)^T$，顺流左乘 $N$ 得特征向量 $\boldsymbol{p}_1 = N\boldsymbol{p}_2 = (1, -1)^T \neq \boldsymbol{0}$，则 $P = (\boldsymbol{p}_1, \boldsymbol{p}_2) = \begin{pmatrix}1&1\\-1&0\end{pmatrix}$，$P^{-1} = \begin{pmatrix}0&-1\\1&1\end{pmatrix}$，满足 $P^{-1}BP = J_2(2) = \begin{pmatrix}2&1\\0&2\end{pmatrix}$。从而

$$
B^n = P \begin{pmatrix}2^n & n2^{n-1}\\0 & 2^n\end{pmatrix} P^{-1} = \begin{pmatrix}1&1\\-1&0\end{pmatrix}\begin{pmatrix}2^n & n2^{n-1}\\0 & 2^n\end{pmatrix}\begin{pmatrix}0&-1\\1&1\end{pmatrix} = 2^{n-1}\begin{pmatrix} 2 + n & n \\ -n & 2 - n \end{pmatrix},
$$

两种方法分毫不差！（代入 $n=1$ 验算得 $\begin{pmatrix}3&1\\-1&1\end{pmatrix} = B$，满分锁定。）

**易错提醒**：对具有单一重特征值 $\lambda_0$ 的矩阵（即特征多项式为 $(\lambda - \lambda_0)^n$），甚至不用求过渡矩阵 $P$，直接令 $N = A - \lambda_0 I$（必有 $N^n = O$），用 $A^m = (\lambda_0 I + N)^m$ 展开两三项就能直接算出 $A^m$！

</details>
