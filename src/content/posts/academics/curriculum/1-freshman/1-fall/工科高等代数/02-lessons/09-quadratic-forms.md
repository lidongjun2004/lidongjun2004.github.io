---
title: "第 9 讲 · 二次型、合同与正定性"
description: "将二次型写成实对称矩阵，辨析合同变换与相似变换的本质差异，掌握配方法（含缺平方项平方差换元）、正交变换法、惯性定理及正定矩阵五大等价判据。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

回到第 1 讲末尾留下的悬念：如果给你一个标准方程 $5y_1^2 + 2y_2^2 = 1$，你一眼认出它是长短轴沿着坐标轴的椭圆；但如果把这只椭圆逆时针歪转一个角度，展开成 $3x_1^2 + 4x_1x_2 + 3x_2^2 = 1$，讨厌的交叉乘积项 $4x_1x_2$ 立刻让你看不出它是椭圆、双曲线还是两条平行线。

在 $n$ 个变量下，这种**每一项总次数都恰好为 $2$ 的齐次多项式**就称为 **$n$ 元二次型**。这一讲只干两件事：第一，怎么通过可逆换元（尤其是旋转坐标轴的正交变换）把所有交叉项全部消干净，露出纯净的平方和**标准形**；第二，怎么不画图就判断一个二次型是不是除了原点之外在四面八方全都严格大于零（**正定性**，这也是多元微积分极小值二阶判别与凸优化海森矩阵的核心工具）。

## 一、二次型的实对称矩阵表示与矩阵合同（相合）

### 1. 交叉项系数平分写实对称矩阵

任给一个实二次型 $f(x_1,x_2,\dots,x_n)$，规定**必须将它唯一写成实对称矩阵 $A$（$A^T = A$）的二次乘积形式** $f(\boldsymbol{x}) = \boldsymbol{x}^T A \boldsymbol{x}$：

- **平方项 $x_i^2$ 的系数**：原封不动填在主对角线 $a_{ii}$ 上；
- **交叉项 $x_i x_j\ (i < j)$ 的系数**：**对半平分（除以 $2$）**后对称填在 $a_{ij}$ 和 $a_{ji}$ 两个位置上！

例如 $f(x_1,x_2,x_3) = x_1^2 + 5x_3^2 + 2tx_1x_2 - 2x_1x_3 + 4x_2x_3$（2024 秋期末填空题），注意缺少 $x_2^2$ 故 $a_{22}=0$？题干若给 $+x_2^2$ 则 $a_{22}=1$，按上面的式子（缺 $x_2^2$ 时 $a_{22}=0$）写出：

$$
f(\boldsymbol{x}) = \begin{pmatrix}x_1 & x_2 & x_3\end{pmatrix}
\begin{pmatrix}
1 & t & -1 \\
t & 0 & 2 \\
-1 & 2 & 5
\end{pmatrix}
\begin{pmatrix}x_1 \\ x_2 \\ x_3\end{pmatrix}.
$$

**二次型的秩**直接定义为它对应实对称矩阵 $A$ 的秩 $r(A)$。

### 2. 可逆线性替换与合同（相合）及相似对比

为了消去交叉项，我们做一次**可逆线性替换**（非退化线性替换）$\boldsymbol{x} = C\boldsymbol{y}$，其中 **$C$ 是 $n$ 阶可逆矩阵**。代入二次型，用转置穿脱衣法则展开：

$$
f(\boldsymbol{x}) = (C\boldsymbol{y})^T A (C\boldsymbol{y}) = \boldsymbol{y}^T (C^T A C) \boldsymbol{y}.
$$

看到了吗？线性变换换基时矩阵变成 $P^{-1}AP$（相似），而二次型换元时，左边的转置把 $C$ 变成了 **$C^T$ 而不是 $C^{-1}$**，新二次型的矩阵变成了 $B = C^T A C$！

据此定义：对两个 $n$ 阶方阵 $A, B$，若存在**可逆矩阵 $C$** 使得 **$B = C^T A C$**，就称 $A$ 与 $B$ **合同**（北航试卷常译作**相合**，记作 $A \simeq B$）。

