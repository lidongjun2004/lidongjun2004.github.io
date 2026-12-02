---
title: "第 11 讲：多边形网格、半边结构与几何处理"
description: "讲透二维流形与欧拉公式、半边数据结构 O(1) 一环邻域遍历、Loop 与 Catmull-Clark 网格细分权重性质，以及 QEM 二次误差网格简化"
date: 2026-08-27
updated: 2026-12-02
---

单张 Bézier 曲面片是规则矩形拓扑，拼出带把手的犹他茶壶需要手工缝合 32 张曲面片。而面对结构复杂的斯坦福兔子（`bunny.obj`，第三次作业的核心对象），直接在多边形网格上执行**网格细分（Subdivision）**与**网格简化（Simplification）**更加通用直接。

如果只为送入 GPU 显示，顶点数组加三角形索引（Indexed Face Set）已经足够；但一旦要实现第三次作业中的 Loop 细分，频繁查询“某条边相邻哪两个面、某个顶点一圈连着哪些邻居”，索引数组每次都需要 $O(F)$ 遍历整张表。这一讲我们从流形拓扑性质出发，建立支持 $O(1)$ 局部查询与编辑的**半边数据结构（Half-Edge）**，再推导细分与简化算法。

## 1. 合法流形网格与欧拉-庞加莱公式

### 几何（Geometry）与拓扑连接（Connectivity）分离

多边形网格同时记录两类信息：**几何信息**给出每个顶点的空间坐标 $(x, y, z)$，**拓扑连接**描述顶点如何连成边与面。以常用的文本格式 Wavefront `.obj` 为例：

```text
v  0.0 0.0 0.0          # 第 1 个顶点坐标 (.obj 索引从 1 开始计数)
v  1.0 0.0 0.0          # 第 2 个顶点
v  0.0 1.0 0.0          # 第 3 个顶点
vt 0.5 0.0              # 纹理坐标 (u, v)
vn 0.0 0.0 1.0          # 法向量
f  1/1/1 2/1/1 3/1/1    # 面连接：顶点索引/纹理索引/法线索引
```

### 二维流形网格（2-Manifold Mesh）的两条判据

微分几何中的**二维流形**要求表面每一点的极小局部邻域都像一张平坦圆盘（边界点像半圆盘）。落实到离散多边形网格，合法的二维流形网格必须同时满足两条拓扑条件：

1. **边条件：每条边最多被 $2$ 个面共享**。内部边恰好邻接 $2$ 个面，边界边只邻接 $1$ 个面；若 $3$ 个或更多面共用同一条边（如书页装订线或 T 型鳍面），则为**非流形边**；
2. **顶点条件：围绕每个顶点的邻接面必须构成单一一圈连通扇面（边界点为单一半圈）**。若两个四面体仅靠一个公共尖点粘连成沙漏状，尽管每条边都只连 2 个面，该尖点邻域却分成了两个圆盘，属于**非流形顶点**。

此外，若任意两个相邻面在共享边上的顶点绕序**方向相反**（例如左面走 $A \to B$，右面走 $B \to A$），则全网法线朝向一致，称为**可定向流形**（Orientable Manifold）。

### 亏格（Genus）与欧拉-庞加莱公式

闭合曲面的**亏格 $g$** 直观上等于贯穿曲面的“洞”或“把手”数量：球面与四面体 $g = 0$，圆环面与单耳马克杯 $g = 1$，双孔八字环 $g = 2$。

对任意顶点数为 $V$、边数为 $E$、面数为 $F$、亏格为 $g$ 的**闭合流形多边形网格**，恒满足**欧拉-庞加莱公式**（Euler-Poincaré Formula）：

$$
V - E + F = 2 - 2g \qquad (\text{其中 } \chi = 2 - 2g \text{ 称为欧拉示性数})
$$

对于大规模**闭合流形三角网格**，每个三角形有 $3$ 条边，每条边恰被 $2$ 个三角形共享，故 **$3F = 2E \implies E = \frac{3}{2}F$**。代入欧拉公式得 $F = 2V - 4 + 4g$，当 $V$ 很大时立即推出常用比例：

