---
title: "第 15 讲：常系数系统、矩阵指数与 Jordan 结构"
description: "彻底掌握常系数齐次线性系统的实根、复根与广义特征向量递推解法，总结矩阵指数 e^{At} 四种计算流程，并建立平面系统奇点相图分类。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

在第 12 讲我们看到，变系数系统因为矩阵不交换不能直接写指数解；可一旦系数矩阵固定为实常数矩阵 $A \in \mathbb{R}^{n \times n}$：

$$
\frac{\mathrm{d}\mathbf{x}}{\mathrm{d}t} = A\mathbf{x}(t)
$$

同一个矩阵 $A$ 的任意次幂之间天生满足交换律（$A^j A^k = A^{j+k}$），于是标量指数函数 $\mathrm{e}^{at}$ 的幂级数展开就能原封不动地搬到矩阵世界里，定义出统领整个常系数线性系统理论的核心对象——**矩阵指数 $\mathrm{e}^{At}$**。这一讲几乎承包了北航期末卷倒数第二大题（12～15 分）加一道填空题的全部江山，我们把每一种特征值结构与计算套路拆解到底。

## 矩阵指数 $\mathrm{e}^{At}$ 的定义与五大性质

模仿实数泰勒级数 $\mathrm{e}^{at} = \sum_{k=0}^\infty \frac{t^k}{k!}a^k$，对任意 $n \times n$ 常矩阵 $A$ 和任意 $t \in \mathbb{R}$，定义**矩阵指数函数**（课件也记作 $\exp(At)$）：

$$
\mathrm{e}^{At} = E + At + \frac{t^2}{2!}A^2 + \cdots + \frac{t^k}{k!}A^k + \cdots = \sum_{k=0}^\infty \frac{t^k}{k!}A^k \quad (\text{规定 } A^0 = E)
$$

由范数相容性 $\left\lVert \frac{t^k}{k!}A^k \right\rVert \le \frac{\lvert t\rvert^k \lVert A\rVert^k}{k!}$，该矩阵级数在任意有限区间 $[-T, T]$ 上以收敛数值级数 $\mathrm{e}^{\lVert A\rVert T}$ 为优级数，因此**在 $(-\infty, +\infty)$ 上处处绝对收敛、且在任意紧区间上一致收敛**，可以放心地逐项求导：

$$
\frac{\mathrm{d}}{\mathrm{d}t}\bigl(\mathrm{e}^{At}\bigr) = A + tA^2 + \frac{t^2}{2!}A^3 + \cdots = A\left(E + At + \frac{t^2}{2!}A^2 + \cdots\right) = A\mathrm{e}^{At} = \mathrm{e}^{At}A
$$

结合五大核心性质（考场判断与化简必用）：

1. **零点单位阵**：代 $t = 0$ 得 $\mathrm{e}^{A \cdot 0} = E$；
2. **条件指数律（非交换红线！）**：**仅当 $AB = BA$（两矩阵可交换）时**，才有 $\mathrm{e}^{A + B} = \mathrm{e}^A \mathrm{e}^B$！若 $AB \ne BA$，一般 $\mathrm{e}^{(A + B)t} \ne \mathrm{e}^{At}\mathrm{e}^{Bt}$；
3. **恒可逆性与时间相加律**：因为 $At$ 与 $As$ 显然可交换（特别是 $At$ 与 $-At$ 可交换），对一切 $t, s \in \mathbb{R}$ 恒有 $\mathrm{e}^{A(t + s)} = \mathrm{e}^{At}\mathrm{e}^{As}$，取 $s = -t$ 立得 $\mathrm{e}^{At}$ **处处非奇异**，且逆矩阵就是把 $t$ 变负号：**$(\mathrm{e}^{At})^{-1} = \mathrm{e}^{-At}$**！
4. **相似穿透律**：若 $P$ 可逆，由 $(P^{-1}AP)^k = P^{-1}A^k P$ 逐项提 $P^{-1}, P$ 得 $\mathrm{e}^{(P^{-1}AP)t} = P^{-1}\mathrm{e}^{At}P$；
5. **行列式等于迹的指数**：由 Liouville 公式得 $\det(\mathrm{e}^{At}) = \mathrm{e}^{(\operatorname{tr} A)t}$。

