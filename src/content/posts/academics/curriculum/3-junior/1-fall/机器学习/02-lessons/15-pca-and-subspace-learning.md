---
title: "第十三讲 · 主成分分析（PCA）、SVD 与谱图拉普拉斯子空间"
description: "以最大方差与最小重构误差双视角严格推导第 1、2 主成分特征方程，手算二维样本降维，并完整打通图拉普拉斯二次型平滑度与多路图割谱聚类迹形式"
date: 2026-08-23
updated: 2026-12-03
tags: ["AI", "数学"]
---

一张 $100 \times 100$ 的人脸照片拉直成向量有 $10000$ 维，基因表达谱动辄 $20000$ 维。特征维度一高，不仅距离计算变慢、存储吃紧，样本在空旷的高维空间里还会变得极度稀疏（**维度灾难 Curse of Dimensionality**），分类器很容易抓住噪声维度过拟合。

如果没有任何人工类别标签（纯无监督），我们想把 $d$ 维数据点压缩到更紧凑的 $p$ 维（$p < d$）空间，怎样才算“丢掉的信息最少”？本课程在这条子空间学习主线上同时考察两套一脉相承的核心数学工具（**在 2025 秋期末试卷中分别占了 12 分与 10 分两道压轴计算大题，合计高达 22 分**！）：

1. **欧氏线性子空间——主成分分析（PCA）**：找一组两两正交的坐标轴，让数据投上去之后**方差尽可能大**（等价于**重构残差尽可能小**）；
2. **非欧图流形子空间——谱图理论与拉普拉斯图割（Spectral Graph Partitioning）**：当数据住在弯曲流形或社交/分子图上时，利用**图拉普拉斯矩阵 $L = D - W$** 的二次型 $f^\top L f$ 刻画相邻节点信号的平滑度与图割代价。

这一讲我们把这两道压轴大题的每一步严格证明、系数陷阱和手算算例全部掰开揉碎讲透。

---

## 一、PCA 前置铁律：为什么第一步必须做零均值中心化

设原始数据集有 $n$ 个 $d$ 维样本点 $x_1, \dots, x_n \in \mathbb{R}^d$。做 PCA 之前的第 0 步永远是减去样本均值向量 $\bar{x} = \frac{1}{n}\sum_{i=1}^n x_i$，即令 $x_i \leftarrow x_i - \bar{x}$，保证中心化后的数据矩阵 $X \in \mathbb{R}^{n \times d}$（**每行一个样本点**）满足每一列均值均为 $0$。

要是忘了减均值直接对 $X^\top X$ 求最大特征向量会发生什么？想象一团远在 $(1000, 1000)$ 附近的小圆球点云：不减均值的话，从坐标原点 $(0, 0)$ 指向球心 $(1000, 1000)$ 的方向二阶矩最大，求出来的第一方向纯粹只是在报告“数据中心离原点有多远”，而完全没有反映点云自身朝哪个方向拉得最长！

**考场审题头号系数警报**：不同教材与考题对符号 $\Sigma$ 的定义差一个常数分母 $n-1$（或 $n$）！

- 标准无偏样本协方差矩阵定义为 $S = \frac{1}{n-1} X^\top X$，此时投影向量 $w$ 方向上的样本方差直接就是 $w^\top S w$，最大方差就是 $S$ 的最大特征值 $\lambda_1(S)$；
- **2025 秋期末真题第 四-4 题**则记未除系数的散布积矩阵为 $\Sigma = X^\top X$，同时显式给出经验方差公式 $\mathrm{Var}(a) = \frac{1}{n-1} a^\top a$、经验协方差 $\mathrm{Cov}(a, b) = \frac{1}{n-1} a^\top b$！此时若记 $\Sigma = X^\top X$ 的特征值为 $\lambda_1 \ge \lambda_2 \ge \dots \ge \lambda_d \ge 0$，由于特征向量完全不受正比例常数影响，最优方向 $w^*$ 一模一样，但算出来的**最大经验方差必须记得除以 $n-1$，即 $\frac{\lambda_1}{n-1}$**！下面我们直接按真题记号把第 1、第 2 主成分完整推一遍，两个口径通吃。

