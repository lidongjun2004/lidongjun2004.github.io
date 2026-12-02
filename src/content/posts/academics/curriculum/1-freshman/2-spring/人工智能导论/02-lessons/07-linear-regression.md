---
title: "第 7 讲 · 线性回归"
description: "从最小二乘与高斯极大似然出发，完整推导正规方程闭式解与梯度下降更新公式，打通多项式基函数、Ridge/Lasso 正则化与逻辑回归交叉熵。"
date: 2026-08-27
updated: 2026-12-02
tags: ["AI"]
---

上一讲我们搭起了“数据—模型—损失—优化—评估”五步框架，这一讲就拿最直观、最透明的**线性回归（Linear Regression）**把这五步从头到尾亲手算通。

先解开一个名字上的小疑惑：为什么拟合一条直线要叫“回归（Regression）”这么奇怪的词？1885 年英国统计学家高尔顿研究父母与成年子女的身高关系时，拟合出了经验直线 $Y = 0.8567 + 0.516 X$，他发现身材极高父母的子女虽然也偏高，但平均身高会往人群整体平均身高“往回退缩”一点；身材极矮父母的子女也会向人群均值靠拢。高尔顿把这种自然界趋向平均值的现象起名为“回归”，后来统计学家就把所有用自变量预测连续因变量的拟合方法统称为回归分析了。

## 从一元直线到增广矩阵形式

假设我们要根据房屋面积 $x_1$、房龄 $x_2$ 等 $d$ 个特征来预测房价 $y \in \mathbb{R}$。多元线性回归假设目标值是各个特征的加权线性组合再加上偏置截距 $b$：

$$
\hat{y} = w_1 x_1 + w_2 x_2 + \cdots + w_d x_d + b = \boldsymbol{w}^\top \boldsymbol{x} + b
$$

每次求导都要把权重向量 $\boldsymbol{w}$ 和标量偏置 $b$ 分开写两套式子太繁琐。工程和数学推导中有一个清爽的统一技巧——**给每个样本特征末尾补上一个常数 $1$**：令增广特征向量 $\tilde{\boldsymbol{x}}_i = [x_{i1}, x_{i2}, \dots, x_{id}, 1]^\top \in \mathbb{R}^{d+1}$，同时把 $b$ 并入参数向量末尾 $\boldsymbol{\theta} = [w_1, w_2, \dots, w_d, b]^\top \in \mathbb{R}^{d+1}$。

把全部 $n$ 个训练样本按行堆叠成设计矩阵 $X \in \mathbb{R}^{n \times (d+1)}$（最后一列全为 $1$），真实房价排成列向量 $\boldsymbol{y} \in \mathbb{R}^n$，整批样本的预测值便浓缩成一次矩阵乘法：

$$
\hat{\boldsymbol{y}} = X \boldsymbol{\theta}
$$

（提示：如果原始数据包含像“城区：海淀 / 朝阳 / 昌平”这样没有大小顺序关系的离散属性，不能随便编码成 `1, 2, 3` 塞进线性公式——否则等于强行规定“昌平 = 海淀 + 朝阳”；课件指出无序离散属性应转换为 `One-Hot` 独热向量，如 `[1,0,0], [0,1,0], [0,0,1]`。）

### 为什么选最小二乘均方误差 MSE

怎么衡量预测向量 $\hat{\boldsymbol{y}}$ 离真实向量 $\boldsymbol{y}$ 有多远？高斯的最小二乘法采用**均方误差（MSE）**（习惯上在前面多乘一个常数 $1/2$，是为了求导吐出来的 $2$ 刚好跟它约掉，不影响最小值点的位置）：

$$
J(\boldsymbol{\theta}) = \frac{1}{2n} \sum_{i=1}^{n} (\hat{y}_i - y_i)^2 = \frac{1}{2n} \lVert X\boldsymbol{\theta} - \boldsymbol{y} \rVert_2^2
$$