把第 1 条 $\mathrm{e}^{A \cdot 0} = E$、导数 $(\mathrm{e}^{At})' = A\mathrm{e}^{At}$ 和第 3 条可逆性合在一起：**矩阵指数 $\mathrm{e}^{At}$ 正是常系数齐次系统 $\mathbf{x}' = A\mathbf{x}$ 在 $t_0 = 0$ 处的唯一标准基解矩阵**！系统的通解就是 $\mathbf{x}(t) = \mathrm{e}^{At}\mathbf{c}$，初值 $\mathbf{x}(t_0) = \mathbf{x}_0$ 的解就是 $\mathbf{x}(t) = \mathrm{e}^{A(t - t_0)}\mathbf{x}_0$。

## 求解常系数齐次系统的三类特征根通法

定义无穷级数虽然美妙，但总不能靠算无穷多项 $A^k$ 求通解。模仿标量常系数方程试探 $\mathbf{x}(t) = \mathrm{e}^{\lambda t}\mathbf{v}$（$\mathbf{v} \ne \mathbf{0}$ 为常向量），代入 $\mathbf{x}' = A\mathbf{x}$ 约掉 $\mathrm{e}^{\lambda t}$：

$$
\lambda\mathbf{v} = A\mathbf{v} \iff (A - \lambda E)\mathbf{v} = \mathbf{0}
$$

**原来 $\lambda$ 就是矩阵 $A$ 的特征值，$\mathbf{v}$ 就是对应的特征向量**！按矩阵 $A$ 的特征结构分为三种穷尽情形：

### 情形一：拥有 $n$ 个线性无关的实特征向量（可实对角化）

只要矩阵 $A$ 有 $n$ 个互不相同的实特征值 $\lambda_1, \dots, \lambda_n$（或者虽有重特征值，但每个 $k_i$ 重实特征值恰好拥有 $k_i$ 个线性无关特征向量，即 $\operatorname{rank}(A - \lambda_i E) = n - k_i$，如北航课件 §3.5 例 5.4 全 $1$ 对角零矩阵），直接求出 $n$ 个线性无关特征向量 $\mathbf{v}_1, \dots, \mathbf{v}_n$，通解一步写出：

$$
\mathbf{x}(t) = c_1 \mathrm{e}^{\lambda_1 t}\mathbf{v}_1 + c_2 \mathrm{e}^{\lambda_2 t}\mathbf{v}_2 + \cdots + c_n \mathrm{e}^{\lambda_n t}\mathbf{v}_n
$$

### 情形二：存在共轭复特征值 $\lambda = \alpha \pm \mathrm{i}\beta\ (\beta > 0)$

实矩阵 $A$ 若有复特征值，必共轭成对出现。**只需挑其中一个复根 $\lambda = \alpha + \mathrm{i}\beta$**，解复齐次线性方程组 $(A - (\alpha + \mathrm{i}\beta)E)\mathbf{v} = \mathbf{0}$ 求出一个复特征向量，整理拆成实部与虚部向量：

$$
\mathbf{v} = \mathbf{a} + \mathrm{i}\mathbf{b} \quad (\mathbf{a}, \mathbf{b} \in \mathbb{R}^n)
$$

把复值解 $\mathrm{e}^{(\alpha + \mathrm{i}\beta)t}(\mathbf{a} + \mathrm{i}\mathbf{b}) = \mathrm{e}^{\alpha t}(\cos\beta t + \mathrm{i}\sin\beta t)(\mathbf{a} + \mathrm{i}\mathbf{b})$ 按复数乘法 $(i^2 = -1)$ 乘开：

$$
\mathrm{e}^{\alpha t}\Bigl[\underbrace{(\mathbf{a}\cos\beta t - \mathbf{b}\sin\beta t)}_{\text{实部 } \mathbf{x}_1(t)} + \mathrm{i}\underbrace{(\mathbf{a}\sin\beta t + \mathbf{b}\cos\beta t)}_{\text{虚部 } \mathbf{x}_2(t)}\Bigr]
$$

**实部 $\mathbf{x}_1(t)$ 和虚部 $\mathbf{x}_2(t)$ 直接就是原方程组的两个线性无关实解**！（不必再去算共轭根 $\alpha - \mathrm{i}\beta$，它给的只是这两个实解的负号组合。）**防背错秘诀**：考场上别死记减号在哪儿，直接在草稿纸上写一行 $(\cos\beta t + \mathrm{i}\sin\beta t)(\mathbf{a} + \mathrm{i}\mathbf{b})$ 现场展开实部和虚部，两秒钟保证符号 100% 不反！

看北航 **2018 秋期末第四大题（15 分三阶系统）**：求通解

