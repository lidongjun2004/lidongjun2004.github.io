---
title: "第 8 讲 · 支持向量机"
description: "从最大间隔几何直觉推导硬间隔、拉格朗日对偶、KKT 稀疏性与软间隔参数 C，拆解核技巧高维暗算机制，并复盘鸢尾花与 LFW 人脸分类实战。"
date: 2026-08-27
updated: 2026-12-02
tags: ["AI"]
---

在二维平面上画两簇完全分开的红点和蓝点，拿直尺去画一条把两边隔开的分界线，你能画出多少条？答案是**无穷多条**——稍微歪一点、或者紧贴着最边上一颗红点擦过去，在训练集上的分类错误率全都是 $0$。

上一讲的逻辑回归靠“所有样本整体概率似然最大”来挑线；而弗拉基米尔·瓦普尼克（Vladimir Vapnik）等人基于统计学习理论提出的**支持向量机（Support Vector Machine, SVM）**，给出了一个几何判据：**既然能分开的线有无数条，那就选正中间那条离两边最近样本都尽可能远的！** 因为分界线两侧留出的空白安全缓冲带（间隔，Margin）越宽，未来测试样本稍微带点测量噪声抖动一下，就越不容易越界判错。在深度学习普及之前，SVM 凭借凸优化理论与核技巧，是中小样本分类任务的主力算法。

![SVM 的决策边界、间隔与支持向量](/images/academics/freshman-ai-intro/svm-margin.svg)

## 从几何间隔推导硬间隔主问题

为了把距离公式写得简洁，SVM 约定二分类标签取值为 **$y_i \in \{-1, +1\}$**（注意与逻辑回归的 $\{0, 1\}$ 区分！）。设线性分类超平面方程为：

$$
\boldsymbol{w}^\top \boldsymbol{x} + b = 0
$$

其中法向量 $\boldsymbol{w}$ 垂直于超平面，决定了超平面的朝向；截距 $b$ 决定了超平面离原点的平移位置。新样本 $\boldsymbol{x}$ 进来时，看 $\boldsymbol{w}^\top \boldsymbol{x} + b > 0$ 判为 $+1$ 类，$< 0$ 判为 $-1$ 类。

### 为什么两条平行边界之间的宽度等于 $2 / \lVert \boldsymbol{w} \rVert$

中学解析几何学过点 $(x_0, y_0)$ 到直线 $Ax + By + C = 0$ 的距离是 $\frac{\lvert Ax_0 + By_0 + C \rvert}{\sqrt{A^2 + B^2}}$。推广到 $d$ 维空间一致：训练样本 $\boldsymbol{x}_i$ 到超平面 $\boldsymbol{w}^\top \boldsymbol{x} + b = 0$ 的欧氏垂直距离就是 $\frac{\lvert \boldsymbol{w}^\top \boldsymbol{x}_i + b \rvert}{\lVert \boldsymbol{w} \rVert}$。

只要模型把这个点**分类正确**，当 $y_i = +1$ 时必有 $\boldsymbol{w}^\top \boldsymbol{x}_i + b > 0$，当 $y_i = -1$ 时必有 $\boldsymbol{w}^\top \boldsymbol{x}_i + b < 0$——两者相乘 $y_i(\boldsymbol{w}^\top \boldsymbol{x}_i + b)$ **恒为正数**！它可以去掉绝对值符号，定义为**函数间隔** $\hat{\gamma}_i = y_i(\boldsymbol{w}^\top \boldsymbol{x}_i + b)$，再除以法向量模长就是真实的物理距离——**几何间隔**：

$$
\gamma_i = \frac{y_i(\boldsymbol{w}^\top \boldsymbol{x}_i + b)}{\lVert \boldsymbol{w} \rVert}
$$

现在观察一个关键自由度：超平面 $2x_1 + 2x_2 - 4 = 0$ 和 $x_1 + x_2 - 2 = 0$ 在几何上是**完全重合的同一条直线**！也就是说，把 $\boldsymbol{w}$ 和 $b$ 同时乘以任意正常数 $k > 0$，超平面不变，几何间隔 $\gamma_i$ 也不变，只有分子的函数间隔跟着缩放 $k$ 倍。

