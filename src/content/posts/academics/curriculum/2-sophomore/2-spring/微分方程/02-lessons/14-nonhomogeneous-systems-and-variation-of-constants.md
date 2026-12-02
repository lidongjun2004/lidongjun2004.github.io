---
title: "第 14 讲：非齐次线性方程组与常数变易"
description: "用基解矩阵一行导出非齐次系统的常数变易积分公式，打通标量高阶约束的矩阵本质，并掌握常系数系统的待定向量法与重根陷阱。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

拿到了齐次系统 $\mathbf{x}' = A(t)\mathbf{x}$ 的基解矩阵 $\Phi(t)$，现在把外部驱动力向量 $\mathbf{f}(t)$ 加回来，求解非齐次线性微分方程组：

$$
\frac{\mathrm{d}\mathbf{x}}{\mathrm{d}t} = A(t)\mathbf{x}(t) + \mathbf{f}(t), \qquad t \in I
$$

第 9 讲我们学标量 $n$ 阶方程的常数变易法时，为了凑够 $n$ 个方程不得不人为强加 $n - 1$ 条等于 $0$ 的约束，当时总觉得有点“马后炮式凑巧”。今天站在一阶矩阵方程组的高度往下看，你会发现：**在矩阵空间里做常数变易，连半条人为约束都不需要加，一步求导自然就解出来了**——而第 9 讲那 $n - 1$ 个零约束，只不过是矩阵等式前 $n - 1$ 行的天然投影！

## 解流形结构与矩阵常数变易公式

首先，和标量方程一模一样，由线性算子叠加性可知：非齐次方程组的通解等于**对应齐次系统的通解 $\Phi(t)\mathbf{c}$ 加上非齐次系统的任意一个特解 $\mathbf{x}_p(t)$**：

$$
\mathbf{x}(t) = \Phi(t)\mathbf{c} + \mathbf{x}_p(t) \quad (\mathbf{c} \in \mathbb{R}^n)
$$

怎么由已知的齐次基解矩阵 $\Phi(t)$ 直接算出非齐次解？照搬**常数变易法**：把齐次通解 $\mathbf{x}(t) = \Phi(t)\mathbf{c}$ 里的常列向量 $\mathbf{c}$ 升级为待定可微向量函数 $\mathbf{c}(t)$，设

$$
\mathbf{x}(t) = \Phi(t)\mathbf{c}(t)
$$

两边对 $t$ 求导（乘积法则，保持矩阵在左、向量在右的顺序！）：

$$
\mathbf{x}'(t) = \Phi'(t)\mathbf{c}(t) + \Phi(t)\mathbf{c}'(t)
$$

因为 $\Phi(t)$ 是齐次基解矩阵，天生满足 $\Phi'(t) = A(t)\Phi(t)$！把它代进上式，再与原方程右端 $A(t)\Phi(t)\mathbf{c}(t) + \mathbf{f}(t)$ 对比：

$$
A(t)\Phi(t)\mathbf{c}(t) + \Phi(t)\mathbf{c}'(t) = A(t)\Phi(t)\mathbf{c}(t) + \mathbf{f}(t)
$$

两边的 $A(t)\Phi(t)\mathbf{c}(t)$ 当场自动抵消！只剩下一行干干净净的线性方程组：

$$
\Phi(t)\mathbf{c}'(t) = \mathbf{f}(t)
$$

又因为基解矩阵 $\Phi(t)$ 在区间 $I$ 上处处非奇异（可逆），两边左乘 $\Phi^{-1}(t)$ 再积分，整个推导三行收工：

$$
\mathbf{c}'(t) = \Phi^{-1}(t)\mathbf{f}(t) \implies \mathbf{c}(t) = \mathbf{c}_0 + \int \Phi^{-1}(t)\mathbf{f}(t)\,\mathrm{d}t
$$

左乘回 $\Phi(t)$，就得到了统领全章的**非齐次系统常数变易通解公式**：

