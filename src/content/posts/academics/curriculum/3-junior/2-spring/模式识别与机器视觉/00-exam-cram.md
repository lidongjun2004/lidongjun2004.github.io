---
title: "速成 · 模式识别与机器视觉"
description: "一文贯通北航《模式识别与机器视觉》上下半场十三讲知识主线、跨章概念咬合对照、全书核心公式速查表与 2025–2026 春期末必考大题固定作答模板"
date: 2026-08-22
updated: 2026-12-03
tags: ["速成", "AI", "数学"]
---

北航大三春《模式识别与机器视觉》（闭卷期末占 $70\%$）由上下两个半场构成：上半场（第 1～6 讲）讲授**统计模式识别**，下半场（第 7～13 讲）讲授**深度学习与现代机器视觉**。

整门课围绕同一条技术演进链展开：**如何跨越从高维底层像素到高层语义概念之间的鸿沟？** 考前冲刺时，先用全局脉络把十三讲串成整体，再逐表过完跨章易混概念、全书核心公式与北航 2025–2026 春真题固定作答步骤。

---

## 一、全课十三讲因果主线鸟瞰

1. **概率已知时的理论天花板（第二讲 贝叶斯决策）**：已知先验 $P(\omega_i)$ 和类条件密度 $p(\mathbf{x} \mid \omega_i)$ 时，用贝叶斯公式反推后验 $P(\omega_i \mid \mathbf{x})$。代价对称选最大后验（最小错误率），代价不对称算条件风险选最小（最小风险）；多元正态下随协方差同异依次退化出欧氏距离超平面、马氏距离超平面与二次曲面。
2. **从有限样本恢复分布或分簇（第三讲 密度估计与第六讲 聚类）**：现实中密度未知，若带标签且知函数形式，用 **MLE**（把 $\theta$ 当未知确定常数最大化似然；高斯方差分母 $N$ 有偏需 $N-1$ 修正，均匀分布看边界单调性）或**贝叶斯估计**（把 $\theta$ 当随机变量求后验）；若样本无标签，用 **K-Means**（硬分配交替优化）或 **GMM + EM**（软分配混合高斯）自动聚类。
3. **绕开高维密度直接画界与降维（第一、四、五讲 判别函数、SVM 与 PCA/LDA）**：高维小样本下密度难估，改为直接求分界面：**感知机**迭代修正错分点但解不唯一；**SVM** 最大化几何间隔 $\frac{2}{\lVert\mathbf{w}\rVert}$，转拉格朗日对偶后由 **KKT 互补松弛**决定支持向量稀疏性，加**松弛变量 $\xi_n$ 与惩罚 $C$** 处理噪声，加**核技巧 $K(\mathbf{x}, \mathbf{z})$** 隐式升维处理非线性；或先用无监督 **PCA**（保最大方差/最小重构误差）与有监督 **LDA**（拉大类间压小类内）降维。
4. **端到端特征学习骨干（第七、八讲 神经网络、CNN、ViT 与 Swin）**：**CNN** 靠局部连接、权重共享与池化消除全连接参数爆炸，经 VGG 小核堆叠与 **ResNet 残差连接**克服深层退化；**Transformer** 靠缩放点积自注意力 $\operatorname{softmax}(\mathbf{Q}\mathbf{K}^{\mathsf{T}}/\sqrt{d_k})\mathbf{V}$ 全局并行建模；**ViT** 把图切成 $16 \times 16$ Patch 序列送入 Encoder（弱归纳偏置、依赖大数据）；**Swin Transformer** 引入 Patch Merging 多尺度金字塔与 **W-MSA / SW-MSA 移位窗口交替**将复杂度降回线性 $O(HW)$。
5. **像素级与实例级密集视觉任务（第九、十讲 图像分割与目标检测）**：
   - **分割**：区分语义/实例/全景分割与 **mIoU**，掌握 FCN、U-Net（通道拼接跳跃连接）、DeepLab（空洞卷积）、Mask R-CNN（RoI Align 双线性插值），以及基于三组件与 SA-1B 数据引擎实现零样本提示分割的 **SAM**；
   - **检测**：掌握 **IoU、NMS 与 mAP**；两阶段从 R-CNN 经 Fast R-CNN（共享卷积 + RoI Pooling）演进至 **Faster R-CNN（Anchor + RPN 取代 Selective Search）**；单阶段 **YOLO v1/v2** 划 $7 \times 7$ 网格直接回归；**DETR** 用 Object Queries 与匈牙利一对一匹配消除 NMS。