为了消除这种无穷多倍数的冗余，我们定下一条规范化约定：**适当缩放 $(\boldsymbol{w}, b)$，让离超平面最近的那批样本点满足函数间隔恰好等于 $1$**，即：

$$
\min_{i=1,\dots,n} y_i(\boldsymbol{w}^\top \boldsymbol{x}_i + b) = 1
$$

定死这条规矩后，几何关系立刻清楚了：

- 正类一侧最近的样本踩在平行边界 $H_1: \boldsymbol{w}^\top \boldsymbol{x} + b = +1$ 上，到中心超平面的垂直距离为 $1 / \lVert \boldsymbol{w} \rVert$；
- 负类一侧最近的样本踩在平行边界 $H_2: \boldsymbol{w}^\top \boldsymbol{x} + b = -1$ 上，到中心超平面的垂直距离也为 $1 / \lVert \boldsymbol{w} \rVert$；
- 其余所有样本全都被挡在“街道”外侧，满足不等式约束 $y_i(\boldsymbol{w}^\top \boldsymbol{x}_i + b) \ge 1$；
- 整条无样本安全街道的总宽度（**间隔 Margin**）恰好就是两倍单侧距离：**$\frac{2}{\lVert \boldsymbol{w} \rVert}$**！

我们要让街道宽度 $\frac{2}{\lVert \boldsymbol{w} \rVert}$ 最大，就等价于让分母 $\lVert \boldsymbol{w} \rVert$ 最小；为了求导方便去掉根号再乘个 $1/2$，就推导出线性可分**硬间隔 SVM 的原始凸二次规划问题**：

$$
\min_{\boldsymbol{w},\, b} \; \frac{1}{2}\lVert \boldsymbol{w} \rVert^2 \qquad \text{s.t.} \quad y_i(\boldsymbol{w}^\top \boldsymbol{x}_i + b) \ge 1, \quad i = 1, 2, \dots, n
$$

### 3 个二维点亲手算出最大间隔超平面

我们拿 3 个二维样本亲手算一遍：设负类只有 1 个点 $\boldsymbol{x}_1 = (1, 1)$（$y_1 = -1$），正类有 2 个点 $\boldsymbol{x}_2 = (3, 3)$（$y_2 = +1$）和 $\boldsymbol{x}_3 = (4, 3)$（$y_3 = +1$）。

1. 画在纸上可见：离负类 $(1, 1)$ 最近的正类点是 $(3, 3)$，而 $(4, 3)$ 躲在右后方。因此**踩在两条平行虚线边界上的支持向量**必然是 $\boldsymbol{x}_1(1, 1)$ 和 $\boldsymbol{x}_2(3, 3)$！
2. 最宽街道的中心线必定垂直平分连接 $(1, 1)$ 与 $(3, 3)$ 的线段：该连接向量为 $(3-1, 3-1) = (2, 2)$，中点为 $(2, 2)$。
3. 设法向量与连接向量同向 $\boldsymbol{w} = (w, w)$，因中心超平面过中点 $(2, 2)$，有 $2w + 2w + b = 0 \implies b = -4w$。
4. 代入正类支持向量 $(3, 3)$ 踩在 $+1$ 边界上的条件 $3w + 3w + b = 1$，把 $b = -4w$ 代入得 $6w - 4w = 1 \implies w = 0.5$，从而 $b = -2$！（顺手验算后方的 $\boldsymbol{x}_3(4, 3)$：$0.5\times 4 + 0.5\times 3 - 2 = 1.5 \ge 1$，满足约束！）
5. **最终结果**：最优超平面为 $0.5 x_1 + 0.5 x_2 - 2 = 0$（即 $x_1 + x_2 - 4 = 0$），法向量模长 $\lVert \boldsymbol{w} \rVert = \sqrt{0.5^2 + 0.5^2} = \frac{\sqrt{2}}{2}$，最大几何间隔宽度为 $\frac{2}{\lVert \boldsymbol{w} \rVert} = 2\sqrt{2}$（恰好等于 $(1,1)$ 到 $(3,3)$ 的欧氏距离 $\sqrt{2^2+2^2} = 2\sqrt{2}$）。

注意看那个躲在后面的 $\boldsymbol{x}_3(4, 3)$：只要它不跨过 $H_1$ 边界，你把它挪到 $(100, 3)$ 甚至直接从训练集里删掉，算出来的最优超平面 $0.5x_1 + 0.5x_2 - 2 = 0$ **完全不会变**！

