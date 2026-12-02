---
title: "第十二讲 · 扩散模型 DDPM：马尔可夫加噪、ELBO 与逆向去噪"
description: "从热力学渐进扩散思想切入，完整推导 DDPM 前向单步与任意时刻闭式采样公式、条件后验及 ELBO 噪声预测损失，并全方位对比 GAN 与 Diffusion 的机制优劣"
date: 2026-08-22
updated: 2026-12-03
tags: ["AI", "数学"]
---

上一讲我们看到 GAN 试图让生成器一步到位把 $100$ 维高斯白噪声直接映射成百万像素的复杂自然图像——跨度太大，稍有失衡就会陷入对抗梯度消失或模式崩塌。

2020 年 Ho 等人提出的 **DDPM（Denoising Diffusion Probabilistic Models，去噪扩散概率模型）** 借用非平衡热力学的扩散直觉，换了一条渐进路线：**把一张清晰真图 $\mathbf{x}_0$ 分 $T = 1000$ 个微小步骤每次添加少量高斯噪声，直到逼近纯粹的标准高斯白噪声 $\mathbf{x}_T \sim \mathcal{N}(\mathbf{0}, \mathbf{I})$；反过来，只要训练一个神经网络学会“每次擦掉微小的一层噪声（从 $\mathbf{x}_t$ 退回 $\mathbf{x}_{t-1}$）”，连擦 $1000$ 次就能从随机噪声里逐步还原出高清图像**（2026 春填空第 9 题与解答第 5 题核心考点）。

![前向过程逐步加噪，反向过程逐步恢复图像](/images/pattern-recognition-vision/diffusion-forward-reverse.png)

---

## 一、前向扩散过程：方差守恒设计与任意时刻闭式采样

### 1. 单步马尔可夫加噪转移核（为什么信号系数是 $\sqrt{1 - \beta_t}$）

**前向扩散过程（Forward Process）**是一条**不含任何可学习参数**的固定马尔可夫链。预先设定一组递增的微小噪声方差调度表 $0 < \beta_1 < \beta_2 < \dots < \beta_T < 1$（DDPM 取 $T = 1000$，线性从 $\beta_1 = 10^{-4}$ 增至 $\beta_T = 0.02$），每一步仅基于上一步图像 $\mathbf{x}_{t-1}$ 注入高斯噪声：

$$
q(\mathbf{x}_t \mid \mathbf{x}_{t-1}) = \mathcal{N}\!\left(\mathbf{x}_t;\; \sqrt{1 - \beta_t}\,\mathbf{x}_{t-1},\; \beta_t \mathbf{I}\right)
$$

利用**重参数化技巧（Reparameterization Trick）**，将其写成确定性线性组合（其中 $\boldsymbol{\epsilon}_t \sim \mathcal{N}(\mathbf{0}, \mathbf{I})$）：

$$
\mathbf{x}_t = \sqrt{1 - \beta_t}\,\mathbf{x}_{t-1} + \sqrt{\beta_t}\,\boldsymbol{\epsilon}_t
$$

**为什么前一项旧图要乘上根号 $\sqrt{1 - \beta_t}$，而不直接写 $\mathbf{x}_{t-1} + \sqrt{\beta_t}\boldsymbol{\epsilon}_t$？**

核算方差即可看明：若旧图不缩小直接累加 $1000$ 次独立方差 $\beta_t$，到第 $T$ 步方差会大幅膨胀；而乘上缩放系数 $\sqrt{1 - \beta_t}$ 后，若原图已归一化为单位方差 $\operatorname{Var}(\mathbf{x}_{t-1}) = \mathbf{I}$，由于 $\mathbf{x}_{t-1}$ 与新噪声 $\boldsymbol{\epsilon}_t$ 独立，新图方差精确满足：

$$
\operatorname{Var}(\mathbf{x}_t) = (\sqrt{1 - \beta_t})^2 \mathbf{I} + (\sqrt{\beta_t})^2 \mathbf{I} = (1 - \beta_t + \beta_t)\mathbf{I} = \mathbf{I}
$$

**每一步总方差恒定守恒为 $1$**，在 $T \to \infty$ 时平稳收敛到标准正态分布 $\mathcal{N}(\mathbf{0}, \mathbf{I})$。

### 2. 一步跳到任意第 $t$ 步：闭式采样公式严格推导（核心必推）

若每次训练抽到第 $t = 800$ 步都要从 $\mathbf{x}_0$ 顺序循环跑 $800$ 次加噪，训练将极度缓慢。利用高斯的线性可加性可以一次性消掉中间所有步骤。定义辅助记号：

