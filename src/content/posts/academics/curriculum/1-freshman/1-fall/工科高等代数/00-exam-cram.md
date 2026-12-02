---
title: "速成 · 工科高等代数"
description: "以矩阵等价、相似与合同三大关系统领全书，浓缩空间解析几何、方程组消元、行列式四大模具、矩阵秩不等式、欧氏空间正交化、对角化、二次型与 Jordan 标准形全部考场套路。"
date: 2026-08-27
updated: 2026-12-02
tags: ["速成", "数学"]
---

考前复习《工科高等代数》最忌讳把十章内容看成十摊互不相干的散沙。其实除了开头用三维空间建立直觉的解析几何之外，整本线性代数的几十个定理全是在回答同一个问题：**允许你对矩阵做哪种可逆操作，操作完之后什么核心指纹保持不变，最干净的标准长相（标准形）是什么？**

我把整门课全部核心考点、速查公式、五大必考大题手算规程与考场防扣分红线全部压进这一篇速成总纲。考前按“总表鸟瞰 $\to$ 公式判据过筛 $\to$ 大题流程默写 $\to$ 四道跨章压轴题实战”走完一遍，整张试卷就没有盲区了。

## 一、一张总表统领全书：等价 — 相似 — 合同

同阶方阵 $A$ 与 $B$ 之间的三种核心等价关系，串起了从第 2 讲到第 10 讲的全部主干：

| 对比维度 | 矩阵等价（$A \cong B$） | 矩阵相似（$A \sim B$） | 矩阵合同 / 相合（$A \simeq B$） |
| --- | --- | --- | --- |
| 代数定义（$P,Q,C$ 均可逆） | $PAQ = B$ | $P^{-1}AP = B$ | $C^TAC = B$（常针对实对称阵） |
| 背后的几何/物理动作 | 输入与输出空间**各自独立**换基（初等行、列变换） | **同一个线性变换**在同一空间换基（$\boldsymbol{x}=P\boldsymbol{y}$） | **同一个二次型**做可逆换元（$\boldsymbol{x}=C\boldsymbol{y}$）或欧氏空间换基改度量矩阵 |
| 保持不变的核心指纹 | 仅保持**秩** $\operatorname{rank}(A)$ | 保持**秩、行列式 $\det(A)$、迹 $\operatorname{tr}(A)$、特征多项式、最小多项式、各阶 Jordan 块** | 保持**秩、对称性、正惯性指数 $p$、负惯性指数 $q$**（不保特征值大小、迹和行列式数值！） |
| 唯一终极标准形 | 等价标准形 $\begin{pmatrix}I_r & O\\O & O\end{pmatrix}$ | 复数域 **Jordan 标准形** $J$（可对角化时为特征值对角阵 $\Lambda$） | 实对称阵**实规范形** $\operatorname{diag}(I_p, -I_q, O)$ |
| 两矩阵满足该关系的充要判据 | 同型且 $\operatorname{rank}(A) = \operatorname{rank}(B)$ | 有完全相同的 Jordan 标准形（若 $A,B$ **均可对角化**，则充要于特征值含重数全同） | （对同阶实对称阵）$\operatorname{rank}(A)=\operatorname{rank}(B)$ 且 $p_A = p_B$（正、负特征值个数分别相等） |

**打通三者的桥梁**：

1. 相似必等价，合同必等价；一般矩阵相似**不一定**合同（如实对称阵与非对称阵可相似但绝不合同）；
2. **限定在实对称矩阵内部**：$A \sim B \implies$ 特征值全同 $\implies$ 正负特征值个数相同 $\implies A \simeq B$（实对称阵相似必合同，反之合同未必相似）；
3. **三者合一的圣杯——正交相似变换**：当且仅当变换矩阵是**正交矩阵 $Q$**（$Q^{-1} = Q^T$）时，$Q^TAQ = Q^{-1}AQ$ **同时是等价变换、相似变换和合同变换**！既消掉了二次型的交叉项，又分毫不差地保留了特征值和几何长度夹角。

## 二、$n$ 阶方阵可逆（满秩）十二合一条件反射链

考场上只要题目给出下列十二句话中的**任意一句**，脑子里必须在一秒钟内自动激活其余十一句：

$$
\begin{aligned}
A \text{ 可逆（非奇异）} &\Longleftrightarrow \det(A) \neq 0 \Longleftrightarrow \operatorname{rank}(A) = n \\
&\Longleftrightarrow A \text{ 的列向量组线性无关（构成 } \mathbb{R}^n \text{ 的基）} \\
&\Longleftrightarrow A \text{ 的行向量组线性无关} \\
&\Longleftrightarrow \text{齐次方程组 } A\boldsymbol{x} = \boldsymbol{0} \text{ 只有零解（}\dim N(A) = 0\text{）} \\
&\Longleftrightarrow \text{对任意 } \boldsymbol{b}\in\mathbb{R}^n\text{，非齐次方程组 } A\boldsymbol{x} = \boldsymbol{b} \text{ 总有唯一解} \\
&\Longleftrightarrow A \text{ 的简化行阶梯形 RREF 为单位矩阵 } I_n \\
&\Longleftrightarrow A \text{ 可表示为有限个初等矩阵的乘积} \\
&\Longleftrightarrow 0 \text{ 不是 } A \text{ 的特征值（全部特征值 } \lambda_i \neq 0\text{）} \\
&\Longleftrightarrow \text{（若 } A \text{ 为实矩阵）} A^TA \text{ 是正定矩阵} \\
&\Longleftrightarrow \text{伴随矩阵 } A^* \text{ 可逆（}\operatorname{rank}(A^*) = n\text{）}.
\end{aligned}
$$