## 拉格朗日对偶与 KKT 稀疏性：为什么只有支持向量起作用

为什么后面的样本不起作用？“核函数”又是怎么插进来的？这全靠把刚才的原始问题转化为**拉格朗日对偶问题（Dual Problem）**。

给每个不等式约束 $1 - y_i(\boldsymbol{w}^\top \boldsymbol{x}_i + b) \le 0$ 配备一个非负拉格朗日乘子 $\alpha_i \ge 0$，写出拉格朗日函数：

$$
\mathcal{L}(\boldsymbol{w}, b, \boldsymbol{\alpha}) = \frac{1}{2}\lVert \boldsymbol{w} \rVert^2 - \sum_{i=1}^{n} \alpha_i \Big[ y_i(\boldsymbol{w}^\top \boldsymbol{x}_i + b) - 1 \Big]
$$

在鞍点处分别令 $\mathcal{L}$ 对主变量 $\boldsymbol{w}$ 和 $b$ 的偏导数为 $0$：

$$
\nabla_{\boldsymbol{w}} \mathcal{L} = \boldsymbol{w} - \sum_{i=1}^{n} \alpha_i y_i \boldsymbol{x}_i = \boldsymbol{0} \implies \boldsymbol{w} = \sum_{i=1}^{n} \alpha_i y_i \boldsymbol{x}_i, \qquad
\frac{\partial \mathcal{L}}{\partial b} = -\sum_{i=1}^{n} \alpha_i y_i = 0 \implies \sum_{i=1}^{n} \alpha_i y_i = 0
$$

把这两条结果代回 $\mathcal{L}$ 消掉 $\boldsymbol{w}$ 和 $b$，原始求极小就等价转换成了只关于乘子 $\boldsymbol{\alpha}$ 的**对偶最大化问题**：

$$
\max_{\boldsymbol{\alpha}} \; \sum_{i=1}^{n} \alpha_i - \frac{1}{2} \sum_{i=1}^{n} \sum_{j=1}^{n} \alpha_i \alpha_j y_i y_j (\boldsymbol{x}_i^\top \boldsymbol{x}_j) \qquad
\text{s.t.} \quad \alpha_i \ge 0,\; \sum_{i=1}^{n} \alpha_i y_i = 0
$$

仔细看推导出来的这两行式子，SVM 核心的两个机制都在里面：

1. **KKT 互补松弛条件造就稀疏性**：根据凸优化 KKT 最优充要条件，在最优解处每一个样本都必须满足乘积恒为零的**互补松弛等式**：

   $$
   \alpha_i \Big[ y_i(\boldsymbol{w}^\top \boldsymbol{x}_i + b) - 1 \Big] = 0
   $$

   两个数相乘得 $0$，必有一方为 $0$！对于远离边界的大多数普通样本，它们在街道外侧严格满足 $y_i(\boldsymbol{w}^\top \boldsymbol{x}_i + b) > 1$（方括号大于 $0$），为了乘积为 $0$，**它们的乘子必须取 $\alpha_i = 0$**！只有恰好踩在街道边线 $y_i(\boldsymbol{w}^\top \boldsymbol{x}_i + b) = 1$ 上的极少数样本，才允许拥有 $\alpha_i > 0$——这批 $\alpha_i > 0$ 的关键样本就叫**支持向量（Support Vectors）**！因此法向量 $\boldsymbol{w} = \sum_{\alpha_i > 0} \alpha_i y_i \boldsymbol{x}_i$ 完全由这几个支持向量线性张成，模型预测新样本 $f(\boldsymbol{x}) = \sum_{\alpha_i > 0} \alpha_i y_i (\boldsymbol{x}_i^\top \boldsymbol{x}) + b$ 也只需和这几个支持向量算内积，内存占用省、推理快。

2. **全程只出现样本内积 $(\boldsymbol{x}_i^\top \boldsymbol{x}_j)$**：无论对偶训练目标还是最终预测公式，特征向量 $\boldsymbol{x}$ 从不单独出现，永远成对以**内积**形式出现——这就是下一节“核技巧”能够替换进去的接口。

## 软间隔参数 C 与核技巧（Kernel Trick）

### 软间隔：现实数据有噪声混叠怎么办

