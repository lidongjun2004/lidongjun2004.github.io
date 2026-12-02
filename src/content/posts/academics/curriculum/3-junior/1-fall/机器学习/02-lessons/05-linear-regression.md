---
title: "第三讲 · 线性回归、正则化与广义线性模型"
description: "从最小二乘几何投影推导正规方程与伪逆解，手算岭回归 L2/L1 正则化与梯度下降，并打通从线性回归到对数几率回归（Logistic Regression）的分类桥梁"
date: 2026-08-23
updated: 2026-12-03
tags: ["AI", "数学"]
---

1801 年元旦，天文学家皮亚齐发现了谷神星，跟踪观测 40 天后谷神星转到太阳背后跟丢了。手里只有几十组带测量误差的观测方位角，怎么反推出一条最可信的椭圆轨道在年底把它重新找回来？当年 24 岁的高斯给出的答案就是**最小二乘法（Least Squares）**——既然没有哪条光滑轨道能一分不差穿过所有带误差的观测点，那就挑一条让**所有点预测残差平方和最小**的曲线。

两百多年过去，今天无论做因子收益预测，还是看大语言模型最后一层线性输出头，底层骨架依然是线性模型。这一讲我们从直线拟合出发，把矩阵求导、超定与欠定方程组、为什么非加正则化不可、为什么有了闭式解析解还要用梯度下降，以及怎么给线性输出套一层对数几率变成二分类器（Logistic 回归）一次性算透。

---

## 一、矩阵统一记号与最小二乘的几何投影本质

设手里有 $N$ 个训练样本 $\{(x_i, y_i)\}_{i=1}^N$，每个输入 $x_i = [x_{i1}, \dots, x_{id}]^\top \in \mathbb{R}^d$ 有 $d$ 个特征，标签 $y_i \in \mathbb{R}$。线性回归假设预测值是各维特征的仿射组合：

$$
\hat{y}_i = w_1 x_{i1} + w_2 x_{i2} + \dots + w_d x_{id} + b
$$

每次写公式都拖着一个单独的截距 $b$ 很繁琐，工程与推导上通用的做法是**齐次化增广**：在每个样本向量末尾补一个常数 $1$，令 $\tilde{x}_i = [x_{i1}, \dots, x_{id}, 1]^\top \in \mathbb{R}^{d+1}$，同时把 $b$ 并入权重向量末尾变成 $\tilde{w} = [w_1, \dots, w_d, b]^\top \in \mathbb{R}^{d+1}$。在不引起混淆时，下文直接记增广后的设计矩阵为 $X \in \mathbb{R}^{N \times p}$（其中 $p = d + 1$，**每一行是一个样本**），权重为 $w \in \mathbb{R}^p$，标签列向量为 $y \in \mathbb{R}^N$：

$$
X = \begin{bmatrix} x_1^\top & 1 \\ x_2^\top & 1 \\ \vdots & \vdots \\ x_N^\top & 1 \end{bmatrix} \in \mathbb{R}^{N \times p}, \qquad \hat{y} = Xw \in \mathbb{R}^N
$$

最小二乘目标函数定义为全体样本预测残差向量 $e = y - Xw$ 的欧氏范数平方（常乘 $\frac{1}{2}$ 消掉求导出来的系数 $2$，最优解位置不变）：

$$
J(w) = \frac{1}{2} \lVert Xw - y \rVert_2^2 = \frac{1}{2} \sum_{i=1}^{N} (w^\top \tilde{x}_i - y_i)^2
$$

在动笔求导之前，先用线性代数的列空间视角看一眼 $\lVert Xw - y \rVert_2$ 在干什么。矩阵乘向量 $Xw$ 其实就是把矩阵 $X$ 的 $p$ 个列向量做线性组合，所以当 $w$ 取遍 $\mathbb{R}^p$ 时，所有可能的预测向量 $\hat{y} = Xw$ 张成了 $\mathbb{R}^N$ 空间里的一个最多 $p$ 维的平坦子空间 $\mathrm{Col}(X)$。而含有随机噪声的真实标签向量 $y \in \mathbb{R}^N$ 往往落在这个子空间外面。