为什么偏偏是“误差的平方”，而不是三次方或四次方？从概率视角看，假设真实房价等于理想线性规律加上独立同分布的零均值高斯测量噪声 $\varepsilon_i \sim \mathcal{N}(0, \sigma^2)$，即 $y_i = \boldsymbol{\theta}^\top \tilde{\boldsymbol{x}}_i + \varepsilon_i$，那么观测到这批样本的对数似然函数为：

$$
\ln L(\boldsymbol{\theta}) = \sum_{i=1}^n \ln \left( \frac{1}{\sqrt{2\pi}\sigma} \exp\left(-\frac{(y_i - \boldsymbol{\theta}^\top \tilde{\boldsymbol{x}}_i)^2}{2\sigma^2}\right) \right) = -n\ln(\sqrt{2\pi}\sigma) - \frac{1}{2\sigma^2} \sum_{i=1}^n (y_i - \boldsymbol{\theta}^\top \tilde{\boldsymbol{x}}_i)^2
$$

由此可见：**在高斯白噪声假设下，最大化样本出现的概率（极大似然估计 MLE），在数学上等价于最小化平方误差之和！**

## 两条求解路线：正规方程闭式解 vs 梯度下降

目标函数 $J(\boldsymbol{\theta})$ 是一个开口向上的光滑凸碗面，怎么找到碗底最低点 $\hat{\boldsymbol{\theta}}$？我们有“一步到位解方程”和“小步下山迭代”两条路，需要把两者的推导和适用边界都搞清楚。

### 路线一：正规方程（Normal Equation）闭式解

把二范数平方展开成内积：

$$
J(\boldsymbol{\theta}) = \frac{1}{2n}(X\boldsymbol{\theta} - \boldsymbol{y})^\top (X\boldsymbol{\theta} - \boldsymbol{y}) = \frac{1}{2n}\big(\boldsymbol{\theta}^\top X^\top X \boldsymbol{\theta} - 2\boldsymbol{y}^\top X \boldsymbol{\theta} + \boldsymbol{y}^\top \boldsymbol{y}\big)
$$

对参数列向量 $\boldsymbol{\theta}$ 求梯度（利用二次型求导法则 $\nabla_{\boldsymbol{\theta}}(\boldsymbol{\theta}^\top A \boldsymbol{\theta}) = 2A\boldsymbol{\theta}$ 对称矩阵情形，及 $\nabla_{\boldsymbol{\theta}}(\boldsymbol{c}^\top \boldsymbol{\theta}) = \boldsymbol{c}$）：

$$
\nabla_{\boldsymbol{\theta}} J(\boldsymbol{\theta}) = \frac{1}{n} X^\top (X\boldsymbol{\theta} - \boldsymbol{y})
$$

碗底极小值处梯度必为零向量 $\nabla_{\boldsymbol{\theta}} J(\boldsymbol{\theta}) = \boldsymbol{0}$，移项立得正规方程 $X^\top X \boldsymbol{\theta} = X^\top \boldsymbol{y}$。当 **$X^\top X$ 满秩可逆**时，左乘逆矩阵直接一步解出**闭式解（解析解）**：

$$
\hat{\boldsymbol{\theta}} = (X^\top X)^{-1} X^\top \boldsymbol{y}
$$

（对于一元线性回归 $\hat{y} = wx + b$，把这个 $2\times 2$ 矩阵逆展开就是中学熟悉的最小二乘公式：$w = \frac{\sum_{i=1}^n y_i(x_i - \bar{x})}{\sum_{i=1}^n x_i^2 - \frac{1}{n}(\sum_{i=1}^n x_i)^2}$，$b = \bar{y} - w\bar{x}$，这条拟合直线必定精确穿过样本中心点 $(\bar{x}, \bar{y})$！）

既然有这么直接的一步公式，为什么深度学习和大特征模型不用它？因为正规方程有两个硬限制：

1. **高维矩阵求逆算不动**：$X^\top X$ 的形状是 $(d+1) \times (d+1)$。当特征数 $d = 10$ 时瞬间就算完了；但如果特征数 $d = 100{,}000$（比如第 6 讲课件里的十万词表文本特征），矩阵求逆的时间复杂度高达 $O(d^3)$，内存和 CPU 都难以承受。
2. **$X^\top X$ 可能不可逆（奇异）**：只要样本数小于特征数（$n < d+1$），或者某两个特征完全线性相关（比如一列存“房屋面积平方米”，另一列存“房屋面积平方尺”），$X^\top X$ 行列式就是 $0$，逆矩阵不存在。