$$
\mathbf{x}(t) = \Phi(t)\mathbf{c}_0 + \Phi(t)\int \Phi^{-1}(t)\mathbf{f}(t)\,\mathrm{d}t \quad (\mathbf{c}_0 \in \mathbb{R}^n)
$$

> **顿悟时刻（打通第 9 讲标量常数变易）**：把第 9 讲首一化 $n$ 阶标量方程 $y^{(n)} + \cdots = f(t)$ 按第 12 讲化成友矩阵系统！此时基解矩阵 $\Phi(t)$ 的第 $j$ 列恰好是 $(y_j, y_j', \dots, y_j^{(n-1)})^\mathsf{T}$（即整个 $\Phi(t)$ 就是 Wronski 矩阵！），而右端外力列向量是 $\mathbf{f}(t) = (0, 0, \dots, 0, f(t))^\mathsf{T}$！你把刚推出来的 $\Phi(t)\mathbf{c}'(t) = \mathbf{f}(t)$ 按行写出来看看——前 $n - 1$ 行右边全是 $0$，第 $n$ 行右边是 $f(t)$！原来第 9 讲那 $n - 1$ 条看似人为硬凑的零约束，本质上就是为了保证前 $n - 1$ 个状态身份关系 $x_1' = x_2, \dots, x_{n-1}' = x_n$ 不被破坏！

### 带初值的状态转移（Green 核 / Duhamel 原理）形式

如果给定初值条件 $\mathbf{x}(t_0) = \mathbf{x}_0$，把不定积分换成从 $t_0$ 到 $t$ 的定积分（注意积分哑变量改成 $s$，别跟外面的上限 $t$ 撞名！），令 $t = t_0$ 得 $\Phi(t_0)\mathbf{c}_0 = \mathbf{x}_0 \implies \mathbf{c}_0 = \Phi^{-1}(t_0)\mathbf{x}_0$。把外面的 $\Phi(t)$ 放进积分号内（因 $\Phi(t)$ 与哑变量 $s$ 无关），合并写成物理意义极其透明的 **Duhamel 叠加公式**：

$$
\mathbf{x}(t) = \underbrace{\Phi(t)\Phi^{-1}(t_0)\mathbf{x}_0}_{\text{零输入响应(初值自由演化)}} + \underbrace{\int_{t_0}^t \Phi(t)\Phi^{-1}(s)\mathbf{f}(s)\,\mathrm{d}s}_{\text{零状态响应(各历史时刻脉冲外力的累积)}}
$$

特别是当 $A$ 为**常数矩阵**时，标准基解矩阵 $\Phi(t)\Phi^{-1}(s) = \mathrm{e}^{A(t - s)}$，公式退化为漂亮的矩阵指数卷积：

$$
\mathbf{x}(t) = \mathrm{e}^{A(t - t_0)}\mathbf{x}_0 + \int_{t_0}^t \mathrm{e}^{A(t - s)}\mathbf{f}(s)\,\mathrm{d}s
$$

### 常数变易四步实算示范

我们用具体数字把矩阵求逆积分走一遍，消除眼高手低：求解非齐次系统

$$
\frac{\mathrm{d}}{\mathrm{d}t}\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 2 & -1 \\ 3 & -2 \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix} + \begin{pmatrix} \mathrm{e}^t \\ t \end{pmatrix}
$$