$$
\alpha_t = 1 - \beta_t, \qquad \bar{\alpha}_t = \prod_{s=1}^t \alpha_s
$$

从第 $t$ 步往回代入第 $t-1$ 步（设 $\boldsymbol{\epsilon}_t, \boldsymbol{\epsilon}_{t-1} \stackrel{\text{i.i.d.}}{\sim} \mathcal{N}(\mathbf{0}, \mathbf{I})$）：

$$
\mathbf{x}_t = \sqrt{\alpha_t}\,\mathbf{x}_{t-1} + \sqrt{1 - \alpha_t}\,\boldsymbol{\epsilon}_t = \sqrt{\alpha_t}\bigl(\sqrt{\alpha_{t-1}}\,\mathbf{x}_{t-2} + \sqrt{1 - \alpha_{t-1}}\,\boldsymbol{\epsilon}_{t-1}\bigr) + \sqrt{1 - \alpha_t}\,\boldsymbol{\epsilon}_t
$$

展开整理：

$$
\mathbf{x}_t = \sqrt{\alpha_t \alpha_{t-1}}\,\mathbf{x}_{t-2} + \underbrace{\sqrt{\alpha_t(1 - \alpha_{t-1})}\,\boldsymbol{\epsilon}_{t-1} + \sqrt{1 - \alpha_t}\,\boldsymbol{\epsilon}_t}_{\text{两个独立零均值高斯之和}}
$$

由概率论性质，**两个独立正态随机变量 $\mathcal{N}(0, \sigma_1^2)$ 与 $\mathcal{N}(0, \sigma_2^2)$ 相加，等价于单个正态随机变量 $\mathcal{N}(0, \sigma_1^2 + \sigma_2^2)$**。将两项噪声的方差相加：

$$
\sigma_1^2 + \sigma_2^2 = \alpha_t(1 - \alpha_{t-1}) + (1 - \alpha_t) = \alpha_t - \alpha_t \alpha_{t-1} + 1 - \alpha_t = 1 - \alpha_t \alpha_{t-1}
$$

$+\alpha_t$ 与 $-\alpha_t$ 恰好抵消！归纳递推至 $\mathbf{x}_0$，所有中间噪声合并为单个标准高斯噪声 $\boldsymbol{\epsilon} \sim \mathcal{N}(\mathbf{0}, \mathbf{I})$，即得 **任意时刻一步到位闭式采样公式**：

$$
\mathbf{x}_t = \sqrt{\bar{\alpha}_t}\,\mathbf{x}_0 + \sqrt{1 - \bar{\alpha}_t}\,\boldsymbol{\epsilon}, \qquad q(\mathbf{x}_t \mid \mathbf{x}_0) = \mathcal{N}\!\left(\mathbf{x}_t;\; \sqrt{\bar{\alpha}_t}\,\mathbf{x}_0,\; (1 - \bar{\alpha}_t)\mathbf{I}\right)
$$

$\bar{\alpha}_t$ 代表第 $t$ 步残存的**纯净信号能量占比**，$1 - \bar{\alpha}_t$ 代表混入的**总噪声能量占比**。

- 当 $t = T = 1000$ 时，$(1 - \beta_s)$ 连乘使 **$\bar{\alpha}_T \approx 0$**，于是 $q(\mathbf{x}_T \mid \mathbf{x}_0) \to \mathcal{N}(\mathbf{0}, \mathbf{I})$；
- **噪声调度设成“前期小（$10^{-4}$）、后期大（$0.02$）”的两点原因**：① 前期图像清晰，微弱加噪利于网络学习局部高频细节，后期已近噪声可加大步幅；② **W. Feller 定理保证：只有当前向单步方差 $\beta_t$ 足够小时，逆向马尔可夫转移核才具有与前向相同的高斯分布形式**。

### 3. 具体数字手算：3 步加噪调度的闭式采样验算

设一维像素初值 $x_0 = 2.0$，给定 3 步噪声调度 $\beta_1 = 0.1, \beta_2 = 0.2, \beta_3 = 0.25$，单次抽得标准正态随机数 $\epsilon = 1.0$，求第 $t = 3$ 步的分布 $q(x_3 \mid x_0)$ 与采样值 $x_3$：