### 路线二：梯度下降（Gradient Descent）迭代法

当特征成千上万或者后续换成没有闭式解的逻辑回归与神经网络时，我们从某个初始猜测 $\boldsymbol{\theta}^{(0)}$ 出发，沿着刚才算出的梯度反方向一步步往碗底挪：

$$
\boldsymbol{\theta}^{(t+1)} = \boldsymbol{\theta}^{(t)} - \eta \nabla_{\boldsymbol{\theta}} J(\boldsymbol{\theta}^{(t)}) = \boldsymbol{\theta}^{(t)} - \frac{\eta}{n} X^\top \big(X\boldsymbol{\theta}^{(t)} - \boldsymbol{y}\big)
$$

拆到单个分量 $w_j$ 上看直觉：$\frac{\partial J}{\partial w_j} = \frac{1}{n}\sum_{i=1}^n (\hat{y}_i - y_i)x_{ij}$。如果当前在这个方向上偏导数为**正**（说明往右走误差变大，正处在碗的右坡），减去正数就会**减小 $w_j$** 往左滑向谷底；如果偏导数为**负**（处在碗的左坡），减去负数就会**增大 $w_j$** 往右滑向谷底。

实战跑梯度下降时，有两个细节直接影响收敛：

- **学习率 $\eta$ 的选择**：$\eta$ 太小则收敛缓慢；$\eta$ 太大则会一步跨过谷底跳到对面更高的山坡上，导致损失 $J$ 不降反升、指数级发散溢出（`NaN`）！
- **特征标准化（Feature Scaling）**：如果 $x_1$ 是面积（取值 `50`～`200`），$x_2$ 是卧室数（取值 `1`～`4`），两个参数方向的坡度相差几十倍，损失等高线会被压成狭长椭圆，梯度方向几乎垂直于长轴来回折返锯齿震荡；先用 `StandardScaler` 把每列都变成均值 $0$、标准差 $1$，等高线变回正圆碗，梯度就能平稳指向圆心。

**思考与小练**：给定平面上 3 个训练样本点：$(1, 2),\; (2, 3),\; (3, 5)$，我们要拟合一元线性回归 $\hat{y} = wx + b$。（1）请写出增广矩阵 $X$ 和向量 $\boldsymbol{y}$，并用正规方程 $\hat{\boldsymbol{\theta}} = (X^\top X)^{-1}X^\top \boldsymbol{y}$ 手算出精确最优参数 $w^*, b^*$；（2）若改从初始值 $w^{(0)} = 0,\; b^{(0)} = 0$ 出发，取学习率 $\eta = 0.1$，请手算出批量梯度下降**第 1 步更新后**的 $w^{(1)}, b^{(1)}$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第（1）问先算 $2\times 2$ 矩阵 $X^\top X$，套二阶矩阵求逆口诀 $\begin{bmatrix}a&b\\c&d\end{bmatrix}^{-1} = \frac{1}{ad-bc}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}$；第（2）问代入 $J(w,b) = \frac{1}{2n}\sum (wx_i+b-y_i)^2$ 的偏导数做一步更新。

**完整解答**：

