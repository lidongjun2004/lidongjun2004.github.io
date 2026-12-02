---
title: "第三讲 · 概率密度估计：最大似然与贝叶斯参数估计"
description: "衔接两步贝叶斯决策的现实缺口，完整推演六大分布的最大似然估计、方差有偏性与贝塞尔校正，并对比贝叶斯参数估计与非参数核密度方法"
date: 2026-08-22
updated: 2026-12-03
tags: ["数学", "AI"]
---

上一讲我们证明了贝叶斯决策是理论上的最优分类器，但那里藏着一个在真实工程里几乎永远不成立的前提：**谁来直接告诉你类条件概率密度 $p(\mathbf{x} \mid \omega_i)$ 的精确公式？**

回到医院验血的例子，自然界从来没有哪本说明书写着“健康人某项指标精确服从均值 $4.50$、方差 $0.36$ 的高斯分布”。现实中我们手里拿到的只有一张表格——里面躺着 $N_1$ 个确诊健康人的化验读数和 $N_2$ 个确诊患者的化验读数。要想让贝叶斯决策真正落地，必须拆成**基于样本的两步贝叶斯决策**：

- **第一步（密度估计）**：从各类训练样本集出发，估计出先验概率 $\hat{P}(\omega_i) = \frac{N_i}{N}$ 和类条件密度 $\hat{p}(\mathbf{x} \mid \omega_i)$；
- **第二步（代入判决）**：把估计出来的 $\hat{P}(\omega_i)$ 和 $\hat{p}(\mathbf{x} \mid \omega_i)$ 代回第二讲的后验概率或条件风险公式做分类。

这一讲专门解决第一步：怎么从有限个样本点里把整条概率密度曲线恢复出来？根据手头掌握的先验知识多少，共有三条路线：

1. **监督参数估计**（本讲主角）：样本带类别标签，且我们知道密度函数的解析长相（比如单峰钟形就设正态分布、等待间隔就设指数分布），唯一不知道的只是公式里的几个参数 $\boldsymbol{\theta}$。主流武器是**最大似然估计（MLE）**和**贝叶斯参数估计**。
2. **非监督参数估计**：知道密度长相（比如由 $K$ 个高斯分布混合而成），但样本没有类别标签，不知道哪个点来自哪个高斯分量——这将在第六讲用 **GMM + EM 算法**解决。
3. **非参数估计**：连密度函数是单峰还是三峰都一无所知，不敢乱设公式，直接拿局部窗口统计频率——包括**直方图法、Parzen 窗法与 $k_N$ 近邻法**。

---

## 一、最大似然估计（MLE）的核心假设与五步套路

### 1. 四条前提假设与频率学派视角（2026 春选择第 2 题考点）

先用最朴素的直觉理解“最大似然”：假设袋子里装满了硬币，不知道正面概率 $p$ 是 $0.1$ 还是 $0.8$。你独立连抛了 $10$ 次，结果出现了 $8$ 次正面、$2$ 次反面。如果 $p = 0.1$，出现这种结果的概率只有 $\binom{10}{8} 0.1^8 0.9^2 \approx 0.00000036$，几乎不可能撞上；如果 $p = 0.8$，出现这组结果的概率高达 $0.302$。**既然这批样本已经在一次真实抽样中发生了，我们就反过来挑选那个“让眼前这批已观测样本出现可能性最大”的参数值，作为真实参数的估计**——这就是最大似然原理（Maximum Likelihood Estimation, MLE）。

在模式识别里使用 MLE 时，底层默认遵守四条基本假设：

1. **参数 $\boldsymbol{\theta}$ 是未知但固定不变的确定常数**（它不是随机变量，没有先验概率分布——这是 MLE 与后面贝叶斯估计最根本的分水岭！）；
2. 同一类训练样本集 $\mathcal{D} = \{\mathbf{x}_1, \mathbf{x}_2, \dots, \mathbf{x}_N\}$ 是按真实密度 $p(\mathbf{x} \mid \boldsymbol{\theta})$ **独立同分布（i.i.d.）**抽取出来的；
3. 类条件密度 $p(\mathbf{x} \mid \omega_j, \boldsymbol{\theta}_j)$ 的函数形式已知，只有有限维参数向量 $\boldsymbol{\theta}_j$ 未知；
4. 不同类别的参数 $\boldsymbol{\theta}_1, \dots, \boldsymbol{\theta}_c$ 在函数结构上相互独立——也就是说第 $1$ 类的样本不包含关于第 $2$ 类参数的任何信息，我们可以把 $c$ 个类别彻底拆开，每次只盯着**单独某一类的 $N$ 个样本**去求它的 $\hat{\boldsymbol{\theta}}$（下面推导全部省略类别下标 $\omega_j$）。

### 2. 似然函数、对数技巧与通用求解五步法

由于 $N$ 个样本独立同分布，抽到这整批样本集 $\mathcal{D}$ 的联合概率密度就等于每个样本密度连乘。当我们把样本 $\mathbf{x}_1, \dots, \mathbf{x}_N$ 固定为已知观测常数、反过来把 $\boldsymbol{\theta}$ 看作自变量时，这个乘积函数就称为参数 $\boldsymbol{\theta}$ 的**似然函数（Likelihood Function）**：