硬间隔要求训练错误率严格为 $0$。但真实数据集里只要混进一颗标错类别的噪点（比如一朵花萼偏小的变色鸢尾混进了山鸢尾堆里），要么根本找不到任何直线能分开（优化无解），要么为了迁就这一颗噪点把间隔挤得很窄，导致严重过拟合。

为此我们把硬边界改成可容错的**软间隔（Soft Margin）**，给每个样本配一个非负**松弛变量 $\xi_i \ge 0$**，允许个别样本越过 $+1 / -1$ 边线（$0 < \xi_i \le 1$ 落入街道内但仍未分错，$\xi_i > 1$ 则跨过中心线分错），但每越界一分都要在目标函数里交一笔由**惩罚参数 $C > 0$** 定价的代价：

$$
\min_{\boldsymbol{w},\, b,\, \boldsymbol{\xi}} \; \frac{1}{2}\lVert \boldsymbol{w} \rVert^2 + C \sum_{i=1}^{n} \xi_i \qquad
\text{s.t.} \quad y_i(\boldsymbol{w}^\top \boldsymbol{x}_i + b) \ge 1 - \xi_i, \; \xi_i \ge 0
$$

把 $\xi_i = \max\big(0,\; 1 - y_i(\boldsymbol{w}^\top \boldsymbol{x}_i + b)\big)$ 直接代入，目标函数就是 $L_2$ 正则项加上**合页损失（Hinge Loss）**：只要样本分类正确且待在安全间隔外（$y_i f(\boldsymbol{x}_i) \ge 1$），损失就是 **$0$**；一旦挤进街道或分错，损失随越界深度线性增长（对偶问题连目标函数都没变，只给乘子多加了一个封顶上限 $0 \le \alpha_i \le C$）。

调参时记牢**惩罚系数 $C$ 的影响**：

- **$C$ 很大（重罚零容忍）**：不愿容忍越界点，逼着模型缩窄间隔去迁就每一个边角样本 $\implies$ 间隔变窄、边界激进，**容易过拟合**（当 $C \to +\infty$ 时退化回硬间隔）；
- **$C$ 较小（宽容求大局）**：允许少量异常噪点越界，换取主体样本之间更宽敞平稳的安全间隔 $\implies$ 边界更平滑稳健，但 $C$ 太小会导致欠拟合。

### 核技巧：在低维内积里暗算高维特征

如果数据像课件第 29–30 页的**同心圆环**（红点全在圆心附近 $x_1^2 + x_2^2 < 1$，蓝点全在外圈圆环 $x_1^2 + x_2^2 > 2$）或者**二维异或（XOR）**那样非线性可分，软间隔直线怎么挪都没法切开。

思路很直接：**低维分不开，就把它映射到高维空间去切开！** 比如对二维点 $\boldsymbol{x} = (x_1, x_2)^\top$，我们定义一个三维非线性映射：

$$
\phi(\boldsymbol{x}) = (x_1^2,\; \sqrt{2}x_1 x_2,\; x_2^2)^\top \in \mathbb{R}^3
$$

到了这个三维空间里，原来的二维圆方程 $x_1^2 + x_2^2 = r^2$ 变成了线性的三维平面 $z_1 + z_3 = r^2$，拿一张水平平面往中间一插，内外圈红蓝点立刻被上下切开。

但新问题随之而来：如果原始图片有 $3000$ 个像素，做高阶多项式组合映射，高维向量 $\phi(\boldsymbol{x})$ 的维数会膨胀到几十亿维甚至无穷维，先把 $\phi(\boldsymbol{x}_i)$ 显式算出来再点乘，算力根本扛不住。

这时，对偶问题“只依赖内积”的性质派上了大用场。我们来算一下刚才那个三维映射下两个样本 $\boldsymbol{x}$ 和 $\boldsymbol{z}$ 在三维空间里的内积：

$$
\phi(\boldsymbol{x})^\top \phi(\boldsymbol{z}) = x_1^2 z_1^2 + (\sqrt{2}x_1 x_2)(\sqrt{2}z_1 z_2) + x_2^2 z_2^2 = (x_1 z_1 + x_2 z_2)^2 = (\boldsymbol{x}^\top \boldsymbol{z})^2
$$