6. **深度生成与跨模态视觉大模型（第十一、十二、十三讲 GAN、Diffusion、CLIP 与 PEFT）**：
   - **生成模型**：**GAN** 双网极小极大博弈一步采样快，但流形不重叠时 JS 散度饱和易梯度消失与模式崩塌；**DDPM 扩散模型**分千步前向加噪与 U-Net 逆向预测噪声，训练稳定、质量与多样性优但采样慢（借 DDIM 与 Stable Diffusion 隐空间加速）；
   - **视觉大模型**：**对比学习（InfoNCE）**借数据增强无标注学表征；**CLIP** 在 4 亿图文对上对齐双塔空间实现开放词表 **Zero-Shot 分类**；下游适配采用冻结主干的 **PEFT（Prompt Tuning / Adapter / LoRA 零延迟低秩合并）**。

---

## 二、跨章高频易混概念一对一咬合表

| 对比组 | 前者核心要点 | 后者核心要点 | 考场一句话判据 |
| --- | --- | --- | --- |
| **监督 vs 无监督学习** | 样本带真实标签 $(\mathbf{x}_n, y_n)$（如 SVM、LDA、CNN） | 样本无标签只有 $\mathbf{x}_n$（如 K-Means、GMM、PCA） | 看训练阶段是否使用目标标签 $y$ |
| **最小错误率 vs 最小风险** | 选最大后验 $\arg\max_i P(\omega_i \mid \mathbf{x})$（0-1 损失特例） | 选最小条件风险 $\arg\min_i \sum_j \lambda_{ij}P(\omega_j \mid \mathbf{x})$ | 误判代价不对称必用最小风险，边界向低代价侧推移 |
| **MLE vs 贝叶斯参数估计** | 把参数 $\theta$ 看作**未知确定常数**，不设先验 | 把 $\theta$ 看作**随机变量**，设先验 $p(\theta)$ 求后验均值/分布 | 选择题问 MLE 中 $\theta$ 性质，必选“未知确定常数” |
| **PCA vs LDA（Fisher）** | **无监督**，最大化投影方差 $\mathbf{u}^{\mathsf{T}}\mathbf{S}\mathbf{u}$（保主要信息） | **有监督**，最大化 $\frac{\mathbf{w}^{\mathsf{T}}\mathbf{S}_b\mathbf{w}}{\mathbf{w}^{\mathsf{T}}\mathbf{S}_w\mathbf{w}}$（类间大类内小，至多 $C-1$ 维） | PCA 投影后不同类可能混叠；LDA 专为分类可分服务 |
| **K-Means vs GMM-EM** | 欧氏距离**硬分配** $r_{nk} \in \{0, 1\}$，默认同半径球形簇 | 后验概率**软分配** $\gamma(z_{nk}) \in [0, 1]$，可拟合倾斜椭球簇 | K-Means 是 GMM 在 $\boldsymbol{\Sigma}_k = \epsilon\mathbf{I}\ (\epsilon \to 0^+)$ 下的硬分配特例 |
| **CNN vs ViT vs Swin** | CNN 强归纳偏置（局部性 + 平移等变），小样本稳 | ViT 切 $16\times 16$ 全局注意力，弱先验吃大数据，$O(N^2)$ 单尺度 | Swin 靠 Patch Merging 金字塔 + **W-MSA/SW-MSA 交替**实现 $O(N)$ 多尺度 |
| **语义 vs 实例 vs 全景分割** | 语义：全像素标类别，**同类不分个体**（含背景） | 实例：**只管前景可数物体**，同类严格分个体 | 全景 $=$ 语义 $+$ 实例（全图每像素兼具语义类与实例 ID） |
| **RoI Pooling vs RoI Align** | 两次坐标四舍五入**取整量化**，引发像素错位 | 保留浮点坐标 + **双线性插值**采样，消除量化错位 | 实例分割像素级掩码依赖 RoI Align 精确对齐 |
| **Fast vs Faster vs YOLO vs DETR** | Fast 仍靠 CPU Selective Search；**Faster 用 RPN 提候选框**（两阶段，准而偏慢） | **YOLO** 划网格单次前向直接回归框与类（单阶段，快） | **DETR** 用 Object Queries + 匈牙利一对一匹配，省去 Anchor 与 NMS |
| **判别模型 vs 生成模型** | 学条件概率 $P(y \mid \mathbf{x})$ 或分类边界（SVM、逻辑回归、ResNet） | 学数据分布 $p(\mathbf{x})$ 并采样生成新样本（VAE、Flow、GAN、Diffusion） | 判别负责预测标签，生成负责合成样本 |
| **Adapter vs LoRA（PEFT）** | Transformer 层内**串联**瓶颈模块，**增加推理延迟** | 权重旁**并联**低秩乘积 $\Delta\mathbf{W} = \mathbf{B}\mathbf{A}$，合并回 $\mathbf{W}_0$ **零推理延迟** | 均冻结大模型主干训练 $<1\%$ 参数，LoRA 可重参数化合并 |