$$
L(\boldsymbol{\theta}) = p(\mathbf{x}_1, \mathbf{x}_2, \dots, \mathbf{x}_N \mid \boldsymbol{\theta}) = \prod_{k=1}^N p(\mathbf{x}_k \mid \boldsymbol{\theta})
$$

最大似然估计量就是使 $L(\boldsymbol{\theta})$ 在参数可行域 $\Theta$ 内取最大值的点：

$$
\hat{\boldsymbol{\theta}}_{\mathrm{MLE}} = \arg\max_{\boldsymbol{\theta} \in \Theta} L(\boldsymbol{\theta})
$$

直接对 $N$ 项乘积求导会陷入冗长的乘法求导链（$(uvw)' = u'vw + uv'w + uvw'$），而且指数函数外面的系数连乘极难化简。由于自然对数 $\ln(\cdot)$ 在 $(0, +\infty)$ 上是**严格单调递增函数**，最大化 $L(\boldsymbol{\theta})$ 与最大化它的对数 $\ell(\boldsymbol{\theta}) = \ln L(\boldsymbol{\theta})$ 拥有完全相同的最优参数点！取对数后，连乘瞬间拆成连加，指数外衣直接脱落：

$$
\ell(\boldsymbol{\theta}) = \ln L(\boldsymbol{\theta}) = \sum_{k=1}^N \ln p(\mathbf{x}_k \mid \boldsymbol{\theta})
$$

考场上遇到任何常规光滑分布的 MLE 计算题，严格按以下**固定五步法**书写绝不丢分：

1. **列似然函数**：写出独立同分布连乘式 $L(\boldsymbol{\theta}) = \prod_{k=1}^N p(\mathbf{x}_k \mid \boldsymbol{\theta})$，标明参数定义域与样本支撑集约束；
2. **取自然对数**：化积为和，展开整理出 $\ell(\boldsymbol{\theta}) = \sum_{k=1}^N \ln p(\mathbf{x}_k \mid \boldsymbol{\theta})$，把与 $\boldsymbol{\theta}$ 无关的常数项单独归拢；
3. **对参数求偏导（梯度）**：单参数算 $\frac{\mathrm{d}\ell}{\mathrm{d}\theta}$，多参数对每一分量分别求偏导 $\nabla_{\boldsymbol{\theta}} \ell(\boldsymbol{\theta})$；
4. **令导数为零解似然方程**：由 $\nabla_{\boldsymbol{\theta}} \ell(\boldsymbol{\theta}) = \mathbf{0}$ 解出驻点 $\hat{\boldsymbol{\theta}}$；
5. **检查边界与极大值条件**：核对二阶导是否小于 $0$（确认是极大而非极小），并确认解落在参数合法定义域内——**若导数恒不为零（如均匀分布），立刻停止求导，回到第 1 步利用单调性与定义域边界夹逼求解！**

---

## 二、六大常考分布的 MLE 完整推导与手算算例

### 1. 单变量正态分布 $\mathcal{N}(\mu, \sigma^2)$

设样本 $x_1, \dots, x_N \stackrel{\text{i.i.d.}}{\sim} \mathcal{N}(\mu, \sigma^2)$，未知参数有两个。为了避免求导时反复乘链式法则里的 $2\sigma$，一个小技巧是**直接把 $\theta_1 = \mu$ 和整体方差 $\theta_2 = \sigma^2 > 0$ 当作两个待估参数**：

单样本密度为 $p(x_k \mid \theta_1, \theta_2) = (2\pi \theta_2)^{-1/2} \exp\bigl[-\frac{(x_k - \theta_1)^2}{2\theta_2}\bigr]$。按五步法写出对数似然函数：

$$
\ell(\theta_1, \theta_2) = -\frac{N}{2}\ln(2\pi) - \frac{N}{2}\ln \theta_2 - \frac{1}{2\theta_2}\sum_{k=1}^N (x_k - \theta_1)^2
$$

分别对 $\theta_1$ 和 $\theta_2$ 求偏导并令其为 $0$：

$$
\frac{\partial \ell}{\partial \theta_1} = \frac{1}{\theta_2}\sum_{k=1}^N (x_k - \theta_1) = 0 \implies \sum_{k=1}^N x_k - N\hat{\theta}_1 = 0
$$

$$
\frac{\partial \ell}{\partial \theta_2} = -\frac{N}{2\theta_2} + \frac{1}{2\theta_2^2}\sum_{k=1}^N (x_k - \theta_1)^2 = 0
$$

由第一式立即解出均值估计，再代入第二式两端同乘 $2\hat{\theta}_2^2 / N$，得到：

$$
\hat{\mu}_{\mathrm{MLE}} = \frac{1}{N}\sum_{k=1}^N x_k = \bar{x}, \qquad \hat{\sigma}_{\mathrm{MLE}}^2 = \frac{1}{N}\sum_{k=1}^N (x_k - \hat{\mu}_{\mathrm{MLE}})^2
$$

注意看清分母：**MLE 推出来的方差估计，分母千真万确是 $N$，不是 $N-1$！** 举例：观测到 $5$ 个样本 $\{1, 2, 3, 4, 5\}$，则 $\hat{\mu} = \frac{15}{5} = 3$，离差平方和为 $(1-3)^2 + (2-3)^2 + 0 + 1^2 + 2^2 = 10$，故 $\hat{\sigma}_{\mathrm{MLE}}^2 = \frac{10}{5} = 2$。