看清楚发生了什么：**我们完全不需要把 $\boldsymbol{x}$ 和 $\boldsymbol{z}$ 显式搬到三维空间去！只需要在原来的二维空间里先花两次乘法算出普通内积 $\boldsymbol{x}^\top \boldsymbol{z}$，再平方一下，拿到的数值就和去三维空间算出来的内积一模一样！**

这就是**核技巧（Kernel Trick）**：直接定义一个对称半正定（满足 Mercer 定理）的**核函数 $K(\boldsymbol{x}_i, \boldsymbol{x}_j) = \phi(\boldsymbol{x}_i)^\top \phi(\boldsymbol{x}_j)$**，把对偶目标与预测式里的内积 $(\boldsymbol{x}_i^\top \boldsymbol{x}_j)$ 原地替换成 $K(\boldsymbol{x}_i, \boldsymbol{x}_j)$，就能以低维空间的计算开销，获得高维乃至无穷维特征空间的线性可分能力。最常打交道的是三大核函数：

| 核函数名称 | `SVC` 参数名 | 数学表达式 | 隐式特征空间与超参数影响 |
| --- | --- | --- | --- |
| **线性核（Linear）** | `kernel='linear'` | $K(\boldsymbol{x}, \boldsymbol{z}) = \boldsymbol{x}^\top \boldsymbol{z}$ | 不做升维，原空间超平面；特征维数已经很高（如 TF-IDF 文本分类）时首选，速度快且不易过拟合 |
| **多项式核（Poly）** | `kernel='poly'` | $K(\boldsymbol{x}, \boldsymbol{z}) = (\gamma \boldsymbol{x}^\top \boldsymbol{z} + r)^d$ | 隐式包含所有阶数不超过 $d$ 的交叉特征单项式 |
| **高斯径向基核（RBF）** | `kernel='rbf'`（默认） | $K(\boldsymbol{x}, \boldsymbol{z}) = \exp(-\gamma \lVert \boldsymbol{x} - \boldsymbol{z} \rVert^2),\; \gamma > 0$ | 泰勒展开 $e^u = \sum_{k=0}^\infty \frac{u^k}{k!}$ 对应**无穷维特征空间**！**$\gamma$ 很大**时高斯钟形很窄，每个支持向量只影响极小邻域，圈出一个个孤岛导致**过拟合**；**$\gamma$ 很小**时影响全场，边界趋于平滑导致**欠拟合** |

## 第二次作业（鸢尾花）与 LFW 人脸识别实战复盘

SVM 天生是二分类器，遇到第二次作业的 **Iris 鸢尾花三分类**（山鸢尾 `setosa`、变色鸢尾 `versicolor`、维吉尼亚鸢尾 `virginica`，共 150 个样本、4 个特征：花萼长宽与花瓣长宽）怎么办？`scikit-learn` 提供两种拆解策略：**OvR（One-vs-Rest，默认 `decision_function_shape='ovr'`，对外呈 $K$ 列“某类 vs 其余类”打分）**与 **OvO（One-vs-One，底层每两类之间训一个分类器，共 $K(K-1)/2$ 个投票决胜）**。

结合本课第二次作业提交报告与课件第 64–76 页的 **LFW（Labeled Faces in the Wild）公众人物人脸识别**案例，我们把规范、零数据泄漏的 SVM 调参评估代码写出来：

```python
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split, GridSearchCV
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC
from sklearn.metrics import classification_report, confusion_matrix

# 1. 加载数据并按题目要求 4:1 (test_size=0.2) 分层留出独立测试集
X, y = load_iris(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

# 2. SVM 对距离和内积量纲敏感！务必用 Pipeline 捆绑标准化与 SVC
#    （若做 LFW 高维人脸识别，可在 SVC 前串联 PCA(n_components=150, whiten=True) 降维）
pipe = make_pipeline(StandardScaler(), SVC(decision_function_shape="ovr"))

# 3. 只在训练集内部做 5 折交叉验证网格搜索，绝不提前使用 X_test！
param_grid = [
    {"svc__kernel": ["linear"], "svc__C": [0.1, 1, 5, 10]},
    {"svc__kernel": ["rbf"],    "svc__C": [0.1, 1, 5, 10], "svc__gamma": [0.01, 0.1, 1.0]}
]
grid = GridSearchCV(pipe, param_grid, cv=5)
grid.fit(X_train, y_train)

# 4. 锁定最优超参数模型，只在测试集上开箱评估唯一一次
print("最优超参数:", grid.best_params_)
y_pred = grid.best_estimator_.predict(X_test)
print(classification_report(y_test, y_pred))
print("混淆矩阵:\n", confusion_matrix(y_test, y_pred))
```

