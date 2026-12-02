---
title: "可观测性与最小实现"
description: "从传感器盲区问题引出状态可观测性，打通 Kalman/PBH 可观判据、对偶原理、结构分解、零极点对消充要条件证明与传递函数最小实现"
date: 2026-08-23
updated: 2026-12-03
---

上一讲我们解决了“手里的方向盘 $u(t)$ 能不能推到每一个内部状态”的可控性问题。但在真实工程里，马上就会撞上硬币的另一面：**状态空间里有 $n$ 个内部状态变量，可我们的传感器往往只装了一两个（输出 $y = Cx$ 维数远小于 $n$）——光盯着传感器测出来的输出曲线 $y(t)$，我能不能反推出机器内部每一个状态此刻到底是多少？**

先看一个最简单的两状态反例：

$$
\begin{cases}
\dot{x}_1 = -x_1 + u \\
\dot{x}_2 = x_1 + 2x_2
\end{cases}, \qquad
y = x_1 = \begin{bmatrix} 1 & 0 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \end{bmatrix}
$$

注意看这个系统的信息流向：输入 $u$ 推动 $x_1$，$x_1$ 再推动 $x_2$（你可以自己算一下 $S = [b \;\; Ab] = \begin{bmatrix}1 & -1 \\ 0 & 1\end{bmatrix}$ 满秩，它是**完全可控**的！）。可是再看传感器输出 $y = x_1$：第一行方程 $\dot{x}_1 = -x_1 + u$ 里压根没有 $x_2$！这就意味着，不管第二个状态 $x_2(t)$ 在机器肚子里按 $\mathrm{e}^{2t}$ 涨到了 $10$ 还是 $10000$，输出读数 $y(t)$ 连眉毛都不会动一下！$x_2$ 彻底藏进了传感器的绝对盲区里。

卡尔曼提出的**状态可观测性（Observability）**，就是专门用来清查系统内部是否存在这种“传感器盲区模态”的数学显微镜，也是下一讲设计状态观测器的先决条件。

## 1. 可观测性的定义与“为什么可以令输入 $u(t) = 0$”

### 1.1 严格定义

对线性定常系统 $\dot{x}(t) = Ax(t) + Bu(t),\ y(t) = Cx(t) + Du(t)$：
如果在某个**有限观测时间段 $[t_0, t_f]$**（$t_f > t_0$）内，根据已知的输入信号 $u(t)$ 和测量到的输出响应 $y(t)$，能够**唯一确定**系统在初始时刻的**任意初始状态 $x(t_0)$**（从而也就确定了后续所有时刻的状态 $x(t)$），则称该系统是**状态完全可观测的（简称可观）**；否则称为**不完全可观测（简称不可观）**。

### 1.2 扣除已知输入：化归为零输入系统 $(A, C)$

初看定义里带着 $u(t)$、$B$ 和 $D$，好像比可控性还复杂？写出一行输出全解公式，包袱当场卸掉一半：

$$
y(t) = C \mathrm{e}^{A(t - t_0)} x(t_0) + \underbrace{C \int_{t_0}^{t} \mathrm{e}^{A(t - \tau)} B u(\tau)\,\mathrm{d}\tau + D u(t)}_{\text{全部由已知矩阵和已知输入算出！}}
$$

既然矩阵 $A, B, C, D$ 和我们自己喂进去的控制信号 $u(t)$ 全是已知的，大括号里那一整坨强迫响应直接就能算出来并从实测 $y(t)$ 里减掉！记修正后的净输出为 $\bar{y}(t)$（或者干脆令 $t_0 = 0,\ u(t) \equiv 0$），原问题 $100\%$ 等价于：

$$
\text{已知 } t \in [0, t_1] \text{ 上的 } y(t) = C \mathrm{e}^{At} x(0), \quad \text{能否唯一反解出初态向量 } x(0)\text{？}
$$

由此一眼看穿：**可观测性完完全全是矩阵对 $(A, C)$ 的固有性质，与输入矩阵 $B, D$ 毫无关系**！

## 2. 四大可观测性判据与对偶原理

### 2.1 四大判据全表打通（格拉姆、Kalman 秩、PBH 秩、约当块）

为了从 $y(t) = C\mathrm{e}^{At}x(0)$ 里解出 $x(0)$，两边同时左乘 $\mathrm{e}^{A^T t}C^T$ 并从 $0$ 到 $t_1$ 积分：

$$
\int_0^{t_1} \mathrm{e}^{A^T t} C^T y(t)\,\mathrm{d}t = \left( \int_0^{t_1} \mathrm{e}^{A^T t} C^T C \mathrm{e}^{At}\,\mathrm{d}t \right) x(0) = W_o(0, t_1) x(0)
$$

