---
title: "状态空间模型与状态转移"
description: "讲清传递函数的黑箱盲区与状态变量物理本质，完整推导矩阵指数 e^{At} 三种手算法、非齐次状态方程全解、坐标变换及李雅普诺夫稳定与 BIBO 稳定的区别"
date: 2026-08-23
updated: 2026-12-03
---

前五讲的经典控制理论全靠同一个数学底座撑着——**传递函数 $G(s) = \dfrac{Y(s)}{U(s)}$**。对于单输入单输出、初始静止的简单装置，传递函数确实轻便好用；但一旦遇到下面三个真实工程场景，传递函数立刻捉襟见肘：

1. **初始状态非零**：飞行器在半空中遭遇强阵风姿态偏转，此刻角速度和俯仰角都不是零（$y(0) \ne 0, \dot{y}(0) \ne 0$），而传递函数的定义死死绑在“零初始条件”上，根本算不出初态引起的自由运动；
2. **多输入多输出（MIMO）强耦合**：四旋翼无人机有 $4$ 个电机转速输入、$6$ 个位置姿态输出，如果硬画 $6 \times 4 = 24$ 个传递函数，彼此耦合得像一团乱麻；
3. **最危险的“黑箱零极点对消”盲区**：假如有个二阶系统内部遵循 $\ddot{y} + \dot{y} - 2y = \dot{u} - u$。对它取零初态拉氏变换算传递函数：

$$
G(s) = \frac{s - 1}{s^2 + s - 2} = \frac{s - 1}{(s - 1)(s + 2)} = \frac{1}{s + 2}
$$

单看约分后的传递函数 $\dfrac{1}{s+2}$，极点在 $-2$，你会觉得这个系统稳如泰山！可实际上特征根 $s = +1$ 对应的内部模态 $c_1 \mathrm{e}^{+t}$ 根本没有消失——只要内部有一丁点初始扰动，对应的内部电容电压或机械位移就会按 $\mathrm{e}^t$ 指数爆炸，直到把机器烧毁，而输出端因为 $(s-1)$ 恰好相消，直到爆炸前一秒都看不出异常！

为了彻底撕掉这层黑箱外壳，卡尔曼（R. E. Kalman）等学者在 20 世纪 60 年代建立起**现代控制理论**，把系统内部所有独立的储能信息全部摆在明面上——这就是**状态空间分析法**。在北航期末考试中，现代控制占整张卷子的 $30\%$（第六大题 20 分计算 + 第七大题 10 分证明，外加一道简答）。我们先从状态空间模型和状态转移矩阵 $\mathrm{e}^{At}$ 的手算基本功扎起。

## 1. 状态变量与状态空间表达式的三种建法

### 1.1 什么是“状态”与“状态变量”

问一个物理问题：一颗炮弹在 $t = t_0$ 时刻飞在半空，后续受已知风力 $u(t)\ (t \ge t_0)$ 作用。除了知道未来的外力 $u(t)$，我最少还需要知道 $t_0$ 时刻炮弹的哪几个数，才能唯一算准它此后每一秒飞在哪儿？

光知道位置 $y(t_0)$ 不够，因为不知道它正往哪儿飞；同时知道**位置 $y(t_0)$ 和速度 $\dot{y}(t_0)$** 就够了（加速度已经由牛顿第二定律锁死，不用额外独立提供）。这种**足以完全确定系统未来行为的最少一组内部变量** $x_1(t), x_2(t), \dots, x_n(t)$，就称为系统的**状态变量**；排成列向量 $x(t) = [x_1(t), \dots, x_n(t)]^T \in \mathbb{R}^n$ 称为**状态向量**，它张成的 $n$ 维欧氏空间就是**状态空间**。

对于 $m$ 维输入 $u(t) \in \mathbb{R}^m$、$p$ 维输出 $y(t) \in \mathbb{R}^p$ 的线性定常（LTI）系统，把一阶导数全部整理到左边，就得到标准的**动态方程**（由**状态方程**与**输出方程**合称）：

$$
\begin{cases}
\dot{x}(t) = A x(t) + B u(t) \\[4pt]
y(t) = C x(t) + D u(t)
\end{cases}
$$

四个常数矩阵分工极其清晰：

- **系统矩阵 $A \in \mathbb{R}^{n \times n}$**：刻画系统内部状态之间的耦合与自由演化规律；
- **输入（控制）矩阵 $B \in \mathbb{R}^{n \times m}$**：刻画外部控制输入 $u$ 推在了哪些状态分量上；
- **输出（观测）矩阵 $C \in \mathbb{R}^{p \times n}$**：刻画传感器量出来的输出 $y$ 是内部状态的什么组合；
- **直接传递矩阵 $D \in \mathbb{R}^{p \times m}$**：输入不经积分器直接穿透到输出的通道（大多数物理惯性系统无直接穿透，即 $D = 0$）。

在北航课件与试卷中，遇到单输入单输出（SISO，$m=p=1$）系统时，常把列向量 $B$、行向量 $C$ 和标量 $D$ 记为小写字母 **$b, c, d$**：$\dot{x} = Ax + bu,\ y = cx + du$。

