---
title: "第 14 讲：线性回归、预测、非线性与多元扩展"
description: "从最小二乘正规方程推导一元线性回归估计与三种等价显著性检验，厘清均值置信区间与新个体预测区间的根号 1 差异，并延伸可线性化曲线、多元投影与正则化。"
date: 2026-08-27
updated: 2026-12-03
tags: ["数学"]
---

方差分析回答的是“分类型的自变量（如第 $1, 2, 3$ 号饲料配方）会不会改变响应均值”；如果自变量 $x$ 是一个**连续变化的数值量**（比如合金里的含碳量百分比、社会商品零售总额、父亲身高），我们还要写出一条定量的数学函数式来刻画“$x$ 每增加一个单位，$Y$ 平均跟着变多少”，并预测新给定 $x_0$ 时 $Y_0$ 的取值范围。这就是**回归分析**的任务。

![合金含碳量与合金强度的散点关系](/images/academics/mathematical-statistics/lessons/regression-scatterplot.png)

看课件图 8.4.1 的 $12$ 组合金数据：横轴是碳含量 $x$，纵轴是合金钢强度 $y$。因为冶炼工艺存在微观涨落，哪怕碳含量 $x$ 完全一样，测出来的强度 $y$ 也会围绕一条斜向上的趋势直线随机上下浮动——这种“单个值带随机误差、但条件期望 $E(Y \mid x) = f(x)$ 呈确定规律”的关系称为**相关关系**。

## 一元线性回归模型与最小二乘估计（LSE）

收集到 $n$ 组观测数据 $(x_1, y_1), (x_2, y_2), \dots, (x_n, y_n)$（其中自变量 $x_1, \dots, x_n$ 视为非随机的可控或已知常数，且不全相等），标准**一元线性回归统计模型**写为：

$$
\begin{cases}
Y_i = \beta_0 + \beta_1 x_i + \varepsilon_i, \qquad i = 1, 2, \dots, n \\
\varepsilon_1, \dots, \varepsilon_n \overset{\text{i.i.d.}}{\sim} N(0, \sigma^2)
\end{cases}
$$

（等价写作 $Y_i \sim N(\beta_0 + \beta_1 x_i, \sigma^2)$ 且相互独立。）这里有三个未知参数：截距 $\beta_0$、斜率 $\beta_1$ 和随机误差方差 $\sigma^2$。

### 1. 正规方程组与离差速算公式

怎么从散点里挑出最贴合的那条直线 $\hat{y} = \hat{\beta}_0 + \hat{\beta}_1 x$？**最小二乘法（Least Squares Estimation, LSE）**令所有观测点到直线的**竖直残差平方和**最小：

$$
Q(\beta_0, \beta_1) = \sum_{i=1}^n (y_i - \beta_0 - \beta_1 x_i)^2 \longrightarrow \min_{\beta_0, \beta_1}
$$

（在正态误差假设下，对数似然函数 $\ell(\beta_0, \beta_1, \sigma^2) = -\frac{n}{2}\ln(2\pi\sigma^2) - \frac{Q(\beta_0, \beta_1)}{2\sigma^2}$ 最大化关于 $(\beta_0, \beta_1)$ 恰好等价于最小化 $Q(\beta_0, \beta_1)$，**因此 $(\beta_0, \beta_1)$ 的 LSE 与 MLE 完全相同**！即便没有正态假设，只要 $E(\varepsilon_i)=0, \mathrm{Var}(\varepsilon_i)=\sigma^2$ 且不相关，高斯-马尔可夫定理也保证 LSE 是所有线性无偏估计中方差最小的 BLUE。）

分别对 $\beta_0$ 和 $\beta_1$ 求偏导令其为 $0$，得到**正规方程组**：

$$
\begin{cases}
\dfrac{\partial Q}{\partial \beta_0} = -2\sum_{i=1}^n (y_i - \beta_0 - \beta_1 x_i) = 0 \\[8pt]
\dfrac{\partial Q}{\partial \beta_1} = -2\sum_{i=1}^n (y_i - \beta_0 - \beta_1 x_i) x_i = 0
\end{cases}
\iff
\begin{cases}
n\hat{\beta}_0 + \left(\sum_{i=1}^n x_i\right)\hat{\beta}_1 = \sum_{i=1}^n y_i \\[8pt]
\left(\sum_{i=1}^n x_i\right)\hat{\beta}_0 + \left(\sum_{i=1}^n x_i^2\right)\hat{\beta}_1 = \sum_{i=1}^n x_i y_i
\end{cases}
$$

先看这两条方程附赠的**三条几何性质**（记拟合值 $\hat{y}_i = \hat{\beta}_0 + \hat{\beta}_1 x_i$，残差 $e_i = y_i - \hat{y}_i$）：

