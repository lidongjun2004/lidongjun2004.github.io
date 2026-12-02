---
title: "第 7 讲 · 内积、正交化、投影与距离"
description: "从一般欧氏空间内积公理出发，打通函数积分内积、矩阵迹内积、度量矩阵、Cauchy-Schwarz 不等式、Gram-Schmidt 正交化防错技巧、正交补投影与正交变换。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

在第 4 讲建立的一般线性空间里，我们已经能熟练讨论“线性无关、基和维数”，但有一个根本缺陷：你没法说多项式 $1+x^2$ 的“长度”是多少，也没法定义两个 $2\times 2$ 矩阵怎样才算“互相垂直”，更没法在方程组无解时找一个“离目标最近”的近似解。

要想把第 1 讲三维空间里的长度、夹角、垂直与正交投影全部搬进高维甚至函数空间，只需要给实线性空间再装上一个零件——**内积**。装好内积的实线性空间就称为**欧氏空间（Euclidean Space）**。

## 一、一般欧氏空间内积公理与三大常考模型

### 1. 内积的四条公理

设 $V$ 是实数域 $\mathbb{R}$ 上的线性空间。如果对任意两个向量 $\boldsymbol{\alpha},\boldsymbol{\beta} \in V$ 都确定了唯一一个实数，记作 $(\boldsymbol{\alpha},\boldsymbol{\beta})$，并且对任意 $\boldsymbol{\alpha},\boldsymbol{\beta},\boldsymbol{\gamma}\in V$ 和 $k\in\mathbb{R}$ 满足以下四条公理，就称 $(\boldsymbol{\alpha},\boldsymbol{\beta})$ 为 $V$ 上的一个**内积**，$(V, (\cdot,\cdot))$ 为**欧氏空间**：

1. **对称性**：$(\boldsymbol{\alpha},\boldsymbol{\beta}) = (\boldsymbol{\beta},\boldsymbol{\alpha})$；
2. **数乘线性**：$(k\boldsymbol{\alpha},\boldsymbol{\beta}) = k(\boldsymbol{\alpha},\boldsymbol{\beta})$；
3. **可加性**：$(\boldsymbol{\alpha}+\boldsymbol{\beta},\boldsymbol{\gamma}) = (\boldsymbol{\alpha},\boldsymbol{\gamma}) + (\boldsymbol{\beta},\boldsymbol{\gamma})$（第 2、3 条结合第 1 条意味着对两个位置都线性，合称**双线性**）；
4. **正定性**：$(\boldsymbol{\alpha},\boldsymbol{\alpha}) \ge 0$，且 **当且仅当 $\boldsymbol{\alpha} = \boldsymbol{0}$ 时 $(\boldsymbol{\alpha},\boldsymbol{\alpha}) = 0$**。

前三条保证了内积算起来像乘法分配律一样顺手，而第 4 条**正定性**是内积的灵魂：只有保证任何非零元素跟自己做内积严格大于 $0$，开根号定义出来的“长度” $\lVert\boldsymbol{\alpha}\rVert = \sqrt{(\boldsymbol{\alpha},\boldsymbol{\alpha})}$ 才不会出现虚数，也不会出现“明明不是零向量，长度却等于 $0$”的怪事。

### 2. 真题必考的三大非标准内积模型

除了 $\mathbb{R}^n$ 上最熟悉的标准点积 $(\boldsymbol{x},\boldsymbol{y}) = \boldsymbol{x}^T\boldsymbol{y} = \sum_{i=1}^n x_iy_i$ 之外，北航作业和期末大题最常考以下三类抽象内积，考场上验证四条公理时要抓准正定性的关键理由：

- **模型一：$\mathbb{R}^n$ 上的正定矩阵加权内积**

设 $G$ 为 $n$ 阶实对称正定矩阵（即 $G^T=G$ 且对任意 $\boldsymbol{x}\neq\boldsymbol{0}$ 有 $\boldsymbol{x}^TG\boldsymbol{x}>0$），定义

$$
(\boldsymbol{x},\boldsymbol{y})_G = \boldsymbol{x}^T G \boldsymbol{y}.
$$

其中对称性由 $(\boldsymbol{x}^TG\boldsymbol{y})^T = \boldsymbol{y}^TG^T\boldsymbol{x} = \boldsymbol{y}^TG\boldsymbol{x}$ 保证，双线性由矩阵乘法分配律保证，正定性直接就是 $G$ 正定的定义。反之，若 $G$ 不对称或有负/零特征值（比如 $G=\operatorname{diag}(1,0)$ 使得非零向量 $(0,1)^T$ 满足 $\boldsymbol{x}^TG\boldsymbol{x}=0$），就**不能**构成内积！

- **模型二：多项式 / 连续函数空间的定积分内积（2024 秋期末 10 分大题原题！）**

在次数不超过 $n$ 的实多项式空间 $\mathbb{R}[x]_n$（或闭区间连续函数空间 $C[a,b]$，其中 $a<b$）上定义

$$
(f, g) = \int_a^b f(x)g(x)\,dx.
$$

验证正定性时千万别只写一句“显然大于零”！标准满分证法是两步逻辑链：首先对任意 $f\in \mathbb{R}[x]_n$，被积函数 $[f(x)]^2 \ge 0$，故 $(f,f) = \int_a^b [f(x)]^2\,dx \ge 0$；其次若 $\int_a^b [f(x)]^2\,dx = 0$，由于多项式 $f(x)$ 在 $[a,b]$ 上**连续**且 $[f(x)]^2 \ge 0$，由微积分非负连续函数积分性质知对一切 $x\in[a,b]$ 恒有 $f(x) = 0$（有无穷多个根），故 $f$ 必为零多项式！
（对比反例：若在 $\mathbb{R}[x]_2$ 上定义 $(f,g) = f(0)g(0) + f(1)g(1)$，能不能成为内积？**不能**！因为取非零二次多项式 $f(x) = x(x-1)$，算出来 $(f,f) = 0^2 + 0^2 = 0$，直接撞碎了正定性；但如果取三个互异节点 $f(-1)g(-1)+f(0)g(0)+f(1)g(1)$，二次多项式有三个根必恒为零，反而真能成为 $\mathbb{R}[x]_2$ 上的内积！）