$$
\begin{cases}
x' = 3y + z \\
y' = 4x + y - z \\
z' = 2x + 7y - 5z
\end{cases}
$$

1. **算特征值**：$A = \begin{pmatrix} 0 & 3 & 1 \\ 4 & 1 & -1 \\ 2 & 7 & -5 \end{pmatrix}$。列行列式（观察每行元素和：$0+3+1=4,\ 4+1-1=4,\ 2+7-5=4$！**矩阵每行元素之和都等于常数 $4$，说明 $\lambda_1 = 4$ 必是特征值，且 $(1, 1, 1)^\mathsf{T}$ 就是现成的特征向量**！考场观察行和/列和这招太省时间了！）：
   展开 $\det(\lambda E - A) = \lambda^3 + 4\lambda^2 - 12\lambda - 80 = (\lambda - 4)(\lambda^2 + 8\lambda + 20) = 0$，得单实根 $\lambda_1 = 4$ 与共轭复根 $\lambda_{2,3} = -4 \pm 2\mathrm{i}$。
2. **求复特征向量**：取 $\lambda_2 = -4 + 2\mathrm{i}$，列 $(A - (-4 + 2\mathrm{i})E)\mathbf{v} = \begin{pmatrix} 4 - 2\mathrm{i} & 3 & 1 \\ 4 & 5 - 2\mathrm{i} & -1 \\ 2 & 7 & -1 - 2\mathrm{i} \end{pmatrix}\mathbf{v} = \mathbf{0}$。
   第一式加第二式消去 $v_3$：$(8 - 2\mathrm{i})v_1 + (8 - 2\mathrm{i})v_2 = 0 \implies v_2 = -v_1$！取 $v_1 = 1,\ v_2 = -1$，代回第一式得 $v_3 = -(4 - 2\mathrm{i})(1) - 3(-1) = -1 + 2\mathrm{i}$！
   于是复特征向量为

   $$
   \mathbf{v} = \begin{pmatrix} 1 \\ -1 \\ -1 + 2\mathrm{i} \end{pmatrix} = \underbrace{\begin{pmatrix} 1 \\ -1 \\ -1 \end{pmatrix}}_{\mathbf{a}} + \mathrm{i}\underbrace{\begin{pmatrix} 0 \\ 0 \\ 2 \end{pmatrix}}_{\mathbf{b}}
   $$

3. **拆实部虚部拼通解**：

   $$
   \mathbf{x}(t) = c_1 \mathrm{e}^{4t}\begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix} + c_2 \mathrm{e}^{-4t}\left[\begin{pmatrix} 1 \\ -1 \\ -1 \end{pmatrix}\cos 2t - \begin{pmatrix} 0 \\ 0 \\ 2 \end{pmatrix}\sin 2t\right] + c_3 \mathrm{e}^{-4t}\left[\begin{pmatrix} 1 \\ -1 \\ -1 \end{pmatrix}\sin 2t + \begin{pmatrix} 0 \\ 0 \\ 2 \end{pmatrix}\cos 2t\right]
   $$

### 情形三：重特征值且特征向量个数不足（亏损矩阵与广义特征向量递推法）

如果实特征根 $\lambda_0$ 是 **$k$ 重代数重根**，但算 $(A - \lambda_0 E)\mathbf{v} = \mathbf{0}$ 发现线性无关特征向量少于 $k$ 个（不可对角化），剩下的解怎么补齐？

这里严格对齐李翠萍老师课件 §3.5 定理 5.1 的**广义特征向量递推法**（不用硬求全套 Jordan 变换矩阵 $P$，直接出解！）：

设多项式修正解为 $\mathbf{x}(t) = \mathrm{e}^{\lambda_0 t}\left(\mathbf{r}_0 + t\mathbf{r}_1 + \frac{t^2}{2!}\mathbf{r}_2 + \cdots + \frac{t^{k-1}}{(k-1)!}\mathbf{r}_{k-1}\right)$，求导代入 $\mathbf{x}' = A\mathbf{x}$ 比较 $t$ 的各次幂系数，立刻得到简洁的链式递推公式：

