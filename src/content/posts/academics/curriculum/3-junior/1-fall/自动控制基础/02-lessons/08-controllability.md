---
title: "线性系统的可控性"
description: "从不受控发散模态的痛点出发，打通格拉姆矩阵、Kalman 秩判据、PBH 判据与约当块判别法，手把手推导可控标准型变换矩阵 P 与可控性结构分解"
date: 2026-08-23
updated: 2026-12-03
---

上一讲最后我们撞见了一种让人脊背发凉的现象：系统的输入输出传递函数看起来稳稳当当，但内部却藏着一个发散模态。更扎心的问题来了：**如果我已经用传感器看清了这个发散的状态分量，我手里的控制输入 $u(t)$ 一定能把它拉回来吗？**

看一个两行就能看穿本质的最小反例：

$$
\begin{cases}
\dot{x}_1 = -x_1 + u \\
\dot{x}_2 = 2x_2
\end{cases}
\quad \Longleftrightarrow \quad
\dot{x} = \begin{bmatrix} -1 & 0 \\ 0 & 2 \end{bmatrix}x + \begin{bmatrix} 1 \\ 0 \end{bmatrix}u
$$

你看第二行 $\dot{x}_2 = 2x_2$：不管你的控制器设计得多高明、控制量 $u(t)$ 给一万伏还是负一万伏，它连 $x_2$ 的边都摸不着！只要初始时刻 $x_2(0) = 0.001$，它就铁了心按 $0.001\mathrm{e}^{2t}$ 一路狂奔到无穷大。

当然，实际工程里的系统矩阵 $A$ 往往不是对角阵，各个分量缠在一起，肉眼根本看不出有没有哪个隐藏方向脱离了输入 $u(t)$ 的掌控。卡尔曼提出的**状态可控性（Controllability）**理论，就是专门用来在动手设计控制器之前，先给 $(A, B)$ 做一次彻底的“操纵能力体检”。

## 1. 状态可控性的严格定义与格拉姆矩阵构造解

### 1.1 定义拆解

对于线性定常系统 $\dot{x}(t) = Ax(t) + Bu(t)$（其中 $x \in \mathbb{R}^n,\ u \in \mathbb{R}^m$）：
如果存在一个**有限终止时刻 $t_f > t_0$** 和一段无约束的分段连续输入信号 $u(t)\ (t \in [t_0, t_f])$，能够把系统从状态空间里的**任意初始状态 $x(t_0)$** 精确驱动到**任意目标终端状态 $x(t_f)$**，我们就称该系统是**状态完全可控的（简称可控）**；只要存在某一个初态或目标态在任何有限时间内都到不了，就称系统**不完全可控（简称不可控）**。

注意把握定义里的三个关键细节：

1. **对 LTI 系统，“任意初态到任意末态”、“任意初态回原点 $0$（能控性）”、“从原点 $0$ 到任意末态（能达性）”三者完全等价**！为什么？看看状态全解移项式：

   $$
   x(t_f) = \mathrm{e}^{At_f}x(0) + \int_0^{t_f} \mathrm{e}^{A(t_f - \tau)}Bu(\tau)\,\mathrm{d}\tau \quad \Longleftrightarrow \quad x(0) - \mathrm{e}^{-At_f}x(t_f) = -\int_0^{t_f} \mathrm{e}^{-A\tau}Bu(\tau)\,\mathrm{d}\tau
   $$

   因为 $\mathrm{e}^{-At_f}$ 可逆，当 $x(0)$ 和 $x(t_f)$ 跑遍整个 $\mathbb{R}^n$ 时，左边的等效差向量 $\Delta x = x(0) - \mathrm{e}^{-At_f}x(t_f)$ 依然是整个 $\mathbb{R}^n$ 里的任意向量！

2. 定义只要求“存在有限时间能推过去”，**并没有限制中间轨迹怎么走，也没规定到达 $t_f$ 之后停在那里不动**（能不能停住要看目标点是不是平衡点）；
3. **可控性完完全全是矩阵对 $(A, B)$ 的内在属性，与输出矩阵 $C, D$ 半毛钱关系都没有**！

### 1.2 可控性格拉姆（Gramian）矩阵：亲眼看见控制律长什么样