记住一个关键事实：**同一个系统的状态变量选取不是唯一的**（比如电路里既可以选电容电压和电感电流，也可以选它们的线性组合），但无论怎么选，**状态空间的维数 $n$（等于系统独立储能元件的个数或微分方程阶数）是唯一确定的**。

### 1.2 三种常见建模场景手算示范

1. **从物理电路/机械机理直选储能变量**：有几个独立电容、电感、弹簧、质量块，就选每个电容的电压 $u_C$（因为 $C\dot{u}_C = i_C$ 导数天然出现）、每个电感的电流 $i_L$（因为 $L\dot{i}_L = u_L$）、每个质量块的位移 $y$ 与速度 $\dot{y}$ 作为状态变量！
   例如串联 RLC 电路（输入总电压 $u$，输出电容电压 $y = u_C$），选 $x_1 = u_C,\ x_2 = i_L$：

   - 由电容关系得 $\dot{x}_1 = \dfrac{1}{C}x_2$；
   - 由 KVL $L\dot{i}_L + Ri_L + u_C = u$ 得 $\dot{x}_2 = -\dfrac{1}{L}x_1 - \dfrac{R}{L}x_2 + \dfrac{1}{L}u$；
   立刻拼成矩阵：

   $$
   \begin{bmatrix} \dot{x}_1 \\ \dot{x}_2 \end{bmatrix} = \begin{bmatrix} 0 & \dfrac{1}{C} \\[6pt] -\dfrac{1}{L} & -\dfrac{R}{L} \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \end{bmatrix} + \begin{bmatrix} 0 \\[4pt] \dfrac{1}{L} \end{bmatrix} u, \qquad y = \begin{bmatrix} 1 & 0 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \end{bmatrix}
   $$

2. **从不含输入导数的 $n$ 阶微分方程选“相变量”**：对 $y^{(n)} + a_{n-1}y^{(n-1)} + \cdots + a_1\dot{y} + a_0 y = b_0 u$，固定令 $x_1 = y,\ x_2 = \dot{y},\ \dots,\ x_n = y^{(n-1)}$，则前 $n-1$ 行恒为 $\dot{x}_1 = x_2, \dots, \dot{x}_{n-1} = x_n$，最后一行把微分方程移项代入 $\dot{x}_n = -a_0 x_1 - a_1 x_2 - \cdots - a_{n-1}x_n + b_0 u$，直接写成友矩阵（伴随矩阵）形式！
3. **从模拟结构图列写**：把图上每一个积分器 $\dfrac{1}{s}$ 或一阶惯性块 $\dfrac{1}{s+a}$ 的输出标为一个状态变量 $x_i$，利用 $(s+a)X_i(s) = \text{该块输入} \iff \dot{x}_i = -ax_i + \text{该块输入}$，逐块写出即可。

## 2. 状态转移矩阵 $\Phi(t) = \mathrm{e}^{At}$ 的性质与三种手算绝活

如果是一维标量微分方程 $\dot{x} = ax,\ x(0) = x_0$，中学生都知道解是 $x(t) = \mathrm{e}^{at}x_0$。换成 $n$ 维向量方程 $\dot{x}(t) = Ax(t),\ x(0) = x_0$ 后，能不能照猫画虎定义一个**矩阵指数 $\mathrm{e}^{At}$**？

把时间响应展开成幂级数 $x(t) = b_0 + b_1 t + b_2 t^2 + \cdots$ 代入 $\dot{x} = Ax$ 逐项比对系数，得到 $b_0 = x_0,\ b_1 = Ax_0,\ b_2 = \dfrac{1}{2!}A^2 x_0,\ \dots,\ b_k = \dfrac{1}{k!}A^k x_0$。提出右边的 $x_0$，这个对任意方阵 $A$ 和任意实数 $t$ 绝对收敛的无穷级数，就定义为**矩阵指数（对 LTI 系统即为状态转移矩阵 $\Phi(t)$）**：

$$
\Phi(t) = \mathrm{e}^{At} = I + At + \frac{1}{2!}A^2 t^2 + \cdots + \frac{1}{k!}A^k t^k + \cdots = \sum_{k=0}^{\infty} \frac{A^k t^k}{k!}
$$

齐次状态方程的解就是一句话：**$x(t) = \Phi(t)x(0) = \mathrm{e}^{At}x(0)$**（若初始时刻为 $t_0$，则是 $x(t) = \mathrm{e}^{A(t - t_0)}x(t_0)$）——它就像一趟专列，精准地把初态 $x(t_0)$ 搬运到 $t$ 时刻的状态 $x(t)$。

### 2.1 状态转移矩阵的四条高频性质