---

## 二、PCA 最大方差与最小重构误差双视角严格推导（真题 四-4 满分模板）

给定已中心化的数据矩阵 $X \in \mathbb{R}^{n \times d}$，散布积 $\Sigma = X^\top X \in \mathbb{R}^{d \times d}$（实对称半正定矩阵，设其特征值从大到小排列为 $\lambda_1 \ge \lambda_2 \ge \dots \ge \lambda_d \ge 0$，对应的标准正交特征向量为 $u_1, u_2, \dots, u_d$）。把全部 $n$ 个样本沿单位向量 $w \in \mathbb{R}^d$（限制模长 $\lVert w \rVert_2 = 1 \iff w^\top w = 1$，否则把 $w$ 拉到无穷大方差也会无意义地变无穷大）投影，得到 $n$ 维投影坐标列向量 $a = Xw \in \mathbb{R}^n$。

### 1. 求解第一主成分方向 $w^*$ 与最大方差

目标是在单位球面上最大化投影经验方差：

$$
\max_{\lVert w \rVert = 1}\ \mathrm{Var}(Xw) = \frac{1}{n - 1} (Xw)^\top (Xw) = \frac{1}{n - 1} w^\top X^\top X w = \frac{1}{n - 1} w^\top \Sigma w
$$

构造拉格朗日函数（为方便消系数，设乘子为 $\frac{\lambda}{n-1}$）：

$$
\mathcal{L}(w, \lambda) = \frac{1}{n - 1} w^\top \Sigma w - \frac{\lambda}{n - 1}(w^\top w - 1)
$$

对向量 $w$ 求梯度并令其等于零向量 $\mathbf{0}$（利用对称阵求导 $\nabla_w(w^\top \Sigma w) = 2\Sigma w$）：

$$
\nabla_w \mathcal{L} = \frac{2}{n - 1}(\Sigma w - \lambda w) = \mathbf{0} \implies \Sigma w = \lambda w
$$

看！任何驻点 $w$ 都必须是 $\Sigma = X^\top X$ 的单位特征向量！把 $\Sigma w = \lambda w$ 代回目标函数算方差数值：

$$
\mathrm{Var}(Xw) = \frac{1}{n - 1} w^\top (\Sigma w) = \frac{1}{n - 1} w^\top (\lambda w) = \frac{\lambda}{n - 1} \underbrace{w^\top w}_{= 1} = \frac{\lambda}{n - 1}
$$

要想让方差最大，自然必须挑**最大的那个特征值 $\lambda_1$**！因此：

- **第一主成分投影向量 $w^* = u_1$**（即 $\Sigma = X^\top X$ 最大特征值 $\lambda_1$ 对应的单位特征向量，方向正负均可）；
- **对应的最大经验方差为 $\frac{\lambda_1}{n - 1}$**（若题干直接定义协方差矩阵 $S = \frac{1}{n-1}X^\top X$ 的特征值为 $\tilde{\lambda}_1$，则最大方差直接写 $\tilde{\lambda}_1$）。

### 2. 求解第二主成分方向 $v^*$（带不相关约束的双乘子严格证明！）

接下来找第二个单位向量 $v$（$v^\top v = 1$），要求投影后的新特征 $Xv$ 与第一主成分投影 $Xw^*$ **经验协方差为 $0$（互不相关）**，同时方差最大！先把协方差约束化简清楚（注意已求得 $\Sigma w^* = \lambda_1 w^*$）：

$$
\mathrm{Cov}(Xv, Xw^*) = \frac{1}{n - 1} (Xv)^\top (Xw^*) = \frac{1}{n - 1} v^\top \Sigma w^* = \frac{\lambda_1}{n - 1} v^\top w^* = 0
$$

