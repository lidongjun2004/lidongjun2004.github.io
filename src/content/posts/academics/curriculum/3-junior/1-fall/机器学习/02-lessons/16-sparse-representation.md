---
title: "第十四讲 · 稀疏表示、L1 优化、匹配追踪与字典学习"
description: "从过完备字典与欠定系统出发，讲透 L0/L1 稀疏编码、软阈值算子推导、正交匹配追踪（OMP）手算、K-SVD 字典学习及抗遮挡稀疏表示分类（SRC）"
date: 2026-08-23
updated: 2026-12-03
tags: ["AI", "数学"]
---

上一讲的 PCA 用一组只有 $p < d$ 个两两正交的基向量去拼凑所有信号，讲究的是“少而精的公共压缩基”。可自然图像里既有平滑渐变、又有不同角度的锐利边缘、还有周期纹理——死守一组正交基，遇到斜边缘就得动用一大串基向量一起凑，系数密密麻麻全是非零。

换一种彻底相反的表达哲学：**我不把字典造小，反而故意准备一本列数远大于特征维数（$k > d$）的巨型“过完备字典（Overcomplete Dictionary）” $D = [d_1, d_2, \dots, d_k] \in \mathbb{R}^{d \times k}$（每一列 $d_j$ 称为一个原子 Atom），里面横竖斜各种局部部件应有尽有；但同时立下一条铁规矩——表示任何一个具体样本 $y \in \mathbb{R}^d$ 时，只准从这几千个原子里挑出寥寥几个非零原子线性拼出来（即系数向量 $\alpha \in \mathbb{R}^k$ 绝大部分元素严格为 $0$）！**

这就是**稀疏表示（Sparse Representation）**与压缩感知的核心思想。这一讲我们结合张宝昌老师课件（Wright & Yi Ma 经典的稀疏表示人脸识别论文），把为什么最小二乘解不稀疏、$L_1$ 软阈值怎么把小系数一刀归零、贪心匹配追踪怎么一步步挑原子，以及为什么戴上墨镜遮住半张脸还能靠稀疏项认出是谁完整算明白。

---

## 一、从欠定方程无穷多解到 $L_0$ 与 $L_1$ 稀疏编码

给定测试信号 $y \in \mathbb{R}^d$ 和过完备字典 $D \in \mathbb{R}^{d \times k}$（其中原子数 $k > d$ 且行满秩），线性方程组 $D \alpha = y$ 未知数比方程多，是一个**欠定方程组**，存在无穷多个精确解！我们到底该挑哪一个？

1. **最小 $L_2$ 范数解（稠密失败）**：如果求 $\min_\alpha \lVert \alpha \rVert_2^2\ \text{s.t.}\ D\alpha = y$，第三讲告诉我们闭式右伪逆解是 $\hat{\alpha}_2 = D^\top (D D^\top)^{-1} y$。平方惩罚最讨厌单个大系数，最喜欢“雨露均沾”让成百上千个原子每人分摊 $0.01$ 的微小非零系数——结果 $\hat{\alpha}_2$ **完全稠密，没有任何稀疏性**！
2. **最小 $L_0$ 伪范数问题（精确但 NP-Hard）**：真正数“$\alpha$ 里有几个非零元素”的指标记作 $\lVert \alpha \rVert_0 = \lvert \{j : \alpha_j \ne 0\} \rvert$（注意它不满足正齐次性 $\lVert c\alpha \rVert_0 = \lVert \alpha \rVert_0 \ne \lvert c \rvert \lVert \alpha \rVert_0$，所以不是真范数）：

   $$
   (P_0):\quad \hat{\alpha}_0 = \arg\min_\alpha \lVert \alpha \rVert_0 \qquad \text{s.t.}\ \ D\alpha = y
   $$

   压缩感知理论证明了只要真实解足够稀疏（如非零个数 $< \mathrm{spark}(D)/2$），$(P_0)$ 就有唯一最稀疏解；可惜要在 $k$ 列里挑哪 $s$ 列非零是一个组合爆炸问题 $\binom{k}{s}$，属于 **NP-Hard 问题**，直接穷举根本算不动。
