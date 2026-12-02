---
title: "第 2 讲：几何变换、旋转与四元数"
description: "推导基本仿射矩阵、复合变换乘法顺序、法向量逆转置公式、Rodrigues 轴角旋转，并拆穿欧拉角万向节死锁与单位四元数 SLERP 插值"
date: 2026-08-27
updated: 2026-12-02
---

上一讲我们用四维齐次坐标把“点”与“方向”装进了同一个 $4 \times 4$ 矩阵框架。这一讲我们要动手操纵三维物体：把它放大缩小、推到指定位置、绕任意中心或任意空间轴旋转，并且在做关键帧动画时让物体的姿态平滑过渡。

这中间藏着图形学初学者常踩的四个坑：矩阵连乘顺序写反导致物体飞出屏幕、给模型做非均匀缩放后光照法线偏斜、用欧拉角旋转遇到万向节死锁，以及直接线性插值旋转矩阵把刚体压扁。我们顺着底层数学机制逐一拆解。

## 1. 基本变换矩阵：缩放、切变、旋转与平移

### 缩放与反射（Scale & Reflection）

沿坐标轴按比例 $(s_x, s_y, s_z)$ 伸缩，只需改变对角线元素。若某个比例因子取 $-1$（例如 $s_x = -1$），就变成关于坐标平面的镜像反射：

$$
S(s_x, s_y, s_z) = \begin{pmatrix} s_x & 0 & 0 & 0 \\ 0 & s_y & 0 & 0 \\ 0 & 0 & s_z & 0 \\ 0 & 0 & 0 & 1 \end{pmatrix}
$$

当 $s_x = s_y = s_z$ 时称为均匀缩放（Isotropic Scaling）；只要三轴比例不全相等，就是非均匀缩放，它会改变夹角并扭曲法线方向。

### 切变（Shear）

想象桌面上摞着一叠扑克牌，底面贴着桌面不动（$y = 0$ 时水平偏移为 $0$），越往上水平向右推得越远（水平偏移量与高度 $y$ 成正比：$x' = x + a y$，$y' = y$）。这就是二维水平切变：

$$
H_x(a) = \begin{pmatrix} 1 & a \\ 0 & 1 \end{pmatrix} \begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} x + ay \\ y \end{pmatrix}
$$

更一般地（课件第 3 讲给出的紧凑向量形式），把空间任意点 $\boldsymbol{x}$ 按它在固定向量 $\boldsymbol{v}$ 上的投影距离，沿着方向 $\boldsymbol{u}$ 推移（其中 $\boldsymbol{u} \perp \boldsymbol{v}$），变换 $\boldsymbol{f}(\boldsymbol{x}) = \boldsymbol{x} + (\boldsymbol{v}\cdot\boldsymbol{x})\boldsymbol{u}$ 写成矩阵就是 **$A = I + \boldsymbol{u}\boldsymbol{v}^T$**。切变不改变图形面积或体积（$\det A = 1$），但会把直角推成锐角或钝角。

### 绕坐标轴旋转与 $R_y$ 的正负号规律

在二维平面绕原点**逆时针**旋转 $\theta$ 角，只需看两根标准基向量 $(1, 0)^T$ 和 $(0, 1)^T$ 转到了哪里：$(1, 0)^T \mapsto (\cos\theta, \sin\theta)^T$，$(0, 1)^T \mapsto (-\sin\theta, \cos\theta)^T$。把变换后的两根新基按列排进矩阵，得到：

$$
R_{2\text{D}}(\theta) = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}
$$

推广到三维右手系，绕哪根坐标轴旋转，哪一坐标就保持不变（对应行列为 $1$ 和 $0$）：

$$
R_x(\theta) = \begin{pmatrix} 1 & 0 & 0 & 0 \\ 0 & \cos\theta & -\sin\theta & 0 \\ 0 & \sin\theta & \cos\theta & 0 \\ 0 & 0 & 0 & 1 \end{pmatrix}, \quad
R_z(\theta) = \begin{pmatrix} \cos\theta & -\sin\theta & 0 & 0 \\ \sin\theta & \cos\theta & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{pmatrix}
$$

唯独绕 $y$ 轴旋转 $R_y(\theta)$，它的 $-\sin\theta$ 在左下角、$+\sin\theta$ 在右上角，恰好和 $R_x, R_z$ 相反：

$$
R_y(\theta) = \begin{pmatrix} \cos\theta & 0 & \sin\theta & 0 \\ 0 & 1 & 0 & 0 \\ -\sin\theta & 0 & \cos\theta & 0 \\ 0 & 0 & 0 & 1 \end{pmatrix}
$$

不用死背符号，用右手循环定则检验即可：绕 $x$ 轴是 $\boldsymbol{y} \to \boldsymbol{z}$（$\boldsymbol{y}\times\boldsymbol{z}=\boldsymbol{x}$），绕 $z$ 轴是 $\boldsymbol{x} \to \boldsymbol{y}$（$\boldsymbol{x}\times\boldsymbol{y}=\boldsymbol{z}$），而绕 $y$ 轴右手大拇指朝 $+y$ 时，四指是从 **$\boldsymbol{z}$ 转向 $\boldsymbol{x}$**（$\boldsymbol{z}\times\boldsymbol{x}=\boldsymbol{y}$）。所以 $(0, 0, 1)^T$ 转过小正角 $\theta$ 后落到 $(\sin\theta, 0, \cos\theta)^T$，第 3 列自然是 $(\sin\theta, 0, \cos\theta, 0)^T$。