写第二次作业报告时，有两个决定报告质量的复盘要点：

1. **避免拿测试集循环挑参数**：不少同学写四重 `for` 循环同时枚举特征对、核函数、$C$ 和 `test_size`，直接盯着 `clf.score(x_test, y_test)` 挑出一个 `100%` 的组合当结论——这等于把测试集当成了验证集反复刷分，而且 `test_size=0.1` 时测试样本只有 15 朵花，碰巧全对的概率高于大样本，不能据此得出“测试集越小泛化越强”的推论。
2. **网格边界检查**：课件 LFW 人脸案例中提醒，跑完 `GridSearchCV`（如得到 `C=5, gamma=0.001`）后，要检查最优参数是不是落在了候选列表的最边缘——如果 `[1, 5, 10, 50]` 挑出了最大的 `50`，说明真正的最优点可能在 `100` 或 `200`，应当向外扩充网格再搜一轮。

**思考与小练**：在二维平面上训练硬间隔线性 SVM，已知求出的最优分类超平面方程为 $3x_1 + 4x_2 - 5 = 0$（已按最近点函数间隔为 $1$ 规范化）。请手算：（1）两条平行间隔边界之间的几何间隔总宽度是多少？（2）现有正类样本 $P(2, 0)$（$y_P = +1$）和正类样本 $Q(3, 1)$（$y_Q = +1$），判断它们中谁是支持向量？如果把非支持向量的那一个点往远离超平面的方向再平移 $0.5$ 个单位后重新训练，最优超平面方程会改变吗？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先算 $\lVert \boldsymbol{w} \rVert = \sqrt{3^2 + 4^2} = 5$ 代入宽度公式 $2 / \lVert \boldsymbol{w} \rVert$；再把 $P, Q$ 代入 $y_i(\boldsymbol{w}^\top \boldsymbol{x}_i + b)$ 看谁精确等于 $1$，并结合 KKT 互补松弛条件判断移动影响。

**完整解答**：

1. **求几何间隔总宽度**：法向量 $\boldsymbol{w} = [3, 4]^\top$，模长 $\lVert \boldsymbol{w} \rVert = \sqrt{3^2 + 4^2} = 5$，因此两条间隔边界之间的几何总宽度为：

   $$
   \text{Margin} = \frac{2}{\lVert \boldsymbol{w} \rVert} = \frac{2}{5} = 0.4
   $$

   （单侧支持向量到分类超平面的距离为 $1/5 = 0.2$。）

2. **判断支持向量与移动影响**：
   - 对正类点 $P(2, 0)$：$y_P(3\times 2 + 4\times 0 - 5) = +1 \times 1 = 1$，精确踩在 $+1$ 间隔边界上，**$P(2, 0)$ 是支持向量**；
   - 对正类点 $Q(3, 1)$：$y_Q(3\times 3 + 4\times 1 - 5) = +1 \times 8 = 8 > 1$，严格处于间隔边界外侧，故 $\alpha_Q = 0$，**$Q(3, 1)$ 不是支持向量**。
   - 将非支持向量 $Q(3, 1)$ 往远离超平面的方向再平移 $0.5$ 个单位，它依然严格满足 $y_Q(\boldsymbol{w}^\top \boldsymbol{x}_Q + b) > 1$，对应的拉格朗日乘子保持 $\alpha_Q = 0$；由于 $\boldsymbol{w} = \sum \alpha_i y_i \boldsymbol{x}_i$，**最优超平面方程完全不会改变**！

**易错提醒**：做判断支持向量题时，务必把坐标代进 $y_i(\boldsymbol{w}^\top \boldsymbol{x}_i + b)$ 算出具体数字——硬间隔下**只有函数间隔精确等于 $1$ 的点才是支持向量**，大于 $1$ 的点乘子 $\alpha_i$ 必为 $0$。

</details>

