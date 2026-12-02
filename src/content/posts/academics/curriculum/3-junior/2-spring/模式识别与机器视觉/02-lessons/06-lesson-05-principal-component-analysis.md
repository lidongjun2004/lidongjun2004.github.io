---
title: "第五讲 · 主成分分析 PCA、特征脸与线性判别 LDA"
description: "从维数灾难切入，完整推导 PCA 最大投影方差与最小重构误差的等价特征方程，手算二维协方差降维与特征脸技巧，并对比有监督 Fisher 线性判别 LDA"
date: 2026-08-22
updated: 2026-12-03
tags: ["数学", "AI"]
---

收集传感器或图像数据时，工程直觉往往倾向于“能测的指标尽量多测一点，总没坏处”。比如识别一张 $100 \times 100$ 的灰度人脸，直接拉平就是一个 $D = 10000$ 维的向量；做体检分类时，一口气塞进身高、臂展、腿长、体重、BMI 等几十项高度相关的指标。

特征真的是越多越好吗？恰恰相反。当特征维数 $D$ 飙升而样本数 $N$ 有限时，立刻会撞上**维数灾难（Curse of Dimensionality）**：第一，若把每维区间只粗略分成 $10$ 格，$D$ 维空间就有 $10^D$ 个超立方体小舱，有限的样本撒进去像宇宙里的尘埃一样极度稀疏，近邻距离和密度估计全线失灵；第二，多元正态协方差矩阵有 $\frac{D(D+1)}{2}$ 个待估参数，$D = 10000$ 时超过五千万个参数，样本矩阵连满秩都保不住（奇异不可逆），分类器严重过拟合；第三，“身高”与“臂展”之间携带了高度重叠的冗余信息。

要在尽量不损失有效信息的前提下把高维空间压成低维子空间 $M \ll D$，**特征选择**是直接挑出几个原坐标轴、砍掉其余坐标轴；而本讲的**主成分分析（Principal Component Analysis, PCA）**和**线性判别分析（Linear Discriminant Analysis, LDA）**则属于**特征提取**——通过旋转投影构造一组全新的正交综合坐标轴。

![把二维数据投影到方差最大的主轴](/images/pattern-recognition-vision/pca-projection.png)

---

## 一、PCA 的两条等价推导路径

假定手头有一批无标签的 $D$ 维样本 $\{\mathbf{x}_1, \mathbf{x}_2, \dots, \mathbf{x}_N\}$，样本均值为 $\bar{\mathbf{x}} = \frac{1}{N}\sum_{n=1}^N \mathbf{x}_n$，样本协方差矩阵为：

$$
\mathbf{S} = \frac{1}{N}\sum_{n=1}^N (\mathbf{x}_n - \bar{\mathbf{x}})(\mathbf{x}_n - \bar{\mathbf{x}})^{\mathsf{T}} \in \mathbb{R}^{D \times D}
$$

现在我们要把 $D$ 维数据线性投影到一条一维直线上（方向用单位向量 $\mathbf{u}_1$ 表示，满足归一化约束 $\mathbf{u}_1^{\mathsf{T}}\mathbf{u}_1 = 1$）。怎么判断哪条直线方向 $\mathbf{u}_1$ 是“最好”的？直觉上有两种完全不同的提法，但推到底会汇合到同一个矩阵特征方程上。

### 1. 视角一：最大化投影方差（让点云在轴上铺得最开）

如果选错方向（比如正对着扁平椭球的短轴拍扁），所有样本点投影到直线上会挤成一团，彼此分辨不开，信息几乎全丢光了；反过来，**沿着点云伸展得最宽、投影后样本方差最大的方向投射，就能保留最多的原始变化信息**（默认信噪比高：方差大的方向是主导结构信号，方差极小的方向是传感器随机噪声）。

样本 $\mathbf{x}_n$ 在单位向量 $\mathbf{u}_1$ 上的投影标量坐标为 $z_n = \mathbf{u}_1^{\mathsf{T}}\mathbf{x}_n$，投影后的均值为 $\bar{z} = \mathbf{u}_1^{\mathsf{T}}\bar{\mathbf{x}}$。写出投影后的样本方差并把与 $n$ 无关的 $\mathbf{u}_1$ 提到求和号外面：