### 齐次平移与分块仿射形式

把三维线性变换 $3 \times 3$ 矩阵 $A$ 与三维平移向量 $\boldsymbol{t} = (t_x, t_y, t_z)^T$ 合进 $4 \times 4$ 齐次矩阵，任意**仿射变换**（Affine Transformation）都具有统一的分块形状（左上角负责线性旋转缩放切变，右上角负责平移，底行恒为 $(0, 0, 0, 1)$）：

$$
M_{\text{affine}} = \begin{pmatrix} a_{11} & a_{12} & a_{13} & t_x \\ a_{21} & a_{22} & a_{23} & t_y \\ a_{31} & a_{32} & a_{33} & t_z \\ 0 & 0 & 0 & 1 \end{pmatrix} = \begin{pmatrix} A & \boldsymbol{t} \\ \boldsymbol{0}^T & 1 \end{pmatrix}
$$

它等价于**先对点做线性变换 $A\boldsymbol{p}$，再加上平移 $\boldsymbol{t}$**。

## 2. 复合变换顺序规律与变换谱系

列向量约定下，把点 $\boldsymbol{p}$ 先经过变换 $M_1$、再经过 $M_2$、最后经过 $M_3$，矩阵从右往左依次左乘：

$$
\boldsymbol{p}' = M_3 (M_2 (M_1 \boldsymbol{p})) = (M_3 M_2 M_1) \boldsymbol{p}
$$

**核心原则：离列向量 $\boldsymbol{p}$ 越近的矩阵，越先执行。**

### 数值对比：顺序颠倒的后果

拿二维点 $\boldsymbol{p} = (1, 2, 1)^T$ 对比“均匀放大 $2$ 倍 $S(2,2)$”与“平移 $T(3, 1)$”两种顺序：

- **先放大、再平移**（$T S \boldsymbol{p}$）：$(1, 2) \xrightarrow{S} (2, 4) \xrightarrow{T} (5, 5)$，复合矩阵为 $\begin{pmatrix} 2 & 0 & 3 \\ 0 & 2 & 1 \\ 0 & 0 & 1 \end{pmatrix}$；
- **先平移、再放大**（$S T \boldsymbol{p}$）：$(1, 2) \xrightarrow{T} (4, 3) \xrightarrow{S} (8, 6)$，复合矩阵为 $\begin{pmatrix} 2 & 0 & 6 \\ 0 & 2 & 2 \\ 0 & 0 & 1 \end{pmatrix}$。后执行的放大不仅放大了物体本身，**连同刚才平移出去的位移 $(3, 1)$ 也一并放大成了 $(6, 2)$**。

### 固定套路：绕任意不动点 $\boldsymbol{c}$ 旋转

标准旋转矩阵 $R(\theta)$ 只能绕坐标原点 $(0,0,0)$ 转。如果要让三角形绕它自己的重心 $\boldsymbol{c}$（正如本课作业一 `rotate_norm` 所要求）旋转 $\theta$ 角，只需拆成三步基础动作：

1. 先把旋转中心 $\boldsymbol{c}$ 平移回原点：$T(-\boldsymbol{c})$；
2. 绕原点执行旋转：$R(\theta)$；
3. 把中心从原点平移回原来的位置 $\boldsymbol{c}$：$T(\boldsymbol{c})$。

按“先做放右边、后做放左边”拼成单个复合矩阵：

$$
M = T(\boldsymbol{c}) \, R(\theta) \, T(-\boldsymbol{c})
$$

检查有没有写反时，把不动点 $\boldsymbol{c}$ 代进去验算：$T(-\boldsymbol{c})\boldsymbol{c} = \boldsymbol{0} \xrightarrow{R} \boldsymbol{0} \xrightarrow{T(\boldsymbol{c})} \boldsymbol{c}$，中心点保持不动，顺序无误。

### 几何变换的五层谱系

从最严格到最宽泛，不同变换保留的几何不变量逐层递减：

| 变换类型 | 允许的基本操作 | 3D 自由度 | 保留的几何不变量 | 矩阵特征 |
| :--- | :--- | :---: | :--- | :--- |
| **刚体变换**（Rigid-Body） | 旋转 $+$ 平移 | $6$ | 距离、夹角、面积/体积、平行性 | 左上 $3\times 3$ 为正交阵且 $\det=1$，底行 $(0,0,0,1)$ |
| **相似变换**（Similarity） | 刚体 $+$ 均匀缩放 | $7$ | 夹角、长度比值、平行性 | 左上 $3\times 3$ 为 $sR$，底行 $(0,0,0,1)$ |
| **线性变换**（Linear） | 旋转、任意缩放、反射、切变 | $9$ | 原点不动、直线仍为直线、平行性 | 右上平移列为 $\boldsymbol{0}$，底行 $(0,0,0,1)$ |
| **仿射变换**（Affine） | 线性变换 $+$ 平移 | $12$ | **平行线变换后仍然平行**、共线线段比例 | 底行恒为 $(0,0,0,1)$ |
| **投影变换**（Projective） | 全部可逆 $4\times 4$ 齐次矩阵 | $15$ | 直线仍映射为直线（平行线可汇聚于灭点） | 底行非 $(0,0,0,1)$，改变 $w$ 分量 |