---

## 三、全书核心公式与判据速查手册

### 1. 上半场：统计模式识别核心公式表

| 模块 | 考点名称 | 核心公式与判据 |
| --- | --- | --- |
| **线性判别** | 点到超平面距离 / 感知机准则 | $r = \dfrac{\mathbf{w}^{\mathsf{T}}\mathbf{x} + w_0}{\lVert \mathbf{w} \rVert}$；感知机准则 $J_p(\mathbf{a}) = \sum_{\mathbf{y}\in\mathcal{Y}_k}(-\mathbf{a}^{\mathsf{T}}\mathbf{y})$，更新 $\mathbf{a} \leftarrow \mathbf{a} + \eta\sum_{\mathbf{y}\in\mathcal{Y}_k}\mathbf{y}$ |
| **贝叶斯决策** | 后验概率与似然比阈值 | $P(\omega_i \mid \mathbf{x}) = \dfrac{p(\mathbf{x} \mid \omega_i)P(\omega_i)}{\sum_j p(\mathbf{x} \mid \omega_j)P(\omega_j)}$；最小风险似然比 $\dfrac{p(\mathbf{x} \mid \omega_1)}{p(\mathbf{x} \mid \omega_2)} \gtrless \dfrac{P(\omega_2)}{P(\omega_1)}\cdot\dfrac{\lambda_{12}-\lambda_{22}}{\lambda_{21}-\lambda_{11}}$ |
| **贝叶斯决策** | 条件风险与多元正态判别函数 | $R(\alpha_i \mid \mathbf{x}) = \sum_{j=1}^c \lambda_{ij}P(\omega_j \mid \mathbf{x})$（取 $\min_i$）；正态 $g_i(\mathbf{x}) = -\tfrac{1}{2}(\mathbf{x}-\boldsymbol{\mu}_i)^{\mathsf{T}}\boldsymbol{\Sigma}_i^{-1}(\mathbf{x}-\boldsymbol{\mu}_i) - \tfrac{1}{2}\ln\lvert\boldsymbol{\Sigma}_i\rvert + \ln P(\omega_i)$（$\boldsymbol{\Sigma}_i=\sigma^2\mathbf{I}$ 欧氏超平面，$\boldsymbol{\Sigma}_i=\boldsymbol{\Sigma}$ 马氏超平面，$\boldsymbol{\Sigma}_i$ 不等二次曲面） |
| **密度估计** | 常考分布 MLE 汇总 | 正态 $\hat{\mu} = \bar{x},\; \hat{\sigma}_{\mathrm{MLE}}^2 = \frac{1}{N}\sum(x_k-\bar{x})^2$（**有偏**，$E[\hat{\sigma}^2]=\frac{N-1}{N}\sigma^2$，无偏 $s^2$ 分母为 $N-1$）；**指数 $\hat{\lambda} = \frac{1}{\bar{x}}$**；泊松 $\hat{\lambda} = \bar{x}$；伯努利 $\hat{p} = \frac{k}{N}$；**均匀 $U(0,\theta)$ 为 $\hat{\theta} = \max_k x_k$**（禁求导） |
| **SVM** | 硬间隔与软间隔原问题 | 硬：$\min_{\mathbf{w},b} \frac{1}{2}\lVert\mathbf{w}\rVert^2 \text{ s.t. } t_n(\mathbf{w}^{\mathsf{T}}\mathbf{x}_n+b)\ge 1$；软：$\min \frac{1}{2}\lVert\mathbf{w}\rVert^2 + C\sum_{n=1}^N \xi_n \text{ s.t. } t_n(\mathbf{w}^{\mathsf{T}}\mathbf{x}_n+b)\ge 1-\xi_n,\; \xi_n\ge 0$ |
| **SVM** | 对偶问题、KKT 与核技巧 | $\max_{\mathbf{a}} \sum_n a_n - \frac{1}{2}\sum_n\sum_m a_n a_m t_n t_m K(\mathbf{x}_n,\mathbf{x}_m)$，s.t. $0 \le a_n \le C$，$\sum_n a_n t_n = 0$；$\mathbf{w}^* = \sum_n a_n^* t_n \mathbf{x}_n$；支持向量 $a_n > 0$（$0 < a_n < C \Rightarrow \xi_n = 0$ 在边界；$a_n=C \Rightarrow \xi_n>0$ 越界） |
| **降维与聚类** | PCA / Fisher LDA / K-Means | PCA：$\mathbf{S}\mathbf{u}_i = \lambda_i\mathbf{u}_i$，失真度 $J = \sum_{i=M+1}^D \lambda_i$；LDA：$J_F(\mathbf{w}) = \dfrac{\mathbf{w}^{\mathsf{T}}\mathbf{S}_b\mathbf{w}}{\mathbf{w}^{\mathsf{T}}\mathbf{S}_w\mathbf{w}}$，最优方向 $\mathbf{w}^* \propto \mathbf{S}_w^{-1}(\mathbf{m}_1 - \mathbf{m}_2)$；K-Means：$J = \sum_n\sum_k r_{nk}\lVert\mathbf{x}_n-\boldsymbol{\mu}_k\rVert^2$，质心 $\boldsymbol{\mu}_k = \frac{\sum_n r_{nk}\mathbf{x}_n}{\sum_n r_{nk}}$ |

