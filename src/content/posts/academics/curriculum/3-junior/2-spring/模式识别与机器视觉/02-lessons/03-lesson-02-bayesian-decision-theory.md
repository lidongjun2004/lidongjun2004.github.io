---
title: "第二讲 · 贝叶斯决策理论与正态判别几何"
description: "从逆向因果推理困境引出贝叶斯最小错误率与最小风险决策，推导似然比阈值移动规律，并拆解多元正态分布在三类协方差结构下的决策边界退化几何"
date: 2026-08-22
updated: 2026-12-03
tags: ["数学", "AI"]
---

假设你在医院化验室拿到一份血液样本，测出某项细胞形态指标 $x = 0.65$。现在要判断这位受检者属于健康人群 $\omega_1$ 还是白血病患者 $\omega_2$。即便健康人和患者这两类群体的统计规律完全已知，在 $x = 0.65$ 这个读数上，既有可能是健康人偶尔出现的偏高波动，也有可能是早期患者的典型读数——两类分布存在重叠，谁也做不到 $100\%$ 不犯错。

既然只要下判断就有可能判错，什么样的分类规则才算数学意义上的“最优”？这正是**贝叶斯决策理论**解决的问题：**当各类别的先验概率与类条件概率密度完全已知时，如何给出使总错误率最小、或者使期望损失（风险）最小的理论最优决策边界**。

![类条件密度经过贝叶斯公式转化为后验概率](/images/pattern-recognition-vision/bayes-density-and-posterior.png)

---

## 一、因果倒置困境与贝叶斯公式

在动手算概率之前，先把四个极易混符号的概率量摆在桌面上对比清楚（设共有 $c$ 个互斥完备的类别 $\omega_1, \omega_2, \dots, \omega_c$）：

1. **先验概率 $P(\omega_i)$**：还没看到具体样本特征 $\mathbf{x}$ 之前，自然界或历史统计中第 $i$ 类本身出现的占比，满足 $P(\omega_i) \ge 0$ 且 $\sum_{i=1}^c P(\omega_i) = 1$。比如普通门诊体检人群中健康占 $0.9$、患病占 $0.1$。
2. **类条件概率密度 $p(\mathbf{x} \mid \omega_i)$**：**已知样本属于类别 $\omega_i$ 的前提下**，其特征向量落在 $\mathbf{x}$ 附近的概率密度（方向是“因 $\omega_i \to$ 果 $\mathbf{x}$”）。这很容易统计：去血液科找 1000 名确诊患者的化验单画直方图，就能刻画 $p(\mathbf{x} \mid \omega_2)$。
3. **后验概率 $P(\omega_i \mid \mathbf{x})$**：**已经观测到具体特征 $\mathbf{x}$ 之后**，该样本真正属于类别 $\omega_i$ 的概率（方向是“果 $\mathbf{x} \to$ 因 $\omega_i$”）。这才是分类器做判决时真正需要的依据。
4. **总体概率密度（证据因子）$p(\mathbf{x})$**：不分任何类别，所有样本混在一起时特征 $\mathbf{x}$ 出现的边缘密度，由全概率公式给出：

$$
p(\mathbf{x}) = \sum_{j=1}^c p(\mathbf{x} \mid \omega_j) P(\omega_j)
$$

矛盾就在这里：我们手头容易收集统计的是正向生成密度 $p(\mathbf{x} \mid \omega_i)$，但判别分类急需的是逆向推断概率 $P(\omega_i \mid \mathbf{x})$。连接这两端唯一严密的桥梁，就是**贝叶斯公式**：

$$
P(\omega_i \mid \mathbf{x}) = \frac{p(\mathbf{x} \mid \omega_i) P(\omega_i)}{p(\mathbf{x})} = \frac{p(\mathbf{x} \mid \omega_i) P(\omega_i)}{\sum_{j=1}^c p(\mathbf{x} \mid \omega_j) P(\omega_j)}
$$

观察公式右边的分子 $p(\mathbf{x} \mid \omega_i) P(\omega_i)$：后验概率绝不只看“这个特征更像哪一类”（类条件似然 $p(\mathbf{x} \mid \omega_i)$），还要乘上“这一类在人群中本来有多常见”（先验 $P(\omega_i)$）。分母 $p(\mathbf{x})$ 对所有类别 $i = 1, \dots, c$ 都是同一个归一化常数，只负责保证 $\sum_{i=1}^c P(\omega_i \mid \mathbf{x}) = 1$。

---

## 二、最小错误率贝叶斯决策

### 1. 四种等价判决形式

如果每一次判错的后果一样严重，我们的目标自然是让判错概率尽可能小。看到特征 $\mathbf{x}$ 后，若把它判为 $\omega_i$，判对的概率就是 $P(\omega_i \mid \mathbf{x})$，判错的条件错误率就是 $P(e \mid \mathbf{x}) = 1 - P(\omega_i \mid \mathbf{x})$。要让条件错误率最小，当然应该直接挑后验概率最大的那一类！

在多分类（$c$ 类）下，最小错误率规则写作：若 $P(\omega_k \mid \mathbf{x}) = \max_{i=1,\dots,c} P(\omega_i \mid \mathbf{x})$，则判 $\mathbf{x} \in \omega_k$。落到期末最常考的**二分类问题**（$\omega_1$ 对 $\omega_2$）上，把等式两边同乘正数或取对数，可以写出四种完全等价、各有实战用途的判别写法：

- **形式一（直接比后验）**：若 $P(\omega_1 \mid \mathbf{x}) > P(\omega_2 \mid \mathbf{x})$，判 $\mathbf{x} \in \omega_1$；反之判 $\omega_2$。
- **形式二（省去分母比分子）**：因 $p(\mathbf{x}) > 0$ 对两类相同，直接比较 $p(\mathbf{x} \mid \omega_1) P(\omega_1) \gtrless p(\mathbf{x} \mid \omega_2) P(\omega_2)$，做计算题时如果题目没问后验具体数值，这一步能少做一次除法。
- **形式三（似然比阈值形式，考选择判断利器）**：把与样本 $\mathbf{x}$ 有关的项移到左边，与样本无关的先验移到右边，定义**似然比** $l(\mathbf{x})$ 与先验阈值 $\tau$：