1. **求齐次基解矩阵 $\Phi(t)$**：特征方程 $\det(A - \lambda E) = (2 - \lambda)(-2 - \lambda) + 3 = \lambda^2 - 1 = 0$，得 $\lambda_1 = 1,\ \lambda_2 = -1$。
   - $\lambda_1 = 1$：$(A - E)\mathbf{v} = \begin{pmatrix} 1 & -1 \\ 3 & -3 \end{pmatrix}\mathbf{v} = \mathbf{0} \implies \mathbf{v}_1 = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$；
   - $\lambda_2 = -1$：$(A + E)\mathbf{v} = \begin{pmatrix} 3 & -1 \\ 3 & -1 \end{pmatrix}\mathbf{v} = \mathbf{0} \implies \mathbf{v}_2 = \begin{pmatrix} 1 \\ 3 \end{pmatrix}$。
   拼成基解矩阵：

   $$
   \Phi(t) = \begin{pmatrix} \mathrm{e}^t & \mathrm{e}^{-t} \\ \mathrm{e}^t & 3\mathrm{e}^{-t} \end{pmatrix}
   $$

2. **求逆矩阵 $\Phi^{-1}(t)$**（二阶矩阵求逆黄金口诀：**主对角互换，副对角变号，整体除以行列式**！）：这里 $\det\Phi(t) = 3 - 1 = 2$（因为 $\operatorname{tr} A = 2 - 2 = 0$，行列式果然是常数 $2$！），所以

   $$
   \Phi^{-1}(t) = \frac{1}{2}\begin{pmatrix} 3\mathrm{e}^{-t} & -\mathrm{e}^{-t} \\ -\mathrm{e}^t & \mathrm{e}^t \end{pmatrix}
   $$

3. **算 $\Phi^{-1}(t)\mathbf{f}(t)$ 并逐分量积分**：

   $$
   \Phi^{-1}(t)\mathbf{f}(t) = \frac{1}{2}\begin{pmatrix} 3\mathrm{e}^{-t} & -\mathrm{e}^{-t} \\ -\mathrm{e}^t & \mathrm{e}^t \end{pmatrix}\begin{pmatrix} \mathrm{e}^t \\ t \end{pmatrix} = \frac{1}{2}\begin{pmatrix} 3 - t\mathrm{e}^{-t} \\ -\mathrm{e}^{2t} + t\mathrm{e}^t \end{pmatrix}
   $$

   逐分量对 $t$ 不定积分（不加常数，单独求一个特解 $\mathbf{x}_p$）：

   $$
   \int \Phi^{-1}(t)\mathbf{f}(t)\,\mathrm{d}t = \frac{1}{2}\begin{pmatrix} 3t + (t + 1)\mathrm{e}^{-t} \\ -\dfrac{1}{2}\mathrm{e}^{2t} + (t - 1)\mathrm{e}^t \end{pmatrix}
   $$

4. **左乘回 $\Phi(t)$ 得到特解并组装通解**：逐行相乘化简（注意 $\mathrm{e}^t \cdot \mathrm{e}^{-t} = 1$）：

   $$
   \begin{aligned}
   \mathbf{x}_p(t) &= \frac{1}{2}\begin{pmatrix} \mathrm{e}^t & \mathrm{e}^{-t} \\ \mathrm{e}^t & 3\mathrm{e}^{-t} \end{pmatrix}\begin{pmatrix} 3t + (t + 1)\mathrm{e}^{-t} \\ -\dfrac{1}{2}\mathrm{e}^{2t} + (t - 1)\mathrm{e}^t \end{pmatrix} \\
   &= \begin{pmatrix} \dfrac{3}{2}t\mathrm{e}^t - \dfrac{1}{4}\mathrm{e}^t + t \\[6pt] \dfrac{3}{2}t\mathrm{e}^t - \dfrac{3}{4}\mathrm{e}^t + 2t - 1 \end{pmatrix}
   \end{aligned}
   $$

   故原非齐次系统的通解为 $\mathbf{x}(t) = c_1 \mathrm{e}^t\begin{pmatrix} 1 \\ 1 \end{pmatrix} + c_2 \mathrm{e}^{-t}\begin{pmatrix} 1 \\ 3 \end{pmatrix} + \mathbf{x}_p(t)$。