1. **先解核空间 $(A - \lambda_0 E)^k \mathbf{r}_0 = \mathbf{0}$**：由线性代数广义特征子空间维数定理，方程组 $(A - \lambda_0 E)^k \mathbf{r}_0 = \mathbf{0}$ **必定不多不少恰好有 $k$ 个线性无关解** $\mathbf{r}_0^{(1)}, \mathbf{r}_0^{(2)}, \dots, \mathbf{r}_0^{(k)}$！（特别地，若 $\lambda_0$ 就是整个 $n$ 阶矩阵唯一的 $n$ 重特征根，由 Cayley-Hamilton 定理 $(A - \lambda_0 E)^n = O$ 是零矩阵，你直接取标准单位基 $\mathbf{e}_1, \dots, \mathbf{e}_n$ 作为 $\mathbf{r}_0$ 就行，连方程组都免解了！）
2. **顺推生成链向量**：对每个挑出来的 $\mathbf{r}_0$，直接做矩阵乘法往后递推：

   $$
   \mathbf{r}_1 = (A - \lambda_0 E)\mathbf{r}_0, \quad \mathbf{r}_2 = (A - \lambda_0 E)\mathbf{r}_1, \quad \dots, \quad \mathbf{r}_{k-1} = (A - \lambda_0 E)\mathbf{r}_{k-2}
   $$

   （一旦某一步乘出来变成 $\mathbf{0}$，后面就全是 $\mathbf{0}$ 自动截断！）
3. **代回组装 $k$ 个线性无关解**：每个 $\mathbf{r}_0^{(j)}$ 都给出一个真实解 $\mathbf{x}_j(t) = \mathrm{e}^{\lambda_0 t}\left(\mathbf{r}_0^{(j)} + t\mathbf{r}_1^{(j)} + \frac{t^2}{2!}\mathbf{r}_2^{(j)} + \cdots\right)$，而且在 $t = 0$ 处 $\mathbf{x}_j(0) = \mathbf{r}_0^{(j)}$ 线性无关，保证这 $k$ 个解 100% 线性无关！

## 计算矩阵指数 $\mathrm{e}^{At}$ 的四大方法选型表

考题如果点名让你写出矩阵指数 $\mathrm{e}^{At}$（或标准基解矩阵），根据矩阵 $A$ 的长相从下面四种方法里挑最省力的一种：

| 方法名称 | 核心计算公式 | 最适合什么场景 |
| --- | --- | --- |
| **1. 幂零裂项法（重根秒杀神器！）** | 当 $A$ 只有单一 $n$ 重特征值 $\lambda$ 时，令 $N = A - \lambda E$（必有 $N^n = O$）：$\mathrm{e}^{At} = \mathrm{e}^{\lambda t}\left(E + tN + \dfrac{t^2}{2!}N^2 + \cdots + \dfrac{t^{n-1}}{(n-1)!}N^{n-1}\right)$ | **$2\times 2$ 二重根矩阵或 $3\times 3$ 三重根矩阵**：连特征向量和逆矩阵都不用求，减个对角阵乘一下 $t$ 十秒写完！ |
| **2. 基解矩阵归一化法（万能保底）** | 先求任意基解矩阵 $\Phi(t)$，再算右乘逆矩阵：$\mathrm{e}^{At} = \Phi(t)\Phi^{-1}(0)$ | 适用于**一切实根、复根、重根**（尤其已经先求出了基本解组时，顺手右乘 $\Phi^{-1}(0)$ 最稳） |
| **3. 相似对角化法** | 若 $A = P\Lambda P^{-1}$，则 $\mathrm{e}^{At} = P\operatorname{diag}(\mathrm{e}^{\lambda_1 t}, \dots, \mathrm{e}^{\lambda_n t})P^{-1}$ | 已给出对角化矩阵 $P$（其实算出来跟方法 2 的 $\Phi(t)\Phi^{-1}(0)$ 完全是同一个矩阵乘积！） |
| **4. Laplace 预解矩阵法** | $\mathrm{e}^{At} = \mathcal{L}^{-1}\bigl[(sE - A)^{-1}\bigr]$ | $2 \times 2$ 矩阵伴随阵求逆极快，想顺手复习 Laplace 逆变换时可做交叉验算 |

当场体验一下**方法 1（幂零裂项法）**有多爽：求 $A = \begin{pmatrix} 3 & 1 \\ -4 & -1 \end{pmatrix}$ 的矩阵指数 $\mathrm{e}^{At}$。