$$
l(\mathbf{x}) = \frac{p(\mathbf{x} \mid \omega_1)}{p(\mathbf{x} \mid \omega_2)} \gtrless \frac{P(\omega_2)}{P(\omega_1)} = \tau
$$

大于阈值判 $\omega_1$，小于阈值判 $\omega_2$。

- **形式四（对数判别函数形式，多元正态推导必备）**：高维特征做连乘时概率值极小容易浮点数下溢，且指数族分布取对数能消掉 $\exp(\cdot)$，故定义 $g_i(\mathbf{x}) = \ln p(\mathbf{x} \mid \omega_i) + \ln P(\omega_i)$，或对数似然比 $h(\mathbf{x}) = \ln p(\mathbf{x} \mid \omega_1) - \ln p(\mathbf{x} \mid \omega_2) \gtrless \ln \frac{P(\omega_2)}{P(\omega_1)}$。

### 2. 平均错误率积分与先验移动规律（2026 春真题考点）

为什么逐点选最大后验就能保证全局总错误率最低？设任意一条决策规则把特征空间切成了两个区域 $\mathcal{R}_1$（凡落入此区一律判 $\omega_1$）和 $\mathcal{R}_2$（凡落入此区一律判 $\omega_2$）。那么犯错只有两种互斥路径：本来是 $\omega_1$ 却落进了 $\mathcal{R}_2$，或者本来是 $\omega_2$ 却落进了 $\mathcal{R}_1$。全局平均错误率 $P(e)$ 精确等于两块积分之和：

$$
P(e) = P(\mathbf{x} \in \mathcal{R}_2, \omega_1) + P(\mathbf{x} \in \mathcal{R}_1, \omega_2) = \int_{\mathcal{R}_2} p(\mathbf{x} \mid \omega_1) P(\omega_1)\,\mathrm{d}\mathbf{x} + \int_{\mathcal{R}_1} p(\mathbf{x} \mid \omega_2) P(\omega_2)\,\mathrm{d}\mathbf{x}
$$

利用 $\int_{\mathcal{R}_1 \cup \mathcal{R}_2} p(\mathbf{x} \mid \omega_1) P(\omega_1)\,\mathrm{d}\mathbf{x} = P(\omega_1)$，把第一项拆写成 $P(\omega_1) - \int_{\mathcal{R}_1} p(\mathbf{x} \mid \omega_1) P(\omega_1)\,\mathrm{d}\mathbf{x}$，合并到同一个积分区域 $\mathcal{R}_1$ 上：

$$
P(e) = P(\omega_1) + \int_{\mathcal{R}_1} \bigl[ p(\mathbf{x} \mid \omega_2) P(\omega_2) - p(\mathbf{x} \mid \omega_1) P(\omega_1) \bigr]\,\mathrm{d}\mathbf{x}
$$

看清方括号里的被积函数：$P(\omega_1)$ 是固定常数，要想让 $P(e)$ 最小，我们必须且只需把**所有令方括号为负**（即 $p(\mathbf{x} \mid \omega_1) P(\omega_1) > p(\mathbf{x} \mid \omega_2) P(\omega_2)$）的 $\mathbf{x}$ 全都收进 $\mathcal{R}_1$，把所有令方括号为正的 $\mathbf{x}$ 全都踢出 $\mathcal{R}_1$（归入 $\mathcal{R}_2$）！这从积分层面严格证明了最小错误率贝叶斯决策是理论上错误率的下确界（称为**一致最优决策**）。

由此立刻能看懂 **2026 春期末选择题第 1 题**的边界移动规律：设一维两类正态分布均值 $\mu_1 < \mu_2$。

- 当先验相等 $P(\omega_1) = P(\omega_2) = 0.5$ 时，似然比阈值 $\tau = \frac{P(\omega_2)}{P(\omega_1)} = 1$，决策点 $x^*$ 恰好落在两条类条件密度曲线 $p(x \mid \omega_1) = p(x \mid \omega_2)$ 的交点处；
- 当先验变为 $P(\omega_1) > P(\omega_2)$ 时，曲线 $p(x \mid \omega_1) P(\omega_1)$ 被整体向上拉高，$p(x \mid \omega_2) P(\omega_2)$ 被整体压低，似然比阈值 $\tau = \frac{P(\omega_2)}{P(\omega_1)} < 1$。原本在交点右侧一点、略微偏向 $\omega_2$ 的样本现在也会满足 $l(x) > \tau$ 而改判为 $\omega_1$。**决策分界点向先验较小的类别 $\omega_2$ 一侧推移，让先验更大的类别 $\omega_1$ 占据更宽的判决区域**。

---

## 三、最小风险贝叶斯决策与白血病反转算例

### 1. 为什么最小错误率在医疗、安检场景会闯祸

我们算一道具体数字题：某局部细胞分类中，正常细胞 $\omega_1$ 先验 $P(\omega_1) = 0.9$，异常白血病细胞 $\omega_2$ 先验 $P(\omega_2) = 0.1$。现测得某待检细胞特征 $x$，查表知 $p(x \mid \omega_1) = 0.2$，$p(x \mid \omega_2) = 0.4$。

先按贝叶斯公式算出总体密度与两类后验概率：

$$
p(x) = 0.2 \times 0.9 + 0.4 \times 0.1 = 0.18 + 0.04 = 0.22
$$

$$
P(\omega_1 \mid x) = \frac{0.18}{0.22} \approx 0.818, \qquad P(\omega_2 \mid x) = \frac{0.04}{0.22} \approx 0.182
$$