**超级易错提醒**：看特解 $\mathbf{x}_p(t)$ 里的指数项 $\begin{pmatrix} -1/4 \\ -3/4 \end{pmatrix}\mathrm{e}^t$——很多同学看见 $\mathrm{e}^t$ 就手痒想把它并进齐次解 $c_1 \mathrm{e}^t\begin{pmatrix} 1 \\ 1 \end{pmatrix}$ 里直接删掉！**千万使不得**！在向量方程组里，只有整列方向与特征向量 $\begin{pmatrix} 1 \\ 1 \end{pmatrix}$ 完全成比例的 $\mathrm{e}^t$ 项才是齐次解；而 $\begin{pmatrix} -1/4 \\ -3/4 \end{pmatrix}\mathrm{e}^t$ 方向不同，它是平衡外力必不可少的组成部分（你可以拆成 $-\frac{1}{4}\begin{pmatrix} 1 \\ 1 \end{pmatrix}\mathrm{e}^t + \begin{pmatrix} 0 \\ -1/2 \end{pmatrix}\mathrm{e}^t$，只把前一项并入 $c_1$，绝不能整块扔掉！）。

## 常系数非齐次系统的待定向量法（考场提速王牌与重根大坑）

当 $A$ 是常矩阵，且外力 $\mathbf{f}(t)$ 是常向量、多项式向量或指数向量 $\mathbf{p}\mathrm{e}^{\mu t}$ 时（如北航 **2023 春期末第四大题**、**2025 春第 12 周作业**），如果每次都去求 $\Phi^{-1}(t)$ 做矩阵积分，太费时间了！直接用**待定向量法**，往往三行线性代数方程组就搞定特解：

1. **非共振情形（$\mu$ 不是矩阵 $A$ 的特征值，即 $\det(\mu E - A) \ne 0$）**：
   - 若 $\mathbf{f}(t) = \mathbf{p}\mathrm{e}^{\mu t}$，直接设特解 **$\mathbf{x}_p(t) = \mathbf{a}\mathrm{e}^{\mu t}$**（$\mathbf{a}$ 为待定常向量）。代入 $\mu\mathbf{a}\mathrm{e}^{\mu t} = A\mathbf{a}\mathrm{e}^{\mu t} + \mathbf{p}\mathrm{e}^{\mu t}$，唯一解出 $(\mu E - A)\mathbf{a} = \mathbf{p}$！
   - 特例（2023 春期末原题）：右端为常向量 $\mathbf{p}$（即 $\mu = 0$），只要 $0$ 不是 $A$ 的特征值（$\det A \ne 0$），直接设常向量特解 **$\mathbf{x}_p = \mathbf{a}$**，由 $A\mathbf{a} + \mathbf{p} = \mathbf{0}$ 口算出 $\mathbf{a} = -A^{-1}\mathbf{p}$！
   - 若 $\mathbf{f}(t) = \mathbf{p}_1 t + \mathbf{p}_0$（且 $0$ 不是特征值），设 $\mathbf{x}_p = \mathbf{a}t + \mathbf{b}$，比较 $t^1$ 和 $t^0$ 系数即可。