只要 $\lambda_1 > 0$（数据不全为 $0$），“投影后统计不相关 $\mathrm{Cov}(Xv, Xw^*) = 0$”在代数上就等价于**投影轴几何正交 $v^\top w^* = 0$**！

现在引入**两个**拉格朗日乘子 $\alpha$（对应 $v^\top v = 1$）和 $\beta$（对应 $v^\top w^* = 0$），构造拉格朗日函数（先最大化 $v^\top \Sigma v$，最后再除以 $n-1$）：

$$
\mathcal{L}_2(v, \alpha, \beta) = v^\top \Sigma v - \alpha(v^\top v - 1) - 2\beta (v^\top w^*)
$$

1. **对 $v$ 求梯度令其为 $\mathbf{0}$**：

   $$
   \nabla_v \mathcal{L}_2 = 2\Sigma v - 2\alpha v - 2\beta w^* = \mathbf{0} \implies \Sigma v - \alpha v - \beta w^* = \mathbf{0}
   $$

2. **关键搭桥动作——给上式两边同时左乘 $w^{*\top}$ 证出 $\beta = 0$**：

   $$
   w^{*\top} \Sigma v - \alpha (w^{*\top} v) - \beta (w^{*\top} w^*) = 0
   $$

   逐项化简：因为 $\Sigma$ 对称，第一项 $w^{*\top}\Sigma v = (\Sigma w^*)^\top v = \lambda_1 w^{*\top} v = 0$（由正交约束 $w^{*\top} v = 0$）！第二项 $-\alpha(w^{*\top} v) = 0$！第三项 $w^{*\top} w^* = 1$！于是整条式子只剩 $-\beta \cdot 1 = 0 \implies \mathbf{\beta = 0}$！
3. **代回 $\beta = 0$ 锁定第二大特征向量**：
   把 $\beta = 0$ 代回梯度方程，瞬间变回干净的特征方程 **$\Sigma v = \alpha v$**！既然 $v$ 既要是 $\Sigma$ 的单位特征向量，又要与第一特征向量 $u_1$ 正交（$v^\top u_1 = 0$），在剩下的特征值 $\lambda_2 \ge \dots \ge \lambda_d$ 里挑最大的那个，必取 **$v^* = u_2$**（第二大特征值 $\lambda_2$ 对应的单位特征向量），此时**第二主成分的最大经验方差为 $\frac{\lambda_2}{n - 1}$**！
4. **推广到降维至 $p$ 维**：依此类推做数学归纳，将 $\Sigma = X^\top X$ 的**前 $p$ 个最大特征值 $\lambda_1 \ge \dots \ge \lambda_p$ 对应的两两正交单位特征向量按列拼接**，即构成最优投影矩阵 **$W = [u_1, u_2, \dots, u_p] \in \mathbb{R}^{d \times p}$**，降维后的表示矩阵为 $\hat{X} = XW \in \mathbb{R}^{n \times p}$。

### 3. 最小重构误差视角的几何勾股等价性

换个角度：把样本 $x_i \in \mathbb{R}^d$ 投到标准正交列矩阵 $W \in \mathbb{R}^{d \times p}$（满足 $W^\top W = I_p$）张成的子空间得到低维坐标 $z_i = W^\top x_i \in \mathbb{R}^p$，再重构回原高维空间得到 $\tilde{x}_i = W z_i = W W^\top x_i$。由勾股定理（因为投影向量 $WW^\top x_i$ 与残差向量 $x_i - WW^\top x_i$ 严格正交！）：

$$
\sum_{i=1}^{n} \lVert x_i - W W^\top x_i \rVert_2^2 = \sum_{i=1}^{n} \Big( \lVert x_i \rVert_2^2 - \lVert W^\top x_i \rVert_2^2 \Big) = \underbrace{\mathrm{Tr}(X^\top X)}_{\text{固定总能量常数}} - \underbrace{\mathrm{Tr}(W^\top X^\top X W)}_{\text{投影保留总方差}}
$$