如果死守最小错误率准则，因为 $0.818 > 0.182$，系统会毫不犹豫地盖章：“正常细胞，放行回家”。但仔细想一想：这个细胞已经有 $18.2\%$ 的概率是白血病！把健康人误判成疑似患者（误诊），代价无非是多做一次穿刺复检；可把真正的白血病患者放回家（漏诊），代价却是延误救治危及生命。两种错误代价天差地别时，不能只数犯错次数，必须算**期望损失（风险）**。

### 2. 损失矩阵、条件风险与最小风险规则

设真实状态有 $c$ 个类别 $\{\omega_1, \dots, \omega_c\}$，分类器可采取的决策动作有 $a$ 种 $\{\alpha_1, \dots, \alpha_a\}$（注意动作数 $a$ 可以大于类别数 $c$，例如多设一个动作 $\alpha_{c+1}$ 表示“拒识/送人工复检”）。由领域专家事先给定**损失函数（决策风险表）** $\lambda(\alpha_i \mid \omega_j)$（简记为 $\lambda_{ij}$），表示**真实类别本来是 $\omega_j$、分类器却下达了决策 $\alpha_i$ 时付出的代价**。

当观测到样本 $\mathbf{x}$ 时，我们不知道它的真实类别，但知道它属于各真实类别 $\omega_j$ 的后验概率是 $P(\omega_j \mid \mathbf{x})$。于是，若此刻采取动作 $\alpha_i$，所承受的平均期望损失称为**条件风险（Conditional Risk）**：

$$
R(\alpha_i \mid \mathbf{x}) = \sum_{j=1}^c \lambda(\alpha_i \mid \omega_j) P(\omega_j \mid \mathbf{x}), \qquad i = 1, 2, \dots, a
$$

全局期望风险为 $R = \int R(\alpha(\mathbf{x}) \mid \mathbf{x}) p(\mathbf{x})\,\mathrm{d}\mathbf{x}$。由于 $p(\mathbf{x}) \ge 0$，只要在每一个点 $\mathbf{x}$ 上都挑选**条件风险最小**（注意这里是 $\min$，千万别顺手写成 $\max$！）的动作，全局总风险就达到最小：

$$
\alpha^*(\mathbf{x}) = \arg\min_{i \in \{1,\dots,a\}} R(\alpha_i \mid \mathbf{x})
$$

### 3. 白血病算例续：最小风险下的判决反转

回到刚才的白血病细胞（$P(\omega_1 \mid x) = 0.818$，$P(\omega_2 \mid x) = 0.182$）。设医疗专家给出如下 $2 \times 2$ 损失表（$\alpha_1$ 为判正常，$\alpha_2$ 为判异常）：

| 决策动作 \ 真实状态 | 正常 $\omega_1$ | 异常 $\omega_2$ |
| --- | --- | --- |
| 判正常 $\alpha_1$ | $\lambda_{11} = 0$（判对无损） | $\lambda_{12} = 6$（漏诊重罚） |
| 判异常 $\alpha_2$ | $\lambda_{21} = 1$（误诊复查） | $\lambda_{22} = 0$（判对无损） |

严格按“**一算后验、二算各动作条件风险、三比大小取最小**”的固定三步走：

$$
R(\alpha_1 \mid x) = \lambda_{11} P(\omega_1 \mid x) + \lambda_{12} P(\omega_2 \mid x) = 0 \times 0.818 + 6 \times 0.182 = 1.092
$$

$$
R(\alpha_2 \mid x) = \lambda_{21} P(\omega_1 \mid x) + \lambda_{22} P(\omega_2 \mid x) = 1 \times 0.818 + 0 \times 0.182 = 0.818
$$

比较可得 $R(\alpha_2 \mid x) = 0.818 < R(\alpha_1 \mid x) = 1.092$，因此最优决策反转为 $\alpha_2$（**判为异常细胞**）！漏诊代价是误诊的 $6$ 倍，哪怕患病后验只有 $18.2\%$，报异常做复查的期望损失仍然比直接放行低。

### 4. 二分类最小风险似然比与 0-1 损失退化

对一般二分类最小风险问题（通常判对损失小于判错损失，即 $\lambda_{12} > \lambda_{22}$ 且 $\lambda_{21} > \lambda_{11}$），什么时候判 $\alpha_1$（归属 $\omega_1$）？列出不等式 $R(\alpha_1 \mid \mathbf{x}) < R(\alpha_2 \mid \mathbf{x})$：

$$
\lambda_{11} P(\omega_1 \mid \mathbf{x}) + \lambda_{12} P(\omega_2 \mid \mathbf{x}) < \lambda_{21} P(\omega_1 \mid \mathbf{x}) + \lambda_{22} P(\omega_2 \mid \mathbf{x})
$$

移项合并同类后验，再两边同乘 $p(\mathbf{x}) > 0$ 换回先验乘类条件密度：

$$
(\lambda_{21} - \lambda_{11}) p(\mathbf{x} \mid \omega_1) P(\omega_1) > (\lambda_{12} - \lambda_{22}) p(\mathbf{x} \mid \omega_2) P(\omega_2)
$$

整理成似然比形式，就得到**最小风险似然比判决规则**：

$$
l(\mathbf{x}) = \frac{p(\mathbf{x} \mid \omega_1)}{p(\mathbf{x} \mid \omega_2)} \gtrless \frac{P(\omega_2)}{P(\omega_1)} \cdot \frac{\lambda_{12} - \lambda_{22}}{\lambda_{21} - \lambda_{11}}
$$

对照最小错误率的阈值 $\frac{P(\omega_2)}{P(\omega_1)}$，最小风险只是在右边多乘了一个损失差之比 $\frac{\lambda_{12} - \lambda_{22}}{\lambda_{21} - \lambda_{11}}$：