- 算特征方程：$\lambda^2 - 2\lambda + 1 = (\lambda - 1)^2 = 0$，二重根 $\lambda = 1$！
- 令 $N = A - 1\cdot E = \begin{pmatrix} 2 & 1 \\ -4 & -2 \end{pmatrix}$（口算验证 $N^2 = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix} = O$！）。
- 因为 $\lambda E$ 与 $N$ 显然可交换，$\mathrm{e}^{At} = \mathrm{e}^{(E + N)t} = \mathrm{e}^t \mathrm{e}^{Nt} = \mathrm{e}^t(E + tN)$，一行直接写出最终答案：

  $$
  \mathrm{e}^{At} = \mathrm{e}^t\left[\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} + t\begin{pmatrix} 2 & 1 \\ -4 & -2 \end{pmatrix}\right] = \mathrm{e}^t\begin{pmatrix} 1 + 2t & t \\ -4t & 1 - 2t \end{pmatrix}
  $$

  （必做两秒自检：代 $t = 0$ 等于单位阵 $E$；在 $t = 0$ 求导等于 $\begin{pmatrix} 3 & 1 \\ -4 & -1 \end{pmatrix} = A$，万无一失！）

## 平面二维线性系统的奇点分类与相图绘制

对平面常系数自治系统 $\mathbf{x}' = A\mathbf{x}$（设 $\det A \ne 0$，使原点 $(0, 0)$ 是唯一的平衡点/孤立奇点），把解曲线 $(x(t), y(t))$ 画在 $xOy$ 相平面上并标上随时间 $t$ 增大的运动箭头，就得到**相图**（phase portrait）。

![二维线性系统的稳定结点、鞍点、螺旋汇和不稳定结点](/images/academics/differential-equations/linear-system-phase-portraits.svg)

记二维矩阵 $A$ 的迹为 $\tau = \operatorname{tr} A = \lambda_1 + \lambda_2$，行列式为 $\Delta = \det A = \lambda_1 \lambda_2 \ne 0$，判别式为 $\tau^2 - 4\Delta$。奇点的几何形态与稳定性完全由两个特征值决定：

| 特征值 $\lambda_1, \lambda_2$ 类型 | 迹-行列式判据 | 奇点名称与稳定性 | 轨线几何特征与画图要点 |
| --- | --- | --- | --- |
| 两负实根 $\lambda_2 < \lambda_1 < 0$ | $\Delta > 0,\ \tau < 0,\ \tau^2 > 4\Delta$ | **稳定结点**（渐近稳定） | 两条特征直线直奔原点；一般抛物型轨线在 **$t \to +\infty$ 时与衰减较慢的 $\mathbf{v}_1$（$\lvert\lambda_1\rvert$ 较小）相切进入原点** |
| 两正实根 $0 < \lambda_1 < \lambda_2$ | $\Delta > 0,\ \tau > 0,\ \tau^2 > 4\Delta$ | **不稳定结点**（不稳定） | 箭头全部向外发散；在 $t \to -\infty$ 从原点出发时与 $\mathbf{v}_1$ 相切，远期 $t \to +\infty$ 渐近平行于增长更快的 $\mathbf{v}_2$ |
| 二重非零实根 $\lambda_1 = \lambda_2 = \lambda$ | $\Delta > 0,\ \tau^2 = 4\Delta$ | **正常星形结点**（可对角化）或**退化结点**（亏损） | $\lambda < 0$ 渐近稳定，$\lambda > 0$ 不稳定；亏损退化结点呈 S 形弯曲切着唯一特征直线进/出原点 |
| 一正一负异号实根 $\lambda_1 < 0 < \lambda_2$ | **$\Delta < 0$**（看行列式小于零秒判鞍点！） | **鞍点**（必不稳定！） | 负根特征直线向内进原点（稳定流形），正根特征直线向外离原点（不稳定流形），其余轨线如双曲线掠过原点飞走 |
| 共轭复根 $\alpha \pm \mathrm{i}\beta\ (\alpha \ne 0, \beta > 0)$ | $\Delta > 0,\ \tau^2 < 4\Delta,\ \tau \ne 0$ | **焦点 / 螺旋点**：$\alpha < 0$ **稳定焦点**（汇），$\alpha > 0$ **不稳定焦点**（源） | 轨线盘旋绕向原点（$\alpha < 0$）或盘旋向外发散（$\alpha > 0$） |
| 共轭纯虚根 $\pm \mathrm{i}\beta\ (\beta > 0)$ | $\Delta > 0,\ \tau = 0$ | **中心**（Lyapunov 稳定，但**非**渐近稳定） | 一族包围原点的闭合椭圆周期轨线，既不收缩进原点也不跑远 |