2. **共振情形（$\mu$ 是矩阵 $A$ 的单重特征值——头号易错陷阱！）**：
   回想刚才我们用常数变易法算出来的 $A = \begin{pmatrix} 2 & -1 \\ 3 & -2 \end{pmatrix}$ 配外力 $\begin{pmatrix} 1 \\ 0 \end{pmatrix}\mathrm{e}^t$（这里 $\mu = 1$ 正是 $A$ 的单重特征值！）。你看刚才算出来的特解 $\mathrm{e}^t$ 部分长什么样：

   $$
   \mathbf{x}_p(t) = \begin{pmatrix} 3/2 \\ 3/2 \end{pmatrix}t\mathrm{e}^t + \begin{pmatrix} -1/4 \\ -3/4 \end{pmatrix}\mathrm{e}^t = (\mathbf{a}t + \mathbf{b})\mathrm{e}^t
   $$

   **看清楚了吗？！** 在标量方程里，$\mu$ 是单重特征根只需设 $a t \mathrm{e}^{\mu t}$（不用加 $+b\mathrm{e}^{\mu t}$，因为标量的 $b\mathrm{e}^{\mu t}$ 100% 是齐次解）；但在 **$n$ 维方程组**里，齐次解只占了特征向量 $\mathbf{v}_1$ 那**一维方向**，垂直于它的其余 $n - 1$ 维方向并不是齐次解！要是你照搬标量惯性只设 $\mathbf{a}t\mathrm{e}^{\mu t}$ 漏掉 $+\mathbf{b}\mathrm{e}^{\mu t}$，代进去得到 $(A - \mu E)\mathbf{a} = \mathbf{0}$ 且 $\mathbf{a} = \mathbf{p}$——一旦外力 $\mathbf{p}$ 不是特征向量，当场矛盾无解！

   **正确定型铁律**：当 $\mu$ 是 $A$ 的特征值（设最小多项式重数为 $k$，二阶单根 $k = 1$）时，对 $\mathbf{f}(t) = \mathbf{p}\mathrm{e}^{\mu t}$ **必须把从 $t^0$ 到 $t^k$ 的所有幂次待定常向量全部配齐**：

   $$
   \mathbf{x}_p(t) = (\mathbf{a}_k t^k + \mathbf{a}_{k-1} t^{k-1} + \cdots + \mathbf{a}_1 t + \mathbf{a}_0)\mathrm{e}^{\mu t}
   $$

**思考与小练 1**：（北航 2023 春期末第四大题 12 分原题）求非齐次线性微分方程组的通解：

$$
\begin{cases}
\dfrac{\mathrm{d}x}{\mathrm{d}t} = 3x + y + 1 \\[6pt]
\dfrac{\mathrm{d}y}{\mathrm{d}t} = -4x - 2y
\end{cases}
$$

（提示：先求系数矩阵 $A = \begin{pmatrix} 3 & 1 \\ -4 & -2 \end{pmatrix}$ 的特征值和特征向量写齐次通解；右端是常向量 $(1, 0)^\mathsf{T}$，因 $\det A = -2 \ne 0$，直接设常向量特解 $(a, b)^\mathsf{T}$ 十秒口算！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：常系数齐次部分特征根互异，非齐次部分 $\mu = 0$ 不是特征根，用待定常向量法最快最准。

**完整解答**：

1. **求对应齐次系统的通解**：系数矩阵 $A = \begin{pmatrix} 3 & 1 \\ -4 & -2 \end{pmatrix}$。特征方程为

   $$
   \det(\lambda E - A) = \begin{vmatrix} \lambda - 3 & -1 \\ 4 & \lambda + 2 \end{vmatrix} = \lambda^2 - \lambda - 2 = (\lambda - 2)(\lambda + 1) = 0
   $$

   得两个互异实特征根 $\lambda_1 = -1,\ \lambda_2 = 2$。
   - 对 $\lambda_1 = -1$：$(A + E)\mathbf{v} = \begin{pmatrix} 4 & 1 \\ -4 & -1 \end{pmatrix}\mathbf{v} = \mathbf{0}$，取特征向量 $\mathbf{v}_1 = \begin{pmatrix} -1 \\ 4 \end{pmatrix}$；
   - 对 $\lambda_2 = 2$：$(A - 2E)\mathbf{v} = \begin{pmatrix} 1 & 1 \\ -4 & -4 \end{pmatrix}\mathbf{v} = \mathbf{0}$，取特征向量 $\mathbf{v}_2 = \begin{pmatrix} -1 \\ 1 \end{pmatrix}$（或 $\begin{pmatrix} 1 \\ -1 \end{pmatrix}$）。
   故齐次通解为 $\mathbf{x}_h(t) = C_1 \mathrm{e}^{-t}\begin{pmatrix} -1 \\ 4 \end{pmatrix} + C_2 \mathrm{e}^{2t}\begin{pmatrix} -1 \\ 1 \end{pmatrix}$。