怎么判断右边那个积分 $\int_0^{t_f} \mathrm{e}^{-A\tau}Bu(\tau)\,\mathrm{d}\tau$ 能不能张成整个 $\mathbb{R}^n$？我们直接构造一个对称半正定的 $n \times n$ **可控性格拉姆矩阵**：

$$
W_c(0, t_f) = \int_0^{t_f} \mathrm{e}^{-A\tau} B B^T \mathrm{e}^{-A^T \tau}\,\mathrm{d}\tau
$$

**判据一（格拉姆判据）**：$(A, B)$ 完全可控 $\iff$ 存在 $t_f > 0$（实则对一切 $t_f > 0$），矩阵 $W_c(0, t_f)$ **非奇异（满秩正定，$\det W_c \ne 0$）**！

为什么这么神？假如 $W_c(0, t_f)$ 可逆，我们当场就能把从任意 $x(0)$ 推向任意 $x(t_f)$ 的控制输入公式写出来给你看：

$$
u(t) = -B^T \mathrm{e}^{-A^T t} W_c^{-1}(0, t_f) \left[ x(0) - \mathrm{e}^{-At_f}x(t_f) \right], \qquad t \in [0, t_f]
$$

你把它代回上面移项后的积分右边试一下：积分号刚好凑出 $W_c(0, t_f)$，跟后面的 $W_c^{-1}(0, t_f)$ 乘起来变成单位阵 $I$，当场恒等！反过来，如果 $W_c(0, t_f)$ 奇异，那就存在非零行向量 $\alpha^T \ne 0$ 使 $\alpha^T W_c(0, t_f)\alpha = \int_0^{t_f} \lVert \alpha^T \mathrm{e}^{-A\tau}B \rVert^2\,\mathrm{d}\tau = 0 \implies \alpha^T \mathrm{e}^{-A\tau}B \equiv 0$，于是任何输入在 $\alpha$ 方向上的投影恒为零，状态永远逃不出与 $\alpha$ 垂直的超平面，必然不可控！

## 2. 考场三大代数判据：Kalman 秩、PBH 秩与约当块判别

格拉姆矩阵要算矩阵指数平方积分，适合写理论证明，考场手算太慢。利用上一讲的凯莱—哈密尔顿定理 $\mathrm{e}^{-A\tau} = \sum_{k=0}^{n-1}\beta_k(\tau)A^k$，我们看到 $\alpha^T \mathrm{e}^{-A\tau}B \equiv 0$ 完全等价于 $\alpha^T B = \alpha^T AB = \cdots = \alpha^T A^{n-1}B = 0$！这一步直接生出了整个现代控制出场率最高的代数公式——

### 2.1 判据二：Kalman 可控性秩判据（数字矩阵首选！）

构造 $n \times nm$ 维的**可控性矩阵**（北航课件与标答常记作 $S$ 或 $Q_c$，SISO 系统为 $n \times n$ 方阵）：

$$
S = Q_c = \begin{bmatrix} B & AB & A^2 B & \cdots & A^{n-1} B \end{bmatrix}
$$

**系统 $(A, B)$ 完全可控的充分必要条件是**：

$$
\operatorname{rank} S = \operatorname{rank} \begin{bmatrix} B & AB & A^2 B & \cdots & A^{n-1} B \end{bmatrix} = n
$$

（对 SISO 系统，$S = [b \;\; Ab \;\; \dots \;\; A^{n-1}b]$ 是 $n \times n$ 方阵，满秩直接等价于**行列式非零 $\det S \ne 0$**！）

它的物理图像极其通透：列向量 $B$ 是输入 $u$ 第一瞬间直接推到的方向；随后经内部动力学 $A$ 一层层传导，衍生出 $AB, A^2B, \dots, A^{n-1}B$ 的速度和加速度方向；到 $A^n B$ 以后由于凯莱—哈密尔顿定理全部落回前 $n$ 步张成的子空间里，再也翻不出新花样了。只要这前 $n$ 批列向量能撑满整个 $n$ 维状态空间（秩为 $n$），就没有输入推不到的死角！

