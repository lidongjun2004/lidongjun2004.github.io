---
title: "第十一讲 · 生成对抗网络 GAN：极小极大博弈与训练动力学"
description: "对比判别式与四类生成式模型版图，一步不跳推导 GAN 最优判别器闭式解与 Jensen-Shannon 散度全局均衡，剖析梯度消失、非饱和损失替换与模式崩塌机理"
date: 2026-08-22
updated: 2026-12-03
tags: ["AI", "数学"]
---

前十讲的分类与检测网络大多属于**判别模型（Discriminative Models）**——输入图像 $\mathbf{x}$ 预测标签 $y$，本质是在拟合条件概率 $P(y \mid \mathbf{x})$ 或寻找分类超平面。

从本讲和下一讲开始，方向反转过来：输入一串从简单高斯分布抽出的随机噪声向量 $\mathbf{z} \sim \mathcal{N}(\mathbf{0}, \mathbf{I})$，要求神经网络生成一张细节逼真的图像 $\mathbf{x}$。这就是**生成模型（Generative Models）**——核心目标是建模高维数据本身的分布 $p_{\text{data}}(\mathbf{x})$ 并从中采样生成新样本。

---

## 一、深度生成模型四大家族横向定位

在像素空间学习复杂数据分布 $p_{\text{data}}(\mathbf{x})$，主流深度生成模型有四条路线：

| 生成流派 | 核心建模机制 | 突出优势 | 核心局限 |
| --- | --- | --- | --- |
| **变分自编码器（VAE）** | 编码器映射隐变量分布 + 解码器重建，最大化证据下界（ELBO = 重建项 - KL 散度） | 训练稳定，兼具编码与生成能力 | 像素级重建损失导致**生成图像偏平滑模糊** |
| **流模型（Normalizing Flow）** | 串联严格**可逆且雅可比行列式易算**的双射变换，将简单高斯映射为复杂分布 | 能精确计算数据对数似然 $\ln p(\mathbf{x})$ | 结构受可逆性严格约束，隐空间与原图同维导致计算开销大 |
| **生成对抗网络（GAN，本讲）** | **不显式假设密度公式**，靠生成器与判别器双网极小极大对抗博弈隐式逼近分布 | **单次前向一步采样快**，图像细节锐利 | 鞍点博弈**训练不稳定**，易梯度消失与**模式崩塌（缺乏多样性）** |
| **扩散模型（Diffusion，下讲）** | 固定马尔可夫链逐步加噪成高斯噪声 + 训练网络逐步逆向去噪还原 | 训练目标简单稳定，**生成质量与多样性俱佳** | 需多步迭代去噪，**采样推理速度较慢** |

---

## 二、二元极小极大博弈：生成器与判别器的对抗

2014 年 Ian Goodfellow 提出的 **GAN（Generative Adversarial Networks，2026 春填空第 8 题考点）** 设计了两个网络之间的对抗博弈：

- **生成器（Generator，$G$）**：从简单先验分布 $p_{\mathbf{z}}(\mathbf{z})$ 采样低维随机噪声 $\mathbf{z}$，经网络映射生成假样本 $\hat{\mathbf{x}} = G(\mathbf{z})$（隐式定义生成分布 $p_g(\mathbf{x})$），目标是尽可能欺骗判别器，使 $D(G(\mathbf{z}))$ 接近 $1$。
- **判别器（Discriminator，$D$）**：二分类网络，输入样本 $\mathbf{x}$（来自真实数据 $p_{\text{data}}$ 或生成数据 $p_g$），输出标量概率 $D(\mathbf{x}) \in (0, 1)$ 表示“该样本为真实样本的概率”，目标是分清真假——对真样本令 $D(\mathbf{x}) \to 1$，对假样本令 $D(G(\mathbf{z})) \to 0$。

![生成分布在判别器反馈下逐渐靠近真实分布](/images/pattern-recognition-vision/gan-training.png)

将判别器的二元交叉熵目标写出，$D$ 欲最大化它、$G$ 欲最小化它，构成 **极小极大博弈目标函数（Minimax Objective）**：

$$
\min_G \max_D V(D, G) = \mathbb{E}_{\mathbf{x} \sim p_{\text{data}}(\mathbf{x})}[\ln D(\mathbf{x})] + \mathbb{E}_{\mathbf{z} \sim p_{\mathbf{z}}(\mathbf{z})}\bigl[\ln\bigl(1 - D(G(\mathbf{z}))\bigr)\bigr]
$$

核对两项符号：