3. **凸松弛救星：$L_1$ 范数最小化（Basis Pursuit / LASSO）**：
   Candès、Tao 和 Donoho 证明了一个深刻定理：当字典列之间满足有限等距性质（RIP，即不同原子不太共线）且真实解足够稀疏时，**把非凸计数的 $\lVert \alpha \rVert_0$ 替换成最紧邻它的凸函数——一范数 $\lVert \alpha \rVert_1 = \sum_{j=1}^k \lvert \alpha_j \rvert$，求出来的凸优化解与 $(P_0)$ 的最稀疏解完全相等**！考虑现实测量噪声 $\lVert y - D\alpha \rVert_2 \le \epsilon$ 时，写成无约束拉格朗日形式就是 **LASSO 稀疏编码**：

   $$
   \min_{\alpha \in \mathbb{R}^k}\ \frac{1}{2} \lVert y - D\alpha \rVert_2^2 + \lambda \lVert \alpha \rVert_1 \qquad (\lambda > 0)
   $$

### 代数显微镜：为什么 $\lvert \alpha \rvert$ 能把小系数精确削成 $0$（软阈值算子推导）

光画二维菱形尖角图还不够过瘾，我们直接拿一维标量目标 $g(\alpha) = \frac{1}{2}(z - \alpha)^2 + \lambda \lvert \alpha \rvert\ (\lambda > 0)$ 求一次解析最优解，亲眼看看 $0$ 是怎么蹦出来的！

- 若最优解 $\alpha > 0$：导数为 $(\alpha - z) + \lambda = 0 \implies \alpha = z - \lambda$，要使 $\alpha > 0$ 成立，必须有 **$z > \lambda$**；
- 若最优解 $\alpha < 0$：导数为 $(\alpha - z) - \lambda = 0 \implies \alpha = z + \lambda$，要使 $\alpha < 0$ 成立，必须有 **$z < -\lambda$**；
- 当观测相关性落在中间死区 **$\lvert z \rvert \le \lambda$** 时呢？向右动一丁点斜率是 $-z + \lambda \ge 0$（上升），向左动一丁点斜率是 $-z - \lambda \le 0$（往左也是上升），谷底被死死钉在尖点 **$\alpha^* = 0$** 上！

合起来就是迭代收缩阈值算法（ISTA）的核心积木——**软阈值算子（Soft-Thresholding Operator）**：

$$
\mathcal{S}_\lambda(z) = \mathrm{sign}(z)\, \max\big(\lvert z \rvert - \lambda,\ 0\big)
$$

对比一下如果换成 $L_2$ 惩罚 $\frac{1}{2}(z - \alpha)^2 + \frac{\lambda}{2}\alpha^2$，解出来是线性按比例打折 $\alpha^* = \frac{z}{1 + \lambda}$——只要 $z \ne 0$，打一辈子折也变不成精确的 $0$；而 $L_1$ 软阈值是一把无情的剃刀，凡是幅值不够门槛 $\lambda$ 的微弱噪声响应，一刀全部削成精确的 $0$！

---

## 二、贪心快速求解：匹配追踪（MP）与正交匹配追踪（OMP）手算

除了用凸优化解 $L_1$，直接近似求解 $L_0$ 约束 $\min_\alpha \lVert y - D\alpha \rVert_2^2\ \text{s.t.}\ \lVert \alpha \rVert_0 \le S$ 有一类极快、直观的贪心算法（设字典每一列原子都已预先单位化 $\lVert d_j \rVert_2 = 1$）：

1. **匹配追踪（Matching Pursuit, MP）**：初始化残差 $r_0 = y$。第 $t$ 步找与当前残差内积绝对值最大的原子 $j_t = \arg\max_j \lvert d_j^\top r_{t-1} \rvert$，只沿该单原子减去投影 $r_t = r_{t-1} - (d_{j_t}^\top r_{t-1}) d_{j_t}$。**缺点**：因为不同原子之间并不正交，下一步减新原子时会破坏上一步已经正交好的方向，可能在同一个原子上反复来回修补。
2. **正交匹配追踪（Orthogonal Matching Pursuit, OMP，工程主力）**：修正极其干脆——每选进一个新原子放进已激活支撑集 $\Lambda_t = \Lambda_{t-1} \cup \{j_t\}$ 后，**对目前已选出的全部原子子矩阵 $D_{\Lambda_t}$ 重新做一次最小二乘正交投影** $\alpha_{\Lambda_t} = (D_{\Lambda_t}^\top D_{\Lambda_t})^{-1} D_{\Lambda_t}^\top y$，算出新残差 $r_t = y - D_{\Lambda_t}\alpha_{\Lambda_t}$！因为 $r_t$ 与已选出的每一个原子都严格正交（$d_j^\top r_t = 0,\ \forall j \in \Lambda_t$），**已选过的原子绝不会被重复选中第二次**，最多 $d$ 步必收敛！