**手算省力技巧**：算 $A^2 b$ 时，**千万别先算矩阵乘法 $A^2$ 再乘 $b$**！而是先算列向量 $v_1 = Ab$，再拿 $A$ 乘刚才算出来的列向量 $v_2 = A v_1$——矩阵乘列向量比矩阵乘矩阵少算 $n$ 倍乘法！

### 2.2 判据三：PBH（Popov-Belevitch-Hautus）秩判据（带参数/证明题神器！）

当矩阵里带未知字母 $a, b, c$，或者特征值一眼就能看出来时，硬乘 $A^2 B$ 容易算花眼。这时改用 **PBH 秩判据**：

**系统 $(A, B)$ 完全可控 $\iff$ 对矩阵 $A$ 的每一个特征值 $\lambda_i \in \sigma(A)$（一共只需检查至多 $n$ 个特征值！），都有**：

$$
\operatorname{rank} \begin{bmatrix} \lambda_i I - A & B \end{bmatrix} = n
$$

（注：对所有非特征值的复数 $s \notin \sigma(A)$，$sI - A$ 自身就已经满秩 $n$ 了，根本不用查！）

为什么这个式子跟 Kalman 判据等价？看看它的反面：若对某个特征值 $\lambda_i$ 不满秩（秩 $< n$），说明这 $n$ 行线性相关，即存在非零左特征向量 $\xi^T \ne 0$ 使得 $\xi^T [\lambda_i I - A \;\; B] = 0 \iff \xi^T A = \lambda_i \xi^T$ 且 $\xi^T B = 0$。于是 $\xi^T A^k B = \lambda_i^k \xi^T B = 0$，即 $\xi^T S = 0$，Kalman 矩阵不满秩！物理上，这意味着 $A$ 存在一个左特征模态方向 $\xi^T$，输入 $B$ 恰好跟它垂直正交，一点力都使不上！

### 2.3 判据四：对角标准型 / 约当标准型直观肉眼判据

如果矩阵 $A$ 已经是（或已化为）约当标准型 $J$，连秩都不用算，扫一眼直接报答案：

1. **对角阵情形** $A = \operatorname{diag}(\lambda_1, \lambda_2, \dots, \lambda_n)$：
   - 对 **SISO 系统**（$b$ 为一列）：完全可控 $\iff$ **所有特征值互不相同（$\lambda_i \ne \lambda_j$），且 $b$ 的每一行元素全不为 $0$**！（为什么特征值不能相同？如果 $\lambda_1 = \lambda_2 = \lambda$，哪怕 $b = [1, 1]^T$ 全非零，$\dot{x}_1 = \lambda x_1 + u,\ \dot{x}_2 = \lambda x_2 + u$ 相减得 $\frac{\mathrm{d}}{\mathrm{d}t}(x_1 - x_2) = \lambda(x_1 - x_2)$，两个状态的差值照样完全不受 $u$ 控制！）；
   - 对 **MIMO 系统**（$B$ 有多列）：互异特征值对应的 $B$ 行不能全为零行；若有 $r$ 个相同特征值排在对角线上，它们对应的 $B$ 的那 $r$ 个行向量必须**线性无关**！

2. **一般约当块情形**（高频概念题！）：
   设特征值 $\lambda_i$ 名下有 $k$ 个约当块，把每个约当块**最后一行**（即 $\dot{x}_{\text{底}} = \lambda_i x_{\text{底}} + b_{\text{底}} u$，整串链条的源头！）在输入矩阵 $B$ 中对应的行向量抽出来：

   - **SISO 系统完全可控 $\iff$ 同一个特征值最多只能有 $1$ 个约当块（几何重数必为 $1$！），且每个约当块最后一行对应的 $b$ 元素必非零**！（至于约当块上面几行对应的 $b$ 元素是不是 $0$ 无所谓，因为底层状态会顺着超对角线上的 $+1$ 一格格往上推！）
   - **MIMO 系统完全可控 $\iff$ 对每个互异特征值 $\lambda_i$，其名下全部 $k$ 个约当块最后一行在 $B$ 中对应的那 $k$ 个行向量线性无关**。

## 3. 可控标准型：怎么把任意可控系统变成伴随友矩阵

### 3.1 非奇异变换不改变可控性

在做标准型化简前，先确认地基牢靠：对系统作任意可逆变换 $\hat{x} = Px$，新系统的可控性矩阵为：