2. **用待定常向量求特解**：右端非齐次项为常向量 $\mathbf{f} = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$。因 $0$ 不是 $A$ 的特征值，设常向量特解 $\mathbf{x}_p = \begin{pmatrix} a \\ b \end{pmatrix}$（导数为 $\mathbf{0}$），代入原方程组：

   $$
   \begin{cases}
   3a + b + 1 = 0 \\
   -4a - 2b = 0
   \end{cases} \implies b = -2a,\quad 3a - 2a + 1 = 0 \implies a = -1,\ b = 2
   $$

3. **写出完整通解**：

   $$
   \begin{pmatrix} x(t) \\ y(t) \end{pmatrix} = C_1 \mathrm{e}^{-t}\begin{pmatrix} -1 \\ 4 \end{pmatrix} + C_2 \mathrm{e}^{2t}\begin{pmatrix} -1 \\ 1 \end{pmatrix} + \begin{pmatrix} -1 \\ 2 \end{pmatrix} \quad (C_1, C_2 \in \mathbb{R})
   $$

**易错提醒**：解特征向量 $(A - \lambda E)\mathbf{v} = \mathbf{0}$ 时，二阶齐次矩阵代入真特征根后**两行必定成比例**！如果算出来两行不成比例（只能解出零向量），说明上一步特征根算错了，立刻回头查行列式符号！

</details>

**思考与小练 2**：用矩阵常数变易公式求非齐次系统

$$
\frac{\mathrm{d}\mathbf{x}}{\mathrm{d}t} = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}\mathbf{x} + \begin{pmatrix} 0 \\ \dfrac{1}{\cos t} \end{pmatrix}, \qquad t \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)
$$

满足初值 $\mathbf{x}(0) = \mathbf{0}$ 的特解。（提示：先写出旋转基解矩阵 $\Phi(t) = \begin{pmatrix} \cos t & \sin t \\ -\sin t & \cos t \end{pmatrix}$ 或 $\begin{pmatrix} \cos t & -\sin t \\ \sin t & \cos t \end{pmatrix}$——注意核对哪一个满足 $\Phi' = A\Phi$！而且正交矩阵的逆直接等于它的转置 $\Phi^\mathsf{T}(t)$！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：右端含 $\sec t$，待定向量法不适用，必须用矩阵常数变易法。系数矩阵 $A$ 是反对称阵，标准基解矩阵是正交旋转阵，求逆只需转置！

**完整解答**：

1. **求标准基解矩阵 $\Phi(t)$**：特征方程 $\lambda^2 + 1 = 0 \implies \lambda = \pm \mathrm{i}$。直接验证满足 $\Phi' = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}\Phi$ 且 $\Phi(0) = E$ 的标准基解矩阵为

   $$
   \Phi(t) = \begin{pmatrix} \cos t & -\sin t \\ \sin t & \cos t \end{pmatrix}
   $$

   （验证第一列：$\begin{pmatrix} \cos t \\ \sin t \end{pmatrix}' = \begin{pmatrix} -\sin t \\ \cos t \end{pmatrix} = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} \cos t \\ \sin t \end{pmatrix}$，符号完全正确！）
   因 $\Phi(t)$ 是正交矩阵，其逆矩阵就是转置：

   $$
   \Phi^{-1}(t) = \Phi^\mathsf{T}(t) = \begin{pmatrix} \cos t & \sin t \\ -\sin t & \cos t \end{pmatrix}
   $$