## 3. 法向量变换：为什么必须乘逆转置矩阵 $(M^{-1})^T$

很多初学者写第一个顶点着色器时，会直接写出 `fragNormal = mat3(M) * norm`。当物体只做平移、旋转和等比缩放时，画面看不出异样；可一旦把一个球沿 $x$ 轴压扁一半做成椭球，高光和明暗立刻偏斜。

### 直观二维反例：看清法线是怎么歪掉的

在二维平面取一条连接 $(1, 0)$ 与 $(0, 1)$ 的斜边：

- 沿着斜边的切向量为 $\boldsymbol{t} = (0, 1)^T - (1, 0)^T = (-1, 1)^T$；
- 垂直于斜边的外法向量为 $\boldsymbol{n} = (1, 1)^T$（验证 $\boldsymbol{t} \cdot \boldsymbol{n} = -1 + 1 = 0$，严格垂直）。

现在对图形施加非均匀缩放 $A = \begin{pmatrix} 0.5 & 0 \\ 0 & 1 \end{pmatrix}$（水平压窄一半，竖直不变）：

- 两个端点移到了 $(0.5, 0)$ 和 $(0, 1)$，因此变形后斜边的真实切向量是 $\boldsymbol{t}' = A\boldsymbol{t} = (-0.5, 1)^T$；
- **错误做法**：如果让法向量也直接乘 $A$，会得到 $\boldsymbol{n}_{\text{wrong}} = A\boldsymbol{n} = (0.5, 1)^T$。算一下它与新斜边的点积：$\boldsymbol{t}' \cdot \boldsymbol{n}_{\text{wrong}} = (-0.5)\times 0.5 + 1\times 1 = +0.75 \neq 0$。原本 $90^\circ$ 的垂直关系变成了锐角，表面变陡之后法线本该更趋于水平，直接乘 $A$ 反而把它往竖直方向挤过去了。

### 代数推导：守住切平面的正交关系

法向量之所以不能照搬顶点变换，是因为它并非连接表面两点的位移，而是由**与表面任意切向量垂直**这一几何关系定义的。

设模型矩阵左上角的 $3 \times 3$ 可逆线性部分为 $A$（方向向量的 $w=0$，第 4 列平移对切向量和法向量均不起作用）。表面上任意切向量 $\boldsymbol{t}$ 连接表面无限接近的两点，变换后的新切向量满足 $\boldsymbol{t}' = A\boldsymbol{t}$。

已知变换前 $\boldsymbol{t} \perp \boldsymbol{n}$，写成矩阵乘法即 $\boldsymbol{n}^T \boldsymbol{t} = 0$。我们要找一个变换法线的 $3 \times 3$ 矩阵 $Q$，使得新法线 $\boldsymbol{n}' = Q\boldsymbol{n}$ 与新切向量 $\boldsymbol{t}' = A\boldsymbol{t}$ **依然处处垂直**：

$$
(\boldsymbol{n}')^T \boldsymbol{t}' = (Q\boldsymbol{n})^T (A\boldsymbol{t}) = \boldsymbol{n}^T (Q^T A) \boldsymbol{t} = 0
$$

对比原始条件 $\boldsymbol{n}^T I \boldsymbol{t} = 0$，只要令中间的 $Q^T A = I$，正交性就对一切切向量恒成立。解出 $Q$：

$$
Q^T = A^{-1} \implies Q = (A^{-1})^T, \qquad \boldsymbol{n}' = \operatorname{normalize}\!\left((A^{-1})^T \boldsymbol{n}\right)
$$

代回刚才的二维反例检验：$A = \operatorname{diag}(0.5, 1)$，逆转置为 $(A^{-1})^T = \operatorname{diag}(2, 1)$，算出新法线 $\boldsymbol{n}' = (2, 1)^T$，与新切向量 $\boldsymbol{t}' = (-0.5, 1)^T$ 的点积为 $(-0.5)\times 2 + 1\times 1 = 0$，恢复正交。

当 $A = R$ 是纯旋转（正交矩阵）时，$R^{-1} = R^T$，于是 $(R^{-1})^T = (R^T)^T = R$，逆转置退化回原矩阵本身。因此在太阳系大作业 `PLANET_VERTEX_SHADER` 中，通用写法是 `frag_normal = mat3(transpose(inverse(M))) * norm;`（实际工程中常在 CPU 端每帧算好一次逆转置矩阵作为 `uniform mat3 normalMatrix` 传入 Shader，省去每个顶点重复求逆的开销）。

**思考与小练 1**：把二维平面上的单位圆先沿 $x$ 轴拉伸 $3$ 倍、沿 $y$ 轴压缩为 $\frac{1}{2}$，再逆时针旋转 $90^\circ$，最后平移 $(10, -5)$。请写出作用在点 $(x, y, 1)^T$ 上的 $3 \times 3$ 齐次变换矩阵 $M$，并求出原本圆上点 $(\frac{\sqrt{2}}{2}, \frac{\sqrt{2}}{2})$ 处的外法线 $\boldsymbol{n} = (\frac{\sqrt{2}}{2}, \frac{\sqrt{2}}{2})^T$ 变换后的新单位外法线。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：复合矩阵按右乘顺序为 $M = T(10,-5) R(90^\circ) S(3, 0.5)$；法线变换忽略平移，只取左上角 $2\times 2$ 子矩阵 $A = R(90^\circ) S(3, 0.5)$ 计算 $(A^{-1})^T \boldsymbol{n}$ 并归一化。

**完整解答**：

1. **点变换齐次矩阵 $M$**：$\cos 90^\circ = 0, \sin 90^\circ = 1$，故

   $$
   M = \begin{pmatrix} 1 & 0 & 10 \\ 0 & 1 & -5 \\ 0 & 0 & 1 \end{pmatrix} \begin{pmatrix} 0 & -1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix} \begin{pmatrix} 3 & 0 & 0 \\ 0 & 0.5 & 0 \\ 0 & 0 & 1 \end{pmatrix} = \begin{pmatrix} 0 & -0.5 & 10 \\ 3 & 0 & -5 \\ 0 & 0 & 1 \end{pmatrix}
   $$