$$
\hat{S} = \begin{bmatrix} \hat{B} & \hat{A}\hat{B} & \cdots & \hat{A}^{n-1}\hat{B} \end{bmatrix} = \begin{bmatrix} PB & (PAP^{-1})PB & \cdots & (PA^{n-1}P^{-1})PB \end{bmatrix} = P \begin{bmatrix} B & AB & \cdots & A^{n-1}B \end{bmatrix} = P S
$$

因为可逆矩阵 $P$ 左乘不改变矩阵的秩，所以 **$\operatorname{rank} \hat{S} = \operatorname{rank}(PS) = \operatorname{rank} S$**——非奇异坐标变换绝对不改变系统的可控性！

### 3.2 SISO 可控标准型与变换矩阵 $P$ 的两种手算法（2025 秋真题必考！）

设单输入系统 $(A, b)$ 完全可控（$\operatorname{rank} S = n$），且 $A$ 的特征多项式为：

$$
\det(sI - A) = s^n + a_{n-1}s^{n-1} + \cdots + a_1 s + a_0
$$

则一定存在**唯一**的可逆变换 $\hat{x} = Px$，将系统化为北航标准约定的**可控标准型** $(A_c, b_c, c_c)$：

$$
A_c = P A P^{-1} = \begin{bmatrix}
0 & 1 & 0 & \cdots & 0 \\
0 & 0 & 1 & \cdots & 0 \\
\vdots & \vdots & \vdots & \ddots & \vdots \\
0 & 0 & 0 & \cdots & 1 \\
-a_0 & -a_1 & -a_2 & \cdots & -a_{n-1}
\end{bmatrix}, \qquad
b_c = P b = \begin{bmatrix} 0 \\ 0 \\ \vdots \\ 0 \\ 1 \end{bmatrix}, \qquad
c_c = c P^{-1}
$$

（注意看底行顺序：从左到右依次是常数项相反数 **$-a_0$**、一次项相反数 **$-a_1$**……一直到 **$-a_{n-1}$**，千万别排反了！一旦化成这个形状，下一章做状态反馈极点配置只需一行口算减法！）

考场上怎么亲手把这个变换矩阵 $P$ 求出来？教你两招互为验算的硬功夫：

#### 招式一：北航课件标准公式法（通用 $n$ 阶，一步到位求 $P$！）

1. 算出原可控性矩阵 $S = \begin{bmatrix} b & Ab & \cdots & A^{n-1}b \end{bmatrix}$；
2. 求逆矩阵 $S^{-1}$，**取出 $S^{-1}$ 的最后一行（第 $n$ 行）记为行向量 $h$**（它天然满足 $hb = hAb = \cdots = hA^{n-2}b = 0,\ hA^{n-1}b = 1$）；
3. 像搭积木一样往下乘 $A$，直接拼出变换矩阵 $P$：

$$
P = \begin{bmatrix} h \\ hA \\ hA^2 \\ \vdots \\ hA^{n-1} \end{bmatrix}
$$

我们来拿一个三阶实例（董希旺课件原例）手算一遍：$A = \begin{bmatrix} -2 & 2 & -1 \\ 0 & -2 & 0 \\ 1 & -4 & 0 \end{bmatrix},\ b = \begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix}$。

- 第 1 步算 $S$：$Ab = \begin{bmatrix} 1 \\ -2 \\ -4 \end{bmatrix}$，$A^2 b = A(Ab) = \begin{bmatrix} -2 \\ 4 \\ 9 \end{bmatrix}$，故 $S = \begin{bmatrix} 0 & 1 & -2 \\ 1 & -2 & 4 \\ 1 & -4 & 9 \end{bmatrix}$；
- 第 2 步求最后一行 $h$（其实连整个 $S^{-1}$ 都不用全求！只解线性方程组 $h S = [0,\ 0,\ 1]$ 即可！）：设 $h = [h_1,\ h_2,\ h_3]$：
  - 第 1 列：$h_2 + h_3 = 0 \implies h_2 = -h_3$；
  - 第 2 列：$h_1 - 2h_2 - 4h_3 = 0 \implies h_1 - 2h_3 = 0 \implies h_1 = 2h_3$；
  - 第 3 列：$-2h_1 + 4h_2 + 9h_3 = 1 \implies -4h_3 - 4h_3 + 9h_3 = h_3 = 1$！
  三秒钟口算出 **$h = \begin{bmatrix} 2 & -1 & 1 \end{bmatrix}$**！（省去了求整个三阶伴随矩阵的九个余子式！）