$$
F \approx 2V, \qquad E \approx 3V, \qquad \text{顶点平均度数 } \bar{d} = \frac{2E}{V} \approx 6
$$

（同理，闭合纯四边形网格满足 $4F = 2E$，故 **$F \approx V,\; E \approx 2V$，平均度数 $\bar{d} \approx 4$**。）

**思考与小练 1（课件第 12 讲经典题）**：标准传统足球表面是一个闭合凸多面体（亏格 $g = 0$），完全由若干块正五边形黑皮和若干块正六边形白皮无缝拼接而成，且**每个顶点处恰好汇集 $3$ 条边（顶点度数恒为 $3$）**。请仅利用欧拉公式算出足球表面必定有**多少块五边形**？若把六边形增加到 100 块（其余条件不变），五边形块数会改变吗？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：设五边形有 $F_5$ 块、六边形有 $F_6$ 块，利用边面关系和点边关系将 $E, V$ 全部用 $F_5, F_6$ 表示后代入 $V - E + F = 2$。

**完整解答**：

设五边形有 $F_5$ 块，六边形有 $F_6$ 块，总面数 $F = F_5 + F_6$：

1. 每条边被 2 个面共享：$2E = 5 F_5 + 6 F_6 \implies E = \frac{5 F_5 + 6 F_6}{2}$；
2. 每个顶点度数为 3：$3V = 2E = 5 F_5 + 6 F_6 \implies V = \frac{5 F_5 + 6 F_6}{3}$；
3. 代入 $g=0$ 的欧拉公式 $V - E + F = 2$ 并同乘 $6$：

   $$
   2(5 F_5 + 6 F_6) - 3(5 F_5 + 6 F_6) + 6(F_5 + F_6) = 12 \implies (10 - 15 + 6)F_5 + (12 - 18 + 6)F_6 = 12 \implies F_5 = 12
   $$

$F_6$ 项系数恒为 $0$，因此无论六边形有多少块，**五边形永远恰好是 $12$ 块**。

**易错提醒**：闭合流形网格满足 $\sum_v \operatorname{deg}(v) = 2E$ 与 $\sum_f \operatorname{sides}(f) = 2E$；若网格带开口边界，边界边只被一个面计入，需单独统计边界边数。

</details>

## 2. 半边数据结构（Half-Edge）与 $O(1)$ 邻域遍历

为了在 **$O(1)$ 时间**内完成局部邻域查询与拓扑修改，几何处理库普遍采用**半边数据结构**（Half-Edge Data Structure）：

![半边结构](/images/academics/computer-graphics/half-edge.svg)

### 核心五指针定义

将每条无向边拆成两条方向相反、彼此配对的有向**半边** `h` 与 `h.twin`，每个面内部的一圈半边按**逆时针（CCW）**首尾相接。顶点和面各自只需保存 1 条关联半边指针，全部连接关系集中在 `HalfEdge` 的 5 个指针字段中（按课件约定 `vert` 记录半边的**起点 origin**）：

```python
class HalfEdge:
    def __init__(self):
        self.twin = None   # HalfEdge: 同一无向边上方向相反的配对半边
        self.next = None   # HalfEdge: 同一面内沿逆时针方向的下一条半边
        self.vert = None   # Vertex:   当前半边的起点 (origin；终点即为 self.twin.vert)
        self.edge = None   # Edge:     所属无向边
        self.face = None   # Face:     左侧所属面（外边界虚拟半边为 None）

class Vertex:
    def __init__(self, pos):
        self.pos = pos         # 顶点三维坐标
        self.halfedge = None   # 任意一条从该顶点出发的半边 (outgoing half-edge)

class Face:
    def __init__(self):
        self.halfedge = None   # 围成该面的任意一条半边
```

### 一环邻域遍历（One-Ring Traversal）

