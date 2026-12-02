---
title: "第四讲 · 支持向量机 SVM 与核方法"
description: "从最大间隔与 VC 维直觉出发，一步不跳推导硬间隔原问题、拉格朗日对偶与 KKT 支持向量稀疏性，并通过三维点手算、软间隔松弛变量与核技巧串联完整考点"
date: 2026-08-22
updated: 2026-12-03
tags: ["数学", "AI"]
---

第一讲末尾我们给感知机留了一道悬案：当两类训练样本在平面上严格线性可分时，能把它们一刀切开的直线有**无穷多条**。感知机只要撞上其中随便一条不出错的线就立刻停工——哪怕这条线几乎贴着某个正类样本的鼻尖擦过去，新来的测试样本只要受一点测量噪声抖动跨过线，就会立刻判错。

那无穷多条可行分界线里，到底哪一条在未知测试集上最稳当？直觉一眼就能选出来：**找正中间那条“左右留白都最宽”的超平面**，就像在两排石墙夹着的窄巷里开车，最安全的路线一定是紧贴巷道正中央行驶，离左边最近的那块凸石和右边最近的那块凸石一样远，并且让这个最短安全距离达到最大。这就是**支持向量机（Support Vector Machine, SVM）**的核心思想——**间隔最大化（Margin Maximization）**。

![小间隔与大间隔分类面的对比](/images/pattern-recognition-vision/svm-small-large-margin.png)

从统计学习理论（SLT）看，Vapnik 提出的 **VC 维（Vapnik-Chervonenkis Dimension）**衡量假设空间的容量（函数集能按全部 $2^h$ 种标签组合彻底“打散”的最大样本数 $h$；$d$ 维空间一般线性超平面的 VC 维为 $d + 1$，比如二维直线能打散不共线的 $3$ 个点但打不散任意 $4$ 个点，VC 维 $=3$）。限制超平面必须留出大间隔，本质上是大幅压缩有效假设空间的 VC 维复杂度，在训练经验风险为 $0$ 的同时压低泛化误差上界（**结构风险最小化**）。

---

## 一、从几何间隔到凸二次规划基本型

### 1. 为什么要把类别标签定为 $t_n \in \{+1, -1\}$

给定训练集 $\{(\mathbf{x}_n, t_n)\}_{n=1}^N$，其中 $\mathbf{x}_n \in \mathbb{R}^d$，线性分类超平面方程记为：

$$
y(\mathbf{x}) = \mathbf{w}^{\mathsf{T}}\mathbf{x} + b = 0
$$

分类决策取符号函数 $f(\mathbf{x}) = \operatorname{sgn}(\mathbf{w}^{\mathsf{T}}\mathbf{x} + b)$。SVM 特意不用神经网络常见的 $\{0, 1\}$ 标签，而规定正类 $t_n = +1$、负类 $t_n = -1$，这一设计直接带来两份代数红利：

- **红利一（分类正确条件合一）**：正类要求 $y(\mathbf{x}_n) > 0$ 且 $t_n = +1$，负类要求 $y(\mathbf{x}_n) < 0$ 且 $t_n = -1$；两者合起来就是同一条式子——**第 $n$ 个样本被正确分类当且仅当 $t_n y(\mathbf{x}_n) = t_n(\mathbf{w}^{\mathsf{T}}\mathbf{x}_n + b) > 0$**（同号相乘恒正）。
- **红利二（去掉距离公式里的绝对值）**：由第一讲推过的几何公式，样本点 $\mathbf{x}_n$ 到超平面 $y(\mathbf{x}) = 0$ 的垂直欧氏距离原本带绝对值 $\frac{\lvert y(\mathbf{x}_n) \rvert}{\lVert \mathbf{w} \rVert}$。只要该点被正确分类，$t_n y(\mathbf{x}_n)$ 本身就严格等于正数 $\lvert y(\mathbf{x}_n) \rvert$！于是分对样本的**几何间隔**直接脱掉绝对值外衣：

$$
\gamma_n = \frac{t_n(\mathbf{w}^{\mathsf{T}}\mathbf{x}_n + b)}{\lVert \mathbf{w} \rVert}
$$

### 2. 消除缩放自由度：规范化导出原问题基本型

我们要找的，是让“全集里离超平面最近的那个点的几何间隔”尽可能大的 $(\mathbf{w}, b)$，直接写出来是一个棘手的 $\max$ 套 $\min$ 分式优化：

$$
\max_{\mathbf{w}, b} \left\{ \frac{1}{\lVert \mathbf{w} \rVert} \min_{n=1,\dots,N} \bigl[ t_n(\mathbf{w}^{\mathsf{T}}\mathbf{x}_n + b) \bigr] \right\}
$$

怎么把里头那个丑陋的 $\min_n$ 和分式同时消掉？抓住超平面方程的一个关键冗余性质：**把 $(\mathbf{w}, b)$ 同时乘以任意正常数 $\kappa > 0$ 变成 $(\kappa\mathbf{w}, \kappa b)$，方程 $\kappa\mathbf{w}^{\mathsf{T}}\mathbf{x} + \kappa b = 0$ 表示的几何超平面丝毫不变，几何距离 $\gamma_n$ 分子分母同约去 $\kappa$ 也丝毫不变！**