- 第 3 步叠出 $P$：
  - $h = \begin{bmatrix} 2 & -1 & 1 \end{bmatrix}$
  - $hA = \begin{bmatrix} 2 & -1 & 1 \end{bmatrix}\begin{bmatrix} -2 & 2 & -1 \\ 0 & -2 & 0 \\ 1 & -4 & 0 \end{bmatrix} = \begin{bmatrix} -3 & 2 & -2 \end{bmatrix}$
  - $hA^2 = (hA)A = \begin{bmatrix} -3 & 2 & -2 \end{bmatrix}\begin{bmatrix} -2 & 2 & -1 \\ 0 & -2 & 0 \\ 1 & -4 & 0 \end{bmatrix} = \begin{bmatrix} 4 & -2 & 3 \end{bmatrix}$
  故 $P = \begin{bmatrix} 2 & -1 & 1 \\ -3 & 2 & -2 \\ 4 & -2 & 3 \end{bmatrix}$！算特征多项式 $\det(sI - A) = s^3 + 4s^2 + 5s + 2$，直接写出可控标准型 $A_c = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ -2 & -5 & -4 \end{bmatrix},\ b_c = \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}$！

#### 招式二：双可控矩阵桥接公式 / 二阶直接待定法

另外也可以利用两边的可控性矩阵关系：$S_c = P S \implies P = S_c S^{-1}$（其中标准型的 $S_c^{-1}$ 有固定对称上三角形式）；若是二阶系统（如 2025 秋真题第六大题），直接先由 $\det(sI - A)$ 写出 $A_c$，设 $P = \begin{bmatrix} p_{11} & p_{12} \\ p_{21} & p_{22} \end{bmatrix}$ 代入 $Pb = b_c$ 和 $PA = A_c P$ 对比四个元素，十秒钟就能解完！

## 4. 不完全可控怎么办：按可控性结构分解

如果体检发现 $\operatorname{rank} S = n_1 < n$（系统不可控），我们能不能像外科手术一样，用坐标变换把“受控的 $n_1$ 维好子空间”和“完全失联的 $(n - n_1)$ 维死角子空间”干干净净切开？

**可控性分解定理**：设 $\operatorname{rank} S = n_1 < n$。从 $S$ 的列向量中挑出前 $n_1$ 个线性无关的列（例如 $v_1 = b, v_2 = Ab, \dots, v_{n_1} = A^{n_1-1}b$），再任意补选 $n - n_1$ 个列向量 $q_1, \dots, q_{n-n_1}$ 使拼起来的 $n \times n$ 矩阵满秩可逆，将其定义为 **$P^{-1}$**：

$$
P^{-1} = \begin{bmatrix} v_1 & \cdots & v_{n_1} & q_1 & \cdots & q_{n-n_1} \end{bmatrix}, \qquad \hat{x} = Px = \begin{bmatrix} \hat{x}_c \\ \hat{x}_{\bar{c}} \end{bmatrix}
$$

（注意看清：**选出来的基向量拼成的是 $P^{-1}$，不是 $P$**！）变换后的系统必定呈现分块上三角标准结构：

$$
\begin{bmatrix} \dot{\hat{x}}_c \\ \dot{\hat{x}}_{\bar{c}} \end{bmatrix} = \begin{bmatrix} A_c & A_{12} \\ 0 & A_{\bar{c}} \end{bmatrix} \begin{bmatrix} \hat{x}_c \\ \hat{x}_{\bar{c}} \end{bmatrix} + \begin{bmatrix} B_c \\ 0 \end{bmatrix} u, \qquad y = \begin{bmatrix} C_c & C_{\bar{c}} \end{bmatrix} \begin{bmatrix} \hat{x}_c \\ \hat{x}_{\bar{c}} \end{bmatrix}
$$

盯着左下角那两个刺眼的 **$0$ 块**看，立刻读出三条黄金物理定律：