1. **正规方程闭式解手算**：
   - 增广设计矩阵与标签向量为：

     $$
     X = \begin{bmatrix} 1 & 1 \\ 2 & 1 \\ 3 & 1 \end{bmatrix}, \qquad
     \boldsymbol{y} = \begin{bmatrix} 2 \\ 3 \\ 5 \end{bmatrix}
     $$

   - 计算 $X^\top X$ 与 $X^\top \boldsymbol{y}$：

     $$
     X^\top X = \begin{bmatrix} 1^2+2^2+3^2 & 1+2+3 \\ 1+2+3 & 1+1+1 \end{bmatrix} = \begin{bmatrix} 14 & 6 \\ 6 & 3 \end{bmatrix}, \qquad
     X^\top \boldsymbol{y} = \begin{bmatrix} 1\times 2 + 2\times 3 + 3\times 5 \\ 2 + 3 + 5 \end{bmatrix} = \begin{bmatrix} 23 \\ 10 \end{bmatrix}
     $$

   - 行列式 $\det(X^\top X) = 14 \times 3 - 6 \times 6 = 6 \ne 0$，求逆乘过去：

     $$
     \hat{\boldsymbol{\theta}} = \begin{bmatrix} w^* \\ b^* \end{bmatrix} = \frac{1}{6} \begin{bmatrix} 3 & -6 \\ -6 & 14 \end{bmatrix} \begin{bmatrix} 23 \\ 10 \end{bmatrix} = \frac{1}{6} \begin{bmatrix} 69 - 60 \\ -138 + 140 \end{bmatrix} = \begin{bmatrix} 1.5 \\ 1/3 \end{bmatrix}
     $$

     （验算：中心点 $\bar{x}=2,\; \bar{y}=10/3$，代入 $1.5 \times 2 + 1/3 = 10/3$，吻合！）

2. **梯度下降第 1 步手算**：
   - 初始 $w^{(0)}=0,\; b^{(0)}=0$ 时，预测全为 $\hat{\boldsymbol{y}}^{(0)} = [0, 0, 0]^\top$，误差向量 $\hat{\boldsymbol{y}}^{(0)} - \boldsymbol{y} = [-2, -3, -5]^\top$。
   - 计算梯度（$n = 3$）：

     $$
     \frac{\partial J}{\partial w} = \frac{1}{3}\big[(-2)\times 1 + (-3)\times 2 + (-5)\times 3\big] = -\frac{23}{3}, \qquad
     \frac{\partial J}{\partial b} = \frac{1}{3}(-2 - 3 - 5) = -\frac{10}{3}
     $$

   - 沿负梯度走一步（$\eta = 0.1 = 1/10$）：

     $$
     w^{(1)} = 0 - \frac{1}{10}\left(-\frac{23}{3}\right) = \frac{23}{30} \approx 0.767, \qquad
     b^{(1)} = 0 - \frac{1}{10}\left(-\frac{10}{3}\right) = \frac{1}{3} \approx 0.333
     $$

**易错提醒**：批量梯度下降必须**先用旧的 $(w^{(0)}, b^{(0)})$ 把两个偏导数全部算出来，再同时更新**！千万不能先更新出 $w^{(1)}$，紧接着就把刚改过的 $w^{(1)}$ 代进去算 $b$ 的偏导数。

</details>

## 基函数扩展与 Ridge / Lasso 正则化

很多人误以为“线性回归只能画直线/平面，遇到弯曲规律就没法用了”。其实**线性回归里的“线性”，指的是模型对参数 $\boldsymbol{w}$ 是线性的，并没有规定对输入自变量 $x$ 必须是线性的！**

### 基函数：用线性参数拟合光滑曲线

只要先把原始输入 $x$ 通过一组固定的非线性**基函数（Basis Functions）** $\phi_j(x)$ 映射成新特征列：

- **多项式基**：$\phi_j(x) = x^j$，模型变为 $\hat{y} = w_0 + w_1 x + w_2 x^2 + \cdots + w_M x^M$；
- **高斯基（径向基）**：$\phi_j(x) = \exp\!\left(-\frac{(x - \mu_j)^2}{2s^2}\right)$，在局部中心 $\mu_j$ 附近凸起响应；
- **Sigmoid 基**：$\phi_j(x) = \sigma\!\left(\frac{x - \mu_j}{s}\right)$，模拟平滑阶跃。

对计算机来说，$x^2$、$x^3$ 算出来就是普通数字列，照样直接套正规方程 $( \Phi^\top \Phi )^{-1} \Phi^\top \boldsymbol{y}$ 解出曲线！但课件第 53–54 页展示了一个典型反例：如果把一维数据投射到 30 个密集重叠的高斯基上，相邻基函数的权重 $w_j$ 会为了穿过每一个带噪训练点而暴涨到 $+10^6$ 和 $-10^6$ 相互抵消，在样本空隙间出现剧烈震荡——过拟合了。