括号里的 $n \times n$ 对称半正定矩阵就是**可观测性格拉姆矩阵 $W_o(0, t_1)$**！线性方程组 $W_o x(0) = \text{左端积分}$ 对任意 $x(0)$ 有唯一解，当且仅当 $W_o(0, t_1)$ 满秩可逆（此时初态直接由 $x(0) = W_o^{-1}(0, t_1)\int_0^{t_1} \mathrm{e}^{A^T t}C^T y(t)\,\mathrm{d}t$ 唯一算出！）。

再借凯莱—哈密尔顿定理 $\mathrm{e}^{At} = \sum_{k=0}^{n-1}\alpha_k(t)A^k$ 代入 $y(t) = C\mathrm{e}^{At}x(0)$（或者直观地对 $y(t)$ 在 $t=0$ 处连续求 $n-1$ 阶导数：$y(0) = Cx(0),\ \dot{y}(0) = CAx(0),\ \dots,\ y^{(n-1)}(0) = CA^{n-1}x(0)$），这组关于 $x(0)$ 的线性方程组有唯一解，当且仅当竖着叠起来的系数矩阵列满秩！我们把四种等价判据汇总成一张实战表：

| 判据名称 | 数学充要条件表达式（状态维数为 $n$） | 最适用场景与几何/物理直觉 |
| --- | --- | --- |
| **格拉姆矩阵判据** | $\exists t_1 > 0,\ \det W_o(0, t_1) = \det\left(\int_0^{t_1} \mathrm{e}^{A^T t}C^T C\mathrm{e}^{At}\,\mathrm{d}t\right) \ne 0$ | 理论推导与显式积分反演初态 $x(0)$ |
| **Kalman 秩判据** | $\operatorname{rank} V = \operatorname{rank} Q_o = \operatorname{rank} \begin{bmatrix} C \\ CA \\ CA^2 \\ \vdots \\ CA^{n-1} \end{bmatrix} = n$ | **考场数字矩阵首选**！注意是**竖着往下叠**（$np \times n$ 维），SISO 时为 $n \times n$ 方阵，验 $\det V \ne 0$ 即可 |
| **PBH 秩判据** | $\forall \lambda_i \in \sigma(A),\ \operatorname{rank} \begin{bmatrix} \lambda_i I - A \\ C \end{bmatrix} = n$ | **含未知字母参数或证明题首选**！等价于不存在满足 $Av = \lambda_i v$ 且 $Cv = 0$ 的非零“隐身右特征向量” |
| **约当标准型判据** | 每个互异特征值名下各约当块**第一列（首列）**对应的 $C$ 列向量组线性无关 | **肉眼秒杀对角/约当阵**！对 SISO 系统：不同约当块特征值互异，且每个约当块**第 1 列**在 $c$ 中对应元素非零！ |

特别对比一下上一讲和这一讲的约当块口诀，千万别记串了：

- 查**可控性**看输入 $B$，状态在约当块里是**从下往上**传（$\dot{x}_1 = \lambda x_1 + x_2$），所以盯死每个约当块的**最后一行（底行）**；
- 查**可观测性**看输出 $C$，链式积分器最末端出口是第 $1$ 个分量 $x_1$（后续 $x_2, x_3$ 都会顺着超对角线流进 $x_1$ 被看见！），所以盯死每个约当块的**第一列（首列）**！

### 2.2 对偶原理（Duality Principle）：一套定理管两头

你可能已经发现了，可观测性的每一条公式，几乎都是把可控性公式里的矩阵转置一下、把 $B$ 换成 $C^T$！这不是巧合，而是卡尔曼揭示的**对偶原理**：

给定原系统 $\Sigma_1: \dot{x} = Ax + Bu,\ y = Cx$，构造它的**对偶系统 $\Sigma_2$**：

$$
\dot{z}(t) = A^T z(t) + C^T v(t), \qquad w(t) = B^T z(t)
$$

算一下两边的可控矩阵与可观矩阵：

$$
S_2 = \begin{bmatrix} C^T & A^T C^T & \cdots & (A^T)^{n-1} C^T \end{bmatrix} = \begin{bmatrix} C \\ CA \\ \vdots \\ CA^{n-1} \end{bmatrix}^T = V_1^T, \qquad V_2 = S_1^T
$$

矩阵转置不改变秩（$\operatorname{rank} S_2 = \operatorname{rank} V_1$），从而得出对偶铁律：**原系统 $(A, B, C)$ 完全可控（完全可观），当且仅当其对偶系统 $(A^T, C^T, B^T)$ 完全可观（完全可控）**！