- **模型三：矩阵空间的迹内积（Frobenius 内积）**

在实矩阵空间 $\mathbb{R}^{m\times n}$ 上定义

$$
(A, B) = \operatorname{tr}(A^T B) = \sum_{i=1}^m \sum_{j=1}^n a_{ij} b_{ij}.
$$

本质就是把矩阵所有元素拉直成一列做标准点积：对称性由 $\operatorname{tr}(A^TB) = \operatorname{tr}((A^TB)^T) = \operatorname{tr}(B^TA)$ 给出，正定性由 $(A,A) = \operatorname{tr}(A^TA) = \sum_{i,j} a_{ij}^2 \ge 0$（等于 $0$ 当且仅当每个 $a_{ij}=0$ 即 $A=O$）给出。

## 二、度量矩阵、模长夹角与 Cauchy-Schwarz 不等式

### 1. 度量矩阵（Gram 矩阵）：把抽象内积拉回矩阵乘法

在任意 $n$ 维欧氏空间 $V$ 中选定一组基 $\boldsymbol{\varepsilon}_1,\dots,\boldsymbol{\varepsilon}_n$（注意不必是正交基！），只要先把这 $n$ 个基向量两两之间的内积算出来排成一张 $n\times n$ 表格

$$
G = (g_{ij})_{n\times n}, \qquad g_{ij} = (\boldsymbol{\varepsilon}_i, \boldsymbol{\varepsilon}_j),
$$

就称 $G$ 为该组基的**度量矩阵**（或 Gram 矩阵）。以后任给两个向量 $\boldsymbol{\alpha} = \sum_{i=1}^n x_i\boldsymbol{\varepsilon}_i$ 与 $\boldsymbol{\beta} = \sum_{j=1}^n y_j\boldsymbol{\varepsilon}_j$，利用双线性展开立刻得到：

$$
(\boldsymbol{\alpha}, \boldsymbol{\beta}) = \sum_{i=1}^n \sum_{j=1}^n x_i y_j (\boldsymbol{\varepsilon}_i, \boldsymbol{\varepsilon}_j) = \boldsymbol{x}^T G \boldsymbol{y}.
$$

关于度量矩阵记住三条性质：

1. 度量矩阵 $G$ **必定是实对称正定矩阵**；
2. 若从旧基换到新基的过渡矩阵为 $P$，则新基的度量矩阵为 **$G_{\text{新}} = P^T G_{\text{旧}} P$**（不同基的度量矩阵彼此**合同**）；
3. 一组基是**标准正交基** $\iff$ 它的度量矩阵恰好是**单位矩阵 $G = I$**（此时内积直接退化为坐标点积 $\boldsymbol{x}^T\boldsymbol{y}$，这就是为什么任何 $n$ 维欧氏空间选定标准正交基后都与标准 $\mathbb{R}^n$ **同构**！）。

### 2. Cauchy-Schwarz 不等式与三角不等式

定义向量的**模长（范数）**为 $\lVert\boldsymbol{\alpha}\rVert = \sqrt{(\boldsymbol{\alpha},\boldsymbol{\alpha})}$（长度为 $1$ 称为单位向量），当 $(\boldsymbol{\alpha},\boldsymbol{\beta}) = 0$ 时称 $\boldsymbol{\alpha}$ 与 $\boldsymbol{\beta}$ **正交**（记作 $\boldsymbol{\alpha}\perp\boldsymbol{\beta}$，此时满足**勾股定理** $\lVert\boldsymbol{\alpha}+\boldsymbol{\beta}\rVert^2 = \lVert\boldsymbol{\alpha}\rVert^2 + \lVert\boldsymbol{\beta}\rVert^2$）。

想对任意非零向量定义夹角 $\theta = \arccos\dfrac{(\boldsymbol{\alpha},\boldsymbol{\beta})}{\lVert\boldsymbol{\alpha}\rVert\lVert\boldsymbol{\beta}\rVert}$，必须先确保那个分式绝对值永远不超过 $1$！保证这一点的就是**柯西-施瓦茨（Cauchy-Schwarz）不等式**：对欧氏空间中任意 $\boldsymbol{\alpha},\boldsymbol{\beta}\in V$，恒有

$$
\lvert (\boldsymbol{\alpha}, \boldsymbol{\beta}) \rvert \le \lVert \boldsymbol{\alpha} \rVert \lVert \boldsymbol{\beta} \rVert \quad \Longleftrightarrow \quad (\boldsymbol{\alpha},\boldsymbol{\beta})^2 \le (\boldsymbol{\alpha},\boldsymbol{\alpha})(\boldsymbol{\beta},\boldsymbol{\beta}),
$$

且**等号成立当且仅当 $\boldsymbol{\alpha}, \boldsymbol{\beta}$ 线性相关**。

这个不等式的证明只需要初中二次函数判别式，三行写完而且经常在证明题里考：

- 若 $\boldsymbol{\beta} = \boldsymbol{0}$，两边均为 $0$，等号成立且两向量线性相关；
- 若 $\boldsymbol{\beta} \neq \boldsymbol{0}$，则 $(\boldsymbol{\beta},\boldsymbol{\beta}) > 0$。对**任意实数 $t \in \mathbb{R}$**，由内积正定性构造关于 $t$ 的一元二次函数：