1. 内层 $\max_D$：真图 $D(\mathbf{x}) \to 1 \implies \ln D(\mathbf{x}) \to 0$，假图 $D(G(\mathbf{z})) \to 0 \implies \ln(1 - 0) = 0$，两项都在促使 $D$ 准确判别真伪，故对 $D$ 取 $\max$；
2. 外层 $\min_G$：第一项不含 $G$；第二项中 $G$ 希望假图被判为真（$D(G(\mathbf{z})) \to 1$），使 $\ln(1 - D(G(\mathbf{z})))$ 变小，故对 $G$ 取 $\min$。

---

## 三、两大核心理论推导：最优判别器与 JS 散度全局均衡

### 1. 定理一：固定生成器 $G$ 时，推导最优判别器 $D_G^*(\mathbf{x})$

当 $G$ 固定时，将第二项关于 $\mathbf{z}$ 的期望换元为图像空间上关于生成密度 $p_g(\mathbf{x})$ 的积分：

$$
V(D, G) = \int \bigl[ p_{\text{data}}(\mathbf{x}) \ln D(\mathbf{x}) + p_g(\mathbf{x}) \ln\bigl(1 - D(\mathbf{x})\bigr) \bigr]\,\mathrm{d}\mathbf{x}
$$

对每个支撑点 $\mathbf{x}$ 单独最大化括号内的标量函数 $f(u) = a\ln u + b\ln(1 - u)$（其中 $a = p_{\text{data}}(\mathbf{x}), b = p_g(\mathbf{x}), u = D(\mathbf{x}) \in (0, 1)$），求导置零：

$$
f'(u) = \frac{a}{u} - \frac{b}{1 - u} = 0 \implies a(1 - u) = bu \implies u^* = \frac{a}{a + b}
$$

二阶导 $f''(u) < 0$，确为极大值。代回即得**最优判别器闭式解**：

$$
D_G^*(\mathbf{x}) = \frac{p_{\text{data}}(\mathbf{x})}{p_{\text{data}}(\mathbf{x}) + p_g(\mathbf{x})}
$$

当训练达到理想均衡 **$p_g(\mathbf{x}) = p_{\text{data}}(\mathbf{x})$** 时，代入上式立刻得到：

$$
D^*(\mathbf{x}) = \frac{p_{\text{data}}(\mathbf{x})}{p_{\text{data}}(\mathbf{x}) + p_{\text{data}}(\mathbf{x})} = \frac{1}{2}
$$

判别器对任何真图假图都只能输出 $0.5$（彻底无法区分真伪），这是 GAN 理想收敛的标志。

### 2. 定理二：代回 $D_G^*$，证明外层优化等价于最小化 Jensen-Shannon 散度

把 $D_G^*(\mathbf{x})$ 代回 $V(D_G^*, G)$，整理生成器面对的目标函数 $C(G) = \max_D V(D, G)$：

$$
C(G) = \int p_{\text{data}}(\mathbf{x}) \ln \frac{p_{\text{data}}(\mathbf{x})}{p_{\text{data}}(\mathbf{x}) + p_g(\mathbf{x})}\,\mathrm{d}\mathbf{x} + \int p_g(\mathbf{x}) \ln \frac{p_g(\mathbf{x})}{p_{\text{data}}(\mathbf{x}) + p_g(\mathbf{x})}\,\mathrm{d}\mathbf{x}
$$

在两个对数分子分母同时除以 $2$ 以凑出平均混合分布 $M(\mathbf{x}) = \frac{p_{\text{data}}(\mathbf{x}) + p_g(\mathbf{x})}{2}$，提取出两个 $\ln\frac{1}{2} = -\ln 2$ 积分相加为 $-\ln 4$：

$$
C(G) = -\ln 4 + \operatorname{KL}\!\left(p_{\text{data}} \,\middle\Vert\, \frac{p_{\text{data}}+p_g}{2}\right) + \operatorname{KL}\!\left(p_g \,\middle\Vert\, \frac{p_{\text{data}}+p_g}{2}\right) = -\ln 4 + 2 \operatorname{JSD}(p_{\text{data}} \parallel p_g)
$$

由于 **Jensen-Shannon 散度**恒满足 $\operatorname{JSD}(p_{\text{data}} \parallel p_g) \ge 0$，且**当且仅当 $p_g = p_{\text{data}}$ 时等于 $0$**，因此在最优判别器假设下，$C(G)$ 的唯一全局最小值为 **$-\ln 4$**，唯一全局纳什均衡解就是 **$p_g = p_{\text{data}}$**。

---

## 四、交替训练动力学：梯度消失、非饱和损失与模式崩塌

### 1. 交替训练步骤与早期非饱和损失替换

实际训练采用 Mini-batch **交替训练**：每轮先固定 $G$，用**梯度上升**更新判别器 $D$ 共 $k$ 次；再固定 $D$，用**梯度下降**更新生成器 $G$ 共 $1$ 次。