- 合同也是等价关系（反身、对称、传递）；
- 因为 $C$ 可逆，合同**保持矩阵的秩**（$r(C^TAC) = r(A)$），也**保持对称性与反对称性**（$(C^TAC)^T = C^TA^TC$，故对称阵只能与对称阵相合，反对称阵只能与反对称阵相合！）；
- **对比等价、相似与合同的强弱关系**：
  - $A$ 与 $B$ 相似（$P^{-1}AP=B$）$\implies$ 必等价（同秩），但**不一定相合**！（反例：非对称阵 $B=\begin{pmatrix}1&4\\1&1\end{pmatrix}$ 与实对称阵 $A=\begin{pmatrix}1&2\\2&1\end{pmatrix}$ 特征值都是 $3,-1$ 故相似，但 $B$ 不对称，绝不可能与对称阵 $A$ 相合！2024 秋期末选择第 7 题原题！**但若限定 $A,B$ 均为实对称矩阵，则 $A,B$ 相似 $\implies$ 特征值相同 $\implies$ 正负特征值个数相同 $\implies$ 必相合！**反之相合不一定相似，因为 $\operatorname{diag}(1,1)$ 与 $\operatorname{diag}(2,2)$ 相合但特征值不同不相似！）
  - 只有当过渡矩阵是**正交矩阵 $Q$**（满足 $Q^T = Q^{-1}$）时，$Q^TAQ = Q^{-1}AQ$ **同时既是相似变换又是合同变换**！

**思考与小练 1**（2024 秋期末选择第 8 题原题）：设三元二次型 $f(x_1,x_2,x_3)$ 在正交变换 $\boldsymbol{x} = P\boldsymbol{y}$ 下的标准形为 $y_1^2 + y_2^2 - 2y_3^2$，其中正交矩阵 $P = (\boldsymbol{\alpha}_1,\ \boldsymbol{\alpha}_2,\ \boldsymbol{\alpha}_3)$。若令矩阵 $Q = (-\boldsymbol{\alpha}_3,\ \boldsymbol{\alpha}_1,\ \boldsymbol{\alpha}_2)$，求 $f(x_1,x_2,x_3)$ 在正交变换 $\boldsymbol{x} = Q\boldsymbol{y}$ 下的标准形。（提示：注意负号是乘在向量 $-\boldsymbol{\alpha}_3$ 上，不是乘在特征值上！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：由 $P^TAP = \operatorname{diag}(1, 1, -2)$ 读出三个列向量各自对应的特征值；将特征向量乘以 $-1$ 仍是**原特征值**的单位特征向量，标准形的系数只随列的排列位置搬家，绝不变号！

**完整解答**：

已知正交矩阵 $P = (\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3)$ 使得 $P^TAP = \operatorname{diag}(1, 1, -2)$，即 $A\boldsymbol{\alpha}_1 = 1\boldsymbol{\alpha}_1,\ A\boldsymbol{\alpha}_2 = 1\boldsymbol{\alpha}_2,\ A\boldsymbol{\alpha}_3 = -2\boldsymbol{\alpha}_3$。

对于新矩阵 $Q = (-\boldsymbol{\alpha}_3,\ \boldsymbol{\alpha}_1,\ \boldsymbol{\alpha}_2)$：

- 它的三个列向量依然两两正交且模长均为 $1$，故 $Q$ 仍是正交矩阵；
- 第 1 列 $-\boldsymbol{\alpha}_3$ 满足 $A(-\boldsymbol{\alpha}_3) = -(A\boldsymbol{\alpha}_3) = -(-2\boldsymbol{\alpha}_3) = (-2)(-\boldsymbol{\alpha}_3)$，**对应的特征值依然是 $-2$**（不是 $+2$！）；
- 第 2, 3 列 $\boldsymbol{\alpha}_1, \boldsymbol{\alpha}_2$ 对应的特征值依次为 $1, 1$。

因此 $Q^TAQ = \operatorname{diag}(-2, 1, 1)$，在 $\boldsymbol{x} = Q\boldsymbol{y}$ 下的标准形为 **$-2y_1^2 + y_2^2 + y_3^2$**。