2. **套带初值的常数变易公式**：因 $\mathbf{x}(0) = \mathbf{0}$，有 $\mathbf{x}(t) = \Phi(t)\int_0^t \Phi^{-1}(s)\mathbf{f}(s)\,\mathrm{d}s$。先算积分内部：

   $$
   \Phi^{-1}(s)\mathbf{f}(s) = \begin{pmatrix} \cos s & \sin s \\ -\sin s & \cos s \end{pmatrix}\begin{pmatrix} 0 \\ \dfrac{1}{\cos s} \end{pmatrix} = \begin{pmatrix} \tan s \\ 1 \end{pmatrix}
   $$

   从 $0$ 到 $t$（$\lvert t\rvert < \frac{\pi}{2} \implies \cos t > 0$）积分：

   $$
   \int_0^t \begin{pmatrix} \tan s \\ 1 \end{pmatrix}\mathrm{d}s = \begin{pmatrix} -\ln(\cos t) \\ t \end{pmatrix}
   $$

3. **左乘 $\Phi(t)$ 得最终解**：

   $$
   \mathbf{x}(t) = \begin{pmatrix} \cos t & -\sin t \\ \sin t & \cos t \end{pmatrix}\begin{pmatrix} -\ln(\cos t) \\ t \end{pmatrix} = \begin{pmatrix} -\cos t\ln(\cos t) - t\sin t \\ -\sin t\ln(\cos t) + t\cos t \end{pmatrix}
   $$

**易错提醒**：$A = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ 与 $A = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$ 对应的旋转矩阵副对角线正负号正好相反（课件例 5.1 是右上角 $+1$，所以第一列是 $(\cos t, -\sin t)^\mathsf{T}$；本题右上角是 $-1$，第一列是 $(\cos t, \sin t)^\mathsf{T}$）。不要死背，花两秒钟求导验第一列就能 100% 锁死正负号！

</details>

**思考与小练 3**：（王进良串讲经典共振例题）用**共振待定向量法**求满足初值条件 $\mathbf{x}(0) = \begin{pmatrix} 1/4 \\ -1/2 \end{pmatrix}$ 的非齐次系统解：

$$
\frac{\mathrm{d}\mathbf{x}}{\mathrm{d}t} = \begin{pmatrix} 1 & 2 \\ 4 & 3 \end{pmatrix}\mathbf{x} + \begin{pmatrix} \mathrm{e}^{-t} \\ 0 \end{pmatrix}
$$

（提示：先算 $A$ 的特征值为 $5$ 和 **$-1$**！右端指标 $\mu = -1$ 撞上了单重特征值，必须设特解 $\mathbf{x}_p(t) = (\mathbf{a}t + \mathbf{b})\mathrm{e}^{-t}$，体会 $\mathbf{b}$ 是怎么救场的！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：$\det(\lambda E - A) = (\lambda - 1)(\lambda - 3) - 8 = \lambda^2 - 4\lambda - 5 = (\lambda - 5)(\lambda + 1) = 0$。$\mu = -1$ 是单重特征值，设 $\mathbf{x}_p = (\mathbf{a}t + \mathbf{b})\mathrm{e}^{-t}$ 代入比较 $t\mathrm{e}^{-t}$ 与 $\mathrm{e}^{-t}$ 系数。

**完整解答**：

1. **齐次通解**：对 $\lambda_1 = 5$，$(A - 5E)\mathbf{v} = \begin{pmatrix} -4 & 2 \\ 4 & -2 \end{pmatrix}\mathbf{v} = \mathbf{0} \implies \mathbf{v}_1 = \begin{pmatrix} 1 \\ 2 \end{pmatrix}$；对 $\lambda_2 = -1$，$(A + E)\mathbf{v} = \begin{pmatrix} 2 & 2 \\ 4 & 4 \end{pmatrix}\mathbf{v} = \mathbf{0} \implies \mathbf{v}_2 = \begin{pmatrix} 1 \\ -1 \end{pmatrix}$。齐次通解为

   $$
   \mathbf{x}_h(t) = c_1 \mathrm{e}^{5t}\begin{pmatrix} 1 \\ 2 \end{pmatrix} + c_2 \mathrm{e}^{-t}\begin{pmatrix} 1 \\ -1 \end{pmatrix}
   $$