**思考与小练**：给定带常数项的二次多项式核函数 $K(\boldsymbol{x}, \boldsymbol{z}) = (\boldsymbol{x}^\top \boldsymbol{z} + 1)^2$，其中 $\boldsymbol{x}, \boldsymbol{z} \in \mathbb{R}^2$。请展开该平方项，找出一个显式的六维特征映射 $\phi(x_1, x_2) \in \mathbb{R}^6$，使得 $\phi(\boldsymbol{x})^\top \phi(\boldsymbol{z}) = K(\boldsymbol{x}, \boldsymbol{z})$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：将三项和的平方 $(x_1 z_1 + x_2 z_2 + 1)^2$ 完全展开成 6 个乘积项之和，再把每项中含 $x$ 的因子与含 $z$ 的对称因子拆开配齐根号系数。

**完整解答**：

$
\begin{aligned}
(\boldsymbol{x}^\top \boldsymbol{z} + 1)^2 &= (x_1 z_1 + x_2 z_2 + 1)^2 \\
&= x_1^2 z_1^2 + x_2^2 z_2^2 + 2 x_1 x_2 z_1 z_2 + 2 x_1 z_1 + 2 x_2 z_2 + 1 \\
&= \big(x_1^2,\; x_2^2,\; \sqrt{2}x_1 x_2,\; \sqrt{2}x_1,\; \sqrt{2}x_2,\; 1\big) \cdot \big(z_1^2,\; z_2^2,\; \sqrt{2}z_1 z_2,\; \sqrt{2}z_1,\; \sqrt{2}z_2,\; 1\big)^\top
\end{aligned}
$

故对应的六维特征映射为 $\phi(x_1, x_2) = (x_1^2,\; x_2^2,\; \sqrt{2}x_1 x_2,\; \sqrt{2}x_1,\; \sqrt{2}x_2,\; 1)^\top$——只加了一个常数 $+1$，一次二维内积平方就把常数项、全部一阶特征、二阶平方项和交叉乘积项全部隐式算完了。

**易错提醒**：交叉项 $2 x_1 x_2 z_1 z_2$ 前面的系数 $2$ 拆进两个对称映射向量时，每一边配的是 **$\sqrt{2}$**（因为 $\sqrt{2} \times \sqrt{2} = 2$），不要误写成 $2$！

</details>

**思考与小练**：某同学在第二次作业中用高斯 RBF 核 SVM 训练鸢尾花分类时，把参数设成了 `SVC(kernel='rbf', C=1000, gamma=100)`，结果训练集准确率 `100%`，测试集准确率却跌到了 `65%`。画出二维决策图发现每个训练点周围都裹着一圈极小的绿色圆斑，其余背景全是同一类。请从公式解释为什么会出现这种“孤岛”图形，并给出 `C` 和 `gamma` 的调整方向。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：代入 RBF 核公式 $K(\boldsymbol{x}, \boldsymbol{x}_i) = \exp(-100 \lVert \boldsymbol{x} - \boldsymbol{x}_i \rVert^2)$，观察测试点稍微离开训练样本一点距离时核函数数值如何衰减。

**完整解答**：

1. **孤岛过拟合机理**：当 `gamma=100` 过大时，指数项 $\exp(-100 \lVert \boldsymbol{x} - \boldsymbol{x}_i \rVert^2)$ 随距离衰减极快——只要测试点离训练点 $\boldsymbol{x}_i$ 的欧氏距离超过 $0.2$，$\exp(-4) \approx 0.018$ 就接近归零了。每个训练样本只能影响自己脚下针尖大的一小圈“孤岛”，岛外区域所有核函数值均接近 $0$，决策函数退化为常数截距 $b$ 对应的单一类别；再叠加 `C=1000` 严禁训练错分，模型把几乎所有训练点都背成了孤岛支持向量，造成严重过拟合。
2. **调参方向**：大幅**调小 `gamma`**（如降到 `0.01`～`1.0` 量级，扩大单个支持向量的平滑辐射半径），并适当**降低惩罚系数 `C`**（如 `0.5`～`10`），在训练集内用交叉验证联合选优。

**易错提醒**：RBF 核里的 $\gamma$ 和高斯分布方差 $\sigma^2$ 是倒数关系 $\gamma = \frac{1}{2\sigma^2}$——$\sigma$ 越大钟形越宽平滑，而 **$\gamma$ 越大钟形越窄尖锐**，不要把两者的单调方向记反了！

</details>