1. **经验回归直线必过样本重心点 $(\bar{x}, \bar{y})$**：第 1 式两边同除以 $n$ 立得 $\hat{\beta}_0 = \bar{y} - \hat{\beta}_1 \bar{x}$，即 $\bar{y} = \hat{\beta}_0 + \hat{\beta}_1 \bar{x}$；
2. **残差代数和恒等于 $0$**：$\sum_{i=1}^n e_i = 0$（从而拟合值均值等于观测值均值 $\bar{\hat{y}} = \bar{y}$）；
3. **残差向量与自变量正交**：第 2 式即 $\sum_{i=1}^n e_i x_i = 0$，结合 $\sum e_i = 0$ 知 $\sum_{i=1}^n e_i (x_i - \bar{x}) = 0$，进而与任意拟合值偏差也正交 $\sum_{i=1}^n e_i (\hat{y}_i - \bar{y}) = \hat{\beta}_1 \sum e_i(x_i - \bar{x}) = 0$！

把 $\hat{\beta}_0 = \bar{y} - \hat{\beta}_1 \bar{x}$ 代入第 2 式消元，得到北航教材标准记号下的最小二乘估计公式：

$$
\hat{\beta}_1 = \frac{l_{xy}}{l_{xx}}, \qquad \hat{\beta}_0 = \bar{y} - \hat{\beta}_1 \bar{x}
$$

其中三个离差和与手算展开式为：

$$
l_{xx} = \sum_{i=1}^n (x_i - \bar{x})^2 = \sum_{i=1}^n x_i^2 - n\bar{x}^2, \quad l_{yy} = \sum_{i=1}^n (y_i - \bar{y})^2 = \sum_{i=1}^n y_i^2 - n\bar{y}^2, \quad l_{xy} = \sum_{i=1}^n (x_i - \bar{x})(y_i - \bar{y}) = \sum_{i=1}^n x_i y_i - n\bar{x}\bar{y}
$$

（**补充考点：过原点无截距特殊回归**，源自北航 Python 上机参考第 4 问——若物理机制规定当 $x=0$ 时必有 $E(Y)=0$，如零售额为 $0$ 时营业税必为 $0$，模型强制去掉截距变为 $Y_i = \beta_1 x_i + \varepsilon_i$。对 $\sum (y_i - \beta_1 x_i)^2$ 求导直接得 **$\hat{\beta}_1 = \dfrac{\sum_{i=1}^n x_i y_i}{\sum_{i=1}^n x_i^2}$**，此时不减均值，未中心化总平方和分解为 $\sum_{i=1}^n y_i^2 = \dfrac{(\sum x_i y_i)^2}{\sum x_i^2} + \sum (y_i - \hat{\beta}_1 x_i)^2$，因为只估了 $1$ 个参数，残差自由度变为 **$n - 1$**！）

### 2. 最小二乘估计的抽样分布（试验点为什么越分散越好）

关键变形技巧：因为 $\sum_{i=1}^n (x_i - \bar{x})\bar{Y} = 0$，分子 $l_{xY} = \sum_{i=1}^n (x_i - \bar{x})(Y_i - \bar{Y}) = \sum_{i=1}^n (x_i - \bar{x})Y_i$ 可以把随机的 $\bar{Y}$ 去掉，写成独立正态变量 $Y_1, \dots, Y_n$ 的纯线性组合！令权重 $c_i = \dfrac{x_i - \bar{x}}{l_{xx}}$（满足 $\sum c_i = 0,\; \sum c_i x_i = 1,\; \sum c_i^2 = \frac{1}{l_{xx}}$），则 $\hat{\beta}_1 = \sum_{i=1}^n c_i Y_i$，且与 $\bar{Y} = \frac{1}{n}\sum_{i=1}^n Y_i$ 的协方差正比于 $\sum c_i \cdot \frac{1}{n} = 0$，即 **$\hat{\beta}_1$ 与 $\bar{Y}$ 相互独立**！由此推出课件定理 8.4.1 的全部抽样分布：

1. **斜率与截距的正态无偏分布**：

   $$
   \hat{\beta}_1 \sim N\left( \beta_1,\; \frac{\sigma^2}{l_{xx}} \right), \qquad \hat{\beta}_0 = \bar{Y} - \bar{x}\hat{\beta}_1 \sim N\left( \beta_0,\; \left(\frac{1}{n} + \frac{\bar{x}^2}{l_{xx}}\right)\sigma^2 \right)
   $$