既然 $(\mathbf{w}, b)$ 的整体长度尺度可以由我们自由钦定而完全不改变任何一处几何位置，我们就定下一条尺规（称为**规范化超平面，Canonical Hyperplane**）：调整缩放倍数 $\kappa$，**强制规定离超平面最近的那批样本点满足**：

$$
\min_{n=1,\dots,N} t_n(\mathbf{w}^{\mathsf{T}}\mathbf{x}_n + b) = 1
$$

一旦定下这条规矩，两件好事同时发生：

1. 全集所有样本都自然满足线性不等式约束：$t_n(\mathbf{w}^{\mathsf{T}}\mathbf{x}_n + b) \ge 1\ (n = 1, \dots, N)$；
2. 最近点到分类面的几何距离直接化简成了 $\frac{1}{\lVert \mathbf{w} \rVert}$！正负两类最近边界平面 $\mathbf{w}^{\mathsf{T}}\mathbf{x} + b = +1$ 与 $\mathbf{w}^{\mathsf{T}}\mathbf{x} + b = -1$ 之间的总通道宽度（**分类总间隔 Margin**）就是 $\frac{2}{\lVert \mathbf{w} \rVert}$。

最大化正数 $\frac{1}{\lVert \mathbf{w} \rVert}$，等价于最小化 $\lVert \mathbf{w} \rVert$，也等价于最小化平方项 $\frac{1}{2}\lVert \mathbf{w} \rVert^2$（配 $\frac{1}{2}$ 纯粹为了求导时和幂次 $2$ 约掉）。至此，我们拿到了期末大题第一问必写的**硬间隔 SVM 基本型（原问题 Primal Problem）**：

$$
\min_{\mathbf{w}, b} \quad \frac{1}{2}\lVert \mathbf{w} \rVert^2 \qquad \text{s.t.} \quad t_n(\mathbf{w}^{\mathsf{T}}\mathbf{x}_n + b) \ge 1, \quad n = 1, 2, \dots, N
$$

这是一个**目标函数严格凸二次、约束全为线性不等式的凸二次规划（Convex QP）问题**——只要样本线性可分，它绝不存在局部极小值陷阱，解是全局唯一最优的！

---

## 二、拉格朗日对偶推导与 KKT 支持向量稀疏性

### 1. 为什么要费劲转成对偶问题

既然原问题已经是凸二次规划，直接丢给优化器解 $\mathbf{w}, b$ 不行吗？转成对偶问题有两个不可替代的深层收益：

1. **为核函数铺路**：原问题优化变量维度是特征维数 $d$，当后面用非线性映射把特征升到极高维甚至无穷维时，原问题根本没法算；而转成对偶问题后，样本特征只以两两**内积 $\mathbf{x}_n^{\mathsf{T}}\mathbf{x}_m$** 的标量形式出现，直接换个核函数就能在无穷维空间算分类；
2. **揭示支持向量稀疏结构**：通过 KKT 条件一眼看清到底哪些样本在撑着分类面、哪些样本纯属陪跑。

### 2. 三步完整推导对偶问题（一步不跳）

**第一步：构造拉格朗日函数**。先把每条约束改写成标准“大于等于零”形式 $t_n(\mathbf{w}^{\mathsf{T}}\mathbf{x}_n + b) - 1 \ge 0$，为第 $n$ 个样本引入非负拉格朗日乘子 $a_n \ge 0$，从目标函数中减去乘积项（为什么是减号？想象极小极大博弈 $\min_{\mathbf{w},b} \max_{\mathbf{a} \ge \mathbf{0}} L(\mathbf{w}, b, \mathbf{a})$：若 $(\mathbf{w}, b)$ 胆敢违背某条约束令方括号 $< 0$，对手立刻把对应的 $a_n \to +\infty$，使 $-a_n[\cdots] \to +\infty$ 严惩违规；若遵守约束令方括号 $\ge 0$，对手为了最大化 $L$ 只能乖乖取 $a_n = 0$，$L$ 刚好退回原目标 $\frac{1}{2}\lVert \mathbf{w} \rVert^2$）：

$$
L(\mathbf{w}, b, \mathbf{a}) = \frac{1}{2}\lVert \mathbf{w} \rVert^2 - \sum_{n=1}^N a_n \bigl[ t_n(\mathbf{w}^{\mathsf{T}}\mathbf{x}_n + b) - 1 \bigr]
$$

由于原问题凸且满足 Slater 条件，强对偶性成立：我们可以交换次序改解对偶问题 $\max_{\mathbf{a} \ge \mathbf{0}} \min_{\mathbf{w}, b} L(\mathbf{w}, b, \mathbf{a})$。

**第二步：固定 $\mathbf{a}$，对无约束变量 $\mathbf{w}$ 和 $b$ 分别求偏导置零求内层极小**：

$$
\nabla_{\mathbf{w}} L = \mathbf{w} - \sum_{n=1}^N a_n t_n \mathbf{x}_n = \mathbf{0} \implies \mathbf{w} = \sum_{n=1}^N a_n t_n \mathbf{x}_n
$$

$$
\frac{\partial L}{\partial b} = -\sum_{n=1}^N a_n t_n = 0 \implies \sum_{n=1}^N a_n t_n = 0
$$

**第三步：代回 $L$ 彻底消去 $\mathbf{w}$ 和 $b$**。先把 $L$ 按括号拆开：