1. **遍历面 `f` 的全部顶点**：从 `h = f.halfedge` 出发反复执行 `h = h.next` 直到回到起始半边（三角形循环 3 次）。
2. **遍历顶点 `v` 的一环邻居**：从出射半边 `h = v.halfedge` 出发，它的终点 `h.twin.vert` 是第一个邻居；如何找到从 `v` 出发的下一条半边？
   - 先取 **`h.twin`**：方向反转变为**指向中心顶点 `v`**，并跨入相邻的隔壁面；
   - 再在隔壁面内取 **`.next`**：因为 `h.twin` 终止于 `v`，紧随其后的 **`h.twin.next`** 必然又是以 `v` 为起点的下一条出射半边！

   利用 `h = h.twin.next` 循环一圈，即可在度数有界的 $O(1)$ 时间内遍历完所有邻居顶点与相邻面：

   ```python
   h = v.halfedge
   while True:
       neighbor_vertex = h.twin.vert   # 一环邻居顶点
       incident_face   = h.face        # 相邻面
       h = h.twin.next                 # 跨入隔壁面并接上从 v 出发的下一条半边
       if h == v.halfedge:
           break
   ```

### 三种局部网格基本操作

网格细分、简化与重网格化均由半边指针上的三种局部原子操作组合而成：

- **边翻转（Edge Flip）**：将共边三角形对 $(a, b, c), (b, d, c)$ 的共享对角线由 $(b, c)$ 换为 $(a, d)$，**不增删任何顶点、边或面**，用于改善顶点度数；
- **边分裂（Edge Split）**：在边上插入新顶点拆成四个三角形（$+1$ 顶点、$+3$ 边、$+2$ 面）；
- **边坍缩（Edge Collapse）**：将一条边两端点合并为一个顶点并移除两侧退化三角形（$-1$ 顶点、$-3$ 边、$-2$ 面）。

## 3. 网格细分（Subdivision）：Loop 细分与 Catmull-Clark 细分

网格细分每轮分两步执行：**① 拓扑分裂加密网格 $\to$ ② 用局部邻域加权公式更新新顶点与旧顶点的坐标**。

### Loop 细分（专用于纯三角形网格，第三次作业实战）

**Loop 细分**（以提出者 Charles Loop 命名）在每条边上生成新边点，将**每个三角形一拆为四**（可通过“先 Split 所有原边，再 Flip 所有连接一新一旧顶点的跨界新边”实现），新旧顶点使用不同权重更新：

1. **新边点（Odd Vertex）权重**：设内部共享边原端点为 $A, B$，两侧相邻三角形的相对顶点为 $C, D$：

   $$
   \boldsymbol{v}_{\text{new}} = \frac{3}{8}(A + B) + \frac{1}{8}(C + D) \qquad \left(\text{边界边取 } \frac{1}{2}(A + B)\right)
   $$

2. **旧顶点（Even Vertex）权重**：设内部旧顶点 $\boldsymbol{v}$ 的度数为 $n$，一环邻居原顶点为 $\boldsymbol{v}_1, \dots, \boldsymbol{v}_n$：

   $$
   \boldsymbol{v}' = (1 - n u)\boldsymbol{v} + u \sum_{i=1}^n \boldsymbol{v}_i, \qquad u = \begin{cases} \dfrac{3}{16}, & n = 3 \\[6pt] \dfrac{3}{8n}, & n > 3 \end{cases}
   $$

   （当规则度 $n = 6$ 时，$u = \frac{1}{16}$，旧顶点自身占 $\frac{5}{8}$，六个邻居各占 $\frac{1}{16}$。编程实现时必须基于本轮细分前的旧坐标快照统一计算，不可边遍历边原地覆盖 `v.pos`。）

### Catmull-Clark 细分（适用于任意一般多边形网格）

在四边形网格中，**度数 $\neq 4$** 的顶点称为**奇异点**（Extraordinary Vertex）。**Catmull-Clark 细分**每轮对一般多边形网格执行四步：