2. **截距与斜率的协方差**：$\mathrm{Cov}(\hat{\beta}_0, \hat{\beta}_1) = \mathrm{Cov}(\bar{Y} - \bar{x}\hat{\beta}_1, \hat{\beta}_1) = -\dfrac{\bar{x}}{l_{xx}}\sigma^2$（当 $\bar{x} > 0$ 时呈负相关：斜率往上翘一点，直线绕重心旋转，在纵轴上的截距必然往下压一点！）；
3. **任意点 $x_0$ 处均值拟合值 $\hat{Y}_0 = \hat{\beta}_0 + \hat{\beta}_1 x_0 = \bar{Y} + \hat{\beta}_1(x_0 - \bar{x})$ 的分布**（因 $\bar{Y} \perp \hat{\beta}_1$，方差直接相加！）：

   $$
   \hat{Y}_0 \sim N\left( \beta_0 + \beta_1 x_0,\; \left[ \frac{1}{n} + \frac{(x_0 - \bar{x})^2}{l_{xx}} \right]\sigma^2 \right)
   $$

看清分母里的 $l_{xx} = \sum (x_i - \bar{x})^2$：要让斜率估计得准（方差小），除了样本量 $n$ 要大，还必须在设计试验时让自变量取值点 $x_1, \dots, x_n$ **尽量拉开跨度分散布置**——如果所有观测点挤在很窄的一小段上（$l_{xx}$ 极小），稍微一点测量噪声就会把直线斜率晃得很剧烈。

## 平方和分解与回归方程的三种等价显著性检验

用回归直线做预测前，必须先检验线性关系是否真的存在，即检验 **$H_0 : \beta_1 = 0 \quad \text{vs} \quad H_1 : \beta_1 \ne 0$**！

将总离差 $y_i - \bar{y} = (\hat{y}_i - \bar{y}) + (y_i - \hat{y}_i)$ 两边平方求和，利用残差正交性质 $\sum e_i(\hat{y}_i - \bar{y}) = 0$，得到**回归总平方和分解式**：

$$
S_T = S_R + S_e, \qquad f_T = f_R + f_e \quad \big(\text{即 } n - 1 = 1 + (n - 2)\big)
$$

三块的公式、简化算式与自由度如下：

- **总平方和 $S_T = \sum_{i=1}^n (y_i - \bar{y})^2 = l_{yy}$**，自由度 $f_T = n - 1$；
- **回归平方和 $S_R = \sum_{i=1}^n (\hat{y}_i - \bar{y})^2 = \hat{\beta}_1^2 \sum_{i=1}^n (x_i - \bar{x})^2 = \hat{\beta}_1^2 l_{xx} = \hat{\beta}_1 l_{xy} = \dfrac{l_{xy}^2}{l_{xx}}$**，自由度 **$f_R = 1$**（期望为 $E(S_R) = \sigma^2 + \beta_1^2 l_{xx}$）；
- **残差平方和 $S_e = \sum_{i=1}^n (y_i - \hat{y}_i)^2 = S_T - S_R = l_{yy} - \dfrac{l_{xy}^2}{l_{xx}}$**，自由度 **$f_e = n - 2$**！（拟合直线同时估了截距 $\hat{\beta}_0$ 和斜率 $\hat{\beta}_1$ 两个参数，受两条正规方程约束，故减 $2$。）

课件定理 8.4.3 指出：$S_e / \sigma^2 \sim \chi^2(n - 2)$ 且与 $(\bar{Y}, \hat{\beta}_1)$ 相互独立，从而**误差方差 $\sigma^2$ 的无偏估计**为 **$\hat{\sigma}^2 = MS_e = \dfrac{S_e}{n - 2}$**（剩余标准差 $\hat{\sigma} = \sqrt{S_e / (n-2)}$，而 $\sigma^2$ 的 MLE 则是 $S_e / n$）。在一元线性回归中，检验 $H_0 : \beta_1 = 0$ 有**三种数学等价的方法**：

1. **方差分析 $F$ 检验**：在 $H_0$ 下 $S_R / \sigma^2 \sim \chi^2(1)$ 且与 $S_e$ 独立，故

   $$
   F = \frac{S_R / 1}{S_e / (n - 2)} \sim F(1, n - 2), \qquad \text{拒绝域 } W = \Big\{ F \ge F_{1 - \alpha}(1, n - 2) \Big\}
   $$

2. **斜率 $t$ 检验**：由 $\hat{\beta}_1 \sim N(\beta_1, \sigma^2/l_{xx})$ 独立除以 $\hat{\sigma} = \sqrt{S_e/(n-2)}$（由此也得到斜率 $\beta_1$ 的 $1-\alpha$ 置信区间 $\hat{\beta}_1 \pm t_{1-\alpha/2}(n-2)\dfrac{\hat{\sigma}}{\sqrt{l_{xx}}}$），在 $H_0 : \beta_1 = 0$ 下：

   $$
   t = \frac{\hat{\beta}_1}{\hat{\sigma} / \sqrt{l_{xx}}} \sim t(n - 2), \qquad \text{拒绝域 } W = \Big\{ \lvert t \rvert \ge t_{1 - \alpha/2}(n - 2) \Big\}
   $$

   平方核对：$t^2 = \dfrac{\hat{\beta}_1^2 l_{xx}}{S_e / (n-2)} = \dfrac{S_R}{S_e / (n-2)} = F$，与 $F$ 检验一致！