2. **法向量逆转置计算**：左上角线性子块 $A = R(90^\circ) S(3, 0.5)$。利用反序律与旋转阵性质 $(R^{-1})^T = R$：

   $$
   (A^{-1})^T = \bigl(S^{-1} R^{-1}\bigr)^T = (R^{-1})^T (S^{-1})^T = R(90^\circ) \begin{pmatrix} \frac{1}{3} & 0 \\ 0 & 2 \end{pmatrix} = \begin{pmatrix} 0 & -2 \\ \frac{1}{3} & 0 \end{pmatrix}
   $$

   作用在原法线 $\boldsymbol{n} = (\frac{\sqrt{2}}{2}, \frac{\sqrt{2}}{2})^T$ 上（求单位向量时公共正因子 $\frac{\sqrt{2}}{2}$ 可直接约去）：

   $$
   \tilde{\boldsymbol{n}}' = \begin{pmatrix} 0 & -2 \\ \frac{1}{3} & 0 \end{pmatrix} \begin{pmatrix} 1 \\ 1 \end{pmatrix} = \begin{pmatrix} -2 \\ \frac{1}{3} \end{pmatrix} = \frac{1}{3} \begin{pmatrix} -6 \\ 1 \end{pmatrix}
   $$

   归一化得新单位外法线：

   $$
   \hat{\boldsymbol{n}}' = \frac{1}{\sqrt{37}} \begin{pmatrix} -6 \\ 1 \end{pmatrix} = \left(-\frac{6}{\sqrt{37}}, \frac{1}{\sqrt{37}}\right)^T
   $$

**易错提醒**：计算 $(RS)^{-T}$ 时，拆成 $R S^{-T}$ 比先把 $A$ 乘出来再求逆快得多，几何意义也很清晰——先对各轴缩放取倒数修正法线斜率，再随刚体一起旋转。

</details>

## 4. 绕任意轴旋转（Rodrigues 公式）与欧拉角万向节死锁

### Rodrigues 旋转公式的几何三步推导

给定一根穿过原点的**单位旋转轴** $\hat{\boldsymbol{u}} = (u_x, u_y, u_z)^T$ 和右手螺旋旋转角 $\theta$，任意向量 $\boldsymbol{r}$ 转过 $\theta$ 后的新向量 $\boldsymbol{r}'$ 该怎么求？

顺着上一讲的正交分解，三步即可推完：

1. **拆出平行轴与垂直圆盘分量**：把 $\boldsymbol{r}$ 沿轴 $\hat{\boldsymbol{u}}$ 分解为平行分量 $\boldsymbol{r}_{\parallel}$ 和垂直于轴的圆盘半径向量 $\boldsymbol{r}_{\perp}$：

   $$
   \boldsymbol{r}_{\parallel} = (\hat{\boldsymbol{u}} \cdot \boldsymbol{r})\hat{\boldsymbol{u}}, \qquad \boldsymbol{r}_{\perp} = \boldsymbol{r} - (\hat{\boldsymbol{u}} \cdot \boldsymbol{r})\hat{\boldsymbol{u}}
   $$

2. **在垂直圆盘平面内构造正交伴侣向量**：旋转过程中，沿着转轴的 $\boldsymbol{r}_{\parallel}$ 保持不动，只有 $\boldsymbol{r}_{\perp}$ 在垂直于 $\hat{\boldsymbol{u}}$ 的圆平面里画圆弧。要在该平面内旋转 $\theta$ 角，还需要一根与 $\boldsymbol{r}_{\perp}$ 垂直且等长的切向向量，直接用转轴叉乘 $\boldsymbol{r}$：

   $$
   \boldsymbol{w} = \hat{\boldsymbol{u}} \times \boldsymbol{r}_{\perp} = \hat{\boldsymbol{u}} \times \boldsymbol{r}
   $$

   （因为 $\hat{\boldsymbol{u}} \times \boldsymbol{r}_{\parallel} = \boldsymbol{0}$，且 $\hat{\boldsymbol{u}} \perp \boldsymbol{r}_{\perp}$、$\lVert \hat{\boldsymbol{u}} \rVert = 1$，所以 $\boldsymbol{w}$ 的模长与 $\boldsymbol{r}_{\perp}$ 相等，方向指向逆时针转 $90^\circ$ 的位置。）