斜边平方和固定不变，“**让垂直重构误差平方和最小**”与“**让水平投影保留方差之和最大**”在数学上百分之百是同一件事！且丢掉的后 $d - p$ 个小特征值之和 $\sum_{j=p+1}^d \lambda_j$ 恰好就是总重构平方误差，实务中常选使**累计方差贡献率** $\frac{\sum_{j=1}^p \lambda_j}{\sum_{j=1}^d \lambda_j} \ge 90\%$（或 $95\%$）的最小 $p$。

---

## 三、完整 4 点手算算例与高维 Eigenfaces 的 SVD 加速

### 1. 4 个二维点手算 PCA 全流程

设二维数据集有 $n = 4$ 个点：$(0, 0),\ (1, 2),\ (2, 1),\ (3, 3)$，降到 $p = 1$ 维：

1. **先中心化（忘记这步全题归零！）**：均值 $\bar{x} = (\frac{0+1+2+3}{4}, \frac{0+2+1+3}{4}) = (1.5,\ 1.5)$。减去均值得到中心化矩阵：

   $$
   X = \begin{bmatrix} -1.5 & -1.5 \\ -0.5 & 0.5 \\ 0.5 & -0.5 \\ 1.5 & 1.5 \end{bmatrix}, \qquad \Sigma = X^\top X = \begin{bmatrix} 5 & 4 \\ 4 & 5 \end{bmatrix}
   $$

   （无偏协方差矩阵 $S = \frac{1}{3}\Sigma = \begin{bmatrix} 5/3 & 4/3 \\ 4/3 & 5/3 \end{bmatrix}$。）
2. **解特征多项式求特征值与单位特征向量**：
   $\det(\Sigma - \lambda I) = (5 - \lambda)^2 - 16 = \lambda^2 - 10\lambda + 9 = (\lambda - 9)(\lambda - 1) = 0 \implies \lambda_1 = 9,\ \lambda_2 = 1$。
   - 对 $\lambda_1 = 9$：$(\Sigma - 9I)u = \begin{bmatrix} -4 & 4 \\ 4 & -4 \end{bmatrix}u = \mathbf{0} \implies u_1 = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 \\ 1 \end{bmatrix}$（对角线 $45^\circ$ 主轴，保留方差占比 $\frac{9}{9+1} = 90\%$！）；
   - 对 $\lambda_2 = 1$：$u_2 = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 \\ -1 \end{bmatrix}$。
3. **投影与重构**：取 $w^* = u_1 = [\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}]^\top$，四个去均值点的一维主成分坐标为 $Xw^* = [-\frac{3}{\sqrt{2}},\ 0,\ 0,\ \frac{3}{\sqrt{2}}]^\top$；加回均值 $(1.5, 1.5)$ 后重构到原平面的点为 $(0, 0),\ (1.5, 1.5),\ (1.5, 1.5),\ (3, 3)$。

### 2. 高维小样本特征脸（Eigenfaces）的 $n \times n$ 快算技巧

当处理 $n = 160$ 张 $d = 10000$ 维人脸照片时，直接算 $X^\top X \in \mathbb{R}^{10000 \times 10000}$ 特征分解太慢了！我们对 $X = U S V^\top$ 做**奇异值分解（SVD）**，或者换算小得多的 $160 \times 160$ 内积矩阵 **$X X^\top$**：设求出了小矩阵的特征向量 $(X X^\top) v_i = \lambda_i v_i\ (\lambda_i > 0)$，两边同时左乘 $X^\top$ 看看：

$$
(X^\top X)(X^\top v_i) = \lambda_i (X^\top v_i)
$$