$$
\sigma_z^2 = \frac{1}{N}\sum_{n=1}^N (\mathbf{u}_1^{\mathsf{T}}\mathbf{x}_n - \mathbf{u}_1^{\mathsf{T}}\bar{\mathbf{x}})^2 = \frac{1}{N}\sum_{n=1}^N \mathbf{u}_1^{\mathsf{T}}(\mathbf{x}_n - \bar{\mathbf{x}})(\mathbf{x}_n - \bar{\mathbf{x}})^{\mathsf{T}}\mathbf{u}_1 = \mathbf{u}_1^{\mathsf{T}}\mathbf{S}\mathbf{u}_1
$$

我们要在 $\mathbf{u}_1^{\mathsf{T}}\mathbf{u}_1 = 1$ 的约束下最大化二次型 $\mathbf{u}_1^{\mathsf{T}}\mathbf{S}\mathbf{u}_1$（之所以必须加单位长度约束，是因为若不限制 $\lVert \mathbf{u}_1 \rVert = 1$，随便把 $\mathbf{u}_1$ 放大十倍，方差就会虚胖一百倍而发散到 $+\infty$）。引入拉格朗日乘子 $\lambda_1$ 构造目标：

$$
\mathcal{L}(\mathbf{u}_1, \lambda_1) = \mathbf{u}_1^{\mathsf{T}}\mathbf{S}\mathbf{u}_1 + \lambda_1(1 - \mathbf{u}_1^{\mathsf{T}}\mathbf{u}_1)
$$

利用对称矩阵二次型求导公式 $\nabla_{\mathbf{u}}(\mathbf{u}^{\mathsf{T}}\mathbf{S}\mathbf{u}) = 2\mathbf{S}\mathbf{u}$，对 $\mathbf{u}_1$ 求梯度并令其为零向量：

$$
2\mathbf{S}\mathbf{u}_1 - 2\lambda_1 \mathbf{u}_1 = \mathbf{0} \implies \mathbf{S}\mathbf{u}_1 = \lambda_1 \mathbf{u}_1
$$

**最优投影方向 $\mathbf{u}_1$ 必须是协方差矩阵 $\mathbf{S}$ 的单位特征向量！** 把这个等式左乘 $\mathbf{u}_1^{\mathsf{T}}$，利用 $\mathbf{u}_1^{\mathsf{T}}\mathbf{u}_1 = 1$ 立得：

$$
\mathbf{u}_1^{\mathsf{T}}\mathbf{S}\mathbf{u}_1 = \lambda_1 \mathbf{u}_1^{\mathsf{T}}\mathbf{u}_1 = \lambda_1
$$

投影后的方差数值正好就等于对应的**特征值 $\lambda_1$**！因此，要让投影方差最大，**第一主成分 $\mathbf{u}_1$ 就应该取 $\mathbf{S}$ 的最大特征值 $\lambda_1$ 对应的单位特征向量**；若要降到 $M$ 维（$M < D$），由于实对称矩阵 $\mathbf{S}$ 的特征向量彼此正交，只需将全部特征值从大到小排列 $\lambda_1 \ge \lambda_2 \ge \dots \ge \lambda_D \ge 0$，依次取**前 $M$ 个最大特征值对应的单位正交特征向量**组成投影矩阵 $\mathbf{U}_M = [\mathbf{u}_1, \dots, \mathbf{u}_M] \in \mathbb{R}^{D \times M}$。而且投影后的各维新特征协方差为 $\mathbf{u}_i^{\mathsf{T}}\mathbf{S}\mathbf{u}_j = \lambda_j \mathbf{u}_i^{\mathsf{T}}\mathbf{u}_j = 0\ (i \ne j)$，**天然两两互不相关（去相关）**！

### 2. 视角二：最小化重构均方误差（压缩后再解压失真最小）

换一个数据压缩的视角：设 $\{\mathbf{u}_1, \dots, \mathbf{u}_D\}$ 是 $\mathbb{R}^D$ 的任意一组标准正交基（$\mathbf{u}_i^{\mathsf{T}}\mathbf{u}_j = \delta_{ij}$）。任何去中心化样本 $\mathbf{x}_n - \bar{\mathbf{x}}$ 都可以精确展开成 $D$ 个分量的线性组合：

$$
\mathbf{x}_n - \bar{\mathbf{x}} = \sum_{i=1}^D \bigl[(\mathbf{x}_n - \bar{\mathbf{x}})^{\mathsf{T}}\mathbf{u}_i\bigr] \mathbf{u}_i
$$

现在为了省空间，每个样本我们只允许存储前 $M$ 个坐标系数 $z_{ni} = (\mathbf{x}_n - \bar{\mathbf{x}})^{\mathsf{T}}\mathbf{u}_i\ (i=1,\dots,M)$，把后面第 $M+1$ 到 $D$ 个随样本波动的分量直接砍掉置零，得到近似重构向量：