## 三、分模块核心公式与高频判据速查

### 1. 空间解析几何速查表（第 1 讲）

- **点积与投影**：$\boldsymbol{a}\cdot\boldsymbol{b} = \lVert\boldsymbol{a}\rVert\lVert\boldsymbol{b}\rVert\cos\theta$；数量投影 $(\boldsymbol{a})_{\boldsymbol{b}} = \dfrac{\boldsymbol{a}\cdot\boldsymbol{b}}{\lVert\boldsymbol{b}\rVert}$（标量），向量投影 $\operatorname{proj}_{\boldsymbol{b}}\boldsymbol{a} = \dfrac{\boldsymbol{a}\cdot\boldsymbol{b}}{\boldsymbol{b}\cdot\boldsymbol{b}}\boldsymbol{b}$；三点 $A,B,P$ 共线 $\iff \overrightarrow{OP} = k\overrightarrow{OA}+l\overrightarrow{OB}\ (k+l=1)$。
- **叉积与混合积**：$\lVert\boldsymbol{a}\times\boldsymbol{b}\rVert = S_{\text{平行四边形}} = 2S_{\triangle}$；$\boldsymbol{a}\times\boldsymbol{b} = -\boldsymbol{b}\times\boldsymbol{a}$（**无消去律、无结合律**）；混合积 $[\boldsymbol{a},\boldsymbol{b},\boldsymbol{c}] = (\boldsymbol{a}\times\boldsymbol{b})\cdot\boldsymbol{c}$ 的绝对值为平行六面体体积（**四面体体积乘 $\frac{1}{6}$**！），三向量共面 $\iff [\boldsymbol{a},\boldsymbol{b},\boldsymbol{c}] = 0$。
- **夹角与平面束**：面面 $\cos\theta = \frac{\lvert\boldsymbol{n}_1\cdot\boldsymbol{n}_2\rvert}{\lVert\boldsymbol{n}_1\rVert\lVert\boldsymbol{n}_2\rVert}$，线线 $\cos\theta = \frac{\lvert\boldsymbol{s}_1\cdot\boldsymbol{s}_2\rvert}{\lVert\boldsymbol{s}_1\rVert\lVert\boldsymbol{s}_2\rVert}$，**线面夹角用正弦** $\sin\theta = \frac{\lvert\boldsymbol{s}\cdot\boldsymbol{n}\rvert}{\lVert\boldsymbol{s}\rVert\lVert\boldsymbol{n}\rVert}$；过交线的平面束 $\Pi_1 + \lambda\Pi_2 = 0$（**必先单独检验 $\Pi_2=0$ 是否漏解**！）。
- **四大距离与公垂线**：
  - 点到面：$d = \dfrac{\lvert Ax_0+By_0+Cz_0+D\rvert}{\sqrt{A^2+B^2+C^2}}$（平行平面距离先统一 $A,B,C$ 再算 $\frac{\lvert D_1-D_2\rvert}{\sqrt{A^2+B^2+C^2}}$）；
  - 点到线：$d = \dfrac{\lVert \overrightarrow{P_0P}\times\boldsymbol{s}\rVert}{\lVert\boldsymbol{s}\rVert}$；
  - 异面直线距离：$d = \dfrac{\lvert[\overrightarrow{P_1P_2},\boldsymbol{s}_1,\boldsymbol{s}_2]\rvert}{\lVert\boldsymbol{s}_1\times\boldsymbol{s}_2\rVert}$，公垂线由两平面 $\begin{cases}[\overrightarrow{P_1P},\boldsymbol{s}_1,\boldsymbol{s}_1\times\boldsymbol{s}_2]=0\\ [\overrightarrow{P_2P},\boldsymbol{s}_2,\boldsymbol{s}_1\times\boldsymbol{s}_2]=0\end{cases}$ 联立给出。
- **曲面与曲线**：母线绕坐标轴旋转**“绕谁谁不变，同面另一坐标换 $\pm\sqrt{\text{余两平方和}}$”**；空间曲线向 $xOy$ 面投影消 $z$ 联立 $z=0$ 时**必须检查消去偶次项留下的取值范围限制**；二次曲面右端化 $+1$ 时三正为椭球、两正一负为单叶双曲面（直纹面）、一正两负为双叶双曲面。

### 2. 行列式四大模具与矩阵核心公式（第 5、6 讲）

- **逆序数与副对角**：倒排逆序数 $\tau(j_n\cdots j_1) = \frac{n(n-1)}{2} - \tau(j_1\cdots j_n)$；副对角/次三角行列式带符号 $(-1)^{\frac{n(n-1)}{2}}$；分块副对角 $\det\begin{pmatrix}O&A_m\\B_n&O\end{pmatrix} = (-1)^{mn}\det(A)\det(B)$。
- **代数余子式替换求和**：求 $\sum_{i=1}^n c_i A_{ik}$ 直接把原行列式第 $k$ 列换成 $(c_1,\dots,c_n)^T$ 计算；**若求余子式 $\sum c_i M_{ik}$，先用 $M_{ik} = (-1)^{i+k}A_{ik}$ 变完交错号再换列**！
- **高阶行列式四板斧**：① **爪形 / 加边法**：消去第一行爪尖化下三角；② **三对角递推**：按首行展开得 $D_n = (a+b)D_{n-1}-abD_{n-2}$；③ **范德蒙德**：$\prod_{1\le j < i \le n}(x_i - x_j)$（大指标减小指标）；④ **Schur 补打洞与秩一扰动**：$\det\begin{pmatrix}A&B\\C&D\end{pmatrix} = \det(A)\det(D - CA^{-1}B)$，特例 **$\det(I_n + \boldsymbol{\alpha}\boldsymbol{\beta}^T) = 1 + \boldsymbol{\beta}^T\boldsymbol{\alpha}$**。
- **伴随矩阵 $A^*$ 铁律（$n\ge 2$）**：母式 $AA^* = A^*A = \det(A)I$ 恒成立；$\det(A^*) = (\det A)^{n-1}$；**$(kA)^* = k^{n-1}A^*$**；$(A^*)^* = (\det A)^{n-2}A$（$n=2$ 时恒等于 $A$）；$\operatorname{rank}(A^*)$ 只取 $n$（当 $r(A)=n$）、$1$（当 $r(A)=n-1$）、$0$（当 $r(A)\le n-2$）。
- **分块求逆（切记副对角上下调换！）**：