- 计算各步信号留存率：$\alpha_1 = 0.9, \alpha_2 = 0.8, \alpha_3 = 0.75$；
- 计算第 3 步累积乘积：$\bar{\alpha}_3 = 0.9 \times 0.8 \times 0.75 = \mathbf{0.54}$；
- 代入一步闭式公式：条件分布为 $q(x_3 \mid x_0 = 2.0) = \mathcal{N}(2.0\sqrt{0.54},\; 0.46) \approx \mathcal{N}(1.470,\; 0.46)$，对应采样点 $x_3 = 2.0 \times \sqrt{0.54} + \sqrt{0.46} \times 1.0 \approx 1.470 + 0.678 = 2.148$。

---

## 二、逆向去噪过程：从变分下界 ELBO 到噪声预测损失

### 1. 真实条件后验 $q(\mathbf{x}_{t-1} \mid \mathbf{x}_t, \mathbf{x}_0)$ 的解析高斯解

生成阶段需从 $\mathbf{x}_T \sim \mathcal{N}(\mathbf{0}, \mathbf{I})$ 出发逐步逆推。真实边缘逆向分布 $q(\mathbf{x}_{t-1} \mid \mathbf{x}_t)$ 因依赖未知总体分布 $p_{\text{data}}(\mathbf{x}_0)$ 无法直接计算，故用神经网络参数化高斯分布拟合（固定方差 $\sigma_t^2\mathbf{I}$，由网络学习均值 $\boldsymbol{\mu}_\theta$）：

$$
p_\theta(\mathbf{x}_{t-1} \mid \mathbf{x}_t) = \mathcal{N}\!\left(\mathbf{x}_{t-1};\; \boldsymbol{\mu}_\theta(\mathbf{x}_t, t),\; \sigma_t^2 \mathbf{I}\right)
$$

在训练阶段原图 $\mathbf{x}_0$ 已知，加上条件 $\mathbf{x}_0$ 后，由贝叶斯公式可将后验写成三个已知前向高斯密度之比：

$$
q(\mathbf{x}_{t-1} \mid \mathbf{x}_t, \mathbf{x}_0) = \frac{q(\mathbf{x}_t \mid \mathbf{x}_{t-1}, \mathbf{x}_0)\, q(\mathbf{x}_{t-1} \mid \mathbf{x}_0)}{q(\mathbf{x}_t \mid \mathbf{x}_0)} = \mathcal{N}\!\left(\mathbf{x}_{t-1};\; \tilde{\boldsymbol{\mu}}_t(\mathbf{x}_t, \mathbf{x}_0),\; \tilde{\beta}_t \mathbf{I}\right)
$$

将指数二次型合并配方并代入 $\mathbf{x}_0 = \frac{1}{\sqrt{\bar{\alpha}_t}}(\mathbf{x}_t - \sqrt{1 - \bar{\alpha}_t}\,\boldsymbol{\epsilon})$ 消去 $\mathbf{x}_0$，解得真实条件后验均值 $\tilde{\boldsymbol{\mu}}_t$ 与方差 $\tilde{\beta}_t$：

$$
\tilde{\boldsymbol{\mu}}_t(\mathbf{x}_t, \boldsymbol{\epsilon}) = \frac{1}{\sqrt{\alpha_t}}\left( \mathbf{x}_t - \frac{\beta_t}{\sqrt{1 - \bar{\alpha}_t}}\,\boldsymbol{\epsilon} \right), \qquad \tilde{\beta}_t = \frac{1 - \bar{\alpha}_{t-1}}{1 - \bar{\alpha}_t}\,\beta_t
$$

### 2. ELBO 化简为极简噪声预测损失

最大化对数似然变分下界（**ELBO**）等价于最小化各时刻真实后验高斯 $q(\mathbf{x}_{t-1} \mid \mathbf{x}_t, \mathbf{x}_0)$ 与预测高斯 $p_\theta(\mathbf{x}_{t-1} \mid \mathbf{x}_t)$ 之间的 **KL 散度**，即最小化均值平方差 $\lVert \tilde{\boldsymbol{\mu}}_t - \boldsymbol{\mu}_\theta \rVert^2$。观察 $\tilde{\boldsymbol{\mu}}_t$ 表达式中 $\mathbf{x}_t$ 为已知输入，唯一未知量是噪声 $\boldsymbol{\epsilon}$；因此将网络均值按相同结构参数化为：

$$
\boldsymbol{\mu}_\theta(\mathbf{x}_t, t) = \frac{1}{\sqrt{\alpha_t}}\left( \mathbf{x}_t - \frac{\beta_t}{\sqrt{1 - \bar{\alpha}_t}}\,\boldsymbol{\epsilon}_\theta(\mathbf{x}_t, t) \right)
$$