1. 子系统 $(A_c, B_c)$ 维数为 $n_1$ 且**完全可控**；
2. 不可控状态满足 $\dot{\hat{x}}_{\bar{c}} = A_{\bar{c}} \hat{x}_{\bar{c}}$——它既收不到输入 $u$，也收不到可控状态 $\hat{x}_c$ 的任何反馈影响，特征值 $\sigma(A_{\bar{c}})$ 就是**不可控模态**（只有当 $\sigma(A_{\bar{c}})$ 全部在左半开平面时，系统才叫**可镇定 stabilizable**！）；
3. 计算传递函数矩阵时，由于 $\hat{B}$ 下半块是 $0$ 且 $sI - \hat{A}$ 分块上三角求逆左下角仍是 $0$，不可控块被彻底乘零抹掉：

$$
G(s) = \begin{bmatrix} C_c & C_{\bar{c}} \end{bmatrix} \begin{bmatrix} (sI - A_c)^{-1} & * \\ 0 & (sI - A_{\bar{c}})^{-1} \end{bmatrix} \begin{bmatrix} B_c \\ 0 \end{bmatrix} = C_c (sI - A_c)^{-1} B_c
$$

这就是传递函数只保留可控部分的铁证！

**思考与小练 1**（约当标准型与 PBH 判据快速诊断）：不用计算 $A^2 B$，请直接判断下列两个系统是否完全可控，并说明理由：
(a) $A = \begin{bmatrix} -2 & 1 & 0 \\ 0 & -2 & 0 \\ 0 & 0 & -3 \end{bmatrix},\ b = \begin{bmatrix} 1 \\ 2 \\ 3 \end{bmatrix}$；
(b) $A = \begin{bmatrix} -2 & 1 & 0 \\ 0 & -2 & 0 \\ 0 & 0 & -2 \end{bmatrix},\ b = \begin{bmatrix} 1 \\ 2 \\ 3 \end{bmatrix}$，若不可控，最少把单输入 $b$ 改成几列的 $B$（写出一个具体 $B$）就能使它变为完全可控？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：两个 $A$ 都是现成的约当标准型！数清楚每个特征值有几个约当块，再盯死每个约当块**最后一行**对应的输入行！

**完整解答**：

1. **系统 (a)**：
   $A$ 有两个互异特征值：$\lambda_1 = -2$（仅含 $1$ 个二阶约当块，其最后一行即第 2 行对应 $b_2 = 2 \ne 0$）和 $\lambda_2 = -3$（仅含 $1$ 个一阶约当块，其最后一行即第 3 行对应 $b_3 = 3 \ne 0$）。满足 SISO 约当型可控充要条件，故**系统 (a) 完全可控**！

2. **系统 (b)**：
   特征值 $\lambda = -2$ 名下同时存在 **$2$ 个独立的约当块**（左上角一个二阶块，右下角一个一阶块）。对单输入系统（$m=1$），$\operatorname{rank}[-2I - A \;\; b]$ 中 $-2I - A$ 只有第 1 列非零（秩为 $1$），拼上 $1$ 列 $b$ 后总秩最多只有 $1 + 1 = 2 < 3$！故**单输入下系统 (b) 必然不可控**（无论 $b$ 填什么数都不可控！）。
   要使它完全可控，输入通道数至少要等于同一特征值下的约当块个数，即最少需要 **$m = 2$ 个独立输入（$3 \times 2$ 矩阵 $B$）**，且只需让两个约当块的最后一行（第 2 行和第 3 行）在 $B$ 中对应的两个二维行向量线性无关即可。例如取：

   $$
   B = \begin{bmatrix} 0 & 0 \\ 1 & 0 \\ 0 & 1 \end{bmatrix}
   $$

   验证 PBH 判据：$\operatorname{rank}[-2I - A \;\; B] = \operatorname{rank}\begin{bmatrix} 0 & -1 & 0 & 0 & 0 \\ 0 & 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 0 & 1 \end{bmatrix} = 3 = n$，完全可控！

**易错提醒**：在系统 (a) 中，要是把 $b$ 换成 $\begin{bmatrix} 5 \\ 0 \\ 3 \end{bmatrix}$（二阶约当块第 1 行非零、但最后一行第 2 行为 $0$），系统就**不可控**了，因为 $\dot{x}_2 = -2x_2 + 0\cdot u$ 成了源头死水！一定要看约当块的**底行**而不是顶行！

