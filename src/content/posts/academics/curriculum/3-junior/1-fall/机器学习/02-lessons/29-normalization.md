---
title: "第二十七讲 · 从输入标准化到 BatchNorm、LayerNorm、GroupNorm 与 RMSNorm"
description: "讲透输入标准化对损失等高线的整形原理，完整拆解 BatchNorm 四步公式、训练/推理差异、CNN 2C 参数账本，并横向贯通 LN、IN、GN 与大模型 RMSNorm"
date: 2026-08-23
updated: 2026-12-03
tags: ["AI", "数学"]
---

上一讲推导的 Kaiming 初始化只能保证**第 0 步刚开始训练时**各层方差等于 $1$。一旦训练启动，浅层权重每步都在更新，传给第 20 层的输入激活分布也随之每步漂移变化，初始调好的方差平衡在多步迭代后仍可能失衡。

2015 年 Ioffe 与 Szegedy 提出了一个直接有效的工程方案：**在网络每一层线性变换之后插入一道“归一化层（Batch Normalization, BN）”，不管前面传过来的激活均值和方差变成多少，当场将其减均值除标准差拉回稳定尺度**。这一讲我们对齐黄雷老师《基础模块》与邓岳老师《大模型基础》课件，把从输入标准化到 **BN、LN、IN、GN、RMSNorm** 五大归一化层的统计切片维度、可学习参数个数以及“训练态 vs 推理态差异”讲透。

---

## 一、从第 0 层看起：为什么输入特征需要先做标准化

假设用房屋的两个特征预测房价：$x_1$ 是“卧室数量”（取值 $1 \sim 5$），$x_2$ 是“建筑面积平方厘米”（取值 $500,000 \sim 2,000,000$）。两个特征数值量纲相差几十万倍，会带来两个问题：

1. **基于距离的模型（如 $k$-NN、RBF 核 SVM、K-Means、PCA）失真**：算欧氏距离 $(x_{i1}-x_{j1})^2 + (x_{i2}-x_{j2})^2$ 时，卧室差 3 间只贡献 $9$，面积差 $1\%$ 就贡献上亿，第一维特征几乎不起作用；
2. **线性与神经网络的损失曲面变成病态狭长峡谷**：因为 $\hat{y} = w_1 x_1 + w_2 x_2$，$x_2$ 数值高达百万，权重 $w_2$ 稍微动 $0.0001$ 预测值就变化 $100$，而 $w_1$ 动 $1.0$ 预测值才变 $3$——参数平面 $(w_1, w_2)$ 的损失等高线在 $w_2$ 方向极窄、$w_1$ 方向极宽（大条件数），梯度下降来回锯齿震荡。

只需在训练集上统计每维特征的均值 $\mu_j$ 和标准差 $\sigma_j$，做一次 **Z-score 标准化** $\tilde{x}_{ij} = \frac{x_{ij} - \mu_j}{\sigma_j}$（使每维均值为 $0$、方差为 $1$；若进一步用 PCA 去相关使协方差矩阵变为单位阵 $I$ 则称为**白化 Whitening**），狭长的椭圆等高线就能被拉圆，大幅加快收敛。

---

## 二、Batch Normalization（BN）：完整四步公式与核心机制

在每一层隐藏层内部（通常放在 `Linear / Conv` 之后、非线性激活 `ReLU` 之前）对一个小批量（Mini-batch $\mathcal{B} = \{x_1, \dots, x_m\}$）做标准化，就是 **Batch Normalization（批归一化）**。对单个特征通道标量集合，完整前向计算由四行组成：

1. **计算当前小批量均值**：$\mu_{\mathcal{B}} = \frac{1}{m} \sum_{i=1}^{m} x_i$；
2. **计算当前小批量有偏方差**：$\sigma_{\mathcal{B}}^2 = \frac{1}{m} \sum_{i=1}^{m} (x_i - \mu_{\mathcal{B}})^2$；
3. **标准化（加微小数 $\epsilon = 10^{-5}$ 防除零）**：

   $$
   \hat{x}_i = \frac{x_i - \mu_{\mathcal{B}}}{\sqrt{\sigma_{\mathcal{B}}^2 + \epsilon}}
   $$