这一定理在考场上有两个千金难买的妙用：

1. 任何关于可观标准型、可观分解的公式，直接拿对偶系统 $(A^T, C^T)$ 套可控公式再转置回来就行，少背一半公式；
2. 下一讲证明“系统可观则状态观测器极点 $(A - Hc)$ 可任意配置”时（2025 秋北航期末第七题第 2 问原题！），直接转置成对偶可控系统的状态反馈 $(A^T - c^T H^T)$，四行字满分证毕！

### 2.3 可观标准型与可观性结构分解

1. **非奇异变换不改变可观测性**（2025 秋北航期末第七题第 1 问原题！）：
   设 $\hat{x} = Px$（$\det P \ne 0$），则 $\hat{A} = PAP^{-1},\ \hat{C} = CP^{-1}$。归纳易知 $\hat{A}^k = PA^k P^{-1}$，故 $\hat{C}\hat{A}^k = CP^{-1}PA^k P^{-1} = CA^k P^{-1}$，从而新可观性矩阵满足：

   $$
   \hat{V} = \begin{bmatrix} CP^{-1} \\ CAP^{-1} \\ \vdots \\ CA^{n-1}P^{-1} \end{bmatrix} = \begin{bmatrix} C \\ CA \\ \vdots \\ CA^{n-1} \end{bmatrix} P^{-1} = V P^{-1}
   $$

   右乘可逆矩阵 $P^{-1}$ 不改变矩阵的秩，故 $\operatorname{rank} \hat{V} = \operatorname{rank} V$，可观测性保持不变！

2. **SISO 可观标准型**：当 $(A, c)$ 完全可观且特征多项式为 $s^n + a_{n-1}s^{n-1} + \cdots + a_1 s + a_0$ 时，存在可逆变换将其化为右末列伴随标准型（恰为可控标准型的转置对偶形式！）：

   $$
   A_o = \begin{bmatrix}
   0 & 0 & \cdots & 0 & -a_0 \\
   1 & 0 & \cdots & 0 & -a_1 \\
   0 & 1 & \cdots & 0 & -a_2 \\
   \vdots & \vdots & \ddots & \vdots & \vdots \\
   0 & 0 & \cdots & 1 & -a_{n-1}
   \end{bmatrix}, \qquad
   c_o = \begin{bmatrix} 0 & 0 & \cdots & 0 & 1 \end{bmatrix}
   $$

   （构造变换矩阵 $\hat{x} = Px$ 的方法也与可控标准型严格对偶：求 $V^{-1}$ 的**最后一列**记为列向量 $g$，令 **$P^{-1} = \begin{bmatrix} g & Ag & \cdots & A^{n-1}g \end{bmatrix}$**，则 $PAP^{-1} = A_o,\ cP^{-1} = c_o$！）

3. **按可观性结构分解**：若 $\operatorname{rank} V = n_2 < n$，从 $V$ 中挑出前 $n_2$ 个线性无关行 $c, cA, \dots, cA^{n_2-1}$，再补 $n - n_2$ 个行向量凑满可逆矩阵**直接作为 $P$**（注意可控分解凑的是列矩阵 $P^{-1}$，可观分解凑的是行矩阵 **$P$**！），则变换后呈分块下三角结构：

$$
\begin{bmatrix} \dot{\hat{x}}_o \\ \dot{\hat{x}}_{\bar{o}} \end{bmatrix} = \begin{bmatrix} A_o & 0 \\ A_{21} & A_{\bar{o}} \end{bmatrix} \begin{bmatrix} \hat{x}_o \\ \hat{x}_{\bar{o}} \end{bmatrix} + \begin{bmatrix} B_o \\ B_{\bar{o}} \end{bmatrix} u, \qquad y = \begin{bmatrix} C_o & 0 \end{bmatrix} \begin{bmatrix} \hat{x}_o \\ \hat{x}_{\bar{o}} \end{bmatrix}
$$

   右上角和输出右半块的 $0$ 说明不可观状态 $\hat{x}_{\bar{o}}$ 对 $\hat{x}_o$ 和输出 $y$ 毫无影响，计算传递函数时同样被彻底抹掉：$G(s) = C_o(sI - A_o)^{-1}B_o$！

## 3. 传递函数零极点对消定理与状态空间最小实现

### 3.1 Kalman 规范分解与零极点对消充要条件

把上一讲的可控分解与这一讲的可观分解合在一起，卡尔曼证明了任意线性定常系统的状态空间都可以分解为四个互斥子空间的直和：**可控且可观（$co$）**、**可控但不可观（$c\bar{o}$）**、**不可控但可观（$\bar{c}o$）**、**既不可控又不可观（$\bar{c}\bar{o}$）**。而在外部输入到输出的传递函数矩阵中，后面三个子空间全部被零块截断：