### 2. 多维正态分布 $\mathcal{N}(\boldsymbol{\mu}, \boldsymbol{\Sigma})$ 与二维矩阵手算

推广到 $d$ 维向量样本 $\mathbf{x}_1, \dots, \mathbf{x}_N \in \mathbb{R}^d$，对数似然函数为：

$$
\ell(\boldsymbol{\mu}, \boldsymbol{\Sigma}) = -\frac{Nd}{2}\ln(2\pi) - \frac{N}{2}\ln \lvert \boldsymbol{\Sigma} \rvert - \frac{1}{2}\sum_{k=1}^N (\mathbf{x}_k - \boldsymbol{\mu})^{\mathsf{T}} \boldsymbol{\Sigma}^{-1} (\mathbf{x}_k - \boldsymbol{\mu})
$$

利用向量微积分公式 $\nabla_{\boldsymbol{\mu}} [(\mathbf{x}_k - \boldsymbol{\mu})^{\mathsf{T}} \boldsymbol{\Sigma}^{-1} (\mathbf{x}_k - \boldsymbol{\mu})] = -2\boldsymbol{\Sigma}^{-1}(\mathbf{x}_k - \boldsymbol{\mu})$，令关于 $\boldsymbol{\mu}$ 的梯度为零向量：

$$
\boldsymbol{\Sigma}^{-1} \sum_{k=1}^N (\mathbf{x}_k - \hat{\boldsymbol{\mu}}) = \mathbf{0}
$$

左乘正定矩阵 $\boldsymbol{\Sigma}$ 消去 $\boldsymbol{\Sigma}^{-1}$（可见**无论 $\boldsymbol{\Sigma}$ 已知还是未知，均值的 MLE 公式完全不变**），再结合矩阵迹与行列式求导 $\frac{\partial \ln \lvert \boldsymbol{\Sigma}^{-1} \rvert}{\partial \boldsymbol{\Sigma}^{-1}} = \boldsymbol{\Sigma}$、$\frac{\partial \operatorname{tr}(\boldsymbol{\Sigma}^{-1}\mathbf{A})}{\partial \boldsymbol{\Sigma}^{-1}} = \mathbf{A}^{\mathsf{T}}$，可得多维正态的 MLE 闭式解：

$$
\hat{\boldsymbol{\mu}} = \frac{1}{N}\sum_{k=1}^N \mathbf{x}_k, \qquad \hat{\boldsymbol{\Sigma}} = \frac{1}{N}\sum_{k=1}^N (\mathbf{x}_k - \hat{\boldsymbol{\mu}})(\mathbf{x}_k - \hat{\boldsymbol{\mu}})^{\mathsf{T}}
$$

看清 $(\mathbf{x}_k - \hat{\boldsymbol{\mu}})(\mathbf{x}_k - \hat{\boldsymbol{\mu}})^{\mathsf{T}}$ 的维度形状：列向量 $(d \times 1)$ 乘行向量 $(1 \times d)$，结果是一个 **$d \times d$ 的外积矩阵**（而不是一个数）！我们亲手拿 $N = 3$ 个二维样本算一遍：设 $\mathbf{x}_1 = \begin{pmatrix} 1 \\ 2 \end{pmatrix}, \mathbf{x}_2 = \begin{pmatrix} 2 \\ 1 \end{pmatrix}, \mathbf{x}_3 = \begin{pmatrix} 3 \\ 3 \end{pmatrix}$。

- **先算样本均值向量**：$\hat{\boldsymbol{\mu}} = \frac{1}{3}\begin{pmatrix} 1+2+3 \\ 2+1+3 \end{pmatrix} = \begin{pmatrix} 2 \\ 2 \end{pmatrix}$；
- **算出三个去中心化离差列向量**：$\mathbf{d}_1 = \begin{pmatrix} -1 \\ 0 \end{pmatrix}, \mathbf{d}_2 = \begin{pmatrix} 0 \\ -1 \end{pmatrix}, \mathbf{d}_3 = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$（验算：$\mathbf{d}_1 + \mathbf{d}_2 + \mathbf{d}_3 = \mathbf{0}$）；
- **逐个算 $2 \times 2$ 外积再取算术平均**：

$$
\hat{\boldsymbol{\Sigma}} = \frac{1}{3}\left[ \begin{pmatrix} -1 \\ 0 \end{pmatrix}(-1, 0) + \begin{pmatrix} 0 \\ -1 \end{pmatrix}(0, -1) + \begin{pmatrix} 1 \\ 1 \end{pmatrix}(1, 1) \right] = \frac{1}{3}\left[ \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix} + \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix} + \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix} \right] = \begin{pmatrix} 2/3 & 1/3 \\ 1/3 & 2/3 \end{pmatrix}
$$

### 3. 指数分布、伯努利分布与泊松分布（2026 春填空第 3 题直考）

这三个单参数分布在期末填空与简答计算中轮番登场，一次推熟：