**徒手作相图防丢分秘籍**：当判出是焦点或中心时，特征值只告诉你收不收缩，**不告诉你顺时针转还是逆时针转**！怎么一秒定旋转方向？直接在正半轴挑一个最简单的点 **$(x, y) = (1, 0)$** 代入原方程组算纵速度 $y' = a_{21} \cdot 1 + a_{22} \cdot 0 = a_{21}$：

- 若在 $(1, 0)$ 处 $y' = a_{21} > 0$（箭头向上指），轨线就是**逆时针旋转**！
- 若在 $(1, 0)$ 处 $y' = a_{21} < 0$（箭头向下指），轨线就是**顺时针旋转**！

**思考与小练 1**：（北航 2025 春小测 2 第二题 & 2018 九系填空同类）已知常系数线性微分方程组

$$
\begin{cases}
\dfrac{\mathrm{d}x}{\mathrm{d}t} = x + y \\[6pt]
\dfrac{\mathrm{d}y}{\mathrm{d}t} = -2x + 3y
\end{cases}
$$

请求出该系统的实通解、矩阵指数 $\mathrm{e}^{At}$，并判断原点平衡点的奇点类型、稳定性与旋转方向。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：算迹 $\tau = 4 > 0$，行列式 $\Delta = 3 + 2 = 5 > 0$，$\tau^2 - 4\Delta = 16 - 20 = -4 < 0$，复特征根为 $2 \pm \mathrm{i}$！拆实虚部求基解矩阵 $\Phi(t)$，再右乘 $\Phi^{-1}(0)$ 得 $\mathrm{e}^{At}$。

**完整解答**：

1. **求复特征根与复特征向量**：系数矩阵 $A = \begin{pmatrix} 1 & 1 \\ -2 & 3 \end{pmatrix}$，特征方程 $\lambda^2 - 4\lambda + 5 = (\lambda - 2)^2 + 1 = 0$，得 $\lambda = 2 \pm \mathrm{i}$。
   取 $\lambda_1 = 2 + \mathrm{i}$，由 $(A - (2 + \mathrm{i})E)\mathbf{v} = \begin{pmatrix} -1 - \mathrm{i} & 1 \\ -2 & 1 - \mathrm{i} \end{pmatrix}\mathbf{v} = \mathbf{0}$，取 $v_1 = 1$，由第一行得 $v_2 = 1 + \mathrm{i}$。故

   $$
   \mathbf{v} = \begin{pmatrix} 1 \\ 1 + \mathrm{i} \end{pmatrix} = \underbrace{\begin{pmatrix} 1 \\ 1 \end{pmatrix}}_{\mathbf{a}} + \mathrm{i}\underbrace{\begin{pmatrix} 0 \\ 1 \end{pmatrix}}_{\mathbf{b}}
   $$

2. **拆实部虚部写实通解与基解矩阵**：展开 $\mathrm{e}^{2t}(\cos t + \mathrm{i}\sin t)(\mathbf{a} + \mathrm{i}\mathbf{b})$，得两个线性无关实解，拼成基解矩阵：

   $$
   \Phi(t) = \mathrm{e}^{2t}\begin{pmatrix} \cos t & \sin t \\ \cos t - \sin t & \sin t + \cos t \end{pmatrix}
   $$

   实通解即为 $\mathbf{x}(t) = c_1 \mathrm{e}^{2t}\begin{pmatrix} \cos t \\ \cos t - \sin t \end{pmatrix} + c_2 \mathrm{e}^{2t}\begin{pmatrix} \sin t \\ \sin t + \cos t \end{pmatrix}$。
3. **归一化计算矩阵指数 $\mathrm{e}^{At} = \Phi(t)\Phi^{-1}(0)$**：代 $t = 0$ 得 $\Phi(0) = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$，其逆矩阵为 $\Phi^{-1}(0) = \begin{pmatrix} 1 & 0 \\ -1 & 1 \end{pmatrix}$。右乘得

   $$
   \mathrm{e}^{At} = \mathrm{e}^{2t}\begin{pmatrix} \cos t & \sin t \\ \cos t - \sin t & \sin t + \cos t \end{pmatrix}\begin{pmatrix} 1 & 0 \\ -1 & 1 \end{pmatrix} = \mathrm{e}^{2t}\begin{pmatrix} \cos t - \sin t & \sin t \\ -2\sin t & \cos t + \sin t \end{pmatrix}
   $$

   （两秒验算：$t = 0$ 得 $E$；求导在 $t = 0$ 得 $2E + \begin{pmatrix} -1 & 1 \\ -2 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 1 \\ -2 & 3 \end{pmatrix} = A$，全对！）
