---
title: "第十讲 · 支持向量机：最大间隔、拉格朗日对偶、软间隔与核技巧"
description: "从最大几何间隔出发，一步步推导硬间隔原问题、拉格朗日对偶、KKT 互补松弛稀疏性、软间隔 Hinge 损失与高维核技巧，配完整三点手算算例"
date: 2026-08-23
updated: 2026-12-03
tags: ["AI", "数学"]
---

第八讲学感知机时我们留了一个隐患：只要两类点中间有一道缝隙（线性可分），能把它们切开的超平面就有**无穷多个**。感知机只要找着哪怕一条紧贴正类样本鼻尖擦过去的斜线，训练误差变成 $0$ 就立刻收工下班；可测试时新样本只要稍微带一丁点测量抖动，立马越过这条紧贴的边界被判错。

那在无穷多条能分开训练集的超平面里，到底哪一条泛化最稳、最抗干扰？Vapnik 和 Cortes 在 1995 年给出的直觉干净利落：**挑正中间那条把两侧最近样本推得最远、留出最宽“无人安全带”的超平面！** 这就是**支持向量机（Support Vector Machine, SVM）**。这一讲是期末考试必考 10 分以上主观大题的核心章节，我们把原问题怎么立、拉格朗日对偶怎么消元、KKT 条件为什么带来稀疏支持向量、线性不可分怎么写软间隔与 Hinge 损失、非线性怎么靠核技巧升维，连同三点手算例子一并打穿。

---

## 一、从函数间隔、几何间隔到硬间隔原问题

给定线性可分的二分类训练集 $D = \{(x_1, y_1), \dots, (x_N, y_N)\}$，其中 $x_i \in \mathbb{R}^d$，双极性类别标签 $y_i \in \{+1, -1\}$。超平面写为 $w^\top x + b = 0$。

回顾第八讲推好的点面距离公式，样本 $x_i$ 到超平面的无向欧氏距离是 $\frac{\lvert w^\top x_i + b \rvert}{\lVert w \rVert_2}$。巧妙的是，当样本被**正确分类**时，$w^\top x_i + b$ 与真实标签 $y_i \in \{+1, -1\}$ 必定同号！所以不用写绝对值，直接乘上 $y_i$ 就能同时表达“分对了没有”和“离得有多远”：

- **函数间隔（Functional Margin）**：$\hat{\gamma}_i = y_i(w^\top x_i + b)$；
- **几何间隔（Geometric Margin）**：$\gamma_i = \frac{y_i(w^\top x_i + b)}{\lVert w \rVert_2}$。训练集到超平面的最小几何间隔为 $\gamma = \min_{1 \le i \le N} \gamma_i$（两侧平行安全带的总宽度就是 $2\gamma$）。

我们的目标是找到 $(w, b)$ **最大化最小几何间隔 $\gamma$**，即 $\max_{w, b} \gamma\ \text{s.t.}\ \frac{y_i(w^\top x_i + b)}{\lVert w \rVert_2} \ge \gamma\ (\forall i)$。

直接解这个分式非凸约束很别扭，但注意超平面方程有一个**尺度冗余自由度**：把 $(w, b)$ 同时放大 $10$ 倍变成 $(10w, 10b)$，方程 $10w^\top x + 10b = 0$ 代表的是**完全同一条超平面**，几何间隔 $\gamma_i$ 分毫不差，唯独分子函数间隔 $\hat{\gamma}_i$ 跟着放大了 $10$ 倍！既然缩放 $(w,b)$ 不改变超平面位置，我们完全可以人为用缩放锁死这个冗余自由度：**强行规定离超平面最近的那批样本的函数间隔 $\min_i y_i(w^\top x_i + b) = 1$**！

一旦锁死最小函数间隔等于 $1$，最小几何间隔瞬间简化为 $\gamma = \frac{1}{\lVert w \rVert_2}$（两侧两条间隔边界线 $w^\top x + b = +1$ 与 $w^\top x + b = -1$ 之间的安全带总宽度就是 **$\frac{2}{\lVert w \rVert_2}$**）。最大化 $\frac{1}{\lVert w \rVert_2}$ 等价于最小化 $\frac{1}{2}\lVert w \rVert_2^2$（平方消根号，乘 $\frac{1}{2}$ 方便求导），这就得到了**硬间隔 SVM 的凸二次规划（QP）原问题**：