3. **样本相关系数 $r$ 检验与决定系数 $R^2$**：样本皮尔逊相关系数定义为 $r = \dfrac{l_{xy}}{\sqrt{l_{xx} l_{yy}}} \in [-1, 1]$。平方得：

   $$
   r^2 = \frac{l_{xy}^2}{l_{xx} l_{yy}} = \frac{S_R}{S_T} = 1 - \frac{S_e}{S_T} \triangleq R^2
   $$

   在一元线性回归里，相关系数的平方恰好等于**决定系数 $R^2$**（即响应总变异中被线性回归解释的比例），并且与 $F$ 呈严格单调递增关系 **$r^2 = \dfrac{F}{F + (n - 2)}$**（反解 $F = \dfrac{(n-2)r^2}{1 - r^2}$）！拒绝域 $\big\{\lvert r \rvert \ge r_{1 - \alpha}(n - 2)\big\}$ 中的临界值为 $\sqrt{\frac{F_{1-\alpha}(1, n-2)}{F_{1-\alpha}(1, n-2) + n - 2}}$。

## 均值置信区间 vs 新个体预测区间：根号下为什么多一个 1

检验显著通过后，给定一个新的自变量水平 $x = x_0$，课件 8.4.5 严格区分了**两类不同的区间问题**：

1. **估计问题：求 $x = x_0$ 处理论平均响应 $E(Y_0) = \beta_0 + \beta_1 x_0$ 的 $1 - \alpha$ 置信区间（CI）**。
   比如问“含碳量 $0.16\%$ 的**整批合金的平均强度**落在哪儿”。目标 $E(Y_0)$ 是固定参数，由前文 $\hat{Y}_0 - E(Y_0) \sim N\left(0, \big[\frac{1}{n} + \frac{(x_0 - \bar{x})^2}{l_{xx}}\big]\sigma^2\right)$ 与 $S_e$ 独立，给出置信区间：

   $$
   \hat{y}_0 \pm \delta_0, \qquad \delta_0 = t_{1 - \alpha/2}(n - 2)\, \hat{\sigma} \sqrt{ \frac{1}{n} + \frac{(x_0 - \bar{x})^2}{l_{xx}} }
   $$

2. **预测问题：求 $x = x_0$ 处未来单次新观测值 $Y_0 = \beta_0 + \beta_1 x_0 + \varepsilon_0$ 的 $1 - \alpha$ 预测区间（PI）**。
   比如问“明天新炼出**这一块**含碳量 $0.16\%$ 的合金试样，实测强度 $Y_0$ 会落在哪儿”。注意新试样自带一份全新的、与历史样本 $(Y_1, \dots, Y_n)$ **相互独立**的个体随机误差 $\varepsilon_0 \sim N(0, \sigma^2)$！考察预测误差 $Y_0 - \hat{Y}_0 = \varepsilon_0 - (\hat{Y}_0 - E(Y_0))$：期望为 $0$，方差等于**新个体自身方差 $\sigma^2$ 加上回归线位置估计方差 $\mathrm{Var}(\hat{Y}_0)$**：

   $$
   \mathrm{Var}(Y_0 - \hat{Y}_0) = \mathrm{Var}(\varepsilon_0) + \mathrm{Var}(\hat{Y}_0) = \sigma^2 + \left[\frac{1}{n} + \frac{(x_0 - \bar{x})^2}{l_{xx}}\right]\sigma^2 = \left[ 1 + \frac{1}{n} + \frac{(x_0 - \bar{x})^2}{l_{xx}} \right]\sigma^2
   $$

   除以独立的 $\hat{\sigma}$ 构造 $t(n-2)$ 枢轴量，立得 $Y_0$ 的 $1 - \alpha$ **预测区间**：

   $$
   \hat{y}_0 \pm \delta, \qquad \delta = t_{1 - \alpha/2}(n - 2)\, \hat{\sigma} \sqrt{ 1 + \frac{1}{n} + \frac{(x_0 - \bar{x})^2}{l_{xx}} }
   $$

对比这两个公式：

- 预测区间根号里**多出来的 $1$**，来自未来单个个体自身的随机噪声 $\varepsilon_0$。哪怕历史样本量 $n \to \infty$ 使均值置信区间半宽 $\delta_0 \to 0$，单个新个体的预测区间半宽仍会停留在 $\pm u_{1-\alpha/2}\sigma$；
- 两个区间的半宽都在样本中心 **$x_0 = \bar{x}$ 处最窄**；$x_0$ 越远离 $\bar{x}$，$(x_0 - \bar{x})^2 / l_{xx}$ 呈抛物线增长，区间上下界向外张开，因此切忌在观测范围 $[x_{(1)}, x_{(n)}]$ 之外盲目做远距离**外推预测**。