在几何空间里，从平面外一点 $y$ 到平面 $\mathrm{Col}(X)$ 上哪一点距离最短？**做垂线，找正交投影点 $\hat{y} = Xw^*$！** 既然残差向量 $e^* = y - Xw^*$ 垂直于整个列空间 $\mathrm{Col}(X)$，它就必须与 $X$ 的每一个列向量内积为 $0$，写成矩阵一句话就推完了：

$$
X^\top (y - Xw^*) = \mathbf{0} \implies X^\top X w^* = X^\top y
$$

这就是**正规方程（Normal Equation）**——“Normal”在几何里本来就是“法线、正交”的意思。

---

## 二、矩阵求导推导与“超定 vs 欠定”双分支

考场上要求用微积分正式写步骤时，记住两条最常用的实向量求导恒等式（对任意常数向量 $a$ 和实对称矩阵 $A = A^\top$）：

$$
\nabla_w (a^\top w) = \nabla_w (w^\top a) = a, \qquad \nabla_w (w^\top A w) = 2Aw
$$

把 $J(w) = \frac{1}{2}(Xw - y)^\top (Xw - y)$ 展开（注意标量 $y^\top Xw$ 等于它的转置 $w^\top X^\top y$）：

$$
J(w) = \frac{1}{2}\big(w^\top X^\top X w - 2 y^\top X w + y^\top y\big)
$$

对 $w$ 求梯度（这里 $X^\top X$ 天然是对称矩阵）并令其等于零向量：

$$
\nabla_w J(w) = X^\top X w - X^\top y = \mathbf{0} \implies X^\top X w = X^\top y
$$

且二阶 Hessian 矩阵 $\nabla_w^2 J(w) = X^\top X$ 对任意非零向量 $u$ 满足 $u^\top X^\top X u = \lVert Xu \rVert_2^2 \ge 0$（半正定），保证了 $J(w)$ 是凸函数，任何驻点都是**全局最小值点**。

接下来不要闭着眼直接写 $(X^\top X)^{-1}$——$X^\top X$ 到底能不能求逆，取决于样本数 $N$ 和参数维度 $p$ 的对比：

1. **超定且列满秩情形（$N \ge p$ 且 $\mathrm{rank}(X) = p$）**：样本方程比未知数多，且没有冗余共线特征。此时对任意 $u \ne \mathbf{0}$ 有 $Xu \ne \mathbf{0} \implies u^\top X^\top X u = \lVert Xu \rVert_2^2 > 0$，故 $X^\top X \in \mathbb{R}^{p \times p}$ **严格正定可逆**，唯一闭式解为：

$$
w^* = (X^\top X)^{-1} X^\top y = X^\dagger y
$$

其中 $X^\dagger = (X^\top X)^{-1} X^\top$ 称为列满秩矩阵的左 **Moore-Penrose 伪逆**。
2. **欠定或特征共线情形（$N < p$ 或 $\mathrm{rank}(X) < p$）**：比如小样本基因数据，只有 $N = 50$ 个病人，却测了 $p = 10000$ 个基因表达量；或者粗心把“面积（平方米）”和“面积（平方尺）”同时放进了特征列。此时 $\mathrm{rank}(X^\top X) = \mathrm{rank}(X) < p$，**$X^\top X$ 奇异不可逆**，正规方程有无穷多个解都能使残差达到最小。若在无穷多最优解里额外要求参数自身模长 $\lVert w \rVert_2$ 最小（当 $X$ 行满秩 $\mathrm{rank}(X)=N < p$ 时），最小范数伪逆解变成右伪逆 $w_{\min} = X^\top (X X^\top)^{-1} y$；更通用的工程解法则是直接加正则化。

