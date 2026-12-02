---
title: "第十一讲 · 复杂场景下的知识表示学习与推理"
description: "严格证明平移与双线性模型在一对多、对称、反对称、逆与复合关系上的表达能力边界，推演 TransH/R/D、ComplEx、RotatE、HAKE、R-GCN/CompGCN 与动态归纳推理"
date: 2026-06-25
updated: 2026-12-03
tags: ["AI"]
---

第十讲的 TransE 简洁高效，但放到真实复杂图谱上很快暴露出几个怎么调超参都绕不过去的**代数局限**：比如同一个国家底下有几百座城市，TransE 学完会把“北京”、“上海”、“广州”三个城市的向量往同一个点上挤；遇到“同学”、“配偶”这种对称关系，TransE 学出来的关系向量又会退化成零向量。

这一讲模型变体众多（也是期末选择与简答题的高频区，如 2026 春选择题第 14、16 题）。不用死记二十几个缩写的流水账——只要先亲手做一遍**两行代数证明**，看清基础模型到底在什么关系特性上卡了壳，后面所有 TransH / TransR / TransD、ComplEx、RotatE、HAKE 以及图神经网络 R-GCN / CompGCN 的设计动机就全串起来了。

---

## 一、关系的三大核心特性与基础模型的代数局限证明

### 1.1 知识图谱中的三组复杂关系特性

课程将关系的复杂性拆解为三个维度（“**4 类映射基数 + 4 类代数模式 + 1 类层次结构**”）：

1. **四类复杂映射基数（Mapping Properties）**：
   - **1-1（一对一）**：`(北京, 首都属于, 中国)`；
   - **1-N（一对多）**：`(中国, 拥有城市, 北京 / 上海 / 广州)`（头固定，尾不唯一）；
   - **N-1（多对一）**：`(鲁迅 / 巴金, 出生于国家, 中国)`（尾固定，头不唯一）；
   - **N-N（多对多）**：`(C罗 / 本泽马, 曾效力于, 皇马 / 尤文图斯)`。
2. **四类代数关系模式（Relation Patterns，期末高频考点）**：
   - **对称关系（Symmetry）**：$\forall x, y,\ r(x, y) \Rightarrow r(y, x)$，例如 `配偶`、`朋友`、`接壤`；
   - **反对称关系（Antisymmetry）**：$\forall x, y,\ r(x, y) \Rightarrow \neg r(y, x)$（当 $x \neq y$），例如 `父亲`、`老师`、`上级`；
   - **逆关系（Inversion）**：$\forall x, y,\ r_1(x, y) \Leftrightarrow r_2(y, x)$，例如 `导师` $\leftrightarrow$ `学生`、`执教` $\leftrightarrow$ `主教练是`；
   - **复合 / 组合关系（Composition）**：$\forall x, y, z,\ r_1(x, y) \land r_2(y, z) \Rightarrow r_3(x, z)$，例如 `母亲 + 配偶 = 父亲`、`出生于城市 + 所属国 = 国籍`。
3. **语义层次树结构（Hierarchy）**：自顶向下呈指数分叉的概念或行政区划树，如 `中国 → 广西壮族自治区 → 桂林市`。

### 1.2 两行代数看穿 TransE 与 DistMult 为什么受限（核心证明）

我们直接用理想零误差条件写出方程，核查 **TransE**（$\mathbf{h} + \mathbf{r} = \mathbf{t}$）和对角双线性模型 **DistMult**（$f_r(h, t) = \mathbf{h}^\top \text{diag}(\mathbf{r}) \mathbf{t} = \sum_{i=1}^d h_i r_i t_i$）各自卡在哪里：

- **局限 1：TransE 难以处理 1-N / N-1 / N-N 复杂映射**
  设 $r = \texttt{拥有城市}$（1-N），同时成立 $(h, r, t_1)$ 与 $(h, r, t_2)$（如 $t_1=\text{北京}, t_2=\text{上海}$）。若两者都逼近零误差：

  $$
  \begin{cases} \mathbf{h} + \mathbf{r} = \mathbf{t}_1 \\ \mathbf{h} + \mathbf{r} = \mathbf{t}_2 \end{cases} \implies \mathbf{t}_1 = \mathbf{t}_2 \quad (\text{北京和上海被迫坍缩成同一个向量})
  $$

  同理，N-1 关系会逼迫不同头实体 $\mathbf{h}_1 = \mathbf{h}_2$。原因在于同一个实体在不同关系下只有唯一一个固定表示。