$$
0 \le (\boldsymbol{\alpha} + t\boldsymbol{\beta},\ \boldsymbol{\alpha} + t\boldsymbol{\beta}) = (\boldsymbol{\beta},\boldsymbol{\beta})t^2 + 2(\boldsymbol{\alpha},\boldsymbol{\beta})t + (\boldsymbol{\alpha},\boldsymbol{\alpha}).
$$

开口向上的抛物线对一切实数 $t$ 恒大于等于 $0$，其判别式必然小于等于 $0$：

$$
\Delta = 4(\boldsymbol{\alpha},\boldsymbol{\beta})^2 - 4(\boldsymbol{\beta},\boldsymbol{\beta})(\boldsymbol{\alpha},\boldsymbol{\alpha}) \le 0 \implies (\boldsymbol{\alpha},\boldsymbol{\beta})^2 \le (\boldsymbol{\alpha},\boldsymbol{\alpha})(\boldsymbol{\beta},\boldsymbol{\beta})!
$$

且 $\Delta = 0$ 当且仅当抛物线存在重实根 $t_0$ 使 $(\boldsymbol{\alpha}+t_0\boldsymbol{\beta}, \boldsymbol{\alpha}+t_0\boldsymbol{\beta}) = 0 \iff \boldsymbol{\alpha} = -t_0\boldsymbol{\beta}$（线性相关）。由它立刻推出长度的**三角不等式**：$\lVert\boldsymbol{\alpha}+\boldsymbol{\beta}\rVert^2 = \lVert\boldsymbol{\alpha}\rVert^2 + 2(\boldsymbol{\alpha},\boldsymbol{\beta}) + \lVert\boldsymbol{\beta}\rVert^2 \le (\lVert\boldsymbol{\alpha}\rVert + \lVert\boldsymbol{\beta}\rVert)^2 \implies \lVert\boldsymbol{\alpha}+\boldsymbol{\beta}\rVert \le \lVert\boldsymbol{\alpha}\rVert + \lVert\boldsymbol{\beta}\rVert$。

**思考与小练 1**（2024 秋期末第六大题原题 + 作业融合）：在次数小于等于 $2$ 的实多项式空间 $\mathbb{R}[x]_2$ 上定义二元函数 $(f,g) = \int_{-1}^1 f(x)g(x)\,dx$。
（1）求 $\mathbb{R}[x]_2$ 关于自然基 $\{1, x, x^2\}$ 的度量（Gram）矩阵 $G$；
（2）利用第（1）问的度量矩阵快速计算 $f(x) = 1 - x + x^2$ 与 $g(x) = 1 - 4x - 5x^2$ 的内积，以及 $\lVert f \rVert$。（提示：在对称区间 $[-1,1]$ 上，奇次幂的定积分全为 $0$！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：记 $\varepsilon_1=1,\ \varepsilon_2=x,\ \varepsilon_3=x^2$，度量矩阵元素为 $g_{ij} = \int_{-1}^1 x^{i+j-2}\,dx$；利用对称区间偶倍奇零，立刻填满 $3\times 3$ 矩阵，再用 $\boldsymbol{x}^TG\boldsymbol{y}$ 做三次小数相乘即得答案，避免把两个三项式乘开算九项积分！

**完整解答**：

（1）记基为 $\varepsilon_1(x)=1,\ \varepsilon_2(x)=x,\ \varepsilon_3(x)=x^2$。由于对称区间 $[-1,1]$ 上有

$$
\int_{-1}^1 x^k\,dx = \begin{cases} 0, & k\text{ 为奇数}, \\[4pt] \dfrac{2}{k+1}, & k\text{ 为偶数}, \end{cases}
$$

逐项写出 $g_{ij} = (\varepsilon_i, \varepsilon_j)$：$g_{11} = \int_{-1}^1 1\,dx = 2$，$g_{12}=g_{21}=0$，$g_{13}=g_{31}=g_{22} = \int_{-1}^1 x^2\,dx = \dfrac{2}{3}$，$g_{23}=g_{32}=0$，$g_{33} = \int_{-1}^1 x^4\,dx = \dfrac{2}{5}$。故度量矩阵为

$$
G = \begin{pmatrix}
2 & 0 & \frac{2}{3} \\[4pt]
0 & \frac{2}{3} & 0 \\[4pt]
\frac{2}{3} & 0 & \frac{2}{5}
\end{pmatrix}.
$$

（2）$f(x)$ 与 $g(x)$ 在基 $\{1,x,x^2\}$ 下的坐标分别为 $\boldsymbol{x} = (1, -1, 1)^T$ 和 $\boldsymbol{y} = (1, -4, -5)^T$。直接计算 $\boldsymbol{x}^TG\boldsymbol{y}$：

$$
\boldsymbol{x}^T G = (1, -1, 1)\begin{pmatrix} 2 & 0 & \frac{2}{3} \\ 0 & \frac{2}{3} & 0 \\ \frac{2}{3} & 0 & \frac{2}{5} \end{pmatrix} = \left(\frac{8}{3},\ -\frac{2}{3},\ \frac{16}{15}\right),
$$

于是

$$
(f, g) = \boldsymbol{x}^T G \boldsymbol{y} = \frac{8}{3}\cdot 1 + \left(-\frac{2}{3}\right)\cdot(-4) + \frac{16}{15}\cdot(-5) = \frac{8}{3} + \frac{8}{3} - \frac{16}{3} = 0!
$$

（在这套积分内积下，$f$ 与 $g$ 恰好正交！）同时计算 $f$ 的模长：