4. **可学习仿射缩放与平移（Scale and Shift）**：引入该通道专属的两个**可学习参数 $\gamma$（初始化为 $1$）和 $\beta$（初始化为 $0$）**：

   $$
   y_i = \gamma \hat{x}_i + \beta
   $$

### 为什么要加第 4 步可学习的缩放 $\gamma$ 与平移 $\beta$

试想后面紧接着一个 Sigmoid 或 Tanh（甚至 ReLU）激活函数：如果把每层输入固定死在均值为 $0$、标准差为 $1$，绝大部分数值都会落在 $[-1, +1]$ 这一小段近似线性的区间内，**非线性激活函数的饱和弯曲段用不上，限制了网络的非线性表达能力**。
加上可学习的 $\gamma$ 和 $\beta$ 后，选择权交还给了损失梯度：如果某层需要偏置把分布往正半轴推开让 ReLU 放行，学出 $\beta > 0$ 即可；甚至极端情况下，若令 $\gamma = \sqrt{\sigma_{\mathcal{B}}^2 + \epsilon},\ \beta = \mu_{\mathcal{B}}$，第 4 步能**精确还原回原始输入 $y_i = x_i$**——既获得了平滑好优化的地形，又不损失理论表达容量。

### 为什么训练态（Train）与推理态（Eval）必须采用不同计算方式

这是写 PyTorch 代码极易引发线上精度异常的关键点：

- **训练阶段（`model.train()`）**：每次来一个大小为 $B = 64$ 的批次，当场算这 64 个样本的 $\mu_{\mathcal{B}}, \sigma_{\mathcal{B}}^2$ 做归一化；**同时在后台用指数移动平均（EMA，动量常取 $0.1$）维护一对不参与梯度的全局滑动统计量缓冲区**：

  $$
  \mu_{\text{running}} \leftarrow (1 - \alpha)\,\mu_{\text{running}} + \alpha\, \mu_{\mathcal{B}}, \qquad \sigma_{\text{running}}^2 \leftarrow (1 - \alpha)\,\sigma_{\text{running}}^2 + \alpha\, \sigma_{\mathcal{B}}^2
  $$

- **测试推理阶段（`model.eval()`）**：线上服务经常一次**只传入 $B = 1$ 张单图**。如果仍按当前批次算均值方差，1 个样本减自己的均值分子恒等于 $0$、方差恒等于 $0$，输出完全失效；并且测试结果也不应依赖于同批拼在一起的其他测试图片。因此推理时**不再计算当前批均值方差，统一使用训练期累积好的固定常数 $\mu_{\text{running}}$ 与 $\sigma_{\text{running}}^2$**（此时 BN 变成纯线性的逐通道仿射变换，可合并折叠进前一层卷积权重实现**零额外推理开销**）。

---

## 三、用 $(N, C, H, W)$ 四维切片打通 BN / LN / IN / GN 与 RMSNorm

面对视觉 CNN 的四维张量 $X \in \mathbb{R}^{N \times C \times H \times W}$（批大小 $N$、通道 $C$、高 $H$、宽 $W$）以及 Transformer 的序列张量 $(N, T, D)$，四大经典归一化方法唯一的区别就在于**沿哪几个维度汇总求均值和方差**：