2. **共振待定向量求特解**：因 $\mu = -1$ 是单重特征值，设 $\mathbf{x}_p(t) = (\mathbf{a}t + \mathbf{b})\mathrm{e}^{-t}$。求导代入原方程并消去 $\mathrm{e}^{-t}$：

   $$
   -\mathbf{a}t + (\mathbf{a} - \mathbf{b}) = A\mathbf{a}\,t + A\mathbf{b} + \mathbf{p}, \qquad \mathbf{p} = \begin{pmatrix} 1 \\ 0 \end{pmatrix}
   $$

   比较 $t^1$ 和 $t^0$ 的向量系数：

   $$
   \begin{cases}
   (A + E)\mathbf{a} = \mathbf{0} \\
   (A + E)\mathbf{b} = \mathbf{a} - \mathbf{p}
   \end{cases}
   $$

   - 第一式说明 $\mathbf{a}$ 必是特征向量 $\mathbf{v}_2$ 的倍数，设 $\mathbf{a} = k\begin{pmatrix} 1 \\ -1 \end{pmatrix}$；
   - 代入第二式：$\begin{pmatrix} 2 & 2 \\ 4 & 4 \end{pmatrix}\begin{pmatrix} b_1 \\ b_2 \end{pmatrix} = \begin{pmatrix} k - 1 \\ -k \end{pmatrix}$！要想让这个奇异方程组有解（第二行等于第一行的 $2$ 倍），右端必须满足相容性条件：$-k = 2(k - 1) \implies 3k = 2 \implies k = \frac{2}{3}$！于是 $\mathbf{a} = \begin{pmatrix} 2/3 \\ -2/3 \end{pmatrix}$；
   - 再由 $2b_1 + 2b_2 = \frac{2}{3} - 1 = -\frac{1}{3}$ 任取一组最简特解（比如令 $b_2 = 0$，则 $b_1 = -\frac{1}{6}$！自由度正是齐次解 $\mathbf{v}_2$），得 $\mathbf{b} = \begin{pmatrix} -1/6 \\ 0 \end{pmatrix}$！
   故通解为

   $$
   \mathbf{x}(t) = c_1 \mathrm{e}^{5t}\begin{pmatrix} 1 \\ 2 \end{pmatrix} + c_2 \mathrm{e}^{-t}\begin{pmatrix} 1 \\ -1 \end{pmatrix} + \left[\begin{pmatrix} 2/3 \\ -2/3 \end{pmatrix}t + \begin{pmatrix} -1/6 \\ 0 \end{pmatrix}\right]\mathrm{e}^{-t}
   $$

3. **代入初值 $\mathbf{x}(0) = (1/4, -1/2)^\mathsf{T}$**：

   $$
   \begin{cases}
   c_1 + c_2 - \dfrac{1}{6} = \dfrac{1}{4} \\[6pt]
   2c_1 - c_2 = -\dfrac{1}{2}
   \end{cases} \implies 3c_1 = -\frac{1}{12} \implies c_1 = -\frac{1}{36},\quad c_2 = \frac{4}{9}
   $$

   合并 $\mathrm{e}^{-t}$ 项即得唯一解 $\mathbf{x}(t) = -\frac{1}{36}\mathrm{e}^{5t}\begin{pmatrix} 1 \\ 2 \end{pmatrix} + \mathrm{e}^{-t}\begin{pmatrix} \frac{2}{3}t + \frac{5}{18} \\ -\frac{2}{3}t - \frac{4}{9} \end{pmatrix}$。

**易错提醒**：看第二步那个漂亮的相容性条件 $-k = 2(k - 1)$！正是第二式里的 $\mathbf{b}$ 把系数 $k = \frac{2}{3}$ 唯一锁死了。如果考场上你对共振待定系数没把握，对二阶系统直接套前面的矩阵常数变易法求逆积分，五分钟同样稳稳算出同一个答案！

</details>