- 如果漏掉 $\omega_2$ 的代价 $\lambda_{12}$ 暴涨，右边阈值变大，判 $\omega_1$ 变得更苛刻，**分界线向 $\omega_1$ 一侧挤压，扩大高危类 $\omega_2$ 的判决领地**（2026 春解答第 1 题核心结论）；
- 特例检验（**0-1 损失函数**）：若规定所有判对损失 $\lambda_{ii} = 0$，所有判错损失一律 $\lambda_{ij} = 1\ (i \ne j)$，那么多分类下的条件风险直接化简为：

$$
R(\alpha_i \mid \mathbf{x}) = \sum_{j \ne i} 1 \cdot P(\omega_j \mid \mathbf{x}) = 1 - P(\omega_i \mid \mathbf{x}) = P(e \mid \mathbf{x})
$$

最小化条件风险 $1 - P(\omega_i \mid \mathbf{x})$ 完全等价于最大化后验概率 $P(\omega_i \mid \mathbf{x})$！这说明**最小错误率贝叶斯决策正是最小风险贝叶斯决策在 0-1 损失函数下的特例**。

---

## 四、多元正态分布下的判别函数与三类退化几何

理论规则有了，实际工程中最常用的类条件密度模型是 **$d$ 维多元正态（高斯）分布** $p(\mathbf{x} \mid \omega_i) \sim \mathcal{N}(\boldsymbol{\mu}_i, \boldsymbol{\Sigma}_i)$：

$$
p(\mathbf{x} \mid \omega_i) = \frac{1}{(2\pi)^{d/2} \lvert \boldsymbol{\Sigma}_i \rvert^{1/2}} \exp\left[ -\frac{1}{2}(\mathbf{x} - \boldsymbol{\mu}_i)^{\mathsf{T}} \boldsymbol{\Sigma}_i^{-1} (\mathbf{x} - \boldsymbol{\mu}_i) \right]
$$

先把指数里那串核心二次型拆清楚：

- $\boldsymbol{\mu}_i \in \mathbb{R}^d$ 是第 $i$ 类点云的**均值中心**；
- $\boldsymbol{\Sigma}_i = E[(\mathbf{x} - \boldsymbol{\mu}_i)(\mathbf{x} - \boldsymbol{\mu}_i)^{\mathsf{T}}] \in \mathbb{R}^{d \times d}$ 是对称正定的**协方差矩阵**（包含 $d(d+1)/2$ 个独立参数）。对角线元素 $\sigma_{kk}$ 是第 $k$ 维特征的方差，决定点云沿各轴的胖瘦；非对角线元素 $\sigma_{kl}$ 是两维特征之间的协方差，一旦非零，等密度面就会倾斜旋转；
- 二次型平方根 $d_M(\mathbf{x}, \boldsymbol{\mu}_i) = \sqrt{(\mathbf{x} - \boldsymbol{\mu}_i)^{\mathsf{T}} \boldsymbol{\Sigma}_i^{-1} (\mathbf{x} - \boldsymbol{\mu}_i)}$ 叫做 $\mathbf{x}$ 到 $\boldsymbol{\mu}_i$ 的**马氏距离（Mahalanobis Distance）**。欧氏距离把所有方向同等对待（等距面是圆球），而马氏距离先用 $\boldsymbol{\Sigma}_i^{-1}$ 把方差大的方向按比例压缩、消去相关性旋转，所以多元正态的**等密度轨迹是马氏距离为常数的超椭球面**，椭球主轴方向就是 $\boldsymbol{\Sigma}_i$ 的特征向量方向，半轴长度正比于特征值的平方根 $\sqrt{\lambda}$。

把多元正态密度代入最小错误率对数判别函数 $g_i(\mathbf{x}) = \ln p(\mathbf{x} \mid \omega_i) + \ln P(\omega_i)$，立刻得到一般形式（其中 $-\frac{d}{2}\ln(2\pi)$ 对所有类都是同一个常数，比较大小时直接扔掉）：

$$
g_i(\mathbf{x}) = -\frac{1}{2}(\mathbf{x} - \boldsymbol{\mu}_i)^{\mathsf{T}} \boldsymbol{\Sigma}_i^{-1} (\mathbf{x} - \boldsymbol{\mu}_i) - \frac{1}{2}\ln \lvert \boldsymbol{\Sigma}_i \rvert + \ln P(\omega_i)
$$

随着各类协方差矩阵 $\boldsymbol{\Sigma}_i$ 假设从简到繁，决策边界 $g_i(\mathbf{x}) = g_j(\mathbf{x})$ 会呈现出极其清晰的三级几何退化结构：

### 情形 1：$\boldsymbol{\Sigma}_i = \sigma^2 \mathbf{I}$（各类同方差、特征独立，球形点云）

各维特征互不相关且方差全等于同一个 $\sigma^2$，每类样本等密度面都是同样大小的超球面。此时 $\boldsymbol{\Sigma}_i^{-1} = \frac{1}{\sigma^2}\mathbf{I}$，行列式项 $-\frac{1}{2}\ln \lvert \boldsymbol{\Sigma}_i \rvert = -\frac{d}{2}\ln \sigma^2$ 与类别下标 $i$ 无关，直接略去！把二次型 $(\mathbf{x} - \boldsymbol{\mu}_i)^{\mathsf{T}}(\mathbf{x} - \boldsymbol{\mu}_i) = \mathbf{x}^{\mathsf{T}}\mathbf{x} - 2\boldsymbol{\mu}_i^{\mathsf{T}}\mathbf{x} + \boldsymbol{\mu}_i^{\mathsf{T}}\boldsymbol{\mu}_i$ 展开，发现二次项 $-\frac{1}{2\sigma^2}\mathbf{x}^{\mathsf{T}}\mathbf{x}$ 也与类别 $i$ 无关，同样消掉！判别函数瞬间退化成**线性判别函数**：