### 岭回归（Ridge，$L_2$）vs 套索回归（Lasso，$L_1$）

为了抑制权重疯长，课件对比了两种正则化线性回归（在 `scikit-learn` 中惩罚强度超参数记作 `alpha`，即公式中的 $\lambda > 0$；通常只惩罚特征权重 $\boldsymbol{w}$，不惩罚截距 $b$）：

| 模型名称 | 目标函数（最小化） | 闭式解与数值特性 | 参数稀疏性与几何原因 |
| --- | --- | --- | --- |
| **岭回归 Ridge（$L_2$）** | $\frac{1}{2n}\lVert X\boldsymbol{w} + b - \boldsymbol{y} \rVert_2^2 + \frac{\lambda}{2}\lVert \boldsymbol{w} \rVert_2^2$ | **有闭式解** $\hat{\boldsymbol{w}} = (X^\top X + n\lambda I)^{-1}X^\top \boldsymbol{y}$；对角线加正数 $n\lambda I$ 后矩阵恒正定可逆，**顺手修好了 $X^\top X$ 奇异不可逆的问题！** | $L_2$ 约束域是光滑**圆球**，误差椭圆与圆球相切几乎总在非坐标轴处，权重整体缩小趋近 $0$ 但**不会精确等于 $0$** |
| **套索回归 Lasso（$L_1$）** | $\frac{1}{2n}\lVert X\boldsymbol{w} + b - \boldsymbol{y} \rVert_2^2 + \lambda \lVert \boldsymbol{w} \rVert_1$ | 绝对值在 $0$ 处不可导，无一般矩阵闭式解（需坐标下降等迭代求解） | $L_1$ 约束域是带尖角的**菱形（正八面体）**，尖角恰好落在各个坐标轴上！误差椭圆极易先撞上坐标轴尖角，使大批无用特征系数**精确等于 $0$**（自动特征选择） |

## 从线性回归套上 Sigmoid 走到逻辑回归

如果现在预测目标换成二分类标签 $y \in \{0, 1\}$（比如第三次作业的“是不是垃圾短信”），能不能直接拿线性回归算 $\hat{y} = \boldsymbol{w}^\top \boldsymbol{x} + b$，规定大于 $0.5$ 判 $1$、小于 $0.5$ 判 $0$？

试一次就会发现行不通：第一，线性打分 $\boldsymbol{w}^\top \boldsymbol{x} + b$ 的取值范围是 $(-\infty, +\infty)$，算出 $-3.2$ 或 $+18.5$ 没法解释成概率；第二，如果正类深处混进一个离分界线很远的样本（比如打分高达 $50$，而标签 $y=1$），最小二乘会嫌 $(50 - 1)^2 = 2401$ 误差太大，强行把原本合理的分界线往右拽歪去迎合它，反而把边界附近的样本判错了。

### Sigmoid 映射与对数几率

沿着广义线性模型（$\hat{y} = g^{-1}(\boldsymbol{w}^\top \boldsymbol{x} + b)$，其中单调可微函数 $g$ 叫联系函数，例如 $g(\cdot)=\ln(\cdot)$ 对应对数线性回归）的思路，**逻辑回归（Logistic Regression，虽名叫回归，实则是二分类模型！）**引入 S 形的 **Sigmoid（Logistic）函数**，把任意实数打分 $z = \boldsymbol{w}^\top \boldsymbol{x} + b$ 平滑压缩到开区间 $(0, 1)$ 内作为正类概率：

$$
p = P(y = 1 \mid \boldsymbol{x}) = \sigma(z) = \frac{1}{1 + e^{-z}}
$$

观察 $\sigma(z)$ 的三个关键位置：当 $z = 0$（恰在决策超平面 $\boldsymbol{w}^\top \boldsymbol{x} + b = 0$ 上）时，$\sigma(0) = 0.5$；当 $z \to +\infty$ 时，$\sigma(z) \to 1$；当 $z \to -\infty$ 时，$\sigma(z) \to 0$。而且它的导数直接能用函数值自身写出来：