$$
L = \frac{1}{2}\mathbf{w}^{\mathsf{T}}\mathbf{w} - \mathbf{w}^{\mathsf{T}}\left(\sum_{n=1}^N a_n t_n \mathbf{x}_n\right) - b\underbrace{\left(\sum_{n=1}^N a_n t_n\right)}_{=0} + \sum_{n=1}^N a_n
$$

注意第三项乘 $b$ 的系数正好是 $0$，$b$ 自动消失！再把 $\mathbf{w} = \sum_{n=1}^N a_n t_n \mathbf{x}_n$ 代入前两项，第一项是 $+\frac{1}{2}$ 倍双求和，第二项是 $-1$ 倍同一个双求和，两者合并剩 $-\frac{1}{2}$ 倍双求和！于是得到只含乘子 $\mathbf{a} = [a_1, \dots, a_N]^{\mathsf{T}}$ 的**对偶问题（Dual Problem）**：

$$
\max_{\mathbf{a}} \quad \tilde{L}(\mathbf{a}) = \sum_{n=1}^N a_n - \frac{1}{2}\sum_{n=1}^N \sum_{m=1}^N a_n a_m t_n t_m (\mathbf{x}_n^{\mathsf{T}}\mathbf{x}_m)
$$

$$
\text{s.t.} \quad a_n \ge 0 \ (n = 1,\dots,N), \qquad \sum_{n=1}^N a_n t_n = 0
$$

### 3. KKT 互补松弛条件与支持向量（2026 春解答第 2 题必考）

凸二次规划在鞍点处充要满足 **KKT（Karush-Kuhn-Tucker）条件**，除刚才求导得出的两条平稳性等式外，每个样本 $n$ 都必须同时满足三条不等式与互补关系：

$$
a_n \ge 0, \qquad t_n y(\mathbf{x}_n) - 1 \ge 0, \qquad a_n \bigl( t_n y(\mathbf{x}_n) - 1 \bigr) = 0
$$

死死盯住第三条**互补松弛条件** $a_n (t_n y(\mathbf{x}_n) - 1) = 0$——两个非负因子的乘积等于 $0$，必然至少有一个等于 $0$！这就把训练集里成千上万个样本干净利落地劈成了两拨：

- **非支持向量（绝大部分内部点）**：远离分类面、稳稳躺在间隔通道外侧，满足 $t_n y(\mathbf{x}_n) > 1$（即第二因子 $>0$）。为了使乘积等于 $0$，它们的乘子**被迫严格等于零：$a_n = 0$**！
- **支持向量（Support Vectors，极少数边界点）**：乘子 **$a_n > 0$** 的样本。为了使乘积等于 $0$，它们必定满足 $t_n y(\mathbf{x}_n) = 1$——也就是说，它们**一分一毫不差地正好踩在两侧间隔边界超平面 $\mathbf{w}^{\mathsf{T}}\mathbf{x} + b = \pm 1$ 上**，像几根顶梁柱一样在两侧死死撑住了最大间隔通道！

现在就能用两句话满分回答期末真题“**删掉所有非支持向量后，最优分类面变不变？为什么？**”：

**完全不变！** 因为最优权向量展开式 $\mathbf{w}^* = \sum_{n=1}^N a_n^* t_n \mathbf{x}_n$ 中，所有非支持向量的拉格朗日乘子均为 $a_n^* = 0$，对 $\mathbf{w}^*$ 的求和贡献严格为零；同时偏置 $b^*$ 也仅由满足 $t_s(\mathbf{w}^{*\mathsf{T}}\mathbf{x}_s + b^*) = 1$ 的支持向量 $\mathbf{x}_s \in \mathcal{S}$ 反解得出（对 $t_s \in \{\pm 1\}$ 两边同乘 $t_s$ 并利用 $t_s^2 = 1$，为减小数值误差通常在全体支持向量集 $\mathcal{S}$ 上取平均）：

$$
b^* = \frac{1}{\lvert \mathcal{S} \rvert}\sum_{s \in \mathcal{S}} \left( t_s - \sum_{m \in \mathcal{S}} a_m^* t_m \mathbf{x}_m^{\mathsf{T}}\mathbf{x}_s \right)
$$

只要那几个 $a_n^* > 0$ 的支持向量没动，你把后面十万个 $a_n^* = 0$ 的样本全删光重训，解出来的超平面连小数点后一百位都不会变！

---

## 三、具体数字手算：3 个二维样本亲手算出 $a_n$、$\mathbf{w}$、$b$ 与 $a_n=0$

很多简明讲义只举 $2$ 个点的例子，看不出非支持向量怎么自动变成 $a_n = 0$。我们拿 **3 个二维样本点**完整手算一遍：

- 正类（$t = +1$）：$\mathbf{x}_1 = (2, 2)^{\mathsf{T}}$，$\mathbf{x}_2 = (2, 0)^{\mathsf{T}}$；
- 负类（$t = -1$）：$\mathbf{x}_3 = (0, 0)^{\mathsf{T}}$。