$$
\tilde{\mathbf{x}}_n = \bar{\mathbf{x}} + \sum_{i=1}^M \bigl[(\mathbf{x}_n - \bar{\mathbf{x}})^{\mathsf{T}}\mathbf{u}_i\bigr] \mathbf{u}_i
$$

单个样本的重构残差向量正好是被扔掉的尾巴 $\mathbf{x}_n - \tilde{\mathbf{x}}_n = \sum_{i=M+1}^D [(\mathbf{x}_n - \bar{\mathbf{x}})^{\mathsf{T}}\mathbf{u}_i]\mathbf{u}_i$。因为基向量两两正交（勾股定理交叉项全为 $0$），全集平均重构均方误差（失真度 $J$）精确等于：

$$
J = \frac{1}{N}\sum_{n=1}^N \lVert \mathbf{x}_n - \tilde{\mathbf{x}}_n \rVert^2 = \frac{1}{N}\sum_{n=1}^N \sum_{i=M+1}^D \bigl[(\mathbf{x}_n - \bar{\mathbf{x}})^{\mathsf{T}}\mathbf{u}_i\bigr]^2 = \sum_{i=M+1}^D \mathbf{u}_i^{\mathsf{T}}\mathbf{S}\mathbf{u}_i
$$

要想让重构误差 $J$ 最小，被扔掉的那 $D - M$ 个方向就必须取 $\mathbf{S}$ **最小的 $D - M$ 个特征值对应的特征向量**，此时的最小失真度恰好等于**所有被丢弃特征值之和**：

$$
J_{\min} = \sum_{i=M+1}^D \lambda_i
$$

保留最大的 $M$ 个特征值（视角一）与丢弃最小的 $D-M$ 个特征值（视角二），因为总方差 $\operatorname{tr}(\mathbf{S}) = \sum_{i=1}^D \lambda_i$ 恒定守恒，两者在数学上完全等价！工程实践中常用**累计方差贡献率**来决定保留几维（例如要求达到 $90\%$ 或 $95\%$）：

$$
\eta(M) = \frac{\sum_{i=1}^M \lambda_i}{\sum_{i=1}^D \lambda_i}
$$

---

## 二、具体数字手算：4 个二维点完整走通 PCA 降维与重构

设二维平面上有 $N = 4$ 个强正相关样本点：$\mathbf{x}_1 = (-2, -1)^{\mathsf{T}}$，$\mathbf{x}_2 = (-1, -2)^{\mathsf{T}}$，$\mathbf{x}_3 = (1, 2)^{\mathsf{T}}$，$\mathbf{x}_4 = (2, 1)^{\mathsf{T}}$。我们亲手把它从 $D = 2$ 维降到 $M = 1$ 维并验算重构误差：

- **第 1 步：中心化与求协方差矩阵 $\mathbf{S}$**。先算均值 $\bar{\mathbf{x}} = \frac{1}{4}[(-2-1+1+2), (-1-2+2+1)]^{\mathsf{T}} = [0, 0]^{\mathsf{T}}$（已中心化）。算外积平均：
  - $s_{11} = \frac{1}{4}[(-2)^2 + (-1)^2 + 1^2 + 2^2] = \frac{10}{4} = 2.5$
  - $s_{22} = \frac{1}{4}[(-1)^2 + (-2)^2 + 2^2 + 1^2] = \frac{10}{4} = 2.5$
  - $s_{12} = s_{21} = \frac{1}{4}[(-2)(-1) + (-1)(-2) + (1)(2) + (2)(1)] = \frac{8}{4} = 2.0$

$$
\mathbf{S} = \begin{pmatrix} 2.5 & 2.0 \\ 2.0 & 2.5 \end{pmatrix}
$$

- **第 2 步：解特征方程求特征值与单位特征向量**。列行列式 $\det(\mathbf{S} - \lambda\mathbf{I}) = 0$：

$$
(2.5 - \lambda)^2 - 2.0^2 = 0 \implies 2.5 - \lambda = \pm 2.0 \implies \lambda_1 = 4.5, \quad \lambda_2 = 0.5
$$

代入 $\lambda_1 = 4.5$ 解 $(\mathbf{S} - 4.5\mathbf{I})\mathbf{u}_1 = \mathbf{0}$：$-2u_{11} + 2u_{12} = 0 \implies u_{11} = u_{12}$，**别忘了单位化（长度除以 $\sqrt{1^2+1^2}=\sqrt{2}$）**！同理求得第二特征向量：