- **指数分布**（2026 春真题原题）：$p(x \mid \lambda) = \lambda e^{-\lambda x}\ (x \ge 0, \lambda > 0)$。对 $N$ 个样本，似然函数 $L(\lambda) = \lambda^N \exp\bigl(-\lambda \sum_{k=1}^N x_k\bigr)$，取对数得 $\ell(\lambda) = N\ln \lambda - \lambda \sum_{k=1}^N x_k$。求导置零：

$$
\frac{\mathrm{d}\ell}{\mathrm{d}\lambda} = \frac{N}{\lambda} - \sum_{k=1}^N x_k = 0 \implies \hat{\lambda}_{\mathrm{MLE}} = \frac{N}{\sum_{k=1}^N x_k} = \frac{1}{\bar{x}}
$$

二阶导 $-\frac{N}{\lambda^2} < 0$，确为极大值。物理含义极其自然：指数分布的理论期望寿命是 $\frac{1}{\lambda}$，所以失效率 $\lambda$ 的最大似然估计正好是样本平均寿命 $\bar{x}$ 的倒数。

- **伯努利分布**：$P(x_k \mid p) = p^{x_k}(1-p)^{1-x_k}\ (x_k \in \{0, 1\}, 0 < p < 1)$。设 $N$ 个样本中共有 $m = \sum_{k=1}^N x_k$ 个 $1$，对数似然 $\ell(p) = m\ln p + (N-m)\ln(1-p)$。求导置零 $\frac{m}{p} - \frac{N-m}{1-p} = 0$，解得 $\hat{p}_{\mathrm{MLE}} = \frac{m}{N} = \bar{x}$（出现 $1$ 的样本频率）。
- **泊松分布**：$P(x_k \mid \lambda) = \frac{\lambda^{x_k} e^{-\lambda}}{x_k!}\ (x_k \in \{0, 1, 2, \dots\}, \lambda > 0)$。对数似然 $\ell(\lambda) = \bigl(\sum_{k=1}^N x_k\bigr)\ln \lambda - N\lambda - \sum_{k=1}^N \ln(x_k!)$。对 $\lambda$ 求导时阶乘常数项消失，得 $\frac{\sum x_k}{\lambda} - N = 0 \implies \hat{\lambda}_{\mathrm{MLE}} = \frac{1}{N}\sum_{k=1}^N x_k = \bar{x}$。

### 4. 求导失效经典反例：均匀分布 $U(0, \theta)$

如果考场上看到 $x_1, \dots, x_N \stackrel{\text{i.i.d.}}{\sim} U(0, \theta)$（$\theta > 0$ 未知），闭着眼睛套“取对数求导等于零”就会当场翻车！我们写出带指示约束的真实单样本密度：

$$
p(x_k \mid \theta) = \begin{cases} \dfrac{1}{\theta}, & 0 \le x_k \le \theta \\ 0, & \text{其他} \end{cases}
$$

要让 $N$ 个样本的乘积 $L(\theta) = \prod_{k=1}^N p(x_k \mid \theta)$ 不变成 $0$，**每一个观测到的样本 $x_k$ 都必须同时落在 $[0, \theta]$ 内部**！这等价于最大的那个样本也不能超过 $\theta$，即 $\theta \ge \max_{1 \le k \le N} x_k$。完整分段写出似然函数：

$$
L(\theta) = \begin{cases} \theta^{-N}, & \theta \ge \max_{1 \le k \le N} x_k \\ 0, & 0 < \theta < \max_{1 \le k \le N} x_k \end{cases}
$$

如果你在 $\theta \ge \max_k x_k$ 段硬求导，$\frac{\mathrm{d}}{\mathrm{d}\theta}(\theta^{-N}) = -N\theta^{-N-1} < 0$ **恒严格小于零，没有任何驻点**！但正因为导数恒负，说明在合法区间 $[\max_k x_k, +\infty)$ 上，$L(\theta) = \theta^{-N}$ 是一条**严格单调递减曲线**——$\theta$ 往左压得越小，$\theta^{-N}$ 就越高；而往左最远只能压到紧贴最大样本的边界点（一旦越过 $\max_k x_k$ 似然瞬间归零）！一左一右夹逼，唯一的最大值点就在左端点：

$$
\hat{\theta}_{\mathrm{MLE}} = \max_{1 \le k \le N} x_k
$$

同理，若是双参数均匀分布 $U(\theta_1, \theta_2)$，似然函数在 $\theta_1 \le \min_k x_k \le \max_k x_k \le \theta_2$ 时为 $(\theta_2 - \theta_1)^{-N}$，要让区间宽度 $\theta_2 - \theta_1$ 尽可能窄以最大化似然，必有 $\hat{\theta}_1 = \min_k x_k$，$\hat{\theta}_2 = \max_k x_k$。

---

## 三、有偏与无偏：为什么 MLE 方差总会系统性偏小

既然估计量 $\hat{\theta} = \hat{\theta}(x_1, \dots, x_N)$ 是样本的函数，换一批新抽样样本就会算出一个略微不同的估计值，因此**估计量本身是一个随机变量**。评价一个估计量准不准，第一条标尺就是看它在无数次重复抽样下的平均表现有没有跑偏：