- **第 1 步：利用正交平衡约束化简乘子**。由 $\sum_{n=1}^3 a_n t_n = a_1(+1) + a_2(+1) + a_3(-1) = 0$，得 **$a_3 = a_1 + a_2$**（且 $a_1 \ge 0, a_2 \ge 0$）。
- **第 2 步：写出内积矩阵与对偶目标函数 $\tilde{L}(a_1, a_2)$**。先算各点内积：$\mathbf{x}_1^{\mathsf{T}}\mathbf{x}_1 = 8$，$\mathbf{x}_1^{\mathsf{T}}\mathbf{x}_2 = 4$，$\mathbf{x}_2^{\mathsf{T}}\mathbf{x}_2 = 4$，任何点与原点 $\mathbf{x}_3 = (0,0)^{\mathsf{T}}$ 的内积全为 $0$！这就省了大半力气。代入对偶目标：

$$
\tilde{L}(a_1, a_2) = (a_1 + a_2 + a_3) - \frac{1}{2}\bigl( 8a_1^2 + 2 \cdot 4 a_1 a_2 + 4a_2^2 \bigr) = 2a_1 + 2a_2 - 4a_1^2 - 4a_1 a_2 - 2a_2^2
$$

- **第 3 步：先求无约束偏导驻点，若违背非负约束则压到边界**：
  - $\frac{\partial \tilde{L}}{\partial a_1} = 2 - 8a_1 - 4a_2 = 0 \implies 4a_1 + 2a_2 = 1$
  - $\frac{\partial \tilde{L}}{\partial a_2} = 2 - 4a_1 - 4a_2 = 0 \implies 2a_1 + 2a_2 = 1$
  两式相减立得 $2a_1 = 0 \implies a_1^* = 0$！代回第二式 $2(0) + 2a_2 = 1$ 解得 $a_2^* = 0.5$，再由正负平衡式得 $a_3^* = a_1^* + a_2^* = 0.5$（均满足 $\ge 0$，落在可行域内）。
- **第 4 步：回代求出 $\mathbf{w}^*$、$b^*$ 与最大几何间隔，并做交叉验算**：

$
\mathbf{w}^* = \sum_{n=1}^3 a_n^* t_n \mathbf{x}_n = 0 \cdot (+1)\begin{pmatrix} 2 \\ 2 \end{pmatrix} + 0.5 \cdot (+1)\begin{pmatrix} 2 \\ 0 \end{pmatrix} + 0.5 \cdot (-1)\begin{pmatrix} 0 \\ 0 \end{pmatrix} = \begin{pmatrix} 1 \\ 0 \end{pmatrix}
$

取支持向量 $\mathbf{x}_3 = (0, 0)^{\mathsf{T}}$（$a_3^* = 0.5 > 0$）代入 $t_3(\mathbf{w}^{*\mathsf{T}}\mathbf{x}_3 + b^*) = 1$，得 $(-1)(0 + b^*) = 1 \implies b^* = -1$。考场上算完务必代回另一个支持向量 $\mathbf{x}_2 = (2, 0)^{\mathsf{T}}$ 验算：$(+1)(1 \times 2 + 0 - 1) = +1$，严丝合缝！若把 $\mathbf{x}_1$ 放在更靠里的 $(3, 2)^{\mathsf{T}}$，其函数间隔 $t_1 y(\mathbf{x}_1) = 3 - 1 = 2 > 1$ 严格位于间隔通道外侧，乘子同样保持 $a_1^* = 0$。最终最优分类直线为 $x_1 - 1 = 0$（即竖直线 $x_1 = 1$），总间隔宽度为 $\frac{2}{\lVert \mathbf{w}^* \rVert} = 2$。

---

## 四、软间隔 SVM：容忍噪声与正则参数 $C$

现实采集的数据常混有标错标签的离群噪点。如果死守硬间隔约束 $t_n y(\mathbf{x}_n) \ge 1$，只要一个负类噪点混进正类腹地，凸二次规划立刻可行域为空（无解）；即便勉强能挤出一条窄缝线性分开，分界面也会为了迁就这一个噪点而剧烈扭曲，导致间隔变得极窄、严重过拟合。

### 1. 松弛变量 $\xi_n$ 的三档几何位置与软间隔原问题

**软间隔（Soft Margin）SVM** 给每个样本发一张“违章豁免额度”——引入非负**松弛变量 $\xi_n \ge 0$**（读作 xi），把硬性边界退让一步：

$$
t_n(\mathbf{w}^{\mathsf{T}}\mathbf{x}_n + b) \ge 1 - \xi_n, \qquad \xi_n \ge 0
$$

按 $\xi_n$ 的取值大小，样本在空间中的几何处境一清二楚：

- **$\xi_n = 0$**：样本完全守规矩，停在正确一侧的间隔边界上或间隔外侧（$t_n y(\mathbf{x}_n) \ge 1$）；
- **$0 < \xi_n < 1$**：样本跨进了间隔缓冲区内部，但仍在分类超平面 $y(\mathbf{x}) = 0$ 正确的一侧（$0 < t_n y(\mathbf{x}_n) < 1$，分类依然正确，只是安全余量不足）；
- **$\xi_n = 1$**：样本刚好压在决策超平面 $y(\mathbf{x}) = 0$ 上；
- **$\xi_n > 1$**：样本彻底越过决策超平面落到了对面（$t_n y(\mathbf{x}_n) < 0$，**被错分**）。

当然豁免额度不能白拿，每多退让一分 $\xi_n$，就要在目标函数里交一分罚款。引入**正则化惩罚参数 $C > 0$**，得到软间隔原问题：