### 完整小矩阵手算：3 个点拟合一条直线

给定三个二维数据点 $(0, 1),\ (1, 2),\ (2, 4)$（三点不共线），求最小二乘拟合直线 $\hat{y} = w_1 x + b$。

1. **列增广矩阵与标签向量**：
   $$
   X = \begin{bmatrix} 0 & 1 \\ 1 & 1 \\ 2 & 1 \end{bmatrix}, \qquad y = \begin{bmatrix} 1 \\ 2 \\ 4 \end{bmatrix}, \qquad w = \begin{bmatrix} w_1 \\ b \end{bmatrix}
   $$
2. **计算 $X^\top X$ 与 $X^\top y$**：
   $$
   X^\top X = \begin{bmatrix} 0 & 1 & 2 \\ 1 & 1 & 1 \end{bmatrix} \begin{bmatrix} 0 & 1 \\ 1 & 1 \\ 2 & 1 \end{bmatrix} = \begin{bmatrix} 5 & 3 \\ 3 & 3 \end{bmatrix}, \qquad X^\top y = \begin{bmatrix} 0 & 1 & 2 \\ 1 & 1 & 1 \end{bmatrix} \begin{bmatrix} 1 \\ 2 \\ 4 \end{bmatrix} = \begin{bmatrix} 10 \\ 7 \end{bmatrix}
   $$
3. **二阶矩阵求逆解出 $w^*$**（二阶求逆口诀：主对角互换、副对角变号、除以行列式 $\det = 5\times 3 - 3\times 3 = 6$）：
   $$
   w^* = \frac{1}{6} \begin{bmatrix} 3 & -3 \\ -3 & 5 \end{bmatrix} \begin{bmatrix} 10 \\ 7 \end{bmatrix} = \frac{1}{6} \begin{bmatrix} 30 - 21 \\ -30 + 35 \end{bmatrix} = \begin{bmatrix} 1.5 \\ 5/6 \end{bmatrix}
   $$
   拟合直线为 $\hat{y} = 1.5x + \frac{5}{6}$。
4. **一步验算防粗心**：算出三个点的预测值为 $\hat{y} = [\frac{5}{6},\ \frac{14}{6},\ \frac{23}{6}]^\top$，残差 $y - \hat{y} = [\frac{1}{6},\ -\frac{2}{6},\ \frac{1}{6}]^\top$。看一眼残差之和 $\frac{1}{6} - \frac{2}{6} + \frac{1}{6} = 0$，与 $x$ 内积 $0\times\frac{1}{6} + 1\times(-\frac{2}{6}) + 2\times\frac{1}{6} = 0$——严格正交，计算无误。

---

## 三、岭回归（$L_2$）与 LASSO（$L_1$）：解决不可逆与过拟合

当特征数 $p$ 大、样本少，或者两个特征高度近似共线时，$X^\top X$ 虽然有个极小的正特征值 $\lambda_{\min} \approx 10^{-8}$，求逆时 $\frac{1}{\lambda_{\min}} = 10^8$ 会把标签 $y$ 里的一丁点噪声放大一亿倍，训出来的权重正负几万对冲，一上测试集就崩溃。

Tikhonov 正则化在最小二乘损失后面加上参数的二范数惩罚，在统计学里称为**岭回归（Ridge Regression）**：

$$
J_{\text{Ridge}}(w) = \frac{1}{2}\lVert Xw - y \rVert_2^2 + \frac{\lambda}{2}\lVert w \rVert_2^2 \quad (\lambda > 0)
$$

（注：实际工程中通常只惩罚斜率权重 $w_1,\dots,w_d$ 而不惩罚截距 $b$；考试若写成紧凑向量形式按题干约定令 $\nabla_w J_{\text{Ridge}}(w) = 0$ 即可。）对 $w$ 求导令其为 $0$：