$$
\begin{pmatrix}O & A \\ B & O\end{pmatrix}^{-1} = \begin{pmatrix}O & B^{-1} \\ A^{-1} & O\end{pmatrix}, \qquad
\begin{pmatrix}A & O \\ C & B\end{pmatrix}^{-1} = \begin{pmatrix}A^{-1} & O \\ -B^{-1}CA^{-1} & B^{-1}\end{pmatrix}.
$$

### 3. 矩阵秩的八大必背等式与不等式（第 6 讲）

1. 可逆乘子保秩：$P, Q$ 可逆 $\implies r(PAQ) = r(A)$；
2. 乘积上界：$r(AB) \le \min\{r(A), r(B)\}$（推论：$m>n$ 时 $m$ 阶方阵 $|A_{m\times n}B_{n\times m}| = 0$）；
3. 和差上下界：$\lvert r(A)-r(B)\rvert \le r(A\pm B) \le r([A\mid B]) \le r(A) + r(B)$；
4. 分块不等式：$r\begin{pmatrix}A&O\\O&B\end{pmatrix} = r(A)+r(B)$，$r\begin{pmatrix}A&C\\O&B\end{pmatrix} \ge r(A)+r(B)$；
5. **Sylvester 下界**：对 $A_{m\times n}, B_{n\times p}$，有 $r(AB) \ge r(A) + r(B) - n$；
6. **零乘积铁律**：**$A_{m\times n}B_{n\times p} = O \implies r(A) + r(B) \le n$**（抓手：$B$ 的列全在 $N(A)$ 内，故 $r(B) \le n - r(A)$）；
7. **Frobenius 不等式**：$r(ABC) \ge r(AB) + r(BC) - r(B)$；
8. **实矩阵格拉姆同秩**：对任意**实**矩阵 $A$，$A\boldsymbol{x}=\boldsymbol{0}$ 与 $A^TA\boldsymbol{x}=\boldsymbol{0}$ 同解，恒有 **$r(A^TA) = r(A) = r(AA^T)$**。

## 四、五大必考计算大题固定手算SOP

### SOP 1：含参线性方程组无解 / 唯一解 / 无穷多解分类（第 2 讲）

1. 写增广矩阵 $[A\mid\boldsymbol{b}]$，**只做初等行变换**，第一步先换行把**非零常数（如 $1$）**抢到左上角当主元，严禁随手除以含参因式；
2. 把含参项一路挤到右下角阶梯，令主对角线含参因式等于 $0$ 列出全部临界值；
3. 先写“参数不等于任何临界值”时 $r(A)=r([A\mid\boldsymbol{b}])=n$，有唯一解；
4. **将每个临界值逐个代回阶梯形化为纯数字矩阵**：出现 $[0\cdots 0 \mid d]\ (d\neq 0)$ 判无解；无矛盾行则继续化到 RREF 写出带 $n-r$ 个自由参数的向量通解。

### SOP 2：向量组极大无关组、基变换与子空间交和（第 3、4 讲）

- **求列向量组极大无关组与表出式**：拼成 $A=(\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_s)$ **只做初等行变换**化到 RREF $\implies$ 主元列号**回原矩阵 $A$ 取原列**得极大无关组，非主元列的纵向数字直接抄作表出系数（不改号）。
- **基变换与坐标变换**：若 $(\boldsymbol{\eta}_1,\dots,\boldsymbol{\eta}_n) = (\boldsymbol{\varepsilon}_1,\dots,\boldsymbol{\varepsilon}_n)P$（求 $P$ 用 $[A\mid B]\to[I\mid P]$），则坐标满足 **$\boldsymbol{x} = P\boldsymbol{y} \iff \boldsymbol{y} = P^{-1}\boldsymbol{x}$**，同一线性变换矩阵满足 **$B = P^{-1}AP$**。
- **求 $V_1=L(A)$ 与 $V_2=L(B)$ 的和与交的基**：
  1. 对 $[A\mid B]$ 做行变换得 RREF，主元数即 $\dim(V_1+V_2)$，主元列回原矩阵取列即 $V_1+V_2$ 的基；
  2. 解 $[A\mid -B]\begin{pmatrix}\boldsymbol{x}\\\boldsymbol{y}\end{pmatrix}=\boldsymbol{0}$ 得基础解系（个数必等于 $\dim V_1 + \dim V_2 - \dim(V_1+V_2)$），**最后一步务必乘回 $A\boldsymbol{x}_i$** 才得到 $V_1\cap V_2$ 的基！

### SOP 3：欧氏空间度量矩阵、施密特正交化与正交补（第 7 讲）