</details>

**思考与小练 2**（2025 秋北航期末真题第六大题第 3 问）：延续上一讲真题系统 $\dot{x} = \begin{bmatrix} -1 & 1 \\ 2 & 0 \end{bmatrix}x + \begin{bmatrix} 0 \\ 1 \end{bmatrix}u$。判断系统是否完全可控；若可控，请分别用“$S^{-1}$ 末行向量 $h$ 法”和“直接待定 $PA = A_c P$ 法”求出非奇异变换矩阵 $P$（令 $\hat{x} = Px$），使系统化为可控标准型，并写出该可控标准型。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先算 $S = [b \;\; Ab]$ 判满秩；再用两种方法互相对照求 $P$，最后算一下 $PAP^{-1}$ 和 $Pb$ 做闭环验算！

**完整解答**：

1. **判断可控性**：

   $$
   b = \begin{bmatrix} 0 \\ 1 \end{bmatrix}, \qquad Ab = \begin{bmatrix} -1 & 1 \\ 2 & 0 \end{bmatrix}\begin{bmatrix} 0 \\ 1 \end{bmatrix} = \begin{bmatrix} 1 \\ 0 \end{bmatrix} \quad \Longrightarrow \quad S = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}
   $$

   因为 $\det S = -1 \ne 0$（$\operatorname{rank} S = 2 = n$），故**系统完全可控**。

2. **求变换矩阵 $P$ 与可控标准型**：
   由 $\det(sI - A) = s^2 + s - 2$（即 $a_1 = 1,\ a_0 = -2$），目标可控标准型必为：

   $$
   A_c = \begin{bmatrix} 0 & 1 \\ -a_0 & -a_1 \end{bmatrix} = \begin{bmatrix} 0 & 1 \\ 2 & -1 \end{bmatrix}, \qquad b_c = \begin{bmatrix} 0 \\ 1 \end{bmatrix}
   $$

   - **方法一（$S^{-1}$ 末行 $h$ 公式法）**：
     因为 $S = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$ 自逆，即 $S^{-1} = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$，其**最后一行**为 $h = \begin{bmatrix} 1 & 0 \end{bmatrix}$！
     再算 $hA = \begin{bmatrix} 1 & 0 \end{bmatrix}\begin{bmatrix} -1 & 1 \\ 2 & 0 \end{bmatrix} = \begin{bmatrix} -1 & 1 \end{bmatrix}$。直接叠出：

     $$
     P = \begin{bmatrix} h \\ hA \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ -1 & 1 \end{bmatrix}
     $$

   - **方法二（直接待定法核对）**：
     设 $P = \begin{bmatrix} p_{11} & p_{12} \\ p_{21} & p_{22} \end{bmatrix}$。由 $Pb = b_c$ 得 $\begin{bmatrix} p_{12} \\ p_{22} \end{bmatrix} = \begin{bmatrix} 0 \\ 1 \end{bmatrix}$；再由 $PA = A_c P$：

     $$
     \begin{bmatrix} p_{11} & 0 \\ p_{21} & 1 \end{bmatrix}\begin{bmatrix} -1 & 1 \\ 2 & 0 \end{bmatrix} = \begin{bmatrix} 0 & 1 \\ 2 & -1 \end{bmatrix}\begin{bmatrix} p_{11} & 0 \\ p_{21} & 1 \end{bmatrix} \implies \begin{bmatrix} -p_{11} & p_{11} \\ 2 - p_{21} & p_{21} \end{bmatrix} = \begin{bmatrix} p_{21} & 1 \\ 2p_{11} - p_{21} & -1 \end{bmatrix}
     $$

     对比右上与右下元素立得 $p_{11} = 1,\ p_{21} = -1$，与方法一完全一致！

   故可控标准型为 $\dot{\hat{x}} = \begin{bmatrix} 0 & 1 \\ 2 & -1 \end{bmatrix}\hat{x} + \begin{bmatrix} 0 \\ 1 \end{bmatrix}u$（其中 $\hat{x} = \begin{bmatrix} 1 & 0 \\ -1 & 1 \end{bmatrix}x$）。