$$
\min_{w, b}\ \frac{1}{2}\lVert w \rVert_2^2 \qquad \text{s.t.}\ \ y_i(w^\top x_i + b) \ge 1,\quad i = 1, 2, \dots, N
$$

凡是恰好踩在两侧间隔边界线上、使不等式取等号 **$y_i(w^\top x_i + b) = 1$** 的那些距离决策面最近的训练样本点，就像千斤顶一样从两侧死死撑住了整条安全带，被称为**支持向量（Support Vectors）**。

---

## 二、拉格朗日对偶推导与 KKT 稀疏性（2025 秋期末简答第 4(1) 题原题）

原问题目标函数严格凸、约束全是线性不等式。为什么要费劲把它转成**拉格朗日对偶问题（Dual Problem）**？有两个决定性好处：一是消去高维变量 $w$ 后对偶问题往往更容易求解；二是**对偶目标和预测公式里样本特征 $x_i$ 只以两两内积 $x_i^\top x_j$ 的形式成对出现**，直接为后面核技巧升到无穷维铺平道路！

下面这四步标准推导在期末考卷上务必要能闭卷一字不差默写出来：

1. **构造拉格朗日函数（注意不等式先移成“$\le 0$”标准型：$1 - y_i(w^\top x_i + b) \le 0$）**：
   为每条不等式约束引入非负拉格朗日乘子 $\alpha_i \ge 0\ (i=1,\dots,N)$：

   $$
   \mathcal{L}(w, b, \alpha) = \frac{1}{2}\lVert w \rVert_2^2 + \sum_{i=1}^{N} \alpha_i \Big[1 - y_i(w^\top x_i + b)\Big]
   $$

   （此时原问题等价于极小极大问题 $\min_{w, b} \max_{\alpha \ge 0} \mathcal{L}(w, b, \alpha)$：因为一旦某点违背约束使括号 $>0$，内层 $\max_{\alpha \ge 0}$ 会取 $\alpha_i \to +\infty$ 罚成无穷大；满足约束时内层取 $\alpha_i = 0$ 还原 $\frac{1}{2}\lVert w \rVert^2$。由凸优化 Slater 条件成立，**强对偶性成立**，可无损交换次序转化为对偶问题 $\max_{\alpha \ge 0} \min_{w, b} \mathcal{L}(w, b, \alpha)$！）
2. **求内层无约束极小 $\min_{w, b} \mathcal{L}(w, b, \alpha)$，分别对 $w$ 和 $b$ 求偏导令其为 $0$**：

   $$
   \nabla_w \mathcal{L} = w - \sum_{i=1}^{N} \alpha_i y_i x_i = \mathbf{0} \implies w = \sum_{i=1}^{N} \alpha_i y_i x_i
   $$

   $$
   \frac{\partial \mathcal{L}}{\partial b} = -\sum_{i=1}^{N} \alpha_i y_i = 0 \implies \sum_{i=1}^{N} \alpha_i y_i = 0
   $$

3. **代回 $\mathcal{L}(w, b, \alpha)$ 彻底消去 $w$ 和 $b$（看准第一项 $\frac{1}{2}$ 与后面 $-1$ 合并出 $-\frac{1}{2}$！）**：

   $$
   \begin{aligned}
   \min_{w, b} \mathcal{L}(w, b, \alpha) &= \frac{1}{2}\left(\sum_{i=1}^N \alpha_i y_i x_i\right)^\top \left(\sum_{j=1}^N \alpha_j y_j x_j\right) + \sum_{i=1}^N \alpha_i - \sum_{i=1}^N \alpha_i y_i \left(\sum_{j=1}^N \alpha_j y_j x_j\right)^\top x_i - b \underbrace{\sum_{i=1}^N \alpha_i y_i}_{= 0} \\
   &= \sum_{i=1}^{N} \alpha_i - \frac{1}{2}\sum_{i=1}^{N}\sum_{j=1}^{N} \alpha_i \alpha_j y_i y_j (x_i^\top x_j)
   \end{aligned}
   $$