### 2. 下半场：深度机器视觉核心公式表

| 模块 | 考点名称 | 核心公式与维度算账 |
| --- | --- | --- |
| **CNN** | 输出尺寸、参数量、空洞与感受野 | $H_{\mathrm{out}} = \left\lfloor\dfrac{H + 2P - K}{S}\right\rfloor + 1$；参数量 $(K_h K_w C_{\mathrm{in}} + 1)C_{\mathrm{out}}$（池化参数为 $0$）；空洞等效核 $K' = K + (K-1)(D-1)$；感受野 $RF_l = RF_{l-1} + (K_l - 1)\prod_{i=1}^{l-1}S_i$ |
| **Transformer** | QKV 与缩放点积自注意力 | $\mathbf{Q}=\mathbf{X}\mathbf{W}_Q,\; \mathbf{K}=\mathbf{X}\mathbf{W}_K,\; \mathbf{V}=\mathbf{X}\mathbf{W}_V$；$\operatorname{Attention}(\mathbf{Q},\mathbf{K},\mathbf{V}) = \operatorname{softmax}\!\left(\dfrac{\mathbf{Q}\mathbf{K}^{\mathsf{T}}}{\sqrt{d_k}}\right)\mathbf{V}$（除以 $\sqrt{d_k}$ 防止点积过大推入 Softmax 梯度消失饱和区） |
| **ViT / Swin** | Token 数与窗口复杂度 | ViT：$N = \frac{H}{P}\times\frac{W}{P}$（$224/16 \Rightarrow 196$，加 `[CLS]` 共 **$197 \times 768$**）；Swin：$4\times 4$ 切块 + Patch Merging（空间减半通道翻倍），$\Omega(\text{W-MSA}) = 4hwC^2 + 2M^2hwC$（线性 $O(hw)$），加相对位置偏置 $+\mathbf{B}$ |
| **分割与检测** | IoU / Precision / Recall / YOLO | $\operatorname{IoU} = \dfrac{\lvert A \cap B \rvert}{\lvert A \cup B \rvert}$；$\text{Precision} = \dfrac{TP}{TP+FP}$（准），$\text{Recall} = \dfrac{TP}{TP+FN}$（全），AP 为单类 PR 面积，mAP 为各类均值；YOLO v1 输出 $S \times S \times (B\times 5 + C) = 7 \times 7 \times 30$，$\text{Conf} = \Pr(\text{Obj})\times\operatorname{IoU}$ |
| **GAN** | 极小极大目标与最优判别器 | $\min_G \max_D V = \mathbb{E}_{p_{\text{data}}}[\ln D(\mathbf{x})] + \mathbb{E}_{p_{\mathbf{z}}}[\ln(1-D(G(\mathbf{z})))]$；$D_G^*(\mathbf{x}) = \dfrac{p_{\text{data}}(\mathbf{x})}{p_{\text{data}}(\mathbf{x})+p_g(\mathbf{x})}$；化简 $C(G) = -\ln 4 + 2\operatorname{JSD}(p_{\text{data}} \parallel p_g)$，收敛时 $p_g=p_{\text{data}}, D^*=\frac{1}{2}$ |
| **Diffusion** | DDPM 前向单步、一步跳与损失 | $q(\mathbf{x}_t \mid \mathbf{x}_{t-1}) = \mathcal{N}(\sqrt{1-\beta_t}\mathbf{x}_{t-1}, \beta_t\mathbf{I})$；一步到位 $\mathbf{x}_t = \sqrt{\bar{\alpha}_t}\mathbf{x}_0 + \sqrt{1-\bar{\alpha}_t}\boldsymbol{\epsilon}$；噪声预测损失 $\mathcal{L}_{\text{simple}} = \mathbb{E}\bigl[\lVert \boldsymbol{\epsilon} - \boldsymbol{\epsilon}_\theta(\mathbf{x}_t, t) \rVert^2\bigr]$ |
| **大模型** | InfoNCE 与 LoRA 低秩更新 | $\mathcal{L}_{\text{InfoNCE}} = -\frac{1}{N}\sum_{i=1}^N \ln\dfrac{\exp(\mathbf{q}_i\cdot\mathbf{k}_i^+/\tau)}{\sum_{j=1}^N \exp(\mathbf{q}_i\cdot\mathbf{k}_j/\tau)}$；LoRA：$\mathbf{h} = \mathbf{W}_0\mathbf{x} + \frac{\alpha}{r}\mathbf{B}\mathbf{A}\mathbf{x}$（$\mathbf{B}\in\mathbb{R}^{d\times r}$ 零初始化，$\mathbf{A}\in\mathbb{R}^{r\times k}$ 随机初始化，参数量 $(d+k)r$） |