1. **度量矩阵**：算基向量两两内积 $g_{ij}=(\boldsymbol{\varepsilon}_i,\boldsymbol{\varepsilon}_j)$ 排成对称正定阵 $G$，后续内积一律化为坐标乘法 $\boldsymbol{x}^TG\boldsymbol{y}$；
2. **Gram-Schmidt 正交化**：$\boldsymbol{\beta}_k = \boldsymbol{\alpha}_k - \sum_{i=1}^{k-1}\frac{(\boldsymbol{\alpha}_k,\boldsymbol{\beta}_i)}{(\boldsymbol{\beta}_i,\boldsymbol{\beta}_i)}\boldsymbol{\beta}_i$。**中途出现分数立刻乘分母放大成整数向量**再往下算，全部正交完最后一步统一除以模长单位化；
3. **正交补与投影**：$W=\operatorname{span}\{\boldsymbol{\alpha}_i\}$ 的正交补 $W^\perp$ 就是把 $\boldsymbol{\alpha}_i^T$ 横排成行解 $A\boldsymbol{x}=\boldsymbol{0}$；若 $W=N(A)$，则 $W^\perp = \operatorname{row}(A)$；点 $\boldsymbol{x}$ 在标准正交基 $\{\boldsymbol{e}_1,\dots,\boldsymbol{e}_k\}$ 张成子空间 $W$ 上的最佳逼近投影为 $\hat{\boldsymbol{x}} = \sum_{i=1}^k(\boldsymbol{x},\boldsymbol{e}_i)\boldsymbol{e}_i$，最短距离为 $\lVert\boldsymbol{x}-\hat{\boldsymbol{x}}\rVert$。

### SOP 4：实对称阵正交对角化、二次型与正定判别（第 8、9 讲）

1. **写二次型矩阵**：交叉项 $x_ix_j$ 系数**必须除以 $2$** 对称填入 $a_{ij}=a_{ji}$；
2. **求正交变换 $\boldsymbol{x}=Q\boldsymbol{y}$ 化标准形**：① 求特征值（三阶特征方程为 $\lambda^3 - \operatorname{tr}(A)\lambda^2 + \operatorname{tr}(A^*)\lambda - \det(A)=0$，优先换行/列提一次公因式）；② 解 $(\lambda_i I - A)\boldsymbol{x}=\boldsymbol{0}$；③ 不同特征值已自动正交，**只对重根内部正交化**，再将**全部 $n$ 个向量单位化**拼成 $Q=(\boldsymbol{q}_1,\dots,\boldsymbol{q}_n)$，标准形即 $\sum \lambda_i y_i^2$；（反求 $3$ 阶实对称阵 $A$ 优先用谱分解 $A = \sum \lambda_i \boldsymbol{q}_i\boldsymbol{q}_i^T$ 及 $\sum \boldsymbol{q}_i\boldsymbol{q}_i^T = I$！）
3. **配方法化标准形**：有平方项时每次把含某个变量的全部项一次拢进平方式；**缺全部平方项时先令 $x_1=z_1+z_2,\ x_2=z_1-z_2,\ x_3=z_3$ 造出平方差**再配方；
4. **正定矩阵五大等价判据**：① 定义 $\forall \boldsymbol{x}\neq\boldsymbol{0},\ \boldsymbol{x}^TA\boldsymbol{x}>0$；② 实对称且全部特征值 $\lambda_i > 0$；③ 正惯性指数 $p=n$（合同于 $I$）；④ 存在可逆阵 $C$ 使 $A = C^TC$；⑤ **Sylvester 顺序主子式全大于零** $\Delta_1>0, \Delta_2>0, \dots, \Delta_n>0$。

### SOP 5：Jordan 标准形幂零秩差分法与高次幂（第 6、8、10 讲）

- **求 Jordan 标准形**：对每个重特征值 $\lambda$ 算 $r_k = \operatorname{rank}((A-\lambda I)^k)$（$r_0=n$），则属于 $\lambda$ 的块总数为 $n - r_1$，阶数 $\ge k$ 的块数为 $c_{\ge k} = r_{k-1} - r_k$，**阶数恰为 $k$ 的块数为 $m_k = r_{k-1} - 2r_k + r_{k+1}$**，最小多项式中 $(\lambda - \lambda_i)$ 的指数等于最大块阶数。
- **求高次幂 $A^m$ 四选一**：① 秩一矩阵 $A=\boldsymbol{u}\boldsymbol{v}^T \implies A^m = (\operatorname{tr} A)^{m-1}A$；② 可对角化 $\implies A^m = P\Lambda^m P^{-1}$；③ 对角加幂零 $A = cI + N\ (N^k=O) \implies$ 二项式展开前 $k$ 项截断；④ 分块对角（含二维旋转块 $\begin{pmatrix}\cos\theta&-\sin\theta\\ \sin\theta&\cos\theta\end{pmatrix}^m = \begin{pmatrix}\cos m\theta&-\sin m\theta\\ \sin m\theta&\cos m\theta\end{pmatrix}$）。

## 五、考场防扣分红线与十条高频假命题避坑

### 1. 主观题书写五条保分铁律