$$
g_i(\mathbf{x}) = \mathbf{w}_i^{\mathsf{T}}\mathbf{x} + w_{i0}, \qquad \mathbf{w}_i = \frac{1}{\sigma^2}\boldsymbol{\mu}_i, \quad w_{i0} = -\frac{1}{2\sigma^2}\boldsymbol{\mu}_i^{\mathsf{T}}\boldsymbol{\mu}_i + \ln P(\omega_i)
$$

令两类 $g_i(\mathbf{x}) - g_j(\mathbf{x}) = 0$，可整理成标准的点法式**超平面方程** $\mathbf{w}^{\mathsf{T}}(\mathbf{x} - \mathbf{x}_0) = 0$：

$$
(\boldsymbol{\mu}_i - \boldsymbol{\mu}_j)^{\mathsf{T}}(\mathbf{x} - \mathbf{x}_0) = 0, \qquad \mathbf{x}_0 = \frac{1}{2}(\boldsymbol{\mu}_i + \boldsymbol{\mu}_j) - \frac{\sigma^2}{\lVert \boldsymbol{\mu}_i - \boldsymbol{\mu}_j \rVert^2} \ln\frac{P(\omega_i)}{P(\omega_j)}(\boldsymbol{\mu}_i - \boldsymbol{\mu}_j)
$$

几何图像一目了然：法向量是 $\boldsymbol{\mu}_i - \boldsymbol{\mu}_j$，所以**分类超平面严格垂直于两类均值中心的连线**！

- 若先验相等 $P(\omega_i) = P(\omega_j)$，对数项为 $0$，$\mathbf{x}_0 = \frac{1}{2}(\boldsymbol{\mu}_i + \boldsymbol{\mu}_j)$，分类面就是**两均值连线的垂直平分面**，判别规则退化为“谁的欧氏距离 $\lVert \mathbf{x} - \boldsymbol{\mu}_i \rVert$ 近就归谁”（**欧氏最小距离分类器 / 模板匹配**）；
- 若 $P(\omega_i) > P(\omega_j)$，超平面保持平行不变，沿着连线朝小先验 $\boldsymbol{\mu}_j$ 一侧平移。

### 情形 2：$\boldsymbol{\Sigma}_i = \boldsymbol{\Sigma}$（各类共享同一个任意协方差矩阵，同形状同朝向椭球）

各维特征之间允许相关、方差允许不等，但所有类别的椭球形状与倾斜角度完全一致。此时 $-\frac{1}{2}\ln \lvert \boldsymbol{\Sigma} \rvert$ 和展开后的二次项 $-\frac{1}{2}\mathbf{x}^{\mathsf{T}}\boldsymbol{\Sigma}^{-1}\mathbf{x}$ 依然对所有类别相同，照样全部抵消！判别函数**仍然是线性的**（称为线性判别分析 LDA 分类器）：

$$
g_i(\mathbf{x}) = \mathbf{w}_i^{\mathsf{T}}\mathbf{x} + w_{i0}, \qquad \mathbf{w}_i = \boldsymbol{\Sigma}^{-1}\boldsymbol{\mu}_i, \quad w_{i0} = -\frac{1}{2}\boldsymbol{\mu}_i^{\mathsf{T}}\boldsymbol{\Sigma}^{-1}\boldsymbol{\mu}_i + \ln P(\omega_i)
$$

两类分界面依然是超平面 $\mathbf{w}^{\mathsf{T}}(\mathbf{x} - \mathbf{x}_0) = 0$，但法向量变成了 $\mathbf{w} = \boldsymbol{\Sigma}^{-1}(\boldsymbol{\mu}_i - \boldsymbol{\mu}_j)$——因为乘了 $\boldsymbol{\Sigma}^{-1}$，**超平面不再垂直于两均值连线**，而是顺着椭球倾斜方向斜切过去！当先验相等时，分类规则退化为挑选**马氏距离** $(\mathbf{x} - \boldsymbol{\mu}_i)^{\mathsf{T}}\boldsymbol{\Sigma}^{-1}(\mathbf{x} - \boldsymbol{\mu}_i)$ 最小的类（通过连线中点，但斜交）。

### 情形 3：$\boldsymbol{\Sigma}_i$ 任意不等（二次判别函数 QDA）

当不同类别的协方差矩阵各不相同时，$\boldsymbol{\Sigma}_i^{-1}$ 消不掉，二次项保留下来：

$$
g_i(\mathbf{x}) = \mathbf{x}^{\mathsf{T}}\mathbf{W}_i\mathbf{x} + \mathbf{w}_i^{\mathsf{T}}\mathbf{x} + w_{i0}, \qquad \mathbf{W}_i = -\frac{1}{2}\boldsymbol{\Sigma}_i^{-1}, \quad \mathbf{w}_i = \boldsymbol{\Sigma}_i^{-1}\boldsymbol{\mu}_i, \quad w_{i0} = -\frac{1}{2}\boldsymbol{\mu}_i^{\mathsf{T}}\boldsymbol{\Sigma}_i^{-1}\boldsymbol{\mu}_i - \frac{1}{2}\ln\lvert\boldsymbol{\Sigma}_i\rvert + \ln P(\omega_i)
$$

此时决策边界 $g_i(\mathbf{x}) - g_j(\mathbf{x}) = 0$ 是**超二次曲面**——根据 $\boldsymbol{\Sigma}_1, \boldsymbol{\Sigma}_2$ 的差异，可能是超球面、超椭球面、超抛物面或超双曲面（甚至一类的判决区域把另一类紧凑的点云团团包住，形成非连通区域）。

### 5. 具体数字手算：二维正态协方差变化如何把直线弯成圆

我们在二维平面上算两个具体例子，亲眼验证情形 2 和情形 3 的边界方程：

- **算例 A（同协方差 $\boldsymbol{\Sigma}_1 = \boldsymbol{\Sigma}_2$）**：设 $P(\omega_1) = P(\omega_2) = 0.5$，$\boldsymbol{\mu}_1 = [0, 0]^{\mathsf{T}}$，$\boldsymbol{\mu}_2 = [2, 2]^{\mathsf{T}}$，共享协方差矩阵与逆矩阵为：