$$
\mathbf{u}_1 = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 \\ 1 \end{pmatrix}, \qquad \mathbf{u}_2 = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 \\ -1 \end{pmatrix}
$$

- **第 3 步：投影降到 1 维并计算信息保留率**。取第一主成分 $\mathbf{u}_1$（即 $45^\circ$ 对角线方向），方差贡献率为 $\frac{\lambda_1}{\lambda_1 + \lambda_2} = \frac{4.5}{4.5 + 0.5} = 90\%$！四个点投影后的一维标量坐标 $z_n = \mathbf{u}_1^{\mathsf{T}}\mathbf{x}_n$ 分别为：
  - $z_1 = -\frac{3}{\sqrt{2}}, \quad z_2 = -\frac{3}{\sqrt{2}}, \quad z_3 = \frac{3}{\sqrt{2}}, \quad z_4 = \frac{3}{\sqrt{2}}$
  （顺手算一下这四个一维数的方差：$\frac{1}{4}\bigl(\frac{9}{2} + \frac{9}{2} + \frac{9}{2} + \frac{9}{2}\bigr) = \frac{36}{8} = 4.5 = \lambda_1$，分毫不差！）
- **第 4 步：重构回二维并验证失真度 $J = \lambda_2$**。用 $\tilde{\mathbf{x}}_n = z_n \mathbf{u}_1$ 重构，例如 $\tilde{\mathbf{x}}_3 = \frac{3}{\sqrt{2}} \cdot \frac{1}{\sqrt{2}}(1, 1)^{\mathsf{T}} = (1.5, 1.5)^{\mathsf{T}}$，与原坐标 $(1, 2)^{\mathsf{T}}$ 的误差平方为 $(1 - 1.5)^2 + (2 - 1.5)^2 = 0.25 + 0.25 = 0.5$。四个点对称，全集平均重构均方误差 $J = 0.5 = \lambda_2$，与理论公式 $J_{\min} = \sum_{i=2}^2 \lambda_i$ 严丝合缝！

---

## 三、特征脸（Eigenfaces）与高维小样本奇异技巧

在机器视觉早期最经典的 PCA 应用是 Turk 与 Pentland 提出的**特征脸（Eigenfaces）人脸识别**：把每张 $100 \times 100$ 的人脸图像拉成 $D = 10000$ 维列向量，收集 $N = 200$ 张训练人脸，去中心化后拼成数据矩阵 $\mathbf{X} = [\mathbf{x}_1 - \bar{\mathbf{x}}, \dots, \mathbf{x}_N - \bar{\mathbf{x}}] \in \mathbb{R}^{D \times N}$。求出的前 $M$ 个主成分特征向量 $\mathbf{u}_1, \dots, \mathbf{u}_M$ 都是 $10000$ 维向量，把它们重新折回 $100 \times 100$ 图像显示出来，长相就像一张张“平均基底脸”（分别掌管整体明暗、胡须轮廓、眼镜框、眉眼间距等正交变化模态），任何一张真人脸都可以表示为“平均脸 $+$ 前几十张特征脸的线性叠加”。

但这里藏着一个工程大坑：协方差矩阵 $\mathbf{S} = \frac{1}{N}\mathbf{X}\mathbf{X}^{\mathsf{T}}$ 的尺寸是 $10000 \times 10000$（一亿个浮点数），直接对它做特征分解慢得要命，而且因为样本只有 $N = 200$ 张，它的非零特征值最多只有 $N - 1 = 199$ 个！怎么省力气？

我们改算小得多的 **$N \times N$（仅 $200 \times 200$）内积矩阵 $\frac{1}{N}\mathbf{X}^{\mathsf{T}}\mathbf{X}$** 的特征方程：

$$
\left(\frac{1}{N}\mathbf{X}^{\mathsf{T}}\mathbf{X}\right) \mathbf{v}_i = \lambda_i \mathbf{v}_i, \qquad \mathbf{v}_i \in \mathbb{R}^N
$$

等式两边同时左乘矩阵 $\mathbf{X}$！利用乘法结合律把括号移到前面：

$$
\underbrace{\left(\frac{1}{N}\mathbf{X}\mathbf{X}^{\mathsf{T}}\right)}_{\mathbf{S}} (\mathbf{X}\mathbf{v}_i) = \lambda_i (\mathbf{X}\mathbf{v}_i)
$$