4. **写出最终对偶优化问题**：

   $$
   \max_{\alpha}\ \sum_{i=1}^{N} \alpha_i - \frac{1}{2}\sum_{i=1}^{N}\sum_{j=1}^{N} \alpha_i \alpha_j y_i y_j (x_i^\top x_j) \qquad \text{s.t.}\ \ \sum_{i=1}^{N} \alpha_i y_i = 0,\quad \alpha_i \ge 0\ (\forall i)
   $$

   （若写成 $\min_\alpha$ 形式，只需把目标函数整体取反为 $\frac{1}{2}\sum_i\sum_j \alpha_i\alpha_j y_i y_j x_i^\top x_j - \sum_i \alpha_i$，考场看清自己前面写的是 $\max$ 还是 $\min$，千万别把正负号搭反！）

### KKT 条件为什么让解极其稀疏？

强对偶成立时，最优解 $(w^*, b^*, \alpha^*)$ 充要满足 **KKT（Karush-Kuhn-Tucker）条件**，其中最关键的一条叫**互补松弛条件（Complementary Slackness）**：

$$
\alpha_i^* \Big[ 1 - y_i(w^{*\top} x_i + b^*) \Big] = 0, \qquad \forall i = 1, \dots, N
$$

两个数相乘等于 $0$，必居其一：

- 对大后方远离边界的所有普通内部样本，严格满足 $y_i(w^{*\top} x_i + b^*) > 1$（方括号非零），因此**它们的乘子必定严格等于零 $\alpha_i^* = 0$**！哪怕把后方一万个普通样本全删掉重训，超平面纹丝不动！
- 只有当 $\alpha_i^* > 0$ 时，方括号必须等于 $0$，即 **$y_i(w^{*\top} x_i + b^*) = 1$**——该样本精准踩在间隔边界线上，正是**支持向量**！

解出 $\alpha^*$ 后，法向量 $w^* = \sum_{i \in \mathrm{SV}} \alpha_i^* y_i x_i$ 只对寥寥几个支持向量求和；任取一个满足 $\alpha_k^* > 0$ 的支持向量 $(x_k, y_k)$ 代入 $y_k(w^{*\top} x_k + b^*) = 1$（两边乘 $y_k$ 利用 $y_k^2 = 1$），即可算出偏置 $b^* = y_k - w^{*\top} x_k$（数值实现中对所有支持向量算完取平均更稳健）。

### 完整数值手算：经典三点求最大间隔超平面

设二维空间有正类点 $x_1 = (3, 3)^\top\ (y_1 = +1)$、$x_2 = (4, 3)^\top\ (y_2 = +1)$，负类点 $x_3 = (1, 1)^\top\ (y_3 = -1)$。手算硬间隔 SVM 最优解：

1. **列对偶问题并代入等式约束消元**：
   计算内积矩阵：$x_1^\top x_1 = 18,\ x_2^\top x_2 = 25,\ x_3^\top x_3 = 2,\ x_1^\top x_2 = 21,\ x_1^\top x_3 = 6,\ x_2^\top x_3 = 7$。
   等式约束 $\alpha_1 + \alpha_2 - \alpha_3 = 0 \implies \alpha_3 = \alpha_1 + \alpha_2$。
   最小化负对偶目标 $f(\alpha_1, \alpha_2)$：先算 $\lVert \sum \alpha_i y_i x_i \rVert^2 = \lVert \alpha_1(3,3) + \alpha_2(4,3) - (\alpha_1+\alpha_2)(1,1) \rVert^2 = \lVert (2\alpha_1 + 3\alpha_2,\ 2\alpha_1 + 2\alpha_2) \rVert^2 = (2\alpha_1 + 3\alpha_2)^2 + (2\alpha_1 + 2\alpha_2)^2 = 8\alpha_1^2 + 20\alpha_1\alpha_2 + 13\alpha_2^2$；减去 $\sum \alpha_i = 2\alpha_1 + 2\alpha_2$ 得：

   $$
   \min_{\alpha_1, \alpha_2 \ge 0} f(\alpha_1, \alpha_2) = \frac{1}{2}(8\alpha_1^2 + 20\alpha_1\alpha_2 + 13\alpha_2^2) - 2\alpha_1 - 2\alpha_2 = 4\alpha_1^2 + 10\alpha_1\alpha_2 + \frac{13}{2}\alpha_2^2 - 2\alpha_1 - 2\alpha_2
   $$