1. **零时刻恒为单位阵**（考场头号验算铁律！）：$\Phi(0) = \mathrm{e}^{A \cdot 0} = I$！不管你算出来的 $\mathrm{e}^{At}$ 多复杂，**第一件事先把 $t=0$ 代进去看等不等于单位阵 $\begin{bmatrix}1&0\\0&1\end{bmatrix}$**，不等于 $I$ 说明百分之百算错了系数！
2. **微分与交换性**：$\dfrac{\mathrm{d}}{\mathrm{d}t}\mathrm{e}^{At} = A\mathrm{e}^{At} = \mathrm{e}^{At}A$（$A$ 与自身的矩阵指数永远可交换！但注意：对两个一般矩阵 $A, B$，只有当 $AB = BA$ 可交换时才有 $\mathrm{e}^{(A+B)t} = \mathrm{e}^{At}\mathrm{e}^{Bt}$，不可交换时绝不成立！）；
3. **时间反演求逆**：$\Phi^{-1}(t) = \left(\mathrm{e}^{At}\right)^{-1} = \mathrm{e}^{-At} = \Phi(-t)$（永远可逆，只需把所有 $t$ 换成 $-t$）；
4. **半群传递性**：$\Phi(t_2 - t_1)\Phi(t_1 - t_0) = \Phi(t_2 - t_0)$，且 $[\Phi(t)]^k = \Phi(kt)$。

### 2.2 手算 $\mathrm{e}^{At}$ 的三大实战方法（考场必考！）

无穷级数没法直接手算（除非 $A$ 是幂零矩阵，算两三次幂就全变 $0$ 了）。期末大题给你一个 $2\times 2$ 或简单 $3\times 3$ 矩阵求 $\mathrm{e}^{At}$，下面三种方法选最顺手的用：

#### 方法一：拉普拉斯反变换法 $\mathrm{e}^{At} = \mathcal{L}^{-1}\left[(sI - A)^{-1}\right]$（最通用稳健！）

对 $\dot{x}(t) = Ax(t)$ 两边取带初值的拉氏变换：$sX(s) - x(0) = AX(s) \implies (sI - A)X(s) = x(0) \implies X(s) = (sI - A)^{-1}x(0)$。与时域解 $x(t) = \mathrm{e}^{At}x(0)$ 对照，由于初态 $x(0)$ 任意，立刻锁死预解矩阵恒等式：

$$
\mathrm{e}^{At} = \mathcal{L}^{-1}\left[ (sI - A)^{-1} \right], \qquad \text{其中 } (sI - A)^{-1} = \frac{\operatorname{adj}(sI - A)}{\det(sI - A)}
$$

记住二阶矩阵求逆秒杀口诀：**主对角线互换，副对角线变号，整体除以行列式**！
算个最小实例：$A = \begin{bmatrix} 0 & 1 \\ -2 & -3 \end{bmatrix}$。

- 写 $sI - A = \begin{bmatrix} s & -1 \\ 2 & s+3 \end{bmatrix}$，行列式 $\det(sI - A) = s(s+3) + 2 = (s+1)(s+2)$；
- 求逆并做部分分式展开：

$$
(sI - A)^{-1} = \frac{1}{(s+1)(s+2)}\begin{bmatrix} s+3 & 1 \\ -2 & s \end{bmatrix} = \begin{bmatrix} \dfrac{2}{s+1} - \dfrac{1}{s+2} & \dfrac{1}{s+1} - \dfrac{1}{s+2} \\[8pt] \dfrac{-2}{s+1} + \dfrac{2}{s+2} & \dfrac{-1}{s+1} + \dfrac{2}{s+2} \end{bmatrix}
$$

- 逐个元素取拉氏反变换：

$$
\mathrm{e}^{At} = \begin{bmatrix} 2\mathrm{e}^{-t} - \mathrm{e}^{-2t} & \mathrm{e}^{-t} - \mathrm{e}^{-2t} \\[4pt] -2\mathrm{e}^{-t} + 2\mathrm{e}^{-2t} & -\mathrm{e}^{-t} + 2\mathrm{e}^{-2t} \end{bmatrix}
$$

代 $t=0$ 验算：$\begin{bmatrix} 2-1 & 1-1 \\ -2+2 & -1+2 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} = I$，全对！

#### 方法二：凯莱—哈密尔顿定理与有限项插值法（2025 秋真题标答利器！）

根据线性代数里的**凯莱—哈密尔顿（Cayley-Hamilton）定理**：任何 $n$ 阶方阵 $A$ 都满足它自己的特征多项式 $f(A) = A^n + a_{n-1}A^{n-1} + \cdots + a_0 I = 0$。这意味着所有高次幂 $A^n, A^{n+1}, \dots$ 都能降阶表示成 $I, A, \dots, A^{n-1}$ 的线性组合！因此无穷级数 $\mathrm{e}^{At}$ 必定能精确坍缩成前 $n$ 项之和：

$$
\mathrm{e}^{At} = \alpha_0(t) I + \alpha_1(t) A + \cdots + \alpha_{n-1}(t) A^{n-1}
$$

怎么求标量函数 $\alpha_k(t)$？因为 $A$ 的特征值 $\lambda_i$ 满足完全相同的代数降阶关系，把矩阵 $A$ 直接替换成特征值 $\lambda_i$ 等式照样成立！

- **若 $n=2$ 且有两个互异特征值 $\lambda_1 \ne \lambda_2$**：联立 $\mathrm{e}^{\lambda_1 t} = \alpha_0 + \alpha_1\lambda_1$ 与 $\mathrm{e}^{\lambda_2 t} = \alpha_0 + \alpha_1\lambda_2$，消去 $\alpha_0, \alpha_1$ 就得到超快**二阶两点插值公式**：