1. **动用 $A^{-1}$ 前先证可逆**：无论是矩阵方程左乘 $(A-2I)^{-1}$ 还是证明题引入 $A^{-1}$，必须先写出一句理由（如 $|A|\neq 0$、特征值全非零或 $AB=I$）声明可逆；
2. **矩阵加减常数必配单位阵 $I$**：$AX = A + 2X$ 移项必须写 $(A - 2I)X = A$，写成 $(A-2)X$ 直接判错；
3. **证线性无关固定起手式**：二话不说先写“设存在数 $k_1,\dots,k_s$ 使得 $k_1\boldsymbol{\alpha}_1 + \cdots + k_s\boldsymbol{\alpha}_s = \boldsymbol{0}$”，正面推不动（如证“不能线性表出”）果断转用**反证法**；
4. **特征向量非零声明**：写“全体特征向量”为 $k\boldsymbol{\xi}$ 时，末尾必须带上 **$(k \neq 0)$**；多个基础解系组合写“$k_1,\dots,k_r$ 不全为零”；
5. **正定证明先验实对称**：用“特征值全大于 $0$”或“顺序主子式全大于 $0$”判定某组合矩阵 $M$ 正定前，**先用转置验一行 $M^T = M$**！

### 2. 判断与选择题十条高频假命题秒杀表

- **假命题 1**：“若两个向量组的秩相等，则这两个向量组等价。”（错！还必须满足其中一个能由另一个线性表出，即张成同一空间。）
- **假命题 2**：“若 $AB = O$，则 $A = O$ 或 $B = O$，或者 $r(A)+r(B)=n$。”（全错！只能推出不等式 $r(A)+r(B) \le n$。）
- **假命题 3**：“若 $n$ 阶正交矩阵 $Q$，则 $\det(Q) = 1$。”（错！第二类正交阵如镜面反射 $\det(Q) = -1$。）
- **假命题 4**：“若 $A,B$ 均为实对称（或正定）矩阵，则 $AB$ 也是实对称（或正定）矩阵。”（错！充要条件是 **$AB = BA$**；不可交换时 $AB$ 特征值虽仍全为正，但因不对称而不是正定阵。）
- **假命题 5**：“若实对称阵满足 $\det(A) > 0$ 且主对角元 $a_{ii} > 0$，则 $A$ 正定。”（错！$3$ 阶阵可能一正两负使 $\det(A)>0$，必须查齐全部顺序主子式 $\Delta_1,\dots,\Delta_n > 0$。）
- **假命题 6**：“若存在矩阵 $P$ 使 $P^TAP = B$，则 $A$ 与 $B$ 合同。”（错！漏了**“$P$ 可逆”**这一生死前提！若取 $P=O$，任何矩阵都能乘出 $O$。）
- **假命题 7**：“若 $A \neq O$ 且 $A^2 = O$，则 $A$ 可相似对角化。”（错！非零幂零矩阵特征值全为 $0$，最小多项式 $\lambda^2$ 有重根，**必不能对角化**。）
- **假命题 8**：“若 $\boldsymbol{\alpha}$ 是 $A^2$（或 $A^*$）的特征向量，则 $\boldsymbol{\alpha}$ 必是 $A$ 的特征向量。”（错！平方和不可逆伴随均不能倒推原特征向量。）
- **假命题 9**：“若 $m < n$，则非齐次线性方程组 $A_{m\times n}\boldsymbol{x} = \boldsymbol{b}$ 必有无穷多解。”（错！$m < n$ 只保**齐次**方程必有非零解，非齐次可能矛盾无解。）
- **假命题 10**：“若两同阶方阵秩相等、迹相等、行列式相等、特征多项式相等，则两矩阵相似。”（错！还必须各自 Jordan 块结构相同，仅当两者皆为实对称阵或皆可对角化时才成立。）

## 六、跨章节串联压轴自测题

做完下面四道覆盖全书主干的综合实战题（全部改编或精选自近年北航期中期末压轴真题），你的考前备战就真正成型了。

**综合自测 1（解析几何 + 线性方程组几何退化）**：已知空间中三条平面 $\Pi_1: 2x - y + 3z = 1$，$\Pi_2: x + 2y - z = -3$，$\Pi_3: x + 7y - 6z = a$，以及直线 $L_0: \dfrac{x-1}{2} = \dfrac{y}{-1} = \dfrac{z+1}{1}$。
（1）讨论参数 $a$ 取何值时，三个平面通过同一条公共交线 $L$；当它们无公共点时，判断它们的几何位置关系；
（2）在三个平面交于同一直线 $L$ 的条件下，求直线 $L$ 与直线 $L_0$ 之间的最短距离。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：三个平面位置关系本质就是三元线性方程组增广矩阵的秩分类；交于同一直线对应 $r(A)=r([A\mid\boldsymbol{b}])=2$，直接从 RREF 读出交线 $L$ 的参数式（即一点与方向向量），再套第 1 讲异面直线距离公式！

**完整解答**：

（1）写出方程组的增广矩阵并做初等行变换（先换行抢首元 $1$）：

$$
[A\mid\boldsymbol{b}] = \left[\begin{array}{ccc|c}
2 & -1 & 3 & 1 \\
1 & 2 & -1 & -3 \\
1 & 7 & -6 & a
\end{array}\right]
\xrightarrow{R_1 \leftrightarrow R_2}
\left[\begin{array}{ccc|c}
1 & 2 & -1 & -3 \\
2 & -1 & 3 & 1 \\
1 & 7 & -6 & a
\end{array}\right]
\xrightarrow[R_3 - R_1]{R_2 - 2R_1}
\left[\begin{array}{ccc|c}
1 & 2 & -1 & -3 \\
0 & -5 & 5 & 7 \\
0 & 5 & -5 & a+3
\end{array}\right]
\xrightarrow{R_3 + R_2}
\left[\begin{array}{ccc|c}
1 & 2 & -1 & -3 \\
0 & -5 & 5 & 7 \\
0 & 0 & 0 & a+10
\end{array}\right].
$$