- 若 $E[\hat{\theta}] = \theta$，称 $\hat{\theta}$ 是真实参数 $\theta$ 的**无偏估计（Unbiased Estimator）**；
- 若 $E[\hat{\theta}] \ne \theta$，称其为**有偏估计**，差值 $\operatorname{Bias}(\hat{\theta}) = E[\hat{\theta}] - \theta$ 称为偏差；若虽然有限样本有偏，但 $\lim_{N \to \infty} E[\hat{\theta}] = \theta$，则称为**渐近无偏**。

我们来严格检验正态分布的两个 MLE 估计量（已知 $E[x_k] = \mu, \operatorname{Var}(x_k) = E[(x_k - \mu)^2] = \sigma^2$，且各样本独立）：

首先看样本均值 $\hat{\mu} = \bar{x}$：由期望的线性性质，$E[\bar{x}] = \frac{1}{N}\sum_{k=1}^N E[x_k] = \frac{1}{N} \cdot N\mu = \mu$，**样本均值是严格无偏估计**。同时算出样本均值自身的方差备用：$\operatorname{Var}(\bar{x}) = E[(\bar{x} - \mu)^2] = \frac{1}{N^2}\sum_{k=1}^N \operatorname{Var}(x_k) = \frac{\sigma^2}{N}$。

再看 MLE 方差估计 $\hat{\sigma}_{\mathrm{MLE}}^2 = \frac{1}{N}\sum_{k=1}^N (x_k - \bar{x})^2$。为什么它会偏小？我们在括号里做一个经典的“减真均值 $\mu$ 再加真均值 $\mu$”拆项变形，一步不跳：

$$
\sum_{k=1}^N (x_k - \bar{x})^2 = \sum_{k=1}^N \bigl[(x_k - \mu) - (\bar{x} - \mu)\bigr]^2 = \sum_{k=1}^N (x_k - \mu)^2 - 2(\bar{x} - \mu)\underbrace{\sum_{k=1}^N (x_k - \mu)}_{= N(\bar{x} - \mu)} + \sum_{k=1}^N (\bar{x} - \mu)^2
$$

注意中间交叉项提取公因式 $(\bar{x} - \mu)$ 后，求和号正是 $N(\bar{x} - \mu)$，与第三项 $N(\bar{x} - \mu)^2$ 合并，得到极为漂亮的一个代数恒等式：

$$
\sum_{k=1}^N (x_k - \bar{x})^2 = \sum_{k=1}^N (x_k - \mu)^2 - N(\bar{x} - \mu)^2
$$

光看这个恒等式，物理直觉就已经跃然纸上了：因为 $-N(\bar{x} - \mu)^2 \le 0$，**样本点围绕自己重心 $\bar{x}$ 的距离平方和，永远小于等于它们围绕真实总体中心 $\mu$ 的距离平方和**！（因为 $\bar{x}$ 本来就是专门挑出来迁就这批特定样本的重心。）现在对等式两边同时取数学期望并除以 $N$：

$$
E\bigl[\hat{\sigma}_{\mathrm{MLE}}^2\bigr] = \frac{1}{N}\left( \sum_{k=1}^N E[(x_k - \mu)^2] - N E[(\bar{x} - \mu)^2] \right) = \frac{1}{N}\left( N\sigma^2 - N \cdot \frac{\sigma^2}{N} \right) = \frac{N - 1}{N}\sigma^2 < \sigma^2
$$

结论板上钉钉：

- **MLE 方差估计 $\hat{\sigma}_{\mathrm{MLE}}^2$ 是有偏估计（系统性偏小）**，极端情况 $N = 1$ 时只抽了一个点，$\bar{x} = x_1$，算出 $\hat{\sigma}_{\mathrm{MLE}}^2 = 0$，完全低估了离散度；当 $N \to \infty$ 时 $\frac{N-1}{N} \to 1$，它是**渐近无偏**的。
- **贝塞尔无偏校正（Bessel's Correction）**：要想得到对任意 $N \ge 2$ 都严格无偏的样本方差 $s^2$，只需在 $\hat{\sigma}_{\mathrm{MLE}}^2$ 上乘以修正因子 $\frac{N}{N-1}$，把分母改成 $N - 1$：

$$
s^2 = \frac{1}{N - 1}\sum_{k=1}^N (x_k - \bar{x})^2, \qquad E[s^2] = \sigma^2
$$

从自由度角度记也很容易：本来 $N$ 个独立偏差 $(x_k - \mu)$ 有 $N$ 个自由度，但因为真值 $\mu$ 未知，我们拿样本算出来的 $\bar{x}$ 顶替了它，给 $N$ 个离差强加了一条线性约束 $\sum_{k=1}^N (x_k - \bar{x}) = 0$（知道前 $N-1$ 个离差，最后一个就被唯一锁死了），独立信息只剩 $N - 1$ 份，自然应该除以 $N - 1$。

---

## 四、贝叶斯参数估计与非参数密度估计

### 1. 贝叶斯参数估计：把 $\theta$ 当随机变量化解小样本过拟合

再想一个尖锐场景：一枚外观非常规整的标准硬币，你只抛了 $N = 2$ 次，碰巧两次全朝上。按 MLE 公式 $\hat{p} = \frac{2}{2} = 1.0$，模型会武断宣称“这枚硬币背面出现的概率严格等于 $0$”！小样本下 MLE 只相信眼前的数据，完全忽略常识经验，极易过拟合。