$$
\mathrm{e}^{At} = \frac{1}{\lambda_1 - \lambda_2}\left[ (A - \lambda_2 I)\mathrm{e}^{\lambda_1 t} - (A - \lambda_1 I)\mathrm{e}^{\lambda_2 t} \right]
$$

- **若 $n=2$ 且为二重特征值 $\lambda_1 = \lambda_2 = \lambda$**：第二个方程对 $\lambda$ 求一次导数得 $t\mathrm{e}^{\lambda t} = \alpha_1$，代入 $\alpha_0 = \mathrm{e}^{\lambda t} - \lambda t\mathrm{e}^{\lambda t}$，即得重根公式：

$$
\mathrm{e}^{At} = \mathrm{e}^{\lambda t}\left[ I + (A - \lambda I)t \right]
$$

#### 方法三：相似对角化与约当标准型法

若存在可逆矩阵 $T$ 将 $A$ 化为对角阵或约当标准型 $T^{-1}AT = J = \operatorname{diag}(J_1, J_2, \dots)$，利用 $(T J T^{-1})^k = T J^k T^{-1}$，有 $\mathrm{e}^{At} = T \mathrm{e}^{Jt} T^{-1}$。其中 $r$ 阶约当块 $J_i = \begin{bmatrix} \lambda & 1 & \cdots & 0 \\ & \lambda & \ddots & \vdots \\ & & \ddots & 1 \\ & & & \lambda \end{bmatrix}$ 拆成可交换的 $\lambda I + N$（$N$ 为超对角幂零阵），直接写出模板：

$$
\mathrm{e}^{J_i t} = \mathrm{e}^{\lambda t} \begin{bmatrix} 1 & t & \dfrac{t^2}{2!} & \cdots & \dfrac{t^{r-1}}{(r-1)!} \\[6pt] 0 & 1 & t & \cdots & \dfrac{t^{r-2}}{(r-2)!} \\[4pt] \vdots & & \ddots & \ddots & \vdots \\[4pt] 0 & 0 & \cdots & 0 & 1 \end{bmatrix}
$$

## 3. 非齐次状态方程的全解、传递函数矩阵与坐标变换

### 3.1 全响应公式（零输入响应 + 零状态响应）

现在把控制输入 $Bu(t)$ 加回来，解 $\dot{x}(t) = Ax(t) + Bu(t),\ x(t_0) = x_0$。
模仿高数一阶线性微分方程的积分因子法：移项成 $\dot{x}(t) - Ax(t) = Bu(t)$，两边同时左乘 $\mathrm{e}^{-At}$，左边完美合并成一个全导数 $\dfrac{\mathrm{d}}{\mathrm{d}t}\left[\mathrm{e}^{-At}x(t)\right] = \mathrm{e}^{-At}Bu(t)$！从 $t_0$ 到 $t$ 两边积分后再左乘 $\mathrm{e}^{At}$，一气呵成拿到现代控制最核心的**状态全响应公式**：

$$
x(t) = \underbrace{\mathrm{e}^{A(t - t_0)} x(t_0)}_{\text{零输入响应（自由运动）}} + \underbrace{\int_{t_0}^{t} \mathrm{e}^{A(t - \tau)} B u(\tau)\,\mathrm{d}\tau}_{\text{零状态响应（强迫运动）}}
$$

（在 $t_0 = 0$ 的考场常规题中，即 $x(t) = \mathrm{e}^{At}x(0) + \int_0^t \mathrm{e}^{A(t-\tau)}Bu(\tau)\,\mathrm{d}\tau$，也可以在复频域直接算 $X(s) = (sI-A)^{-1}x(0) + (sI-A)^{-1}BU(s)$ 再反变换！）

**考场手算单位阶跃响应省时秘籍**：期末考题十有八九给的是单位阶跃输入 $u(t) = 1(t)$（常数 $1$）。此时换元 $\eta = t - \tau$，积分变为 $\left(\int_0^t \mathrm{e}^{A\eta}\,\mathrm{d}\eta\right) b$：

- 如果矩阵 **$A$ 可逆（$\det A \ne 0$，即无零特征值）**，不用逐个元素算指数定积分，直接套矩阵积分公式：

$$
\int_0^t \mathrm{e}^{A\eta}\,\mathrm{d}\eta = A^{-1}\left(\mathrm{e}^{At} - I\right) = \left(\mathrm{e}^{At} - I\right)A^{-1}
$$

- 如果 $A$ 不可逆（含 $\lambda = 0$），老老实实先把列向量 $\mathrm{e}^{A\eta}b$ 算出来（只有 $n$ 个标量函数！千万别去积分整个 $n\times n$ 矩阵！），再对那 $n$ 个标量函数从 $0$ 到 $t$ 求定积分，省一半草稿纸！算完同样**代 $t=0$ 检验 $x(0)$ 是否等于题给初值**！

### 3.2 传递函数矩阵与非奇异线性变换