3. **按圆周旋转合成**：$\boldsymbol{r}_{\perp}$ 转过 $\theta$ 角后变为 $\cos\theta \, \boldsymbol{r}_{\perp} + \sin\theta \, \boldsymbol{w}$，再加上不动的 $\boldsymbol{r}_{\parallel}$，整理即得 **Rodrigues 旋转公式**：

   $$
   \begin{aligned}
   \boldsymbol{r}' &= \boldsymbol{r}_{\parallel} + \cos\theta \, \boldsymbol{r}_{\perp} + \sin\theta \, (\hat{\boldsymbol{u}} \times \boldsymbol{r}) \\
   &= \cos\theta \, \boldsymbol{r} + (1 - \cos\theta)(\hat{\boldsymbol{u}} \cdot \boldsymbol{r})\hat{\boldsymbol{u}} + \sin\theta \, (\hat{\boldsymbol{u}} \times \boldsymbol{r})
   \end{aligned}
   $$

利用 $(\hat{\boldsymbol{u}} \cdot \boldsymbol{r})\hat{\boldsymbol{u}} = (\hat{\boldsymbol{u}}\hat{\boldsymbol{u}}^T)\boldsymbol{r}$ 以及反对称矩阵 $\hat{\boldsymbol{u}} \times \boldsymbol{r} = [\hat{\boldsymbol{u}}]_{\times}\boldsymbol{r}$，提出列向量 $\boldsymbol{r}$，就得到作业一 `rotate_norm` 函数里使用的 $3 \times 3$ 轴角旋转矩阵：

$$
R(\hat{\boldsymbol{u}}, \theta) = \cos\theta \, I + (1 - \cos\theta)\hat{\boldsymbol{u}}\hat{\boldsymbol{u}}^T + \sin\theta \begin{pmatrix} 0 & -u_z & u_y \\ u_z & 0 & -u_x \\ -u_y & u_x & 0 \end{pmatrix}
$$

### 欧拉角为什么会发生万向节死锁（Gimbal Lock）

飞行模拟器和建模面板常把三维旋转拆成绕三根坐标轴依次旋转三个角度——翻滚角（Roll）、俯仰角（Pitch）、偏航角（Yaw），即**欧拉角**（Euler Angles）。例如课件第 3 讲采用的复合顺序：

$$
R_{xyz}(\theta_x, \theta_y, \theta_z) = R_x(\theta_x) R_y(\theta_y) R_z(\theta_z)
$$

欧拉角直观好调，但它存在参数化奇异点：当中间那根轴的旋转角 $\theta_y = \frac{\pi}{2}$（抬头或低头刚好 $90^\circ$）时，$\cos\frac{\pi}{2} = 0, \sin\frac{\pi}{2} = 1$，把三张矩阵乘出来：

$$
\begin{aligned}
R_{xyz}\!\left(\theta_x, \frac{\pi}{2}, \theta_z\right) &= \begin{pmatrix} 1 & 0 & 0 \\ 0 & \cos\theta_x & -\sin\theta_x \\ 0 & \sin\theta_x & \cos\theta_x \end{pmatrix} \begin{pmatrix} 0 & 0 & 1 \\ 0 & 1 & 0 \\ -1 & 0 & 0 \end{pmatrix} \begin{pmatrix} \cos\theta_z & -\sin\theta_z & 0 \\ \sin\theta_z & \cos\theta_z & 0 \\ 0 & 0 & 1 \end{pmatrix} \\[4pt]
&= \begin{pmatrix} 0 & 0 & 1 \\ \sin\theta_x \cos\theta_z + \cos\theta_x \sin\theta_z & -\sin\theta_x \sin\theta_z + \cos\theta_x \cos\theta_z & 0 \\ -\cos\theta_x \cos\theta_z + \sin\theta_x \sin\theta_z & \cos\theta_x \sin\theta_z + \sin\theta_x \cos\theta_z & 0 \end{pmatrix} \\[4pt]
&= \begin{pmatrix} 0 & 0 & 1 \\ \sin(\theta_x + \theta_z) & \cos(\theta_x + \theta_z) & 0 \\ -\cos(\theta_x + \theta_z) & \sin(\theta_x + \theta_z) & 0 \end{pmatrix}
\end{aligned}
$$

结果矩阵里 **$\theta_x$ 和 $\theta_z$ 合并成了单一变量 $(\theta_x + \theta_z)$**。此时无论调节 $\theta_x$ 还是调节 $\theta_z$，物体都在绕世界空间的同一根轴旋转，原本 3 个旋转自由度丢失了 1 个，这就是**万向节死锁**（Gimbal Lock）。

那能不能直接对首尾两帧的旋转矩阵做逐元素线性插值 $(1-t)R_0 + tR_1$？同样行不通。例如 $R_0 = R_z(0^\circ) = I$，$R_1 = R_z(180^\circ) = \operatorname{diag}(-1, -1, 1)$，在中间时刻 $t = 0.5$ 时：

$$
0.5 R_0 + 0.5 R_1 = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}
$$

矩阵正交性被破坏，模型在动画中途直接在 $xy$ 平面坍缩成一条线。要避开万向节死锁并实现匀速刚体插值，就需要引入**单位四元数**。

## 5. 单位四元数与球面线性插值（SLERP）

### 从二维单位复数到四维四元数