- **当 $a = -10$ 时**：$r(A) = r([A\mid\boldsymbol{b}]) = 2 < 3$，解集含 $1$ 个自由参数，三个平面**相交于同一条直线 $L$**；
- **当 $a \neq -10$ 时**：$r(A) = 2 < r([A\mid\boldsymbol{b}]) = 3$，无公共交点。注意到三个平面的法向量 $(2,-1,3), (1,2,-1), (1,7,-6)$ 两两均不成比例（无任何两平面平行），故每两个平面都相交成一条直线，且这**三条交线彼此平行但不重合**（围成无限延伸的三棱柱面）！

（2）当 $a = -10$ 时，继续将前两行化简求交线 $L$：第 2 行同除以 $-5$ 得 $y - z = -\frac{7}{5}$；令 $z = 0$，得 $y = -\frac{7}{5}$，$x = -3 - 2y = -\frac{1}{5}$，故 $L$ 上一点为 $P_1\left(-\frac{1}{5}, -\frac{7}{5}, 0\right)$；方向向量由齐次解 $y=z=t,\ x = -2t + t = -t$ 读出为 $\boldsymbol{s}_1 = (-1, 1, 1)$。
已知 $L_0$ 过点 $P_0(1, 0, -1)$，方向向量 $\boldsymbol{s}_0 = (2, -1, 1)$。
计算公垂方向与模长：

$$
\boldsymbol{n} = \boldsymbol{s}_1 \times \boldsymbol{s}_0 = \begin{vmatrix} \boldsymbol{i} & \boldsymbol{j} & \boldsymbol{k} \\ -1 & 1 & 1 \\ 2 & -1 & 1 \end{vmatrix} = (2, 3, -1), \qquad \lVert\boldsymbol{n}\rVert = \sqrt{4+9+1} = \sqrt{14}.
$$

计算连线向量 $\overrightarrow{P_0P_1} = \left(-\frac{6}{5}, -\frac{7}{5}, 1\right)$ 与 $\boldsymbol{n}$ 的点积：

$$
\overrightarrow{P_0P_1}\cdot\boldsymbol{n} = -\frac{12}{5} - \frac{21}{5} - 1 = -\frac{38}{5} \neq 0,
$$

故两直线异面，最短距离为

$$
d(L, L_0) = \frac{\lvert -38/5 \rvert}{\sqrt{14}} = \frac{38}{5\sqrt{14}} = \frac{19\sqrt{14}}{35}.
$$

**易错提醒**：第（1）问正是 2022 秋期中选择第 2 题的内核：当三元方程组满足 $r(A)=2 < r([A\mid\boldsymbol{b}])=3$ 且任意两行不成比例时，几何图像就是“三个平面两两相交于三条不同的平行直线”。

</details>

**综合自测 2（矩阵秩不等式 + 伴随矩阵 + 实矩阵同解证明）**：设 $A$ 为 $n$ 阶实方阵（$n \ge 3$）。
（1）若 $A^T = A^*$ 且 $A \neq O$，证明 $A$ 必为正交矩阵且 $\det(A) = 1$；
（2）设 $B$ 为 $n$ 阶矩阵，证明：$\operatorname{rank}(AB) - \operatorname{rank}(B) \le 0$，且 $\operatorname{rank}(A + B) \ge \operatorname{rank}(AA^T + BA^T)$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第（1）问看到 $A^T = A^*$，两边左乘 $A$ 立刻触发母公式 $AA^* = |A|I$，得到 $AA^T = |A|I$！最关键的破局点是利用实矩阵格拉姆同秩 $r(AA^T) = r(A)$ 结合 $A\neq O$ 排除 $|A|=0$ 的可能！

**完整解答**：

（1）在已知 $A^T = A^*$ 两边同时左乘 $A$，结合伴随矩阵恒等式 $AA^* = \det(A)I$，得

$$
A A^T = A A^* = \det(A) I.
$$

先证 $\det(A) \neq 0$（反证法）：假设 $\det(A) = 0$，则上式变为 $AA^T = O$。因为 $A$ 是**实矩阵**，由实矩阵同秩定理 $\operatorname{rank}(AA^T) = \operatorname{rank}(A)$ 立得 $\operatorname{rank}(A) = 0 \implies A = O$，与题设 $A \neq O$ 矛盾！因此必有 $\det(A) \neq 0$。

再定 $\det(A)$ 的具体数值：对 $A^T = A^*$ 两边取 $n$ 阶行列式，利用 $\det(A^T)=\det(A)$ 与 $\det(A^*)=(\det A)^{n-1}$ 得

$$
\det(A) = (\det A)^{n-1}.
$$

另外，任取非零列向量 $\boldsymbol{x}=(1,0,\dots,0)^T$，因 $A$ 可逆故 $A^T\boldsymbol{x}\neq\boldsymbol{0}$，在 $AA^T = \det(A)I$ 两边左乘 $\boldsymbol{x}^T$、右乘 $\boldsymbol{x}$ 得 $\lVert A^T\boldsymbol{x}\rVert^2 = \det(A)\lVert\boldsymbol{x}\rVert^2 > 0$，故实数 **$\det(A) > 0$**！（这就连偶数阶可能冒出的 $-1$ 都彻底排除了！）结合 $\det(A) = (\det A)^{n-1}$ 且 $\det(A) > 0, n\ge 3$，唯一正实根为 **$\det(A) = 1$**！
代回 $AA^T = \det(A)I$ 即得 $AA^T = I$，故 $A$ 是行列式为 $1$ 的第一类正交矩阵。