**贝叶斯参数估计（Bayesian Estimation）**换了一套世界观：**把待估参数 $\theta$ 本身看作一个随机变量**，在还没看到样本前，先用一个**参数先验密度 $p(\theta)$** 表达我们的领域常识（比如普通硬币 $p$ 大概率聚集在 $0.5$ 附近）；拿到样本集 $\mathcal{D}$ 后，用贝叶斯公式把先验更新为**参数后验密度**：

$$
p(\theta \mid \mathcal{D}) = \frac{p(\mathcal{D} \mid \theta) p(\theta)}{\int_{\Theta} p(\mathcal{D} \mid \theta) p(\theta)\,\mathrm{d}\theta}
$$

如果我们需要输出一个具体的点估计值 $\hat{\theta}_B$，把第二讲的最小风险框架搬到连续参数空间，定义最常用的**平方误差损失函数** $\lambda(\hat{\theta}, \theta) = (\hat{\theta} - \theta)^2$，最小化条件风险：

$$
R(\hat{\theta} \mid \mathcal{D}) = \int_{\Theta} (\hat{\theta} - \theta)^2 p(\theta \mid \mathcal{D})\,\mathrm{d}\theta
$$

对 $\hat{\theta}$ 求导置零：$2\int_{\Theta} (\hat{\theta} - \theta) p(\theta \mid \mathcal{D})\,\mathrm{d}\theta = 0 \implies \hat{\theta}\underbrace{\int p(\theta \mid \mathcal{D})\,\mathrm{d}\theta}_{=1} = \int \theta p(\theta \mid \mathcal{D})\,\mathrm{d}\theta$，直接证得平方损失下的**贝叶斯最优参数估计就是参数的后验期望（后验均值）**：

$$
\hat{\theta}_B = E[\theta \mid \mathcal{D}] = \int_{\Theta} \theta p(\theta \mid \mathcal{D})\,\mathrm{d}\theta
$$

### 2. 具体数字算例：高斯均值贝叶斯学习如何随样本量 $N$ 平滑过渡

设一维样本 $x_k \sim \mathcal{N}(\mu, \sigma^2)$，已知噪声方差 $\sigma^2 = 4$，待估均值 $\mu$ 的先验分布为高斯共轭先验 $p(\mu) = \mathcal{N}(\mu_0, \sigma_0^2) = \mathcal{N}(0, 1)$（先验认为均值在 $0$ 附近）。现观测到样本均值 $\bar{x} = 5$。将高斯似然与高斯先验的指数二次型合并配方，可严格导出后验分布仍为高斯分布 $\mathcal{N}(\mu_N, \sigma_N^2)$，其后验均值（即贝叶斯估计量 $\hat{\mu}_B$）为先验均值 $\mu_0$ 与 MLE 样本均值 $\bar{x}$ 的加权平均：

$$
\hat{\mu}_B = \mu_N = \frac{N \sigma_0^2}{N \sigma_0^2 + \sigma^2}\,\bar{x} + \frac{\sigma^2}{N \sigma_0^2 + \sigma^2}\,\mu_0
$$

我们把具体数字 $\sigma^2 = 4, \sigma_0^2 = 1, \mu_0 = 0, \bar{x} = 5$ 代进去，看三个样本量档位发生了什么：

- 当 **$N = 1$**（仅 1 个孤立样本）：$\hat{\mu}_B = \frac{1 \times 1}{1 + 4} \times 5 + \frac{4}{5} \times 0 = 1.0$——数据太少不可全信，先验权重占 $80\%$，把激进的 $\bar{x}=5$ 稳稳拉回到 $1.0$；
- 当 **$N = 16$**（中等样本）：$\hat{\mu}_B = \frac{16}{16 + 4} \times 5 + \frac{4}{20} \times 0 = 4.0$——数据话语权上升到 $80\%$，估计值向样本均值靠拢；
- 当 **$N \to \infty$**（大样本极限）：$\frac{N\sigma_0^2}{N\sigma_0^2 + \sigma^2} \to 1$，先验权重归零，$\hat{\mu}_B \to \bar{x} = 5$，后验密度 $p(\mu \mid \mathcal{D})$ 收缩成集中在真实参数处的尖峰脉冲——这一动态收敛过程就叫做**贝叶斯学习**，大样本下贝叶斯估计与 MLE 殊途同归！

最终用于分类预测的类条件边缘密度，则是对所有可能的 $\theta$ 按后验概率做积分平均：$p(\mathbf{x} \mid \mathcal{D}) = \int p(\mathbf{x} \mid \theta) p(\theta \mid \mathcal{D})\,\mathrm{d}\theta$。

### 3. 非参数密度估计一句话抓手

如果数据分布根本写不出参数公式怎么办？所有非参数密度估计都建立在同一个局部概率近似上：一个样本落入体积为 $V_N$ 的极小邻域 $\mathcal{R}_N$ 的概率 $P \approx p(\mathbf{x}) V_N$；若 $N$ 个总样本里有 $k_N$ 个落入该邻域，用频率 $\frac{k_N}{N}$ 近似 $P$，立即得到统一密度公式：