$$
\min_{\mathbf{w}, b, \boldsymbol{\xi}} \quad \frac{1}{2}\lVert \mathbf{w} \rVert^2 + C \sum_{n=1}^N \xi_n \qquad \text{s.t.} \quad t_n(\mathbf{w}^{\mathsf{T}}\mathbf{x}_n + b) \ge 1 - \xi_n, \quad \xi_n \ge 0
$$

（注：把 $\xi_n \ge \max\bigl(0, 1 - t_n y(\mathbf{x}_n)\bigr)$ 直接代入目标函数消去约束，就能看出软间隔 SVM 完全等价于神经网络视角下的 **Hinge Loss（合页损失）加 $L_2$ 正则化**：$\min_{\mathbf{w}, b} C \sum_{n=1}^N \max(0, 1 - t_n y(\mathbf{x}_n)) + \frac{1}{2}\lVert \mathbf{w} \rVert^2$。）

**参数 $C$ 控制什么（高频简答必背）**：$C$ 是平衡“追求宽间隔（泛化强）”与“减少训练集违章（拟合准）”的旋钮——

- **$C$ 很大（当 $C \to +\infty$ 时退化回硬间隔）**：违章罚款极重，模型拼命压小 $\sum \xi_n$ 不敢放过任何一个异常点，结果间隔变窄、模型复杂度高、**容易过拟合**；
- **$C$ 较小**：对个别噪点越界比较宽容，优先压小 $\frac{1}{2}\lVert \mathbf{w} \rVert^2$ 保住一条宽阔平滑的间隔通道，训练误差可能略增，但**抗噪鲁棒性与泛化性能更好**（若 $C$ 过小则会欠拟合）。

### 2. 软间隔对偶盒约束与两类支持向量

给两条不等式分别引入乘子 $a_n \ge 0$ 与 $\mu_n \ge 0$，对 $\xi_n$ 求偏导置零会多出一条关系：$C - a_n - \mu_n = 0 \implies a_n = C - \mu_n$。因为 $\mu_n \ge 0$，这恰恰给 $a_n$ 封上了一个天花板 $a_n \le C$！软间隔的对偶目标函数 $\tilde{L}(\mathbf{a})$ 与硬间隔**一模一样**，唯一的变化是乘子约束变成了**盒约束（Box Constraint）**：

$$
0 \le a_n \le C, \qquad \sum_{n=1}^N a_n t_n = 0
$$

结合两条互补松弛 $a_n(t_n y(\mathbf{x}_n) - 1 + \xi_n) = 0$ 与 $(C - a_n)\xi_n = 0$，软间隔下的支持向量（$a_n > 0$）分成精细的两类：

1. **$0 < a_n < C$（自由支持向量）**：因 $C - a_n > 0$，必有 $\xi_n = 0$，进而 $t_n y(\mathbf{x}_n) = 1$——它们**精准踩在间隔边界 $\pm 1$ 上**（求偏置 $b^*$ 时只用这类点代 $t_s y(\mathbf{x}_s) = 1$ 最准确！）；
2. **$a_n = C$（边界达到上界的支持向量）**：此时 $\mu_n = 0$，允许 $\xi_n > 0$——它们是**侵入间隔内部（$0 < \xi_n \le 1$）或者已被错分（$\xi_n > 1$）**的样本点。

---

## 五、非线性 SVM 与核技巧（Kernel Trick）

如果两类数据在二维平面上呈同心圆环（内圈正类 $x_1^2 + x_2^2 < 1$，外圈负类 $x_1^2 + x_2^2 > 2$），或者第一讲的异或 XOR 分布，哪怕放宽软间隔也画不出有意义的直线分类面。

**Cover 定理**指出：将低维线性不可分样本通过非线性特征映射 $\phi: \mathbb{R}^d \to \mathbb{R}^M$（$M > d$ 甚至 $\infty$）投射到高维特征空间后，样本变得线性可分的概率会急剧上升。我们拿第一讲卡壳的 **XOR 四点问题**验算一遍：正类 $(0,0), (1,1)$，负类 $(1,0), (0,1)$。构造三维映射 $\phi(x_1, x_2) = [x_1, x_2, x_1 x_2]^{\mathsf{T}}$：

- 正类映为 $\phi(0,0) = [0, 0, 0]^{\mathsf{T}}$，$\phi(1,1) = [1, 1, 1]^{\mathsf{T}}$；
- 负类映为 $\phi(1,0) = [1, 0, 0]^{\mathsf{T}}$，$\phi(0,1) = [0, 1, 0]^{\mathsf{T}}$。

在三维空间取平面 $g(\phi) = -x_1 - x_2 + 3x_1 x_2 + 0.5 = 0$：正类分别得 $+0.5 > 0$ 和 $+1.5 > 0$，负类均得 $-0.5 < 0$，瞬间被一张平坦的三维超平面一刀切开！

但问题随之而来：若对一张 $256$ 维向量做 $5$ 阶多项式展开，高维空间维数 $M = \binom{256+5}{5}$ 高达近百亿维，既存不下 $\phi(\mathbf{x})$，也算不动高维内积 $\phi(\mathbf{x}_n)^{\mathsf{T}}\phi(\mathbf{x}_m)$（**维度灾难**）。