### 完整数值手算：OMP 两步挑出二维字典原子

设二维信号 $y = \begin{bmatrix} 1.5 \\ 0.5 \end{bmatrix}$，过完备字典有 $k = 3$ 个单位原子：$d_1 = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$，$d_2 = \begin{bmatrix} 0 \\ 1 \end{bmatrix}$，$d_3 = \begin{bmatrix} 0.6 \\ 0.8 \end{bmatrix}$，稀疏度预算 $S = 2$：

1. **第 1 步（初始残差 $r_0 = y = [1.5, 0.5]^\top$）**：
   算三个内积绝对值：$\lvert d_1^\top r_0 \rvert = 1.5$，$\lvert d_2^\top r_0 \rvert = 0.5$，$\lvert d_3^\top r_0 \rvert = 0.6(1.5) + 0.8(0.5) = 1.3$。
   最大为 $d_1$（$1.5$），选入支撑集 $\Lambda_1 = \{1\}$。对 $d_1$ 投影得系数 $1.5$，更新残差 $r_1 = \begin{bmatrix} 1.5 \\ 0.5 \end{bmatrix} - 1.5\begin{bmatrix} 1 \\ 0 \end{bmatrix} = \begin{bmatrix} 0 \\ 0.5 \end{bmatrix}$。
2. **第 2 步**：
   算各原子与新残差 $r_1 = [0, 0.5]^\top$ 的内积绝对值：$\lvert d_1^\top r_1 \rvert = 0$（已选原子严格归零！），$\lvert d_2^\top r_1 \rvert = 0.5$，$\lvert d_3^\top r_1 \rvert = 0.8 \times 0.5 = 0.4$。
   最大为 $d_2$（$0.5$），更新支撑集 $\Lambda_2 = \{1, 2\}$。对 $D_{\Lambda_2} = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$ 解最小二乘得系数 $[1.5, 0.5]^\top$，残差 $r_2 = \mathbf{0}$，最终稀疏编码为 **$\hat{\alpha} = [1.5,\ 0.5,\ 0]^\top$**！

---

## 三、字典从哪来：字典学习（K-SVD）与抗遮挡稀疏表示分类（SRC）

如果不用小波或傅里叶这种固定数学基，而是让字典 $D$ 直接从训练样本矩阵 $Y = [y_1, \dots, y_N]$ 里学出来：

$$
\min_{D,\, A}\ \lVert Y - D A \rVert_F^2 \qquad \text{s.t.}\ \ \lVert d_j \rVert_2 = 1\ (\forall j),\quad \lVert \alpha_i \rVert_0 \le S\ (\forall i)
$$

（注意为什么要强制约束每列原子模长 $\lVert d_j \rVert_2 \le 1$？如果换用 $L_1$ 惩罚 $\lambda \lVert A \rVert_1$ 却不卡死 $D$ 的列范数，优化器就会作弊把字典 $D$ 放大一万倍、同时把系数 $A$ 缩小一万倍，重构积 $DA$ 丝毫不变而 $\lVert A \rVert_1 \to 0$！）经典 **K-SVD 算法** 采用两步交替优化：

1. **稀疏编码步（固定字典 $D$ 更系数 $A$）**：对每个样本用 OMP 求出稀疏列 $\alpha_i$；
2. **字典更新步（固定非零支撑位置，逐列更新原子 $d_j$）**：挑出所有用到了第 $j$ 个原子的样本子集，算扣除其余原子后的部分残差矩阵 $E_j$，对 $E_j$ 做秩-1 奇异值分解 $u_1 \sigma_1 v_1^\top$，同时刷新原子 $d_j \leftarrow u_1$ 与它在这些样本上的非零系数值！

### 稀疏表示分类（SRC）与墨镜遮挡鲁棒机制

Wright 与马毅教授提出的 **SRC（Sparse Representation-based Classification）** 连训练字典和分类器参数都省了，直接把 $C$ 个类别的所有训练样本归一化后按列拼成大字典 $D = [D_1, D_2, \dots, D_C]$：

