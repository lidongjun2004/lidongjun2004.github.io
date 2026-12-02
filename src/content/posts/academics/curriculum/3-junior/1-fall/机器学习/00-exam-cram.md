---
title: "机器学习期末速成"
description: "一文贯通统计学习理论、经典分类降维模型、概率图与变分推断、深度网络训练优化及 CNN/RNN/GNN/Transformer 架构，汇总高频辨析、核心公式与考场母题步骤"
date: 2026-08-24
updated: 2026-12-03
tags: ["AI", "速成"]
---

翻完二十九讲细节再回看整门《机器学习》，其实所有算法都在围绕**同一个四维设计方程**打转：给定有限带噪观测数据 $D$，我们在预设了某种结构归纳偏置的**假设空间 $\mathcal{H}$** 里，用**优化器**搜索参数 $\theta$，去最小化“**数据经验风险 + 复杂度先验正则**”：

$$
\theta^* = \arg\min_{\theta \in \Theta} \left[ \frac{1}{N} \sum_{i=1}^{N} L\big(y_i, f_\theta(x_i)\big) + \lambda\, \Omega(\theta) \right]
$$

考前最后几个小时，与其漫无目的地翻几百页 PPT，不如按**“跨章易混概念对决 $\to$ 全课核心公式速背 $\to$ 七大必考计算/证明母题固定步骤 $\to$ 压轴综合仿真自测”**的顺序过一遍筛子，把所有选择、填空、简答和大题的得分点一次锁死。

---

## 一、跨章节核心概念高频辨析总表（选择与填空防坑）

| 对比主题 | 核心结论与考场高频设问点 | 典型误区排雷 |
| --- | --- | --- |
| **过拟合 vs 欠拟合 vs 退化** | 训练样本过少或**假设空间过大（VC 维 $h$ 过高）**易发生**过拟合**（训练误差低、测试误差高）；假设空间过小易**欠拟合**；深层平铺 CNN 连**训练误差本身都变高**称为**退化（Degradation）**，由 ResNet 残差连接解决 | 选择题说“假设空间较小时易发生过拟合”必错；说“ResNet 跳跃连接单纯为了防过拟合”不准确，首要解决优化退化与梯度消失 |
| **偏差-方差分解** | $\mathbb{E}[(y - \hat{f})^2] = \mathrm{Bias}^2 + \mathrm{Var} + \sigma^2$。模型变复杂时**偏差降、方差升**；正则化 $\lambda \uparrow$ 时**偏差升、方差降**；不可约噪声 $\sigma^2$ 与模型和样本量均无关 | Boosting 串行主攻**降偏差**；Bagging / 随机森林并行平均主攻**降方差** |
| **有监督 vs 无监督经典算法** | **无监督**：聚类（**K-Means、GMM、DBSCAN、层次聚类、谱聚类**）、降维（**PCA**、自编码器 AE/VAE）；**有监督**：**Fisher 线性判别（LDA）**、SVM、决策树、感知机 | 填空必考：**PCA 是无监督**（保最大方差，不看标签），**Fisher 线性判别（LDA）是有监督**（最大化类间散度与类内散度之比瑞利商，$C$ 类至多降到 $C-1$ 维） |
| **生成模型 vs 判别模型** | **生成模型**学联合分布 $p(x,y)$ 或 $p(x)$（朴素贝叶斯、HMM、GMM、**VAE/CVAE**、扩散模型，可采样生成新样本）；**判别模型**直接学 $p(y\mid x)$ 或边界（逻辑回归、感知机、SVM、决策树、MLP/CNN） | 名字带“回归”的 **Logistic 回归是判别式分类模型**；普通确定性 **AE 不能随机采样生成**，加了 KL 先验约束的 **VAE 才是生成模型** |
| **空间与序列对称性（必考）** | 卷积层具有**平移等变性** $f(T(x)) = T(f(x))$；池化（尤其 GAP）引入**平移不变性**；纯自注意力具有**置换等变性**（故**必须加位置编码**）；GNN 邻域聚合函数 $\mathrm{AGG}$ 必须具有**置换不变性**（对输入顺序不敏感，如 **Sum / Mean / Max**） | 图的邻居集合 $N(v)$ 无天然先后次序，GNN 聚合不能用依赖排列顺序的函数 |
| **五大归一化层归约轴** | 四维视觉张量 $(N, C, H, W)$：**BN** 沿 $(N, H, W)$ 统计（$2C$ 参数，强依赖批大小 $N$，训练推理逻辑不同）；**LN** 单样本沿特征维 $D$ 统计（不依赖 $N$，Transformer 标配）；**IN** 沿 $(H, W)$；**GN** 分组沿 $(C/G, H, W)$（小 Batch 检测适用）；**RMSNorm** 省去减均值只除均方根 | 测试单样本 `batch_size=1` 时 BN 必须切到 `eval()` 用训练期滑动统计量 `running_mean/var` |
| **自动微分 JVP vs VJP** | 映射 $\mathbb{R}^n \to \mathbb{R}^m$：**前向模式（JVP）**每趟算雅可比 **1 列**（需 $n$ 趟）；**反向模式（VJP / BP）**每趟算雅可比 **1 行**（需 $m$ 趟）。标量损失 $m=1 \ll n$ 故深度学习统一采用反向模式（1 趟全出，代价是需驻留前向激活占显存） | 数值有限差分有截断/舍入误差且需 $O(n)$ 次前向；符号微分有表达式指数膨胀 |