$$
\lVert f \rVert = \sqrt{\boldsymbol{x}^T G \boldsymbol{x}} = \sqrt{\frac{8}{3}\cdot 1 + \left(-\frac{2}{3}\right)\cdot(-1) + \frac{16}{15}\cdot 1} = \sqrt{\frac{40 + 10 + 16}{15}} = \sqrt{\frac{66}{15}} = \sqrt{\frac{22}{5}} = \frac{\sqrt{110}}{5}.
$$

**易错提醒**：写出度量矩阵后顺手检查它是否对称、主对角元是否全为正数（这里 $2, \frac{2}{3}, \frac{2}{5} > 0$ 且 $\det G > 0$）；一旦发现主对角出现 $0$ 或负数，说明积分上下限代反了。

</details>

## 三、标准正交基与 Gram-Schmidt 正交化手算防错法

### 1. 正交向量组为什么天生线性无关

在欧氏空间中，两两正交的**非零**向量组 $\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_m$ 称为**正交向量组**（注意定义里必须强调**非零向量**！）。它有一条极好用的性质：**任何正交向量组必定线性无关**！
证明只需两行：设 $k_1\boldsymbol{\alpha}_1 + \cdots + k_m\boldsymbol{\alpha}_m = \boldsymbol{0}$，对任意固定的 $i$，拿 $\boldsymbol{\alpha}_i$ 与等式两边做内积，由于 $j\neq i$ 时 $(\boldsymbol{\alpha}_j,\boldsymbol{\alpha}_i)=0$ 全部湮灭，瞬间只剩下一项：

$$
k_i(\boldsymbol{\alpha}_i, \boldsymbol{\alpha}_i) = 0.
$$

因为 $\boldsymbol{\alpha}_i \neq \boldsymbol{0}$，正定性保证 $(\boldsymbol{\alpha}_i,\boldsymbol{\alpha}_i) > 0$，除过去立得 $k_i = 0$！

如果 $n$ 维欧氏空间的一组基 $\boldsymbol{e}_1,\dots,\boldsymbol{e}_n$ 两两正交且每个向量模长都为 $1$（即 $(\boldsymbol{e}_i,\boldsymbol{e}_j) = \delta_{ij}$），就称为**标准正交基**（单位正交基）。用同样的内积筛分动作，任意向量 $\boldsymbol{v} = \sum_{i=1}^n x_i\boldsymbol{e}_i$ 在标准正交基下的坐标根本不用解方程组，做一个内积直接吐出第 $i$ 个坐标：

$$
x_i = (\boldsymbol{v}, \boldsymbol{e}_i) \quad \Longrightarrow \quad \boldsymbol{v} = \sum_{i=1}^n (\boldsymbol{v}, \boldsymbol{e}_i)\boldsymbol{e}_i.
$$

### 2. Gram-Schmidt（施密特）正交化：几何抽丝剥茧与去分母技巧

手里只有一组普通的线性无关向量 $\boldsymbol{\alpha}_1, \boldsymbol{\alpha}_2, \dots, \boldsymbol{\alpha}_k$，怎么把它们改造成一组张成相同空间的标准正交向量组？
**Gram-Schmidt 正交化**的几何动作极其直观：第一个人 $\boldsymbol{\beta}_1 = \boldsymbol{\alpha}_1$ 原地站好当第 $1$ 根轴；第二个人 $\boldsymbol{\alpha}_2$ 走上来时，**剪掉它在 $\boldsymbol{\beta}_1$ 方向上的影子（正交投影）**，剩下的垂线段 $\boldsymbol{\beta}_2$ 自然垂直于 $\boldsymbol{\beta}_1$；第三个人 $\boldsymbol{\alpha}_3$ 走上来时，同时剪掉它在 $\boldsymbol{\beta}_1$ 和 $\boldsymbol{\beta}_2$ 两个已正交方向上的影子……依此类推：

$$
\begin{aligned}
\boldsymbol{\beta}_1 &= \boldsymbol{\alpha}_1, \\[4pt]
\boldsymbol{\beta}_2 &= \boldsymbol{\alpha}_2 - \frac{(\boldsymbol{\alpha}_2, \boldsymbol{\beta}_1)}{(\boldsymbol{\beta}_1, \boldsymbol{\beta}_1)}\boldsymbol{\beta}_1, \\[4pt]
\boldsymbol{\beta}_3 &= \boldsymbol{\alpha}_3 - \frac{(\boldsymbol{\alpha}_3, \boldsymbol{\beta}_1)}{(\boldsymbol{\beta}_1, \boldsymbol{\beta}_1)}\boldsymbol{\beta}_1 - \frac{(\boldsymbol{\alpha}_3, \boldsymbol{\beta}_2)}{(\boldsymbol{\beta}_2, \boldsymbol{\beta}_2)}\boldsymbol{\beta}_2, \\[4pt]
&\vdots
\end{aligned}
$$

全部正交完毕后，最后一步再统一除以各自模长**单位化**：$\boldsymbol{e}_i = \dfrac{\boldsymbol{\beta}_i}{\lVert\boldsymbol{\beta}_i\rVert}$。

**考场防算错救命铁律（“先去分母，最后带根号”）**：