回看对偶目标 $\tilde{L}(\mathbf{a})$ 与预测式 $y(\mathbf{x}) = \sum_{n \in \mathcal{S}} a_n t_n \phi(\mathbf{x}_n)^{\mathsf{T}}\phi(\mathbf{x}) + b$：**我们自始至终根本不需要单独知道 $\phi(\mathbf{x})$ 的高维坐标长什么样，只需要算出两个向量映射后的内积数值！** 如果能在原始低维空间直接定义一个二元函数 $K(\mathbf{x}, \mathbf{z})$，使得它算出来的数恰好等于高维内积：

$$
K(\mathbf{x}, \mathbf{z}) = \phi(\mathbf{x})^{\mathsf{T}}\phi(\mathbf{z})
$$

这就是**核函数（Kernel Function）**与**核技巧（Kernel Trick，2026 春选择第 4 题直考）**。例如二阶齐次核 $K(\mathbf{x}, \mathbf{z}) = (\mathbf{x}^{\mathsf{T}}\mathbf{z})^2$，在二维下展开就是 $(x_1 z_1 + x_2 z_2)^2 = x_1^2 z_1^2 + \sqrt{2}x_1 x_2 \cdot \sqrt{2}z_1 z_2 + x_2^2 z_2^2 = \phi(\mathbf{x})^{\mathsf{T}}\phi(\mathbf{z})$，在低维只做一次内积再平方（$O(d)$ 复杂度），却等价于在三维空间 $\phi(\mathbf{x}) = [x_1^2, \sqrt{2}x_1 x_2, x_2^2]^{\mathsf{T}}$ 完成了内积！

常用合法核函数（满足对称半正定 **Mercer 定理**）有三种：

1. **线性核**：$K(\mathbf{x}, \mathbf{z}) = \mathbf{x}^{\mathsf{T}}\mathbf{z}$（不升维，回到原空间线性 SVM）；
2. **多项式核**：$K(\mathbf{x}, \mathbf{z}) = (\gamma \mathbf{x}^{\mathsf{T}}\mathbf{z} + r)^p$（隐式构造直到 $p$ 阶的所有特征交叉项）；
3. **高斯径向基核（RBF 核，最常用）**：$K(\mathbf{x}, \mathbf{z}) = \exp(-\gamma \lVert \mathbf{x} - \mathbf{z} \rVert^2)\ (\gamma > 0)$。由泰勒级数 $e^u = \sum_{k=0}^\infty \frac{u^k}{k!}$ 可知它隐式映射到了**无穷维特征空间**！但要注意失效反例：若把宽度参数 $\gamma$ 调得极大（高斯钟罩极窄），对任何异点 $\mathbf{x} \ne \mathbf{x}_n$ 都有 $K(\mathbf{x}, \mathbf{x}_n) \approx 0$，分类器只会在每个训练样本脚下鼓起一根尖针，训练集 $100\%$ 全对，测试集一塌糊涂（严重过拟合）。

---

## 六、考场 SVM 完整叙述链条与避坑指南

考场上遇到 SVM 综合大题，按下面 6 步逻辑链串写即拿满分：

1. **目标动机**：在样本线性可分前提下，寻找几何间隔 $\frac{2}{\lVert \mathbf{w} \rVert}$ 最大的超平面以获得最优泛化能力；
2. **规范化与原问题**：令最近点函数间隔 $t_n(\mathbf{w}^{\mathsf{T}}\mathbf{x}_n + b) = 1$，得凸二次规划 $\min_{\mathbf{w},b} \frac{1}{2}\lVert \mathbf{w} \rVert^2 \text{ s.t. } t_n(\mathbf{w}^{\mathsf{T}}\mathbf{x}_n + b) \ge 1$；
3. **拉格朗日转对偶**：引入 $a_n \ge 0$，对 $\mathbf{w}, b$ 偏导置零得 $\mathbf{w} = \sum_n a_n t_n \mathbf{x}_n$ 与 $\sum_n a_n t_n = 0$，代回消元使特征仅以内积形式出现；
4. **KKT 与支持向量**：由 $a_n(t_n y(\mathbf{x}_n) - 1) = 0$，仅 $a_n > 0$ 的边界点参与构成 $\mathbf{w}, b$，删去 $a_n = 0$ 的非支持向量超平面不变；
5. **软间隔抗噪**：引入松弛变量 $\xi_n \ge 0$ 与惩罚项 $C\sum_n \xi_n$，对偶约束变为 $0 \le a_n \le C$，$C$ 越大越重罚违章（间隔变窄易过拟合）；
6. **核技巧非线性扩展**：用 $K(\mathbf{x}_n, \mathbf{x}_m) = \phi(\mathbf{x}_n)^{\mathsf{T}}\phi(\mathbf{x}_m)$ 替换内积，免除高维显式映射的维度灾难。

---

**思考与小练 1（手算实战：4 个对称二维点的硬间隔 SVM 完整求解）**：设二维平面上正类（$t=+1$）样本为 $\mathbf{x}_1 = (1, 1)^{\mathsf{T}}, \mathbf{x}_2 = (2, 2)^{\mathsf{T}}$；负类（$t=-1$）样本为 $\mathbf{x}_3 = (-1, -1)^{\mathsf{T}}, \mathbf{x}_4 = (-2, -2)^{\mathsf{T}}$。请指出哪些样本是支持向量，求出拉格朗日乘子 $a_1, a_2, a_3, a_4$、最优权向量 $\mathbf{w}^*$、偏置 $b^*$ 以及分类总间隔宽度。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先在平面上标出四个点（全落在直线 $x_2 = x_1$ 上），一眼锁定离彼此最近的一对正负点 $(1,1)$ 与 $(-1,-1)$ 为支持向量，其余两个远端点乘子直接置 $0$，再用 $\sum a_n t_n = 0$ 和 $t_s(\mathbf{w}^{\mathsf{T}}\mathbf{x}_s + b) = 1$ 列二元一次方程秒解！