2. **求无约束驻点并检查非负边界（新手头号踩坑点！）**：
   令偏导为 $0$：$8\alpha_1 + 10\alpha_2 = 2$ 且 $10\alpha_1 + 13\alpha_2 = 2$，联立解得 $\alpha_1 = 1.5,\ \alpha_2 = -1 < 0$——**违反了 $\alpha_2 \ge 0$ 约束**！说明真正极小点卡在边界上。分别查两条边界：
   - 若 $\alpha_1 = 0$：$f(0, \alpha_2) = \frac{13}{2}\alpha_2^2 - 2\alpha_2$，在 $\alpha_2 = \frac{2}{13}$ 取极小值 $-\frac{2}{13} \approx -0.154$；
   - 若 $\alpha_2 = 0$：$f(\alpha_1, 0) = 4\alpha_1^2 - 2\alpha_1$，在 $\alpha_1 = \frac{1}{4} = 0.25$ 取极小值 **$-\frac{1}{4} = -0.25$**（更小！）。
   故对偶最优解为 **$\alpha^* = (0.25,\ 0,\ 0.25)^\top$**！支持向量是 **$x_1=(3,3)^\top$ 和 $x_3=(1,1)^\top$**（后方的 $x_2=(4,3)^\top$ 乘子为 $0$，不起任何作用）。
3. **回代求 $w^*, b^*$ 与几何间隔**：
   - $w^* = 0.25 \times (+1)(3,3)^\top + 0 + 0.25 \times (-1)(1,1)^\top = (0.5,\ 0.5)^\top$；
   - 取支持向量 $x_1$：$b^* = y_1 - w^{*\top} x_1 = 1 - (0.5\times 3 + 0.5\times 3) = -2$；
   - 最优超平面方程为 $0.5x_1 + 0.5x_2 - 2 = 0$（即 $x_1 + x_2 - 4 = 0$），单侧几何间隔 $\gamma = \frac{1}{\lVert w^* \rVert_2} = \frac{1}{\sqrt{0.5}} = \sqrt{2}$（总间隔宽度 $2\sqrt{2}$）。

---

## 三、线性不可分：软间隔、松弛变量与 Hinge 损失（2025 秋期末简答第 4(2) 题原题）

现实数据总混着几个标错的噪点或局部交叠，硬间隔连一个可行解都找不到（或者被一个贴脸噪声点把间隔挤成头发丝发生严重过拟合）。

**软间隔（Soft-Margin）SVM** 给每个样本配一个非负**松弛变量（Slack Variable）$\xi_i \ge 0$**，允许它越过间隔边界“欠账”，同时在目标函数里按正则惩罚系数 $C > 0$ 收罚款：

$$
\min_{w, b, \xi}\ \frac{1}{2}\lVert w \rVert_2^2 + C \sum_{i=1}^{N} \xi_i \qquad \text{s.t.}\ \ y_i(w^\top x_i + b) \ge 1 - \xi_i,\quad \xi_i \ge 0\ (\forall i)
$$

**怎么把它改写成无约束 Hinge Loss（合页损失）形式？** 看两条不等式：$\xi_i \ge 1 - y_i(w^\top x_i + b)$ 且 $\xi_i \ge 0$。因为目标函数以正系数 $C > 0$ 最小化 $\xi_i$，最优时 $\xi_i$ 必定刚好卡在两个下界的最大值上，即 **$\xi_i^* = \max\big(0,\ 1 - y_i(w^\top x_i + b)\big)$**！直接代回目标函数，就得到了期末直接考默写的 **Hinge 损失正则化目标函数**：

$$
\min_{w, b}\ \frac{1}{2}\lVert w \rVert_2^2 + C \sum_{i=1}^{N} \max\Big(0,\ 1 - y_i(w^\top x_i + b)\Big)
$$