---

## 四、北航 2025–2026 春期末必考题型固定作答模板与避坑红线

### 1. 五大主观解答题考场采分清单

- **母题一：贝叶斯最小错误率 vs 最小风险与边界移动（2025 & 2026 连续考）**
  - 第 1 步写全概率与贝叶斯后验公式，点明最小错误率选最大后验；
  - 第 2 步写条件风险 $R(\alpha_i \mid \mathbf{x}) = \sum_j \lambda_{ij}P(\omega_j \mid \mathbf{x})$，点明选**最小**风险，且 **0-1 损失下最小风险等价退化为最小错误率**；
  - 第 3 步答边界移动方向：先验变大或漏判代价更高的那一类**扩大判决区域**，分界线向对立类别一侧推移。
- **母题二：SVM 原理、软间隔参数 $C$ 与支持向量性质（2025 & 2026 连续考）**
  - 第 1 步写硬间隔凸二次规划 $\min_{\mathbf{w},b}\frac{1}{2}\lVert\mathbf{w}\rVert^2 \text{ s.t. } t_n(\mathbf{w}^{\mathsf{T}}\mathbf{x}_n+b)\ge 1$；
  - 第 2 步写软间隔松弛变量 $\xi_n \ge 0$、约束 $\ge 1 - \xi_n$ 与惩罚项 $+ C\sum_n \xi_n$，解释 **$C$ 大重罚违规、间隔窄易过拟合；$C$ 小容忍违规、间隔宽泛化好**；
  - 第 3 步由 $\mathbf{w}^* = \sum_n a_n^* t_n \mathbf{x}_n$ 与 KKT 互补松弛指出：仅 $a_n^* > 0$ 的支持向量参与构成超平面，非支持向量 $a_n^* = 0$，**删掉全部非支持向量后最优分类面不变**。
- **母题三：目标检测单/两阶段对比、IoU 与 NMS 完整流程（2025 & 2026 连续考）**
  - 第 1 步对比两阶段（先由 RPN/SS 提候选框再分类回归，准确率高、速度相对慢）与单阶段（YOLO 直接在特征图密集回归框与类，速度快适合实时）；
  - 第 2 步写 $\operatorname{IoU} = \frac{\text{交集面积}}{\text{并集面积}}$（手算用 $A + B - A \cap B$ 做分母）；
  - 第 3 步按“**同类别框按置信度降序排 $\to$ 保留最高分框 $\to$ 删去与它 IoU 超过阈值的其余框 $\to$ 对剩余框重复直至为空**”叙述 NMS。