**易错提醒**：惯性定理早就给这道题上了铁锁：无论你怎么换可逆矩阵，正平方项必须还是 $2$ 个、负平方项必须还是 $1$ 个；而且正交变换还保特征值不变，三个系数永远只能是 $\{-2, 1, 1\}$ 的重排，凡是冒出 $+2y_1^2$ 或两个负号的干扰项一秒全排除！

</details>

## 二、化二次型为标准形的两种主力算法

把二次型化为只含平方项的**标准形** $d_1y_1^2 + d_2y_2^2 + \cdots + d_ny_n^2$（即找可逆阵 $C$ 使 $C^TAC$ 为对角阵），考场上按题目要求选工具：**题目要求“用正交变换”就走特征值路线；题目只要求“化为标准形/规范形或判正负惯性指数”就优先用拉格朗日配方法，快三倍**！

### 1. 正交变换法 $\boldsymbol{x} = Q\boldsymbol{y}$

完全等同于第 8 讲的实对称矩阵正交对角化：求出 $A$ 的特征值 $\lambda_1,\dots,\lambda_n$，求出两两正交的单位特征向量拼成正交矩阵 $Q = (\boldsymbol{q}_1,\dots,\boldsymbol{q}_n)$，令 $\boldsymbol{x} = Q\boldsymbol{y}$，则标准形直接就是

$$
f = \lambda_1 y_1^2 + \lambda_2 y_2^2 + \cdots + \lambda_n y_n^2.
$$

### 2. 拉格朗日配方法（含“缺平方项平方差换元”绝活）

配方法不求特征值，直接做初中配方，但必须遵守严谨的递推纪律，分两种情形：

- **情形 A：式子中含有非零平方项（不妨设 $a_{11} \neq 0$）**

**纪律：第一刀必须把式子里所有含 $x_1$ 的项一网打尽，全部塞进同一个完全平方式里！**这样减掉多出来的尾巴之后，余式里就再也没有 $x_1$ 的踪影了，规模严格降为 $n-1$ 元二次型，绝不会出现“配完后面前面又冒出 $x_1$”的死循环！
例如 $f = x_1^2 + 2x_2^2 + 5x_3^2 + 2x_1x_2 - 2x_1x_3 + 4x_2x_3$：

  1. 先拢紧所有含 $x_1$ 的项：$x_1^2 + 2x_1(x_2 - x_3) = (x_1 + x_2 - x_3)^2 - (x_2 - x_3)^2$；
  2. 代回原式合并剩下的 $x_2,x_3$ 项：

     $$
     f = (x_1 + x_2 - x_3)^2 + (2x_2^2 + 5x_3^2 + 4x_2x_3) - (x_2^2 - 2x_2x_3 + x_3^2) = (x_1 + x_2 - x_3)^2 + x_2^2 + 6x_2x_3 + 4x_3^2;
     $$

  3. 再拢紧所有含 $x_2$ 的项：$x_2^2 + 6x_2x_3 + 4x_3^2 = (x_2 + 3x_3)^2 - 5x_3^2$；
  4. 大功告成：$f = (x_1 + x_2 - x_3)^2 + (x_2 + 3x_3)^2 - 5x_3^2 = y_1^2 + y_2^2 - 5y_3^2$！
  如果需要交出可逆变换 $\boldsymbol{x} = C\boldsymbol{y}$，只需把 $\begin{cases}y_1 = x_1+x_2-x_3 \\ y_2 = x_2+3x_3 \\ y_3 = x_3\end{cases}$ 自下而上回代反解出 $\begin{cases}x_1 = y_1 - y_2 + 4y_3 \\ x_2 = y_2 - 3y_3 \\ x_3 = y_3\end{cases}$，直接写出上三角可逆阵 $C = \begin{pmatrix}1&-1&4\\0&1&-3\\0&0&1\end{pmatrix}$（主对角线全是 $1$，$\det(C)=1\neq 0$ 天然可逆！）。

- **情形 B：式子里一个平方项都没有，全是交叉项！（必会平方差造平方换元）**