| 归一化方法 | 四维视觉张量 $(N, C, H, W)$ 求均值方差的归约维度 | 统计元素个数 $m$ | 可学习参数 $(\gamma, \beta)$ 总数 | 是否依赖批大小 $N$ | 典型适用架构与原因 |
| --- | --- | --- | --- | --- | --- |
| **BatchNorm (BN)** | 固定通道 $c$，跨 **$(N, H, W)$** 汇总 | $N \times H \times W$ | **$2C$**（另加 $2C$ 滑动缓冲） | **强依赖**（$N \le 2$ 时统计失真） | 中大 Batch 的视觉 **CNN**（遵循卷积同通道空间共享性质，每通道共用一对 $\gamma_c, \beta_c$） |
| **LayerNorm (LN)** | 固定单个样本 $n$，跨自身特征轴（序列中固定单个 Token 沿 **$D$** 维） | $C \times H \times W$（NLP 中为 $D$） | 序列 NLP 中为 **$2D$** | **不依赖**（$N=1$ 照常算，训练推理公式一致） | **RNN / LSTM / Transformer / 大语言模型**（避开序列变长 Padding 与单样本自回归推理问题） |
| **InstanceNorm (IN)** | 固定单个样本 $n$ 与单个通道 $c$，仅沿空间 **$(H, W)$** 汇总 | $H \times W$ | **$2C$** | 不依赖 | **图像风格迁移 / 生成网络**（单张图逐通道归一化自身对比度与亮暗风格） |
| **GroupNorm (GN)** | 固定样本 $n$，将 $C$ 通道分成 $G$ 组（如 $G=32$），组内跨 **$(C/G, H, W)$** 汇总 | $\frac{C}{G} \times H \times W$ | **$2C$** | **不依赖** | **高分辨率小 Batch（每卡仅放 $N=1,2$ 张图）的目标检测与实例分割** |

再补充现代大模型（Llama / DeepSeek 等，邓岳老师第 11 讲课件提及）常用的轻量化变体——**RMSNorm（Root Mean Square Layer Normalization）**：直接省去算均值 $\mu$ 的减中心化步骤，只除以特征向量的均方根再乘缩放向量 $\gamma \in \mathbb{R}^D$（省去偏置 $\beta$，只有 $D$ 个参数）：

$$
\mathrm{RMS}(x) = \sqrt{\frac{1}{D}\sum_{j=1}^{D} x_j^2 + \epsilon}, \qquad y = \frac{x}{\mathrm{RMS}(x)} \odot \gamma
$$

**工程细节提醒**：如果卷积输出 $z = W * x + b$ 后面紧接 BN，在第 1 步算均值 $\mu_{\mathcal{B}}$ 再做减法 $z - \mu_{\mathcal{B}}$ 时，**常数偏置 $b$ 会被直接减掉抵消（梯度恒为 $0$）**，平移功能已由 BN 的 $\beta$ 承担，因此标准写法是 **`Conv2d(..., bias=False)` + `BatchNorm2d`**。

---

## 四、实战引导题

**思考与小练 1**：给定二维小批量激活矩阵 $X = \begin{bmatrix} 1 & 10 \\ 3 & 20 \\ 5 & 30 \\ 3 & 20 \end{bmatrix} \in \mathbb{R}^{4 \times 2}$（行代表 $N = 4$ 个样本，列代表 $D = 2$ 个特征，忽略 $\epsilon = 0$，且设初始 $\gamma = \mathbf{1}, \beta = \mathbf{0}$）。
（1）请手算经过 **BatchNorm** 后的 $4 \times 2$ 输出矩阵 $Y_{\text{BN}}$；
（2）若改为对每个样本行独立做 **LayerNorm**，请手算第 1 行样本 $[1,\ 10]$ 和第 3 行样本 $[5,\ 30]$ 经过 LayerNorm 后的输出向量。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：BatchNorm 按**列**算均值和标准差；LayerNorm 按**行**算均值和标准差。

**完整解答**：

1. **BatchNorm（按列统计）**：
   - 第 1 列 $[1, 3, 5, 3]^\top$：均值 $\mu_1 = \frac{12}{4} = 3$，有偏方差 $\sigma_1^2 = \frac{(-2)^2 + 0 + 2^2 + 0}{4} = 2 \implies \sigma_1 = \sqrt{2}$；
   - 第 2 列 $[10, 20, 30, 20]^\top$：均值 $\mu_2 = 20$，有偏方差 $\sigma_2^2 = \frac{(-10)^2 + 0 + 10^2 + 0}{4} = 50 \implies \sigma_2 = 5\sqrt{2}$；
   - 归一化结果：

     $$
     Y_{\text{BN}} = \begin{bmatrix} -\sqrt{2} & -\sqrt{2} \\ 0 & 0 \\ +\sqrt{2} & +\sqrt{2} \\ 0 & 0 \end{bmatrix}
     $$