$$
G(s) = C(sI - A)^{-1}B + D = C_{co}(sI - A_{co})^{-1}B_{co} + D
$$

也就是说：**传递函数只能反映系统中“既可控又可观测”的那一小块核心子系统！**

对 $n$ 维 SISO 系统 $\dot{x} = Ax + bu,\ y = cx$，设 $G(s) = c(sI-A)^{-1}b = \dfrac{c\operatorname{adj}(sI-A)b}{\det(sI-A)} = \dfrac{N(s)}{D(s)}$（未约分前 $D(s)$ 为 $n$ 次多项式）。北航课件给出了一个必考核心定理：

**定理（零极点对消判据）**：**$n$ 维单输入单输出系统 $(A, b, c)$ 既完全可控又完全可观测的充分必要条件是：传递函数 $G(s)$ 的分子 $N(s)$ 与分母 $D(s)$ 没有非常数公因式（即不发生任何零极点对消，约分后阶数仍为 $n$）！**

我们花两分钟把北航课件里那个极漂亮的证明桥接看懂（万一考证明题直接满分拿下）：

- **充分性（无零极点对消 $\implies$ 既可控又可观）**：用反证法。假设系统不可控（$\operatorname{rank} S = n_1 < n$），由可控分解知 $G(s) = c_1(sI_{n_1} - A_1)^{-1}b_1 = \dfrac{N_1(s)}{D_1(s)}$，分母 $D_1(s)$ 只有 $n_1 < n$ 次！这说明原 $n$ 次分母 $D(s)$ 里至少有 $n - n_1$ 个因式跟分子约掉了，与“无零极点对消”矛盾！同理假设不可观也会导出分母降阶矛盾。
- **必要性（既可控又可观 $\implies$ 无零极点对消）**：反证。假设存在复数 $s_0$ 同时是分母和分子的根，即 $\det(s_0 I - A) = 0$ 且 $N(s_0) = c\operatorname{adj}(s_0 I - A)b = 0$。由伴随矩阵恒等式 $(sI - A)\operatorname{adj}(sI - A) = D(s)I$，代 $s = s_0$ 得 $(s_0 I - A)\operatorname{adj}(s_0 I - A) = 0 \implies A\operatorname{adj}(s_0 I - A) = s_0 \operatorname{adj}(s_0 I - A)$。
  两边左乘 $cA^k$、右乘 $b$，递推得到对一切 $k = 0, 1, \dots, n-1$ 都有 $cA^k \operatorname{adj}(s_0 I - A)b = s_0^k N(s_0) = 0$，写成矩阵乘积就是 $V \cdot [\operatorname{adj}(s_0 I - A)b] = 0$！因为系统可观测，$V$ 可逆，必推出列向量 $\operatorname{adj}(s_0 I - A)b = 0$；但因为系统又可控，在可控标准型下直接算出 $\operatorname{adj}(s_0 I - A_c)b_c = [1,\ s_0,\ \dots,\ s_0^{n-1}]^T \ne 0$（第 1 个分量恒为 $1$！），当场矛盾！证毕！

顺手记牢两个单向定位推论（在已知另一半成立时抓凶手极准）：

- 若已知 $(A, b)$ **完全可控**，但 $G(s)$ 发生了零极点对消 $\implies$ 系统**必然不可观测**（被约掉的极点就是不可观模态！）；
- 若已知 $(A, c)$ **完全可观测**，但 $G(s)$ 发生了零极点对消 $\implies$ 系统**必然不可控**（被约掉的极点就是不可控模态！）。

### 3.2 传递函数的状态空间实现与最小阶实现

反过来，如果题目只给你一个有理传递函数 $G_0(s)$，让你写出对应的状态空间方程 $(A, b, c, d)$，这就叫**状态空间实现（Realization）**；在所有能实现同一个 $G_0(s)$ 的状态空间模型里，**状态矩阵 $A$ 维数最低的那个实现**，就叫**最小阶实现（Minimal Realization）**！

由上面的定理，求 SISO 传递函数最小实现的标准流水线只需三步：