在二维复平面上，把向量 $(x, y)$ 写成复数 $z = x + y\mathbf{i}$，乘上一个模长为 $1$ 的单位复数 $u = \cos\theta + \mathbf{i}\sin\theta$，根据 $\mathbf{i}^2 = -1$ 展开就是 $(x\cos\theta - y\sin\theta) + \mathbf{i}(x\sin\theta + y\cos\theta)$，对应二维逆时针旋转 $\theta$ 角。

1843 年哈密顿将复数推广到三维旋转，引入**三个虚部单位** $\mathbf{i}, \mathbf{j}, \mathbf{k}$，构成四元数（Quaternion）$q = s + x\mathbf{i} + y\mathbf{j} + z\mathbf{k}$，常简记为标量部与三维向量部的有序对 $q = (s, \boldsymbol{v})$，其中 $\boldsymbol{v} = (x, y, z)^T$。虚部乘法满足右手循环与反交换律：

$$
\mathbf{i}^2 = \mathbf{j}^2 = \mathbf{k}^2 = \mathbf{i}\mathbf{j}\mathbf{k} = -1, \qquad \mathbf{i}\mathbf{j} = \mathbf{k} = -\mathbf{j}\mathbf{i}, \quad \mathbf{j}\mathbf{k} = \mathbf{i} = -\mathbf{k}\mathbf{j}, \quad \mathbf{k}\mathbf{i} = \mathbf{j} = -\mathbf{i}\mathbf{k}
$$

把两个四元数 $q_1 = (s_1, \boldsymbol{v}_1)$ 和 $q_2 = (s_2, \boldsymbol{v}_2)$ 按分配律展开合并，可浓缩为向量公式（Graßmann 积）：

$$
q_1 q_2 = (s_1 s_2 - \boldsymbol{v}_1 \cdot \boldsymbol{v}_2, \; s_1 \boldsymbol{v}_2 + s_2 \boldsymbol{v}_1 + \boldsymbol{v}_1 \times \boldsymbol{v}_2)
$$

因为包含叉积 $\boldsymbol{v}_1 \times \boldsymbol{v}_2$，四元数乘法不可交换（$q_1 q_2 \neq q_2 q_1$），与三维旋转的非交换性一致。

四元数的共轭、模长与逆定义为：

- **共轭**：$q^* = (s, -\boldsymbol{v}) = s - x\mathbf{i} - y\mathbf{j} - z\mathbf{k}$；
- **模长平方**：$\lVert q \rVert^2 = q q^* = s^2 + x^2 + y^2 + z^2$；
- **逆四元数**：$q^{-1} = \frac{q^*}{\lVert q \rVert^2}$。当 $\lVert q \rVert = 1$（**单位四元数**）时，**求逆直接等于取共轭：$q^{-1} = q^*$**，只需把虚部三个分量取反。

### 单位四元数旋转公式 $p' = q p q^{-1}$

给定单位旋转轴 $\hat{\boldsymbol{u}} = (u_x, u_y, u_z)^T$ 和旋转角 $\theta$，对应的**单位旋转四元数**用**半角 $\frac{\theta}{2}$** 构造：

$$
q = \left(\cos\frac{\theta}{2}, \; \sin\frac{\theta}{2}\hat{\boldsymbol{u}}\right) = \cos\frac{\theta}{2} + \sin\frac{\theta}{2}(u_x\mathbf{i} + u_y\mathbf{j} + u_z\mathbf{k})
$$

把待旋转的三维点或向量 $\boldsymbol{p}$ 写成标量部为 $0$ 的**纯四元数** $p = (0, \boldsymbol{p})$，旋转后的结果由双边夹心乘法给出：

$$
p' = q \, p \, q^{-1} = q \, p \, q^*
$$

为什么要取半角 $\frac{\theta}{2}$ 并左右各乘一次？如果只左乘一次 $qp$，标量部会变成 $-\sin\frac{\theta}{2}(\hat{\boldsymbol{u}}\cdot\boldsymbol{p}) \neq 0$，逃出了三维纯虚空间。而左乘 $q$、右乘 $q^*$ 时：对于平行于转轴 $\hat{\boldsymbol{u}}$ 的分量，左乘转 $+\frac{\theta}{2}$、右乘共轭转 $-\frac{\theta}{2}$ 相互抵消；对于垂直于转轴的分量，因与 $\hat{\boldsymbol{u}}$ 反对易，右乘 $q^*$ 会把负号翻正，两次 $+\frac{\theta}{2}$ 叠加正好转过完整的 $\theta$ 角，且标量部严格归零。将 $q p q^*$ 按 Graßmann 积展开化简，得到的正是上一节的 Rodrigues 公式。

若先做旋转 $q_1$、再做旋转 $q_2$，复合旋转即为四元数左乘：$p'' = q_2(q_1 p q_1^{-1})q_2^{-1} = (q_2 q_1) p (q_2 q_1)^{-1}$。另外，将 $q$ 换成 $-q$，代入 $(-q)p(-q)^{-1} = q p q^{-1}$ 结果完全不变——**四维单位球面 $S^3$ 上对径的一对单位四元数 $+q$ 和 $-q$ 表示完全相同的三维旋转**。

### 最小数值算例：用四元数把 $(1, 0, 0)$ 绕 $z$ 轴转 $90^\circ$