（惩罚系数 $C$ 的作用：$C \to +\infty$ 对违背零容忍，退化回硬间隔，易过拟合；$C$ 越小越宽容少量误分，追求更宽的整体间隔。）

对软间隔原问题做同样的拉格朗日求导（设 $\xi_i \ge 0$ 的乘子为 $\mu_i \ge 0$，对 $\xi_i$ 求偏导得 $C - \alpha_i - \mu_i = 0 \implies \alpha_i = C - \mu_i \le C$），神奇的一幕发生了：**软间隔对偶问题的目标函数跟硬间隔一模一样，仅仅只是给 $\alpha_i$ 多套了一个上界封顶 $C$（盒约束 $0 \le \alpha_i \le C$）**！结合互补松弛 $\alpha_i(1 - \xi_i - y_i f(x_i)) = 0$ 与 $(C - \alpha_i)\xi_i = 0$，三类乘子取值精准对应样本几何位置：

- **$\alpha_i = 0$**：普通内部样本，$y_i f(x_i) \ge 1, \xi_i = 0$，对模型无贡献；
- **$0 < \alpha_i < C$**：因为 $\mu_i = C - \alpha_i > 0 \implies \xi_i = 0$，**精准踩在间隔边界线 $y_i f(x_i) = 1$ 上的自由支持向量**（求 $b^*$ 时**只能选这类 $0 < \alpha_i < C$ 的点**代公式！）；
- **$\alpha_i = C$**：越过间隔边界的受界支持向量（$\xi_i > 0$：若 $0 < \xi_i < 1$ 则仍在间隔内分对一侧；若 $\xi_i = 1$ 压在决策超平面上；若 $\xi_i > 1$ 则跨过决策面**被误分类**）。

---

## 四、核技巧（Kernel Trick）与 SMO 求解思想

如果两类点像同心圆环（内圈正类、外圈负类）那样彻底非线性不可分，软间隔加再多松弛也救不回来。SVM 的杀手锏是**核技巧（Kernel Trick）**（2025 秋期末简答第 5(7) 题原题）：

1. **核心原理**：引入非线性映射 $\phi: \mathbb{R}^d \to \mathcal{H}$ 把原始低维线性不可分样本映射到高维（甚至无穷维希尔伯特）特征空间 $\mathcal{H}$，在高维空间里用线性超平面 $w^\top \phi(x) + b = 0$ 将其切开（等价于原低维空间的复杂非线性曲面）。
2. **为什么不会维度爆炸**：看前面推出来的对偶目标和预测式 $f(x) = \sum_i \alpha_i y_i \langle \phi(x_i), \phi(x) \rangle + b$，我们从头到尾根本不需要把高维向量 $\phi(x)$ 显式造出来，只需要算两两高维内积！定义一个低维输入直接可算的**核函数 $K(x_i, x_j) = \langle \phi(x_i), \phi(x_j) \rangle$** 替换掉对偶式里的 $x_i^\top x_j$，就能以 $O(d)$ 的低维计算开销隐式完成高维乃至无穷维空间的最大间隔分类！

看一个眼见为实的例子：在二维空间算二次齐次多项式核 $K(x, z) = (x^\top z)^2 = (x_1 z_1 + x_2 z_2)^2 = x_1^2 z_1^2 + 2 x_1 x_2 z_1 z_2 + x_2^2 z_2^2$，它精确等于三维映射 $\phi(x) = (x_1^2,\ \sqrt{2}x_1 x_2,\ x_2^2)^\top$ 的标准内积！而最常用的**高斯径向基核（RBF Kernel）**：

$$
K(x, z) = \exp\!\left(-\frac{\lVert x - z \rVert_2^2}{2\sigma^2}\right) = e^{-\frac{\lVert x \rVert^2}{2\sigma^2}} e^{-\frac{\lVert z \rVert^2}{2\sigma^2}} \sum_{n=0}^{\infty} \frac{(x^\top z)^n}{\sigma^{2n} n!}
$$