**完整解答**：

- **第 1 步（识别支持向量与零乘子）**：四个点共线排列在 $x_1 = x_2$ 上，离分界面最近的正负样本显然是 $\mathbf{x}_1 = (1, 1)^{\mathsf{T}}$ 和 $\mathbf{x}_3 = (-1, -1)^{\mathsf{T}}$；远端点 $\mathbf{x}_2, \mathbf{x}_4$ 位于间隔外侧，由 KKT 互补松弛必有 $a_2 = a_4 = 0$。
- **第 2 步（求非零乘子）**：由 $\sum_{n=1}^4 a_n t_n = a_1(+1) + a_3(-1) = 0$，令 $a_1 = a_3 = a > 0$。则权向量为：

$$
\mathbf{w} = a(+1)\begin{pmatrix} 1 \\ 1 \end{pmatrix} + a(-1)\begin{pmatrix} -1 \\ -1 \end{pmatrix} = \begin{pmatrix} 2a \\ 2a \end{pmatrix}
$$

- **第 3 步（代支持向量边界方程解 $a$ 和 $b$）**：
  - 对 $\mathbf{x}_1$：$(+1)\bigl[2a(1) + 2a(1) + b\bigr] = 4a + b = 1$
  - 对 $\mathbf{x}_3$：$(-1)\bigl[2a(-1) + 2a(-1) + b\bigr] = 4a - b = 1$
  两式相减得 $b^* = 0$，两式相加得 $8a = 2 \implies a = 0.25$。
- **第 4 步（汇总并验算远端点）**：乘子为 $a_1^* = 0.25, a_2^* = 0, a_3^* = 0.25, a_4^* = 0$；最优权向量 $\mathbf{w}^* = [0.5, 0.5]^{\mathsf{T}}$，$b^* = 0$，分类超平面为 $0.5x_1 + 0.5x_2 = 0$（即 $x_1 + x_2 = 0$）。验算 $\mathbf{x}_2 = (2,2)^{\mathsf{T}}$：$t_2 y(\mathbf{x}_2) = 0.5 \times 2 + 0.5 \times 2 = 2 > 1$，确在间隔外侧！范数 $\lVert \mathbf{w}^* \rVert = \sqrt{0.5^2 + 0.5^2} = \frac{1}{\sqrt{2}}$，分类总间隔宽度为 $\frac{2}{\lVert \mathbf{w}^* \rVert} = 2\sqrt{2}$（恰好等于 $(1,1)$ 与 $(-1,-1)$ 之间的欧氏距离 $\sqrt{2^2 + 2^2} = 2\sqrt{2}$）。

**易错提醒**：单侧几何间隔是 $\frac{1}{\lVert \mathbf{w}^* \rVert} = \sqrt{2}$，两侧正负间隔边界之间的**总间隔宽度**是 $\frac{2}{\lVert \mathbf{w}^* \rVert} = 2\sqrt{2}$，审题时看清问的是“点到超平面最短距离”还是“两类间隔边界之间的总间隔”。

</details>

**思考与小练 2（软间隔 KKT 判据辨析）**：在训练好一个正则参数 $C = 10$ 的软间隔线性 SVM 后，检查四个训练样本对应的拉格朗日乘子与函数输出，记录如下：（A）$a_1 = 0$；（B）$a_2 = 3.5$；（C）$a_3 = 10$ 且 $t_3 y(\mathbf{x}_3) = 0.4$；（D）$a_4 = 10$ 且 $t_4 y(\mathbf{x}_4) = -0.8$。请分别指出这四个样本是否是支持向量、各自的松弛变量 $\xi_n$ 等于多少，以及它们在特征空间中的几何位置与分类对错状态。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：紧扣软间隔两条互补松弛等式：$a_n(t_n y(\mathbf{x}_n) - 1 + \xi_n) = 0$ 与 $(C - a_n)\xi_n = 0$。只要 $a_n > 0$ 就统称支持向量；只要 $a_n < C$ 就必定 $\xi_n = 0$。

**完整解答**：

- **样本 A（$a_1 = 0$）**：**不是支持向量**。因 $C - a_1 = 10 > 0$，必有 $\xi_1 = 0$，它位于正确一侧的间隔通道外部（或临界压线），**分类正确**，对模型权重无贡献。
- **样本 B（$a_2 = 3.5 \in (0, 10)$）**：**是自由支持向量**。因 $C - a_2 = 6.5 > 0$，必有 $\xi_2 = 0$；再由 $a_2 > 0$ 得 $t_2 y(\mathbf{x}_2) = 1 - \xi_2 = 1$，它**精确踩在正确一侧的间隔边界超平面上，分类正确**。
- **样本 C（$a_3 = 10 = C, t_3 y(\mathbf{x}_3) = 0.4$）**：**是上界支持向量**。由 $a_3 = 10 > 0$ 得 $t_3 y(\mathbf{x}_3) - 1 + \xi_3 = 0 \implies \xi_3 = 1 - 0.4 = 0.6 \in (0, 1)$。它已经越过间隔边界进入了间隔缓冲区内部，但因为 $t_3 y(\mathbf{x}_3) = 0.4 > 0$，仍在决策超平面 $y=0$ 正确的一侧，**分类依然正确**。
- **样本 D（$a_4 = 10 = C, t_4 y(\mathbf{x}_4) = -0.8$）**：**是上界支持向量**。同理算出 $\xi_4 = 1 - (-0.8) = 1.8 > 1$。因为 $t_4 y(\mathbf{x}_4) < 0$，它已经跨过决策超平面跑到了对面类别的区域里，**被分类错误**。