1. **严禁边正交边单位化**！一旦把 $\boldsymbol{\beta}_1$ 先除成了带 $\frac{1}{\sqrt{3}}$ 的 $\boldsymbol{e}_1$，后面算 $\boldsymbol{\beta}_2, \boldsymbol{\beta}_3$ 全是根式加减，极易算崩；
2. **中途果断缩放清分母**！正交化只关心 $\boldsymbol{\beta}_2$ 的**方向**。比如算出 $\boldsymbol{\beta}_2 = \left(\frac{1}{3}, -\frac{2}{3}, \frac{1}{3}, 0\right)^T$，千万别顶着分母 $3$ 去算 $\boldsymbol{\beta}_3$！立刻令 $\tilde{\boldsymbol{\beta}}_2 = 3\boldsymbol{\beta}_2 = (1, -2, 1, 0)^T$ 代替 $\boldsymbol{\beta}_2$ 代入 $\boldsymbol{\beta}_3$ 的公式（因为分子分母里的倍数会自动约掉：$\frac{(\boldsymbol{\alpha}_3, c\boldsymbol{\beta}_2)}{(c\boldsymbol{\beta}_2, c\boldsymbol{\beta}_2)}(c\boldsymbol{\beta}_2) = \frac{(\boldsymbol{\alpha}_3,\boldsymbol{\beta}_2)}{(\boldsymbol{\beta}_2,\boldsymbol{\beta}_2)}\boldsymbol{\beta}_2$），全程保持纯整数运算！
3. **每算出一个 $\boldsymbol{\beta}_k$，当场花三秒验点积**：心算 $(\boldsymbol{\beta}_k, \boldsymbol{\beta}_1)=0,\ (\boldsymbol{\beta}_k, \boldsymbol{\beta}_2)=0$。只要这一步不为 $0$，立刻停笔重查，绝不把错误带进下一步！

**思考与小练 2**（改编自北航作业 5 第 6 题）：在标准欧氏空间 $\mathbb{R}^4$ 中，求齐次线性方程组 $x_1 + x_2 + x_3 - x_4 = 0$ 解空间 $W$ 的一组标准正交基，并将其扩充为整个 $\mathbb{R}^4$ 的一组标准正交基。（提示：求扩充的第 4 个正交向量根本不用重新施密特，想一想哪个现成的向量天生垂直于整个超平面 $W$？）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先写出三维解空间 $W$ 的一组整数基础解系，用“清分母法”做 Gram-Schmidt 正交化并单位化得 $\boldsymbol{e}_1,\boldsymbol{e}_2,\boldsymbol{e}_3$；而方程 $1x_1+1x_2+1x_3-1x_4=0$ 本身说的就是解向量与法向量 $\boldsymbol{n}=(1,1,1,-1)^T$ 正交，把 $\boldsymbol{n}$ 单位化直接就是第 4 个基向量 $\boldsymbol{e}_4$！

**完整解答**：

**第一步（求 $W$ 的基础解系）**：由 $x_1 = -x_2 - x_3 + x_4$，依次取自由变量得基础解系

$$
\boldsymbol{\alpha}_1 = \begin{pmatrix}-1\\1\\0\\0\end{pmatrix}, \qquad \boldsymbol{\alpha}_2 = \begin{pmatrix}-1\\0\\1\\0\end{pmatrix}, \qquad \boldsymbol{\alpha}_3 = \begin{pmatrix}1\\0\\0\\1\end{pmatrix}.
$$

**第二步（Gram-Schmidt 正交化与清分母整数化）**：

- 取 $\boldsymbol{\beta}_1 = \boldsymbol{\alpha}_1 = (-1, 1, 0, 0)^T$，模长平方 $(\boldsymbol{\beta}_1,\boldsymbol{\beta}_1) = 2$；
- 计算 $\boldsymbol{\beta}_2$：因 $(\boldsymbol{\alpha}_2,\boldsymbol{\beta}_1) = (-1)(-1) = 1$，得

$$
\boldsymbol{\beta}_2' = \boldsymbol{\alpha}_2 - \frac{1}{2}\boldsymbol{\beta}_1 = \begin{pmatrix}-1\\0\\1\\0\end{pmatrix} - \frac{1}{2}\begin{pmatrix}-1\\1\\0\\0\end{pmatrix} = \frac{1}{2}\begin{pmatrix}-1\\-1\\2\\0\end{pmatrix} \implies \text{清分母取 } \boldsymbol{\beta}_2 = \begin{pmatrix}-1\\-1\\2\\0\end{pmatrix},
$$

验算 $(\boldsymbol{\beta}_2,\boldsymbol{\beta}_1) = 1 - 1 = 0$，且 $(\boldsymbol{\beta}_2,\boldsymbol{\beta}_2) = 1+1+4 = 6$；

- 计算 $\boldsymbol{\beta}_3$：因 $(\boldsymbol{\alpha}_3,\boldsymbol{\beta}_1) = -1$，$(\boldsymbol{\alpha}_3,\boldsymbol{\beta}_2) = -1$，得

$$
\boldsymbol{\beta}_3' = \boldsymbol{\alpha}_3 - \frac{-1}{2}\boldsymbol{\beta}_1 - \frac{-1}{6}\boldsymbol{\beta}_2 = \begin{pmatrix}1\\0\\0\\1\end{pmatrix} + \frac{1}{2}\begin{pmatrix}-1\\1\\0\\0\end{pmatrix} + \frac{1}{6}\begin{pmatrix}-1\\-1\\2\\0\end{pmatrix} = \frac{1}{3}\begin{pmatrix}1\\1\\1\\3\end{pmatrix} \implies \text{取 } \boldsymbol{\beta}_3 = \begin{pmatrix}1\\1\\1\\3\end{pmatrix},
$$

验算 $(\boldsymbol{\beta}_3,\boldsymbol{\beta}_1) = -1+1=0$，$(\boldsymbol{\beta}_3,\boldsymbol{\beta}_2) = -1-1+2=0$，全为整数且严格正交！

**第三步（统一单位化）**：$\lVert\boldsymbol{\beta}_1\rVert=\sqrt{2},\ \lVert\boldsymbol{\beta}_2\rVert=\sqrt{6},\ \lVert\boldsymbol{\beta}_3\rVert=\sqrt{1+1+1+9}=2\sqrt{3}$，故 $W$ 的标准正交基为