- **局限 2：TransE 无法建模非平凡对称关系（2026 春选择题第 16 题考点）**
  设 $r = \texttt{配偶}$ 为对称关系，同时成立 $(h, r, t)$ 与 $(t, r, h)$（且 $h \neq t$）。两式联立相加：

  $$
  \begin{cases} \mathbf{h} + \mathbf{r} = \mathbf{t} \\ \mathbf{t} + \mathbf{r} = \mathbf{h} \end{cases} \implies (\mathbf{h} + \mathbf{t}) + 2\mathbf{r} = (\mathbf{t} + \mathbf{h}) \implies \mathbf{r} = \mathbf{0} \ \text{且} \ \mathbf{h} = \mathbf{t}
  $$

  关系向量退化为零向量，两个不同实体也被压成同一点。（注：TransE 可以建模**反对称** $\mathbf{r} \neq \mathbf{0}$、**逆关系** $\mathbf{r}_2 = -\mathbf{r}_1$ 和**复合关系** $\mathbf{r}_3 = \mathbf{r}_1 + \mathbf{r}_2$。）
- **局限 3：DistMult 天生无法建模反对称关系**
  因为实数标量乘法满足**交换律（$h_i t_i = t_i h_i$）**，对任意 $h, t$ 恒有：

  $$
  f_r(h, t) = \sum_{i=1}^{d} h_i \, r_i \, t_i = \sum_{i=1}^{d} t_i \, r_i \, h_i \equiv f_r(t, h)
  $$

  只要 `(牛老师, 指导学生, 小李)` 得高分，反过来的 `(小李, 指导学生, 牛老师)` 必定获得完全相同的分数，所有关系在 DistMult 中都被强行对称化了。

---

## 二、攻克 1-N/N-1/N-N：关系感知映射族（TransH $\to$ TransR $\to$ TransD）

既然 TransE 在 1-N 上受限是因为实体缺乏按当前关系过滤无关特征的自由度，改进思路就是：**先让实体经过一个与关系 $r$ 绑定的投影算子变成关系特定向量 $(\mathbf{h}_\perp, \mathbf{t}_\perp)$，再执行平移 $\mathbf{h}_\perp + \mathbf{r} \approx \mathbf{t}_\perp$**。

### 2.1 TransH（AAAI 2014）：每个关系一张超平面（2026 春选择题第 14 题原题）

**TransH** 为每个关系 $r$ 配备两个向量：超平面**单位法向量 $\mathbf{w}_r$**（满足 $\lVert \mathbf{w}_r \rVert_2 = 1$）和位于该超平面内的平移向量 $\mathbf{d}_r$（满足正交约束 $\mathbf{w}_r^\top \mathbf{d}_r \approx 0$）。平移前，先把 $\mathbf{h}$ 和 $\mathbf{t}$ 正交投影到关系 $r$ 的超平面上：

![TransH 将实体投影到关系超平面后再平移](/images/knowledge-graph/transh-projection.png)

$$
\mathbf{h}_\perp = \mathbf{h} - (\mathbf{w}_r^\top \mathbf{h})\mathbf{w}_r, \qquad \mathbf{t}_\perp = \mathbf{t} - (\mathbf{w}_r^\top \mathbf{t})\mathbf{w}_r, \qquad E(h, r, t) = \lVert \mathbf{h}_\perp + \mathbf{d}_r - \mathbf{t}_\perp \rVert_2^2
$$

**用二维数字看清它怎么解决 1-N 关系**：设 $\mathbf{t}_1(\text{北京}) = [3, \mathbf{1}]^\top$，$\mathbf{t}_2(\text{上海}) = [3, \mathbf{9}]^\top$（两个实体原向量并不相等）。只要关系 `拥有城市` 将超平面法向量学成 $\mathbf{w}_r = [0, 1]^\top$：