$$
\sigma'(z) = \frac{e^{-z}}{(1 + e^{-z})^2} = \sigma(z)\big(1 - \sigma(z)\big)
$$

反解 $\sigma(z)$ 还能看到它的线性结构——正类概率与负类概率之比 $\frac{p}{1-p}$ 叫**几率（Odds）**，取自然对数后恰好等于线性打分：

$$
\ln \frac{p}{1 - p} = \boldsymbol{w}^\top \boldsymbol{x} + b
$$

也就是说，逻辑回归是在用线性模型拟合**对数几率（Log-odds / Logit）**。

### 为什么配交叉熵损失而不是 MSE

既然有了概率 $p_i = \sigma(\boldsymbol{w}^\top \boldsymbol{x}_i + b)$，并且 $P(y = 0 \mid \boldsymbol{x}_i) = 1 - p_i$，我们可以把 $y_i \in \{0, 1\}$ 两种情况合并写成一条紧凑的伯努利概率式：$P(y_i \mid \boldsymbol{x}_i) = p_i^{y_i} (1 - p_i)^{1 - y_i}$。

对全部 $n$ 个独立样本最大化似然 $\prod_{i=1}^n p_i^{y_i}(1-p_i)^{1-y_i}$，取对数再加负号转为求极小值，就推导出分类任务常用的**二元交叉熵损失（Binary Cross-Entropy Loss）**：

$$
J(\boldsymbol{w}, b) = -\frac{1}{n} \sum_{i=1}^{n} \Big[ y_i \ln p_i + (1 - y_i) \ln(1 - p_i) \Big]
$$

拆开看它怎么打分：

- 当真实标签 $y_i = 1$ 时，后半项消失，损失为 $-\ln p_i$——如果你预测 $p_i = 0.99$，损失接近 $0$；但如果你预测 $p_i = 0.001$，$-\ln(0.001) \approx 6.91$ 会给出很大惩罚！
- 当真实标签 $y_i = 0$ 时，前半项消失，损失为 $-\ln(1 - p_i)$——预测越接近 $0$ 损失越小，预测接近 $1$ 则重罚。

一旦用链式法则对交叉熵求关于 $\boldsymbol{w}$ 的梯度，Sigmoid 导数里的 $p_i(1-p_i)$ 会和 $\ln$ 求导的分母**完全约掉**（既保留了凸函数全局唯一最优解的性质，又避免了套 MSE 时两端平坦区的梯度消失）：

$$
\nabla_{\boldsymbol{w}} J = \frac{1}{n} \sum_{i=1}^{n} (p_i - y_i) \boldsymbol{x}_i = \frac{1}{n} X^\top (\boldsymbol{p} - \boldsymbol{y})
$$

除了把预测值 $X\boldsymbol{w}$ 换成了过 Sigmoid 后的概率向量 $\boldsymbol{p} = \sigma(X\boldsymbol{w} + b)$，梯度更新公式跟线性回归形式完全一致。最后给出 `scikit-learn` 中用 `Pipeline` 串联特征扩展、标准化与回归/分类模型的防泄漏写法：

```python
from sklearn.linear_model import Ridge, LogisticRegression
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import PolynomialFeatures, StandardScaler

# 多项式岭回归流水线（StandardScaler 只在训练集上算均值方差，严防测试集信息泄漏）
reg_pipe = make_pipeline(PolynomialFeatures(degree=3, include_bias=False), StandardScaler(), Ridge(alpha=1.0))
# 二分类逻辑回归流水线
clf_pipe = make_pipeline(StandardScaler(), LogisticRegression(max_iter=200))
```