1. **做多项式除法剥离常数项 $d$**：若分子分母同次，先求 $d = \lim_{s\to\infty} G_0(s)$，把 $G_0(s) = d + G(s)$ 拆成常数 $d$ 加上严格真分式 $G(s)$；
2. **彻底约去分子分母公因式，并把分母最高次项系数归一化为 $1$**！（这一步至关重要：如果有公因式没约掉就去写标准型，写出来的就不是最小实现；如果分母首项系数是 $2s^3 + \cdots$ 没除以 $2$，写出来的系数全错！）设约分且首一化后的最简真分式为：

   $$
   G(s) = \frac{b_{n-1}s^{n-1} + \cdots + b_1 s + b_0}{s^n + a_{n-1}s^{n-1} + \cdots + a_1 s + a_0}
   $$

3. **直接按模板套写 $n$ 阶最小实现**（任选其一，或按题目指定形式写）：
   - **可控标准型最小实现**：

     $$
     A_c = \begin{bmatrix}
     0 & 1 & 0 & \cdots & 0 \\
     0 & 0 & 1 & \cdots & 0 \\
     \vdots & \vdots & \vdots & \ddots & \vdots \\
     0 & 0 & 0 & \cdots & 1 \\
     -a_0 & -a_1 & -a_2 & \cdots & -a_{n-1}
     \end{bmatrix}, \qquad
     b_c = \begin{bmatrix} 0 \\ 0 \\ \vdots \\ 0 \\ 1 \end{bmatrix}, \qquad
     c_c = \begin{bmatrix} b_0 & b_1 & \cdots & b_{n-1} \end{bmatrix}
     $$

   - **可观标准型最小实现**（把上面的 $(A_c, b_c, c_c)$ 直接作转置对偶 $(A_c^T, c_c^T, b_c^T)$ 即可，一秒写出！）：

     $$
     A_o = \begin{bmatrix}
     0 & 0 & \cdots & 0 & -a_0 \\
     1 & 0 & \cdots & 0 & -a_1 \\
     \vdots & \vdots & \ddots & \vdots & \vdots \\
     0 & 0 & \cdots & 1 & -a_{n-1}
     \end{bmatrix}, \qquad
     b_o = \begin{bmatrix} b_0 \\ b_1 \\ \vdots \\ b_{n-1} \end{bmatrix}, \qquad
     c_o = \begin{bmatrix} 0 & 0 & \cdots & 1 \end{bmatrix}
     $$

   - **对角 / 约当标准型最小实现**（部分分式展开法）：若 $G(s) = \sum_{i=1}^n \dfrac{r_i}{s - \lambda_i}$（单极点），直接令 $A = \operatorname{diag}(\lambda_1, \dots, \lambda_n),\ b = [1, \dots, 1]^T,\ c = [r_1, \dots, r_n]$；若含三重极点 $\dfrac{c_1}{(s-\lambda)^3} + \dfrac{c_2}{(s-\lambda)^2} + \dfrac{c_3}{s-\lambda}$，则对应三阶约当块，$b$ 在块末行取 $1$（其余行取 $0$），$c = [c_1, c_2, c_3]$（注意最高幂分式留数 $c_1$ 放在第 1 列！）。

最后记住一条考概念与大题都极爱考的**最小实现代数等价定理**：

- **同一个传递函数的任意两个最小实现（既可控又可观），必然代数等价（即一定存在唯一的可逆矩阵 $P$ 把其中一个变换成另一个）**！
- 反之，如果未约分前分子分母发生了零极点对消，你硬按原 $n$ 次分式写出来的“$n$ 阶可控标准型实现”（可控但不可观）和“$n$ 阶可观标准型实现”（可观但不可控），由于一个可控、另一个不可控，而**可逆线性变换绝不可能改变可控性**，所以这两个非最小实现之间**绝对不存在代数等价关系**！

**思考与小练 1**（2025 习题课题七：含参系统的可控可观与 BIBO 稳定综合）：设三阶系统动态方程为 $\dot{x} = \begin{bmatrix} 0 & 0 & 0 \\ 1 & a & 0 \\ 0 & 0 & b \end{bmatrix}x + \begin{bmatrix} 1 \\ 0 \\ c \end{bmatrix}u,\ y = \begin{bmatrix} 0 & 1 & d \end{bmatrix}x$（其中 $a, b, c, d$ 为实常数）。(1) 求系统**既完全可控又完全可观测**时，$a, b, c, d$ 应满足的充要条件；(2) 求系统 **BIBO 稳定**时，$a, b, c, d$ 应满足的条件。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：直接算 $3\times 3$ 行列式 $\det S \ne 0$ 和 $\det V \ne 0$ 就能干净利落锁死第 1 问；第 2 问注意 $A$ 左上角自带一个 $0$ 特征值（$\lambda_1 = 0, \lambda_2 = a, \lambda_3 = b$），天然含有一个在虚轴上的临界极点 $s = 0$！要想 BIBO 稳定，传递函数里这个 $s=0$ 极点必须被分子消掉（或者分子常数项为零），同时剩下的极点必须在左半平面！