- 北京投影后：$\mathbf{t}_{1\perp} = [3, 1]^\top - (1 \times [0, 1]^\top) = [3, 0]^\top$；
- 上海投影后：$\mathbf{t}_{2\perp} = [3, 9]^\top - (9 \times [0, 1]^\top) = [3, 0]^\top$。
$\mathbf{t}_1 \neq \mathbf{t}_2$ 在原空间保留了各自的独有特征，但在 `拥有城市` 超平面上投影到了同一点 $[3, 0]^\top$，从而同时匹配 $\mathbf{h}_\perp(\text{中国}) + \mathbf{d}_r$。

### 2.2 TransR $\to$ STransE $\to$ TransD：从跨空间矩阵投影到动态外积降参

后续变体沿着“分离实体与关系空间 $\to$ 降低矩阵参数量”继续演进：

| 模型名称 | 投影公式与打分核心 | 单关系参数量 | 核心改进与局限 |
| --- | --- | --- | --- |
| **TransH** | $\mathbf{h}_\perp = \mathbf{h} - \mathbf{w}_r^\top\mathbf{h}\mathbf{w}_r \in \mathbb{R}^d$ | $2d$ | 轻量解决 1-N，但实体与关系仍处同一空间 |
| **TransR**（AAAI 2015） | $\mathbf{h}_r = \mathbf{M}_r \mathbf{h},\ \mathbf{t}_r = \mathbf{M}_r \mathbf{t} \in \mathbb{R}^k$（$\mathbf{M}_r \in \mathbb{R}^{k \times d}$） | $kd + k$ | 分离实体空间 $\mathbb{R}^d$ 与关系空间 $\mathbb{R}^k$；但满矩阵参数多且头尾共用 $\mathbf{M}_r$ |
| **STransE** | $\mathbf{h}_r = \mathbf{M}_r^{(1)} \mathbf{h},\ \mathbf{t}_r = \mathbf{M}_r^{(2)} \mathbf{t}$ | $2kd + k$ | 头尾实体分别投影，表达更灵活但参数翻倍 |
| **TransD**（ACL 2015，**重点公式**） | $\mathbf{M}_{rh} = \mathbf{r}_p \mathbf{h}_p^\top + \mathbf{I},\quad \mathbf{M}_{rt} = \mathbf{r}_p \mathbf{t}_p^\top + \mathbf{I}$ | $2k$（每实体另加 $d$） | 用投影向量的**外积 + 单位阵**动态合成同时依赖实体与关系的稀疏投影矩阵，$\mathbf{M}_{rh}\mathbf{h} = (\mathbf{h}_p^\top \mathbf{h})\mathbf{r}_p + \mathbf{h}$ 无需矩阵乘法 |
| **TransF / TransA / PairRE** | TransF 放松为同向内积；TransA 引入马氏距离；**PairRE**：$\lVert \mathbf{h} \circ \mathbf{r}_h - \mathbf{t} \circ \mathbf{r}_t \rVert$ | $2d$（PairRE） | PairRE 用成对关系向量分别缩放头尾，实数域内兼顾 1-N 与 4 种关系模式（扩展有加平移项的 **TripleRE / TranS**） |

---

## 三、覆盖四大代数关系模式：从复数共轭 ComplEx 到复平面旋转 RotatE

实数平移（TransE）处理不好**对称**，实数对角内积（DistMult）处理不好**反对称**。为了同时覆盖对称、反对称、逆关系与复合关系，两条路线共同引入了**复数空间 $\mathbb{C}^d$**。

### 3.1 改进语义匹配族：ComplEx（ICML 2016）用复数共轭打破交换律

**ComplEx** 把实体和关系表示为复数向量 $\mathbf{h}, \mathbf{r}, \mathbf{t} \in \mathbb{C}^d$（$\mathbf{h} = \mathbf{h}_{\text{re}} + \mathrm{i}\mathbf{h}_{\text{im}}$），在计算三线性内积时对**尾实体取复共轭 $\bar{\mathbf{t}} = \mathbf{t}_{\text{re}} - \mathrm{i}\mathbf{t}_{\text{im}}$**，最后取实部打分：