$$
(X^\top X + \lambda I) w = X^\top y \implies w^*_{\text{Ridge}} = (X^\top X + \lambda I)^{-1} X^\top y
$$

为什么叫“岭（Ridge）”？因为它在对称半正定矩阵 $X^\top X$ 的主对角线上加了一道高度为 $\lambda$ 的对角岭。设 $X^\top X$ 原本的特征值为 $\mu_1 \ge \dots \ge \mu_p \ge 0$，加上 $\lambda I$ 后，所有特征值统统平移为 $\mu_i + \lambda \ge \lambda > 0$：

- **无条件严格可逆**：哪怕 $N < p$ 原本满地 $0$ 特征值，只要 $\lambda > 0$，$(X^\top X + \lambda I)$ 永远正定可逆；
- **改善数值条件数**：条件数从 $\frac{\mu_{\max}}{\mu_{\min}}$ 降为 $\frac{\mu_{\max} + \lambda}{\mu_{\min} + \lambda}$，大幅抑制噪声放大；
- **两端极限自检**：当 $\lambda \to 0^+$ 时退化回普通最小二乘；当 $\lambda \to +\infty$ 时权重 $w^*_{\text{Ridge}} \to \mathbf{0}$。

如果把惩罚项换成一范数 $\lambda \lVert w \rVert_1 = \lambda \sum_{j=1}^d \lvert w_j \rvert$，就得到 **LASSO 回归**。它没有通用矩阵闭式解，但有一个岭回归没有的性质——**自动产生稀疏解（许多特征的权重恰好等于精确的 $0$，直接完成特征筛选）**。在二维参数平面 $(w_1, w_2)$ 上看等值线相切就很直观：$L_2$ 约束域 $w_1^2 + w_2^2 \le r^2$ 是光滑圆盘，损失椭圆撞上去几乎总切在非坐标轴的圆弧上；而 $L_1$ 约束域 $\lvert w_1 \rvert + \lvert w_2 \rvert \le r$ 是四个尖角扎在坐标轴上的菱形，椭圆向外扩张时极易先撞在 $(0, r)$ 这样的坐标轴尖点上，直接令 $w_1 = 0$。

---

## 四、有了闭式解，为什么还需要梯度下降

刚学到这里容易产生疑问：直接一行 `np.linalg.solve(X.T @ X + lam * I, X.T @ y)` 不就一步到位了吗，为什么还要用梯度下降？

算一下计算和内存复杂度就懂了。当特征维度 $p = 10^5$（十万维词袋或图像像素）时，光在内存里存下 $X^\top X \in \mathbb{R}^{10^5 \times 10^5}$ 就要 $10^{10} \times 8\text{ Bytes} \approx 80\text{ GB}$，对其求逆或做 Cholesky 分解更是高达 **$O(p^3) = 10^{15}$ 次浮点运算**；更何况后面一旦接上非线性激活函数或交叉熵，根本不存在解析闭式解。

梯度下降改走迭代逼近路线：选个起点 $w^{(0)}$，每一步顺着负梯度方向迈一小步（学习率 $\eta > 0$）。对经验平均平方误差 $\bar{J}(w) = \frac{1}{2N}\lVert Xw - y \rVert_2^2$，梯度为 $\frac{1}{N}X^\top(Xw - y)$，根据每步看多少样本分成三种粒度：

1. **批量梯度下降（Batch GD）**：每迈一步先扫遍全量 $N$ 个样本算精确梯度，$w^{(t+1)} = w^{(t)} - \frac{\eta}{N} X^\top(Xw^{(t)} - y)$。方向最稳，但当 $N = 10^8$ 时走一步耗时太长；
2. **随机梯度下降（SGD / LMS 算法）**：每步随机抽**单个样本** $(x_i, y_i)$ 立即更新：
   $$
   w^{(t+1)} = w^{(t)} - \eta (w^{(t)\top} x_i - y_i) x_i = w^{(t)} + \eta (y_i - \hat{y}_i) x_i
   $$
   这就是信号处理与早期神经网络里的 **Widrow-Hoff（LMS，最小均方）规则**——误差 $y_i - \hat{y}_i$ 为正就把 $w$ 往 $x_i$ 方向拉一点，计算快但单步噪声大；