- **母题四：Self-Attention 公式、$\sqrt{d_k}$ 作用与 ViT 图像序列化流程（2025 & 2026 连续考）**
  - 第 1 步写 $\mathbf{Q}=\mathbf{X}\mathbf{W}_Q, \mathbf{K}=\mathbf{X}\mathbf{W}_K, \mathbf{V}=\mathbf{X}\mathbf{W}_V$ 与缩放点积注意力公式；
  - 第 2 步答 $\sqrt{d_k}$ 防止高维点积过大把 Softmax 推向梯度极小的饱和区导致**梯度消失**；
  - 第 3 步按“**切固定大小 Patch 展平 $\to$ 线性投影为 Token $\to$ 拼接可学习 `[CLS]` Token $\to$ 加位置编码 $\to$ 送入 Transformer Encoder $\to$ 取 `[CLS]` 输出经 MLP 头分类**”六步写清 ViT。
- **母题五：GAN 与 Diffusion 生成模型四维对比（2026 压轴原题）**
  - 先写相同点（均为从随机噪声生成样本的生成模型），再从**机制（对抗一步生成 vs 前向加噪+反向去噪多步迭代）、训练稳定性（不稳定易梯度消失 vs 稳定预测噪声）、采样速度（单步快 vs 多步慢）、质量与多样性（锐利但易模式崩塌缺多样性 vs 高质量高多样性）**逐条对比。

### 2. 考场十大高频错点排雷

1. 算完最小风险 $R(\alpha_1 \mid \mathbf{x})$ 和 $R(\alpha_2 \mid \mathbf{x})$ 误挑大的——**风险必须选最小（$\arg\min$）**。
2. 多元正态异协方差 $\boldsymbol{\Sigma}_1 \ne \boldsymbol{\Sigma}_2$ 时漏写行列式项 $-\frac{1}{2}\ln\lvert\boldsymbol{\Sigma}_i\rvert$。
3. 均匀分布 $U(0, \theta)$ 盲目求导——定义域含参不能求导，答案是 $\max_k x_k$；指数分布 $\lambda e^{-\lambda x}$ 的 MLE 是倒数 $\frac{1}{\bar{x}}$。
4. 正态分布 MLE 方差分母是 **$N$（有偏偏小）**，修正后的无偏样本方差 $s^2$ 分母才是 $N-1$。
5. **Fast R-CNN 仍用 Selective Search，Faster R-CNN 才有 RPN**，且 RPN 只做前景/背景二分类。
6. 算 IoU 误拿单框面积当并集；算检测 AP 时同一真值框的第二个重复框必须判为 **FP** 而非 TP。
7. YOLO v1 的 $7 \times 7 \times 30$ 中，$20$ 个类别概率是**每格共享 1 组**，而非每框一组。
8. CNN 空洞卷积膨胀率 $D=2$ 的 $3 \times 3$ 核等效视野为 $5 \times 5$，但**可学习参数仍是 $3 \times 3 = 9$ 个**（池化参数为 $0$）。
9. DDPM 一步采样公式是 **$\sqrt{\bar{\alpha}_t}\mathbf{x}_0 + \sqrt{1 - \bar{\alpha}_t}\boldsymbol{\epsilon}$**，两个系数均带平方根号。
10. LoRA 初始化必须**一个高斯随机初始化（$\mathbf{A}$）、一个全零初始化（$\mathbf{B}$）**，不可同时置零。

---

## 五、考前跨章节串联自测实战题

**跨章自测 1（第三讲 MLE + 第二讲 最小风险贝叶斯决策串联计算）**：某零件探伤系统中，合格品 $\omega_1$ 先验 $P(\omega_1) = 0.8$，次品 $\omega_2$ 先验 $P(\omega_2) = 0.2$。两类特征 $x \ge 0$ 均服从指数分布 $p(x \mid \omega_i) = \lambda_i e^{-\lambda_i x}\ (i=1,2)$。抽检 $4$ 件合格品测得样本 $\{1, 2, 2, 3\}$，抽检 $4$ 件次品测得样本 $\{0.5, 1, 1, 1.5\}$。（1）用最大似然估计分别求出 $\hat{\lambda}_1$ 与 $\hat{\lambda}_2$；（2）将估计值作为真实密度，设合格品误报损失 $\lambda_{21} = 1$，次品漏报损失 $\lambda_{12} = 8$，判对损失均为 $0$。测得新零件读数 $x = 2\ln 2$，分别求最小错误率判决与最小风险判决结果。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第（1）问用指数分布 MLE $\hat{\lambda} = 1 / \bar{x}$；第（2）问注意在 $x = 2\ln 2$ 处 $e^{-0.5 x} = 0.5$、$e^{-x} = 0.25$，全部化为精确分数。

**完整解答**：