因为指数泰勒展开有无穷多项 $(x^\top z)^n$，**RBF 核隐式对应着一个无穷维特征空间**！（一个对称函数 $K(x,z)$ 能充当合法内积核函数的充要条件是 **Mercer 定理**：对任意有限样本集，其核矩阵 Gram Matrix $G_{ij} = K(x_i, x_j)$ 恒为**半正定矩阵**。）

最后，当样本量 $N$ 上万时，怎么快速解对偶 QP？John Platt 提出的 **SMO（Sequential Minimal Optimization，序列最小优化）** 抓住了坐标上升法的精髓：如果每次只放开 1 个变量 $\alpha_i$ 固定其余变量，由于等式约束 $\alpha_i y_i = -\sum_{k \ne i} \alpha_k y_k$ 直接把 $\alpha_i$ 锁死了，一步都动不了！所以 **SMO 每次挑一对变量 $(\alpha_i, \alpha_j)$ 同时优化、固定其余 $N-2$ 个变量**：利用 $\alpha_i y_i + \alpha_j y_j = \text{const}$ 把 $\alpha_j$ 用 $\alpha_i$ 代掉，子问题瞬间退化为带上下界裁剪的**一元二次函数求顶点**，一行闭式公式就能完成单步极速更新！

---

## 五、实战引导题

**思考与小练 1**：在一维实轴上有两个正类点 $x_1 = -2, x_2 = +2$（$y_1 = y_2 = +1$）和一个夹在正中间的负类点 $x_3 = 0$（$y_3 = -1$），显然一维线性不可分。现采用特征映射 $\phi(x) = (x,\ x^2)^\top$（对应多项式核），请写出三个点在二维特征空间的新坐标，直接观察或手算高维空间中的硬间隔最大间隔超平面方程，并还原出它在原一维实轴上的两个非线性分类边界点。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：算出新坐标 $(-2, 4), (2, 4)$ 为正类，$(0, 0)$ 为负类，在二维 $(u, v)$ 平面画图一眼就能看到水平中垂线 $v = 2$！

**完整解答**：

1. **高维坐标**：$\phi(x_1) = (-2, 4)^\top\ (+1)$，$\phi(x_2) = (2, 4)^\top\ (+1)$，$\phi(x_3) = (0, 0)^\top\ (-1)$。
2. **求最大间隔超平面**：在二维 $(u, v)$ 平面中，负类在原点 $v = 0$，两个正类对称处于高度 $v = 4$ 的水平线上。最大间隔直线必为水平平分线 $v - 2 = 0$！规范化使支持向量处函数间隔为 $1$：即令 $w^\top \phi(x) + b = \frac{1}{2}v - 1 = 0$（验证：$v=4$ 时得 $+1$，$v=0$ 时得 $-1$，$w = [0,\ 0.5]^\top$ 模长最小，全部三点都是支持向量，几何间隔 $\gamma = \frac{1}{0.5} = 2$）。
3. **还原回一维原空间**：将 $v = x^2$ 代回 $\frac{1}{2}x^2 - 1 = 0 \implies x^2 = 2 \implies x = \pm\sqrt{2}$。即当 $\lvert x \rvert > \sqrt{2}$ 时判为 $+1$，$\lvert x \rvert < \sqrt{2}$ 时判为 $-1$，用高维水平线完美实现了原空间的区间外部/内部分类！

</details>

**思考与小练 2**：软间隔 SVM 对偶问题解出某 5 个样本的最优乘子分别为：$\alpha_1 = 0,\ \alpha_2 = 0.4,\ \alpha_3 = 1.0,\ \alpha_4 = 1.0,\ \alpha_5 = 0$，其中惩罚常数设定为 $C = 1.0$。已知它们对应的真实函数间隔 $y_i(w^{*\top} x_i + b^*)$ 分别为：$x_1: 2.3$，$x_2: 1.0$，$x_3: 0.6$，$x_4: -0.5$，$x_5: 1.0$。
（1）指出哪些样本是支持向量？在计算偏置 $b^*$ 时应该选用哪一个样本？
（2）写出全部 5 个样本的松弛变量 $\xi_1^*, \dots, \xi_5^*$ 的精确值，并指出哪几个样本被当前模型分类错误。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：支持向量定义为 $\alpha_i^* > 0$ 的样本；求 $b^*$ 必须选严格满足 $0 < \alpha_i^* < C$ 的自由支持向量；松弛变量套 $\xi_i^* = \max(0, 1 - y_i f(x_i))$，误分类充要条件是 $y_i f(x_i) < 0 \iff \xi_i^* > 1$！