看清楚了！**小矩阵 $\frac{1}{N}\mathbf{X}^{\mathsf{T}}\mathbf{X}$ 算出来的非零特征值 $\lambda_i$ 跟大矩阵 $\mathbf{S}$ 完全相同，而把 $N$ 维特征向量 $\mathbf{v}_i$ 左乘 $\mathbf{X}$ 再除以长度 $\sqrt{N\lambda_i}$ 归一化，当场就拿到了 $10000$ 维单位特征脸 $\mathbf{u}_i = \frac{1}{\sqrt{N\lambda_i}}\mathbf{X}\mathbf{v}_i$**！计算复杂度从 $O(D^3)$ 暴降百万倍到 $O(N^3)$。（如果你把小矩阵里的线性内积 $\mathbf{X}^{\mathsf{T}}\mathbf{X}$ 换成第四讲的核矩阵 $\mathbf{K}_{nm} = K(\mathbf{x}_n, \mathbf{x}_m)$，就顺理成章得到了处理非线性流形的**核主成分分析 Kernel PCA**。）

---

## 四、PCA 的分类盲区与 Fisher 线性判别（LDA）

### 1. 失效反例：什么时候按最大方差投影会把分类彻底搞砸

既然 PCA 保留了 $90\%$ 以上的方差信息，那做分类前无脑先用 PCA 降到 1 维好不好？**不一定，有时甚至会制造灾难！**

![PCA 与 LDA 选择投影方向的差别](/images/pattern-recognition-vision/pca-vs-lda.png)

想象桌上平行摆放着两根又细又长的法棍面包（如上图所示）：第一类样本沿水平 $x_1$ 轴分布在 $[-10, 10], x_2 = +1$，第二类样本平行分布在 $[-10, 10], x_2 = -1$。

- **PCA 怎么看**：它根本不看类别标签，把两根面包混成一团算总方差——水平方向跨度 $20$（方差极大），竖直方向跨度只有 $2$（方差很小）。于是 PCA 选**水平轴 $x_1$** 作为第一主成分！结果两根面包往水平轴上一拍，正负两类在 $[-10, 10]$ 上 $100\%$ 重叠混在一起，彻底不可分！
- **真正该投向哪**：恰恰应该投向方差较小的**竖直轴 $x_2$**——虽然总方差小，但第一类全缩到 $+1$ 附近，第二类全缩到 $-1$ 附近，一刀就能切开！

这就是 PCA 用于分类时的根本局限：**PCA 是无监督算法，最大方差方向代表“重构最准的方向”，绝不必然等于“类别区分度最大的方向”**。

### 2. Fisher 线性判别（LDA）：最大化类间散度与类内散度之比

要让投影专门为分类服务，1936 年 Fisher 提出的**线性判别分析（LDA，2026 春选择第 3 题与填空第 5 题双考点）**把标签重新捡了起来，定下两条有监督投影目标：**投影后不同类别的均值中心要隔得越远越好（类间距离大），同时同一类别内部的点要抱得越紧越好（类内方差小）**。

以二分类为例，设第 $i$ 类（$i=1,2$）有 $N_i$ 个样本，类均值为 $\mathbf{m}_i = \frac{1}{N_i}\sum_{\mathbf{x}\in\omega_i} \mathbf{x}$。投影方向设为 $\mathbf{w}$（暂不限制单位长度），样本投影后变为一维标量 $y = \mathbf{w}^{\mathsf{T}}\mathbf{x}$，投影后类均值变为 $\tilde{m}_i = \mathbf{w}^{\mathsf{T}}\mathbf{m}_i$：

1. **投影后类间均值差平方**：

$$
(\tilde{m}_1 - \tilde{m}_2)^2 = \bigl[\mathbf{w}^{\mathsf{T}}(\mathbf{m}_1 - \mathbf{m}_2)\bigr]^2 = \mathbf{w}^{\mathsf{T}}\underbrace{(\mathbf{m}_1 - \mathbf{m}_2)(\mathbf{m}_1 - \mathbf{m}_2)^{\mathsf{T}}}_{\mathbf{S}_b}\mathbf{w} = \mathbf{w}^{\mathsf{T}}\mathbf{S}_b\mathbf{w}
$$

其中 $\mathbf{S}_b$ 称为**类间散度矩阵（Between-class Scatter Matrix）**。
2. **投影后两类类内散度之和**：记原空间第 $i$ 类散度矩阵 $\mathbf{S}_i = \sum_{\mathbf{x}\in\omega_i}(\mathbf{x} - \mathbf{m}_i)(\mathbf{x} - \mathbf{m}_i)^{\mathsf{T}}$，总**类内散度矩阵（Within-class Scatter Matrix）**为 $\mathbf{S}_w = \mathbf{S}_1 + \mathbf{S}_2$，则投影后类内总散度为 $\tilde{s}_1^2 + \tilde{s}_2^2 = \mathbf{w}^{\mathsf{T}}\mathbf{S}_w\mathbf{w}$。