训练初期假样本很容易被 $D$ 识破，导致 **$D(G(\mathbf{z})) = \sigma(z_d) \to 0$**：

- 若直接按原式最小化 $\ln(1 - D(G(\mathbf{z})))$，其关于判别器 logit $z_d$ 的导数为 $-D(G(\mathbf{z})) \approx 0$，处于平缓饱和区，**生成器梯度消失无法更新**；
- 实践中将生成器目标替换为方向一致的**非饱和损失（Non-saturating Loss）**：改为最大化 $\mathbb{E}[\ln D(G(\mathbf{z}))]$（即梯度下降最小化 $-\mathbb{E}[\ln D(G(\mathbf{z}))]$），此时关于 $z_d$ 的导数为 $-(1 - D(G(\mathbf{z}))) \approx -1$，在训练初期提供充沛梯度。

### 2. 训练不稳定根因：高维流形不重叠导致 JS 散度恒为 $\ln 2$

在高维像素空间中，真实图像分布 $p_{\text{data}}$ 与生成分布 $p_g$ 各自集中于低维流形上，训练过程中两者支撑集几乎**不重叠**。一旦两分布无交集（$p_{\text{data}} > 0$ 处 $p_g = 0$，$p_g > 0$ 处 $p_{\text{data}} = 0$），代入 JS 散度定义直接算出：

$$
\operatorname{JSD}(p_{\text{data}} \parallel p_g) = \frac{1}{2}\ln 2 + \frac{1}{2}\ln 2 \equiv \ln 2
$$

无论生成流形离真实流形相隔多远还是多近，只要尚未重叠，**JS 散度恒为常数 $\ln 2$，梯度严格为 $0$**！因此训练时既不能把 $D$ 训得太接近最优（否则 $G$ 梯度消失），也不能让 $D$ 太弱（否则梯度方向失真），导致对抗训练极难平衡（后续 **WGAN** 改用连续可导的 Wasserstein 推土机距离缓解了该问题）。

### 3. 模式崩塌（Mode Collapse）与评价指标 FID

**模式崩塌**是指生成器找到了某几个特别容易骗过当前判别器的单一局部样本模式（例如在 10 类手写数字上翻来覆去只生成逼真的数字“1”），丧失了覆盖完整数据分布的多样性。

衡量生成图像质量与多样性的主流指标是 **FID（Fréchet Inception Distance，越低越好）**：用预训练 Inception 网络分别提取真实图集与生成图集的特征均值与协方差 $(\boldsymbol{\mu}_r, \boldsymbol{\Sigma}_r), (\boldsymbol{\mu}_g, \boldsymbol{\Sigma}_g)$，计算：

$$
\operatorname{FID} = \lVert \boldsymbol{\mu}_r - \boldsymbol{\mu}_g \rVert^2 + \operatorname{tr}\!\left( \boldsymbol{\Sigma}_r + \boldsymbol{\Sigma}_g - 2(\boldsymbol{\Sigma}_r \boldsymbol{\Sigma}_g)^{1/2} \right)
$$

图像模糊会使均值偏离，模式崩塌会使协方差缩小，两者都会推高 FID；FID 越低代表清晰度与多样性同时贴近真实数据。

---

## 五、考场速查清单

- **组件与博弈**：生成器 $G$（噪声 $\to$ 假样本，最小化 $V$）与判别器 $D$（样本 $\to$ 真伪概率，最大化 $V$）。
- **核心公式**：最优判别器 $D_G^*(\mathbf{x}) = \frac{p_{\text{data}}(\mathbf{x})}{p_{\text{data}}(\mathbf{x}) + p_g(\mathbf{x})}$；理想收敛 $p_g = p_{\text{data}}$ 时 $D^* = \frac{1}{2}$，$V^* = -\ln 4$；实用生成器目标 $\max_G \mathbb{E}[\ln D(G(\mathbf{z}))]$。
- **核心缺陷**：分布不重叠时 **JS 散度恒为 $\ln 2$** 引发梯度消失、训练不稳定；易发生**模式崩塌**导致生成多样性不足。

---

**思考与小练 1（最优判别器与单点价值手算实战）**：在一维空间某点 $x$ 处，设真实数据密度 $p_{\text{data}}(x) = 0.8$，生成密度 $p_g(x) = 0.2$。（1）求该点处最优判别器的输出值 $D^*(x)$；（2）对比随机盲猜 $D_0(x) = 0.5$ 与最优 $D^*(x)$ 在该点贡献的被积函数值 $v(D) = p_{\text{data}}(x)\ln D(x) + p_g(x)\ln(1 - D(x))$（已知 $\ln 2 \approx 0.693, \ln 5 \approx 1.609$）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：代入 $D^*(x) = \frac{p_{\text{data}}(x)}{p_{\text{data}}(x) + p_g(x)}$，再分别算 $0.8\ln D + 0.2\ln(1-D)$ 比较大小。