$$
\boldsymbol{e}_1 = \frac{1}{\sqrt{2}}\begin{pmatrix}-1\\1\\0\\0\end{pmatrix}, \qquad
\boldsymbol{e}_2 = \frac{1}{\sqrt{6}}\begin{pmatrix}-1\\-1\\2\\0\end{pmatrix}, \qquad
\boldsymbol{e}_3 = \frac{1}{2\sqrt{3}}\begin{pmatrix}1\\1\\1\\3\end{pmatrix}.
$$

**第四步（用正交补一键扩充至 $\mathbb{R}^4$）**：方程系数行对应的列向量 $\boldsymbol{n} = (1, 1, 1, -1)^T$ 与 $W$ 中所有解向量正交（心算 $\boldsymbol{n}^T\boldsymbol{\beta}_3 = 1+1+1-3=0$），单位化得 $\boldsymbol{e}_4 = \dfrac{1}{2}(1, 1, 1, -1)^T$，则 $\boldsymbol{e}_1,\boldsymbol{e}_2,\boldsymbol{e}_3,\boldsymbol{e}_4$ 即为 $\mathbb{R}^4$ 的一组标准正交基。

**易错提醒**：看清“清分母”的威力：$\boldsymbol{\beta}_2$ 和 $\boldsymbol{\beta}_3$ 在放大成整数后算起来行云流水。如果题目需要将给定向量组 $(1,1,1,-1)^T$ 扩充为 $\mathbb{R}^4$ 的标准正交基，反过来先求方程 $x_1+x_2+x_3-x_4=0$ 解空间的标准正交基，比硬拼 $I_4$ 的列做四步施密特快一倍！

</details>

## 四、正交补 $W^\perp$、正交投影与最小二乘直觉

### 1. 正交补与“行空间—零空间”对偶秒杀法

设 $W$ 是 $n$ 维欧氏空间 $V$ 的子空间，把 $V$ 中所有**与 $W$ 里每一个向量都垂直**的向量收集起来，称为 $W$ 的**正交补**，记作

$$
W^\perp = \{\boldsymbol{x}\in V : (\boldsymbol{x}, \boldsymbol{w}) = 0,\ \forall \boldsymbol{w}\in W\}.
$$

在有限维欧氏空间中，$W$ 与 $W^\perp$ 完美拼成整个空间（正交直和分解）：

$$
V = W \oplus W^\perp, \qquad \dim W + \dim W^\perp = n, \qquad (W^\perp)^\perp = W.
$$

考场上求 $W^\perp$ 有两条对称的秒杀捷径（在标准内积 $\mathbb{R}^n$ 下）：

- **已知生成元求 $W^\perp$**：若 $W = \operatorname{span}\{\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_s\}$，把生成元**横着躺平排成矩阵 $A$ 的各行**，则 $\boldsymbol{x}\perp W \iff \boldsymbol{\alpha}_i^T\boldsymbol{x} = 0\ (\forall i) \iff A\boldsymbol{x} = \boldsymbol{0}$！所以 **$W^\perp$ 就是齐次方程组 $A\boldsymbol{x}=\boldsymbol{0}$ 的解空间 $N(A)$**；
- **已知齐次方程组解空间 $W$ 求 $W^\perp$（作业 5 第 7 题原题！）**：若 $W = N(A) = \{\boldsymbol{x} : A\boldsymbol{x}=\boldsymbol{0}\}$，由 $(W^\perp)^\perp = W$ 立知，**$W^\perp$ 直接就是系数矩阵 $A$ 的行向量组张成的行空间 $\operatorname{row}(A)$**！根本不用去解原方程组求 $W$，直接对 $A$ 做初等行变换挑出非零行（或行向量极大无关组），就拿到了 $W^\perp$ 的基！

### 2. 正交投影、最短距离与最小二乘法

根据 $V = W \oplus W^\perp$，空间中任意向量 $\boldsymbol{x}\in V$ 都能唯一拆成两段互相垂直的分量：

$$
\boldsymbol{x} = \hat{\boldsymbol{x}} + \boldsymbol{r}, \qquad \hat{\boldsymbol{x}} \in W, \quad \boldsymbol{r} = \boldsymbol{x} - \hat{\boldsymbol{x}} \in W^\perp.
$$

其中落在 $W$ 里的分量 $\hat{\boldsymbol{x}} = \operatorname{proj}_W(\boldsymbol{x})$ 称为 $\boldsymbol{x}$ 在子空间 $W$ 上的**正交投影**。如果已经求出了 $W$ 的一组标准正交基 $\boldsymbol{e}_1,\dots,\boldsymbol{e}_k$，正交投影直接按各个轴的投影叠加写出：

$$
\hat{\boldsymbol{x}} = \operatorname{proj}_W(\boldsymbol{x}) = (\boldsymbol{x},\boldsymbol{e}_1)\boldsymbol{e}_1 + (\boldsymbol{x},\boldsymbol{e}_2)\boldsymbol{e}_2 + \cdots + (\boldsymbol{x},\boldsymbol{e}_k)\boldsymbol{e}_k.
$$

为什么正交投影这么重要？任取 $W$ 里别的点 $\boldsymbol{w} \in W$，因为 $\boldsymbol{r} = \boldsymbol{x} - \hat{\boldsymbol{x}} \in W^\perp$，而 $\hat{\boldsymbol{x}} - \boldsymbol{w} \in W$，两者严格垂直！由勾股定理：

$$
\lVert \boldsymbol{x} - \boldsymbol{w} \rVert^2 = \lVert (\boldsymbol{x} - \hat{\boldsymbol{x}}) + (\hat{\boldsymbol{x}} - \boldsymbol{w}) \rVert^2 = \lVert \boldsymbol{r} \rVert^2 + \lVert \hat{\boldsymbol{x}} - \boldsymbol{w} \rVert^2 \ge \lVert \boldsymbol{r} \rVert^2,
$$