**易错提醒**：看公式法 $P = \begin{bmatrix} h \\ hA \end{bmatrix}$ 只用了两行乘法，连未知数都不用设！唯一要盯牢的是：**$h$ 取的是 $S^{-1}$ 的最后一行，绝不是第一行**！

</details>

**思考与小练 3**（可控性结构分解与可镇定性实战）：设三阶系统状态方程为 $\dot{x} = \begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 0 \\ 0 & 1 & 1 \end{bmatrix}x + \begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix}u,\ y = \begin{bmatrix} 1 & 0 & 0 \end{bmatrix}x$。请判断系统的可控性；若不可控，对其进行可控性结构分解，指出不可控特征值，并判断该系统是否可镇定（stabilizable）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先算 $S = [b,\ Ab,\ A^2b]$ 看秩 $n_1$ 是几；挑前 $n_1$ 列再补一个简单单位向量凑满 $3\times 3$ 可逆阵作为 **$P^{-1}$**，算出 $PAP^{-1}$ 和 $Pb$，看右下角不可控块的特征值在左半平面还是右半平面！

**完整解答**：

1. **计算可控性矩阵与秩**：

   $$
   b = \begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix}, \quad Ab = \begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix}, \quad A^2b = A(Ab) = \begin{bmatrix} 2 \\ 1 \\ 2 \end{bmatrix} \implies S = \begin{bmatrix} 0 & 1 & 2 \\ 1 & 1 & 1 \\ 0 & 1 & 2 \end{bmatrix}
   $$

   第 1 行与第 3 行完全相同，$\operatorname{rank} S = n_1 = 2 < 3$，故**系统不完全可控**（可控子空间维数为 $2$）。

2. **构造变换矩阵做可控性分解**：
   取前两列线性无关向量 $b = [0,1,0]^T,\ Ab = [1,1,1]^T$，补选 $q_1 = [0,0,1]^T$ 构成 $P^{-1}$：

   $$
   P^{-1} = \begin{bmatrix} 0 & 1 & 0 \\ 1 & 1 & 0 \\ 0 & 1 & 1 \end{bmatrix} \quad \Longrightarrow \quad P = \begin{bmatrix} -1 & 1 & 0 \\ 1 & 0 & 0 \\ -1 & 0 & 1 \end{bmatrix}
   $$

   计算变换后的矩阵（$\hat{x} = Px$）：

   $$
   \hat{A} = P A P^{-1} = \begin{bmatrix} -1 & 1 & 0 \\ 1 & 0 & 0 \\ -1 & 0 & 1 \end{bmatrix} \begin{bmatrix} 1 & 2 & 0 \\ 1 & 1 & 0 \\ 1 & 2 & 1 \end{bmatrix} = \begin{bmatrix} 0 & -1 & 0 \\ 1 & 2 & 0 \\ 0 & 0 & 1 \end{bmatrix}, \quad \hat{b} = P b = \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}, \quad \hat{c} = c P^{-1} = \begin{bmatrix} 0 & 1 & 0 \end{bmatrix}
   $$

   分解结果清晰呈现为：二维可控子系统 $A_c = \begin{bmatrix} 0 & -1 \\ 1 & 2 \end{bmatrix},\ b_c = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$；一维不可控子系统 $\dot{\hat{x}}_3 = 1 \cdot \hat{x}_3$（$A_{\bar{c}} = [1]$）。

3. **不可控模态与可镇定性结论**：
   不可控特征值为 **$\lambda_{\bar{c}} = +1 > 0$**（位于右半复平面，按 $\mathrm{e}^{+t}$ 发散）。由于存在不稳定的不可控模态，无论施加什么状态反馈都无法改变这个 $+1$ 特征值，故**该系统不可镇定**！

**易错提醒**：动手算 $P A P^{-1}$ 时，先算右边的 $A P^{-1}$（实际上 $A P^{-1}$ 的前两列根本不用重乘，因为 $P^{-1}$ 前两列就是 $b, Ab$，乘上 $A$ 直接就是刚才已经算过的 $Ab, A^2b$！只用算最后一列 $Aq_1$ 就行！），再左乘 $P$，不仅快一倍，还能彻底杜绝矩阵乘法抄错数。

</details>