$$
\begin{aligned}
f_r(h, t) &= \text{Re}\big(\langle \mathbf{h}, \mathbf{r}, \bar{\mathbf{t}} \rangle\big) = \text{Re}\left(\sum_{k=1}^{d} h_k \, r_k \, \bar{t}_k\right) \\
&= \langle \mathbf{r}_{\text{re}}, \mathbf{h}_{\text{re}}, \mathbf{t}_{\text{re}} \rangle + \langle \mathbf{r}_{\text{re}}, \mathbf{h}_{\text{im}}, \mathbf{t}_{\text{im}} \rangle + \underbrace{\langle \mathbf{r}_{\text{im}}, \mathbf{h}_{\text{re}}, \mathbf{t}_{\text{im}} \rangle - \langle \mathbf{r}_{\text{im}}, \mathbf{h}_{\text{im}}, \mathbf{t}_{\text{re}} \rangle}_{\text{调换 } h \leftrightarrow t \text{ 时变号的反对称交叉项}}
\end{aligned}
$$

- 当关系 $r$ 为**对称关系**时，令虚部 $\mathbf{r}_{\text{im}} = \mathbf{0}$，后两项归零，恢复对称性 $f_r(h, t) = f_r(t, h)$；
- 当关系 $r$ 为**反对称关系**时，令实部 $\mathbf{r}_{\text{re}} = \mathbf{0}$，调换头尾立即变反号 $f_r(t, h) = -f_r(h, t)$；
- 取共轭关系 $\bar{\mathbf{r}}$ 即自然表达**逆关系** $f_{\bar{r}}(t, h) = f_r(h, t)$。但由于双线性内积不建立点对点的几何双射，ComplEx（以及采用循环相关的 **HolE**、双嵌入逆关系的 **SimplE**）仍**难以精确建模复合关系**。

### 3.2 旋转操作族代表：RotatE（ICLR 2019）同时建模四大关系模式（必考证明）

基于欧拉公式 $e^{\mathrm{i}\theta} = \cos\theta + \mathrm{i}\sin\theta$，**RotatE**（**2026 春期末选择题第 16 题答案**）将 $\mathbf{h}, \mathbf{t} \in \mathbb{C}^d$ 嵌入复数空间，并将关系 $\mathbf{r} \in \mathbb{C}^d$ 的**每一维复分量约束为单位模长 $\lvert r_k \rvert = 1$**（即 $r_k = e^{\mathrm{i}\theta_{r, k}}$，对应复平面逆时针旋转角 $\theta_{r, k} \in (-\pi, \pi]$），定义逐元素复数乘法旋转打分：

$$
E(h, r, t) = \lVert \mathbf{h} \circ \mathbf{r} - \mathbf{t} \rVert
$$

下面给出 **RotatE 同时建模全部 4 种关系模式的相位充要条件证明**：

1. **对称关系（Symmetry）**：$\mathbf{t} = \mathbf{h} \circ \mathbf{r} \land \mathbf{h} = \mathbf{t} \circ \mathbf{r} \implies r_k^2 = e^{\mathrm{i} 2\theta_{r, k}} = 1 \iff \mathbf{\theta_{r, k} = 0 \text{ 或 } \pi}$（即 $r_k = \pm 1$，旋转 $180^\circ$ 再转 $180^\circ$ 回到原点，且 $\mathbf{t} = -\mathbf{h} \neq \mathbf{h}$ 不坍缩）；
2. **反对称关系（Antisymmetry）**：$\mathbf{t} = \mathbf{h} \circ \mathbf{r} \Rightarrow \mathbf{t} \circ \mathbf{r} \neq \mathbf{h} \iff \mathbf{\theta_{r, k} \neq 0 \text{ 且 } \theta_{r, k} \neq \pi}$；
3. **逆关系（Inversion）**：$\mathbf{t} = \mathbf{h} \circ \mathbf{r}_1 \Leftrightarrow \mathbf{h} = \mathbf{t} \circ \mathbf{r}_2 \iff \mathbf{r}_2 = \bar{\mathbf{r}}_1 \iff \mathbf{\theta_{r_2, k} = -\theta_{r_1, k}}$；
4. **复合关系（Composition）**：$\mathbf{y} = \mathbf{x} \circ \mathbf{r}_1 \land \mathbf{z} = \mathbf{y} \circ \mathbf{r}_2 \Rightarrow \mathbf{z} = \mathbf{x} \circ \mathbf{r}_3 \iff \mathbf{r}_3 = \mathbf{r}_1 \circ \mathbf{r}_2 \iff \mathbf{\theta_{r_3, k} = (\theta_{r_1, k} + \theta_{r_2, k}) \bmod 2\pi}$。