1. **由状态空间求传递函数矩阵**：令初态 $x(0) = 0$，对动态方程取拉氏变换得 $X(s) = (sI - A)^{-1}BU(s)$，代入 $Y(s) = CX(s) + DU(s)$，立刻得到：

   $$
   G(s) = C(sI - A)^{-1}B + D = \frac{C \operatorname{adj}(sI - A) B + \det(sI - A) D}{\det(sI - A)}
   $$

2. **非奇异线性变换（换基底 / 坐标变换）**：取任意可逆方阵 $P \in \mathbb{R}^{n \times n}$，定义新状态向量 $\hat{x}(t) = Px(t)$（反解 $x = P^{-1}\hat{x}$）。代入原方程：

$$
\dot{\hat{x}} = P\dot{x} = P(AP^{-1}\hat{x} + Bu) = (PAP^{-1})\hat{x} + (PB)u, \qquad y = (CP^{-1})\hat{x} + Du
$$

记牢这组坐标变换公式：**$\hat{A} = PAP^{-1},\ \hat{B} = PB,\ \hat{C} = CP^{-1},\ \hat{D} = D$**（注意也有部分参考书定义 $x = T\bar{x}$，那是反过来的 $T^{-1}AT$；北航董希旺课件与期末真题统一写 **$\hat{x} = Px$**，对应 **$\hat{A} = PAP^{-1}$**，一定看清题目写的是 $\hat{x}=Px$ 还是 $x=P\hat{x}$！）。

非奇异坐标变换只是给内部状态换了一把尺子，物理系统本身没变，因此具有**两大核心不变性**（以及后面两章要证的可控性、可观测性不变）：

- **系统特征多项式与特征值不变**：$\det(sI - \hat{A}) = \det\left[P(sI - A)P^{-1}\right] = \det P \cdot \det(sI - A) \cdot \det P^{-1} = \det(sI - A)$；
- **传递函数矩阵不变**：$\hat{C}(sI - \hat{A})^{-1}\hat{B} + \hat{D} = CP^{-1}\left[P(sI - A)P^{-1}\right]^{-1}PB + D = C(sI - A)^{-1}B + D$。

## 4. 内部渐近稳定 vs 外部 BIBO 稳定（必考辨析！）

回到本讲开头的那个“黑箱爆炸”悬念，现在我们可以用严格的数学语言把**内部稳定性（李雅普诺夫意义下）**和**外部稳定性（有界输入有界输出 BIBO）**彻底分清了：

1. **内部稳定性（看零输入方程 $\dot{x} = Ax$ 的所有状态轨线）**：
   - **李雅普诺夫意义稳定（临界稳定或渐近稳定）**：任意小初态扰动引起的轨线始终有界。对 LTI 系统，充要条件是 $A$ 的所有特征值实部 $\operatorname{Re}(\lambda_i) \le 0$，且**凡是落在虚轴上（$\operatorname{Re}\lambda_i = 0$）的特征值，其约当块阶数必须全部等于 $1$**（没有 $t\mathrm{e}^{j\omega t}$ 发散项）；
   - **渐近稳定（内部稳定，考场最常问！）**：不仅有界，且当 $t \to \infty$ 时对任意初态 $x(0)$ 都有 $\lim_{t\to\infty} x(t) = 0$。对 LTI 系统，**渐近稳定的充要条件是矩阵 $A$ 的全部 $n$ 个特征值都严格具有负实部：$\forall i \in \{1,\dots,n\},\ \operatorname{Re}(\lambda_i) < 0$**！
   - （补充李雅普诺夫第二方法/直接法思想：对一般非线性自治系统 $\dot{x} = f(x),\ f(0)=0$，若能找到正定标量能量函数 $V(x) > 0\ (x\ne 0), V(0)=0$，使其沿系统轨线的时间导数 $\dot{V}(x) = \left(\dfrac{\partial V}{\partial x}\right)^T f(x)$ **负定**，则原点渐近稳定；若 $\dot{V}(x)$ 半负定则李雅普诺夫稳定；若 $\dot{V}(x)$ 正定则不稳定。）

2. **外部 BIBO 稳定性（只看零初态输入输出传递函数 $G(s) = C(sI - A)^{-1}B + D$）**：
   - 充要条件是：**分子分母彻底约去公因式之后的传递函数 $G(s)$**，其剩余的所有极点都严格位于左半开平面（$\operatorname{Re}(p_j) < 0$）！

把这两条摆在一起，考场必考的逻辑链一清二楚：

- 若系统**渐近稳定**（$A$ 的所有特征值都在左半平面），因为 $G(s)$ 的极点必然是 $A$ 特征值的子集，所以**必然 BIBO 稳定**；
- 反过来，若系统 **BIBO 稳定**，它**不一定渐近稳定**！只要 $A$ 存在右半平面或虚轴上的特征值（内部不渐近稳定），但这个坏特征值在 $c(sI-A)^{-1}b$ 里恰好发生了**零极点对消**（即该不稳定模态不可控或不可观测），系统就会呈现出“外部看起来 BIBO 稳定、内部实际上发散不渐近稳定”的假象！