4. **奇点分类与旋转方向**：因特征根为 $2 \pm \mathrm{i}$，实部 $\alpha = 2 > 0$，故原点是**不稳定焦点（螺旋源）**；在点 $(1, 0)$ 处 $y' = -2 \times 1 + 0 = -2 < 0$（向下），因此相轨线以**顺时针方向**螺旋向外发散。

**易错提醒**：其实共轭复根 $A$ 若是 $2 \times 2$ 矩阵且 $\lambda = \alpha \pm \mathrm{i}\beta$，还有一个与幂零裂项同源的**三角裂项秒杀公式**！由 Cayley-Hamilton 定理 $(A - \alpha E)^2 = -\beta^2 E$，直接有

$$
\mathrm{e}^{At} = \mathrm{e}^{\alpha t}\left(\cos\beta t \cdot E + \frac{\sin\beta t}{\beta}(A - \alpha E)\right)
$$

拿本题 $\alpha = 2, \beta = 1, A - 2E = \begin{pmatrix} -1 & 1 \\ -2 & 1 \end{pmatrix}$ 往里一代：$\mathrm{e}^{2t}\left[\cos t\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} + \sin t\begin{pmatrix} -1 & 1 \\ -2 & 1 \end{pmatrix}\right]$，三秒钟直接蹦出上面一模一样的 $\mathrm{e}^{At}$！填空题考 $2\times 2$ 复根矩阵指数（如 2018 九系填空第 3 题）用这招简直降维打击！

</details>

**思考与小练 2**：求三元常系数亏损系统

$$
\frac{\mathrm{d}\mathbf{x}}{\mathrm{d}t} = A\mathbf{x}, \qquad A = \begin{pmatrix} 2 & 1 & 0 \\ 0 & 2 & 1 \\ 0 & 0 & 2 \end{pmatrix}
$$

的矩阵指数 $\mathrm{e}^{At}$ 及通解；如果把右上角改成 $B = \begin{pmatrix} 2 & 1 & 3 \\ 0 & 2 & 1 \\ 0 & 0 & 2 \end{pmatrix}$，请同样用幂零裂项法求出 $\mathrm{e}^{Bt}$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：两个上三角矩阵对角线全为 $2$，三重特征值 $\lambda = 2$！令 $N = A - 2E$（或 $M = B - 2E$），严格上三角三阶矩阵的三次方必定是零矩阵 $O$，级数在二次项自动截断！

**完整解答**：

1. **计算 $\mathrm{e}^{At}$ 与通解**：拆解 $A = 2E + N$，其中 $N = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}$。计算幂次：

   $$
   N^2 = \begin{pmatrix} 0 & 0 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}, \qquad N^3 = O
   $$

   由 $2E$ 与 $N$ 可交换，得标准 Jordan 块的矩阵指数（这个形状在心里记熟！）：

   $$
   \mathrm{e}^{At} = \mathrm{e}^{2t}\left(E + tN + \frac{t^2}{2!}N^2\right) = \mathrm{e}^{2t}\begin{pmatrix} 1 & t & \dfrac{t^2}{2} \\[4pt] 0 & 1 & t \\ 0 & 0 & 1 \end{pmatrix}
   $$

   通解即为 $\mathbf{x}(t) = \mathrm{e}^{At}\mathbf{c} = c_1 \mathrm{e}^{2t}\begin{pmatrix} 1 \\ 0 \\ 0 \end{pmatrix} + c_2 \mathrm{e}^{2t}\begin{pmatrix} t \\ 1 \\ 0 \end{pmatrix} + c_3 \mathrm{e}^{2t}\begin{pmatrix} t^2/2 \\ t \\ 1 \end{pmatrix}$。

2. **计算 $\mathrm{e}^{Bt}$**：令 $M = B - 2E = \begin{pmatrix} 0 & 1 & 3 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}$，则 $M^2 = \begin{pmatrix} 0 & 0 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}$，$M^3 = O$。直接相加得

   $$
   \mathrm{e}^{Bt} = \mathrm{e}^{2t}\left(E + tM + \frac{t^2}{2}M^2\right) = \mathrm{e}^{2t}\begin{pmatrix} 1 & t & 3t + \dfrac{t^2}{2} \\[4pt] 0 & 1 & t \\ 0 & 0 & 1 \end{pmatrix}
   $$