**思考与小练**：已知一个训练好的二分类逻辑回归模型参数为 $\boldsymbol{w} = [2, -1]^\top,\; b = -1$。现在来了一个测试样本 $\boldsymbol{x} = [2, 1]^\top$，真实标签为 $y = 1$。（1）请计算模型预测该样本属于正类的概率 $p = P(y=1\mid\boldsymbol{x})$（用含 $e$ 的精确式及近似小数表示，已知 $e^{-2} \approx 0.135$）并给出默认阈值 $0.5$ 下的分类结果；（2）写出该单个样本产生的二元交叉熵损失精确表达式并化简！

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先算线性打分 $z = \boldsymbol{w}^\top \boldsymbol{x} + b$，只要 $z > 0$ 则 $\sigma(z) > 0.5$ 必判为正类；再代入 $y = 1$ 时的交叉熵 $-\ln \sigma(z)$ 利用对数性质化简。

**完整解答**：

1. **计算线性打分与正类概率**：

   $$
   z = \boldsymbol{w}^\top \boldsymbol{x} + b = 2 \times 2 + (-1) \times 1 - 1 = 2
   $$

   代入 Sigmoid 函数：

   $$
   p = \sigma(2) = \frac{1}{1 + e^{-2}} \approx \frac{1}{1 + 0.135} \approx 0.881
   $$

   由于 $p \approx 0.881 \ge 0.5$（等价于直接判别线性项 $z = 2 \ge 0$），模型将其预测为正类 $\hat{y} = 1$。

2. **计算单个样本交叉熵损失**：
   因为真实标签 $y = 1$，$(1 - y)\ln(1 - p)$ 项为 $0$，损失为：

   $$
   \ell = -\ln p = -\ln\left(\frac{1}{1 + e^{-2}}\right) = \ln(1 + e^{-2}) \approx \ln(1.135) \approx 0.127
   $$

**易错提醒**：推理阶段如果只需要输出最终类别 $0$ 或 $1$ 而不需要具体概率数值，甚至连指数函数 $e^{-z}$ 都不用算——因为 $\sigma(z) \ge 0.5 \iff z \ge 0$，直接算内积 $\boldsymbol{w}^\top \boldsymbol{x} + b$ 的正负号就能完成分类，几何上它的决策边界依然是一个线性超平面！

</details>

**思考与小练**：如果数据集中共有 $n = 80$ 个训练样本，但每个样本提取了 $d = 200$ 个特征。此时若不加任何正则化直接调用正规方程 $\hat{\boldsymbol{\theta}} = (X^\top X)^{-1}X^\top \boldsymbol{y}$ 会发生什么数学问题？如果改用岭回归（Ridge）和套索回归（Lasso）各自处理这批高维小样本数据，它们得到的权重向量 $\hat{\boldsymbol{w}}$ 在形态上有什么区别？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：用线性代数矩阵秩的不等式 $\operatorname{rank}(X^\top X) = \operatorname{rank}(X) \le \min(n, d+1)$ 检查 $(d+1)\times(d+1)$ 矩阵能不能满秩求逆，再对比 $L_2$ 圆球与 $L_1$ 菱形对冗余特征权重的压缩结果。

**完整解答**：

1. **正规方程失效原因**：增广矩阵 $X$ 的形状为 $80 \times 201$，其秩最大不超过 $80$；因此 $201 \times 201$ 的方阵 $X^\top X$ 秩至多为 $80 < 201$，必定**不满秩（奇异矩阵，行列式为 $0$）**，逆矩阵 $(X^\top X)^{-1}$ 不存在，无穷多组超平面都能把这 80 个点完全穿过导致严重过拟合。
2. **Ridge 与 Lasso 的权重形态差异**：
   - **Ridge（$L_2$）**：在主对角线上加上正数 $n\lambda I$ 后，所有特征值均平移加上 $n\lambda > 0$，使 $(X^\top X + n\lambda I)$ 严格正定可逆；学出的 200 个特征权重全都变得很小但**基本全是非零小数**（稠密解）。
   - **Lasso（$L_1$）**：受 $L_1$ 菱形尖角几何约束，会把绝大部分与目标弱相关的冗余特征权重**精确压成 $0$**，只留下少数非零特征参与预测（稀疏解，完成了自动特征筛选）。

**易错提醒**：当几个特征之间高度共线时，Lasso 往往会随机挑其中一个留下、把其余共线特征置零；而 Ridge 则倾向于让这几个共线特征平摊相近的小权重。

</details>