当且仅当 $\boldsymbol{w} = \hat{\boldsymbol{x}}$ 时取到最小值！这说明：**子空间 $W$ 中离 $\boldsymbol{x}$ 最近的点（最佳逼近元）唯一就是正交投影 $\hat{\boldsymbol{x}}$，点 $\boldsymbol{x}$ 到子空间 $W$ 的最短距离就是垂线残差的长度 $d(\boldsymbol{x},W) = \lVert \boldsymbol{x} - \hat{\boldsymbol{x}} \rVert$**。

顺着这个几何画面看超定不相容方程组 $A\boldsymbol{x} = \boldsymbol{b}$（比如做物理实验测了 100 个点拟合一条直线，方程多、未知数少，根本无精确解）：$\boldsymbol{b}$ 飞出了 $A$ 的列空间 $W = \operatorname{col}(A)$。退而求其次，我们要找 $\hat{\boldsymbol{x}}$ 让误差平方和 $\lVert A\hat{\boldsymbol{x}} - \boldsymbol{b} \rVert^2$ 最小（**最小二乘法**），几何上就是要求 $A\hat{\boldsymbol{x}}$ 恰好是 $\boldsymbol{b}$ 在 $\operatorname{col}(A)$ 上的正交投影，即残差 $\boldsymbol{b} - A\hat{\boldsymbol{x}}$ 垂直于 $A$ 的每一列：

$$
A^T(\boldsymbol{b} - A\hat{\boldsymbol{x}}) = \boldsymbol{0} \quad \Longleftrightarrow \quad A^T A \hat{\boldsymbol{x}} = A^T \boldsymbol{b}.
$$

无需对多元函数求偏导，纯靠正交补一行就推完了正规方程。

## 五、正交矩阵与正交变换（第一类旋转 vs 第二类反射）

### 1. 正交矩阵的五大等价定义与性质

若 $n$ 阶**实方阵** $Q$ 满足 $Q^TQ = I$，就称 $Q$ 为**正交矩阵**。以下五个条件彼此完全等价：

1. $Q^TQ = I$；
2. $QQ^T = I$；
3. $Q$ 可逆，且 **$Q^{-1} = Q^T$**（求逆只需要转置，一分钱消元力气都不用花！）；
4. $Q$ 的 $n$ 个**列向量**构成 $\mathbb{R}^n$ 的标准正交基；
5. $Q$ 的 $n$ 个**行向量**构成 $\mathbb{R}^n$ 的标准正交基。

正交矩阵有三条高频考题性质：

- **行列式只能是 $+1$ 或 $-1$**：由 $Q^TQ = I$ 两边取行列式得 $|Q|^2 = 1 \implies$ **$|Q| = 1$ 或 $|Q| = -1$**！（2023 秋期末选择第 7 题经典错误选项：“正交矩阵的行列式 $|A|=1$”——错！忘了 $-1$！）；
- **封闭性**：若 $A,B$ 都是同阶正交矩阵，则 $A^T, A^{-1}, A^*, AB$ 全都是正交矩阵（但 $A+B$ 一般不是正交阵！）；
- **实特征值模长为 $1$**：若实数 $\lambda$ 是正交阵 $Q$ 的特征值，则 $\lVert Q\boldsymbol{x}\rVert = \lVert\lambda\boldsymbol{x}\rVert \implies \lVert\boldsymbol{x}\rVert = |\lambda|\lVert\boldsymbol{x}\rVert \implies \lambda = \pm 1$（复特征值的模长也恒为 $|\lambda|=1$）。

### 2. 正交变换与两类刚体运动

欧氏空间 $V$ 上的线性变换 $\sigma$ 若保持任意两向量的内积不变，即 $(\sigma(\boldsymbol{\alpha}), \sigma(\boldsymbol{\beta})) = (\boldsymbol{\alpha}, \boldsymbol{\beta})$，就称为**正交变换**。在郎荣玲老师的课件中证明了以下四条等价刻画：

1. $\sigma$ 保内积：$(\sigma(\boldsymbol{\alpha}), \sigma(\boldsymbol{\beta})) = (\boldsymbol{\alpha}, \boldsymbol{\beta})$；
2. $\sigma$ 保模长（保距）：对一切 $\boldsymbol{\alpha}\in V$ 有 $\lVert\sigma(\boldsymbol{\alpha})\rVert = \lVert\boldsymbol{\alpha}\rVert$（利用极化恒等式 $2(\boldsymbol{\alpha},\boldsymbol{\beta}) = \lVert\boldsymbol{\alpha}+\boldsymbol{\beta}\rVert^2 - \lVert\boldsymbol{\alpha}\rVert^2 - \lVert\boldsymbol{\beta}\rVert^2$ 即可从保模长推回保内积！）；
3. $\sigma$ 把任一组标准正交基映成标准正交基；
4. **$\sigma$ 在任一组标准正交基下的矩阵是正交矩阵 $Q$**（同时，两组标准正交基之间的过渡矩阵也必定是正交矩阵！）。

由于相似矩阵行列式不变，正交变换在任意标准正交基下矩阵的行列式恒为 $+1$ 或 $-1$，据此分为两类：

- **第一类正交变换（$\det Q = +1$）**：保持空间右手系定向不变，对应**刚体旋转**（如二维旋转阵 $\begin{pmatrix}\cos\theta & -\sin\theta\\ \sin\theta & \cos\theta\end{pmatrix}$）；
- **第二类正交变换（$\det Q = -1$）**：翻转空间定向，对应**镜面反射**或旋转加反射（如关于垂直于单位向量 $\boldsymbol{\eta}$ 的超平面的 **Householder 镜面反射** $\mathcal{A}(\boldsymbol{\alpha}) = \boldsymbol{\alpha} - 2(\boldsymbol{\eta},\boldsymbol{\alpha})\boldsymbol{\eta}$）。