**完整解答**：

- **第 1 问（求最优判别器输出）**：

$$
D^*(x) = \frac{0.8}{0.8 + 0.2} = 0.8
$$

- **第 2 问（对比单点被积函数值）**：
  - 盲猜 $D_0(x) = 0.5$：$v(0.5) = 0.8\ln(0.5) + 0.2\ln(0.5) = -\ln 2 \approx -0.693$；
  - 最优 $D^*(x) = 0.8 = \frac{4}{5}$：

$$
v(0.8) = 0.8 \ln\frac{4}{5} + 0.2 \ln\frac{1}{5} = 1.6\ln 2 - \ln 5 \approx 1.109 - 1.609 = -0.500 > -0.693
$$

$D^*(x) = 0.8$ 确实最大化了判别目标。

**易错提醒**：全局均衡 $p_g = p_{\text{data}}$ 时，总期望价值函数值为 $-\ln 2 + (-\ln 2) = -\ln 4$，切勿漏掉第二项写成 $-\ln 2$。

</details>

**思考与小练 2（训练诊断辨析：判别器损失迅速降为 0 代表训练成功吗）**：训练 GAN 时，跑了百余步后观察到判别器损失 `loss_D` 迅速逼近 $0.0001$（真假分类准确率接近 $100\%$），而生成器损失 `loss_G` 居高不下且生成图像一直是杂乱噪点。请问此时继续延长训练步数能否让生成器变好？为什么？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：结合“判别器完美分开两个不重叠流形时 JS 散度饱和为常数 $\ln 2$”分析生成器收到的反传梯度。

**完整解答**：

**不能，这是典型的判别器过强导致生成器梯度消失（训练崩溃）现象。**

在对抗训练中，`loss_D -> 0` 意味着判别器 $D$ 对所有真图输出 $1$、假图输出 $0$，真实流形与生成流形完全不重叠且被陡峭边界彻底隔开。此时 JS 散度处于水平饱和区 $\ln 2$，判别器反传给生成器 $G$ 的有效梯度趋近于 $0$，继续挂机训练 $G$ 也无法学到改进方向。健康的 GAN 训练应当保持 $D$ 与 $G$ 能力匹配，`loss_D` 维持在非零均衡值附近小幅波动。

**易错提醒**：缓解判别器过强的常见工程手段包括减少每轮 $D$ 的更新次数 $k$、向判别器输入添加微小实例噪声、单侧标签平滑或改用 WGAN 损失。

</details>

**思考与小练 3（离散双点分布手算验证 JS 散度饱和常数 $\ln 2$）**：设空间只有两个离散位置 $\{x_1, x_2\}$，真实分布 $P$ 集中在 $x_1$（$P(x_1)=1, P(x_2)=0$），生成分布 $Q$ 集中在 $x_2$（$Q(x_1)=0, Q(x_2)=1$，支撑集不重叠）。请按定义直接算出均值混合分布 $M = \frac{P+Q}{2}$、$\operatorname{KL}(P \parallel M)$、$\operatorname{KL}(Q \parallel M)$ 及 $\operatorname{JSD}(P \parallel Q)$（规定 $0\ln 0 = 0$）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先写出 $M(x_1) = M(x_2) = 0.5$，再代入离散 KL 散度求和公式 $\sum_i P(x_i)\ln\frac{P(x_i)}{M(x_i)}$。

**完整解答**：

1. **均值分布 $M$**：$M(x_1) = 0.5$，$M(x_2) = 0.5$；
2. **两个 KL 散度**：$\operatorname{KL}(P \parallel M) = 1 \cdot \ln\frac{1}{0.5} + 0 = \ln 2$，同理 $\operatorname{KL}(Q \parallel M) = \ln 2$；
3. **JS 散度**：

$$
\operatorname{JSD}(P \parallel Q) = \frac{1}{2}\ln 2 + \frac{1}{2}\ln 2 = \ln 2
$$

只要 $x_2 \ne x_1$，无论 $x_2$ 距离 $x_1$ 是 $100$ 还是 $0.001$，$\operatorname{JSD}(P \parallel Q)$ 始终恒为常数 $\ln 2$，对位置参数的导数恒为 $0$，直观验证了不重叠流形下的梯度死区。

**易错提醒**：同等条件下单向 $\operatorname{KL}(P \parallel Q) = 1 \cdot \ln\frac{1}{0} = +\infty$ 直接发散，而 JS 散度虽有界（$[0, \ln 2]$），代价是在不重叠区完全平坦丧失梯度。

</details>