**思考与小练 1**（约当块与临界稳定性辨析）：已知两个三阶无输入线性定常系统的系统矩阵分别为 $A_1 = \begin{bmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & -2 \end{bmatrix}$ 与 $A_2 = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & -2 \end{bmatrix}$。它们的特征值完全相同（均为 $\lambda_1 = \lambda_2 = 0,\ \lambda_3 = -2$），请分别写出它们的状态转移矩阵 $\mathrm{e}^{A_1 t}$ 和 $\mathrm{e}^{A_2 t}$，并判断二者是否渐近稳定、是否在李雅普诺夫意义下稳定。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：两个矩阵都已经是标准约当形式！$A_1$ 中 $\lambda=0$ 对应两个 $1\times 1$ 一阶约当块，而 $A_2$ 中 $\lambda=0$ 粘成了一个 $2\times 2$ 二阶约当块，直接套约当块指数模板看里面有没有随 $t$ 无限增长的多项式项！

**完整解答**：

1. **求状态转移矩阵**：
   - $A_1 = \operatorname{diag}(0, 0, -2)$ 为对角阵：

     $$
     \mathrm{e}^{A_1 t} = \begin{bmatrix} \mathrm{e}^{0\cdot t} & 0 & 0 \\ 0 & \mathrm{e}^{0\cdot t} & 0 \\ 0 & 0 & \mathrm{e}^{-2t} \end{bmatrix} = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & \mathrm{e}^{-2t} \end{bmatrix}
     $$

   - $A_2$ 左上角为 $\lambda = 0$ 的二阶约当块 $\begin{bmatrix}0&1\\0&0\end{bmatrix}$：

     $$
     \mathrm{e}^{A_2 t} = \begin{bmatrix} 1 & t & 0 \\ 0 & 1 & 0 \\ 0 & 0 & \mathrm{e}^{-2t} \end{bmatrix}
     $$

2. **稳定性判别**：
   - 由于两个矩阵都含有实部为零的特征值 $\lambda = 0$（当 $t\to\infty$ 时 $\mathrm{e}^{A_i t} \not\to 0$），因此 **$A_1$ 和 $A_2$ 都不是渐近稳定的**。
   - 对 $A_1$：任意初态下 $x(t) = [x_1(0),\ x_2(0),\ x_3(0)\mathrm{e}^{-2t}]^T$ 始终有界（$\lambda=0$ 对应一阶约当块），故 **$A_1$ 在李雅普诺夫意义下是稳定的（临界稳定）**；
   - 对 $A_2$：当 $x_2(0) \ne 0$ 时，$x_1(t) = x_1(0) + x_2(0)t$ 随时间 $t\to\infty$ 线性发散到无穷大（$\lambda=0$ 对应二阶约当块），故 **$A_2$ 在李雅普诺夫意义下是不稳定的**！

**易错提醒**：千万别把代数重数（特征多项式里重根的个数）等同于发散！代数重数为 $2$ 但几何重数也为 $2$（能对角化成两个一阶块，如 $A_1$）依然有界；只有约当块阶数大于 $1$ 时，虚轴重根才会产生 $t^k$ 发散项。

</details>

**思考与小练 2**（2025 秋北航期末真题第六大题第 1 问）：已知单输入单输出系统的状态方程为 $\dot{x} = \begin{bmatrix} -1 & 1 \\ 2 & 0 \end{bmatrix}x + \begin{bmatrix} 0 \\ 1 \end{bmatrix}u$。(1) 求状态转移矩阵 $\mathrm{e}^{At}$；(2) 当初始状态 $x(0) = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$ 时，求系统在单位阶跃输入 $u(t) = 1(t)\ (t \ge 0)$ 作用下的全状态响应 $x(t)$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先算 $\det(\lambda I - A) = 0$ 得两个互异实特征根，用二阶两点插值公式秒出 $\mathrm{e}^{At}$（立刻代 $t=0$ 验算是不是 $I$！）；再看 $\det A = -2 \ne 0$ 可逆，直接用 $A^{-1}(\mathrm{e}^{At} - I)b$ 算零状态阶跃响应，最后代 $t=0$ 核对是不是 $\begin{bmatrix}1\\2\end{bmatrix}$！

**完整解答**：

1. **求特征值与状态转移矩阵 $\mathrm{e}^{At}$**：
   特征方程为 $\det(\lambda I - A) = \begin{vmatrix} \lambda + 1 & -1 \\ -2 & \lambda \end{vmatrix} = \lambda^2 + \lambda - 2 = (\lambda - 1)(\lambda + 2) = 0$，得 $\lambda_1 = 1,\ \lambda_2 = -2$。
   套二阶两点插值公式（$\lambda_1 - \lambda_2 = 3$）：

   $$
   \mathrm{e}^{At} = \frac{1}{3}\left[ (A + 2I)\mathrm{e}^{t} - (A - I)\mathrm{e}^{-2t} \right] = \frac{1}{3}\left( \begin{bmatrix} 1 & 1 \\ 2 & 2 \end{bmatrix}\mathrm{e}^{t} - \begin{bmatrix} -2 & 1 \\ 2 & -1 \end{bmatrix}\mathrm{e}^{-2t} \right) = \frac{1}{3}\begin{bmatrix} \mathrm{e}^{t} + 2\mathrm{e}^{-2t} & \mathrm{e}^{t} - \mathrm{e}^{-2t} \\[4pt] 2\mathrm{e}^{t} - 2\mathrm{e}^{-2t} & 2\mathrm{e}^{t} + \mathrm{e}^{-2t} \end{bmatrix}
   $$

   （自检：$t=0$ 时为 $\dfrac{1}{3}\begin{bmatrix}3&0\\0&3\end{bmatrix} = I$，无误！）

2. **求初态 $x(0)=[1,\ 2]^T$ 与单位阶跃 $u(t)=1(t)$ 下的全响应 $x(t)$**：
   - **零输入响应 $\mathrm{e}^{At}x(0)$**（注意到 $A\begin{bmatrix}1\\2\end{bmatrix} = \begin{bmatrix}1\\2\end{bmatrix}$ 恰为 $\lambda_1=1$ 的特征向量！）：

     $$
     x_{zi}(t) = \mathrm{e}^{At}\begin{bmatrix} 1 \\ 2 \end{bmatrix} = \frac{1}{3}\begin{bmatrix} (\mathrm{e}^t + 2\mathrm{e}^{-2t}) + 2(\mathrm{e}^t - \mathrm{e}^{-2t}) \\[4pt] (2\mathrm{e}^t - 2\mathrm{e}^{-2t}) + 2(2\mathrm{e}^t + \mathrm{e}^{-2t}) \end{bmatrix} = \begin{bmatrix} \mathrm{e}^{t} \\[4pt] 2\mathrm{e}^{t} \end{bmatrix}
     $$

   - **零状态响应 $\int_0^t \mathrm{e}^{A\eta}b\,\mathrm{d}\eta$**：先取 $\mathrm{e}^{At}$ 的第 2 列（因为 $b = \begin{bmatrix}0\\1\end{bmatrix}$！）得 $\mathrm{e}^{A\eta}b = \dfrac{1}{3}\begin{bmatrix} \mathrm{e}^{\eta} - \mathrm{e}^{-2\eta} \\ 2\mathrm{e}^{\eta} + \mathrm{e}^{-2\eta} \end{bmatrix}$，直接对两个标量从 $0$ 到 $t$ 积分（比求 $A^{-1}$ 还要快！）：

     $$
     x_{zs}(t) = \frac{1}{3}\begin{bmatrix} \int_0^t (\mathrm{e}^{\eta} - \mathrm{e}^{-2\eta})\,\mathrm{d}\eta \\[6pt] \int_0^t (2\mathrm{e}^{\eta} + \mathrm{e}^{-2\eta})\,\mathrm{d}\eta \end{bmatrix} = \frac{1}{3}\begin{bmatrix} (\mathrm{e}^t - 1) + \tfrac{1}{2}(\mathrm{e}^{-2t} - 1) \\[6pt] 2(\mathrm{e}^t - 1) - \tfrac{1}{2}(\mathrm{e}^{-2t} - 1) \end{bmatrix} = \begin{bmatrix} \tfrac{1}{3}\mathrm{e}^t + \tfrac{1}{6}\mathrm{e}^{-2t} - \tfrac{1}{2} \\[6pt] \tfrac{2}{3}\mathrm{e}^t - \tfrac{1}{6}\mathrm{e}^{-2t} - \tfrac{1}{2} \end{bmatrix}
     $$

   - **合并得全响应**：

     $$
     x(t) = x_{zi}(t) + x_{zs}(t) = \begin{bmatrix} \dfrac{4}{3}\mathrm{e}^{t} + \dfrac{1}{6}\mathrm{e}^{-2t} - \dfrac{1}{2} \\[8pt] \dfrac{8}{3}\mathrm{e}^{t} - \dfrac{1}{6}\mathrm{e}^{-2t} - \dfrac{1}{2} \end{bmatrix} \quad (t \ge 0)
     $$

   （终局自检：代 $t=0$ 得 $[\tfrac{4}{3}+\tfrac{1}{6}-\tfrac{1}{2},\ \tfrac{8}{3}-\tfrac{1}{6}-\tfrac{1}{2}]^T = [1,\ 2]^T$；求导验 $\dot{x}(0) = [1,\ 3]^T$，而 $Ax(0)+bu(0) = [1,\ 2]^T + [0,\ 1]^T = [1,\ 3]^T$，连导数都百分百吻合！）

**易错提醒**：看清上面算零状态积分时的巧劲了吗？因为 $b = \begin{bmatrix}0\\1\end{bmatrix}$，先乘 $b$ 直接把 $2\times 2$ 矩阵缩成了 $2\times 1$ 列向量（只剩两行），再做标量定积分 $\int_0^t \mathrm{e}^{-2\eta}\,\mathrm{d}\eta = -\dfrac{1}{2}(\mathrm{e}^{-2t} - 1)$，注意上限减下限 **$-\mathrm{e}^0 = -1$ 常数项绝对不能漏掉**！

</details>

**思考与小练 3**（2025 习题课题九 & 2022 真题第六题同类：含参 BIBO 稳定与内部稳定对比）：设系统动态方程为 $\dot{x} = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ -a & -b & -2 \end{bmatrix}x + \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}u,\ y = \begin{bmatrix} 1 & -2 & 1 \end{bmatrix}x$（其中 $a, b$ 为实常数）。(1) 求系统**渐近稳定**时 $a, b$ 应满足的条件；(2) 求系统 **BIBO 稳定**时 $a, b$ 应满足的全部条件（写出全部可能情况！）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：这是一道拉开 10 分差距的北航压轴级好题！第 1 问直接对特征多项式用三阶劳斯判据；第 2 问先写出传递函数 $G(s) = \dfrac{s^2 - 2s + 1}{s^3 + 2s^2 + bs + a} = \dfrac{(s-1)^2}{D(s)}$——看到分子有个二重右半平面零点 $(s-1)^2$ 了吗？除了“不约分本身就渐近稳定”之外，如果分母恰好含有 $(s-1)$ 甚至 $(s-1)^2$ 把不稳定极点约掉了，照样能 BIBO 稳定！