**完整解答**：

1. **支持向量与 $b^*$ 选择**：
   - 支持向量是所有满足 $\alpha_i^* > 0$ 的样本，即 **$x_2, x_3, x_4$**（注意 $x_5$ 虽然碰巧踩在间隔边界 $y_5 f(x_5)=1.0$ 上，但它的 $\alpha_5 = 0$ 没有出力支撑超平面，不属于严格代数意义上的支持向量）；
   - 求 $b^*$ 必须选满足 $0 < \alpha_i^* < C = 1.0$（此时必有 $\xi_i^* = 0$ 且 $y_i f(x_i) = 1$）的样本，即只选 **$x_2$**！
2. **松弛变量与误分类判定**：
   由 $\xi_i^* = \max\big(0, 1 - y_i(w^{*\top} x_i + b^*)\big)$ 逐个算出：
   - $\xi_1^* = \max(0, 1 - 2.3) = 0$；
   - $\xi_2^* = \max(0, 1 - 1.0) = 0$；
   - $\xi_3^* = \max(0, 1 - 0.6) = 0.4$（注意 $0.4 < 1$，说明 $y_3 f(x_3) = +0.6 > 0$，$x_3$ 虽然闯进了间隔带内，但**仍然被正确分类**！）；
   - $\xi_4^* = \max(0, 1 - (-0.5)) = 1.5 > 1$（$y_4 f(x_4) = -0.5 < 0$，跨过了决策面）；
   - $\xi_5^* = \max(0, 1 - 1.0) = 0$。
   只有 **$x_4$** 一个样本被分类错误！

**易错提醒**：考试选择题最爱挖坑问“$\xi_i > 0$ 的样本都是被分类错误的样本吗？”——错！$0 < \xi_i < 1$ 只是进入了间隔带但仍在正确一侧，只有 **$\xi_i > 1$** 才是真正分错（$\xi_i = 1$ 压在分界面上）。

</details>

**思考与小练 3**：对比使用高斯 RBF 核 $K(x, z) = \exp(-\gamma \lVert x - z \rVert_2^2)$（其中带宽参数 $\gamma = \frac{1}{2\sigma^2} > 0$）时的两个极端情况：若把 $\gamma$ 调得极大（例如 $\gamma = 1000$，即核宽 $\sigma \to 0$），训练误差和测试集泛化表现会变成什么样？为什么？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：看看当 $\gamma \to +\infty$ 时，对于任意两个不重合的样本 $x_i \ne x_j$，$K(x_i, x_j)$ 趋近于多少，核矩阵 $G$ 变成了什么特殊矩阵？

**完整解答**：

当 $\gamma \to +\infty$（$\sigma \to 0$）时：

- 对同一自身样本 $x_i = x_j$，$K(x_i, x_i) = e^0 = 1$；
- 对任意两个不同样本 $x_i \ne x_j$，$\lVert x_i - x_j \rVert^2 > 0 \implies K(x_i, x_j) = e^{-\gamma \lVert x_i - x_j \rVert^2} \to 0$！
- 核矩阵 $G \to I_N$（单位矩阵），意味着每个训练样本只跟自己极小邻域内的点有内积响应，所有训练样本几乎全都变成互不相干的孤立支持向量，绕着每个正类训练点画出一个针尖大小的小孤岛。
- 结果是：**训练集准确率高达 $100\%$（训练误差为 $0$）**，但对于稍微偏离训练点一丁点的新测试样本 $x^*$，所有 $K(x_i, x^*) \approx 0$，判别式退化为只剩常数偏置 $\mathrm{sign}(b^*)$（全判成多数类），发生**极端过拟合**！反之若 $\gamma \to 0^+$，核函数展平趋于线性，容易欠拟合。

</details>