1. **求两类 MLE 参数**：
   - $\bar{x}_1 = \frac{1 + 2 + 2 + 3}{4} = 2 \implies \hat{\lambda}_1 = \mathbf{0.5}$；
   - $\bar{x}_2 = \frac{0.5 + 1 + 1 + 1.5}{4} = 1 \implies \hat{\lambda}_2 = \mathbf{1.0}$。
2. **代入 $x = 2\ln 2$ 求后验概率**：
   - $p(x \mid \omega_1) = 0.5 e^{-\ln 2} = 0.25$，$p(x \mid \omega_2) = 1.0 e^{-2\ln 2} = 0.25$；
   - $p(x) = 0.25 \times 0.8 + 0.25 \times 0.2 = 0.25 \implies P(\omega_1 \mid x) = \mathbf{0.80},\; P(\omega_2 \mid x) = \mathbf{0.20}$。
3. **两套准则判决**：
   - **最小错误率**：$P(\omega_1 \mid x) = 0.80 > 0.20$，**判为合格品 $\omega_1$**；
   - **最小风险**（$\alpha_1$ 判合格，$\alpha_2$ 判次品）：$R(\alpha_1 \mid x) = 8 \times 0.20 = 1.60$，$R(\alpha_2 \mid x) = 1 \times 0.80 = 0.80$；因 $0.80 < 1.60$，**反转判为次品 $\omega_2$**。

**易错提醒**：漏检次品代价是误报的 $8$ 倍，最小风险准则主动收紧放行门槛保护高风险方向。

</details>

**跨章自测 2（第五讲 PCA/LDA + 第四讲 SVM 串联分析）**：给定二维空间上两类样本：正类（$t=+1$）为 $\mathbf{x}_1 = (2, 0)^{\mathsf{T}}, \mathbf{x}_2 = (2, 4)^{\mathsf{T}}$；负类（$t=-1$）为 $\mathbf{x}_3 = (0, 0)^{\mathsf{T}}, \mathbf{x}_4 = (0, 4)^{\mathsf{T}}$。（1）将 4 个点合并用无监督 PCA 降到 1 维，求协方差矩阵 $\mathbf{S}$ 与第一主成分 $\mathbf{u}_1$，判断降维后能否训练出线性可分 SVM；（2）直接在原二维空间训练硬间隔线性 SVM，求最优超平面方程、总间隔宽度，并说明若新增 100 个满足 $x_1 > 5$ 的正类样本后超平面是否改变。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先算总均值 $(1, 2)^{\mathsf{T}}$，比较水平方差 $1$ 与竖直方差 $4$；再到二维平面直接用几何对称性与 KKT 条件求解。

**完整解答**：

1. **无监督 PCA 降维后果**：总均值 $\bar{\mathbf{x}} = [1, 2]^{\mathsf{T}}$，总体协方差矩阵 $\mathbf{S} = \begin{pmatrix} 1 & 0 \\ 0 & 4 \end{pmatrix}$，最大特征值 $\lambda_1 = 4$ 对应第一主成分 $\mathbf{u}_1 = [0, 1]^{\mathsf{T}}$（竖直轴）。投影后正负两类均变为 $\{0, 4\}$ 完全重合，**线性不可分**（而有监督 LDA 会投影到水平轴 $[1, 0]^{\mathsf{T}}$ 完美分开）。
2. **原二维空间硬间隔 SVM**：正类在 $x_1=2$、负类在 $x_1=0$，最优超平面为竖直中垂线 **$x_1 - 1 = 0$**（$\mathbf{w}^* = [1, 0]^{\mathsf{T}}, b^* = -1$），总间隔宽度为 $\frac{2}{\lVert\mathbf{w}^*\rVert} = \mathbf{2}$。新增满足 $x_1 > 5$ 的正类样本均满足 $t_n y(\mathbf{x}_n) > 4 > 1$，属非支持向量（$a_n^* = 0$），**最优超平面与间隔完全不变**。

**易错提醒**：审题看清问的是单侧几何间隔 $1/\lVert\mathbf{w}^*\rVert = 1$ 还是两侧边界间的总间隔宽度 $2/\lVert\mathbf{w}^*\rVert = 2$。

</details>