（2）由矩阵乘积的秩不超过任一因子的秩（行组合视角：$AB$ 的每一行均为 $B$ 各行的线性组合），直接有 $\operatorname{rank}(AB) \le \operatorname{rank}(B)$，即 $\operatorname{rank}(AB) - \operatorname{rank}(B) \le 0$；
而 $AA^T + BA^T = (A + B)A^T$，再次应用乘积秩上界立得

$$
\operatorname{rank}(AA^T + BA^T) = \operatorname{rank}\bigl((A + B)A^T\bigr) \le \operatorname{rank}(A + B).
$$

**易错提醒**：第（1）问中很多同学直接对 $AA^T = |A|I$ 取行列式得 $|A|^2 = |A|^n$，如果没先利用**实矩阵正定平方和 $\lVert A^T\boldsymbol{x}\rVert^2 > 0$ 锁定 $|A| > 0$**，当 $n$ 为偶数时就会漏判 $|A| = -1$ 是否可能成立，这一步符号推理正是拉开区分度的采分点！

</details>

**综合自测 3（2023 秋期末大题原题：矩阵乘法列视角 + 正交补 + 实对称谱分解 + 高次幂）**：已知 $3$ 阶**实对称矩阵** $A$ 的行列式 $|A| = 9$，且满足 $AB = C$，其中

$$
B = \begin{pmatrix}
1 & 1 \\
1 & -2 \\
1 & 1
\end{pmatrix}, \qquad
C = \begin{pmatrix}
3 & 3 \\
3 & -6 \\
3 & 3
\end{pmatrix}.
$$

（1）求矩阵 $A$；
（2）计算矩阵高次幂 $(A - 2I)^{10}$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：千万别设 $A$ 有 6 个未知元素硬列方程！用第 6 讲的**列切片视角**看 $AB = C$：观察到 $C = 3B$，说明 $B$ 的第 1 列和第 2 列**全都是 $A$ 属于特征值 $3$ 的特征向量**！再用 $|A|=9$ 秒出第 3 个特征值，用第 8 讲谱分解一行写出 $A$，还能顺手发现 $A - 2I$ 的特征值是 $1, 1, -1$（正交对称对合阵！），偶次幂连算都不用算！

**完整解答**：

（1）记 $B$ 的两个列向量为 $\boldsymbol{b}_1 = (1, 1, 1)^T$，$\boldsymbol{b}_2 = (1, -2, 1)^T$。观察右端矩阵 $C$ 恰有 $C = (3\boldsymbol{b}_1,\ 3\boldsymbol{b}_2)$，按列切开 $AB = C$ 得

$$
A\boldsymbol{b}_1 = 3\boldsymbol{b}_1, \qquad A\boldsymbol{b}_2 = 3\boldsymbol{b}_2.
$$

因为 $\boldsymbol{b}_1, \boldsymbol{b}_2$ 线性无关（且恰好已有 $\boldsymbol{b}_1^T\boldsymbol{b}_2 = 1 - 2 + 1 = 0$ 互相正交！），故 $\lambda_1 = \lambda_2 = 3$ 是 $A$ 的二重特征值。
再由特征值乘积等于行列式：$\lambda_1\lambda_2\lambda_3 = |A| = 9 \implies 3\times 3\times \lambda_3 = 9 \implies$ **$\lambda_3 = 1$**！

因为 $A$ 是实对称矩阵，属于 $\lambda_3 = 1$ 的特征向量 $\boldsymbol{b}_3$ 必垂直于 $\boldsymbol{b}_1$ 和 $\boldsymbol{b}_2$：由 $x_1+x_2+x_3=0$ 且 $x_1-2x_2+x_3=0$ 口算得 $x_2=0, x_1=-x_3$，取 $\boldsymbol{b}_3 = (1, 0, -1)^T$，单位化得 $\boldsymbol{q}_3 = \dfrac{1}{\sqrt{2}}(1, 0, -1)^T$。
利用二重特征值谱分解捷径 $A = 3(I - \boldsymbol{q}_3\boldsymbol{q}_3^T) + 1\boldsymbol{q}_3\boldsymbol{q}_3^T = 3I - 2\boldsymbol{q}_3\boldsymbol{q}_3^T$：

$$
A = \begin{pmatrix}3&0&0\\0&3&0\\0&0&3\end{pmatrix} - 2\cdot \frac{1}{2}\begin{pmatrix}1\\0\\-1\end{pmatrix}(1, 0, -1) = \begin{pmatrix}3&0&0\\0&3&0\\0&0&3\end{pmatrix} - \begin{pmatrix}1&0&-1\\0&0&0\\-1&0&1\end{pmatrix} = \begin{pmatrix} 2 & 0 & 1 \\ 0 & 3 & 0 \\ 1 & 0 & 2 \end{pmatrix}.
$$

（验算：$|A| = 3\times(4-1) = 9$，$A\boldsymbol{b}_1 = (3,3,3)^T$，$A\boldsymbol{b}_2 = (3,-6,3)^T$，完全正确！）

（2）考察矩阵 $M = A - 2I$：由于 $A$ 正交相似于 $\Lambda = \operatorname{diag}(3, 3, 1)$（即 $Q^TAQ = \Lambda$），故

$$
Q^T(A - 2I)Q = \Lambda - 2I = \operatorname{diag}(3-2,\ 3-2,\ 1-2) = \operatorname{diag}(1,\ 1,\ -1)!
$$