1. **全局稀疏编码**：来了一张待测人脸 $y$，假设同一人的不同光照照片张成一个低维线性子空间，那么 $y$ 理应只由它**真实所属那一类 $D_{c^*}$ 里的几张照片**线性表出，其余 $C-1$ 个陌生人的系数全该为 $0$！解全局 $L_1$ 优化 $\hat{\alpha} = \arg\min_\alpha \lVert \alpha \rVert_1\ \text{s.t.}\ \lVert y - D\alpha \rVert_2 \le \epsilon$；
2. **按类别算局部重构残差判别（不看单个最大系数，看整类合力重构！）**：
   对每个类别 $c = 1, \dots, C$，定义截断算子 $\delta_c(\hat{\alpha})$ 只保留属于第 $c$ 类那几列的系数、把其余类别的系数全抹成 $0$，计算**第 $c$ 类的单独重构残差**：

   $$
   r_c(y) = \big\lVert y - D\, \delta_c(\hat{\alpha}) \big\rVert_2, \qquad \hat{c} = \arg\min_{1 \le c \le C} r_c(y)
   $$

   哪一类自己复原出来的脸跟测试图 $y$ 误差最小，就判给哪一类！（若来了一张阿猫阿狗的无效图片，所有类别分摊了系数，可用课件给出的**稀疏集中指数 $\mathrm{SCI}(\hat{\alpha}) = \frac{C \cdot \max_c \lVert \delta_c(\hat{\alpha}) \rVert_1 / \lVert \hat{\alpha} \rVert_1 - 1}{C - 1} \in [0, 1]$** 检测：接近 $1$ 说明高度集中于单类，趋近 $0$ 则拒识报警！）
3. **为什么戴大墨镜遮住 $30\%$ 像素还能认出来？**
   设遮挡/腐蚀误差向量为 $e \in \mathbb{R}^d$，即 $y = D\alpha_0 + e$。虽然墨镜区域的像素错得离谱（幅值极大，普通最小二乘或 PCA 投影会被墨镜彻底拉偏），但墨镜只占整张脸的一小块区域，意味着**误差向量 $e$ 在像素标准基 $I_d$ 下本身也是稀疏的**！把模型合并写成：

   $$
   y = \begin{bmatrix} D & I_d \end{bmatrix} \begin{bmatrix} \alpha_0 \\ e \end{bmatrix} = B w
   $$

   直接拿拼了单位矩阵的扩展字典 $B = [D, I_d]$ 解一次 $\min_w \lVert w \rVert_1\ \text{s.t.}\ Bw = y$，解出来后半截 $\hat{e}$ 精准吸走了墨镜形状，从原图减掉 $\hat{e}$ 再算 $r_c(y - \hat{e}) = \lVert (y - \hat{e}) - D\delta_c(\hat{\alpha}) \rVert_2$，被墨镜挡住的人脸照样稳稳识别！

---

## 四、实战引导题

**思考与小练 1**：设某字典由标准正交基构成 $D^\top D = I_k$（如正交小波基），此时多维 LASSO 问题 $\min_\alpha \frac{1}{2}\lVert y - D\alpha \rVert_2^2 + \lambda \lVert \alpha \rVert_1$ 可以完全解耦为 $k$ 个独立的一维标量问题。若已知 $z = D^\top y = [2.5,\ -0.8,\ -1.6,\ 0.3]^\top$，取正则化阈值 $\lambda = 1.0$，请直接套用软阈值算子手算出精确最优解 $\hat{\alpha}^*$，并指出其 $L_0$ 范数和 $L_1$ 范数各是多少。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：利用正交不变性 $\lVert y - D\alpha \rVert_2^2 = \lVert D^\top y - \alpha \rVert_2^2 + \text{const}$，逐分量检查绝对值是否超过 $\lambda = 1.0$，超过则向零收缩 $1.0$，未超过直接置 $0$！

**完整解答**：

对 $z = [2.5,\ -0.8,\ -1.6,\ 0.3]^\top$ 逐元素应用 $\hat{\alpha}_j^* = \mathrm{sign}(z_j)\max(\lvert z_j \rvert - 1.0, 0)$：

- $z_1 = 2.5 > 1.0 \implies \hat{\alpha}_1^* = +(2.5 - 1.0) = 1.5$；
- $\lvert z_2 \rvert = 0.8 \le 1.0 \implies \hat{\alpha}_2^* = 0$；
- $z_3 = -1.6 < -1.0 \implies \hat{\alpha}_3^* = -(1.6 - 1.0) = -0.6$；
- $\lvert z_4 \rvert = 0.3 \le 1.0 \implies \hat{\alpha}_4^* = 0$。

最优解为 **$\hat{\alpha}^* = [1.5,\ 0,\ -0.6,\ 0]^\top$**。
非零元素个数 $\lVert \hat{\alpha}^* \rVert_0 = 2$；一范数 $\lVert \hat{\alpha}^* \rVert_1 = \lvert 1.5 \rvert + 0 + \lvert -0.6 \rvert + 0 = 2.1$。