把“类间大”放分子、“类内小”放分母，就得到了 **Fisher 准则函数（广义 Rayleigh 商）**：

$$
J_F(\mathbf{w}) = \frac{(\tilde{m}_1 - \tilde{m}_2)^2}{\tilde{s}_1^2 + \tilde{s}_2^2} = \frac{\mathbf{w}^{\mathsf{T}}\mathbf{S}_b\mathbf{w}}{\mathbf{w}^{\mathsf{T}}\mathbf{S}_w\mathbf{w}}
$$

注意分子分母里 $\mathbf{w}$ 都是二次齐次的，缩放 $\mathbf{w}$ 的长度不会改变比值 $J_F(\mathbf{w})$（我们真正关心的只是直线方向）。固定分母 $\mathbf{w}^{\mathsf{T}}\mathbf{S}_w\mathbf{w} = 1$ 最大化分子 $\mathbf{w}^{\mathsf{T}}\mathbf{S}_b\mathbf{w}$，拉格朗日求导得广义特征方程：

$$
\mathbf{S}_b \mathbf{w} = \lambda \mathbf{S}_w \mathbf{w}
$$

在二分类下甚至根本不用解特征值！观察 $\mathbf{S}_b\mathbf{w} = (\mathbf{m}_1 - \mathbf{m}_2)\bigl[(\mathbf{m}_1 - \mathbf{m}_2)^{\mathsf{T}}\mathbf{w}\bigr]$——方括号里两个向量的内积只是一个**标量常数**！所以不管 $\mathbf{w}$ 是什么，$\mathbf{S}_b\mathbf{w}$ 的方向永远指向 $(\mathbf{m}_1 - \mathbf{m}_2)$！当 $\mathbf{S}_w$ 可逆时两边左乘 $\mathbf{S}_w^{-1}$ 消掉标量比例因子，一步拿到 **Fisher 最优投影方向闭式解**：

$$
\mathbf{w}^* \propto \mathbf{S}_w^{-1}(\mathbf{m}_1 - \mathbf{m}_2)
$$

（若推广到 $C$ 类分类，总类间散度 $\mathbf{S}_b = \sum_{i=1}^C N_i(\mathbf{m}_i - \mathbf{m})(\mathbf{m}_i - \mathbf{m})^{\mathsf{T}}$ 由 $C$ 个受限于 $\sum N_i(\mathbf{m}_i - \mathbf{m}) = \mathbf{0}$ 的秩 1 矩阵相加而成，因此 $\operatorname{rank}(\mathbf{S}_b) \le C - 1$——这意味着 **$C$ 分类问题用 LDA 最多只能降到 $C - 1$ 维**！比如二分类无论原特征是一百维还是一万维，LDA 投影出来最多只有 $2 - 1 = 1$ 维，而无监督 PCA 可以降到 $1 \sim D$ 之间的任意维度。）

---

## 五、PCA 与 LDA 核心对照表（考前必背）

| 对比维度 | 主成分分析（PCA） | 线性判别分析（LDA / Fisher） |
| --- | --- | --- |
| **学习范式** | **无监督降维**（不使用类别标签 $y$） | **有监督降维**（强依赖类别标签 $y$） |
| **优化目标** | 最大化投影后总体方差 $\mathbf{u}^{\mathsf{T}}\mathbf{S}\mathbf{u}$（等价于最小化重构误差） | 最大化类间散度与类内散度之比 $\dfrac{\mathbf{w}^{\mathsf{T}}\mathbf{S}_b\mathbf{w}}{\mathbf{w}^{\mathsf{T}}\mathbf{S}_w\mathbf{w}}$ |
| **数学求解** | 总体协方差矩阵 $\mathbf{S}$ 的前 $M$ 大特征值对应特征向量 | 广义特征问题 $\mathbf{S}_w^{-1}\mathbf{S}_b\mathbf{w} = \lambda\mathbf{w}$（二分类直接取 $\mathbf{S}_w^{-1}(\mathbf{m}_1 - \mathbf{m}_2)$） |
| **降维上限** | $\min(D, N-1)$ | **至多 $C - 1$ 维**（受限于 $\mathbf{S}_b$ 的秩，$C$ 为类别数） |
| **典型适用场景** | 数据压缩、去噪、可视化、特征脸高维预处理 | 分类任务前的特征提取与线性判别 |