（后续 **QuatE** 进一步拓展至四元数空间实现双平面更稳定的哈密顿乘法旋转；**DualE** 引入对偶四元数同时统一旋转与平移。）

### 3.3 特定几何空间与层次树建模（KG2E / ManifoldE / TorusE / Poincaré / HAKE）

课件专门梳理了五种特殊表示空间模型：

- **KG2E（多维高斯空间）**：将实体与关系表示为高斯分布 $\mathcal{N}(\boldsymbol{\mu}, \boldsymbol{\Sigma})$，均值表中心，协方差表**语义不确定度**，用 KL 散度打分；
- **ManifoldE（流形） & TorusE（紧李群环）**：ManifoldE 将点匹配松弛为球面流形距离 $\lVert \mathbf{h}+\mathbf{r}-\mathbf{t} \rVert^2 = D_r^2$ 容纳 1-N 多尾实体；TorusE 在紧李群环面上做模平移；
- **Poincaré（双曲庞加莱球）**：利用负曲率双曲空间靠近球壳边缘体积指数膨胀的特性，**球心附近放高层抽象概念，边缘放底层具体实例**，适合纯上下位分类树（如 WordNet）；
- **HAKE（极坐标系层次感知嵌入，AAAI 2020）**：针对树状层级 + 同层多关系共存场景，采用极坐标 $(\rho, \phi)$：

  ![HAKE 用模长表达层级、用相角表达同层语义](/images/knowledge-graph/hake-polar-space.png)

  - **模长 $\rho$**（$\mathbf{h}_m \circ \mathbf{r}_m \approx \mathbf{t}_m$）建模**纵向概念层次深度**；
  - **相角 $\phi$**（$(\boldsymbol{\phi}_h + \boldsymbol{\phi}_r) \bmod 2\pi \approx \boldsymbol{\phi}_t$）建模**同一层级内的横向语义区分**。

把五大代表模型的关系建模能力汇总成速查表：

| 模型 | 评分函数 $f_r(h, t)$（越高越合理） | 对称 | 反对称 | 逆关系 | 复合关系 | 1-N 复杂映射 |
| --- | --- | :---: | :---: | :---: | :---: | :---: |
| **TransE** | $-\lVert \mathbf{h} + \mathbf{r} - \mathbf{t} \rVert$ | $\times$ | $\checkmark$ | $\checkmark$ | $\checkmark$ | $\times$ |
| **TransH / TransR** | $-\lVert \mathbf{h}_\perp + \mathbf{r} - \mathbf{t}_\perp \rVert$ | $\checkmark$ | $\checkmark$ | $\checkmark$ | $\times$ | $\checkmark$ |
| **DistMult** | $\langle \mathbf{h}, \mathbf{r}, \mathbf{t} \rangle$ | $\checkmark$ | $\times$ | $\times$ | $\times$ | $\checkmark$（弱） |
| **ComplEx** | $\text{Re}(\langle \mathbf{h}, \mathbf{r}, \bar{\mathbf{t}} \rangle)$ | $\checkmark$ | $\checkmark$ | $\checkmark$ | $\times$ | $\checkmark$ |
| **RotatE** | $-\lVert \mathbf{h} \circ \mathbf{r} - \mathbf{t} \rVert \ (\lvert r_i \rvert=1)$ | $\checkmark$ | $\checkmark$ | $\checkmark$ | $\checkmark$ | $\checkmark$（局部） |

---

## 四、高阶图神经网络推理（R-GCN / CompGCN）与动态归纳前沿

### 4.1 R-GCN 与 CompGCN：聚合多跳异构邻域消息

前面的浅层 KGE 每次只取 $(h, t)$ 两个独立向量算分，未显式编码局部多跳邻域拓扑。**R-GCN（Relational GCN，ESWC 2018）** 设计了按关系类型分组的消息传递公式：