直接左乘 $X^\top$ 再除以模长 $\sqrt{\lambda_i}$ 单位化，$u_i = \frac{1}{\sqrt{\lambda_i}} X^\top v_i$ 瞬间就拿到了 $10000$ 维协方差矩阵的特征向量（把这向量还原成 $100\times 100$ 图像长得就像一张张幽灵般的“特征脸 Eigenfaces”）！

---

## 四、压轴必考扩展：图拉普拉斯矩阵与多路图割谱聚类（2025 秋期末 四-2 原题）

PCA 只认欧氏空间里的平直投影；如果数据分布在两个套在一起的半月牙或社交关系图 $G = (V, E)$ 上，我们需要借助邓岳老师《图神经网络》课件中的**谱图理论（Spectral Graph Theory）**来做平滑嵌入与图分割。

设加权无向图 $G$ 有 $N$ 个节点，对称非负边权（相似度）矩阵为 $W \in \mathbb{R}^{N \times N}$（满足 $W_{ij} = W_{ji} \ge 0$，无自环 $W_{ii}=0$），节点 $v_i$ 的度定义为 $d(v_i) = \sum_{j=1}^N W_{ij}$，对角度矩阵为 $D = \mathrm{diag}\big(d(v_1), \dots, d(v_N)\big)$。**未归一化图拉普拉斯矩阵 $L = D - W$** 按元素写为：

$$
L_{ij} = \begin{cases} d(v_i), & i = j \\ -W_{ij}, & i \ne j \end{cases}
$$

针对 $N$ 个节点定义一维实信号列向量 $f = [f_1, \dots, f_N]^\top \in \mathbb{R}^{N \times 1}$，下面三个递进命题就是 **2025 秋期末计算题第 2 题（10 分）** 的完整满分答卷：

### 1. 推导二次型平滑度公式 $f^\top L f = \frac{1}{2}\sum_{i,j=1}^N W_{ij}(f_i - f_j)^2 \ge 0$

把 $L = D - W$ 代入 $f^\top L f$，利用 $d(v_i) = \sum_{j=1}^N W_{ij}$ 以及无向图对称性 $W_{ij} = W_{ji}$（交换求和哑指标 $i \leftrightarrow j$ 值完全不变，可拆成两半凑完全平方！）：

$$
\begin{aligned}
f^\top L f &= f^\top D f - f^\top W f = \sum_{i=1}^{N} d(v_i) f_i^2 - \sum_{i=1}^{N}\sum_{j=1}^{N} W_{ij} f_i f_j \\
&= \sum_{i=1}^{N}\left(\sum_{j=1}^{N} W_{ij}\right) f_i^2 - \sum_{i=1}^{N}\sum_{j=1}^{N} W_{ij} f_i f_j \\
&= \frac{1}{2} \left( \sum_{i=1}^{N}\sum_{j=1}^{N} W_{ij} f_i^2 - 2\sum_{i=1}^{N}\sum_{j=1}^{N} W_{ij} f_i f_j + \sum_{i=1}^{N}\sum_{j=1}^{N} W_{ji} f_j^2 \right) \\
&= \frac{1}{2} \sum_{i=1}^{N}\sum_{j=1}^{N} W_{ij} (f_i - f_j)^2 \ge 0
\end{aligned}
$$

（因为边权 $W_{ij} \ge 0$ 且平方项 $(f_i - f_j)^2 \ge 0$，故对一切实向量 $f$ 恒有 **$f^\top L f \ge 0$**，证明了 $L$ 是**实对称半正定矩阵**，其所有特征值满足 $0 = \lambda_1 \le \lambda_2 \le \dots \le \lambda_N$！其中最小特征值恒为 $0$，对应全常数特征向量 $\mathbf{1} = [1, 1, \dots, 1]^\top$，因为每个节点信号都相等时 $(f_i - f_j)^2 = 0$。物理上 $f^\top L f$ 度量了图信号沿边跳变的剧烈程度——相邻节点值越相近，信号越低频平滑，$f^\top L f$ 越小！）