1. **面点（Face Point）**：每个面取其所有原顶点的平均值 $\boldsymbol{f}_p$；
2. **边点（Edge Point）**：每条内部边取两端点与两侧面点的四点平均 $\boldsymbol{e}_p = \frac{\boldsymbol{v}_1 + \boldsymbol{v}_2 + \boldsymbol{f}_1 + \boldsymbol{f}_2}{4}$；
3. **旧顶点更新**：度数为 $n$ 的原顶点按 $\boldsymbol{v}' = \frac{\boldsymbol{F} + 2\boldsymbol{R} + (n - 3)\boldsymbol{v}}{n}$ 更新（$\boldsymbol{F}$ 为相邻面点均值，$\boldsymbol{R}$ 为相邻原边中点均值）；
4. **连边全四化**：将每个原 $k$ 边形的面点与周围 $k$ 条边的边点相连，把原 $k$ 边形切分为 **$k$ 个四边形**。

由此导出两条常考性质：

- **第 1 轮细分后，所有非四边形面全部消失**，全网转化为纯四边形网格；
- 第 1 轮中每个原非四边形面（$k \neq 4$）的面点新增 1 个度数为 $k$ 的奇异点；**从第 2 轮细分起，全网奇异点的总数永远保持不变**。

## 4. 网格简化（Simplification）：边坍缩与二次误差度量（QEM）

网格简化通过反复执行**边坍缩**减少面数。若简单把坍缩后的新点放在边中点，尖锐特征会迅速坍塌。Garland 与 Heckbert 提出的 **QEM（Quadric Error Metric，二次误差度量）** 选择使新顶点 $\boldsymbol{v}'$ **到原两端点周围所有关联三角形所在平面的距离平方和最小**的位置。

### QEM $4 \times 4$ 误差矩阵推导

将三角形所在平面方程归一化为 $ax + by + cz + d = 0$（$a^2 + b^2 + c^2 = 1$），记 $\boldsymbol{p} = (a, b, c, d)^T$，齐次顶点 $\tilde{\boldsymbol{v}} = (x, y, z, 1)^T$ 到该平面的距离平方可写成对称矩阵二次型：

$$
\operatorname{dist}(\tilde{\boldsymbol{v}}, \boldsymbol{p})^2 = (\boldsymbol{p}^T \tilde{\boldsymbol{v}})^2 = (\tilde{\boldsymbol{v}}^T \boldsymbol{p})(\boldsymbol{p}^T \tilde{\boldsymbol{v}}) = \tilde{\boldsymbol{v}}^T (\boldsymbol{p}\boldsymbol{p}^T) \tilde{\boldsymbol{v}} = \tilde{\boldsymbol{v}}^T K_p \tilde{\boldsymbol{v}}
$$

其中 $K_p = \boldsymbol{p}\boldsymbol{p}^T$ 为 $4 \times 4$ 对称半正定矩阵。到多个平面的距离平方和直接化为矩阵加法 $\sum_p \tilde{\boldsymbol{v}}^T K_p \tilde{\boldsymbol{v}} = \tilde{\boldsymbol{v}}^T \bigl(\sum_p K_p\bigr) \tilde{\boldsymbol{v}} = \tilde{\boldsymbol{v}}^T Q \tilde{\boldsymbol{v}}$。

**QEM 贪心简化流程**：

1. 为每个初始顶点 $v_i$ 累加相邻面矩阵得 $Q_i = \sum_{p \in \text{planes}(v_i)} K_p$；
2. 对每条候选边 $(v_1, v_2)$，令合并矩阵 **$Q' = Q_1 + Q_2$**，对二次误差 $\Delta(\tilde{\boldsymbol{v}}') = \tilde{\boldsymbol{v}}'^T Q' \tilde{\boldsymbol{v}}'$ 关于 $x, y, z$ 求偏导置零解出最优位置 $\tilde{\boldsymbol{v}}'$（若不可逆则在两端点与中点中取误差最小者）及最小代价 $\Delta_{\min}$；
3. 将所有边按代价 $\Delta_{\min}$ 放入**最小堆（优先队列）**，每次弹出代价最小的边执行坍缩，令新顶点矩阵为 $Q_1 + Q_2$，并动态更新受影响邻边在堆中的键值。