$$
\mathbf{h}_i^{(l+1)} = \sigma \left( \sum_{r \in \mathcal{R}} \sum_{j \in \mathcal{N}_i^r} \frac{1}{c_{i, r}} \mathbf{W}_r^{(l)} \mathbf{h}_j^{(l)} + \mathbf{W}_0^{(l)} \mathbf{h}_i^{(l)} \right)
$$

其中 $\mathcal{N}_i^r$ 为节点 $i$ 在关系 $r$ 下的邻居集，$c_{i, r} = \lvert \mathcal{N}_i^r \rvert$ 为度数归一化常数；为避免上千种关系各自维护满矩阵 $\mathbf{W}_r^{(l)}$ 导致参数爆炸与低频关系过拟合，R-GCN 引入**基分解（Basis Decomposition）** $\mathbf{W}_r^{(l)} = \sum_{b=1}^B a_{rb}^{(l)} \mathbf{V}_b^{(l)}$ 共享基底矩阵。

**CompGCN（ICLR 2020）** 更进一步，直接将邻居实体向量 $\mathbf{h}_j$ 与关系嵌入向量 $\mathbf{z}_r$ 通过组合算子 $\phi(\mathbf{h}_j, \mathbf{z}_r)$（如平移减法 $\mathbf{h}_j - \mathbf{z}_r$、乘法 $\mathbf{h}_j \circ \mathbf{z}_r$ 或循环相关）联合进消息传递，并按层同步更新关系表征：

```python
# CompGCN 单层基于平移组合算子 φ(e, r) = e - r 的消息聚合核心逻辑
def compgcn_step(x, edge_index, edge_type, rel_emb, W_dir, W_self, W_rel):
    src, dst = edge_index                                  # 有向边起点与终点索引 (E,)
    msg = (x[src] - rel_emb[edge_type]) @ W_dir.T          # 实体与关系组合变换 φ(h_j, z_r)
    agg = torch.zeros_like(x).index_add_(0, dst, msg)      # 汇聚到目标节点 i
    deg = torch.bincount(dst, minlength=x.size(0)).clamp(min=1).unsqueeze(1)
    x_next = torch.relu(agg / deg + x @ W_self.T)          # 归一化邻居消息 + 自环保留
    rel_next = rel_emb @ W_rel.T                           # 同步更新关系嵌入向量
    return x_next, rel_next
```

### 4.2 动态时序、低资源与归纳式（Inductive）知识图谱推理

1. **动态增量式 KGE**：针对图谱实体与边动态增删的场景，局部更新受影响子图嵌入以避免全量重训；
2. **时序知识图谱推理（Temporal KGR）**：在四元组 $(h, r, t, \tau)$ 上建模时间动态，包括融入时间嵌入的插值补全与学习历史事件演化的未来事件外推预测；
3. **低资源少样本关系推理**：利用度量学习或元学习（如 **MetaR**）在仅有几个支持样本的新关系上快速泛化；
4. **归纳式知识图谱推理（Inductive KGR vs 直推式 Transductive）**：传统 TransE/RotatE 属于**直推式**（测试实体必须在训练集中出现过）；而在**归纳式推理**中，测试图包含训练阶段从未见过的全新实体（仅共享关系类型），代表方法 **GraIL** 通过提取目标节点对周围的局部封闭子图拓扑结构与最短距离位置编码，不依赖实体 ID 查表即可实现跨图零样本推理。

---

**思考与小练 1（TransH 正交投影手算）**：设在三维空间 $\mathbb{R}^3$ 中，关系 $r$ 的超平面**单位法向量**为 $\mathbf{w}_r = [\frac{3}{5},\ \frac{4}{5},\ 0]^\top$（满足 $\lVert \mathbf{w}_r \rVert_2 = 1$），超平面内平移向量为 $\mathbf{d}_r = [-\frac{4}{5},\ \frac{3}{5},\ 1]^\top$。已知头实体 $\mathbf{h} = [5,\ 0,\ 2]^\top$，尾实体 $\mathbf{t} = [\frac{12}{5},\ -\frac{9}{5},\ 3]^\top$。请按 TransH 投影公式一步步算出 $\mathbf{h}_\perp$、$\mathbf{t}_\perp$ 以及平方距离能量 $E(h, r, t) = \lVert \mathbf{h}_\perp + \mathbf{d}_r - \mathbf{t}_\perp \rVert_2^2$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先算内积标量 $\mathbf{w}_r^\top \mathbf{h}$ 和 $\mathbf{w}_r^\top \mathbf{t}$，分别从原向量减去 $(\mathbf{w}_r^\top \mathbf{e})\mathbf{w}_r$ 得到超平面投影，再求平移残差模长平方。