**完整解答**：

1. **渐近稳定条件（内部稳定）**：
   因为 $A$ 为友矩阵（可控标准型），特征多项式直接按底行相反数读出：

   $$
   D(s) = \det(sI - A) = s^3 + 2s^2 + bs + a
   $$

   全部特征值实部严格小于 $0$，由三阶劳斯判据得充要条件为：

   $$
   a > 0, \quad b > 0, \quad \text{且 } 2b > a
   $$

2. **BIBO 稳定条件（分三种互斥情况穷尽讨论！）**：
   由伴随标准型性质，传递函数直接按 $c = [1,\ -2,\ 1]$ 读出分子系数：

   $$
   G(s) = c(sI - A)^{-1}b = \frac{s^2 - 2s + 1}{s^3 + 2s^2 + bs + a} = \frac{(s - 1)^2}{s^3 + 2s^2 + bs + a}
   $$

   要使约分后的 $G(s)$ 所有剩余极点均位于左半开平面，按 $s = 1$ 是否为分母 $D(s)$ 的根分类：

   - **情况一（无 $s=1$ 极点，或虽约去但原分母本来就全在左半平面）**：即原系统本身渐近稳定，满足 **$a > 0,\ b > 0,\ 2b > a$**。
   - **情况二（分母含单重根 $s = 1$，被分子约掉一个 $(s-1)$ 后剩余二次因式稳定）**：
     令 $D(s) = (s - 1)(s^2 + p s + q) = s^3 + (p - 1)s^2 + (q - p)s - q$。比对二次项系数 $p - 1 = 2 \implies p = 3 > 0$！
     于是 $D(s) = (s - 1)(s^2 + 3s + q)$，其中 $b = q - 3,\ a = -q$。约去一个 $(s-1)$ 后，$G(s) = \dfrac{s - 1}{s^2 + 3s + q}$。要使剩余二阶极点全在左半开平面，充要条件是 $q > 0$（注意若 $q$ 使 $s=1$ 再成根归入情况三），代回 $a, b$ 即得：

     $$
     a + b = -3 \quad \text{且} \quad b > -3 \quad (\text{等价于 } a < 0,\ a + b = -3)
     $$

   - **情况三（分母恰好含二重根 $(s - 1)^2$，被分子完全约光！）**：
     令 $D(s) = (s - 1)^2(s + r) = (s^2 - 2s + 1)(s + r) = s^3 + (r - 2)s^2 + (1 - 2r)s + r$。比对二次项 $r - 2 = 2 \implies r = 4 > 0$！
     此时 $D(s) = (s - 1)^2(s + 4) = s^3 + 2s^2 - 7s + 4$，约分后 $G(s) = \dfrac{1}{s + 4}$，唯一剩余极点为 $-4 < 0$，BIBO 稳定！此时对应孤立参数点：**$a = 4,\ b = -7$**（注意代入验证它恰满足 $q = -a = -4$？不对，情况二里 $D(1)=0 \iff 1 + 2 + b + a = 0 \iff a + b = -3$，当 $a=4, b=-7$ 时 $a+b=-3$ 已经包含在 $D(s)=(s-1)(s^2+3s-4)=(s-1)^2(s+4)$ 中！在情况二中若只要求 $s^2+3s+q$ 稳定排除了 $q=-4$，所以单独补上 **$a = 4,\ b = -7$** 才真正做到不重不漏！）。

   综上，BIBO 稳定的完整充要条件是以下三组之一的并集：

   1. $a > 0,\ b > 0,\ 2b > a$；
   2. $a + b = -3$ 且 $b > -3$；
   3. $a = 4,\ b = -7$。

**易错提醒**：绝大部分同学在做情况二时写出 $D(s) = (s-1)(s^2+3s+q)$ 后只想到令 $q > 0$（即 $b > -3$），却忘了分子是 **$(s-1)^2$ 二重零点**——当 $q = -4$ 时二次因式自己又拆出一个 $(s-1)(s+4)$，第二个 $(s-1)$ 照样能被分子第二个 $(s-1)$ 吃掉！这正是董希旺课件第 9 章思考压轴题专门设计的精妙之处。

</details>