$$
\boldsymbol{\Sigma} = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}, \qquad \boldsymbol{\Sigma}^{-1} = \frac{1}{3}\begin{pmatrix} 2 & -1 \\ -1 & 2 \end{pmatrix}
$$

套情形 2 公式（先验相等，$\ln P(\omega_i)$ 抵消）：法向量 $\mathbf{w} = \boldsymbol{\Sigma}^{-1}(\boldsymbol{\mu}_1 - \boldsymbol{\mu}_2) = \frac{1}{3}\begin{pmatrix} 2 & -1 \\ -1 & 2 \end{pmatrix}\begin{pmatrix} -2 \\ -2 \end{pmatrix} = \begin{pmatrix} -2/3 \\ -2/3 \end{pmatrix}$，过连线中点 $\mathbf{x}_0 = [1, 1]^{\mathsf{T}}$，分界线方程为 $(-2/3)(x_1 - 1) + (-2/3)(x_2 - 1) = 0 \implies x_1 + x_2 - 2 = 0$（是一条直线）。若把 $\boldsymbol{\mu}_2$ 改成 $[2, 0]^{\mathsf{T}}$，则法向量变为 $\mathbf{w} = \boldsymbol{\Sigma}^{-1}[-2, 0]^{\mathsf{T}} = [-4/3, 2/3]^{\mathsf{T}}$，过中点 $[1, 0]^{\mathsf{T}}$，分界线变成 $(-4/3)(x_1 - 1) + (2/3)x_2 = 0 \implies 2x_1 - x_2 - 2 = 0$——两均值连线明明是水平的 $x_1$ 轴，分界线却斜着切过去，正是因为 $x_1, x_2$ 正相关（$\sigma_{12}=1$）拉斜了椭球！

- **算例 B（异协方差 $\boldsymbol{\Sigma}_1 \ne \boldsymbol{\Sigma}_2$）**：保持 $P(\omega_1) = P(\omega_2) = 0.5$，设 $\boldsymbol{\mu}_1 = [0, 0]^{\mathsf{T}}, \boldsymbol{\Sigma}_1 = \mathbf{I} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$，而第二类中心也在原点 $\boldsymbol{\mu}_2 = [0, 0]^{\mathsf{T}}$ 但更分散 $\boldsymbol{\Sigma}_2 = 4\mathbf{I} = \begin{pmatrix} 4 & 0 \\ 0 & 4 \end{pmatrix}$（行列式 $\lvert \boldsymbol{\Sigma}_1 \rvert = 1, \lvert \boldsymbol{\Sigma}_2 \rvert = 16$）。代入一般判别函数令 $g_1(\mathbf{x}) - g_2(\mathbf{x}) = 0$：

$$
-\frac{1}{2}(x_1^2 + x_2^2) - \frac{1}{2}\ln 1 = -\frac{1}{2} \cdot \frac{1}{4}(x_1^2 + x_2^2) - \frac{1}{2}\ln 16
$$

移项化简得 $\frac{3}{8}(x_1^2 + x_2^2) = \frac{1}{2}\ln 16 = 2\ln 2$，即：

$$
x_1^2 + x_2^2 = \frac{16}{3}\ln 2 \approx 3.70
$$

分界面变成了一个**圆**！圆心附近 $x_1^2 + x_2^2 < 3.70$ 判归紧凑类 $\omega_1$，圆外四周全部判归松散类 $\omega_2$。即便两类均值完全重合（欧氏最小距离分类器彻底瘫痪），只要方差不等，二次贝叶斯分类器照样能画出闭合圆环把它们分开。

---

## 五、考场固定解题步骤与易错反例

### 最小风险大题四步标准模板

1. **查清下标约定**：先看清题目给的 $\lambda_{ij}$ 是 $\lambda(\alpha_i \mid \omega_j)$（行是决策、列是真实状态）还是反过来，写一句“记 $\lambda_{ij}$ 为真实属于 $\omega_j$ 而判为 $\alpha_i$ 的损失”锁定记号；
2. **算全概率与后验**：算 $p(\mathbf{x}) = \sum_{j=1}^c p(\mathbf{x} \mid \omega_j)P(\omega_j)$，再求各 $P(\omega_j \mid \mathbf{x})$（顺手验算后验之和是否等于 $1$）；
3. **逐个动作算条件风险**：写出 $R(\alpha_i \mid \mathbf{x}) = \sum_{j=1}^c \lambda_{ij} P(\omega_j \mid \mathbf{x})$ 代数式再代数字；
4. **比大小取最小并解释物理方向**：挑 $R(\alpha_i \mid \mathbf{x})$ **最小**的动作下结论；若问分界线怎么动，答“向误判代价较低（或先验较小）的那一类推移，从而扩大漏判代价高昂（或先验较大）类别的判决区域”。

### 两个高频丢分陷阱

- **陷阱 1**：算完条件风险 $R(\alpha_1 \mid \mathbf{x})$ 和 $R(\alpha_2 \mid \mathbf{x})$ 后，大脑还停留在“选最大后验”的惯性里，挑了风险最大的那个！记住：**后验代表把握，选最大（$\arg\max$）；风险代表赔钱，选最小（$\arg\min$）**。
- **陷阱 2**：看到多元正态 $\boldsymbol{\Sigma}_1 \ne \boldsymbol{\Sigma}_2$ 时漏写行列式项 $-\frac{1}{2}\ln \lvert \boldsymbol{\Sigma}_i \rvert$。只有在 $\boldsymbol{\Sigma}_1 = \boldsymbol{\Sigma}_2$ 时这一项才能两边约掉；一旦协方差不等，$-\frac{1}{2}\ln \lvert \boldsymbol{\Sigma}_i \rvert$ 是决定二次曲面常数阈值（比如上面算例 B 里圆半径 $\frac{16}{3}\ln 2$）的关键项，漏掉会导致算例 B 算出半径为 $0$ 的荒谬结果！