*（课件末尾介绍的**各向同性重网格化 Isotropic Remeshing** 则围绕目标平均边长 $L$ 迭代四步：分裂 $> \frac{4}{3}L$ 的长边 $\to$ 坍缩 $< \frac{4}{5}L$ 的短边 $\to$ 翻转边使顶点度数趋近 $6$ $\to$ 切向平滑居中顶点，使三角形趋于均匀正三角形。）*

**思考与小练 2（必考计算母题）**：一个闭合正四面体网格（$V = 4,\; E = 6,\; F = 4$ 个三角形面，每个顶点度数均为 $3$）执行 **Catmull-Clark 细分**：请问**第 1 轮细分**后有几个面、几个顶点、多少个奇异点（度数 $\neq 4$）？执行到**第 3 轮细分**后共有多少个面、多少个奇异点？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第 1 轮每个三角形（$k=3$）拆成 $3$ 个四边形，$V_1 = V_0 + F_0 + E_0$；分别统计旧顶点、新面点、新边点的度数；第 2、3 轮直接应用纯四边形一拆四与奇异点数冻结性质。

**完整解答**：

1. **第 1 轮细分后**：
   - 面数：$F_1 = 4 \times 3 = 12$ 个**纯四边形面**；
   - 顶点数：$V_1 = 4 + 4 + 6 = 14$ 个顶点；
   - 奇异点统计：原 $4$ 个旧顶点度数为 $3 \neq 4$（4 个），原 $4$ 个三角形生成的面点度数也为 $3 \neq 4$（新增 4 个），$6$ 个新边点度数全为 $4$，合计 **$8$ 个奇异点**。

2. **第 3 轮细分后**：
   - 面数：第 2 轮 $12 \times 4 = 48$，第 3 轮 **$48 \times 4 = 192$ 个四边形面**；
   - 奇异点数：第 1 轮后已无非四边形面，奇异点总数冻结保持 **$8$ 个**不变。

**易错提醒**：区分 Loop 细分（正四面体第 1 轮变 $4\times 4 = 16$ 个三角形）与 Catmull-Clark 细分（第 1 轮变 $4\times 3 = 12$ 个四边形）。

</details>

**思考与小练 3**：直角墙角顶点 $v_0(0, 0, 0)$ 同时相邻三个正交坐标平面 $x = 0$、$y = 0$、$z = 0$。求顶点 $v_0$ 的 $4 \times 4$ QEM 误差矩阵 $Q_0$，并计算空间任意点 $\tilde{\boldsymbol{v}} = (x, y, z, 1)^T$ 在 $Q_0$ 下的二次误差 $\Delta(\tilde{\boldsymbol{v}})$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：写出三个归一化平面列向量 $\boldsymbol{p}_1, \boldsymbol{p}_2, \boldsymbol{p}_3$，计算 $\sum \boldsymbol{p}_i \boldsymbol{p}_i^T$。

**完整解答**：

三个归一化平面向量分别为 $\boldsymbol{p}_1 = (1,0,0,0)^T,\; \boldsymbol{p}_2 = (0,1,0,0)^T,\; \boldsymbol{p}_3 = (0,0,1,0)^T$，累加外积得：

$$
Q_0 = \operatorname{diag}(1, 1, 1, 0), \qquad \Delta(\tilde{\boldsymbol{v}}) = \tilde{\boldsymbol{v}}^T Q_0 \tilde{\boldsymbol{v}} = x^2 + y^2 + z^2
$$

二次误差恰好等于到直角尖端 $(0,0,0)$ 的欧氏距离平方，使唯一零误差最优点锁死在墙角尖端 $(0,0,0)$，从而在网格简化中完好保留棱角特征。

**易错提醒**：构造 $\boldsymbol{p} = (a, b, c, d)^T$ 前必须将法向量 $(a, b, c)$ 归一化为单位长度，否则不同平面的距离权重会失衡。

</details>