## 非线性回归线性化与多元回归、正则化延伸

### 1. 一元非线性回归的变量变换与原尺度择优

散点图如果明显呈弯曲趋势，课件 8.5 节通过变量代换 $(u, v)$ 把常见非线性曲线化为 $v = a + bu$，套一元线性回归估出参数：

| 常见非线性经验曲线 | 线性化变量代换 | 直线形式 $v = a + bu$ |
| --- | --- | --- |
| 双曲线 / 双倒数型 $\dfrac{1}{y} = a + \dfrac{b}{x}$ | $v = 1/y,\; u = 1/x$ | $v = a + bu$ |
| 对数型 $y = a + b\ln x$ 或根号型 $y = a + b\sqrt{x}$ | $v = y,\; u = \ln x$（或 $u = \sqrt{x}$） | $v = a + bu$ |
| 指数增长/衰减型 $y = \alpha e^{\beta x}$（$\alpha > 0$） | $v = \ln y,\; u = x$ | $v = \ln\alpha + \beta x$ |
| 幂函数型 $y = \alpha x^\beta$（$\alpha > 0, x > 0$） | $v = \ln y,\; u = \ln x$ | $v = \ln\alpha + \beta u$ |

**模型比较的关键红线**：当像课件例 8.5.1 那样同时拟合了 $1/y$、$\ln y$、$y$ 等几种不同变换的候选曲线时，不能直接拿变换后空间 $v$ 的残差比高低（量纲不同），必须先把每条曲线反解回原变量得到预测值 $\hat{y}_i$，统一在**原尺度 $y$** 上计算**决定系数 $R^2 = 1 - \dfrac{\sum (y_i - \hat{y}_i)^2}{\sum (y_i - \bar{y})^2}$**（越大越好）与**剩余标准差 $s = \sqrt{\dfrac{\sum (y_i - \hat{y}_i)^2}{n - 2}}$**（越小越好），两项指标指向同一个最优曲线。

### 2. 多元线性回归的几何投影与收缩正则化（课件补充模块）

当解释变量从 $1$ 个扩展到 $p$ 个时，数据写成矩阵超定模型 **$Y = X\beta + \varepsilon$**（其中 $Y \in \mathbb{R}^n$，设计矩阵 $X \in \mathbb{R}^{n \times (p+1)}$ 首列全为 $1$ 且列满秩 $n > p + 1$，$\varepsilon \sim N(0, \sigma^2 I_n)$）。

从**欧氏空间正交投影**来看：当 $\beta$ 取遍 $\mathbb{R}^{p+1}$ 时，$X\beta$ 张成了 $\mathbb{R}^n$ 中的一个 $(p+1)$ 维列空间超平面 $\mathrm{span}(X)$。最小化残差平方和 $\lVert Y - X\beta \rVert_2^2$，几何上就是从空间外的向量端点 $Y$ 向超平面 $\mathrm{span}(X)$ **作垂线**！垂足就是最优拟合向量 $\hat{Y} = X\hat{\beta}$，而残差向量 $e = Y - X\hat{\beta}$ 垂直于 $X$ 的每一列：

$$
X^\top (Y - X\hat{\beta}) = 0 \iff X^\top X \hat{\beta} = X^\top Y \implies \hat{\beta} = (X^\top X)^{-1} X^\top Y
$$

此时平方和分解 $S_T = S_R + S_e$ 依然成立，回归自由度变为 **$p$**、残差自由度变为 **$n - p - 1$**，整体显著性检验用 $F = \dfrac{S_R / p}{S_e / (n - p - 1)} \sim F(p, n - p - 1)$。

当特征数 $p$ 很大或自变量间高度共线时，往模型里增加无用变量虽然总能让训练残差 $S_e$ 下降、普通 $R^2$ 升高，但 $(X^\top X)^{-1}$ 接近奇异会让系数估计 $\hat{\beta}$ 的**方差急剧增大**。课件给出了两类解决办法：