### 2. 二路图分割目标 $\min W(A, B)$ 的拉普拉斯二次型表示

要把节点集 $V$ 切成两个互斥互补的子集 $A$ 和 $B = \bar{A}$，最小化被切断的跨簇边权总和 $W(A, B) \triangleq \sum_{i \in A,\, j \in B} W_{ij}$。怎么巧妙定义节点信号 $f \in \mathbb{R}^N$？
令二值双极性指示向量：

$$
f_i = \begin{cases} +1, & \text{若节点 } i \in A \\ -1, & \text{若节点 } i \in B \end{cases}
$$

代回刚才推好的二次型公式算一下 $(f_i - f_j)^2$ 有多妙：

- 若 $i, j$ 同属 $A$ 或同属 $B$，则 $f_i = f_j \implies (f_i - f_j)^2 = 0$，簇内边全部自动归零！
- 若 $i \in A,\ j \in B$（或反过来 $i \in B,\ j \in A$，注意双求和里 $(i,j)$ 和 $(j,i)$ 各算了一次！），则 $(f_i - f_j)^2 = (\pm 2)^2 = 4$！

于是：

$$
f^\top L f = \frac{1}{2} \left( \sum_{i \in A,\, j \in B} 4 W_{ij} + \sum_{i \in B,\, j \in A} 4 W_{ij} \right) = \frac{1}{2} \cdot 8 W(A, B) = 4 W(A, B)
$$

因此二路图分割目标函数直接表示为：**$\min_{f \in \{+1, -1\}^N} \frac{1}{4} f^\top L f$**！（或若改取 0-1 指示向量 $f_i = 1\ (i \in A),\ f_i = 0\ (i \in B)$，则 $(f_i - f_j)^2 = 1$，双边各算一次得 $f^\top L f = W(A, B)$，即 $\min_{f \in \{0,1\}^N} f^\top L f$——两种设法在考场上都给满分，写清你对 $f_i$ 的定义即可！）

### 3. 推广到 $k$ 路图分割目标 $\min \sum_{m=1}^k W(A_m, \bar{A}_m)$ 的矩阵迹（Trace）表示

若将节点划分为 $k$ 个互不相交的子集 $A_1, A_2, \dots, A_k$，欲最小化总割边权重 $\mathrm{cut}(A_1, \dots, A_k) = \sum_{m=1}^k W(A_m, \bar{A}_m)$（注：每条跨簇边被两端簇各数一次，也有教材在前面乘 $\frac{1}{2}$，这里严格对齐真题不带 $\frac{1}{2}$ 的记号 $\sum_{m=1}^k W(A_m, \bar{A}_m)$）：

定义 **0-1 簇归属指示矩阵 $F = [f^{(1)}, f^{(2)}, \dots, f^{(k)}] \in \mathbb{R}^{N \times k}$**，其第 $i$ 行第 $m$ 列元素为：

$$
F_{im} = \begin{cases} 1, & \text{若第 } i \text{ 个节点属于子集 } A_m \\ 0, & \text{否则} \end{cases}
$$

对于第 $m$ 列向量 $f^{(m)}$，由上一问结论：当 $i \in A_m, j \in \bar{A}_m$ 或 $i \in \bar{A}_m, j \in A_m$ 时 $(F_{im} - F_{jm})^2 = 1$，其余全为 $0$，故：

$$
(f^{(m)})^\top L f^{(m)} = \frac{1}{2} \left( \sum_{i \in A_m, j \in \bar{A}_m} W_{ij} + \sum_{i \in \bar{A}_m, j \in A_m} W_{ij} \right) = W(A_m, \bar{A}_m)
$$