**完整解答**：

1. **计算头实体投影 $\mathbf{h}_\perp$**：
   $\mathbf{w}_r^\top \mathbf{h} = \frac{3}{5} \times 5 + \frac{4}{5} \times 0 + 0 = 3$，故：

   $$
   \mathbf{h}_\perp = \begin{bmatrix} 5 \\ 0 \\ 2 \end{bmatrix} - 3 \begin{bmatrix} 3/5 \\ 4/5 \\ 0 \end{bmatrix} = \begin{bmatrix} 16/5 \\ -12/5 \\ 2 \end{bmatrix}
   $$

2. **计算尾实体投影 $\mathbf{t}_\perp$**：
   $\mathbf{w}_r^\top \mathbf{t} = \frac{3}{5} \times \frac{12}{5} + \frac{4}{5} \times \left(-\frac{9}{5}\right) + 0 = \frac{36 - 36}{25} = 0$（说明 $\mathbf{t}$ 已经恰好躺在该超平面上），故 $\mathbf{t}_\perp = [\frac{12}{5},\ -\frac{9}{5},\ 3]^\top$。
3. **计算平移残差与能量**：

   $$
   \mathbf{h}_\perp + \mathbf{d}_r = \begin{bmatrix} 16/5 - 4/5 \\ -12/5 + 3/5 \\ 2 + 1 \end{bmatrix} = \begin{bmatrix} 12/5 \\ -9/5 \\ 3 \end{bmatrix} = \mathbf{t}_\perp \implies E(h, r, t) = \lVert \mathbf{0} \rVert_2^2 = \mathbf{0}
   $$

**易错提醒**：使用 $\mathbf{h}_\perp = \mathbf{h} - (\mathbf{w}_r^\top \mathbf{h})\mathbf{w}_r$ 前必须确认 $\lVert \mathbf{w}_r \rVert_2 = 1$；若给定非单位法向量 $\mathbf{n}_r$，需除以 $\lVert \mathbf{n}_r \rVert_2^2$。

</details>

**思考与小练 2（RotatE 相位角手算与关系模式推导）**：在 1 维复平面 $\mathbb{C}^1$ 上的 RotatE 模型中，设头实体 `张三` 表示为复数 $h = 2 e^{\mathrm{i} \frac{\pi}{6}} = \sqrt{3} + \mathrm{i}$。

1. 已知关系 $r_1 = \texttt{同桌}$ 是**对称关系**（且两人不是同一人，即 $t \neq h$），请问 $r_1$ 的旋转角 $\theta_{r_1}$ 应取多少弧度？此时同桌 `李四` 的复数向量 $t = h \cdot r_1$ 等于多少？
2. 已知关系 $r_2 = \texttt{母亲}$（相位角 $\theta_{r_2} = \frac{\pi}{3}$），关系 $r_3 = \texttt{兄弟}$（相位角 $\theta_{r_3} = \frac{\pi}{2}$），且存在复合规则 `舅舅(X, Z) ← 母亲(X, Y) ∧ 兄弟(Y, Z)`。请问复合关系 $r_4 = \texttt{舅舅}$ 的旋转角 $\theta_{r_4}$ 是多少？它是对称关系还是反对称关系？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：对称且头尾不重合对应半周旋转 $\theta = \pi$（乘以 $e^{\mathrm{i}\pi} = -1$）；复合关系直接将两段旋转相位角相加。

**完整解答**：