$$
\hat{p}(\mathbf{x}) = \frac{k_N / N}{V_N} = \frac{k_N}{N V_N}
$$

- **直方图法**：事先把空间死板切成固定大小的小格子（宽了太粗糙抹平双峰，窄了到处是零不连续，且 $d$ 维空间格子数 $m^d$ 指数爆炸）；
- **Parzen 窗法（核密度估计）**：以待测点 $\mathbf{x}$ 为中心放一个固定体积 $V_N = h_N^d$ 的窗函数（如高斯核），去**数落进窗里的样本个数 $k_N$**（固定 $V_N$ 测 $k_N$）；
- **$k_N$ 近邻密度估计**：固定要圈进来的邻居个数 $k_N$（常取 $k_N = \sqrt{N}$），以 $\mathbf{x}$ 为中心向外吹气球直到恰好包住第 $k_N$ 个样本，去**量此时气球的体积 $V_N$**（固定 $k_N$ 测 $V_N$，样本密集区气球小分辨率高，稀疏区气球大不断裂，自适应性最好）。

---

## 五、考场速查与易错辨析清单

| 对比维度 | 最大似然估计（MLE） | 贝叶斯参数估计 |
| --- | --- | --- |
| **参数 $\theta$ 的身份** | **未知但确定的常数** | **服从先验分布 $p(\theta)$ 的随机变量** |
| **是否需要参数先验** | 不需要，完全由样本似然决定 | 需要给定先验密度 $p(\theta)$ |
| **求解结果形态** | 单点最优值 $\hat{\theta} = \arg\max L(\theta)$ | 完整的参数后验分布 $p(\theta \mid \mathcal{D})$（平方损失取后验均值） |
| **预测类条件密度** | 直接代入点估计 $p(\mathbf{x} \mid \hat{\theta})$ | 对参数后验做全概率积分 $\int p(\mathbf{x} \mid \theta)p(\theta \mid \mathcal{D})\,\mathrm{d}\theta$ |
| **样本量 $N \to \infty$** | 渐近一致收敛于真值 | 后验收缩为尖峰脉冲，结果与 MLE 一致 |

---

**思考与小练 1（2026 春填空真题改编：双参数瑞利/威布尔型密度 MLE 手算）**：某光电传感器背景幅值 $x > 0$ 服从瑞利分布，其概率密度函数为 $p(x \mid \theta) = \frac{x}{\theta} \exp\bigl(-\frac{x^2}{2\theta}\bigr)\ (x > 0, \theta > 0)$。现独立测得 $N = 4$ 个样本读数为 $\{1, 1, 2, 2\}$，请按五步法推导参数 $\theta$ 的最大似然估计表达式并算出具体数值。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：照着五步法写连乘、取对数（注意 $\ln(x_k / \theta) = \ln x_k - \ln \theta$，其中 $\ln x_k$ 对 $\theta$ 求导时是常数 $0$），不要被分子上的 $x$ 吓住。

**完整解答**：

- **第 1 步（似然函数）**：$L(\theta) = \prod_{k=1}^N \frac{x_k}{\theta}\exp\bigl(-\frac{x_k^2}{2\theta}\bigr) = \theta^{-N}\bigl(\prod_{k=1}^N x_k\bigr) \exp\bigl(-\frac{1}{2\theta}\sum_{k=1}^N x_k^2\bigr)$；
- **第 2 步（对数似然）**：$\ell(\theta) = \sum_{k=1}^N \ln x_k - N\ln \theta - \frac{1}{2\theta}\sum_{k=1}^N x_k^2$；
- **第 3 步（求一阶导置零）**：

$$
\frac{\mathrm{d}\ell}{\mathrm{d}\theta} = -\frac{N}{\theta} + \frac{1}{2\theta^2}\sum_{k=1}^N x_k^2 = 0
$$

- **第 4 步（解出估计量）**：两边同乘 $\theta^2 / N$（因 $\theta > 0$），得：

$$
\hat{\theta}_{\mathrm{MLE}} = \frac{1}{2N}\sum_{k=1}^N x_k^2
$$

- **第 5 步（二阶导检验与代值）**：在驻点处检查 $\ell'(\theta) = \frac{1}{2\theta^2}(\sum x_k^2 - 2N\theta)$，在 $\theta < \hat{\theta}$ 时为正、$\theta > \hat{\theta}$ 时为负，确为唯一全局极大值。代入样本 $\{1, 1, 2, 2\}$，$\sum x_k^2 = 1 + 1 + 4 + 4 = 10$，$2N = 8$，故 $\hat{\theta}_{\mathrm{MLE}} = \frac{10}{8} = 1.25$。

**易错提醒**：对 $-\frac{1}{2\theta}$ 求导结果是 $+\frac{1}{2\theta^2}$（负负得正），考场上常有人漏变正负号导致解出负数参数而卡壳；一旦解出正分布尺度参数为负，立刻回头检查负幂次求导符号！

</details>

