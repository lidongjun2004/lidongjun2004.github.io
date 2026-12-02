---
title: "第四讲 · 贝叶斯学习、概率图模型与变分推断（EM 与 VAE）"
description: "从贝叶斯定理、MLE/MAP 正则等价性与朴素贝叶斯讲起，完整打通有向概率图盘子记号、EM 算法 GMM 手算以及 VAE/CVAE 证据下界（ELBO）推导"
date: 2026-08-23
updated: 2026-12-03
tags: ["AI", "数学"]
---

前面学最小二乘和逻辑回归时，我们追求的都是算出一组确定参数 $w^*$；至于这组参数有多大把握、换个先验知识该怎么修正、或者数据里混进了看不见的隐变量（比如不知道每个样本属于哪个混合簇、不知道生成图像的潜在编码 $z$ 是多少）该怎么最大化似然，纯点估计框架就显得不够用了。

**贝叶斯学习与概率图模型**给机器学习提供了一门统一的概率微积分语言：它既能给出朴素贝叶斯分类器、高斯混合模型（GMM）和变分自编码器（VAE）这些实用模型，又能从概率假设直接推导出“为什么高斯噪声对应平方误差、为什么 $L_2$ 正则等价于高斯先验”。同时，**有向概率图因子分解与边缘化、以及基于 Jensen 不等式和 KL 散度推导证据下界（ELBO）**，是本课程期末考试的重点模块。这一讲我们把这条主线从头到尾推清楚。

---

## 一、贝叶斯公式与低先验基率陷阱

把候选模型假设（或类别、未知参数）记作 $h$，观测到的数据记作 $D$，条件概率乘法公式 $P(h, D) = P(h)P(D \mid h) = P(D)P(h \mid D)$ 移项就得到**贝叶斯公式**：