比如给你 $f(x_1,x_2,x_3) = 2x_1x_2 + 2x_1x_3 - 6x_2x_3$，主对角元全是 $0$，第一刀没法配方怎么办？
挑第一项交叉项 $x_1x_2$，用**平方差公式 $(z_1+z_2)(z_1-z_2) = z_1^2 - z_2^2$** 先做一次预备换元：

$$
\begin{cases}
x_1 = z_1 + z_2, \\
x_2 = z_1 - z_2, \\
x_3 = z_3
\end{cases}
\qquad \text{即 } \boldsymbol{x} = C_1\boldsymbol{z},\quad C_1 = \begin{pmatrix} 1 & 1 & 0 \\ 1 & -1 & 0 \\ 0 & 0 & 1 \end{pmatrix}\ (\det C_1 = -2 \neq 0).
$$

代进原式，平方项瞬间无中生有冒出来了：

$$
\begin{aligned}
f &= 2(z_1+z_2)(z_1-z_2) + 2(z_1+z_2)z_3 - 6(z_1-z_2)z_3 \\
&= 2z_1^2 - 2z_2^2 - 4z_1z_3 + 8z_2z_3 \\
&= 2(z_1 - z_3)^2 - 2z_3^2 - 2(z_2 - 2z_3)^2 + 8z_3^2 \\
&= 2(z_1 - z_3)^2 - 2(z_2 - 2z_3)^2 + 6z_3^2!
\end{aligned}
$$

再令 $\begin{cases}y_1 = z_1 - z_3 \\ y_2 = z_2 - 2z_3 \\ y_3 = z_3\end{cases}$（反解为 $\boldsymbol{z} = C_2\boldsymbol{y} = \begin{pmatrix}1&0&1\\0&1&2\\0&0&1\end{pmatrix}\boldsymbol{y}$），就化成了标准形 $f = 2y_1^2 - 2y_2^2 + 6y_3^2$，总的可逆变换矩阵直接是两步矩阵相乘：$\boldsymbol{x} = C_1C_2\boldsymbol{y} = \begin{pmatrix}1&1&3\\1&-1&-1\\0&0&1\end{pmatrix}\boldsymbol{y}$！

（注：此外还可用**初等合同变换法**：对竖排分块阵 $\begin{pmatrix}A\\I\end{pmatrix}$ 每做一次列变换紧跟同一次行变换，但考场上多项式配方法写起来更直观、更省篇幅。）

**思考与小练 2**（2023 秋期末大题第六题第 2 问原题）：已知三元二次型

$$
f(\boldsymbol{x}) = ax_1^2 + 4ax_2^2 + ax_3^2 - 4x_1x_2 - 8x_1x_3 - 4x_2x_3
$$

经正交变换 $\boldsymbol{x} = Q\boldsymbol{y}$ 化为标准形 $g(\boldsymbol{y}) = 5y_1^2 + 5y_2^2 - 4y_3^2$。
（1）求参数 $a$ 的值；
（2）求正交矩阵 $Q$。（提示：正交变换同时是相似变换，保持矩阵的迹 $\operatorname{tr}(A)$ 不变，第 1 问一行加法秒出 $a$！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：写出实对称矩阵 $A$（交叉项系数 $-4, -8, -4$ 切记除以 $2$ 得 $-2, -4, -2$！）；由正交相似 $Q^TAQ = \operatorname{diag}(5,5,-4)$ 知 $A$ 的特征值就是 $5, 5, -4$，利用 $\operatorname{tr}(A) = 5+5-4=6$ 秒出 $a=1$，再求各特征向量正交单位化拼出 $Q$。

**完整解答**：

（1）二次型对应的实对称矩阵为

$$
A = \begin{pmatrix}
a & -2 & -4 \\
-2 & 4a & -2 \\
-4 & -2 & a
\end{pmatrix}.
$$

因为正交变换满足 $Q^{-1}AQ = Q^TAQ = \Lambda = \operatorname{diag}(5, 5, -4)$，相似矩阵的迹相等：

$$
\operatorname{tr}(A) = \operatorname{tr}(\Lambda) \implies a + 4a + a = 5 + 5 + (-4) \implies 6a = 6 \implies a = 1.
$$