</details>

**思考与小练 2**：在 SRC 稀疏表示分类算例中，设有 $C = 2$ 个类别，第 1 类含前 2 个原子 $D_1 = \begin{bmatrix} 1 & 0.8 \\ 0 & 0.6 \end{bmatrix}$，第 2 类含后 2 个原子 $D_2 = \begin{bmatrix} 0 & -0.6 \\ 1 & 0.8 \end{bmatrix}$。对测试样本 $y = \begin{bmatrix} 1.8 \\ 0.7 \end{bmatrix}$，求解全局稀疏编码得到 $\hat{\alpha} = [1.0,\ 1.0,\ 0.1,\ 0]^\top$。
（1）分别手算第 1 类与第 2 类的重构残差 $r_1(y)$ 和 $r_2(y)$，给出分类结果；
（2）计算该编码向量的稀疏集中指数 $\mathrm{SCI}(\hat{\alpha})$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：$\delta_1(\hat{\alpha}) = [1, 1, 0, 0]^\top \implies D\delta_1(\hat{\alpha}) = D_1 [1, 1]^\top$；同理算第 2 类，比较二范数残差。

**完整解答**：

1. **按类计算重构与残差**：
   - 第 1 类重构：$\hat{y}_1 = D_1 \begin{bmatrix} 1.0 \\ 1.0 \end{bmatrix} = \begin{bmatrix} 1 + 0.8 \\ 0 + 0.6 \end{bmatrix} = \begin{bmatrix} 1.8 \\ 0.6 \end{bmatrix}$，残差 $r_1(y) = \left\lVert \begin{bmatrix} 1.8 \\ 0.7 \end{bmatrix} - \begin{bmatrix} 1.8 \\ 0.6 \end{bmatrix} \right\rVert_2 = \left\lVert \begin{bmatrix} 0 \\ 0.1 \end{bmatrix} \right\rVert_2 = 0.1$；
   - 第 2 类重构：$\hat{y}_2 = D_2 \begin{bmatrix} 0.1 \\ 0 \end{bmatrix} = \begin{bmatrix} 0 \\ 0.1 \end{bmatrix}$，残差 $r_2(y) = \left\lVert \begin{bmatrix} 1.8 \\ 0.7 \end{bmatrix} - \begin{bmatrix} 0 \\ 0.1 \end{bmatrix} \right\rVert_2 = \sqrt{1.8^2 + 0.6^2} = \sqrt{3.6} \approx 1.897$。
   因为 $r_1(y) = 0.1 \ll r_2(y)$，判为 **第 1 类**！
2. **计算稀疏集中指数 SCI**（$C = 2$，$\lVert \hat{\alpha} \rVert_1 = 1 + 1 + 0.1 = 2.1$，$\max_c \lVert \delta_c(\hat{\alpha}) \rVert_1 = 2.0$）：

   $$
   \mathrm{SCI}(\hat{\alpha}) = \frac{2 \times \frac{2.0}{2.1} - 1}{2 - 1} = \frac{4.0}{2.1} - 1 = \frac{1.9}{2.1} \approx 0.905
   $$

   $\mathrm{SCI}$ 接近 $1$，表明测试样本高度确信属于库内第 1 类。

</details>

**思考与小练 3**：对比 **SRC（稀疏表示分类）**、**最近邻（Nearest Neighbor, NN）** 与 **最近子空间（Nearest Subspace, NS）** 三种无需参数化分类边界的方法在几何假设上的递进关系。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：看它们各自允许用多少个训练样本去重构测试点 $y$：只准用 1 个点、只准在同一类内部随便用、还是全库竞争稀疏挑点？

**完整解答**：

- **最近邻（NN）**：极端的 1-稀疏特例，强制测试点 $y$ **只能由全库中的单个训练样本**近似（最小化 $\lVert y - x_i \rVert_2$），遇到训练集中未出现过的中间混合光照就会找错；
- **最近子空间（NS）**：分别在每个类别 $c$ 内部单独跑无约束最小二乘 $\min_{\beta_c} \lVert y - D_c \beta_c \rVert_2$。如果某类别样本数很多、张成的子空间维度太大，甚至能把异类样本也拟合出很小的残差（缺乏跨类竞争制约）；
- **稀疏表示分类（SRC）**：介于两者之间的自适应平衡——既允许同一类内多张不同光照样本线性插值重构，又把**全部类别放进同一个全局字典靠 $L_1$ 稀疏性同台竞争**，防止大类子空间过度自由拟合异类样本。

</details>