而 $(f^{(m)})^\top L f^{(m)}$ 恰好就是 $k \times k$ 矩阵 $F^\top L F$ 主对角线上的第 $m$ 个元素 $(F^\top L F)_{mm}$！把全部 $k$ 个主对角元加起来就是矩阵的**迹（Trace）**：

$$
\sum_{m=1}^{k} W(A_m, \bar{A}_m) = \sum_{m=1}^{k} (F^\top L F)_{mm} = \mathrm{Tr}(F^\top L F)
$$

（补充谱聚类完整步骤：单纯最小化 MinCut 容易切出只含 1 个孤立点的退化簇；邓岳老师课件进一步将指示元除以簇大小平方根 $F_{im} = \frac{1}{\sqrt{\lvert A_m \rvert}}\ (i \in A_m)$，此时自动满足列标准正交 $F^\top F = I_k$，目标变为平衡割 **$\mathrm{RatioCut} = \sum_{m=1}^k \frac{W(A_m, \bar{A}_m)}{\lvert A_m \rvert} = \mathrm{Tr}(F^\top L F)$**！由于离散约束 NP-Hard，谱聚类将其松弛为连续实正交约束 $\min_{F \in \mathbb{R}^{N\times k},\, F^\top F = I_k} \mathrm{Tr}(F^\top L F)$，由 Ky Fan 瑞利商定理，最优解 $F^*$ 就是**拉普拉斯矩阵 $L$ 最小的 $k$ 个特征值对应的特征向量**，最后对 $F^*$ 的 $N$ 个行向量跑一次 K-Means 即完成聚类！）

---

## 五、实战引导题

**思考与小练 1**：对比 **PCA（主成分分析）** 与第八讲的 **LDA（Fisher 线性判别分析）**：请构造一个直观的二维两类点云几何例子，使得无监督 PCA 选出的第一主成分投影方向把两类完全混叠在一起（分类准确率仅 $50\%$），而有监督 LDA 选出的与之正交的第二方向却能 $100\%$ 完美切开两类！

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：让每一类内部沿着水平 $x_1$ 轴拉得极长（方差很大），而两类中心只在垂直 $x_2$ 轴上隔开一小段距离！

**完整解答**：

构造如下二维平行长条分布（“双层三明治”）：

- 正类 $\omega_1$：均匀分布在水平线段 $x_1 \in [-10, +10],\ x_2 = +1$ 上（水平方差 $\approx 33.3$，垂直类内方差 $= 0$）；
- 负类 $\omega_2$：均匀分布在水平线段 $x_1 \in [-10, +10],\ x_2 = -1$ 上。
- **PCA 的选择**：PCA 完全看不见正负标签，合并两类后总体水平方差为 $33.3$，垂直总方差仅为 $1.0$。PCA 毫不犹豫选**水平轴 $e_1 = [1, 0]^\top$** 作为第一主成分！投到 $x_1$ 轴后，正负两类在 $[-10, 10]$ 上完全重合，彻底不可分。
- **LDA 的选择**：LDA 利用标签算出垂直方向类内散度为 $0$、类间散度为 $(1 - (-1))^2 = 4 > 0$，选出**垂直轴 $e_2 = [0, 1]^\top$**！投到 $x_2$ 轴后正类全缩在 $+1$、负类全缩在 $-1$，$100\%$ 完美分离。

这正是课件对比 Eigenfaces（容易把“左侧打光 vs 右侧打光”这种占最大图像方差但与是谁无关的因素当成第一主成分）与 Fisherfaces 时的核心洞见：**最大方差方向绝不必然是最具类别判别力的方向！**

</details>