设转轴 $\hat{\boldsymbol{u}} = (0, 0, 1)^T$，转角 $\theta = 90^\circ$，半角 $\frac{\theta}{2} = 45^\circ$：

1. 构造单位四元数与共轭逆：$q = \frac{\sqrt{2}}{2}(1 + \mathbf{k})$，$q^* = \frac{\sqrt{2}}{2}(1 - \mathbf{k})$；
2. 待转向量纯四元数：$p = \mathbf{i}$；
3. 计算双边乘法（利用 $\mathbf{k}\mathbf{i} = \mathbf{j},\; \mathbf{i}\mathbf{k} = -\mathbf{j},\; \mathbf{j}\mathbf{k} = \mathbf{i}$）：

   $$
   p' = \frac{\sqrt{2}}{2}(1 + \mathbf{k}) \, \mathbf{i} \, \frac{\sqrt{2}}{2}(1 - \mathbf{k}) = \frac{1}{2}(\mathbf{i} + \mathbf{k}\mathbf{i})(1 - \mathbf{k}) = \frac{1}{2}(\mathbf{i} + \mathbf{j})(1 - \mathbf{k}) = \frac{1}{2}(\mathbf{i} - \mathbf{i}\mathbf{k} + \mathbf{j} - \mathbf{j}\mathbf{k}) = \frac{1}{2}(\mathbf{i} + \mathbf{j} + \mathbf{j} - \mathbf{i}) = \mathbf{j}
   $$

结果纯四元数 $\mathbf{j}$ 对应三维向量 $(0, 1, 0)^T$。

### 球面线性插值（SLERP）

所有单位四元数都位于四维空间的单位超球面 $S^3$ 上。要在起始姿态 $q_0$ 和终止姿态 $q_1$ 之间以**恒定角速度**沿最短路径旋转，不能走球内的直线弦（弦上中间点模长小于 $1$，即便重新归一化也会出现两头慢、中间快的角速度波动），而应沿着超球面上的**大圆弧**等角步进，即 **SLERP**（Spherical Linear Interpolation）：

先用四维点积算出两四元数在 $S^3$ 上的夹角 $\Omega$：

$$
\cos\Omega = q_0 \cdot q_1 = s_0 s_1 + x_0 x_1 + y_0 y_1 + z_0 z_1
$$

- **最短路径符号修正**：因为 $q_1$ 和 $-q_1$ 代表同一个三维姿态，若算出来 $q_0 \cdot q_1 < 0$（说明 $\Omega > 90^\circ$，走了优弧），**必须先把 $q_1$ 整体取反令 $q_1 \leftarrow -q_1$**（同时 $\cos\Omega \leftarrow -\cos\Omega$），保证夹角落在 $[0, 90^\circ]$ 内走最短劣弧；
- **小角度退化保护**：当 $\Omega \to 0$（如 $\cos\Omega > 0.9995$）时，分母 $\sin\Omega \to 0$ 会引起除零误差，此时退化为线性插值 $(1-t)q_0 + t q_1$ 再归一化即可；
- **一般情况下的 SLERP 公式**（等价于幂形式 $q(t) = (q_1 q_0^{-1})^t q_0$）：

  $$
  \operatorname{Slerp}(q_0, q_1; t) = \frac{\sin\bigl((1 - t)\Omega\bigr)}{\sin\Omega} q_0 + \frac{\sin(t\Omega)}{\sin\Omega} q_1, \qquad t \in [0, 1]
  $$

实际图形引擎中，**欧拉角**用于属性面板交互输入，**单位四元数**用于存储骨骼动画姿态与执行 SLERP 插值，提交 GPU 绘制前再转换为 **$4 \times 4$ 矩阵**合入 MVP 流水线。

**思考与小练 2**：设点 $P(2, 0, 0)$ 需要绕穿过点 $C(1, 0, 0)$ 且方向为 $\hat{\boldsymbol{u}} = (0, 1, 0)^T$ 的直线按右手螺旋旋转 $90^\circ$。请一步步算出旋转后点 $P'$ 的三维坐标（提示：先平移不动点到原点，再用 $R_y(90^\circ)$ 或 Rodrigues 公式，最后平移回原位）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：旋转轴不过原点，应用“移回原点 $\to$ 旋转 $\to$ 移回原位”三步法：$\boldsymbol{p}' = \boldsymbol{c} + R(\hat{\boldsymbol{u}}, 90^\circ)(\boldsymbol{p} - \boldsymbol{c})$。

**完整解答**：

1. **平移到原点**：$\boldsymbol{r} = P - C = (2, 0, 0)^T - (1, 0, 0)^T = (1, 0, 0)^T$。
2. **绕单位轴 $\hat{\boldsymbol{u}} = (0, 1, 0)^T$ 旋转 $90^\circ$**：代入 Rodrigues 公式（$\cos 90^\circ = 0, \sin 90^\circ = 1, \hat{\boldsymbol{u}}\cdot\boldsymbol{r} = 0$）：

   $$
   \boldsymbol{r}' = \hat{\boldsymbol{u}} \times \boldsymbol{r} = (0, 1, 0)^T \times (1, 0, 0)^T = (0, 0, -1)^T
   $$

3. **平移回原位**：

   $$
   P' = C + \boldsymbol{r}' = (1, 0, 0)^T + (0, 0, -1)^T = (1, 0, -1)^T
   $$