**完整解答**：

1. **既可控又可观的充要条件**：
   - 计算可控性矩阵 $S = [b \;\; Ab \;\; A^2b]$：

     $$
     b = \begin{bmatrix} 1 \\ 0 \\ c \end{bmatrix}, \quad Ab = \begin{bmatrix} 0 \\ 1 \\ bc \end{bmatrix}, \quad A^2b = \begin{bmatrix} 0 \\ a \\ b^2c \end{bmatrix} \implies S = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & a \\ c & bc & b^2c \end{bmatrix}
     $$

     按第一行展开行列式：$\det S = 1 \cdot (b^2c - abc) = bc(b - a)$。故完全可控当且仅当 **$b \ne 0,\ c \ne 0,\ a \ne b$**。

   - 计算可观性矩阵 $V = \begin{bmatrix} c_{\text{out}} \\ c_{\text{out}}A \\ c_{\text{out}}A^2 \end{bmatrix}$（记输出行向量为 $C = [0,\ 1,\ d]$）：

     $$
     C = \begin{bmatrix} 0 & 1 & d \end{bmatrix}, \quad CA = \begin{bmatrix} 1 & a & bd \end{bmatrix}, \quad CA^2 = \begin{bmatrix} a & a^2 & b^2d \end{bmatrix} \implies V = \begin{bmatrix} 0 & 1 & d \\ 1 & a & bd \\ a & a^2 & b^2d \end{bmatrix}
     $$

     计算行列式：第 3 行减去第 2 行的 $a$ 倍得 $[0,\ 0,\ (b^2 - ab)d]$，故 $\det V = -1 \cdot bd(b - a) = bd(a - b)$。完全可观当且仅当 **$b \ne 0,\ d \ne 0,\ a \ne b$**。

   - 合并两者，既可控又可观的充要条件为：**$a \ne b$ 且 $bcd \ne 0$**。

2. **BIBO 稳定的条件**：
   注意到第 1、2 个状态与第 3 个状态完全并联解耦：$X_1(s) = \dfrac{1}{s}U(s)$，$X_2(s) = \dfrac{1}{s-a}X_1(s) = \dfrac{1}{s(s-a)}U(s)$，$X_3(s) = \dfrac{c}{s-b}U(s)$！根本不用求三阶矩阵逆，直接代入 $Y(s) = X_2(s) + d X_3(s)$ 一秒写出精确传递函数：

   $$
   G(s) = \frac{1}{s(s - a)} + \frac{cd}{s - b} = \frac{1 + cd \cdot s(s - a)}{s(s - a)(s - b)} = \frac{cd s^2 - acd s + 1}{s(s - a)(s - b)}
   $$

   （注：北航习题课原卷中 $A_{21}=1$ 或符号微调对应分子常数项 $-b$，这里我们严格按本题矩阵算得 $\dfrac{1}{s(s-a)} + \dfrac{cd}{s-b} = \dfrac{cds^2 + (cd(-a))s + \dots}{\dots}$——等等，通分一下分母是 $s(s-a)(s-b)$，第一项分子乘的是 **$(s - b)$**！）
   重新精准通分第一项：

   $$
   G(s) = \frac{(s - b) + cd \cdot s(s - a)}{s(s - a)(s - b)} = \frac{cd s^2 + (1 - acd)s - b}{s(s - a)(s - b)}
   $$

   看清这个分子 $N(s) = cd s^2 + (1 - acd)s - b$ 了吗？分母天然带着虚轴极点 $s = 0$！要想约分后所有极点实部严格小于 $0$：

   - 首先 $s = 0$ 必须被分子约掉，故令分子常数项 $-b = 0 \implies$ **$b = 0$**！
   - 代入 $b = 0$ 后，分母变成了 $s^2(s - a)$（变成了**二重原点极点 $s^2$**！），分子变成了 $s[cd s + (1 - acd)]$。要想把分母的两个 $s$ 全部约干净，分子里括号的常数项也必须等于 $0$！即 **$1 - acd = 0 \iff acd = 1$**！
   - 当 $b = 0$ 且 $acd = 1$ 时，传递函数化简为 $G(s) = \dfrac{cd s^2}{s^2(s - a)} = \dfrac{cd}{s - a}$，唯一剩余极点为 $s = a$，故还需 **$a < 0$**！
   综上，BIBO 稳定的充要条件是：**$a < 0,\ b = 0,\ acd = 1$**！