**跨章自测 3（第七讲 CNN + 第十讲 目标检测全链路手算）**：某单阶段检测器输入为 $224 \times 224 \times 3$，骨干网总下采样倍率为 $32$，数据集含 $C = 10$ 类，每格预测 $B = 2$ 个框并共享一组类别概率。（1）写出网络输出三维张量尺寸；（2）某测试图含 **$2$ 个真实行人** $G_1 = [0, 0, 10, 10],\; G_2 = [50, 50, 60, 60]$，初筛后剩 $3$ 个行人预测框：$P_1 = [0, 0, 10, 10](0.95)$、$P_2 = [2, 0, 12, 10](0.85)$、$P_3 = [20, 20, 30, 30](0.70)$。对比未执行 NMS 与执行 $\theta_{\text{NMS}} = 0.5$ 的 NMS 后各自的 Precision 与 Recall（TP 判定门槛 IoU $\ge 0.5$）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：网格尺寸 $S = 224/32 = 7$；注意 $P_2$ 与 $G_1$ 的 $\operatorname{IoU} = \frac{80}{120} = \frac{2}{3} > 0.5$，在未跑 NMS 时因 $G_1$ 已被 $P_1$ 认领，$P_2$ 属于重复框应计为 FP。

**完整解答**：

1. **输出尺寸**：$S = 7$，每格通道 $2 \times 5 + 10 = 20$，输出形状为 **$7 \times 7 \times 20$**。
2. **NMS 前后指标对比**：
   - $\operatorname{IoU}(P_1, P_2) = \frac{8 \times 10}{100 + 100 - 80} = \frac{2}{3} \approx 0.667 > 0.5$；$P_3$ 与两真值框均不相交，$G_2$ 漏检；
   - **未执行 NMS**：$P_1$ 为 TP，$P_2$（重复框）为 FP，$P_3$ 为 FP $\implies TP=1, FP=2, FN=1 \implies \text{Precision} = \mathbf{33.3\%},\; \text{Recall} = \mathbf{50.0\%}$；
   - **执行 NMS 后**：$P_2$ 被 $P_1$ 抑制删除，保留 $\{P_1, P_3\}$ $\implies TP=1, FP=1, FN=1 \implies \text{Precision} = \mathbf{50.0\%},\; \text{Recall} = \mathbf{50.0\%}$（NMS 消除重复误检提升了精确率）。

**易错提醒**：评测 mAP 时，同一个 Ground Truth 最多只能产生 $1$ 个 TP，后续重叠预测框全部计入 FP。

</details>

**跨章自测 4（第八讲 ViT/Swin + 第十二讲 Diffusion + 第十三讲 CLIP/LoRA 综合问答）**：针对由 CLIP 文本引导、U-Net 隐空间 Diffusion 生成并挂载 LoRA 微调的视觉生成系统，简答：（1）自注意力为什么要除以 $\sqrt{d_k}$？（2）Swin Transformer 相比 ViT 的两大核心改进是什么？（3）Diffusion 前向与反向过程分别做什么、哪个需要网络学习？（4）写出 LoRA 的前向公式、初始化方式以及零推理延迟的原因。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：按各讲核心采分关键词分条作答。

**完整解答**：

1. **$\sqrt{d_k}$ 作用**：防止维度 $d_k$ 较大时点积方差过大，避免将 Softmax 推入极度尖锐的梯度消失饱和区。
2. **Swin 两大改进**：① **分层多尺度金字塔**（$4\times 4$ 切块配合 **Patch Merging** 使空间减半、通道翻倍）；② **移位窗口注意力**（局部 **W-MSA** 将复杂度从二次方降为线性 $O(HW)$，并与 **SW-MSA 成对交替**实现跨窗连接）。
3. **Diffusion 前反向过程**：前向过程按固定调度逐步加高斯噪声直至近似标准高斯噪声（无需学习）；反向过程从噪声逐步预测并去除噪声还原数据（由 U-Net 神经网络学习噪声预测器 $\boldsymbol{\epsilon}_\theta(\mathbf{x}_t, t)$）。
4. **LoRA 要点**：前向 $\mathbf{h} = \mathbf{W}_0\mathbf{x} + \frac{\alpha}{r}\mathbf{B}\mathbf{A}\mathbf{x}$（冻结 $\mathbf{W}_0$）；**$\mathbf{A}$ 高斯随机初始化、$\mathbf{B}$ 全零初始化**（起步 $\Delta\mathbf{W}=\mathbf{0}$ 且梯度非零）；因旁路纯线性无激活函数，推理前可合并 $\mathbf{W}' = \mathbf{W}_0 + \frac{\alpha}{r}\mathbf{B}\mathbf{A}$，零额外延迟。

**易错提醒**：答题时把缩写与核心机制配对写清，避免只写笼统结论。

</details>