（顺手验一下 $a=1$ 时 $5I - A = \begin{pmatrix}4&2&4\\2&1&2\\4&2&4\end{pmatrix}$ 秩确为 $1 = 3-2$，双重保险确认 $a=1$ 无误！）

（2）将 $a = 1$ 代入求特征向量并正交单位化：

- **对二重特征值 $\lambda_1 = \lambda_2 = 5$**：$(5I - A)\boldsymbol{x} = \boldsymbol{0}$ 同解于单个方程 $2x_1 + x_2 + 2x_3 = 0$。
  直接用“肉眼凑正交法”取两个本身就已经正交的基础解系向量：先令 $x_2=0$ 取 $\boldsymbol{p}_1 = (1, 0, -1)^T$；再设 $\boldsymbol{p}_2 = (x_1, x_2, x_3)^T$ 同时满足 $\boldsymbol{p}_1^T\boldsymbol{p}_2 = x_1 - x_3 = 0$（即 $x_1 = x_3 = 1$）与 $2x_1+x_2+2x_3=0$（即 $x_2 = -4$），直接得到正交向量 $\boldsymbol{p}_2 = (1, -4, 1)^T$！（心算点积 $1+0-1=0$，省去施密特分数运算！）
  分别单位化：

$$
\boldsymbol{q}_1 = \frac{1}{\sqrt{2}}\begin{pmatrix}1\\0\\-1\end{pmatrix}, \qquad \boldsymbol{q}_2 = \frac{1}{\sqrt{18}}\begin{pmatrix}1\\-4\\1\end{pmatrix} = \frac{1}{3\sqrt{2}}\begin{pmatrix}1\\-4\\1\end{pmatrix}.
$$

- **对单特征值 $\lambda_3 = -4$**：它必同时垂直于 $\boldsymbol{p}_1$ 和 $\boldsymbol{p}_2$，也就是刚才平面方程 $2x_1+x_2+2x_3=0$ 的**法向量** $\boldsymbol{p}_3 = (2, 1, 2)^T$！（代回 $A(2,1,2)^T = (2-2-8,\ -4+4-4,\ -8-2+2)^T = (-8,-4,-8)^T = -4(2,1,2)^T$，一秒验证连方程组都不用解！）
  单位化（$\lVert\boldsymbol{p}_3\rVert = \sqrt{4+1+4} = 3$）得 $\boldsymbol{q}_3 = \dfrac{1}{3}(2, 1, 2)^T$。

按标准形 $5y_1^2 + 5y_2^2 - 4y_3^2$ 的系数顺序 $(5, 5, -4)$ 排成正交矩阵：

$$
Q = (\boldsymbol{q}_1,\ \boldsymbol{q}_2,\ \boldsymbol{q}_3) = \begin{pmatrix}
\frac{1}{\sqrt{2}} & \frac{1}{3\sqrt{2}} & \frac{2}{3} \\[4pt]
0 & -\frac{4}{3\sqrt{2}} & \frac{1}{3} \\[4pt]
-\frac{1}{\sqrt{2}} & \frac{1}{3\sqrt{2}} & \frac{2}{3}
\end{pmatrix}.
$$

**易错提醒**：体会一下上面两招实战提速有多快：① 对三阶实对称阵二重特征值解出单个方程 $cx_1+dx_2+ex_3=0$ 时，**它的法向量 $(c,d,e)^T$ 必然直接就是第三个单特征值的特征向量**！② 在平面 $cx_1+dx_2+ex_3=0$ 内联立垂直条件直接凑正交整向量，整道大题不出一滴汗就做完了。

</details>

## 三、惯性定理、规范形与正定二次型五大判据

### 1. 惯性定理与规范形

用配方法化标准形和用正交变换化标准形，算出来的平方项系数具体数值往往不一样。但**西尔维斯特惯性定理**指出：无论采用哪种实可逆线性替换将实二次型化为标准形 $d_1y_1^2 + \cdots + d_ry_r^2$，其中**正系数的个数 $p$（正惯性指数，也等于 $A$ 的正特征值个数）**和**负系数的个数 $q$（负惯性指数，也等于 $A$ 的负特征值个数）**永远唯一不变！