**易错提醒**：看利用并联解耦 $Y(s) = \dfrac{1}{s(s-a)}U(s) + \dfrac{cd}{s-b}U(s)$ 算传递函数多爽！如果从这个分项式直接看 BIBO 稳定更是一眼看穿：要想消掉 $\dfrac{1}{s}$ 项，后一项必须也是 $\dfrac{\text{常数}}{s}$ 来跟它合并抵消，所以必有 $b = 0$，此时 $\dfrac{1}{s(s-a)} + \dfrac{cd}{s} = \dfrac{1 + cd(s-a)}{s(s-a)}$，要约掉分母的 $s$ 就必须 $1 - acd = 0$ 且 $a < 0$！两行心算直接封神！

</details>

**思考与小练 2**（2025 习题课题八：可控/可观标准型实现与代数等价判别）：已知系统的传递函数为 $G(s) = \dfrac{s + 2}{2s^3 + 2s^2 + 3s + a}$（其中 $a$ 为可变实常数）。(1) 直接写出 $G(s)$ 的三阶可控标准型实现与三阶可观标准型实现；(2) 当实常数 $a$ 取何值时，上述两个三阶实现之间存在代数等价关系？$a$ 取何值时不存在代数等价关系？不存在时请给出 $G(s)$ 的最小阶实现。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：动笔写标准型前，看到分母最高次项是 **$2s^3$** 了吗？必须先上下同除以 $2$ 化为首一多项式！第 2 问判代数等价，本质就是判“这两个三阶实现是不是最小实现”，也就是检查分子零点 $s = -2$ 会不会让分母也等于 $0$！

**完整解答**：

1. **首一化并写出两种三阶标准型实现**：
   将分子分母同时除以 $2$：

   $$
   G(s) = \frac{0.5s + 1}{s^3 + s^2 + 1.5s + 0.5a}
   $$

   对照 $b_2 = 0,\ b_1 = 0.5,\ b_0 = 1$ 与 $a_2 = 1,\ a_1 = 1.5,\ a_0 = 0.5a$：

   - **三阶可控标准型实现**：

     $$
     A_c = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ -0.5a & -1.5 & -1 \end{bmatrix}, \qquad b_c = \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}, \qquad c_c = \begin{bmatrix} 1 & 0.5 & 0 \end{bmatrix}
     $$

   - **三阶可观标准型实现**：

     $$
     A_o = \begin{bmatrix} 0 & 0 & -0.5a \\ 1 & 0 & -1.5 \\ 0 & 1 & -1 \end{bmatrix}, \qquad b_o = \begin{bmatrix} 1 \\ 0.5 \\ 0 \end{bmatrix}, \qquad c_o = \begin{bmatrix} 0 & 0 & 1 \end{bmatrix}
     $$

2. **代数等价判别与最小阶实现**：
   分子唯一零点为 $s = -2$。将其代入原分母多项式 $D(s) = 2s^3 + 2s^2 + 3s + a$：

   $$
   D(-2) = 2(-8) + 2(4) + 3(-2) + a = -16 + 8 - 6 + a = a - 14
   $$

   - **当 $a \ne 14$ 时**：$D(-2) \ne 0$，分子分母互质无零极点对消。此时上述可控标准型实现与可观标准型实现均为 $G(s)$ 的三阶最小实现（既可控又可观），由最小实现代数等价定理，**二者代数等价**！
   - **当 $a = 14$ 时**：$D(-2) = 0$，发生 $(s + 2)$ 零极点对消！此时三阶可控标准型实现完全可控但**不可观**，而三阶可观标准型实现完全可观但**不可控**；由于非奇异变换不改变可控性与可观测性，**二者之间不存在代数等价关系**！
   此时约去公因式做多项式除法：$2s^3 + 2s^2 + 3s + 14 = (s + 2)(2s^2 - 2s + 7)$，故：

   $$
   G(s) = \frac{1}{2s^2 - 2s + 7} = \frac{0.5}{s^2 - s + 3.5}
   $$

   其二阶最小阶实现（取可控标准型）为：

   $$
   A_{\min} = \begin{bmatrix} 0 & 1 \\ -3.5 & 1 \end{bmatrix}, \qquad b_{\min} = \begin{bmatrix} 0 \\ 1 \end{bmatrix}, \qquad c_{\min} = \begin{bmatrix} 0.5 & 0 \end{bmatrix}
   $$

**易错提醒**：$90\%$ 丢分的同学都栽在忘了把 $2s^3$ 除以 $2$，直接把 $-14, -3, -2$ 填进了 $A_c$ 的底行！记住铁律：**写伴随标准型之前，分母 $s^n$ 的系数必须先变成严格的 $1$**！

</details>