---

**思考与小练 1（2026 春真题同源：先验与损失双重驱动下的边界移动）**：在一维二分类问题中，已知类条件密度 $p(x \mid \omega_1) = \mathcal{N}(0, 1)$，$p(x \mid \omega_2) = \mathcal{N}(2, 1)$。（1）当 $P(\omega_1) = P(\omega_2) = 0.5$ 且采用最小错误率准则时，求决策分界点 $x_a^*$；（2）保持先验相等，若引入损失 $\lambda_{11} = \lambda_{22} = 0$，漏判 $\omega_2$ 的损失 $\lambda_{12} = e^2$，误判 $\omega_1$ 的损失 $\lambda_{21} = 1$，求新的最小风险分界点 $x_b^*$，并说明分界点往哪边移动了、为什么？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：直接套用最小风险似然比公式 $\frac{p(x \mid \omega_1)}{p(x \mid \omega_2)} = \frac{P(\omega_2)}{P(\omega_1)}\cdot\frac{\lambda_{12}-\lambda_{22}}{\lambda_{21}-\lambda_{11}}$，两边取自然对数即可一次性消掉高斯指数符号解出线性方程。

**完整解答**：

两类均为方差 $\sigma^2 = 1$ 的一维正态分布，似然比为：

$$
l(x) = \frac{\frac{1}{\sqrt{2\pi}}\exp\bigl(-\frac{x^2}{2}\bigr)}{\frac{1}{\sqrt{2\pi}}\exp\bigl(-\frac{(x-2)^2}{2}\bigr)} = \exp\left( \frac{(x-2)^2 - x^2}{2} \right) = \exp(2 - 2x)
$$

1. **最小错误率（先验相等）**：阈值 $\tau_a = \frac{0.5}{0.5} = 1$。令 $\exp(2 - 2x_a^*) = 1 \implies 2 - 2x_a^* = 0$，解得 $x_a^* = 1$（恰在两均值 $0$ 与 $2$ 的正中点，$x < 1$ 判 $\omega_1$，$x > 1$ 判 $\omega_2$）。
2. **最小风险（$\lambda_{12} = e^2, \lambda_{21} = 1$）**：新阈值为：

$$
\tau_b = \frac{0.5}{0.5} \cdot \frac{e^2 - 0}{1 - 0} = e^2
$$

令 $l(x_b^*) = \exp(2 - 2x_b^*) = e^2 \implies 2 - 2x_b^* = 2$，解得 $x_b^* = 0$！此时 $x < 0$ 才判 $\omega_1$，$x > 0$ 一律判 $\omega_2$。

**方向解释**：分界点从 $x = 1$ 向左移到了 $\omega_1$ 的均值中心 $x = 0$ 处。因为把真实属于 $\omega_2$ 的样本错判成 $\omega_1$ 的代价 $\lambda_{12} = e^2 \approx 7.39$ 远高于反向误判代价 $\lambda_{21} = 1$，分类器为了规避高代价错误，主动把边界向 $\omega_1$ 一侧压缩，大幅扩张了 $\omega_2$ 的判决区域 $(0, +\infty)$。

**易错提醒**：解出分界点 $x^*$ 后，务必代一个极端值（如 $x = -10$ 显然更像均值 $0$ 的 $\omega_1$）核对不等号方向，确认哪一侧归 $\omega_1$、哪一侧归 $\omega_2$。

</details>

**思考与小练 2（带“拒识”动作的最小风险决策）**：自动驾驶交通标志识别中，把红灯 $\omega_1$ 和绿灯 $\omega_2$ 判错任一个代价都很高（设判对损失为 $0$，两种判错损失均为 $\lambda_s = 10$）；系统还允许采取第 3 个动作 $\alpha_3$——“触发人工接管/减速确认”（即拒识），无论真实是红灯还是绿灯，采取 $\alpha_3$ 都产生固定损失 $\lambda_r = 3$。若某帧图像算得后验概率 $P(\omega_1 \mid \mathbf{x}) = 0.65, P(\omega_2 \mid \mathbf{x}) = 0.35$，系统应采取哪个动作？一般地，最大后验概率满足什么条件时才允许直接自动放行而不拒识？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：动作数 $a=3$、类别数 $c=2$，完全照常分别算出 $R(\alpha_1 \mid \mathbf{x})$、$R(\alpha_2 \mid \mathbf{x})$、$R(\alpha_3 \mid \mathbf{x})$ 三个数，谁小选谁。

**完整解答**：

写出三个动作的条件风险公式：

- 判红灯 $\alpha_1$：$R(\alpha_1 \mid \mathbf{x}) = 0 \cdot P(\omega_1 \mid \mathbf{x}) + \lambda_s P(\omega_2 \mid \mathbf{x}) = 10 \times 0.35 = 3.5$
- 判绿灯 $\alpha_2$：$R(\alpha_2 \mid \mathbf{x}) = \lambda_s P(\omega_1 \mid \mathbf{x}) + 0 \cdot P(\omega_2 \mid \mathbf{x}) = 10 \times 0.65 = 6.5$
- 拒识确认 $\alpha_3$：$R(\alpha_3 \mid \mathbf{x}) = \lambda_r P(\omega_1 \mid \mathbf{x}) + \lambda_r P(\omega_2 \mid \mathbf{x}) = \lambda_r = 3$

比较三者：$3 < 3.5 < 6.5$，$R(\alpha_3 \mid \mathbf{x})$ 最小，故系统应采取动作 $\alpha_3$（**拒识并减速确认**）。

**一般不拒识条件**：直接分类的最优风险为 $\min(R(\alpha_1 \mid \mathbf{x}), R(\alpha_2 \mid \mathbf{x})) = \lambda_s \bigl(1 - \max_i P(\omega_i \mid \mathbf{x})\bigr)$。要想不拒识，需满足：