其中 $p + q = r(A)$ 为秩，$s = p - q$ 称为**符号差**。如果继续对变量做非零缩放 $y_i = \frac{1}{\sqrt{|d_i|}}z_i$，每个实二次型都唯一合同于它的**实规范形**：

$$
f = z_1^2 + \cdots + z_p^2 - z_{p+1}^2 - \cdots - z_{p+q}^2.
$$

从而得到实对称矩阵的**合同完全判据**：**两个同阶实对称矩阵合同 $\iff$ 它们的正惯性指数相等且负惯性指数相等（等价于秩相等且正特征值个数相等）**！（注意在复数域上 $-1 = i^2$ 也能收进平方里，复规范形只由秩 $r$ 唯一决定。）

### 2. 正定二次型与正定矩阵：五大充要等价判据

如果实二次型 $f(\boldsymbol{x}) = \boldsymbol{x}^T A \boldsymbol{x}$（$A^T = A$）对**任意非零实列向量 $\boldsymbol{x} \neq \boldsymbol{0}$** 恒有 **$\boldsymbol{x}^T A \boldsymbol{x} > 0$**，就称 $f$ 为**正定二次型**，实对称阵 $A$ 为**正定矩阵**。（类似地：恒 $< 0$ 称负定；恒 $\ge 0$ 称半正定。）

以下**五大充要条件**构成了期末压轴证明题与含参计算题的武器库，每一条都有专属主战场：

1. **定义判据**：对一切 $\boldsymbol{x}\in\mathbb{R}^n,\ \boldsymbol{x}\neq\boldsymbol{0}$，恒有 $\boldsymbol{x}^TA\boldsymbol{x} > 0$。
   - **主战场**：证抽象组合矩阵正定！例如证两个正定阵之和 $A+B$ 正定（$\boldsymbol{x}^T(A+B)\boldsymbol{x} = \boldsymbol{x}^TA\boldsymbol{x} + \boldsymbol{x}^TB\boldsymbol{x} > 0$）；证当 $C_{n\times m}$ **列满秩**（保证 $\boldsymbol{y}\neq\boldsymbol{0}\implies C\boldsymbol{y}\neq\boldsymbol{0}$！）且 $A$ 正定时 $C^TAC$ 正定；证 $I + \boldsymbol{\alpha}\boldsymbol{\alpha}^T$ 正定（$\boldsymbol{x}^T(I+\boldsymbol{\alpha}\boldsymbol{\alpha}^T)\boldsymbol{x} = \lVert\boldsymbol{x}\rVert^2 + (\boldsymbol{\alpha}^T\boldsymbol{x})^2 > 0$，2023 秋期末压轴证明题！）。
2. **特征值判据**：实对称阵 $A$ 的**全部 $n$ 个特征值都严格大于零**（$\lambda_1,\dots,\lambda_n > 0$）。
   - **主战场**：证矩阵函数与移位正定！例如 $A$ 正定 $\implies A^{-1}, A^*, A^k$ 均正定（特征值分别为 $\lambda_i^{-1}, |A|/\lambda_i, \lambda_i^k > 0$ 且均实对称）；证对任意实对称阵 $A$，当实数 $t > \max(-\lambda_i)$ 充分大时 $tI + A$ 必正定（特征值 $t + \lambda_i > 0$，2022 期末压轴题！）。
3. **惯性 / 合同单位阵判据**：正惯性指数 $p = n$，即 **$A$ 与单位矩阵 $I$ 合同**（存在可逆阵 $P$ 使 $P^TAP = I$）。
4. **可逆平方分解判据**：存在**可逆实矩阵 $C$** 使得 **$A = C^T C$**（进一层的升级版：**存在唯一的正定矩阵 $S$ 使得 $A = S^2$**！证法：由 $A = Q\Lambda Q^T$ 取 $S = Q\sqrt{\Lambda}Q^T$，显然 $S^T=S$、特征值 $\sqrt{\lambda_i}>0$ 故 $S$ 正定且 $S^2 = A$！）。
   - **主战场**：分析两个正定矩阵乘积 **$AB$**！（高频双坑：若 $A,B$ 都正定，**$AB$ 一般不是正定阵**，因为 $(AB)^T = BA \neq AB$ 连对称性都没保住！**当且仅当 $AB = BA$ 时 $AB$ 才正定**。但即便不可交换，$AB$ **一定可逆**，且将 $A$ 拆成 $C^TC$ 后有 $AB = C^TCB \sim (C^T)^{-1}(C^TCB)C^T = CBC^T$，而 $CBC^T$ 合同于正定阵 $B$ 故正定，从而 **$AB$ 的所有特征值必全为正实数且 $AB$ 可相似对角化**！2021、2024 期末均考到此结论！）