而对角阵 $\operatorname{diag}(1, 1, -1)$ 的偶次幂（甚至平方）直接就是**单位矩阵 $I$**！因此

$$
(A - 2I)^{10} = Q \bigl(\operatorname{diag}(1, 1, -1)\bigr)^{10} Q^T = Q I Q^T = QQ^T = I = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}!
$$

（直接手算也极快：$A - 2I = \begin{pmatrix}0&0&1\\0&1&0\\1&0&0\end{pmatrix}$ 本身就是初等对换矩阵 $E(1,3)$，对换偶数次复原为单位阵 $I$！）

**易错提醒**：这道期末大题把“矩阵乘法按列读特征向量”、“行列式韦达求第 3 根”、“实对称正交谱分解”和“平移特征值算高次幂”四章精华熔于一炉。以后凡是见到已知 $AB = kB$ 或给出 $A\boldsymbol{\alpha}_i$ 的具体列结果，第一反应就是直接读特征值与特征向量！

</details>

**综合自测 4（二次型正定证明 + Jordan 标准形与最小多项式综合）**：
（1）设 $A, B$ 为同阶实对称矩阵，其中 $B$ 是正定矩阵。证明：当实数 $t$ 充分大时，$tB + A$ 必为正定矩阵（2022 秋期末压轴题）；
（2）设 $4$ 阶复方阵 $M$ 的特征多项式为 $(\lambda + 1)^4$，最小多项式为 $(\lambda + 1)^2$，且 $\operatorname{rank}(M + I) = 1$。写出 $M$ 的 Jordan 标准形，并判断 $M$ 与转置 $M^T$ 是否相似。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第（1）问不能直接把 $tB$ 和 $A$ 的特征值相加（因为 $A,B$ 未必可同时正交对角化！），必须先利用 $B$ 正定拆出可逆矩阵 $C$ 使 $C^TBC = I$，把 $tB+A$ **合同变换**成 $tI + C^TAC$，再用实对称阵特征值有界性一举攻克！第（2）问结合最大块阶数 $=2$ 与几何重数 $4 - 1 = 3$ 锁死唯一 Jordan 形。

**完整解答**：

（1）因为 $B$ 是 $n$ 阶正定矩阵，故 $B$ 与单位矩阵 $I$ 合同，即存在**可逆实矩阵 $C$** 使得 $C^T B C = I$。
对实对称矩阵 $tB + A$ 施以相同的可逆合同变换：

$$
C^T (tB + A) C = t(C^T B C) + C^T A C = tI + D, \qquad \text{其中 } D = C^T A C.
$$

因为 $A$ 实对称，故 $D^T = (C^TAC)^T = C^TA^TC = D$ 也是**实对称矩阵**，其全部特征值均为实数，记为 $\mu_1, \mu_2, \dots, \mu_n \in \mathbb{R}$。
于是实对称矩阵 $tI + D$ 的全部特征值为 $t + \mu_1,\ t + \mu_2,\ \dots,\ t + \mu_n$。
取定常数 $t_0 = \max_{1\le i\le n}(-\mu_i)$，则当实数 **$t > t_0$**（充分大）时，对所有 $i=1,\dots,n$ 恒有 $t + \mu_i > 0$，故 $tI + D$ 为正定矩阵！
最后，因为可逆合同变换不改变矩阵的正定性（$tB + A = (C^{-1})^T (tI + D) C^{-1}$），当 $t > t_0$ 时 $tB + A$ 必为正定矩阵。

（2）$M$ 的唯一特征值为 $\lambda = -1$，代数重数为 $4$：

- 最小多项式为 $(\lambda + 1)^2 \implies$ 最大 Jordan 块的阶数恰好为 **$2$**；
- $\operatorname{rank}(M + I) = 1 \implies$ 属于 $\lambda = -1$ 的 Jordan 块总个数为 $4 - 1 = 3$ 个！

将 $4$ 拆成 $3$ 个不超过 $2$ 的正整数之和，唯一拆法为 $2 + 1 + 1$。故 $M$ 的 Jordan 标准形为

$$
J = \operatorname{diag}\bigl(J_2(-1),\ J_1(-1),\ J_1(-1)\bigr) = \begin{pmatrix}
-1 & 1 & 0 & 0 \\
0 & -1 & 0 & 0 \\
0 & 0 & -1 & 0 \\
0 & 0 & 0 & -1
\end{pmatrix}.
$$

进一步判断 $M$ 与 $M^T$ 是否相似：因为转置不改变任何次幂的秩——对任意 $k \ge 1$，恒有

$$
\operatorname{rank}\bigl((M^T - \lambda I)^k\bigr) = \operatorname{rank}\Bigl(\bigl((M - \lambda I)^k\bigr)^T\Bigr) = \operatorname{rank}\bigl((M - \lambda I)^k\bigr),
$$

所以**任意复方阵 $M$ 与它的转置 $M^T$ 拥有完全相同的秩序列与完全相同的 Jordan 标准形，从而任意方阵 $M$ 必与自身的转置 $M^T$ 相似**！

**易错提醒**：第（1）问中千万不要犯“设 $B$ 的特征值为 $\beta_i$、$A$ 的特征值为 $\alpha_i$，则 $tB+A$ 的特征值为 $t\beta_i + \alpha_i$”的致命逻辑错误——两个不交换的矩阵相加，特征值根本不等于特征值相加！先用 $C^TBC=I$ 把正定阵 $B$ 合同化为单位阵 $I$，才是处理“两个实对称矩阵一正定一任意”的标准桥接大法（这招也叫双二次型同时合同对角化）。

</details>