- **子集选择（Subset Selection）**：在遍历或向前/向后逐步挑选特征子集时，改用对变量个数 $k$ 施以复杂度惩罚的准则——**调整决定系数 Adjusted $R^2$**、**赤池信息准则 $C_p$（AIC）**、**贝叶斯信息准则 BIC** 或交叉验证误差；
- **收缩正则化（Shrinkage / Regularization）**：回想第 4 讲均方误差 $\mathrm{MSE} = \mathrm{Var} + \mathrm{Bias}^2$ 的分析，我们在最小二乘目标函数后主动加上一项把系数 $\beta_j$（不含截距 $\beta_0$）往 $0$ 压缩的惩罚项（$\lambda \ge 0$ 为调节超参数）：
  - **岭回归（Ridge Regression，$L_2$ 惩罚）**：$\min_\beta \left\{ \sum_{i=1}^n (y_i - \beta_0 - \sum_{j=1}^p \beta_j x_{ij})^2 + \lambda \sum_{j=1}^p \beta_j^2 \right\}$，闭式解 $(X^\top X + \lambda I)^{-1}X^\top Y$ 给矩阵对角线加上正数，引入微小偏差换来方差显著下降；
  - **Lasso（$L_1$ 惩罚）**：把惩罚项换成 $\lambda \sum_{j=1}^p \lvert \beta_j \rvert$，由于 $L_1$ 菱形等值线有尖角，当 $\lambda$ 增大时能直接把无关特征的系数**精确压缩成 $0$**，同时完成方差压缩与自动特征选择。

**思考与小练 1（一元线性回归全套手算：估计、ANOVA 检验、置信区间与预测区间）**：研究某产品广告投入 $x$（万元）与月销售额 $y$（十万元）的关系，收集到 $n = 5$ 个月数据：$(1, 3),\; (2, 5),\; (3, 6),\; (4, 8),\; (5, 8)$。
（1）求 $y$ 关于 $x$ 的一元线性回归方程；
（2）计算 $S_T, S_R, S_e$ 与决定系数 $R^2$，并在 $\alpha = 0.05$ 下检验回归方程的显著性（已知 $F_{0.95}(1, 3) = 10.13,\; t_{0.975}(3) = 3.1824$）；
（3）当某月计划投入广告 $x_0 = 4$ 万元时，分别求月平均销售额 $E(Y_0)$ 的 $0.95$ 置信区间与该月实际销售额 $Y_0$ 的 $0.95$ 预测区间。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：$5$ 个点横坐标恰为等差数列 $1, 2, 3, 4, 5$，均值 $\bar{x} = 3,\; \bar{y} = 6$ 全是整数！直接用中心化离差 $(x_i - 3)$ 和 $(y_i - 6)$ 心算 $l_{xx}, l_{yy}, l_{xy}$ 快且不易出错。

**完整解答**：

（1）计算均值与离差和：$\bar{x} = \frac{1+2+3+4+5}{5} = 3$，$\bar{y} = \frac{3+5+6+8+8}{5} = 6$。列出离差向量：
$x_i - \bar{x} = (-2, -1, 0, 1, 2)$，$y_i - \bar{y} = (-3, -1, 0, 2, 2)$。于是：

$$
l_{xx} = 4 + 1 + 0 + 1 + 4 = 10, \quad l_{yy} = 9 + 1 + 0 + 4 + 4 = 18, \quad l_{xy} = 6 + 1 + 0 + 2 + 4 = 13
$$

故最小二乘估计为 $\hat{\beta}_1 = \dfrac{l_{xy}}{l_{xx}} = \dfrac{13}{10} = 1.3$，$\hat{\beta}_0 = \bar{y} - \hat{\beta}_1 \bar{x} = 6 - 1.3 \times 3 = 2.1$，经验回归方程为 **$\hat{y} = 2.1 + 1.3x$**。

（2）计算平方和与显著性检验：

$$
S_T = l_{yy} = 18 \;(f_T = 4), \quad S_R = \frac{l_{xy}^2}{l_{xx}} = \frac{169}{10} = 16.9 \;(f_R = 1), \quad S_e = 18 - 16.9 = 1.1 \;(f_e = 5 - 2 = 3)
$$

决定系数 $R^2 = \dfrac{16.9}{18} \approx 0.9389$（解释了 $93.89\%$ 的波动）。残差均方 $\hat{\sigma}^2 = MS_e = \dfrac{1.1}{3} \approx 0.3667$（$\hat{\sigma} \approx 0.6055$）。计算 $F$ 统计量：

$$
F = \frac{16.9 / 1}{1.1 / 3} = \frac{50.7}{1.1} \approx 46.09 > F_{0.95}(1, 3) = 10.13
$$

（若用斜率 $t$ 检验：$t = \dfrac{1.3}{\sqrt{0.3667 / 10}} = \dfrac{1.3}{0.1915} \approx 6.789 > 3.1824$，且 $6.789^2 = 46.09 = F$！）故在 $\alpha = 0.05$ 下拒绝 $H_0 : \beta_1 = 0$，线性回归方程显著。

（3）当 $x_0 = 4$ 时，点预测值为 $\hat{y}_0 = 2.1 + 1.3 \times 4 = 7.3$（十万元），注意 $(x_0 - \bar{x})^2 / l_{xx} = (4 - 3)^2 / 10 = 0.1$，$1/n = 0.2$：