5. **Sylvester 顺序主子式判据（具体含参矩阵计算题唯一首选！）**：$A$ 左上角从 $1$ 阶到 $n$ 阶的 **$n$ 个顺序主子式全部严格大于零**：

$$
\Delta_1 = a_{11} > 0, \quad \Delta_2 = \begin{vmatrix} a_{11} & a_{12} \\ a_{21} & a_{22} \end{vmatrix} > 0, \quad \dots, \quad \Delta_n = \det(A) > 0.
$$

最后补两条秒杀必要条件与负定判据：

- **正定必要条件**：若 $A$ 正定，则**主对角线上所有元素必大于零（$a_{ii} = \boldsymbol{e}_i^TA\boldsymbol{e}_i > 0$）**，且所有主子式（不限于顺序主子式）均大于零，特别地 $\det(A) > 0$。（但注意：单独 $|A|>0$ 或单独 $a_{ii}>0$ 都不够充分！例如 $\operatorname{diag}(-1,-1)$ 行列式为 $+1>0$ 却是负定阵；$\begin{pmatrix}1&2\\2&1\end{pmatrix}$ 主对角全为 $1>0$ 但 $\Delta_2 = -3 < 0$ 不正定！另外 2021 期末判断第 10 题大坑：“所有 $k$ 阶子式（含非主子式！）都大于零”也**不是**正定充要条件，单位阵 $I_2$ 的非主子式 $a_{12}=0$ 就不大于零！必须是**顺序主子式**或**全部主子式**！）
- **负定矩阵的顺序主子式判据**：$A$ 负定 $\iff -A$ 正定 $\iff$ 奇数阶顺序主子式小于零、偶数阶顺序主子式大于零，即 $(-1)^k \Delta_k > 0\ (k=1,2,\dots,n)$。

**思考与小练 3**（融合 2024 秋期末填空第 5 题与第七大题 10 分压轴证明题）：
（1）设二次型 $f(x_1,x_2,x_3) = x_1^2 + x_2^2 + 5x_3^2 + 2tx_1x_2 - 2x_1x_3 + 4x_2x_3$ 正定，求实数 $t$ 的取值范围；
（2）设 $A$ 是 $n$ 阶实对称矩阵：
① 若 $A - I$ 是正定矩阵，证明：$I - A^{-1}$ 也是正定矩阵；
② 若 $A$ 是正定矩阵，对于 $n$ 维非零列向量 $\boldsymbol{\alpha}_1, \boldsymbol{\alpha}_2, \dots, \boldsymbol{\alpha}_s$ 满足 $\boldsymbol{\alpha}_i^T A \boldsymbol{\alpha}_j = 0$（对一切 $i \neq j$），证明：$\boldsymbol{\alpha}_1, \boldsymbol{\alpha}_2, \dots, \boldsymbol{\alpha}_s$ 线性无关。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第（1）问写出实对称阵算 $\Delta_1, \Delta_2, \Delta_3 > 0$ 取交集；第（2）① 问先证 $A$ 可逆且 $I-A^{-1}$ 对称，再用特征值判据一行穿透；第（2）② 问设零组合左乘 $\boldsymbol{\alpha}_k^T A$（其实就是第 7 讲加权欧氏空间 $(\cdot,\cdot)_A$ 里的正交向量组必线性无关！）。

**完整解答**：

（1）二次型的实对称矩阵为

$$
A = \begin{pmatrix}
1 & t & -1 \\
t & 1 & 2 \\
-1 & 2 & 5
\end{pmatrix}.
$$

由 Sylvester 判据，正定充要条件为三个顺序主子式全大于 $0$：