**易错提醒**：二次项前面有个阶乘分母 **$\frac{1}{2!}$**（即 $\frac{t^2}{2}$，不是 $t^2$！），写三阶重根展开时千万别把二阶泰勒系数 $\frac{1}{2}$ 漏掉！

</details>

**思考与小练 3**：（北航 2022 春期末 & 2006 秋期末两次重现大题）求常系数线性方程组

$$
\begin{cases}
\dfrac{\mathrm{d}x}{\mathrm{d}t} = -x - 2y \\[6pt]
\dfrac{\mathrm{d}y}{\mathrm{d}t} = x - 4y
\end{cases}
$$

的通解，判断奇点 $(0, 0)$ 的类型与稳定性，并说明当 $t \to +\infty$ 时一般非平凡轨线沿哪条直线方向切入原点。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：求特征值与特征向量后，比较两个负特征值谁衰减得慢（绝对值谁更小），当 $t \to +\infty$ 时衰减慢的那一项主导轨线的渐近切线斜率！

**完整解答**：

1. **求通解**：系数矩阵 $A = \begin{pmatrix} -1 & -2 \\ 1 & -4 \end{pmatrix}$。特征方程为

   $$
   \det(\lambda E - A) = (\lambda + 1)(\lambda + 4) + 2 = \lambda^2 + 5\lambda + 6 = (\lambda + 2)(\lambda + 3) = 0
   $$

   得两个不同负实根 $\lambda_1 = -2,\ \lambda_2 = -3$。
   - 对 $\lambda_1 = -2$：$(A + 2E)\mathbf{v} = \begin{pmatrix} 1 & -2 \\ 1 & -2 \end{pmatrix}\mathbf{v} = \mathbf{0} \implies \mathbf{v}_1 = \begin{pmatrix} 2 \\ 1 \end{pmatrix}$；
   - 对 $\lambda_2 = -3$：$(A + 3E)\mathbf{v} = \begin{pmatrix} 2 & -2 \\ 1 & -1 \end{pmatrix}\mathbf{v} = \mathbf{0} \implies \mathbf{v}_2 = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$。
   故通解为

   $$
   \begin{pmatrix} x(t) \\ y(t) \end{pmatrix} = C_1 \mathrm{e}^{-2t}\begin{pmatrix} 2 \\ 1 \end{pmatrix} + C_2 \mathrm{e}^{-3t}\begin{pmatrix} 1 \\ 1 \end{pmatrix} \quad (C_1, C_2 \in \mathbb{R})
   $$

2. **奇点类型与渐近切向**：因为两个特征值满足 $\lambda_2 = -3 < \lambda_1 = -2 < 0$，原点 $(0, 0)$ 是**渐近稳定的结点（稳定结点）**。
   考察一般轨线（$C_1 \ne 0$）在 $t \to +\infty$ 时的斜率比值：

   $$
   \lim_{t \to +\infty}\frac{y(t)}{x(t)} = \lim_{t \to +\infty}\frac{C_1 \mathrm{e}^{-2t} + C_2 \mathrm{e}^{-3t}}{2C_1 \mathrm{e}^{-2t} + C_2 \mathrm{e}^{-3t}} = \lim_{t \to +\infty}\frac{C_1 + C_2 \mathrm{e}^{-t}}{2C_1 + C_2 \mathrm{e}^{-t}} = \frac{1}{2}
   $$

   因为 $\mathrm{e}^{-3t}$ 比 $\mathrm{e}^{-2t}$ 衰减得更快，当 $t \to +\infty$ 时除特殊直线 $y = x$（即 $C_1 = 0$）上的轨线直接沿 $y = x$ 进入原点外，其余所有轨线都**与慢模态特征直线 $y = \frac{1}{2}x$（即 $\mathbf{v}_1 = (2, 1)^\mathsf{T}$ 方向）相切进入原点**（而在反向 $t \to -\infty$ 处则渐近平行于快模态直线 $y = x$）。

**易错提醒**：画结点相图最常画反的就是相切方向！记住物理直觉：当 $t \to +\infty$ 往平衡点收缩时，快模态 $\mathrm{e}^{-3t}$ 早就衰减没了，最后留下来撑场面的是**衰减较慢的 $\mathrm{e}^{-2t}$**，所以轨线必定贴着 $\lvert\lambda\rvert$ 较小的那条特征直线进原点！

</details>