- **均值响应 $E(Y_0)$ 的 $0.95$ 置信区间**：$\delta_0 = 3.1824 \times \sqrt{0.3667 \times (0.2 + 0.1)} = 3.1824 \times \sqrt{0.11} \approx 1.0555$，区间为 $7.3 \pm 1.0555 = [6.2445,\; 8.3555]$；
- **单月实际销售额 $Y_0$ 的 $0.95$ 预测区间**：$\delta = 3.1824 \times \sqrt{0.3667 \times (1 + 0.2 + 0.1)} = 3.1824 \times \sqrt{0.4767} \approx 2.1972$，区间为 $7.3 \pm 2.1972 = [5.1028,\; 9.4972]$。

**易错提醒**：手算回归题若算出 $S_e < 0$（即 $S_R > S_T$），一定是 $l_{xx}$ 或 $l_{xy}$ 漏减了 $n\bar{x}^2$、$n\bar{x}\bar{y}$，因为柯西不等式保证 $l_{xy}^2 \le l_{xx}l_{yy}$ 恒成立。

</details>

**思考与小练 2（证明样本回归残差的方差随杠杆值变化）**：在一元线性回归模型 $Y_i = \beta_0 + \beta_1 x_i + \varepsilon_i$（$\varepsilon_i \overset{\text{i.i.d.}}{\sim} N(0, \sigma^2)$）下，第 $i$ 个观测点的残差定义为 $e_i = Y_i - \hat{Y}_i$。试证明 $E(e_i) = 0$，并求其精确方差 $\mathrm{Var}(e_i)$，解释为什么越靠近两端的极端自变量点，残差方差反而越小！

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先验证拟合值 $\hat{Y}_i$ 与残差 $e_i$ 的协方差 $\mathrm{Cov}(\hat{Y}_i, e_i) = 0$，再利用 $Y_i = \hat{Y}_i + e_i$ 两边取方差 $\mathrm{Var}(Y_i) = \mathrm{Var}(\hat{Y}_i) + \mathrm{Var}(e_i)$ 即可直接解出！

**完整解答**：

由 $\hat{\beta}_0, \hat{\beta}_1$ 的无偏性知 $E(\hat{Y}_i) = \beta_0 + \beta_1 x_i = E(Y_i)$，故 $E(e_i) = E(Y_i) - E(\hat{Y}_i) = 0$。

下面计算 $\mathrm{Cov}(\hat{Y}_i, Y_i)$：因 $\hat{Y}_i = \bar{Y} + (x_i - \bar{x})\sum_{k=1}^n \frac{x_k - \bar{x}}{l_{xx}} Y_k$，且 $Y_1, \dots, Y_n$ 相互独立（当 $k \ne i$ 时 $\mathrm{Cov}(Y_k, Y_i) = 0$），仅有 $k = i$ 项贡献协方差：

$$
\mathrm{Cov}(\hat{Y}_i, Y_i) = \mathrm{Cov}\left(\frac{1}{n}Y_i + \frac{(x_i - \bar{x})^2}{l_{xx}}Y_i,\; Y_i\right) = \left[ \frac{1}{n} + \frac{(x_i - \bar{x})^2}{l_{xx}} \right]\sigma^2 = \mathrm{Var}(\hat{Y}_i)
$$

于是由此得到拟合值与残差正交不相关：$\mathrm{Cov}(\hat{Y}_i, e_i) = \mathrm{Cov}(\hat{Y}_i, Y_i - \hat{Y}_i) = \mathrm{Var}(\hat{Y}_i) - \mathrm{Var}(\hat{Y}_i) = 0$！将 $Y_i = \hat{Y}_i + e_i$ 两边取方差得 $\sigma^2 = \mathrm{Var}(\hat{Y}_i) + \mathrm{Var}(e_i)$，移项即得：

$$
\mathrm{Var}(e_i) = \left[ 1 - \frac{1}{n} - \frac{(x_i - \bar{x})^2}{l_{xx}} \right]\sigma^2 = (1 - h_{ii})\sigma^2
$$

其中 $h_{ii} = \dfrac{1}{n} + \dfrac{(x_i - \bar{x})^2}{l_{xx}}$ 在回归诊断中称为第 $i$ 个点的**杠杆值（Leverage）**！

注意 $\sum_{i=1}^n h_{ii} = n \cdot \frac{1}{n} + \frac{l_{xx}}{l_{xx}} = 2$，把所有 $n$ 个残差方差加起来恰好是 $\sum_{i=1}^n E(e_i^2) = (n - 2)\sigma^2 = E(S_e)$。越远离中心 $\bar{x}$ 的极端横坐标点，对最小二乘直线的撬动杠杆 $h_{ii}$ 越强，直线会被拉向该点附近，导致该点处的表面残差方差 $(1 - h_{ii})\sigma^2$ 反而变小。