**易错提醒**：软间隔下千万不要说“$a_n = C$ 的样本全都是被分错的样本”！只有 $\xi_n > 1$ 才是真被分错；当 $0 < \xi_n < 1$ 时乘子同样达到上界 $a_n = C$，但样本只是进了缓冲区，标签符号并没有判错。

</details>

**思考与小练 3（核函数构造与特征映射维度计算）**：在二维输入空间 $\mathbf{x} = [x_1, x_2]^{\mathsf{T}}, \mathbf{z} = [z_1, z_2]^{\mathsf{T}}$ 上定义非齐次二阶多项式核函数 $K(\mathbf{x}, \mathbf{z}) = (1 + \mathbf{x}^{\mathsf{T}}\mathbf{z})^2$。（1）请把 $K(\mathbf{x}, \mathbf{z})$ 完全展开，显式写出它对应的非线性特征映射向量 $\phi(\mathbf{x})$ 的具体分量及特征空间维数；（2）说明为什么判断一个任意二元函数 $K(\mathbf{x}, \mathbf{z})$ 能否作为合法核函数时，要求它在任意有限样本集上生成的 Gram 矩阵 $\mathbf{K}_{nm} = K(\mathbf{x}_n, \mathbf{x}_m)$ 必须是对称半正定矩阵？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第（1）问直接展开 $(1 + x_1 z_1 + x_2 z_2)^2$，把每一项拆成只含 $x$ 的因子乘以完全同构的只含 $z$ 的因子；第（2）问把 $K(\mathbf{x}_n, \mathbf{x}_m) = \phi(\mathbf{x}_n)^{\mathsf{T}}\phi(\mathbf{x}_m)$ 代入任意向量二次型 $\mathbf{c}^{\mathsf{T}}\mathbf{K}\mathbf{c}$ 看正负性。

**完整解答**：

1. **展开求隐式映射 $\phi(\mathbf{x})$**：

$$
(1 + x_1 z_1 + x_2 z_2)^2 = 1 + 2x_1 z_1 + 2x_2 z_2 + x_1^2 z_1^2 + 2x_1 x_2 z_1 z_2 + x_2^2 z_2^2
$$

把系数 $2$ 平均拆给两侧各 $\sqrt{2}$，立刻配成两个 $6$ 维向量的标准内积 $\phi(\mathbf{x})^{\mathsf{T}}\phi(\mathbf{z})$，其中映射向量为：

$$
\phi(\mathbf{x}) = \bigl[ 1,\; \sqrt{2}x_1,\; \sqrt{2}x_2,\; x_1^2,\; \sqrt{2}x_1 x_2,\; x_2^2 \bigr]^{\mathsf{T}} \in \mathbb{R}^6
$$

隐式特征空间维数为 $6$ 维（包含了常数项、一阶线性项、平方项与交叉项，故能轻松拟合二维平面上的任意圆、椭圆、抛物线和双曲线分类边界）。
2. **Gram 矩阵对称半正定的必要性**：若真的存在映射 $\phi$ 使 $K(\mathbf{x}_n, \mathbf{x}_m) = \phi(\mathbf{x}_n)^{\mathsf{T}}\phi(\mathbf{x}_m)$，首先内积满足交换律故 $\mathbf{K}$ 对称；其次对任意实向量 $\mathbf{c} = [c_1, \dots, c_N]^{\mathsf{T}}$：

$$
\mathbf{c}^{\mathsf{T}}\mathbf{K}\mathbf{c} = \sum_{n=1}^N \sum_{m=1}^N c_n c_m \phi(\mathbf{x}_n)^{\mathsf{T}}\phi(\mathbf{x}_m) = \left\lVert \sum_{n=1}^N c_n \phi(\mathbf{x}_n) \right\rVert^2 \ge 0
$$

一旦 $\mathbf{K}$ 不半正定（存在负特征值），不仅不存在对应的实空间内积映射，还会导致 SVM 对偶目标函数 $\tilde{L}(\mathbf{a}) = \mathbf{1}^{\mathsf{T}}\mathbf{a} - \frac{1}{2}\mathbf{a}^{\mathsf{T}}(\mathbf{K} \odot \mathbf{t}\mathbf{t}^{\mathsf{T}})\mathbf{a}$ 丧失凹性（无上界发散到 $+\infty$），优化器直接崩溃。

**易错提醒**：写多项式核的显式映射 $\phi(\mathbf{x})$ 时，一次项和交叉项前面的根号系数 $\sqrt{2}$ 很容易漏写；不带 $\sqrt{2}$ 的话内积出来交叉项系数只有 $1$ 而不是 $2$。

</details>