$$
P(h \mid D) = \frac{P(D \mid h)\, P(h)}{P(D)} = \frac{P(D \mid h)\, P(h)}{\sum_{h' \in \mathcal{H}} P(D \mid h')\, P(h')}
$$

做题前先把四个概率角色分清：

- **先验概率 $P(h)$**：还没看到观测数据 $D$ 之前，根据领域统计背景对 $h$ 成立可能性的初始信念；
- **似然（Likelihood）$P(D \mid h)$**：假设 $h$ 成立，生成当前这批观测数据 $D$ 的概率有多大（注意它是关于 $h$ 的函数，对不同 $h$ 求和一般不等于 $1$）；
- **证据因子（边缘似然）$P(D)$**：把所有可能的 $h'$ 加权汇总后观测到 $D$ 的总概率，充当归一化分母保证所有后验加起来等于 $1$；
- **后验概率 $P(h \mid D)$**：融合先验背景与当前数据证据之后，对 $h$ 更新后的可信度。

我们算一遍张宝昌老师课件开篇的**罕见病筛查算例**：
已知某癌症在全体人群中的真实发病率（先验）为 $P(\text{癌}) = 0.008$，未患病概率 $P(\neg\text{癌}) = 0.992$。某项化验试剂的灵敏度很高：真患者测出阳性（$+$）的概率 $P(+ \mid \text{癌}) = 0.98$（漏诊率 $0.02$）；健康人测出阴性（$-$）的概率 $P(- \mid \neg\text{癌}) = 0.97$（虚警假阳性率 $P(+ \mid \neg\text{癌}) = 0.03$）。现在某人拿到一张阳性（$+$）化验单，他真的患癌的后验概率是多少？

直觉很容易觉得“准确率都 $97\%\sim 98\%$ 了，大概率得病了”。算一下两项分子立刻打破错觉：

- 真患癌且阳性的联合概率：$P(+ \mid \text{癌})\,P(\text{癌}) = 0.98 \times 0.008 = 0.00784$；
- 没患癌却虚警阳性的联合概率：$P(+ \mid \neg\text{癌})\,P(\neg\text{癌}) = 0.03 \times 0.992 = 0.02976$。

归一化算出后验概率：

$$
P(\text{癌} \mid +) = \frac{0.00784}{0.00784 + 0.02976} = \frac{0.00784}{0.03760} \approx 20.85\%
$$

为什么阳性者里近八成（$79.15\%$）都没患病？因为健康人群基数（$99.2\%$）是患者基数（$0.8\%$）的一百多倍，哪怕乘上 $3\%$ 的微小虚警率，产出的假阳性绝对人数（约 $29.8$ 人）也几乎是真阳性（约 $7.8$ 人）的四倍。忽略先验基率只看似然，是粗糙分类器最常犯的错误。

---

## 二、MLE 与 MAP：正则化惩罚项的概率来源

如果要在假设空间里挑一个最具代表性的参数 $\theta$（或假设 $h$），由于分母 $P(D)$ 与待选的 $\theta$ 无关，最大化后验概率引出两种经典估计准则：

1. **最大后验概率估计（MAP）**：同时看似然和先验，挑后验峰值：
   $$
   \hat{\theta}_{\text{MAP}} = \arg\max_\theta P(\theta \mid D) = \arg\max_\theta \big[ \ln P(D \mid \theta) + \ln P(\theta) \big]
   $$
2. **极大似然估计（MLE）**：如果对 $\theta$ 无先验偏好（假设均匀先验 $P(\theta) = \text{const}$），$\ln P(\theta)$ 变成常数消掉，只盯数据似然峰值：
   $$
   \hat{\theta}_{\text{MLE}} = \arg\max_\theta \ln P(D \mid \theta)
   $$

为什么要套一层单调递增的 $\ln(\cdot)$？一是因为独立同分布样本的联合似然是连乘 $\prod_{i=1}^N p(x_i \mid \theta)$，当 $N=1000$ 时一千个小于 $1$ 的小数连乘在浮点数里直接下溢成 `0.0`；取对数后**连乘变连加** $\sum_{i=1}^N \ln p(x_i \mid \theta)$，既消除了数值下溢，又把指数族分布（如高斯分布）头顶的 $\exp(\cdot)$ 直接化为二次多项式，便于求导。

### 1. 一元正态分布的 MLE 推导与方差有偏性

设 $x_1, \dots, x_N \stackrel{\text{i.i.d.}}{\sim} \mathcal{N}(\mu, \sigma^2)$，记 $\theta_1 = \mu, \theta_2 = \sigma^2$。对数似然函数为：

$$
\ell(\mu, \sigma^2) = \sum_{k=1}^{N} \ln \left( \frac{1}{\sqrt{2\pi \sigma^2}} \exp\!\left(-\frac{(x_k - \mu)^2}{2\sigma^2}\right) \right) = -\frac{N}{2}\ln(2\pi) - \frac{N}{2}\ln(\sigma^2) - \frac{1}{2\sigma^2}\sum_{k=1}^{N}(x_k - \mu)^2
$$

- 对 $\mu$ 求偏导令其为 $0$：$\frac{\partial \ell}{\partial \mu} = \frac{1}{\sigma^2}\sum_{k=1}^N (x_k - \mu) = 0 \implies \hat{\mu}_{\text{MLE}} = \frac{1}{N}\sum_{k=1}^N x_k$（无偏，因为 $\mathbb{E}[\hat{\mu}_{\text{MLE}}] = \mu$）；
- 把 $\hat{\mu}_{\text{MLE}}$ 代入，对整体变量 $v = \sigma^2$ 求偏导令其为 $0$：
  $$
  \frac{\partial \ell}{\partial v} = -\frac{N}{2v} + \frac{1}{2v^2}\sum_{k=1}^{N}(x_k - \hat{\mu}_{\text{MLE}})^2 = 0 \implies \hat{\sigma}^2_{\text{MLE}} = \frac{1}{N}\sum_{k=1}^{N}(x_k - \hat{\mu}_{\text{MLE}})^2
  $$

注意分母是 **$N$** 而不是数理统计课本里无偏样本方差的 $N - 1$。由于样本点到“样本均值 $\hat{\mu}$”的平方和恒小于等于到“真实均值 $\mu$”的平方和（差了 $N(\hat{\mu} - \mu)^2$），求期望可得 $\mathbb{E}[\hat{\sigma}^2_{\text{MLE}}] = \frac{N-1}{N}\sigma^2 < \sigma^2$——也就是说**正态方差的极大似然估计是有偏低估的**，当 $N$ 很小时（比如 $N=1$ 时直接算出方差为 $0$）需要乘 $\frac{N}{N-1}$ 修正。

### 2. 线性回归下 MLE / MAP 与损失函数、正则化的精确等价

在线性回归模型 $y_i = w^\top x_i + \epsilon_i$ 中，假设噪声独立服从零均值高斯分布 $\epsilon_i \sim \mathcal{N}(0, \sigma^2)$，即 $p(y_i \mid x_i, w) = \frac{1}{\sqrt{2\pi\sigma^2}}\exp\big(-\frac{(y_i - w^\top x_i)^2}{2\sigma^2}\big)$：

- **做 MLE**：$\max_w \sum_{i=1}^N \ln p(y_i \mid x_i, w) \iff \min_w \frac{1}{2\sigma^2}\sum_{i=1}^N (y_i - w^\top x_i)^2$，乘正常数 $\sigma^2$ 后**严格等价于普通最小二乘（MSE）**；
- **做高斯先验下的 MAP**：假设权重各分量独立服从零均值高斯先验 $w_j \sim \mathcal{N}(0, \tau^2)$，则 $\ln p(w) = -\frac{1}{2\tau^2}\lVert w \rVert_2^2 + \text{const}$。代入 MAP 目标取负号最小化：
  $$
  \hat{w}_{\text{MAP}} = \arg\min_w \left[ \frac{1}{2\sigma^2}\sum_{i=1}^{N}(y_i - w^\top x_i)^2 + \frac{1}{2\tau^2}\lVert w \rVert_2^2 \right] = \arg\min_w \left[ \frac{1}{2}\lVert Xw - y \rVert_2^2 + \frac{\sigma^2}{2\tau^2}\lVert w \rVert_2^2 \right]
  $$
  令 $\lambda = \frac{\sigma^2}{\tau^2}$，**高斯先验下的 MAP 严格等价于岭回归（$L_2$ 正则化）**。先验方差 $\tau^2$ 越小（越确信权重应该靠近 $0$），正则惩罚 $\lambda$ 就越重。
- **做拉普拉斯先验下的 MAP**：若改设双指数拉普拉斯先验 $p(w_j) = \frac{1}{2b}\exp(-\frac{\lvert w_j \rvert}{b})$，则 $-\ln p(w) = \frac{1}{b}\lVert w \rVert_1 + \text{const}$，**严格等价于 LASSO（$L_1$ 正则化）**。

---

## 三、朴素贝叶斯分类器与拉普拉斯平滑

用贝叶斯公式给 $d$ 维特征向量 $x = (x^{(1)}, x^{(2)}, \dots, x^{(d)})$ 分类时，难点在于类条件联合概率 $P(x^{(1)}, \dots, x^{(d)} \mid Y = c)$。就算每个特征只是二值 $0/1$，当 $d = 30$ 时每个类别都要估计 $2^{30} - 1 \approx 10^9$ 个格子的联合概率，几千条样本撒进去全是零。

**朴素贝叶斯（Naive Bayes）**引入了一条“**属性条件独立性假设**”：给定类别标签 $Y = c$ 后，假设各个特征维度之间相互条件独立。于是原本指数爆炸的联合概率直接拆成 $d$ 个一维边缘概率的乘积：

$$
P(x^{(1)}, \dots, x^{(d)} \mid Y = c) = \prod_{j=1}^{d} P\big(x^{(j)} \mid Y = c\big)
$$

判定规则（分母 $P(x)$ 对所有候选类别 $c$ 都一样，省去不算）：

$$
\hat{y} = \arg\max_{c \in \mathcal{Y}} P(Y = c) \prod_{j=1}^{d} P\big(x^{(j)} \mid Y = c\big)
$$

这里潜伏着一个实战陷阱：**零概率一票否决问题**。假设训练集中 `打网球 = Yes` 共 9 天，恰好没有一天遇到 `风力 = 飓风`，直接用频率算 $P(\text{飓风} \mid \text{Yes}) = \frac{0}{9} = 0$；预测时不管其他十几个特征多么支持打球，只要乘上这个 $0$，整个连乘积当场归零。

解决办法是引入**拉普拉斯平滑（Laplace Smoothing，对应狄利克雷先验下的贝叶斯估计）**：设类别共有 $\lvert \mathcal{Y} \rvert$ 种，第 $j$ 个属性共有 $S_j$ 种可能取值，分子加 $1$、分母加类别/取值种类数：

$$
\hat{P}(Y = c) = \frac{N_c + 1}{N + \lvert \mathcal{Y} \rvert}, \qquad \hat{P}\big(x^{(j)} = v \mid Y = c\big) = \frac{N_{c, j, v} + 1}{N_c + S_j}
$$

（注：手算课件 14 天打网球表格题时，若题干未提平滑则直接用未平滑频率比；若出现零计数或题干指明拉普拉斯平滑则必须加 $1$ 修正，且检查同一类别下该属性所有取值概率之和 $\sum_{v=1}^{S_j} \frac{N_{c,j,v}+1}{N_c + S_j} = \frac{N_c + S_j}{N_c + S_j} = 1$ 严格归一。）

---

## 四、有向概率图模型（贝叶斯网络）与盘子记号（Plate Notation）

朴素贝叶斯把所有特征当成给定 $Y$ 后完全独立，有时过于粗糙；而什么独立性都不假设又参数爆炸。**有向概率图模型（贝叶斯网络 Bayesian Network）**用一张**有向无环图（DAG）**刻画随机变量之间的局部条件依赖关系：

- **节点样式**：圆圈代表随机变量，**深色/涂色实心圆表示可观测变量（Observed Variable）**，**空心白圆表示未观测的隐变量（Latent / Hidden Variable）**；
- **盘子记号（Plate Notation）**：用一个矩形方框包围一组变量，方框右下角标字母 $N$，表示**框内的整组变量结构按独立同分布（i.i.d.）方式重复生成 $N$ 个样本实例**（框外的变量若有箭头穿进框内，则表示这 $N$ 个样本共享的全局参数）；
- **联合分布因子分解公式**：设图中共有 $K$ 个随机变量 $X_1, \dots, X_K$，记节点 $X_k$ 的所有直接父节点（即有箭头直接指向 $X_k$ 的节点）集合为 $\mathrm{Pa}(X_k)$，则全图联合概率密度/质量函数等于“**每个节点给定自身父节点的条件分布之积**”（没有父节点的根节点直接写先验 $p(X_k)$）：

$$
p(X_1, X_2, \dots, X_K) = \prod_{k=1}^{K} p\big(X_k \mid \mathrm{Pa}(X_k)\big)
$$

### 混合连续与离散隐变量的边缘化与极大似然

我们拆解一道紧扣本课期末真题结构的四变量概率图模型算例。设有外框标记为 $N$ 的盘子记号包围四个随机变量 $(A, B, C, D)$：

- 变量属性：**$A, D$ 为实心圆（观测变量）**，**$B, C$ 为空心圆（隐变量）**；且已知 **$A, B$ 为连续随机变量，$C, D$ 为离散随机变量**；
- 有向边结构：共有四条有向箭头 $A \to C$，$B \to C$，$B \to D$，$C \to D$（$A$ 和 $B$ 均无入边）。

按固定四步完成求解：

1. **写出单样本全变量联合分布 $p(A, B, C, D)$**：
   逐节点找父节点：$\mathrm{Pa}(A)=\varnothing$，$\mathrm{Pa}(B)=\varnothing$，$\mathrm{Pa}(C)=\{A, B\}$，$\mathrm{Pa}(D)=\{B, C\}$。连乘即得：
   $$
   p(A, B, C, D) = p(A)\, p(B)\, p(C \mid A, B)\, p(D \mid B, C)
   $$
2. **求观测变量的边缘联合分布 $p(A, D)$**：
   要把看不见的隐变量 $B$ 和 $C$ 消掉（边缘化 Marginalization），**规则是：连续隐变量用积分 $\int \mathrm{d}(\cdot)$，离散隐变量用求和 $\sum$，不能写反**。这里 $B$ 连续、$C$ 离散，且 $p(A)$ 与 $B, C$ 无关可提到积分求和号外面：
   $$
   p(A, D) = \int \sum_{C} p(A, B, C, D)\, \mathrm{d}B = p(A) \int p(B) \left( \sum_{C} p(C \mid A, B)\, p(D \mid B, C) \right) \mathrm{d}B
   $$
3. **极大似然法应当优化的目标函数**：
   训练时我们只能观测到 $N$ 组独立同分布的实心节点样本 $\{(A^{(n)}, D^{(n)})\}_{n=1}^N$（看不见 $B, C$），因此极大似然法优化的是**全部 $N$ 个样本观测变量的联合边缘似然函数** $\prod_{n=1}^{N} p_\theta(A^{(n)}, D^{(n)})$，取对数后即最大化对数观测似然：
   $$
   \max_\theta \sum_{n=1}^{N} \log p_\theta\big(A^{(n)}, D^{(n)}\big) = \max_\theta \sum_{n=1}^{N} \log \left[ p_\theta(A^{(n)}) \int p_\theta(B) \sum_{C} p_\theta(C \mid A^{(n)}, B)\, p_\theta(D^{(n)} \mid B, C)\, \mathrm{d}B \right]
   $$

看最后这个式子：$\log$ 里面夹着积分号 $\int$ 和求和号 $\sum$，一求导分母全搅成一团，解不出闭式最优参数 $\theta$——这正是接下来引入 **EM 算法** 和 **变分推断（ELBO）** 的直接动机。

---

## 五、隐变量困局、EM 算法与高斯混合模型（GMM）

为了拆开“对数套积分/求和” $\log p_\theta(x) = \log \int p_\theta(x, z)\,\mathrm{d}z$（若 $z$ 离散则把积分换成 $\sum_z$，推导一致），我们引入一个任意辅助概率分布 $q(z)$（满足 $q(z) \ge 0$ 且 $\int q(z)\,\mathrm{d}z = 1$），在积分里分子分母同乘 $q(z)$，然后套凹函数 $\log$ 的 **Jensen 不等式** $\log \mathbb{E}_q[\cdot] \ge \mathbb{E}_q[\log(\cdot)]$：

$$
\log p_\theta(x) = \log \int q(z) \frac{p_\theta(x, z)}{q(z)}\, \mathrm{d}z = \log \mathbb{E}_{z \sim q(z)}\!\left[\frac{p_\theta(x, z)}{q(z)}\right] \ge \mathbb{E}_{z \sim q(z)}\!\left[\log \frac{p_\theta(x, z)}{q(z)}\right] \triangleq \mathrm{ELBO}(q, \theta)
$$

右端这个把 $\log$ 搬进了期望里面的式子，就称为**证据下界（Evidence Lower Bound, ELBO）**。那这个不等式放缩差了多少？我们直接算 $\log p_\theta(x) - \mathrm{ELBO}(q, \theta)$（利用 $\int q(z)\,\mathrm{d}z = 1$ 把常数 $\log p_\theta(x)$ 塞进积分，并代入 $p_\theta(x, z) = p_\theta(x) p_\theta(z \mid x)$）：

$$
\begin{aligned}
\log p_\theta(x) - \mathrm{ELBO}(q, \theta) &= \int q(z) \log p_\theta(x)\, \mathrm{d}z - \int q(z) \log \frac{p_\theta(x)\, p_\theta(z \mid x)}{q(z)}\, \mathrm{d}z \\
&= \int q(z) \log \frac{q(z)}{p_\theta(z \mid x)}\, \mathrm{d}z = D_{\mathrm{KL}}\big(q(z) \parallel p_\theta(z \mid x)\big) \ge 0
\end{aligned}
$$

移项就得到了连接 EM 算法与 VAE 的核心恒等式：

$$
\log p_\theta(x) = \mathrm{ELBO}(q, \theta) + D_{\mathrm{KL}}\big(q(z) \parallel p_\theta(z \mid x)\big)
$$

因为 KL 散度恒非负，且当且仅当两个分布完全相等 **$q(z) = p_\theta(z \mid x)$** 时 $D_{\mathrm{KL}} = 0$，下界恰好等于真实对数似然。

如果真实后验 $p(z \mid x, \theta^{(t)})$ 是**可以精确算出来的**（比如只有 $K$ 个离散簇的高斯混合模型 GMM），我们就交替执行两步优化，这就是 **EM（Expectation-Maximization）算法**：

1. **E 步（Expectation，消除间隙）**：固定上一轮参数 $\theta^{(t)}$，直接令 $q^{(t+1)}(z_i) = p(z_i \mid x_i, \theta^{(t)})$ 使 KL 散度归零，写出期望完整数据对数似然函数 $Q(\theta \mid \theta^{(t)}) = \sum_{i=1}^N \mathbb{E}_{z_i \sim p(z_i\mid x_i, \theta^{(t)})}[\log p(x_i, z_i \mid \theta)]$；
2. **M 步（Maximization，抬高下界）**：固定刚算出的后验权重 $q^{(t+1)}$，最大化 $Q$ 函数更新参数 $\theta^{(t+1)} = \arg\max_\theta Q(\theta \mid \theta^{(t)})$（保证每轮 $\log p(X \mid \theta^{(t+1)}) \ge \log p(X \mid \theta^{(t)})$ 单调不减）。

落在 **高斯混合模型（GMM）** 上，$p(x) = \sum_{k=1}^K \pi_k \mathcal{N}(x \mid \mu_k, \Sigma_k)$，隐变量 $z_i \in \{1,\dots,K\}$ 表示样本 $x_i$ 归属第几个高斯分量：

- **E 步算“责任度（Responsibility）”** $\gamma_{ik} = P(z_i = k \mid x_i, \theta^{(t)})$：
  $$
  \gamma_{ik} = \frac{\pi_k\, \mathcal{N}(x_i \mid \mu_k, \Sigma_k)}{\sum_{j=1}^{K} \pi_j\, \mathcal{N}(x_i \mid \mu_j, \Sigma_j)}
  $$
- **M 步按责任度做加权统计更新**（记有效样本数 $N_k = \sum_{i=1}^N \gamma_{ik}$）：
  $$
  \pi_k^{\text{new}} = \frac{N_k}{N}, \qquad \mu_k^{\text{new}} = \frac{1}{N_k}\sum_{i=1}^{N} \gamma_{ik} x_i, \qquad \Sigma_k^{\text{new}} = \frac{1}{N_k}\sum_{i=1}^{N} \gamma_{ik} (x_i - \mu_k^{\text{new}})(x_i - \mu_k^{\text{new}})^\top
  $$

**一轮极简手算体验**：设一维数据有两个点 $x_1 = 0, x_2 = 2$，用两个方差固定为 $\sigma_1^2 = \sigma_2^2 = 1$、混合权重固定 $\pi_1 = \pi_2 = 0.5$ 的一维高斯混合拟合，初始均值设为 $\mu_1^{(0)} = 0, \mu_2^{(0)} = 1$。

- **E 步**：对 $x_1 = 0$，两个高斯密度正比于 $e^{-(0-0)^2/2} = 1$ 与 $e^{-(0-1)^2/2} = e^{-0.5} \approx 0.6065$，故归属簇 1 的责任度 $\gamma_{11} = \frac{1}{1 + 0.6065} \approx 0.622$，$\gamma_{12} \approx 0.378$；对 $x_2 = 2$，密度正比于 $e^{-(2-0)^2/2} = e^{-2} \approx 0.1353$ 与 $e^{-(2-1)^2/2} = e^{-0.5} \approx 0.6065$，故 $\gamma_{21} = \frac{0.1353}{0.1353 + 0.6065} \approx 0.182$，$\gamma_{22} \approx 0.818$。
- **M 步更新均值**：$N_1 = 0.622 + 0.182 = 0.804$，$N_2 = 0.378 + 0.818 = 1.196$；新均值 $\mu_1^{(1)} = \frac{0.622 \times 0 + 0.182 \times 2}{0.804} \approx 0.453$，$\mu_2^{(1)} = \frac{0.378 \times 0 + 0.818 \times 2}{1.196} \approx 1.368$——一轮迭代后，$\mu_2$ 就明显向右侧样本 $2$ 靠拢了（K-Means 就是方差趋于 $0$ 时责任度退化为非 $0$ 即 $1$ 硬指派的极限特例）。

---

## 六、变分自编码器（VAE）与条件变分自编码器（CVAE）的 ELBO 推导

如果从隐变量 $z \in \mathbb{R}^k$ 到观测图像 $x$ 的生成过程套了一层深层非线性神经网络解码器 $p_\theta(x \mid z)$，那分母积分 $p_\theta(x) = \int p(z) p_\theta(x \mid z)\,\mathrm{d}z$ 算不出来，真实后验 $p_\theta(z \mid x)$ 也无法解析求得，EM 算法的 E 步就走不通了。

Kingma 与 Welling 提出的 **VAE（Variational Autoencoder）** 用另一个参数为 $\phi$ 的神经网络（**编码器 Encoder**）输出一个好算的高斯变分分布 $q_\phi(z \mid x) = \mathcal{N}\big(z;\, \mu_\phi(x), \mathrm{diag}(\sigma_\phi^2(x))\big)$ 去近似不可解的真实后验 $p_\theta(z \mid x)$，然后同时用梯度下降联合优化 $(\theta, \phi)$ 最大化证据下界 $\mathrm{ELBO}(\theta, \phi; x)$。

### 1. 标准 VAE 的 ELBO 两项拆解与重参数化技巧

把 $p_\theta(x, z) = p(z)\, p_\theta(x \mid z)$ 代入前面证好的 ELBO 定义，拆开对数：

$$
\begin{aligned}
\mathrm{ELBO}(\theta, \phi; x) &= \mathbb{E}_{q_\phi(z \mid x)}\!\left[ \log \frac{p_\theta(x \mid z)\, p(z)}{q_\phi(z \mid x)} \right] \\
&= \mathbb{E}_{q_\phi(z \mid x)}\big[\log p_\theta(x \mid z)\big] - \int q_\phi(z \mid x) \log \frac{q_\phi(z \mid x)}{p(z)}\, \mathrm{d}z \\
&= \underbrace{\mathbb{E}_{q_\phi(z \mid x)}\big[\log p_\theta(x \mid z)\big]}_{\text{期望对数似然(重构项: 解码器)}} - \underbrace{D_{\mathrm{KL}}\big(q_\phi(z \mid x) \parallel p(z)\big)}_{\text{先验正则项(KL 散度: 编码器)}}
\end{aligned}
$$

每一项的工程实现对应如下：

- **第一项重构项**：若解码器假设 $x \mid z \sim \mathcal{N}(\hat{x}_\theta(z), \sigma_x^2 I)$，最大化 $\log p_\theta(x \mid z)$ 等价于**最小化重构均方误差 $\lVert x - \hat{x}_\theta(z) \rVert_2^2$**（若 $x \in \{0,1\}^D$ 服从伯努利分布，则对应**二元交叉熵损失**）；
- **第二项 KL 正则项**：取标准正态先验 $p(z) = \mathcal{N}(\mathbf{0}, I_k)$，把编码器输出的对角高斯 $q_\phi(z \mid x) = \mathcal{N}(\mu, \mathrm{diag}(\sigma_1^2, \dots, \sigma_k^2))$ 代入多元高斯 KL 公式，无需采样直接有闭式解：
  $$
  D_{\mathrm{KL}}\big(q_\phi(z \mid x) \parallel \mathcal{N}(\mathbf{0}, I_k)\big) = \frac{1}{2} \sum_{j=1}^{k} \big(\mu_j^2 + \sigma_j^2 - \ln \sigma_j^2 - 1\big)
  $$
  它防止编码器把方差 $\sigma_j \to 0$ 退化成孤立点（普通 AE 的隐空间缺乏约束，随机采 $z$ 解码多为乱码；而 VAE 靠 KL 项把所有样本的后验分布约束在标准正态附近拼成连续隐空间，因而**具备采样生成新数据的能力**）；
- **重参数化技巧（Reparameterization Trick）**：训练第一项时要从 $z \sim \mathcal{N}(\mu_\phi(x), \mathrm{diag}(\sigma_\phi^2(x)))$ 里随机采样喂给解码器，但“随机采样节点”本身不可导，反向传播梯度传不回编码器参数 $\phi$。我们把随机源剥离到外部无参标准正态噪声 $\epsilon \sim \mathcal{N}(\mathbf{0}, I)$ 上，改写为确定性可导变换：
  $$
  z = \mu_\phi(x) + \sigma_\phi(x) \odot \epsilon, \qquad \epsilon \sim \mathcal{N}(\mathbf{0}, I)
  $$
  $z$ 的分布不变，而从 $\mu_\phi, \sigma_\phi$ 到 $z$ 变成了加法和乘法，梯度即可正常回传。

### 2. 条件变分自编码器（CVAE）两种图结构的联合分解与 ELBO 推导

在条件生成任务（如给定带掩码图像或类别标签 $x$，生成目标结果 $y$，隐变量为 $z$）中，我们的目标是最大化**条件对数似然 $\log p_\theta(y \mid x)$**，引入变分近似后验 $q_\phi(z \mid y, x)$ 逼近真实后验 $p_\theta(z \mid y, x)$。邓岳老师课件与 2025 秋期末计算题对比了两种不同的生成概率图模型（PGM）结构：

- **图结构（1）（条件先验型：有边 $x \to z,\ x \to y,\ z \to y$）**：
  给定条件 $x$ 后，隐变量 $z$ 先由条件先验 $p_\theta(z \mid x)$ 生成，再与 $x$ 共同生成 $y$，故条件联合分布因子分解为：
  $$
  p_\theta(y, z \mid x) = p_\theta(z \mid x)\, p_\theta(y \mid x, z)
  $$
- **图结构（2）（独立先验型：仅有边 $x \to y,\ z \to y$，无 $x \to z$ 边）**：
  在未观测到 $y$ 时，隐变量 $z$ 与条件变量 $x$ **先验相互独立**（即 $p(z \mid x) = p(z)$，常取 $\mathcal{N}(\mathbf{0}, I)$），故条件联合分布退化为：
  $$
  p_\theta(y, z \mid x) = p(z)\, p_\theta(y \mid x, z)
  $$
  （注意：即便图（2）里先验 $z \perp x$，一旦训练时**观测到了子节点 $y$**，在有向图碰撞结构 $x \to y \leftarrow z$ 下，$z$ 与 $x$ 在后验中不再独立，因此推断网络依然写成依赖两者的 $q_\phi(z \mid y, x)$。）

从 $\log p_\theta(y \mid x)$ 推出 ELBO 等价形式的标准四步推导如下：

1. **边缘化展开并插入变分分布 $q_\phi(z \mid y, x)$**：
   $$
   \log p_\theta(y \mid x) = \log \int p_\theta(y, z \mid x)\, \mathrm{d}z = \log \int q_\phi(z \mid y, x) \frac{p_\theta(y, z \mid x)}{q_\phi(z \mid y, x)}\, \mathrm{d}z = \log \mathbb{E}_{q_\phi(z \mid y, x)}\!\left[\frac{p_\theta(y, z \mid x)}{q_\phi(z \mid y, x)}\right]
   $$
2. **应用凹函数 $\log$ 的 Jensen 不等式得证据下界 ELBO**：
   $$
   \log p_\theta(y \mid x) \ge \mathbb{E}_{q_\phi(z \mid y, x)}\!\left[\log \frac{p_\theta(y, z \mid x)}{q_\phi(z \mid y, x)}\right] = \mathrm{ELBO}(\theta, \phi; y, x)
   $$
3. **代入图（1）的因子分解 $p_\theta(y, z \mid x) = p_\theta(y \mid x, z)\, p_\theta(z \mid x)$ 拆分为“期望对数似然 $-$ KL 散度”**：
   $$
   \begin{aligned}
   \mathrm{ELBO}_{(1)} &= \int q_\phi(z \mid y, x) \log \frac{p_\theta(y \mid x, z)\, p_\theta(z \mid x)}{q_\phi(z \mid y, x)}\, \mathrm{d}z \\
   &= \int q_\phi(z \mid y, x) \log p_\theta(y \mid x, z)\, \mathrm{d}z - \int q_\phi(z \mid y, x) \log \frac{q_\phi(z \mid y, x)}{p_\theta(z \mid x)}\, \mathrm{d}z \\
   &= \mathbb{E}_{q_\phi(z \mid y, x)}\big[\log p_\theta(y \mid x, z)\big] - D_{\mathrm{KL}}\big(q_\phi(z \mid y, x) \parallel p_\theta(z \mid x)\big)
   \end{aligned}
   $$
4. **同理代入图（2）的因子分解 $p_\theta(y, z \mid x) = p_\theta(y \mid x, z)\, p(z)$**：
   把先验项 $p_\theta(z \mid x)$ 替换为无条件先验 $p(z)$，即得：
   $$
   \mathrm{ELBO}_{(2)} = \mathbb{E}_{q_\phi(z \mid y, x)}\big[\log p_\theta(y \mid x, z)\big] - D_{\mathrm{KL}}\big(q_\phi(z \mid y, x) \parallel p(z)\big)
   $$

---

## 七、实战引导题

**思考与小练 1**：设有 6 封训练邮件用于训练二分类朴素贝叶斯垃圾邮件过滤器：

- 垃圾邮件（$Y=1$，共 3 封）：邮件 1 含词 $(\text{免费}=1, \text{会议}=0)$，邮件 2 含词 $(1, 0)$，邮件 3 含词 $(1, 1)$；
- 正常邮件（$Y=0$，共 3 封）：邮件 4 含词 $(0, 1)$，邮件 5 含词 $(0, 1)$，邮件 6 含词 $(0, 0)$。

现收到一封新邮件 $x^* = (\text{免费}=0, \text{会议}=0)$。
（1）若**不使用**拉普拉斯平滑，算出的 $P(Y=1 \mid x^*)$ 是多少？暴露了什么问题？
（2）采用**拉普拉斯平滑**（每个二值属性取值数 $S_j = 2$，类别数 $\lvert \mathcal{Y} \rvert = 2$），手算两类后验概率并给出分类结果。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先数每类下各属性取 $0$ 的频次；平滑时类先验分母为 $6 + 2 = 8$，条件概率分母为 $3 + 2 = 5$。

**完整解答**：

1. **无平滑计算**：在 3 封垃圾邮件中，`免费 = 0` 出现了 $0$ 次，于是 $\hat{P}(\text{免费}=0 \mid Y=1) = \frac{0}{3} = 0$，导致分子 $\hat{P}(Y=1)\hat{P}(\text{免费}=0\mid Y=1)\hat{P}(\text{会议}=0\mid Y=1) = 0.5 \times 0 \times \frac{2}{3} = 0$，后验概率直接被一票否决压成 $0$。
2. **拉普拉斯平滑计算**：
   - 先验：$\hat{P}(Y=1) = \frac{3+1}{6+2} = \frac{4}{8} = 0.5$，$\hat{P}(Y=0) = \frac{3+1}{6+2} = 0.5$；
   - 对 $Y=1$（垃圾）：`免费=0` 计 $0$ 次 $\implies \frac{0+1}{3+2} = \frac{1}{5} = 0.2$；`会议=0` 计 $2$ 次 $\implies \frac{2+1}{3+2} = \frac{3}{5} = 0.6$。未归一化打分为 $0.5 \times 0.2 \times 0.6 = 0.06$；
   - 对 $Y=0$（正常）：`免费=0` 计 $3$ 次 $\implies \frac{3+1}{3+2} = \frac{4}{5} = 0.8$；`会议=0` 计 $1$ 次 $\implies \frac{1+1}{3+2} = \frac{2}{5} = 0.4$。未归一化打分为 $0.5 \times 0.8 \times 0.4 = 0.16$；
   - 归一化后验：$P(Y=1 \mid x^*) = \frac{0.06}{0.06 + 0.16} = \frac{3}{11} \approx 27.3\%$，$P(Y=0 \mid x^*) = \frac{8}{11} \approx 72.7\%$，判为**正常邮件（$Y=0$）**。

</details>

**思考与小练 2**：用 Jensen 不等式严格证明：对任意两个离散（或连续）概率分布 $p(x)$ 与 $q(x)$（满足支集包含关系），Kullback-Leibler 散度 $D_{\mathrm{KL}}(p \parallel q) = \sum_x p(x) \ln \frac{p(x)}{q(x)} \ge 0$（即 Gibbs 不等式），并指出等号成立的充要条件。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：为了套凹函数 $\ln(\cdot)$，先把 $-\ln \frac{p(x)}{q(x)}$ 改写成 $\ln \frac{q(x)}{p(x)}$，再对分布 $p(x)$ 求期望。

**完整解答**：

给 $D_{\mathrm{KL}}(p \parallel q)$ 添一个负号把真数的分子分母倒过来（仅在 $p(x) > 0$ 的支集上求和）：

$$
-D_{\mathrm{KL}}(p \parallel q) = \sum_{x: p(x)>0} p(x) \ln \frac{q(x)}{p(x)} = \mathbb{E}_{x \sim p}\!\left[\ln \frac{q(X)}{p(X)}\right]
$$

由于 $\ln''(u) = -\frac{1}{u^2} < 0$，$\ln(\cdot)$ 是定义域 $(0, +\infty)$ 上的**严格凹函数**。由 Jensen 不等式得：

$$
\mathbb{E}_{x \sim p}\!\left[\ln \frac{q(X)}{p(X)}\right] \le \ln \left( \mathbb{E}_{x \sim p}\!\left[\frac{q(X)}{p(X)}\right] \right) = \ln \left( \sum_{x: p(x)>0} p(x) \frac{q(x)}{p(x)} \right) = \ln \left( \sum_{x: p(x)>0} q(x) \right) \le \ln 1 = 0
$$

两边同乘 $-1$ 即得 **$D_{\mathrm{KL}}(p \parallel q) \ge 0$**。
等号成立当且仅当严格凹函数内部的随机变量 $\frac{q(X)}{p(X)}$ 以概率 $1$ 为常数 $c$（即 $q(x) = c \cdot p(x)$），同时要求最后一步 $\sum_{x: p(x)>0} q(x) = 1$；对两边求和 $1 = c \sum p(x) = c \implies c = 1$，故充要条件是**对一切 $x$ 均有 $p(x) = q(x)$**（连续情形为几乎处处相等）。

**易错提醒**：KL 散度**不满足对称性**（一般 $D_{\mathrm{KL}}(p \parallel q) \ne D_{\mathrm{KL}}(q \parallel p)$）也不满足三角不等式，因此它只能叫“散度”而不能叫严格意义上的“距离度量”。在 ELBO 项 $D_{\mathrm{KL}}(q_\phi \parallel p)$ 中，看准变分分布 $q_\phi$ 在竖线左边、先验 $p$ 在竖线右边。

</details>

**思考与小练 3**：单细胞转录组建模（邓岳老师课件 scVI 模型简化版）中，每个样本包含批次条件变量 $s$（观测）、测序读数 $x$（观测），以及两个相互独立的连续隐变量 $z$（生物状态）和 $l$（测序深度因子）。生成概率图的有向边为：$z \to x$，$l \to x$，$s \to x$（$z, l, s$ 之间无边）。若采用平均场因式分解变分分布 $q_\phi(z, l \mid x, s) = q_\phi(z \mid x, s)\, q_\phi(l \mid x, s)$，请写出 $\log p_\theta(x \mid s)$ 对应的 ELBO 最终化简形式（用期望对数似然与 KL 散度表示）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先看图写出 $p_\theta(x, z, l \mid s) = p(z) p(l) p_\theta(x \mid z, l, s)$，代入双隐变量 ELBO 拆分对数，利用 $\int q(z)q(l)\,\mathrm{d}z\mathrm{d}l$ 各自积掉无关变量即可。

**完整解答**：

1. 由图结构知 $z, l$ 与条件 $s$ 均先验独立，故 $p_\theta(x, z, l \mid s) = p_\theta(x \mid z, l, s)\, p(z)\, p(l)$。
2. 对 $\log p_\theta(x \mid s)$ 应用 Jensen 不等式并代入平均场变分分布 $q_\phi(z, l \mid x, s) = q_\phi(z \mid x, s)\, q_\phi(l \mid x, s)$：
   $$
   \begin{aligned}
   \mathrm{ELBO} &= \mathbb{E}_{q_\phi(z, l \mid x, s)}\!\left[\log \frac{p_\theta(x \mid z, l, s)\, p(z)\, p(l)}{q_\phi(z \mid x, s)\, q_\phi(l \mid x, s)}\right] \\
   &= \mathbb{E}_{q_\phi(z, l \mid x, s)}\big[\log p_\theta(x \mid z, l, s)\big] - \mathbb{E}_{q_\phi(z \mid x, s)}\!\left[\log \frac{q_\phi(z \mid x, s)}{p(z)}\right] - \mathbb{E}_{q_\phi(l \mid x, s)}\!\left[\log \frac{q_\phi(l \mid x, s)}{p(l)}\right] \\
   &= \mathbb{E}_{q_\phi(z, l \mid x, s)}\big[\log p_\theta(x \mid z, l, s)\big] - D_{\mathrm{KL}}\big(q_\phi(z \mid x, s) \parallel p(z)\big) - D_{\mathrm{KL}}\big(q_\phi(l \mid x, s) \parallel p(l)\big)
   \end{aligned}
   $$
   规律很清楚：**模型中有几个相互先验独立且在变分后验中拆开的隐变量，ELBO 里就会拆出几项对应的 KL 散度惩罚项**。

</details>