**思考与小练 3**（融合 2023 秋期中压轴第七题与作业 5 第 8 题）：
（1）设 $A$ 为 $n$ 阶正交矩阵且 $|A| = -1$，证明：$|I + A| = 0$（即 $-1$ 必为第二类正交矩阵的特征值）；
（2）设 $\boldsymbol{\eta}$ 是 $n$ 维欧氏空间 $V$（$n\ge 1$）中的单位向量，定义变换 $\mathcal{A}(\boldsymbol{\alpha}) = \boldsymbol{\alpha} - 2(\boldsymbol{\eta},\boldsymbol{\alpha})\boldsymbol{\eta}$，证明 $\mathcal{A}$ 是 $V$ 上的第二类正交变换。（提示：第 1 问把 $I$ 改写成 $A^TA$ 提取公因式；第 2 问将 $\boldsymbol{\eta}$ 扩充为 $V$ 的标准正交基写出 $\mathcal{A}$ 的矩阵！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第（1）问遇到正交阵与 $I$ 相加求行列式，黄金变形就是用 $I = A^TA$（或 $AA^T$）代换提出因子 $A$，再利用 $|A^T|=|A|=-1$ 推出 $|I+A| = -|I+A|$；第（2）问验证保模长即可证正交变换，再在包含 $\boldsymbol{\eta}$ 的标准正交基下写出对角阵读出行列式 $-1$。

**完整解答**：

（1）因为 $A$ 是正交矩阵，故 $A^TA = I$，且 $|A^T| = |A| = -1$。于是

$$
|I + A| = |A^TA + A| = |A^TA + I\cdot A| = |(A^T + I)A| = |A^T + I|\cdot|A|.
$$

注意到 $(I + A)^T = I^T + A^T = I + A^T$，转置不改变行列式的值，故 $|A^T + I| = |I + A|$。代入 $|A| = -1$ 得

$$
|I + A| = -|I + A| \implies 2|I + A| = 0 \implies |I + A| = 0.
$$

（几何含义：三维空间里的镜面反射或旋转反射必存在反向轴 $\mathcal{A}(\boldsymbol{x}) = -\boldsymbol{x}$；而奇数阶第一类正交阵 $|A|=1$ 用同理变形 $|I-A|=|A^TA-A|=|A^T-I||A|=(-1)^n|I-A|=-|I-A|$ 可证 $|I-A|=0$，这就是著名的欧拉旋转轴定理：三维刚体绕定点旋转必有一条不动的转轴！）

（2）先证 $\mathcal{A}$ 是线性变换且保模长：由内积线性性易知 $\mathcal{A}(a\boldsymbol{\alpha}+b\boldsymbol{\beta}) = a\mathcal{A}(\boldsymbol{\alpha}) + b\mathcal{A}(\boldsymbol{\beta})$。对任意 $\boldsymbol{\alpha}\in V$，因 $(\boldsymbol{\eta},\boldsymbol{\eta}) = 1$，计算模长平方：

$$
\begin{aligned}
(\mathcal{A}(\boldsymbol{\alpha}), \mathcal{A}(\boldsymbol{\alpha})) &= \bigl(\boldsymbol{\alpha} - 2(\boldsymbol{\eta},\boldsymbol{\alpha})\boldsymbol{\eta},\ \boldsymbol{\alpha} - 2(\boldsymbol{\eta},\boldsymbol{\alpha})\boldsymbol{\eta}\bigr) \\
&= (\boldsymbol{\alpha},\boldsymbol{\alpha}) - 4(\boldsymbol{\eta},\boldsymbol{\alpha})^2 + 4(\boldsymbol{\eta},\boldsymbol{\alpha})^2(\boldsymbol{\eta},\boldsymbol{\eta}) = (\boldsymbol{\alpha},\boldsymbol{\alpha}),
\end{aligned}
$$

故 $\mathcal{A}$ 保模长，为正交变换。

再证 $\mathcal{A}$ 是第二类：将单位向量 $\boldsymbol{\varepsilon}_1 = \boldsymbol{\eta}$ 扩充为 $V$ 的一组标准正交基 $\boldsymbol{\varepsilon}_1, \boldsymbol{\varepsilon}_2, \dots, \boldsymbol{\varepsilon}_n$。逐个计算像向量：

- $\mathcal{A}(\boldsymbol{\varepsilon}_1) = \boldsymbol{\eta} - 2(\boldsymbol{\eta},\boldsymbol{\eta})\boldsymbol{\eta} = -\boldsymbol{\eta} = -\boldsymbol{\varepsilon}_1$；
- 当 $i \ge 2$ 时，因 $(\boldsymbol{\eta},\boldsymbol{\varepsilon}_i) = 0$，有 $\mathcal{A}(\boldsymbol{\varepsilon}_i) = \boldsymbol{\varepsilon}_i - 0 = \boldsymbol{\varepsilon}_i$。

因此 $\mathcal{A}$ 在这组标准正交基下的矩阵为 $Q = \operatorname{diag}(-1, 1, 1, \dots, 1)$，其行列式 $\det(Q) = -1$，故 $\mathcal{A}$ 是第二类正交变换。

**易错提醒**：矩阵形式下，若 $\boldsymbol{\eta}$ 为 $\mathbb{R}^n$ 中的单位列向量，上述镜面反射矩阵正是数值代数里大名鼎鼎的 Householder 矩阵 $H = I - 2\boldsymbol{\eta}\boldsymbol{\eta}^T$，它同时满足**实对称**（$H^T=H$）、**正交**（$H^TH=I$）与**对合**（$H^2=I$），特征值为一个 $-1$ 和 $n-1$ 个 $+1$。

</details>