$$
\lambda_s \bigl(1 - \max_i P(\omega_i \mid \mathbf{x})\bigr) < \lambda_r \iff \max_i P(\omega_i \mid \mathbf{x}) > 1 - \frac{\lambda_r}{\lambda_s}
$$

在本题参数下，$1 - \frac{3}{10} = 0.7$，即只有当模型对红灯或绿灯的后验把握超过 $70\%$ 时才允许直接决策；若 $\lambda_r \ge \lambda_s$（拒识比判错还贵），阈值 $\le 0$，系统就永远不会选择拒识。

**易错提醒**：这道题直观展示了为什么决策动作数 $a$ 不必等于类别数 $c$——拒识机制就是靠在风险表里加一行常数损失 $\lambda_r$ 自然推出来的，不需要额外打补丁。

</details>

**思考与小练 3（多元正态判别几何综合计算）**：二维空间中有两类服从正态分布的模式，先验概率 $P(\omega_1) = P(\omega_2) = 0.5$，均值分别为 $\boldsymbol{\mu}_1 = [0, 0]^{\mathsf{T}}$，$\boldsymbol{\mu}_2 = [4, 0]^{\mathsf{T}}$，且共享同一个对角协方差矩阵 $\boldsymbol{\Sigma}_1 = \boldsymbol{\Sigma}_2 = \begin{pmatrix} 4 & 0 \\ 0 & 1 \end{pmatrix}$。（1）求最小错误率贝叶斯决策面方程；（2）测试点 $\mathbf{x} = (2.2, 3)^{\mathsf{T}}$ 到 $\boldsymbol{\mu}_1, \boldsymbol{\mu}_2$ 的欧氏距离哪个更近？贝叶斯分类器将它判为哪一类？若改为 $\boldsymbol{\Sigma}_1 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$ 而 $\boldsymbol{\Sigma}_2 = \begin{pmatrix} 4 & 0 \\ 0 & 1 \end{pmatrix}$，分界面会变成什么几何曲线？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第（1）（2）问属于情形 2（$\boldsymbol{\Sigma}_1 = \boldsymbol{\Sigma}_2 = \boldsymbol{\Sigma}$），对角矩阵求逆直接把对角元取倒数即可；第（3）问协方差不再相等，回到一般式保留 $-\frac{1}{2}\ln \lvert \boldsymbol{\Sigma}_i \rvert$ 化简二次方程。

**完整解答**：

1. **共享协方差时的决策面**：$\boldsymbol{\Sigma}^{-1} = \begin{pmatrix} 1/4 & 0 \\ 0 & 1 \end{pmatrix}$。因先验相等，比较马氏距离平方 $d_M^2(\mathbf{x}, \boldsymbol{\mu}_1) = d_M^2(\mathbf{x}, \boldsymbol{\mu}_2)$：

$$
\frac{x_1^2}{4} + x_2^2 = \frac{(x_1 - 4)^2}{4} + x_2^2 \implies x_1^2 = x_1^2 - 8x_1 + 16 \implies x_1 = 2
$$

决策面是垂直于 $x_1$ 轴的直线 $x_1 = 2$（$x_1 < 2$ 判 $\omega_1$，$x_1 > 2$ 判 $\omega_2$）。
2. **测试点 $\mathbf{x} = (2.2, 3)^{\mathsf{T}}$**：因 $2.2 > 2$，它离 $\boldsymbol{\mu}_2 = (4, 0)^{\mathsf{T}}$ 的水平距离为 $1.8$，离 $\boldsymbol{\mu}_1 = (0, 0)^{\mathsf{T}}$ 的水平距离为 $2.2$，竖直方向偏差同为 $3$，无论欧氏距离（$\sqrt{1.8^2+9} < \sqrt{2.2^2+9}$）还是马氏距离，都更靠近 $\boldsymbol{\mu}_2$，判属 $\omega_2$。
3. **异协方差时的曲线形状**：当 $\boldsymbol{\Sigma}_1 = \mathbf{I}$（$\lvert \boldsymbol{\Sigma}_1 \rvert = 1$）、$\boldsymbol{\Sigma}_2 = \mathrm{diag}(4, 1)$（$\lvert \boldsymbol{\Sigma}_2 \rvert = 4$）时，令 $g_1(\mathbf{x}) = g_2(\mathbf{x})$：

$$
-\frac{1}{2}(x_1^2 + x_2^2) - \frac{1}{2}\ln 1 = -\frac{1}{2}\left(\frac{(x_1 - 4)^2}{4} + x_2^2\right) - \frac{1}{2}\ln 4
$$

两边同乘 $-2$ 消掉相同的 $x_2^2$ 项：

$$
x_1^2 = \frac{(x_1 - 4)^2}{4} + \ln 4 \implies 3x_1^2 + 8x_1 - (16 + 4\ln 4) = 0
$$

由于两类在 $x_2$ 方向方差仍同为 $1$ 且无交叉协方差，$x_2^2$ 刚好抵消，分界面退化为**两条平行于 $x_2$ 轴的竖直直线**（一维二次方程的两个实根，中间窄带归方差小的 $\omega_1$，两侧归方差大的 $\omega_2$）；若 $x_2$ 方向方差也改成 $2$，方程就会保留 $+ \frac{1}{2}x_2^2$ 项而变成一个**椭圆**。

**易错提醒**：别背死“协方差不等就一定是圆或椭圆”——具体是椭圆、抛物线、双曲线还是两条平行直线，完全取决于二次型矩阵差 $\mathbf{W}_1 - \mathbf{W}_2 = \frac{1}{2}(\boldsymbol{\Sigma}_2^{-1} - \boldsymbol{\Sigma}_1^{-1})$ 的特征值符号（全同号为椭球，有零为抛物/退化柱面，异号为双曲面）。

</details>