3. **小批量梯度下降（Mini-batch SGD）**：折中每次抽 $B$（如 $64$ 或 $256$）个样本并行做矩阵乘，兼顾 GPU 吞吐利用率与收敛稳定性，是现代深度学习的标准做法。

---

## 五、从回归跨向分类：广义线性模型与对数几率回归（Logistic Regression）

如果标签 $y \in \{0, 1\}$ 是二分类（比如违约 vs 正常），能不能直接拿线性回归 $z = w^\top x + b$ 配平方误差硬算？

试试就会发现两个毛病：首先，$w^\top x + b$ 取值范围是 $(-\infty, +\infty)$，而概率必须落在 $[0, 1]$ 内；更糟的是，假设分类阈值定在 $0.5$，此时来了一个离分界面很远的典型正样本，算出 $w^\top x_i + b = +10$，明明分类完全正确，平方误差 $(10 - 1)^2 = 81$ 却跳出来重罚它，硬把分类超平面拽歪去迁就远端样本。

**广义线性模型（GLM）**的做法是：保留线性打分 $z = w^\top x + b$，外面套一个单调可微的联系函数把实轴压进 $(0, 1)$ 区间，这就是 Sigmoid（逻辑斯蒂）函数：

$$
\hat{p} = P(y = 1 \mid x; w, b) = \sigma(w^\top x + b) = \frac{1}{1 + e^{-(w^\top x + b)}}
$$

反过来解出线性部分 $w^\top x + b$，就能看清“对数几率回归”这个中文译名的由来：$\hat{p}$ 是正类概率，$1 - \hat{p} = \frac{e^{-z}}{1 + e^{-z}}$ 是负类概率，两者的比值 $\frac{\hat{p}}{1 - \hat{p}}$ 称为**几率（Odds）**，取自然对数恰好还原出线性函数：

$$
\ln \frac{P(y = 1 \mid x)}{P(y = 0 \mid x)} = \ln \frac{\hat{p}}{1 - \hat{p}} = w^\top x + b
$$

名字虽然叫“回归”，干的却是**判别式二分类**。怎么求它的最优参数 $(w, b)$？用平方误差套 Sigmoid 会导致目标函数非凸（出现大量平坦梯度饱和区），标准做法是**极大似然估计（MLE）**。利用 $y_i \in \{0, 1\}$ 的指数技巧，单个样本不论 $y_i=1$ 还是 $y_i=0$，其伯努利概率都能合并写成一行：$P(y_i \mid x_i) = \hat{p}_i^{y_i} (1 - \hat{p}_i)^{1 - y_i}$。对 $N$ 个独立样本取负对数似然（最大化似然等价于最小化负对数似然），就导出了**二元交叉熵损失（BCE Loss）**：

$$
\mathcal{L}_{\text{BCE}}(w) = -\sum_{i=1}^{N} \Big[ y_i \ln \hat{p}_i + (1 - y_i) \ln(1 - \hat{p}_i) \Big]
$$

我们用链式法则求一下它对增广权重 $w$ 的梯度（利用 $\sigma'(z) = \sigma(z)(1 - \sigma(z)) = \hat{p}(1 - \hat{p})$）：

$$
\frac{\partial \ell_i}{\partial z_i} = -\left(\frac{y_i}{\hat{p}_i} - \frac{1 - y_i}{1 - \hat{p}_i}\right) \hat{p}_i (1 - \hat{p}_i) = -\big[y_i(1 - \hat{p}_i) - (1 - y_i)\hat{p}_i\big] = \hat{p}_i - y_i
$$