**易错提醒**：正因为远端高杠杆点会把拟合线拉过去掩盖大残差，做残差诊断时统计软件常使用除以 $\hat{\sigma}\sqrt{1 - h_{ii}}$ 的**学生化残差**来识别强影响异常点。

</details>

**思考与小练 3（过原点线性回归 vs 非线性双倒数变换）**：
（1）对过原点回归模型 $Y_i = \beta_1 x_i + \varepsilon_i$（$\varepsilon_i \overset{\text{i.i.d.}}{\sim} N(0, \sigma^2)$，$x_i$ 不全为 $0$），推导 $\beta_1$ 的最小二乘估计 $\hat{\beta}_1$ 的精确分布，并写出检验 $H_0 : \beta_1 = 0 \text{ vs } H_1 : \beta_1 \ne 0$ 的 $t$ 检验统计量与自由度。
（2）某化学反应速率 $y$ 与底物浓度 $x$ 遵循米氏方程（Michaelis–Menten 动力学）：$y = \dfrac{V_{\max} x}{K_m + x}$（其中最大速率 $V_{\max} > 0$ 与米氏常数 $K_m > 0$ 未知）。如何通过线性化变换用一元线性回归估出 $V_{\max}$ 与 $K_m$？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第（1）问直接对 $\sum (y_i - \beta_1 x_i)^2$ 关于单个未知参数 $\beta_1$ 求导，只约束了 $1$ 个自由度，故残差平方和服从 $\chi^2(n - 1)$；第（2）问两边同时取倒数直接变直线！

**完整解答**：

（1）令 $Q(\beta_1) = \sum_{i=1}^n (Y_i - \beta_1 x_i)^2$，求导 $\frac{\mathrm{d}Q}{\mathrm{d}\beta_1} = -2\sum_{i=1}^n x_i(Y_i - \beta_1 x_i) = 0$，解得：

$$
\hat{\beta}_1 = \frac{\sum_{i=1}^n x_i Y_i}{\sum_{i=1}^n x_i^2}
$$

作为独立正态变量的线性组合，其期望与方差为：

$$
E(\hat{\beta}_1) = \frac{\sum x_i (\beta_1 x_i)}{\sum x_i^2} = \beta_1, \qquad \mathrm{Var}(\hat{\beta}_1) = \frac{\sum x_i^2 \sigma^2}{(\sum x_i^2)^2} = \frac{\sigma^2}{\sum_{i=1}^n x_i^2} \implies \hat{\beta}_1 \sim N\left( \beta_1,\; \frac{\sigma^2}{\sum_{i=1}^n x_i^2} \right)
$$

残差平方和 $S_e = \sum_{i=1}^n (Y_i - \hat{\beta}_1 x_i)^2$ 在正交分解（投影到一维向量 $(x_1, \dots, x_n)^\top$ 的正交补空间）下满足 $S_e / \sigma^2 \sim \chi^2(n - 1)$ 且与 $\hat{\beta}_1$ 独立！记 $\hat{\sigma} = \sqrt{\dfrac{S_e}{n - 1}}$，则在 $H_0 : \beta_1 = 0$ 下检验统计量为：

$$
t = \frac{\hat{\beta}_1 \sqrt{\sum_{i=1}^n x_i^2}}{\sqrt{S_e / (n - 1)}} \sim t(n - 1)
$$

（2）对 $y = \dfrac{V_{\max} x}{K_m + x}$ 两边同时取倒数：

$$
\frac{1}{y} = \frac{K_m + x}{V_{\max} x} = \frac{1}{V_{\max}} + \frac{K_m}{V_{\max}} \cdot \frac{1}{x}
$$

令新变量 $v_i = \dfrac{1}{y_i},\; u_i = \dfrac{1}{x_i}$，截距 $a = \dfrac{1}{V_{\max}}$，斜率 $b = \dfrac{K_m}{V_{\max}}$，即化为标准一元线性回归 $v_i = a + b u_i + \varepsilon_i$！由 $(u_i, v_i)$ 算出最小二乘估计 $\hat{b} = l_{uv}/l_{uu},\; \hat{a} = \bar{v} - \hat{b}\bar{u}$ 后，反解回原物理参数即得 **$\hat{V}_{\max} = \dfrac{1}{\hat{a}},\quad \hat{K}_m = \dfrac{\hat{b}}{\hat{a}}$**。

**易错提醒**：当浓度 $x_i$ 很小时，$y_i$ 也很小，取倒数 $1/y_i$ 会把小浓度点的测量误差显著放大；因此求得 $(\hat{V}_{\max}, \hat{K}_m)$ 后，务必回到原尺度算 $\hat{y}_i = \frac{\hat{V}_{\max} x_i}{\hat{K}_m + x_i}$ 检查残差和 $R^2$。

</details>