2. **LayerNorm（按行统计，每行只有 2 个数 $x_1 < x_2$）**：
   对任意满足 $x_1 < x_2$ 的二元行向量 $[x_1, x_2]$：行均值 $\mu = \frac{x_1 + x_2}{2}$，偏差为 $[-\frac{\Delta}{2},\ +\frac{\Delta}{2}]$，行标准差恰为 $\frac{\Delta}{2}$。相除得：
   - 第 1 行 $[1, 10] \implies \mu = 5.5,\ \sigma = 4.5 \implies \mathbf{[-1,\ +1]}$；
   - 第 3 行 $[5, 30] \implies \mu = 17.5,\ \sigma = 12.5 \implies \mathbf{[-1,\ +1]}$。

</details>

**思考与小练 2**：设某卷积神经网络中间输出特征图形状为 $(N=16,\ C=64,\ H=32,\ W=32)$，后接一层 `nn.BatchNorm2d(64)`。
（1）在一次前向传播中，BN 为**单个通道**计算批均值 $\mu_c$ 时一共对多少个标量元素求了平均？
（2）该 `BatchNorm2d(64)` 层一共有多少个**通过梯度下降更新的可学习参数**？在保存模型权重文件 `state_dict` 时，它还会额外保存多少个滑动统计浮点数？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：（1）单通道汇总 $(N, H, W)$ 三个维度相乘；（2）可学习参数为 $\gamma \in \mathbb{R}^{64}$ 与 $\beta \in \mathbb{R}^{64}$，外加 `running_mean` 与 `running_var`。

**完整解答**：

1. **单通道统计元素个数**：$m = N \times H \times W = 16 \times 32 \times 32 = \mathbf{16,384}$ **个标量**；
2. **参数与缓冲区账本**：
   - 可学习参数个数：$2 \times C = 2 \times 64 = \mathbf{128}$ **个**（64 个缩放 $\gamma_c$ + 64 个平移 $\beta_c$）；
   - 额外保存的滑动统计缓冲区浮点个数：同样是 $2 \times C = \mathbf{128}$ **个**（长度为 64 的 `running_mean` 和长度为 64 的 `running_var`）。

</details>

**思考与小练 3**：某同学在训练目标检测模型时，由于输入图像高达 $1024 \times 1024$，单张显卡显存只能放 `batch_size = 1` 张图片。他直接保留了骨干网络里默认开启的 `BatchNorm2d` 从头训练，结果验证集 mAP 严重下降。请解释原因，并给出三种解决该问题的工程方案。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：`batch_size = 1` 时单图统计方差噪声大且与全局分布偏离；考虑换不依赖 $N$ 的归一化层、跨卡同步或冻结预训练 BN。

**完整解答**：

**原因**：当 `batch_size = 1` 时，BN 退化为单张图内部的通道空间归一化，每步均值方差完全受单张图片的局部构图支配，统计噪声大，且累积的 `running_mean/var` 与训练态产生偏差。
**三种工程解法**：

1. **替换为 GroupNorm（GN）或 LayerNorm（LN）**：将通道分为 $G = 32$ 组做 GroupNorm，计算完全独立于批大小 $N$；
2. **多卡同步批归一化（SyncBatchNorm）**：在多卡数据并行时开启 `SyncBN`，通过跨卡通信汇总全部卡上的图片计算均值方差；
3. **冻结预训练骨干的 BN（FrozenBN）**：微调预训练骨干时，将所有 BN 层固定在 `eval()` 模式，沿用预训练好的全局均值方差作为固定仿射层。

</details>