乘上 $\frac{\partial z_i}{\partial w} = \tilde{x}_i$ 再汇总成矩阵：

$$
\nabla_w \mathcal{L}_{\text{BCE}}(w) = \sum_{i=1}^{N} (\hat{p}_i - y_i)\tilde{x}_i = X^\top (\hat{p} - y)
$$

这个梯度形式 $X^\top(\hat{p} - y)$ 和线性回归最小二乘的梯度 $X^\top(Xw - y)$ 在代数结构上一致——都是“**输入特征矩阵转置 $\times$（预测值 $-$ 真值）**”，而且二阶 Hessian $X^\top \mathrm{diag}(\hat{p}_i(1-\hat{p}_i)) X$ 同样半正定（凸优化问题，无局部极小陷阱），只是因为 $\hat{p} = \sigma(Xw)$ 里含指数非线性，令梯度等于 $0$ 解不出闭式公式，必须靠梯度下降或牛顿法迭代求解。

---

## 六、实战引导题

**思考与小练 1**：设一维无截距线性回归有 2 个样本：$(x_1 = 1, y_1 = 2)$ 与 $(x_2 = 1, y_2 = 4)$，现在不小心复制了一列完全相同的特征，得到二维设计矩阵 $X = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}$，$y = \begin{bmatrix} 2 \\ 4 \end{bmatrix}$。
（1）验证普通正规方程 $X^\top X w = X^\top y$ 有无穷多解，并写出通解；
（2）加入岭回归正则项（取 $\lambda = 2$），手算唯一闭式解 $w^*_{\text{Ridge}} = (X^\top X + \lambda I)^{-1} X^\top y$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：两列完全共线是最直观的病态退化算例，先算 $X^\top X$ 看行列式是否为 $0$，再加上 $\lambda I = 2I$ 求逆。

**完整解答**：

1. **普通最小二乘通解**：
   计算 $X^\top X = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix} \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix} = \begin{bmatrix} 2 & 2 \\ 2 & 2 \end{bmatrix}$，行列式 $\det(X^\top X) = 4 - 4 = 0$，不可逆。右侧 $X^\top y = \begin{bmatrix} 6 \\ 6 \end{bmatrix}$。方程组化简为一条直线 $2w_1 + 2w_2 = 6 \iff w_1 + w_2 = 3$，通解为 $w = [t,\ 3 - t]^\top\ (\forall t \in \mathbb{R})$（比如 $[10000, -9997]^\top$ 也是最优解，参数模长可任意失控）。
2. **岭回归（$\lambda = 2$）唯一解**：
   加上 $2I$ 后矩阵变为：
   $$
   X^\top X + 2I = \begin{bmatrix} 4 & 2 \\ 2 & 4 \end{bmatrix}, \qquad \det = 16 - 4 = 12 > 0
   $$
   求逆乘上 $X^\top y$：
   $$
   w^*_{\text{Ridge}} = \frac{1}{12} \begin{bmatrix} 4 & -2 \\ -2 & 4 \end{bmatrix} \begin{bmatrix} 6 \\ 6 \end{bmatrix} = \frac{1}{12} \begin{bmatrix} 12 \\ 12 \end{bmatrix} = \begin{bmatrix} 1 \\ 1 \end{bmatrix}
   $$
   岭回归挑出了对称均衡的唯一解，同时因惩罚项把 $w_1 + w_2$ 从 $3$ 适度收缩到了 $2$。

</details>

**思考与小练 2**：如果每一个训练样本 $(x_i, y_i)$ 的可信度不同，给定正权重 $\gamma_i > 0\ (i=1,\dots,N)$，定义**加权最小二乘**目标函数 $J_W(w) = \frac{1}{2}\sum_{i=1}^N \gamma_i (w^\top x_i - y_i)^2$。记对角权重矩阵 $G = \mathrm{diag}(\gamma_1, \dots, \gamma_N)$，请将其改写为紧凑矩阵二次型并推导出加权正规方程与闭式解（假设 $X$ 列满秩）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：利用对角矩阵性质 $\sum_{i=1}^N \gamma_i e_i^2 = e^\top G e$，按普通正规方程同样的步骤展开对 $w$ 求梯度。