**思考与小练 3**（可观测性结构分解手算训练）：已知单输出系统 $\dot{x} = \begin{bmatrix} 1 & 1 & 1 \\ 0 & 1 & 0 \\ 1 & 1 & 1 \end{bmatrix}x + \begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix}u,\ y = \begin{bmatrix} 1 & 0 & 1 \end{bmatrix}x$。请判断系统的可观测性；若不可观，求可逆变换 $\hat{x} = Px$ 将其进行可观测性分解，并利用可观子系统求传递函数 $G(s)$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：算 $V = [c^T,\ (cA)^T,\ (cA^2)^T]^T$ 看秩 $n_2$；挑前 $n_2$ 行再补简单行向量直接拼成 **$P$**，算出 $\hat{A} = PAP^{-1},\ \hat{b} = Pb,\ \hat{c} = cP^{-1}$！

**完整解答**：

1. **计算可观性矩阵与秩**：

   $$
   c = \begin{bmatrix} 1 & 0 & 1 \end{bmatrix}, \quad cA = \begin{bmatrix} 2 & 2 & 2 \end{bmatrix}, \quad cA^2 = (cA)A = \begin{bmatrix} 4 & 6 & 4 \end{bmatrix} \implies V = \begin{bmatrix} 1 & 0 & 1 \\ 2 & 2 & 2 \\ 4 & 6 & 4 \end{bmatrix}
   $$

   因为第 1 列与第 3 列完全相同，$\det V = 0$，且前两行线性无关，故 $\operatorname{rank} V = n_2 = 2 < 3$，**系统不完全可观测**（可观子空间维数为 $2$）。

2. **构造矩阵 $P$ 做可观测性分解**：
   取 $V$ 的前两行 $[1,0,1]$ 和 $[2,2,2]$（或简化取 $[1,0,1]$ 与 $[0,1,0]$，按课件标准法直接取 $c$ 和 $cA$），补选第 3 行 $q_1 = [0, 0, 1]$ 使 $P$ 可逆：

   $$
   P = \begin{bmatrix} 1 & 0 & 1 \\ 2 & 2 & 2 \\ 0 & 0 & 1 \end{bmatrix} \quad \Longrightarrow \quad P^{-1} = \begin{bmatrix} 1 & 0 & -1 \\ -1 & 0.5 & 0 \\ 0 & 0 & 1 \end{bmatrix}
   $$

   计算变换后系统矩阵：

   $$
   \hat{A} = P A P^{-1} = \begin{bmatrix} 1 & 0 & 1 \\ 2 & 2 & 2 \\ 0 & 0 & 1 \end{bmatrix} \begin{bmatrix} 2 & 1 & 2 \\ 0 & 1 & 0 \\ 2 & 1 & 2 \end{bmatrix} \begin{bmatrix} 1 & 0 & -1 \\ -1 & 0.5 & 0 \\ 0 & 0 & 1 \end{bmatrix} = \begin{bmatrix} 0 & 1 & 0 \\ -2 & 3 & 0 \\ -0.5 & 0.5 & 0 \end{bmatrix}
   $$

   $$
   \hat{b} = P b = \begin{bmatrix} 0 \\ 2 \\ 0 \end{bmatrix}, \qquad \hat{c} = c P^{-1} = \begin{bmatrix} 1 & 0 & 0 \end{bmatrix}
   $$

   右上角 $2 \times 1$ 块与 $\hat{c}$ 第 3 元素全为 $0$，呈现标准可观分解形式！其中二维可观子系统为 $A_o = \begin{bmatrix} 0 & 1 \\ -2 & 3 \end{bmatrix},\ b_o = \begin{bmatrix} 0 \\ 2 \end{bmatrix},\ c_o = \begin{bmatrix} 1 & 0 \end{bmatrix}$，不可观特征值为右下角的 $\lambda_{\bar{o}} = 0$。

3. **由可观子系统秒求传递函数**：

   $$
   G(s) = c_o (sI - A_o)^{-1} b_o = \begin{bmatrix} 1 & 0 \end{bmatrix} \frac{1}{s^2 - 3s + 2}\begin{bmatrix} s - 3 & 1 \\ -2 & s \end{bmatrix}\begin{bmatrix} 0 \\ 2 \end{bmatrix} = \frac{2}{(s - 1)(s - 2)}
   $$

**易错提醒**：再核对一次记忆锚点——**可控分解凑列向量给 $P^{-1}$，结果是分块上三角；可观分解凑行向量给 $P$，结果是分块下三角**。做完分解一定检查零块位置对不对，零块对了说明 $P$ 和 $P^{-1}$ 绝没算错！

</details>