**思考与小练 2（边界陷阱：平移指数分布的 MLE 为什么不能只求导）**：设电子元件的故障时间服从带保修门槛 $\theta$ 的平移指数分布：$p(x \mid \theta) = \exp\bigl(-(x - \theta)\bigr)$（当 $x \ge \theta$ 时成立；当 $x < \theta$ 时密度为 $0$）。给定独立同分布样本 $x_1, \dots, x_N$，求位置参数 $\theta$ 的最大似然估计 $\hat{\theta}_{\mathrm{MLE}}$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：和均匀分布 $U(0, \theta)$ 完全同理！先看支撑集条件 $x_k \ge \theta$ 对所有 $k=1,\dots,N$ 同时成立意味着 $\theta$ 不能超过谁？再看合法区间内似然函数随 $\theta$ 增大是单调增还是单调减？

**完整解答**：

要使全部 $N$ 个样本同时落在非零密度区 $x_k \ge \theta$ 内，参数 $\theta$ 必须小于等于每一个样本，即等价于**不能超过最小样本**：$\theta \le \min_{1 \le k \le N} x_k$。完整写出分段似然函数：

$$
L(\theta) = \begin{cases} \exp\left( N\theta - \sum_{k=1}^N x_k \right), & \theta \le \min_{1 \le k \le N} x_k \\ 0, & \theta > \min_{1 \le k \le N} x_k \end{cases}
$$

在合法区间 $(-\infty, \min_k x_k]$ 上，对数似然 $\ell(\theta) = N\theta - \sum_{k=1}^N x_k$ 对 $\theta$ 的导数恒为 $\ell'(\theta) = N > 0$，函数随 $\theta$ 严格单调递增！因此 $\theta$ 往右推得越大，似然值越高；而往右最远只能推到右边界 $\min_k x_k$（再往右一丁点似然立刻跌成 $0$）。故唯一最大似然估计为：

$$
\hat{\theta}_{\mathrm{MLE}} = \min_{1 \le k \le N} x_k
$$

**易错提醒**：凡是密度函数的非零区间端点含有待估参数 $\theta$（如 $0 \le x \le \theta$、$x \ge \theta$、$\theta_1 \le x \le \theta_2$），第一步永远是把“所有样本都在支撑集内”改写成关于 $\min x_k$ 或 $\max x_k$ 的不等式约束，切勿盲目求导置零。

</details>

**思考与小练 3（无偏性对比辨析：若真实均值 $\mu$ 已知，MLE 方差还有偏吗）**：在单变量正态分布 $\mathcal{N}(\mu, \sigma^2)$ 中，我们已经证明当 $\mu$ 未知时，$\hat{\sigma}_{\mathrm{MLE}}^2 = \frac{1}{N}\sum_{k=1}^N (x_k - \bar{x})^2$ 的期望是 $\frac{N-1}{N}\sigma^2$（有偏）。现在假设**真实均值 $\mu_0$ 是精确已知的常数**（例如零均值热噪声 $\mu_0 = 0$），只有方差 $\sigma^2$ 未知：（1）写出此时 $\sigma^2$ 的最大似然估计量 $\tilde{\sigma}_{\mathrm{MLE}}^2$；（2）判断 $\tilde{\sigma}_{\mathrm{MLE}}^2$ 是有偏还是无偏估计，并解释为什么跟 $\mu$ 未知时差了一个自由度？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：此时不需要估计 $\mu$，直接把已知常数 $\mu_0$ 留在对数似然里对 $\sigma^2$ 求导，然后直接用方差定义算每一项 $(x_k - \mu_0)^2$ 的期望。

**完整解答**：

- **第 1 问（求 MLE）**：因真实均值 $\mu_0$ 已知，对数似然为 $\ell(\sigma^2) = -\frac{N}{2}\ln(2\pi) - \frac{N}{2}\ln \sigma^2 - \frac{1}{2\sigma^2}\sum_{k=1}^N (x_k - \mu_0)^2$。对 $\sigma^2$ 求导置零，直接解得：

$$
\tilde{\sigma}_{\mathrm{MLE}}^2 = \frac{1}{N}\sum_{k=1}^N (x_k - \mu_0)^2
$$

- **第 2 问（判无偏性）**：由方差定义，每个样本围绕**真实均值 $\mu_0$** 的偏差平方期望本来就精确等于 $\sigma^2$，即 $E[(x_k - \mu_0)^2] = \sigma^2$。因此：

$$
E\bigl[\tilde{\sigma}_{\mathrm{MLE}}^2\bigr] = \frac{1}{N}\sum_{k=1}^N E[(x_k - \mu_0)^2] = \frac{1}{N} \cdot N\sigma^2 = \sigma^2
$$

此时分母为 $N$ 的 $\tilde{\sigma}_{\mathrm{MLE}}^2$ **是严格无偏估计**！原因在于这里使用的是独立于样本之外的真值 $\mu_0$，没有拿样本均值 $\bar{x}$ 冒充真值，$(x_1 - \mu_0), \dots, (x_N - \mu_0)$ 之间不存在和为零的线性约束，完整的 $N$ 个自由度一个都没损耗。

**易错提醒**：考场上如果题目明确告诉你“零均值高斯噪声 $x_k \sim \mathcal{N}(0, \sigma^2)$”，方差的无偏估计和 MLE 都是 $\frac{1}{N}\sum_{k=1}^N x_k^2$，千万不要画蛇添足再去减 $\bar{x}$ 或除以 $N-1$！

</details>