**完整解答**：

记残差向量 $e = Xw - y$，则：

$$
J_W(w) = \frac{1}{2} (Xw - y)^\top G (Xw - y) = \frac{1}{2}\big(w^\top X^\top G X w - 2 y^\top G X w + y^\top G y\big)
$$

因为 $G^\top = G$，故 $(X^\top G X)^\top = X^\top G X$ 为实对称矩阵。对 $w$ 求梯度令其等于 $\mathbf{0}$：

$$
\nabla_w J_W(w) = X^\top G X w - X^\top G y = \mathbf{0} \implies X^\top G X w = X^\top G y
$$

由于所有 $\gamma_i > 0$，可写 $G = G^{1/2} G^{1/2}$，当 $X$ 列满秩时 $G^{1/2}X$ 亦列满秩，故 $X^\top G X$ 正定可逆，闭式解为：

$$
w^*_W = (X^\top G X)^{-1} X^\top G y
$$

**易错提醒**：矩阵乘法不可随意交换顺序，不能把 $(X^\top G X)^{-1}$ 按 $(AB)^{-1} = B^{-1}A^{-1}$ 拆开，因为 $X \in \mathbb{R}^{N \times p}$ 不是方阵，无法单独求逆。

</details>

**思考与小练 3**：设某二分类数据集线性完全可分（即存在方向 $u$ 使所有 $y_i=1$ 的样本满足 $u^\top \tilde{x}_i > 0$，所有 $y_i=0$ 的样本满足 $u^\top \tilde{x}_i < 0$）。若对此数据集训练**不加任何正则化**的 Logistic 回归，参数模长 $\lVert w \rVert_2$ 在梯度下降过程中会收敛到一个有限向量吗？为什么？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：令权重沿着分开两类的方向 $w = c \cdot u$ 不断拉大倍数 $c \to +\infty$，观察每个样本预测概率 $\hat{p}_i$ 和交叉熵损失 $\mathcal{L}_{\text{BCE}}(c \cdot u)$ 会怎么变。

**完整解答**：

**不会收敛到任何有限向量，$\lVert w \rVert_2$ 会推向 $+\infty$。**

原因分析：取能分开两类的方向 $u$，考虑射线 $w(c) = c \cdot u\ (c > 0)$：

- 对每个正类样本（$y_i = 1$），有 $u^\top \tilde{x}_i > 0$。当倍数 $c \to +\infty$ 时，$c u^\top \tilde{x}_i \to +\infty$，于是 $\hat{p}_i = \sigma(c u^\top \tilde{x}_i) \to 1$，单样本损失 $-\ln \hat{p}_i \to 0^+$；
- 对每个负类样本（$y_i = 0$），有 $u^\top \tilde{x}_i < 0$。当 $c \to +\infty$ 时，$c u^\top \tilde{x}_i \to -\infty$，于是 $1 - \hat{p}_i \to 1$，单样本损失 $-\ln(1 - \hat{p}_i) \to 0^+$。

但对任何有限的 $c < \infty$，由于 $0 < \sigma(z) < 1$ 严格达不到 $0$ 或 $1$，总损失 $\mathcal{L}_{\text{BCE}}(w)$ 永远严格大于 $0$，其下确界 $0$ 只能在无穷远处 $\lVert w \rVert_2 \to +\infty$ 逼近。工程实现（如 `scikit-learn` 的 `LogisticRegression`）默认开启 $L_2$ 正则化惩罚 $\frac{\lambda}{2}\lVert w \rVert_2^2$，正是为了拉住权重模长，保证即便数据完全线性可分也有唯一有限的最优解。

</details>