- $\Delta_1 = 1 > 0$（恒成立）；
- $\Delta_2 = \begin{vmatrix} 1 & t \\ t & 1 \end{vmatrix} = 1 - t^2 > 0 \implies -1 < t < 1$；
- $\Delta_3 = \det(A) = 5 - 2t - 2t - 1 - 4 - 5t^2 = -5t^2 - 4t > 0 \implies t(5t + 4) < 0 \implies -\dfrac{4}{5} < t < 0$。

（核对三阶行列式展开：$1(5-4) - t(5t+2) - 1(2t+1) = 1 - 5t^2 - 2t - 2t - 1 = -5t^2 - 4t$，准确无误！）
两段区间取交集，得 $t$ 的取值范围为 **$-\dfrac{4}{5} < t < 0$**。

（2）① **用特征值判据证 $I - A^{-1}$ 正定**：
设实对称矩阵 $A$ 的全部特征值为 $\lambda_1, \lambda_2, \dots, \lambda_n$，则实对称矩阵 $A - I$ 的全部特征值为 $\lambda_1 - 1, \dots, \lambda_n - 1$。
因为 $A - I$ 正定，故对所有 $i=1,\dots,n$ 都有

$$
\lambda_i - 1 > 0 \implies \lambda_i > 1 > 0.
$$

首先，所有 $\lambda_i > 0 \implies \det(A) \neq 0$，故 $A$ **可逆**；且 $(I - A^{-1})^T = I - (A^T)^{-1} = I - A^{-1}$，故 $I - A^{-1}$ 是**实对称矩阵**。
其次，$I - A^{-1}$ 的全部特征值为

$$
1 - \frac{1}{\lambda_i} = \frac{\lambda_i - 1}{\lambda_i} > 0 \qquad (i = 1, 2, \dots, n).
$$

实对称矩阵 $I - A^{-1}$ 的所有特征值均大于零，故 $I - A^{-1}$ 是正定矩阵！

② **用正定性消元证线性无关**：
设存在实数 $k_1, k_2, \dots, k_s$ 使得

$$
k_1\boldsymbol{\alpha}_1 + k_2\boldsymbol{\alpha}_2 + \cdots + k_s\boldsymbol{\alpha}_s = \boldsymbol{0}.
$$

对任意固定的下标 $i \in \{1,2,\dots,s\}$，在等式两边同时左乘 $\boldsymbol{\alpha}_i^T A$：

$$
k_1(\boldsymbol{\alpha}_i^T A \boldsymbol{\alpha}_1) + \cdots + k_i(\boldsymbol{\alpha}_i^T A \boldsymbol{\alpha}_i) + \cdots + k_s(\boldsymbol{\alpha}_i^T A \boldsymbol{\alpha}_s) = 0.
$$

由已知当 $j \neq i$ 时 $\boldsymbol{\alpha}_i^T A \boldsymbol{\alpha}_j = 0$，上式其余项全部归零，仅剩

$$
k_i (\boldsymbol{\alpha}_i^T A \boldsymbol{\alpha}_i) = 0.
$$

因为 $A$ 是正定矩阵且 $\boldsymbol{\alpha}_i \neq \boldsymbol{0}$，由正定定义必有 $\boldsymbol{\alpha}_i^T A \boldsymbol{\alpha}_i > 0$，两边同除以该正数得 $k_i = 0$（对所有 $i=1,\dots,s$ 成立）。故 $\boldsymbol{\alpha}_1, \dots, \boldsymbol{\alpha}_s$ 线性无关。

**易错提醒**：在证明某个派生矩阵（如 $I - A^{-1}$ 或 $A + B$）正定时，动用“特征值全大于零”判据前**必须先写一句说明该派生矩阵本身是实对称矩阵**（若是 $A^{-1}$ 还要先说明 $A$ 可逆）！漏掉验证对称性直接说“特征值全正所以正定”会被扣步骤分（例如非对称上三角阵 $\begin{pmatrix}1&5\\0&1\end{pmatrix}$ 特征值全是 $1>0$，但二次型 $x_1^2+5x_1x_2+x_2^2$ 在 $(1,-1)^T$ 处等于 $-3 < 0$，根本不正定！）。

</details>