---

**思考与小练 1（PCA 协方差手算与方差贡献率）**：经中心化处理后，某三维传感器数据集算得样本协方差矩阵为分块对角结构 $\mathbf{S} = \begin{pmatrix} 5 & 2 & 0 \\ 2 & 5 & 0 \\ 0 & 0 & 2 \end{pmatrix}$。（1）求 $\mathbf{S}$ 的全部三个特征值与对应的单位正交主成分向量；（2）若要求降维后保留至少 $80\%$ 的原始方差信息，最少需要保留几维？此时的平均重构均方误差 $J$ 等于多少？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：分块对角矩阵的特征值就是左上角 $2 \times 2$ 块的特征值加上右下角标量 $2$！求完特征向量后务必除以模长做单位化。

**完整解答**：

- **第 1 问（求特征值与单位特征向量）**：右下角直接读出一个特征值 $2$，对应单位向量 $[0, 0, 1]^{\mathsf{T}}$；对左上角 $2 \times 2$ 块列 $(5 - \lambda)^2 - 4 = 0 \implies 5 - \lambda = \pm 2$，解得 $7$ 和 $3$。按从大到小重排：

$$
\lambda_1 = 7, \qquad \lambda_2 = 3, \qquad \lambda_3 = 2
$$

分别求单位正交特征向量：

- $\lambda_1 = 7$：$-2u_1 + 2u_2 = 0, u_3 = 0 \implies \mathbf{u}_1 = \frac{1}{\sqrt{2}}[1, 1, 0]^{\mathsf{T}}$；
- $\lambda_2 = 3$：$2u_1 + 2u_2 = 0, u_3 = 0 \implies \mathbf{u}_2 = \frac{1}{\sqrt{2}}[1, -1, 0]^{\mathsf{T}}$；
- $\lambda_3 = 2$：$\mathbf{u}_3 = [0, 0, 1]^{\mathsf{T}}$。

- **第 2 问（定保留维数 $M$ 与重构误差 $J$）**：总方差为 $\lambda_1 + \lambda_2 + \lambda_3 = 7 + 3 + 2 = 12$。
  - 若取 $M = 1$：贡献率 $\eta(1) = \frac{7}{12} \approx 58.3\% < 80\%$，不达标；
  - 若取 $M = 2$：贡献率 $\eta(2) = \frac{7 + 3}{12} = \frac{10}{12} \approx 83.3\% \ge 80\%$，达标！
  因此最少保留 **$M = 2$ 维**；此时丢弃了第 3 主成分，全集平均重构均方误差精确等于被丢弃的特征值 **$J = \lambda_3 = 2$**。

**易错提醒**：重构均方误差 $J = \sum_{i=M+1}^D \lambda_i$ 只在主成分向量 $\mathbf{u}_i$ 严格归一化为**单位向量**时才成立；写投影矩阵 $\mathbf{U}_M$ 时切勿漏掉前面的归一化系数 $\frac{1}{\sqrt{2}}$。

</details>

**思考与小练 2（量纲陷阱：如果做 PCA 前忘记对异构特征做标准化会发生什么）**：用两个特征描述房产样本：$x_1$ 是房间个数（取值在 $1 \sim 5$ 之间，方差约为 $1.5$），$x_2$ 是房屋总价（以“元”为单位，取值在 $3{,}000{,}000 \sim 8{,}000{,}000$ 之间，方差约为 $2 \times 10^{12}$）。如果不做零均值单位方差标准化（Z-score），直接对原始数据做 PCA 降到 1 维，第一主成分 $\mathbf{u}_1$ 会长什么样？这说明了 PCA 的什么局限？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：写出此时的 $2 \times 2$ 协方差矩阵数量级对比——$s_{11} \approx 1.5$ 而 $s_{22} \approx 2 \times 10^{12}$，相差万亿倍！

**完整解答**：

协方差矩阵右下角元素 $s_{22} \approx 2 \times 10^{12}$ 完全淹没左上角 $s_{11} \approx 1.5$，求出的第一主成分几乎精确等于 $\mathbf{u}_1 \approx [0, 1]^{\mathsf{T}}$（只看房价“元”这一维，把房间数完全忽略）；可如果仅仅把房价单位从“元”改成“千万元”（数值变为 $0.3 \sim 0.8$，方差缩水 $10^{14}$ 倍变成 $0.02$），再跑一遍 PCA，第一主成分又会瞬间跳变成 $[1, 0]^{\mathsf{T}}$！