**易错提醒**：绕 $y$ 轴正方向旋转 $90^\circ$ 时，右手拇指朝 $+y$，四指从 $+z$ 弯向 $+x$，因此 $+x$ 轴上的点会转到 **$-z$** 而不是 $+z$。用叉积 $\hat{\boldsymbol{u}} \times \boldsymbol{r}$ 计算不会搞反符号。

</details>

**思考与小练 3**：试用单位四元数表示“绕 $x$ 轴旋转 $180^\circ$”的旋转 $q_1$ 与“绕 $y$ 轴旋转 $180^\circ$”的旋转 $q_2$，通过计算四元数乘积 $q = q_2 q_1$，判断“先绕 $x$ 轴转 $180^\circ$，再绕 $y$ 轴转 $180^\circ$”整体等价于绕哪根轴转了多少度？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：注意半角是 $\frac{180^\circ}{2} = 90^\circ$，写出 $q_1, q_2$ 后直接用虚数单位乘法算出 $q_2 q_1$，再对照 $(\cos\frac{\theta}{2}, \sin\frac{\theta}{2}\hat{\boldsymbol{u}})$ 反读转轴与角度。

**完整解答**：

半角为 $90^\circ$，$\cos 90^\circ = 0, \sin 90^\circ = 1$：

- 绕 $x$ 轴转 $180^\circ$：$q_1 = \cos 90^\circ + \sin 90^\circ \mathbf{i} = \mathbf{i}$；
- 绕 $y$ 轴转 $180^\circ$：$q_2 = \cos 90^\circ + \sin 90^\circ \mathbf{j} = \mathbf{j}$。

先做 $q_1$、后做 $q_2$，复合四元数为左乘：

$$
q = q_2 q_1 = \mathbf{j}\mathbf{i} = -\mathbf{k} = \cos 90^\circ + \sin 90^\circ (-\mathbf{k})
$$

由于 $-q$ 与 $+q = +\mathbf{k}$ 表示同一个三维旋转（转 $180^\circ$ 顺时针和逆时针重合），它整体等价于**绕 $z$ 轴旋转 $180^\circ$**。拿点 $(1, 2, 3)$ 验证：绕 $x$ 转 $180^\circ$ 得 $(1, -2, -3)$，再绕 $y$ 转 $180^\circ$ 得 $(-1, -2, 3)$，确实等价于绕 $z$ 轴转 $180^\circ$。

**易错提醒**：构造四元数时切勿漏除以 $2$——如果把 $180^\circ$ 直接代进 $\cos 180^\circ = -1$ 写成 $q = -1$，实际对应旋转 $360^\circ$（恒等不动变换）。

</details>

**思考与小练 4**：动画系统要从初始姿态 $q_0 = (1, 0, 0, 0)$（无旋转）插值到目标姿态 $q_1 = \left(-\frac{\sqrt{2}}{2}, 0, \frac{\sqrt{2}}{2}, 0\right)$。如果不做点积符号检查直接套 SLERP 公式，物体会出现什么异常？请给出正确修正符号后的 $t = 0.5$ 中间时刻四元数并说明其旋转角度。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先算 $q_0 \cdot q_1$ 的正负并解读 $q_1$ 对应的物理旋转角度；若点积为负，先将 $q_1$ 取反再套公式求 $t=0.5$。

**完整解答**：

1. **物理含义与异常现象**：
   观察 $q_1 = \left(-\frac{\sqrt{2}}{2}, 0, \frac{\sqrt{2}}{2}, 0\right)$，它与 $-q_1 = \left(\frac{\sqrt{2}}{2}, 0, -\frac{\sqrt{2}}{2}, 0\right) = \left(\cos 45^\circ, \sin 45^\circ(0, -1, 0)^T\right)$ 等价，物理上只是绕 $-y$ 轴转了 $90^\circ$。
   直接算点积得 $q_0 \cdot q_1 = -\frac{\sqrt{2}}{2} < 0$，对应的超球面夹角 $\Omega = 135^\circ$（物理转角 $2\Omega = 270^\circ$）。如果不翻转符号直接插值，物体明明只需转 $90^\circ$ 就到位，却会反方向绕远路转 **$270^\circ$**。

2. **修正符号后计算 $t = 0.5$**：
   因为 $q_0 \cdot q_1 < 0$，先替换 $\tilde{q}_1 = -q_1 = \left(\frac{\sqrt{2}}{2}, 0, -\frac{\sqrt{2}}{2}, 0\right)$。此时 $\cos\Omega = q_0 \cdot \tilde{q}_1 = \frac{\sqrt{2}}{2}$，故 $\Omega = 45^\circ$。
   在 $t = 0.5$ 时，由倍角关系化简：

   $$
   q(0.5) = \frac{\sin 22.5^\circ}{\sin 45^\circ} (q_0 + \tilde{q}_1) = \left(\cos 22.5^\circ, \; 0, \; -\sin 22.5^\circ, \; 0\right)
   $$

   该四元数半角为 $22.5^\circ$，对应绕 $-y$ 轴匀速转到一半的 **$45^\circ$**。

**易错提醒**：实现任何四元数 SLERP 函数时，第一行必须判断 `if dot(q0, q1) < 0: q1 = -q1`，否则角色关节在跨象限旋转时会突然打转一圈。

</details>