两均值相减消去 $\mathbf{x}_t$，略去时间步加权系数后，得到 **DDPM 噪声预测均方误差损失**：

$$
\mathcal{L}_{\text{simple}}(\theta) = \mathbb{E}_{t \sim U\{1,T\},\; \mathbf{x}_0 \sim p_{\text{data}},\; \boldsymbol{\epsilon} \sim \mathcal{N}(\mathbf{0}, \mathbf{I})} \left[ \left\lVert \boldsymbol{\epsilon} - \boldsymbol{\epsilon}_\theta\!\left(\sqrt{\bar{\alpha}_t}\,\mathbf{x}_0 + \sqrt{1 - \bar{\alpha}_t}\,\boldsymbol{\epsilon},\; t\right) \right\rVert^2 \right]
$$

---

## 三、训练与采样的差异、UNet 架构及加速扩展

### 1. 训练单步抽样 vs 采样千步串行

- **训练阶段（高效并行）**：每次随机抽真图 $\mathbf{x}_0$、随机抽**单个时间步 $t \in \{1, \dots, T\}$** 和噪声 $\boldsymbol{\epsilon}$，用一步闭式公式直接算出 $\mathbf{x}_t$，最小化 $\lVert \boldsymbol{\epsilon} - \boldsymbol{\epsilon}_\theta(\mathbf{x}_t, t) \rVert^2$，无需跑完 $1000$ 步链条；
- **采样阶段（串行较慢）**：从 $\mathbf{x}_T \sim \mathcal{N}(\mathbf{0}, \mathbf{I})$ 开始，必须按 **$t = T, T-1, \dots, 1$ 顺序迭代调用 $T$ 次网络**逐步去噪（$t > 1$ 时 $\mathbf{z} \sim \mathcal{N}(\mathbf{0}, \mathbf{I})$，$t = 1$ 时 $\mathbf{z} = \mathbf{0}$）：

$$
\mathbf{x}_{t-1} = \frac{1}{\sqrt{\alpha_t}}\left( \mathbf{x}_t - \frac{1 - \alpha_t}{\sqrt{1 - \bar{\alpha}_t}}\,\boldsymbol{\epsilon}_\theta(\mathbf{x}_t, t) \right) + \sigma_t \mathbf{z}
$$

### 2. U-Net 噪声预测骨干与加速改进

- **为什么采用 U-Net**：噪声预测是“输入 $H \times W \times 3$ 带噪图、输出同尺寸 $H \times W \times 3$ 噪声图”的密集预测任务，U-Net 的编码器-解码器结构加跳跃连接能同时兼顾全局语义构图与像素级细节；DDPM 的 U-Net 由 ResNet Block 加 Self-Attention 构成，文生图条件与时间步编码通过 **Cross-Attention** 等机制注入；
- **加速与隐空间扩展**：**DDIM** 利用确定性非马尔可夫轨迹支持跳步采样（缩减至 $20 \sim 50$ 步）；**Latent Diffusion（Stable Diffusion）** 先用 VAE 编码器将图像压缩进低维**隐空间**再做加噪与去噪，配合 CLIP 文本引导与 **ControlNet** 条件控制分支实现高效可控生成。

---

## 四、GAN 与 Diffusion 全面对比（2026 春解答第 5 题原题）

- **相同点**：两者均属于**深度生成模型**，目标都是学习数据分布并从随机噪声生成逼真样本。

| 比较维度 | 生成对抗网络（GAN） | 扩散模型（Diffusion / DDPM） |
| --- | --- | --- |
| **生成机制** | 生成器 $G$ 与判别器 $D$ 对抗博弈，从噪声**单次前向一步生成** | **前向马尔可夫逐步加噪 + 反向 U-Net 逐步去噪**，多步迭代生成 |
| **训练稳定性** | **不稳定**，鞍点对抗难平衡，流形不重叠时易梯度消失 | **稳定**，单网络优化简单的噪声预测 MSE 回归损失 |
| **采样速度** | **快**（单次前向传播即可成图） | **慢**（需多步串行迭代去噪，依赖 DDIM/隐空间加速） |
| **生成质量与多样性** | 图像锐利，但易发生**模式崩塌（Mode Collapse），多样性偏弱** | **生成质量高，覆盖真实分布全面，样本多样性好** |

---