这说明 **PCA 不具备尺度（量纲）不变性**：它只认数值方差的绝对大小。当各维特征物理量纲不同（如米 vs 毫米、元 vs 间）时，必须在做 PCA 之前先把每一维除以其标准差做标准化（相当于改对相关系数矩阵做特征分解）。

**易错提醒**：同量纲数据（如特征脸中所有像素都是 $0 \sim 255$ 灰度值）通常只需减均值中心化；异构表格特征做 PCA 前必须做标准化。

</details>

**思考与小练 3（2026 春真题同源：Fisher 线性判别方向手算与 PCA 对比）**：二维平面上有两类样本：$\omega_1$ 类包含 $(0, 2)^{\mathsf{T}}, (4, 2)^{\mathsf{T}}$；$\omega_2$ 类包含 $(0, 0)^{\mathsf{T}}, (4, 0)^{\mathsf{T}}$。（1）求将全部 4 个点合并做无监督 PCA 时的第一主成分方向 $\mathbf{u}_1$，并指出投影后两类能否分开；（2）计算类均值 $\mathbf{m}_1, \mathbf{m}_2$ 与类内散度矩阵 $\mathbf{S}_w$（设纵向存在极小观测噪声方差 $\epsilon > 0$ 使 $\mathbf{S}_w$ 可逆），求出 Fisher LDA 最优投影方向 $\mathbf{w}^*$，验证投影后的分类效果。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先算全体均值 $[2, 1]^{\mathsf{T}}$，对比水平离差 $\pm 2$ 与竖直离差 $\pm 1$ 谁大；再算每类内部自己的离差构造 $\mathbf{S}_w = \mathbf{S}_1 + \mathbf{S}_2$。

**完整解答**：

1. **无监督 PCA 结果**：全体均值 $\bar{\mathbf{x}} = [2, 1]^{\mathsf{T}}$。水平离差全为 $\pm 2$（方差 $s_{11} = 4$），竖直离差全为 $\pm 1$（方差 $s_{22} = 1$），交叉协方差 $s_{12} = 0$，即 $\mathbf{S} = \begin{pmatrix} 4 & 0 \\ 0 & 1 \end{pmatrix}$。第一主成分为水平轴 $\mathbf{u}_1 = [1, 0]^{\mathsf{T}}$。投影到 $x_1$ 轴后，$\omega_1$ 变为 $\{0, 4\}$，$\omega_2$ 也变为 $\{0, 4\}$，**两类 $100\%$ 完全重合，彻底不可分**！
2. **有监督 Fisher LDA 求解**：
   - 类均值：$\mathbf{m}_1 = [2, 2]^{\mathsf{T}}$，$\mathbf{m}_2 = [2, 0]^{\mathsf{T}}$，均值差 $\mathbf{m}_1 - \mathbf{m}_2 = [0, 2]^{\mathsf{T}}$；
   - 类内散度矩阵：$\mathbf{S}_1 = \begin{pmatrix} -2 \\ 0 \end{pmatrix}(-2, 0) + \begin{pmatrix} 2 \\ 0 \end{pmatrix}(2, 0) = \begin{pmatrix} 8 & 0 \\ 0 & 0 \end{pmatrix}$，$\mathbf{S}_2$ 同理，加入纵向极小方差项后 $\mathbf{S}_w = \begin{pmatrix} 16 & 0 \\ 0 & 2\epsilon \end{pmatrix}$：

$$
\mathbf{w}^* \propto \mathbf{S}_w^{-1}(\mathbf{m}_1 - \mathbf{m}_2) = \begin{pmatrix} 1/16 & 0 \\ 0 & 1/(2\epsilon) \end{pmatrix}\begin{pmatrix} 0 \\ 2 \end{pmatrix} = \begin{pmatrix} 0 \\ 1/\epsilon \end{pmatrix} \implies \text{单位方向 } \mathbf{w}^* = \begin{pmatrix} 0 \\ 1 \end{pmatrix}
$$

沿着竖直轴 $\mathbf{w}^* = [0, 1]^{\mathsf{T}}$ 投影后，$\omega_1$ 全变成标量 $2$，$\omega_2$ 全变成标量 $0$，两类 $100\%$ 清晰分离！

**易错提醒**：在实际高维小样本人脸识别（**Fisherfaces**）中，由于样本数 $N < D$，类内散度矩阵 $\mathbf{S}_w$ 奇异不可逆；标准工程做法是**先用 PCA 降到 $N - C$ 维使 $\mathbf{S}_w$ 满秩可逆，再接 LDA 降到 $C - 1$ 维**。

</details>