**思考与小练 2**：设有一张含 $N = 3$ 个节点的简单无权路径图 $v_1 - v_2 - v_3$（即边权 $W_{12} = W_{21} = 1,\ W_{23} = W_{32} = 1$，其余 $W_{ij} = 0$）。
（1）写出度矩阵 $D$、邻接矩阵 $W$ 与拉普拉斯矩阵 $L = D - W$；
（2）若切掉边 $(v_2, v_3)$ 把图分为 $A = \{v_1, v_2\}$ 与 $B = \{v_3\}$，按 $f_i \in \{+1, -1\}$ 写出信号向量 $f$，手算 $\frac{1}{4} f^\top L f$ 验证是否恰好等于割边数 $1$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：$v_1$ 度为 $1$，$v_2$ 度为 $2$，$v_3$ 度为 $1$；令 $f = [1, 1, -1]^\top$ 直接做矩阵乘向量。

**完整解答**：

1. **写出三个矩阵**：

   $$
   D = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 1 \end{bmatrix}, \quad W = \begin{bmatrix} 0 & 1 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{bmatrix}, \quad L = D - W = \begin{bmatrix} 1 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -1 & 1 \end{bmatrix}
   $$

   （顺手自检拉普拉斯矩阵铁律：**$L$ 的每一行元素之和、每一列元素之和都严格等于 $0$**！）
2. **验证割边公式**：
   由 $A = \{v_1, v_2\},\ B = \{v_3\}$ 得 $f = [1,\ 1,\ -1]^\top$。先算 $Lf$：

   $$
   Lf = \begin{bmatrix} 1(1) - 1(1) + 0 \\ -1(1) + 2(1) - 1(-1) \\ 0 - 1(1) + 1(-1) \end{bmatrix} = \begin{bmatrix} 0 \\ 2 \\ -2 \end{bmatrix}
   $$

   再算 $\frac{1}{4} f^\top L f = \frac{1}{4} \big[1\times 0 + 1\times 2 + (-1)\times(-2)\big] = \frac{4}{4} = \mathbf{1}$，与切断的唯一一条边 $(v_2, v_3)$ 权重 $W(A, B) = 1$ 分毫不差！

</details>

**思考与小练 3**：证明图拉普拉斯矩阵 $L = D - W$ 的零特征值重数（即特征值 $\lambda = 0$ 线性无关特征向量的个数）恰好等于无向图 $G$ 中**连通分量（Connected Components）的个数 $k$**（设边权严格非负）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：利用 $L f = \mathbf{0} \iff f^\top L f = 0$（对半正定矩阵成立），结合二次型 $\frac{1}{2}\sum_{i,j} W_{ij}(f_i - f_j)^2 = 0$ 看连通分量内部的 $f_i$ 必须满足什么条件！

**完整解答**：

由于 $L$ 实对称半正定，$Lf = \mathbf{0}$ 与 $f^\top L f = 0$ 完全等价（右推左：设 $L = U \Lambda U^\top$，则 $\sum \lambda_m (u_m^\top f)^2 = 0 \implies$ 所有 $\lambda_m > 0$ 对应的 $u_m^\top f = 0 \implies Lf = \mathbf{0}$）。
代入二次型恒等式：

$$
f^\top L f = \frac{1}{2} \sum_{i, j} W_{ij}(f_i - f_j)^2 = 0
$$

由于每一项均非负，总和等于 $0$ 当且仅当对图上**每一条存在正权连接 $W_{ij} > 0$ 的边 $(i, j)$，都有 $f_i = f_j$**！沿着路径传递可知：在同一个连通分量 $C_m$ 内部，所有节点的信号值必须取同一个常数 $c_m$；而不同连通分量之间没有任何边相连（$W_{ij} = 0$），各自的常数 $c_1, \dots, c_k$ 互不干涉！
因此解空间恰好由 $k$ 个连通分量的 0-1 指示向量 $\mathbf{1}_{C_1}, \dots, \mathbf{1}_{C_k}$（两两正交线性无关）张成，维数为 $k$，即特征值 $0$ 的重数严格等于连通分量个数 $k$！（特别地，连通图 $\iff \lambda_1 = 0 < \lambda_2$，其中第二小特征值 $\lambda_2$ 称为图的代数连通度。）

</details>