1. **对称关系相位与尾实体计算**：
   对称要求 $e^{\mathrm{i} 2\theta_{r_1}} = 1 \implies \theta_{r_1} \in \{0, \pi\}$；因 $t \neq h$ 排除 $\theta = 0$，故必取 **$\theta_{r_1} = \pi$**（$r_1 = -1$），`李四` 的复数表示为 $t = (\sqrt{3} + \mathrm{i})(-1) = -\sqrt{3} - \mathrm{i}$。
2. **复合关系 `舅舅` 的相位角与反对称性**：
   $\theta_{r_4} = \theta_{r_2} + \theta_{r_3} = \frac{\pi}{3} + \frac{\pi}{2} = \mathbf{\frac{5\pi}{6}}$。因 $\frac{5\pi}{6} \notin \{0, \pi\}$，故 `舅舅` 表现为严格的**反对称关系**。

**易错提醒**：牢记 RotatE 四种模式的相位口诀——转 $0/\pi$ 对称，非 $0/\pi$ 反对称，取负角 $-\theta$ 互逆，角度相加复合。

</details>

**思考与小练 3（TransR vs TransD 参数量定量对比）**：设一个知识图谱包含 $\lvert E \rvert = 100{,}000$ 个实体、$\lvert R \rvert = 2{,}000$ 种关系，设实体嵌入维度 $d = 200$，关系嵌入维度 $k = 200$。请分别计算 **TransR** 与 **TransD** 的总可训练参数量，对比两者的显存开销。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：TransR 给每个关系额外配一张 $k \times d$ 矩阵；TransD 给每个实体和每个关系各配 2 个向量（语义向量 + 投影向量），无矩阵参数。

**完整解答**：

1. **TransR 总参数量**：
   $\lvert E \rvert d + \lvert R \rvert k + \lvert R \rvert (kd) = 100{,}000 \times 200 + 2{,}000 \times 200 + 2{,}000 \times 40{,}000 = 20.0\text{M} + 0.4\text{M} + 80.0\text{M} = \mathbf{100.4\text{M}}$。
2. **TransD 总参数量**：
   $2\lvert E \rvert d + 2\lvert R \rvert k = 2 \times 20.0\text{M} + 2 \times 0.4\text{M} = \mathbf{40.8\text{M}}$。
   TransD 将关系侧参数从 $80.4\text{M}$ 降至 $0.8\text{M}$（缩减为原来的 $1/100$），同时支持头尾异构动态投影。

**易错提醒**：默写 TransD 动态投影矩阵公式 $\mathbf{M}_{rh} = \mathbf{r}_p \mathbf{h}_p^\top + \mathbf{I}$ 时不要漏掉单位阵 $+\mathbf{I}$。

</details>

**思考与小练 4（空间几何与归纳式选型）**：针对下面三个建模需求，请各挑出最契合的一个模型并说明理由：

1. 将 50 万个呈严格树状分叉的生物分类学上下位概念低失真嵌入 10 维空间；
2. 既要在一个图谱里区分纵向概念层级深度，又要建模同层实体间的对称与逆关系；
3. 在总行图谱训好反洗钱关系预测模型后，零重训直接推理一家全新收购子行的图谱（子行客户节点全部为未见新实体，关系集合相同）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：纯上位分类树对应双曲庞加莱球；层级深度 + 同层旋转对应极坐标；全新未见实体跨图零重训对应归纳式子图推理。

**完整解答**：

1. 选 **Poincaré（双曲庞加莱球模型）**：负曲率双曲球体积随半径呈指数增长，契合树状层级结构，球心放高层概念、边缘放底层实例。
2. 选 **HAKE（极坐标系模型）**：用模长 $\rho$ 区分纵向概念层级深度，用相角 $\phi$ 建模同层横向语义与对称/逆关系。
3. 选 **归纳式知识图谱推理方法（如基于封闭子图拓扑的 GraIL 或符号规则 AMIE）**：子行实体为未见新节点（Inductive 场景），直推式查表嵌入无对应向量可用，需依赖与实体 ID 无关的局部子图拓扑与共享关系语义推理。

**易错提醒**：区分 Poincaré 与 HAKE 的抓手在于 **Poincaré 仅聚焦上位层次关系**，而 **HAKE 同时兼顾层次结构与同层多关系模式**。

</details>