---

## 二、全课程核心公式、导数与判据速查手册

### 1. 概率不等式、PAC 样本复杂度与 VC 维

- **三大集中不等式**：Markov（$X \ge 0$）$P(X \ge a) \le \frac{\mathbb{E}[X]}{a}$；Chebyshev $P(\lvert X - \mu \rvert \ge \epsilon) \le \frac{\sigma^2}{\epsilon^2}$；Hoeffding（独立有界 $[0,1]$ 均值）$P(\lvert \bar{Z} - \mu \rvert \ge \epsilon) \le 2\exp(-2m\epsilon^2)$。
- **Jensen 不等式**：凸函数（$g'' \ge 0$）满足 $g(\mathbb{E}[X]) \le \mathbb{E}[g(X)]$；严格凹函数 $\ln(\cdot)$ 满足 $\ln(\mathbb{E}[X]) \ge \mathbb{E}[\ln X]$（当且仅当 $X$ 恒为常数时取等）。
- **有限假设空间 PAC 样本复杂度**：一致无噪学习器 $m \ge \frac{1}{\epsilon}\big(\ln\lvert \mathcal{H} \rvert + \ln\frac{1}{\delta}\big)$；不可知含噪情形 $m \ge \frac{1}{2\epsilon^2}\big(\ln(2\lvert \mathcal{H} \rvert) + \ln\frac{1}{\delta}\big)$。
- **VC 维结论**：$\mathbb{R}^d$ 中仿射超平面的 VC 维严格等于 **$d + 1$**（二维直线 $\mathrm{VC} = 3$，打不散 4 点 XOR）。VC 维只取决于假设空间 $\mathcal{H}$，与数据分布和优化器无关。

### 2. 回归、贝叶斯、概率图与变分下界（ELBO）

- **正规方程与岭回归**：最小二乘 $w^* = (X^\top X)^{-1} X^\top y$；岭回归（$L_2$ 正则，等价于**高斯先验下的 MAP**）$w^*_{\text{Ridge}} = (X^\top X + \lambda I)^{-1} X^\top y$；LASSO（$L_1$ 正则，等价于**拉普拉斯先验下的 MAP**，软阈值 $\mathrm{sign}(z)\max(\lvert z \rvert - \lambda, 0)$ 产生稀疏解）。
- **有向概率图与边缘化**：全图联合分布 $p(X_1,\dots,X_K) = \prod_{k=1}^K p(X_k \mid \mathrm{Pa}(X_k))$；盘子记号右下角 $N$ 表示框内变量组**独立同分布重复 $N$ 个样本**；求观测变量似然时，**对连续隐变量积分 $\int \mathrm{d}z$、对离散隐变量求和 $\sum_z$**。
- **ELBO 恒等式与 CVAE 拆解**：

  $$
  \log p_\theta(x) = \underbrace{\mathbb{E}_{q_\phi(z\mid x)}\!\left[\log \frac{p_\theta(x, z)}{q_\phi(z \mid x)}\right]}_{\mathrm{ELBO}(\theta, \phi; x)} + D_{\mathrm{KL}}\big(q_\phi(z \mid x) \parallel p_\theta(z \mid x)\big)
  $$

  对条件生成模型 $\log p_\theta(y \mid x)$：若先验依赖条件 $p_\theta(y,z\mid x) = p_\theta(z\mid x)p_\theta(y\mid x,z)$，则 $\mathrm{ELBO} = \mathbb{E}_{q_\phi(z\mid y,x)}[\log p_\theta(y \mid x, z)] - D_{\mathrm{KL}}(q_\phi(z\mid y,x) \parallel p_\theta(z\mid x))$（若先验独立无 $x \to z$ 边，则把右侧先验换为 $p(z)$）。重参数化采样：$z = \mu_\phi + \sigma_\phi \odot \epsilon,\ \epsilon \sim \mathcal{N}(\mathbf{0}, I)$。

### 3. 决策树、强化学习与博弈搜索