**思考与小练 1（DDPM 一步采样参数手算）**：在 DDPM 前向扩散中，设前两步噪声方差调度为 $\beta_1 = 0.04,\; \beta_2 = 0.25$，某像素初始清晰值为 $x_0 = 5.0$。（1）计算 $\alpha_1, \alpha_2$ 与累积乘积 $\bar{\alpha}_2$；（2）写出条件分布 $q(x_2 \mid x_0 = 5.0)$ 的均值与方差；（3）若抽得标准正态噪声 $\epsilon = -0.5$，求带噪像素值 $x_2$（已知 $\sqrt{0.72} \approx 0.849,\; \sqrt{0.28} \approx 0.529$）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先算 $\alpha_t = 1 - \beta_t$ 与 $\bar{\alpha}_2 = \alpha_1 \alpha_2$，代入 $q(x_2 \mid x_0) = \mathcal{N}(\sqrt{\bar{\alpha}_2}x_0,\; 1 - \bar{\alpha}_2)$，注意均值系数带根号而方差不带根号。

**完整解答**：

1. **计算 $\alpha$ 与 $\bar{\alpha}_2$**：$\alpha_1 = 0.96,\; \alpha_2 = 0.75 \implies \bar{\alpha}_2 = 0.96 \times 0.75 = \mathbf{0.72}$。
2. **条件高斯均值与方差**：均值 $\mu = \sqrt{0.72} \times 5.0 \approx 4.245$，方差 $\sigma^2 = 1 - 0.72 = \mathbf{0.28}$。
3. **采样值**：

$$
x_2 = \sqrt{0.72} \times 5.0 + \sqrt{0.28} \times (-0.5) \approx 4.245 - 0.265 = 3.980
$$

**易错提醒**：切勿将重参数化公式误写为 $\bar{\alpha}_t x_0 + (1 - \bar{\alpha}_t)\epsilon$——方差相加为 $1$ 对应到标准差缩放系数上必须加平方根号 $\sqrt{\cdot}$。

</details>

**思考与小练 2（机制辨析：为什么噪声预测网络 $\boldsymbol{\epsilon}_\theta(\mathbf{x}_t, t)$ 必须输入时间步 $t$）**：如果训练时去掉时间步条件输入 $t$，只把带噪图像 $\mathbf{x}_t$ 送给 U-Net（写成 $\boldsymbol{\epsilon}_\theta(\mathbf{x}_t)$），为什么会严重损害多步去噪性能？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：对比 $t = 995$（几乎纯噪声）和 $t = 5$（图像已成型仅含微弱颗粒）时网络所需的去噪尺度差异。

**完整解答**：

共享权重的同一个 U-Net 需要独自承担全部 $1000$ 个时间步的去噪任务：在 $t$ 接近 $T$ 的末期，输入几乎全是高斯白噪声，网络需要发挥先验生成全局轮廓；在 $t$ 接近 $1$ 的早期，输入信噪比极高，网络只需精细抹平微小高频噪点而不能篡改既有结构。输入时间步嵌入 $t$ 明确告知网络当前的信噪比尺度与所处阶段，使单一网络能自适应切换大尺度生成与细粒度修复行为。

**易错提醒**：逆向采样最后一步从 $t = 1$ 生成 $\mathbf{x}_0$ 时，随机噪声项 $\sigma_t \mathbf{z}$ 必须置零，避免在成图上重新引入噪点。

</details>

**思考与小练 3（架构串联：Stable Diffusion 相比像素级 DDPM 的三项关键升级）**：原始像素级 DDPM 生成一张 $512 \times 512 \times 3$ 图像显存消耗极大、耗时长且无法按自然语言描述控图。请说明 Stable Diffusion 结合了哪三项关键技术解决了这些问题？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：分别从空间压缩（VAE）、文本语义注入（CLIP + Cross-Attention）与跳步采样（DDIM）三个角度组织答案。

**完整解答**：

1. **VAE 隐空间压缩**：先用预训练自编码器将高分辨率像素图压缩 $8$ 倍至低维**隐空间（Latent Space，如 $64 \times 64 \times 4$）**，只在隐空间执行扩散加噪与 U-Net 去噪，最后经解码器还原图像，大幅降低计算量；
2. **CLIP 文本编码 + Cross-Attention 引导**：用预训练 **CLIP 文本编码器**提取提示词向量，在 U-Net 中通过交叉注意力层注入文本条件实现文生图控制；
3. **DDIM 等快速采样器**：采样阶段用确定性跳步求解器替代千步马尔可夫采样，将迭代步数缩减至 $20 \sim 30$ 步。

**易错提醒**：注意隐空间扩散训练时 VAE 编码器、解码器与 CLIP 文本编码器均保持冻结，只需训练隐空间内的条件 U-Net。

</details>