- **香农熵与分裂准则**：$H(D) = -\sum_{i=1}^M p_i \log p_i$（均匀分布 $p_i = 1/M$ 时达到最大熵 $\ln M$）；**ID3** 按**信息熵**度量纯度、选**信息增益** $\mathrm{Gain}(D,a) = H(D) - \sum_v \frac{\lvert D^v \rvert}{\lvert D \rvert}H(D^v)$ 最大属性（偏爱多取值属性）；**C4.5** 改用**信息增益率** $\frac{\mathrm{Gain}(D,a)}{\mathrm{IV}(a)}$；**CART** 用**基尼指数** $\mathrm{Gini}(D) = 1 - \sum_k p_k^2$。
- **搜索与强化学习**：MCTS 选择公式 $\mathrm{UCB1}(j) = \bar{X}_j + c\sqrt{\frac{\ln N}{n_j}}$；**Q-learning**（异策略 Off-Policy）$Q(s,a) \leftarrow Q(s,a) + \alpha[r + \gamma \max_{a'} Q(s',a') - Q(s,a)]$（SARSA 同策略将 $\max_{a'} Q(s',a')$ 换为实际执行的 $Q(s',a')$）；策略梯度 $\nabla_\theta J(\theta) = \mathbb{E}_{\pi_\theta}\big[\sum_t (G_t - b(s_t))\nabla_\theta \ln \pi_\theta(a_t \mid s_t)\big]$。

### 4. 线性判别、SVM、集成学习与子空间/谱图分割

- **点到超平面有向几何距离**：$r = \frac{w^\top x + w_0}{\lVert w \rVert_2}$（1D 决策面是**点**，2D 是直线，3D 是**平面**）。
- **Fisher 线性判别（LDA）**：最大化广义瑞利商 $J(w) = \frac{w^\top S_B w}{w^\top S_W w}$，二分类最优投影方向 $w^* \propto S_W^{-1}(\mu_1 - \mu_2)$。
- **SVM 四大核心式**：
  - 硬间隔原问题：$\min_{w,b} \frac{1}{2}\lVert w \rVert^2 \ \text{s.t.}\ y_i(w^\top x_i + b) \ge 1$（几何总间隔宽度 $\frac{2}{\lVert w \rVert}$）；
  - 拉格朗日函数：$\mathcal{L}(w,b,\alpha) = \frac{1}{2}\lVert w \rVert^2 + \sum_{i=1}^N \alpha_i [1 - y_i(w^\top x_i + b)]\ (\alpha_i \ge 0)$；
  - 对偶问题：$\max_{\alpha \ge 0} \sum_{i=1}^N \alpha_i - \frac{1}{2}\sum_{i=1}^N \sum_{j=1}^N \alpha_i \alpha_j y_i y_j (x_i^\top x_j) \ \text{s.t.}\ \sum_{i=1}^N \alpha_i y_i = 0$（核化即把 $x_i^\top x_j$ 替换为核函数 $K(x_i, x_j)$）；
  - 软间隔 Hinge 损失无约束形式：$\min_{w,b} \frac{1}{2}\lVert w \rVert^2 + C \sum_{i=1}^N \max\big(0, 1 - y_i(w^\top x_i + b)\big)$（对偶加盒约束 $0 \le \alpha_i \le C$）。
- **AdaBoost 与随机森林**：AdaBoost 弱分类器权重 $\alpha_t = \frac{1}{2}\ln\frac{1-\epsilon_t}{\epsilon_t}$，$w_{t+1, i} \propto w_{t,i}\exp(-\alpha_t y_i h_t(x_i))$；随机森林均值方差 $\rho \sigma^2 + \frac{1-\rho}{T}\sigma^2$（靠节点随机选 $k \approx \sqrt{d}$ 特征压低相关性 $\rho$，Bootstrap 产生 $e^{-1} \approx 36.8\%$ 袋外 OOB 样本）。
- **PCA 与图拉普拉斯矩阵 $L = D - W$**：
  - PCA（已中心化 $X \in \mathbb{R}^{n\times d}$，$\Sigma = X^\top X$）：前 $p$ 大特征值对应的正交单位特征向量组成 $W = [u_1,\dots,u_p] \in \mathbb{R}^{d\times p}$，第 $k$ 主成分经验方差为 $\frac{\lambda_k(\Sigma)}{n-1}$；
  - 图信号平滑度二次型：$f^\top L f = \frac{1}{2}\sum_{i,j=1}^N W_{ij}(f_i - f_j)^2 \ge 0$；
  - 图割表示：二路割取 $f_i \in \{+1, -1\}$ 时 $W(A, B) = \frac{1}{4}f^\top L f$（取 $\{0,1\}$ 时为 $f^\top L f$）；$k$ 路割取 0-1 指示矩阵 $F \in \mathbb{R}^{N\times k}$ 时 $\sum_{m=1}^k W(A_m, \bar{A}_m) = \mathrm{Tr}(F^\top L F)$。

### 5. 深度学习模块、视觉骨干、GNN 与 Transformer

- **常用导数**：Sigmoid $\sigma(x) = \frac{1}{1+e^{-x}},\ \sigma'(x) = \sigma(x)(1-\sigma(x)) \le 0.25$；$\tanh'(x) = 1 - \tanh^2(x)$；$\mathrm{ReLU}(x) = \max(0, x)$（$x>0$ 导数恒为 $1$ 缓解梯度消失）；Softmax + 交叉熵对 Logits 梯度 $\nabla_z \ell = \hat{p} - y$；带温度 Softmax $\frac{\exp(z_i/T)}{\sum_j \exp(z_j/T)}$（$T\to 0^+$ 变尖锐趋向 one-hot，$T\to \infty$ 变平坦趋向均匀分布）。
- **矩阵反向传播**（$Z = XW + \mathbf{1}b^\top$，上游 $G = \frac{\partial \mathcal{L}}{\partial Z}$）：$\frac{\partial \mathcal{L}}{\partial W} = X^\top G$，$\frac{\partial \mathcal{L}}{\partial X} = G W^\top$，$\frac{\partial \mathcal{L}}{\partial b} = G^\top \mathbf{1}$。
- **初始化方差**：Xavier $\mathrm{Var}(W) = \frac{2}{n_{\text{in}} + n_{\text{out}}}$（均匀界 $\pm\sqrt{\frac{6}{n_{\text{in}}+n_{\text{out}}}}$）；Kaiming（ReLU）$\mathrm{Var}(W) = \frac{2}{n_{\text{in}}}$（卷积层 $n_{\text{in}} = C_{\text{in}} K_h K_w$）。
- **AdamW 更新**：$m_t = \beta_1 m_{t-1} + (1-\beta_1)g_t$，$v_t = \beta_2 v_{t-1} + (1-\beta_2)g_t^2$，$\hat{m}_t = \frac{m_t}{1-\beta_1^t}$，$\hat{v}_t = \frac{v_t}{1-\beta_2^t}$，$\theta_t = (1 - \eta\lambda)\theta_{t-1} - \eta \frac{\hat{m}_t}{\sqrt{\hat{v}_t}+\epsilon}$。
- **CNN 尺寸、参数与感受野**：$H_{\text{out}} = \lfloor \frac{H_{\text{in}} + 2P - K}{S} \rfloor + 1$；多通道卷积参数量 $= C_{\text{out}}(C_{\text{in}} K_h K_w + 1)$（**池化层参数量为 $0$ 且不改变通道数**）；感受野递推 $RF_l = RF_{l-1} + (K_l - 1)\prod_{i=1}^{l-1} S_i$；**ResNet 残差单元** $y = F(x) + x$。
- **GNN（GCN 与 MPNN）**：GCN 层 $H^{(l+1)} = \sigma(\tilde{D}^{-1/2}\tilde{A}\tilde{D}^{-1/2} H^{(l)} W^{(l)})$；MPNN 通用公式 $m_v^{(l+1)} = \mathrm{AGG}(\{M(h_v^{(l)}, h_u^{(l)}, e_{uv}) : u \in N(v)\})$，$h_v^{(l+1)} = U(h_v^{(l)}, m_v^{(l+1)})$。
- **Transformer 自注意力**：$\mathrm{Attention}(Q,K,V) = \mathrm{Softmax}\!\left(\frac{QK^\top}{\sqrt{d_k}} + M\right)V$（除以 $\sqrt{d_k}$ 将点积方差从 $d_k$ 拉回 $1$ 防止 Softmax 饱和梯度消失；单层 MHA 参数量 $4d^2$，注意力时间复杂度 $O(T^2 d)$）。

---

## 三、考场必考七大主观母题固定操作步骤清单

1. **有向概率图模型读写题**：第 1 步逐节点找直接入边父节点写连乘 $\prod p(X_k \mid \mathrm{Pa}(X_k))$ $\to$ 第 2 步核对题干哪个隐变量是**连续**（挂 $\int \mathrm{d}(\cdot)$）、哪个隐变量是**离散**（挂 $\sum$）做边缘化 $\to$ 第 3 步有外框 $N$ 时极大似然目标写 $\sum_{n=1}^N \log p_{\text{obs}}^{(n)}$。
2. **VAE / CVAE 的 ELBO 推导题**：第 1 步写 $\log p_\theta(y\mid x) = \log \int q_\phi \frac{p_\theta(y,z\mid x)}{q_\phi}\,\mathrm{d}z$ $\to$ 第 2 步点明由凹函数 $\log$ 的 **Jensen 不等式**得 $\ge \mathbb{E}_{q_\phi}[\log \frac{p_\theta(y,z\mid x)}{q_\phi}]$ $\to$ 第 3 步按图结构把分子拆成生成似然乘先验（看清有无 $x \to z$ 边决定是 $p_\theta(z\mid x)$ 还是 $p(z)$），拆出期望重构对数似然减去 $D_{\mathrm{KL}}$。
3. **最大熵或 PCA 拉格朗日乘子证明题**：第 1 步写拉格朗日函数（注意第二主成分有两个约束：单位模长 $v^\top v = 1$ 与不相关 $v^\top \Sigma w^* = 0$，设双乘子） $\to$ 第 2 步求梯度令为 $0$（第二主成分方程左乘 $w^{*\top}$ 证出正交项乘子为 $0$） $\to$ 第 3 步代回目标函数算极值（**看清 $\Sigma$ 有没有预先除以 $n-1$**；最大熵最后补一句二阶导 $-1/p_i < 0$ 海森负定确认是极大值）。
4. **图拉普拉斯矩阵与谱分割题**：第 1 步将 $f^\top L f$ 拆为 $\sum_i d_i f_i^2 - \sum_{i,j} W_{ij} f_i f_j$ $\to$ 第 2 步代入 $d_i = \sum_j W_{ij}$，利用对称性 $W_{ij} = W_{ji}$ 折半配出完全平方 $\frac{1}{2}\sum_{i,j} W_{ij}(f_i - f_j)^2 \ge 0$ $\to$ 第 3 步二分割代入 $f_i \in \{+1, -1\}$ 得跨割项 $(+1 - (-1))^2 = 4$ 加上对称双计凑出 $4 W(A,B)$；多路分割设 0-1 矩阵 $F \in \mathbb{R}^{N\times k}$ 汇总对角元写成 $\mathrm{Tr}(F^\top L F)$。
5. **SVM 原问题、对偶与手算题**：第 1 步把约束写成 $1 - y_i(w^\top x_i + b) \le 0$ 乘 $\alpha_i \ge 0$ 加到 $\frac{1}{2}\lVert w \rVert^2$ 后 $\to$ 第 2 步对 $w, b$ 求偏导得 $w = \sum \alpha_i y_i x_i$ 与 $\sum \alpha_i y_i = 0$ 代回，合并出 $-\frac{1}{2}$ 二次项写 $\max_\alpha$ $\to$ 第 3 步小样本手算解出驻点若出现 $\alpha_k < 0$ **必须打回边界 $\alpha_k = 0$ 重算**，最后拿 $0 < \alpha_i < C$ 的支持向量算 $b^* = y_i - w^{*\top}x_i$。
6. **CNN 尺寸与参数核算题**：第 1 步核对卷积步幅 $S$、填充 $P$ 套 $\lfloor \frac{H+2P-K}{S} \rfloor + 1$ $\to$ 第 2 步算卷积参数别忘乘**输入通道 $C_{\text{in}}$** 和**加 1 个偏置**：$C_{\text{out}}(C_{\text{in}}K^2 + 1)$ $\to$ 第 3 步看清池化问的步幅是 $2$ 还是 **$1$**，池化通道数不变、参数量写死 **$0$**。
7. **ID3 / Viterbi / Q-learning 手算题**：ID3 先算根熵再减各分支样本占比加权熵；Viterbi 每步只对前驱转来概率取 $\max$ 记指针 $\psi$，终点取 $\max$ 后**顺着指针倒推路径**；Q-learning 按时间顺序用当时刻表里已有的 $\max_{a'}Q(s',a')$ 单步更新。

---

## 四、考前全真跨章节串联自测题（4 道大题）

**综合自测 1（概率图模型 + 变分推断 ELBO）**：设有外框盘子记号 $N$ 的有向概率图包含四个随机变量：实心圆 $x$（连续观测条件）、空心圆 $z_1$（离散隐变量）、空心圆 $z_2$（连续隐变量）、实心圆 $y$（连续观测输出），有向边为：$x \to z_1$，$z_1 \to z_2$，$z_2 \to y$，$x \to y$。
（1）写出单样本联合分布 $p_\theta(y, z_1, z_2 \mid x)$ 的因子分解形式，并写出边缘条件概率密度 $p_\theta(y \mid x)$ 的积分/求和表达式；
（2）若仅保留单个连续隐变量 $z$（图边为 $x \to y$ 与 $z \to y$，无 $x \to z$ 边），引入变分近似后验 $q_\phi(z \mid y, x)$，请完整推导 $\log p_\theta(y \mid x)$ 的证据下界（ELBO）并将其化简为“期望对数似然 $-$ KL 散度”形式。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：（1）条件在 $x$ 上，依次找 $z_1, z_2, y$ 的父节点；边缘化时 $z_1$ 离散用 $\sum$、$z_2$ 连续用 $\int$；（2）无 $x \to z$ 边说明 $p(z \mid x) = p(z)$，套 Jensen 不等式拆开。

**完整解答**：

1. **条件联合分布与边缘化**：
   给定 $x$ 下，$\mathrm{Pa}(z_1) = \{x\}$，$\mathrm{Pa}(z_2) = \{z_1\}$，$\mathrm{Pa}(y) = \{x, z_2\}$，故：

   $$
   p_\theta(y, z_1, z_2 \mid x) = p_\theta(z_1 \mid x)\, p_\theta(z_2 \mid z_1)\, p_\theta(y \mid x, z_2)
   $$

   对离散 $z_1$ 求和、对连续 $z_2$ 积分消去隐变量：

   $$
   p_\theta(y \mid x) = \sum_{z_1} p_\theta(z_1 \mid x) \int p_\theta(z_2 \mid z_1)\, p_\theta(y \mid x, z_2)\, \mathrm{d}z_2
   $$

2. **独立先验型 CVAE 的 ELBO 完整推导**：
   无 $x \to z$ 边时 $p_\theta(y, z \mid x) = p(z)\, p_\theta(y \mid x, z)$。插入 $q_\phi(z \mid y, x)$ 并由凹函数 $\log$ 的 Jensen 不等式得：

   $$
   \begin{aligned}
   \log p_\theta(y \mid x) &= \log \int q_\phi(z \mid y, x) \frac{p_\theta(y, z \mid x)}{q_\phi(z \mid y, x)}\, \mathrm{d}z \\
   &\ge \int q_\phi(z \mid y, x) \log \frac{p_\theta(y \mid x, z)\, p(z)}{q_\phi(z \mid y, x)}\, \mathrm{d}z \\
   &= \int q_\phi(z \mid y, x) \log p_\theta(y \mid x, z)\, \mathrm{d}z - \int q_\phi(z \mid y, x) \log \frac{q_\phi(z \mid y, x)}{p(z)}\, \mathrm{d}z \\
   &= \mathbb{E}_{q_\phi(z \mid y, x)}\big[\log p_\theta(y \mid x, z)\big] - D_{\mathrm{KL}}\big(q_\phi(z \mid y, x) \parallel p(z)\big)
   \end{aligned}
   $$

</details>

**综合自测 2（SVM 对偶推导 + 二维手算 + 软间隔 Hinge 损失）**：给定二维二分类训练集：正类 $x_1 = (2, 2)^\top\ (y_1 = +1)$、$x_2 = (3, 2)^\top\ (y_2 = +1)$；负类 $x_3 = (0, 0)^\top\ (y_3 = -1)$。
（1）写出硬间隔 SVM 原问题的拉格朗日函数并求偏导推导出对偶优化问题；
（2）手算上述三点数据集的最优乘子 $\alpha^*$、权重 $w^*$、偏置 $b^*$、支持向量以及两侧间隔边界之间的总几何宽度；
（3）若数据集中混入噪声点导致线性不可分，写出带惩罚参数 $C$ 的软间隔 Hinge Loss 无约束优化目标函数。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：（1）注意拉格朗日加号与消元后的 $-\frac{1}{2}$；（2）利用 $\alpha_3 = \alpha_1 + \alpha_2$ 消元后务必检验 $\alpha_i \ge 0$ 边界。

**完整解答**：

1. **拉格朗日函数与对偶推导**：
   $\mathcal{L}(w, b, \alpha) = \frac{1}{2}\lVert w \rVert^2 + \sum_{i=1}^N \alpha_i \big[1 - y_i(w^\top x_i + b)\big]\ (\alpha_i \ge 0)$。
   令 $\nabla_w \mathcal{L} = w - \sum_{i=1}^N \alpha_i y_i x_i = \mathbf{0} \implies w = \sum_{i=1}^N \alpha_i y_i x_i$；令 $\frac{\partial \mathcal{L}}{\partial b} = -\sum_{i=1}^N \alpha_i y_i = 0 \implies \sum_{i=1}^N \alpha_i y_i = 0$。代回得对偶问题：

   $$
   \max_{\alpha}\ \sum_{i=1}^{N} \alpha_i - \frac{1}{2}\sum_{i=1}^{N}\sum_{j=1}^{N} \alpha_i \alpha_j y_i y_j (x_i^\top x_j) \qquad \text{s.t.}\ \ \sum_{i=1}^{N}\alpha_i y_i = 0,\ \ \alpha_i \ge 0
   $$

2. **三点手算求解**：
   由 $\alpha_1 + \alpha_2 - \alpha_3 = 0 \implies \alpha_3 = \alpha_1 + \alpha_2$。因为 $x_3 = (0,0)^\top$，所有含 $x_3$ 内积全为 $0$。
   $\lVert w \rVert^2 = \lVert \alpha_1(2,2) + \alpha_2(3,2) \rVert^2 = (2\alpha_1 + 3\alpha_2)^2 + (2\alpha_1 + 2\alpha_2)^2 = 8\alpha_1^2 + 20\alpha_1\alpha_2 + 13\alpha_2^2$。
   最小化负对偶 $g(\alpha_1, \alpha_2) = 4\alpha_1^2 + 10\alpha_1\alpha_2 + \frac{13}{2}\alpha_2^2 - 2\alpha_1 - 2\alpha_2$：
   无约束驻点解出 $\alpha_2 = -1 < 0$ 越界；检查边界 $\alpha_2 = 0$ 时 $\min_{\alpha_1 \ge 0}(4\alpha_1^2 - 2\alpha_1)$ 在 $\alpha_1 = 0.25$ 取得最小值 $-0.25$（优于 $\alpha_1=0$ 时的 $-2/13$）。
   - 最优乘子：$\alpha^* = (0.25,\ 0,\ 0.25)^\top$，**支持向量为 $x_1=(2,2)^\top$ 与 $x_3=(0,0)^\top$**；
   - 最优参数：$w^* = 0.25(2,2)^\top - 0.25(0,0)^\top = \mathbf{(0.5,\ 0.5)^\top}$；代入 $x_3$ 得 $b^* = -1 - 0 = \mathbf{-1}$（超平面 $0.5x_1 + 0.5x_2 - 1 = 0 \iff x_1 + x_2 - 2 = 0$）；
   - 两侧间隔边界总几何宽度：$\frac{2}{\lVert w^* \rVert_2} = \frac{2}{\sqrt{0.25 + 0.25}} = \frac{2}{\sqrt{0.5}} = \mathbf{2\sqrt{2}}$。
3. **软间隔 Hinge 损失形式**：

   $$
   \min_{w, b}\ \frac{1}{2}\lVert w \rVert_2^2 + C \sum_{i=1}^{N} \max\Big(0,\ 1 - y_i(w^\top x_i + b)\Big)
   $$

</details>

**综合自测 3（PCA 主成分推导 + 图拉普拉斯谱分割）**：
（1）给定已中心化数据矩阵 $X \in \mathbb{R}^{n \times d}$，记经验协方差矩阵 $S = \frac{1}{n-1} X^\top X$（设其特征值互异 $\lambda_1 > \lambda_2 > \dots > \lambda_d > 0$，对应标准正交特征向量 $u_1, \dots, u_d$）。假设已求得第一主成分方向为 $u_1$，请用双拉格朗日乘子法证明：满足 $\lVert v \rVert_2 = 1$ 且投影结果与第一主成分互不相关（$\mathrm{Cov}(Xv, Xu_1) = 0$）的最大方差投影方向必为 $v^* = u_2$，最大方差为 $\lambda_2$；
（2）在 $N$ 节点加权无向图（对称非负邻接权矩阵 $W$，度矩阵 $D$，拉普拉斯矩阵 $L = D - W$）中，欲将图切分为 $k$ 个互不相交的非空子集 $A_1, \dots, A_k$ 以最小化平衡割目标 $\mathrm{RatioCut}(A_1, \dots, A_k) = \sum_{m=1}^k \frac{W(A_m, \bar{A}_m)}{\lvert A_m \rvert}$，请设计适当的指示矩阵 $H \in \mathbb{R}^{N \times k}$，证明 $H^\top H = I_k$ 且该目标函数可紧凑表示为 $\mathrm{Tr}(H^\top L H)$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：（1）$\mathrm{Cov}(Xv, Xu_1) = v^\top S u_1 = \lambda_1 v^\top u_1 = 0 \iff v^\top u_1 = 0$，求导后左乘 $u_1^\top$ 消去第二乘子；（2）在 0-1 指示矩阵基础上每列除以簇大小平方根 $\sqrt{\lvert A_m \rvert}$。

**完整解答**：

1. **第二主成分严格推导**：
   目标为 $\max_v v^\top S v$，约束为 $v^\top v = 1$ 及 $v^\top S u_1 = \lambda_1 v^\top u_1 = 0 \iff v^\top u_1 = 0$。
   构造 $\mathcal{L}(v, \alpha, \beta) = v^\top S v - \alpha(v^\top v - 1) - 2\beta(v^\top u_1)$。
   令 $\nabla_v \mathcal{L} = 2S v - 2\alpha v - 2\beta u_1 = \mathbf{0} \implies S v - \alpha v - \beta u_1 = \mathbf{0}$。
   两边左乘 $u_1^\top$：$u_1^\top S v - \alpha(u_1^\top v) - \beta(u_1^\top u_1) = \lambda_1(u_1^\top v) - 0 - \beta(1) = 0 \implies \beta = 0$。
   代回得 $S v = \alpha v$，此时方差 $v^\top S v = \alpha$。在所有与 $u_1$ 正交的特征向量中，取最大特征值 $\alpha = \lambda_2$，得 $v^* = u_2$，最大方差为 $\lambda_2$。
2. **RatioCut 指示矩阵设计与迹推导**：
   定义矩阵 $H \in \mathbb{R}^{N \times k}$ 的元素为：

   $$
   H_{im} = \begin{cases} \dfrac{1}{\sqrt{\lvert A_m \rvert}}, & \text{若节点 } i \in A_m \\ 0, & \text{否则} \end{cases}
   $$

   - **正交性验证**：因为各子集 $A_1, \dots, A_k$ 两两不相交，当 $m \ne l$ 时同一行不可能同时非零，$(H^\top H)_{ml} = 0$；当 $m = l$ 时，$(H^\top H)_{mm} = \sum_{i \in A_m} \left(\frac{1}{\sqrt{\lvert A_m \rvert}}\right)^2 = \lvert A_m \rvert \cdot \frac{1}{\lvert A_m \rvert} = 1$，故 **$H^\top H = I_k$**；
   - **迹目标推导**：对第 $m$ 列 $h^{(m)}$，由拉普拉斯二次型恒等式：

     $$
     (H^\top L H)_{mm} = (h^{(m)})^\top L h^{(m)} = \frac{1}{2}\sum_{i, j} W_{ij}(H_{im} - H_{jm})^2 = \frac{1}{2} \cdot 2 \sum_{i \in A_m, j \in \bar{A}_m} W_{ij} \left(\frac{1}{\sqrt{\lvert A_m \rvert}} - 0\right)^2 = \frac{W(A_m, \bar{A}_m)}{\lvert A_m \rvert}
     $$

     对 $m = 1, \dots, k$ 求和即得 **$\mathrm{RatioCut}(A_1, \dots, A_k) = \sum_{m=1}^k (H^\top L H)_{mm} = \mathrm{Tr}(H^\top L H)$**。

</details>

**综合自测 4（CNN + ResNet + LSTM + Transformer 跨架构综合题）**：
（1）输入张量为 $128 \times 128 \times 16$（$H \times W \times C_{\text{in}}$），先经过一个包含 $64$ 个 $5 \times 5$ 卷积核、步幅 $S = 2$、填充 $P = 2$、带偏置（Bias）的卷积层，再经过一个 $2 \times 2$、步幅 $S = 2$、无填充的最大池化层。分别求出卷积层后、池化层后的特征图三维尺寸，以及这两层各自的可学习参数个数与最终输出在原图上的感受野大小；
（2）对比 **ResNet**、**LSTM** 与 **Transformer** 三大深度架构：它们各自是通过什么核心结构机制让信息与反向传播梯度能够跨越深层或长距离而不发生梯度消失的？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：（1）代尺寸公式，卷积参数乘 $16 \times 25 + 1$，池化 0 参数，感受野用两步递推 $RF_1 = 5,\ RF_2 = 5 + (2-1)\times 2$；（2）抓住“空间跨层加法捷径、时间门控加法传送带、任意位置一步点积直连 + 残差”三条核心线索。

**完整解答**：

1. **尺寸、参数量与感受野精确核算**：
   - **经过卷积层后**：$H_1 = W_1 = \lfloor \frac{128 + 2\times 2 - 5}{2} \rfloor + 1 = \lfloor \frac{127}{2} \rfloor + 1 = 63 + 1 = 64$，输出尺寸为 **$64 \times 64 \times 64$**；卷积层可学习参数个数 $= 64 \times (16 \times 5 \times 5 + 1) = 64 \times 401 = \mathbf{25,664}$ **个**；第 1 层感受野 $RF_1 = 1 + (5 - 1)\times 1 = 5$；
   - **经过最大池化层后**：$H_2 = W_2 = \lfloor \frac{64 + 0 - 2}{2} \rfloor + 1 = 31 + 1 = 32$，通道数不变，输出尺寸为 **$32 \times 32 \times 64$**；池化层可学习参数个数为 **$0$ 个**；第 2 层感受野 $RF_2 = RF_1 + (K_2 - 1)\times S_1 = 5 + (2 - 1)\times 2 = \mathbf{7}$（即 $7 \times 7$）。
2. **三大架构缓解梯度消失与长程衰减的核心机制对比**：
   - **ResNet（深度空间维度）**：引入**恒等残差跳跃连接 $y = F(x) + x$**，反向传播导数 $\frac{\partial \mathcal{L}}{\partial x} = \frac{\partial \mathcal{L}}{\partial y}(I + \frac{\partial F}{\partial x})$ 中自带恒等项 $I$，使深层梯度无需连乘权重矩阵即可回传浅层；
   - **LSTM（序列时间维度）**：引入**线性加法更新的细胞状态传送带 $C_t = f_t \odot C_{t-1} + i_t \odot \tilde{C}_t$ 与 Sigmoid 遗忘门 $f_t \in (0,1)$**，当遗忘门开启（$f_t \approx 1$）时，跨时间步状态偏导主干接近恒等，替代了普通 RNN 中导致指数衰减的 $W_{hh}^\top$ 矩阵连乘；
   - **Transformer（全局序列与深度双维度）**：在序列水平方向用**缩放点积自注意力**将任意远距 Token 之间的交互路径缩短为常数 **$O(1)$**（取消时间步连乘，并用 $\frac{1}{\sqrt{d_k}}$ 防止 Softmax 饱和梯度消失）；在层深垂直方向同样每个子层包裹 **残差连接 + LayerNorm** 保持深层梯度稳定。

</details>
