---
title: "第 1 讲：图形学里的线性代数"
description: "从左右手坐标系、点积与叉积的几何判据讲到相机正交基构造与四维齐次坐标，搭起三维渲染管线的数学底座"
date: 2026-08-27
updated: 2026-12-02
---

写渲染器的时候，计算机内存里并没有“茶壶”“聚光灯”或“摄像机”，只有一排排浮点数。我们要让程序回答“茶壶表面这一块朝向光源还是背对光源”“屏幕上的这个像素中心有没有落在三角形内部”“把物体往右挪 3 米该怎么算”，第一步就是把空间几何关系翻译成向量与矩阵运算。

这一讲不罗列干瘪的线性代数公理，只聚焦图形学管线里每一帧都要调用上百万次的四个核心工具：左右手坐标系、点积、叉积，以及把“点”和“方向”彻底分开的四维齐次坐标。

## 1. 点、向量与左右手坐标系

在代码里，三维空间中的一个**点**（Point）和一个**向量**（Vector）常常都存成三个浮点数 $(x, y, z)^T$，但它们的几何身份截然不同：

- **点**表示空间中的一个绝对位置，比如相机摆在 $(0, 0, 3)$；
- **向量**表示一段有方向、有长度的位移，比如光线沿着 $(1, -1, 0)^T$ 射过来。向量没有固定起点，在空间里随便平移，只要方向和长度不变，它就是同一个向量。

两点相减得到从一个点指向另一个点的位移向量：$\overrightarrow{AB} = B - A$；一个点加上一个位移向量，就走到新的点：$B = A + \overrightarrow{AB}$。反过来，把两个空间位置直接相加（$A + B$）在几何上是没有意义的，除非你在算两点的加权平均（比如中点 $\frac{1}{2}A + \frac{1}{2}B$）。后面引入齐次坐标时，我们会看到硬件怎样用第 4 个分量自动拦截非法运算。

### 模长与归一化

给定向量 $\boldsymbol{v} = (v_x, v_y, v_z)^T$，它的长度（欧氏范数）和对应的**单位向量**（Unit Vector）定义为：

$$
\lVert \boldsymbol{v} \rVert = \sqrt{v_x^2 + v_y^2 + v_z^2}, \qquad \hat{\boldsymbol{v}} = \frac{\boldsymbol{v}}{\lVert \boldsymbol{v} \rVert}
$$

图形学里凡是只关心“朝向”的量（表面法线、视线方向、光线方向、旋转轴），在参与光照或旋转公式之前都必须先归一化成长度为 $1$ 的单位向量。写代码时要留个心眼：如果两个顶点重合导致边向量接近 $(0,0,0)^T$，直接除以 $\lVert \boldsymbol{v} \rVert$ 会产生 `NaN` 污染整张画面，工程上通常先判断 $\lVert \boldsymbol{v} \rVert > 10^{-8}$ 再做除法。

### 右手系与左手系

选定互相垂直的 $x$ 轴（向右）和 $y$ 轴（向上）之后，$z$ 轴该指向屏幕外还是屏幕里？这就分出了两套坐标系约定：

- **右手坐标系**（Right-Handed System）：伸出右手，拇指指向 $+x$，食指指向 $+y$，自然弯曲的中指指向就是 $+z$（或四指从 $+x$ 转向 $+y$，大拇指指向 $+z$）。此时若 $+x$ 向右、$+y$ 向上，则 $+z$ 垂直屏幕指向观察者。OpenGL 的世界空间与相机空间、多数三维建模软件以及本课潘成伟老师的课件推导，默认都采用右手系。
- **左手坐标系**（Left-Handed System）：用左手做同样的动作，$+x$ 向右、$+y$ 向上时，$+z$ 指向屏幕深处。DirectX、Unity，以及 OpenGL 经过投影变换进入**标准化设备坐标（NDC）**后的深度轴采用左手系，因为“$z$ 越大代表离屏幕越远”契合深度缓冲（Z-Buffer）比大小的直觉。

排查图形程序“画面左右镜像”或“模型前后翻转”时，第一件事就是核对当前阶段处于左手系还是右手系。

## 2. 点积：算夹角、算投影、判前后

设有两个三维向量 $\boldsymbol{u} = (u_x, u_y, u_z)^T$ 与 $\boldsymbol{v} = (v_x, v_y, v_z)^T$，它们的**点积**（Dot Product，又称数量积）把两个向量变成一个标量：

$$
\boldsymbol{u} \cdot \boldsymbol{v} = \boldsymbol{u}^T \boldsymbol{v} = u_x v_x + u_y v_y + u_z v_z = \lVert \boldsymbol{u} \rVert \, \lVert \boldsymbol{v} \rVert \cos\theta
$$

其中 $\theta \in [0, \pi]$ 是两向量的夹角。点积满足交换律（$\boldsymbol{u}\cdot\boldsymbol{v} = \boldsymbol{v}\cdot\boldsymbol{u}$）与线性分配律（$\boldsymbol{u}\cdot(\boldsymbol{v}+\boldsymbol{w}) = \boldsymbol{u}\cdot\boldsymbol{v} + \boldsymbol{u}\cdot\boldsymbol{w}$）。当 $\hat{\boldsymbol{u}}, \hat{\boldsymbol{v}}$ 都是单位向量时，三次乘加运算 $\hat{\boldsymbol{u}} \cdot \hat{\boldsymbol{v}}$ 直接等于 $\cos\theta$，省去了反三角函数开销。

在渲染管线中，点积主要承担两类计算：

1. **度量两个方向的接近程度与前背面朝向**：
   - $\boldsymbol{u} \cdot \boldsymbol{v} > 0 \iff \theta < 90^\circ$，两方向大致同向；
   - $\boldsymbol{u} \cdot \boldsymbol{v} = 0 \iff \theta = 90^\circ$，两向量严格正交；
   - $\boldsymbol{u} \cdot \boldsymbol{v} < 0 \iff \theta > 90^\circ$，两方向大致背离。

   例如表面外法线为 $\boldsymbol{n}$，从表面指向相机的视线向量为 $\boldsymbol{v}$。只要算出 $\boldsymbol{n} \cdot \boldsymbol{v} > 0$，就知道这块表面正对着相机（正面）；若 $\boldsymbol{n} \cdot \boldsymbol{v} \le 0$，说明它背对相机，封闭不透明物体的背面可以直接剔除（Back-Face Culling）。同理，Lambert 漫反射光照直接用 $\max(0, \hat{\boldsymbol{n}} \cdot \hat{\boldsymbol{l}})$ 计算表面接收光能的比例。

2. **计算正交投影与向量正交分解**：
   给定任意向量 $\boldsymbol{b}$ 和一个基准单位方向 $\hat{\boldsymbol{a}}$，$\boldsymbol{b}$ 在 $\hat{\boldsymbol{a}}$ 方向上的有向投影长度为 $k = \boldsymbol{b} \cdot \hat{\boldsymbol{a}}$（若 $\boldsymbol{a}$ 未归一化，则投影向量为 $\frac{\boldsymbol{b}\cdot\boldsymbol{a}}{\boldsymbol{a}\cdot\boldsymbol{a}}\boldsymbol{a}$）。由此可以把 $\boldsymbol{b}$ 精确拆成平行于 $\hat{\boldsymbol{a}}$ 和垂直于 $\hat{\boldsymbol{a}}$ 的两个正交分量：

   $$
   \boldsymbol{b}_{\parallel} = (\boldsymbol{b} \cdot \hat{\boldsymbol{a}})\hat{\boldsymbol{a}}, \qquad \boldsymbol{b}_{\perp} = \boldsymbol{b} - \boldsymbol{b}_{\parallel}
   $$

   下一讲推导绕任意轴旋转的 Rodrigues 公式，以及计算光线在镜面上的反射方向 $\boldsymbol{r} = 2(\hat{\boldsymbol{n}}\cdot\boldsymbol{l})\hat{\boldsymbol{n}} - \boldsymbol{l}$，第一步都建立在这个正交分解之上。

### 最小数值算例

设某表面点处外法线 $\boldsymbol{n} = (0, 3, 4)^T$，从该点指向光源的向量为 $\boldsymbol{l} = (0, 5, 0)^T$。先将两者归一化：$\hat{\boldsymbol{n}} = (0, 0.6, 0.8)^T$，$\hat{\boldsymbol{l}} = (0, 1, 0)^T$。点积 $\hat{\boldsymbol{n}} \cdot \hat{\boldsymbol{l}} = 0\times 0 + 0.6\times 1 + 0.8\times 0 = 0.6 > 0$，说明光源照在正面，夹角余弦为 $0.6$；$\hat{\boldsymbol{l}}$ 沿法线方向的分量为 $\boldsymbol{l}_{\parallel} = 0.6 \hat{\boldsymbol{n}} = (0, 0.36, 0.48)^T$，贴着切平面的垂直分量为 $\boldsymbol{l}_{\perp} = \hat{\boldsymbol{l}} - \boldsymbol{l}_{\parallel} = (0, 0.64, -0.48)^T$。检验两分量的点积：$0.36\times 0.64 + 0.48\times (-0.48) = 0.2304 - 0.2304 = 0$，严格垂直。

**思考与小练 1**：一束单位方向光线射向镜面，记从着色点指向光源的单位向量为 $\hat{\boldsymbol{l}} = (-\frac{\sqrt{2}}{2}, \frac{\sqrt{2}}{2}, 0)^T$，镜面单位法线为 $\hat{\boldsymbol{n}} = (0, 1, 0)^T$。请用平行与垂直分量分解法，导出理想镜面反射向量 $\hat{\boldsymbol{r}}$（从着色点指向反射去向）关于 $\hat{\boldsymbol{l}}$ 和 $\hat{\boldsymbol{n}}$ 的通式，并算出本例的具体数值（提示：对比 $\hat{\boldsymbol{l}}$ 与 $\hat{\boldsymbol{r}}$ 在法线方向和切平面方向上的分量符号关系）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：$\hat{\boldsymbol{l}}$ 和 $\hat{\boldsymbol{r}}$ 的起点都在镜面着色点上且同朝镜面上方，因此它们沿法线 $\hat{\boldsymbol{n}}$ 的平行分量完全相同；而沿着镜面切向，光线从一侧来、向另一侧去，切向垂直分量恰好反向。

**完整解答**：

将 $\hat{\boldsymbol{l}}$ 沿 $\hat{\boldsymbol{n}}$ 正交分解：

$$
\boldsymbol{l}_{\parallel} = (\hat{\boldsymbol{l}} \cdot \hat{\boldsymbol{n}})\hat{\boldsymbol{n}}, \qquad \boldsymbol{l}_{\perp} = \hat{\boldsymbol{l}} - (\hat{\boldsymbol{l}} \cdot \hat{\boldsymbol{n}})\hat{\boldsymbol{n}}
$$

理想镜面反射满足法向分量不变、切向分量取反：

$$
\hat{\boldsymbol{r}} = \boldsymbol{l}_{\parallel} - \boldsymbol{l}_{\perp} = 2(\hat{\boldsymbol{l}} \cdot \hat{\boldsymbol{n}})\hat{\boldsymbol{n}} - \hat{\boldsymbol{l}}
$$

代入数值：$\hat{\boldsymbol{l}} \cdot \hat{\boldsymbol{n}} = \frac{\sqrt{2}}{2}$，故

$$
\hat{\boldsymbol{r}} = 2 \times \frac{\sqrt{2}}{2}(0, 1, 0)^T - \left(-\frac{\sqrt{2}}{2}, \frac{\sqrt{2}}{2}, 0\right)^T = \left(\frac{\sqrt{2}}{2}, \frac{\sqrt{2}}{2}, 0\right)^T
$$

**易错提醒**：GLSL 内置函数 `reflect(I, N)` 要求第一个参数 `I` 是**从光源指向表面**的入射方向（即 `I = -lightDir`），此时公式写作 `I - 2.0 * dot(N, I) * N`，与我们推导的 $2(\hat{\boldsymbol{n}}\cdot\hat{\boldsymbol{l}})\hat{\boldsymbol{n}} - \hat{\boldsymbol{l}}$ 等价，写 Shader 时必须看清入射向量箭头朝哪指。

</details>

## 3. 叉积：求法向量与判断点在三角形内外

点积把两个向量压成一个数，而三维**叉积**（Cross Product，又称向量积）输入两个三维向量，输出一个**同时垂直于它们**的新向量：

$$
\boldsymbol{u} \times \boldsymbol{v} = \begin{vmatrix} \boldsymbol{i} & \boldsymbol{j} & \boldsymbol{k} \\ u_x & u_y & u_z \\ v_x & v_y & v_z \end{vmatrix} = \begin{pmatrix} u_y v_z - u_z v_y \\ u_z v_x - u_x v_z \\ u_x v_y - u_y v_x \end{pmatrix}
$$

它的几何含义由大小和方向两部分构成：

- **模长**：$\lVert \boldsymbol{u} \times \boldsymbol{v} \rVert = \lVert \boldsymbol{u} \rVert \, \lVert \boldsymbol{v} \rVert \sin\theta$，数值上等于以 $\boldsymbol{u}$ 和 $\boldsymbol{v}$ 为邻边张成的**平行四边形面积**（三角形面积即为它的 $\frac{1}{2}$）。若两向量共线（$\theta = 0$ 或 $\pi$），叉积为零向量 $\boldsymbol{0}$。
- **方向**：在右手系中服从右手螺旋定则——右手四指从第一个向量 $\boldsymbol{u}$ 沿小于 $180^\circ$ 的角弯向第二个向量 $\boldsymbol{v}$，大拇指竖起的方向就是 $\boldsymbol{u} \times \boldsymbol{v}$。

正因为四指弯曲顺序反转时大拇指反向，叉积满足**反交换律**：

$$
\boldsymbol{u} \times \boldsymbol{v} = -(\boldsymbol{v} \times \boldsymbol{u}), \qquad \boldsymbol{u} \times \boldsymbol{u} = \boldsymbol{0}
$$

叉积还可以改写成**反对称矩阵**（Skew-Symmetric Matrix）与列向量的乘法，下一讲推导旋转矩阵时会直接用到：

$$
\boldsymbol{u} \times \boldsymbol{v} = [\boldsymbol{u}]_{\times} \boldsymbol{v} = \begin{pmatrix} 0 & -u_z & u_y \\ u_z & 0 & -u_x \\ -u_y & u_x & 0 \end{pmatrix} \begin{pmatrix} v_x \\ v_y \\ v_z \end{pmatrix}
$$

### 核心应用一：由顶点绕序计算三角形法向量

给定空间三角形的三个顶点 $A, B, C$，当正对着正面观察时，图形学默认约定**逆时针顺序**（Counter-Clockwise, CCW：$A \to B \to C$）为正面。取两条有向边 $\overrightarrow{AB} = B - A$ 和 $\overrightarrow{AC} = C - A$，外法线直接由叉积给出：

$$
\boldsymbol{n} = \frac{(B - A) \times (C - A)}{\lVert (B - A) \times (C - A) \rVert}
$$

如果把顶点索引误排成顺时针 $A \to C \to B$，算出来的法线会翻转 $180^\circ$ 指向物体内部，光照会变暗，背面剔除也会把正面误删掉。

### 核心应用二：判断二维点是否落在三角形内部

这是光栅化阶段最核心的几何测试，对应本课第一次编程作业的 `inside(x, y, z)` 函数。

把屏幕平面看作 $z = 0$ 的二维平面。给定逆时针排列的三角形 $\triangle ABC$ 和一个待测像素中心 $P(x, y)$，我们顺着三条有向边 $A \to B$、$B \to C$、$C \to A$ 走一圈。站在每条有向边的起点往前看：

- 如果点 $P$ 在有向边 $\overrightarrow{AB}$ 的**左侧**，从 $\overrightarrow{AB}$ 转向 $\overrightarrow{AP}$ 是逆时针旋转，右手大拇指指向屏幕外（$+z$ 方向），叉积 $\overrightarrow{AB} \times \overrightarrow{AP}$ 的 $z$ 分量**大于 $0$**；
- 如果点 $P$ 在有向边 $\overrightarrow{AB}$ 的**右侧**，转向是顺时针，叉积的 $z$ 分量**小于 $0$**；
- 如果 $P$ 恰好压在边所在的直线上，$z$ 分量**等于 $0$**。

写出二维向量 $\overrightarrow{AB} = (x_B - x_A, y_B - y_A, 0)^T$ 与 $\overrightarrow{AP} = (x_P - x_A, y_P - y_A, 0)^T$ 叉积的 $z$ 分量（也称为**有向边函数** Edge Function）：

$$
E_{AB}(P) = (\overrightarrow{AB} \times \overrightarrow{AP})_z = (x_B - x_A)(y_P - y_A) - (y_B - y_A)(x_P - x_A)
$$

同理算出 $E_{BC}(P) = (\overrightarrow{BC} \times \overrightarrow{BP})_z$ 和 $E_{CA}(P) = (\overrightarrow{CA} \times \overrightarrow{CP})_z$。**只要 $E_{AB}(P), E_{BC}(P), E_{CA}(P)$ 三个数同号（逆时针顶点下全为非负，顺时针顶点下全为非正），点 $P$ 就落在三角形内部或边上。**

### 二维叉积判内算例

设二维三角形顶点为 $A(0, 0), B(4, 0), C(0, 3)$（逆时针），测试两个像素点 $P_1(1, 1)$ 与 $P_2(3, 2)$：

1. 测试 $P_1(1, 1)$：
   - $\overrightarrow{AB} = (4, 0),\; \overrightarrow{AP_1} = (1, 1) \implies E_{AB}(P_1) = 4\times 1 - 0\times 1 = +4 > 0$
   - $\overrightarrow{BC} = (-4, 3),\; \overrightarrow{BP_1} = (-3, 1) \implies E_{BC}(P_1) = (-4)\times 1 - 3\times(-3) = -4 + 9 = +5 > 0$
   - $\overrightarrow{CA} = (0, -3),\; \overrightarrow{CP_1} = (1, -2) \implies E_{CA}(P_1) = 0\times(-2) - (-3)\times 1 = +3 > 0$

   三个结果同为正数，说明 $P_1(1, 1)$ 一直位于三条有向边的左侧，**在三角形内部**。注意 $4 + 5 + 3 = 12$，恰好等于 $(\overrightarrow{AB}\times\overrightarrow{AC})_z = 4\times 3 - 0 = 12$（三角形面积 $6$ 的两倍），这正是第 5 讲重心坐标面积比的由来。

2. 测试 $P_2(3, 2)$：
   - $E_{AB}(P_2) = 4\times 2 - 0\times 3 = +8 > 0$
   - $E_{BC}(P_2) = (-4)\times 2 - 3\times(-1) = -8 + 3 = -5 < 0$

   算到第二条边已经出现异号，说明 $P_2(3, 2)$ 越过了斜边 $BC$ 外侧，**在三角形外部**。

**思考与小练 2**：设屏幕空间三角形顶点依次为 $A(0, 2), B(3, 0), C(0, 0)$，待测点为 $P(1, 1)$。请先判断顶点 $A \to B \to C$ 是顺时针还是逆时针绕序，再用三次叉积判断 $P$ 是否在三角形内（提示：先算 $(\overrightarrow{AB}\times\overrightarrow{AC})_z$ 看整体绕序符号）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先算 $(\overrightarrow{AB} \times \overrightarrow{AC})_z$ 的正负即可知绕序；顺时针三角形的内部位于每条有向边的右侧，因此三次边函数应当同为负数。

**完整解答**：

1. **判断绕序**：$\overrightarrow{AB} = (3, -2)$，$\overrightarrow{AC} = (0, -2)$，则

   $$
   (\overrightarrow{AB} \times \overrightarrow{AC})_z = 3 \times (-2) - (-2) \times 0 = -6 < 0
   $$

   在 $x$ 向右、$y$ 向上的平面坐标系下，$z$ 分量为负说明 $A \to B \to C$ 为**顺时针**（CW）绕序。

2. **计算点 $P(1, 1)$ 的三个边函数**：
   - 边 $A \to B$：$\overrightarrow{AB} = (3, -2),\; \overrightarrow{AP} = (1, -1) \implies E_{AB}(P) = 3\times(-1) - (-2)\times 1 = -1 < 0$
   - 边 $B \to C$：$\overrightarrow{BC} = (-3, 0),\; \overrightarrow{BP} = (-2, 1) \implies E_{BC}(P) = (-3)\times 1 - 0\times(-2) = -3 < 0$
   - 边 $C \to A$：$\overrightarrow{CA} = (0, 2),\; \overrightarrow{CP} = (1, 1) \implies E_{CA}(P) = 0\times 1 - 2\times 1 = -2 < 0$

   三项均为负数（同号），且 $(-1) + (-3) + (-2) = -6$，故点 $P(1, 1)$ **严格位于三角形内部**。

**易错提醒**：写软光栅器时，若只写死 `E_AB >= 0 and E_BC >= 0 and E_CA >= 0`，一旦传入顺时针三角形就会整块漏画。统一用重心坐标比值 $\alpha = E_{BC}/E_{ABC} \ge 0$（分子分母负号自动约掉），或者同时接受全非负与全非正，才不会因绕序漏掉图元。

</details>

## 4. 构造正交标准基坐标系

三维场景里到处都是局部坐标系：世界有一套全局轴，人物手里的道具各有一套局部轴，摄像机自己也有一套右轴、上轴和视线轴。一套合法的三维右手**正交标准基**（Orthonormal Basis）$(\boldsymbol{u}, \boldsymbol{v}, \boldsymbol{w})$ 必须同时满足：

$$
\lVert \boldsymbol{u} \rVert = \lVert \boldsymbol{v} \rVert = \lVert \boldsymbol{w} \rVert = 1, \qquad \boldsymbol{u}\cdot\boldsymbol{v} = \boldsymbol{v}\cdot\boldsymbol{w} = \boldsymbol{w}\cdot\boldsymbol{u} = 0, \qquad \boldsymbol{u} \times \boldsymbol{v} = \boldsymbol{w}
$$

在这组基下，空间任意向量 $\boldsymbol{p}$ 都可以唯一展开为 $\boldsymbol{p} = (\boldsymbol{p}\cdot\boldsymbol{u})\boldsymbol{u} + (\boldsymbol{p}\cdot\boldsymbol{v})\boldsymbol{v} + (\boldsymbol{p}\cdot\boldsymbol{w})\boldsymbol{w}$。因为基向量彼此正交且模长为 $1$，求坐标系数不需要解线性方程组，直接做三次点积就能取出。

### 从两个不垂直的参考向量搭出完整三轴

实际放置相机时，用户通常只会给两个直观向量：相机主轴方向 $\boldsymbol{a}$（例如从目标指向相机的向量）和一个粗略的“头顶朝上”参考向量 $\boldsymbol{b}$（比如固定给世界竖直方向 $(0, 1, 0)^T$）。问题在于：**当相机低头俯拍地面时，$\boldsymbol{a}$ 是斜的，而 $\boldsymbol{b} = (0, 1, 0)^T$ 仍然笔直朝上，它们既不是单位向量，也不互相垂直，而且还缺第三根轴。**

利用叉积的双向垂直特性，只需三步就能搭出严格正交归一的右手坐标架 $(\boldsymbol{u}, \boldsymbol{v}, \boldsymbol{w})$（对应课件中的 $\boldsymbol{x}, \boldsymbol{y}, \boldsymbol{z}$）：

1. **锁死主轴 $\boldsymbol{w}$**：主视线方向不能偏移，直接把 $\boldsymbol{a}$ 归一化作为 $\boldsymbol{w}$ 轴：

   $$
   \boldsymbol{w} = \frac{\boldsymbol{a}}{\lVert \boldsymbol{a} \rVert}
   $$

2. **叉乘造出水平右轴 $\boldsymbol{u}$**：$\boldsymbol{b}$ 和 $\boldsymbol{w}$ 张成相机的竖直对称面，它们的叉积必然垂直于该平面（水平指向右侧）。注意 $\boldsymbol{b}$ 与 $\boldsymbol{w}$ 夹角未必是 $90^\circ$，所以 $\lVert \boldsymbol{b} \times \boldsymbol{w} \rVert = \lVert \boldsymbol{b} \rVert \sin\theta$ 不等于 $1$，**必须再归一化一次**：

   $$
   \boldsymbol{u} = \frac{\boldsymbol{b} \times \boldsymbol{w}}{\lVert \boldsymbol{b} \times \boldsymbol{w} \rVert}
   $$

3. **二次叉乘扶正真上轴 $\boldsymbol{v}$**：用已经正交且均为单位长度的 $\boldsymbol{w}$ 和 $\boldsymbol{u}$ 再叉乘一次，得到在同一竖直面内严格垂直于 $\boldsymbol{w}$ 的真正上方向 $\boldsymbol{v}$（由于 $\boldsymbol{w} \perp \boldsymbol{u}$ 且模长都为 $1$，$\sin 90^\circ = 1$，这一步自动是单位向量）：

   $$
   \boldsymbol{v} = \boldsymbol{w} \times \boldsymbol{u}
   $$

这套三步法在第 3 讲 `LookAt` 相机矩阵和第 6 讲法线贴图 TBN 切线空间构造中会原样复现。它唯一的失效边界是 **$\boldsymbol{a}$ 与 $\boldsymbol{b}$ 平行共线**（比如相机垂直向下俯视 $\boldsymbol{a} = (0, 1, 0)^T$，同时上方向还填 $\boldsymbol{b} = (0, 1, 0)^T$）：此时 $\boldsymbol{b} \times \boldsymbol{w} = \boldsymbol{0}$，第二步分母为零，相机不知道屏幕该朝哪边旋转，工程里遇到共线必须临时切换参考上方向（例如改用 $(0, 0, -1)^T$）。

## 5. 矩阵与四维齐次坐标的诞生

### 矩阵乘法的核心性质

一个 $m \times n$ 矩阵 $A$ 与 $n \times p$ 矩阵 $B$ 相乘，结果 $C = AB$ 的第 $(i, j)$ 个元素等于 **$A$ 的第 $i$ 行与 $B$ 的第 $j$ 列的点积**：$C_{ij} = \sum_{k=1}^n A_{ik} B_{kj}$。图形学默认把点与向量写成**列向量**（$n \times 1$ 矩阵），变换矩阵从左边乘上去：$\boldsymbol{p}' = M \boldsymbol{p}$。

有四条矩阵运算性质贯穿整门课：

- **无交换律**：一般而言 $AB \neq BA$，先旋转再平移和先平移再旋转结果完全不同；
- **有结合律**：$(AB)C = A(BC)$。假如一个模型有 100 万个顶点，依次要做模型变换 $M$、视图变换 $V$、投影变换 $P$，不需要对每个顶点乘三次矩阵，而是先算出 $M_{\text{MVP}} = P V M$ 这一个 $4 \times 4$ 矩阵，再让每个顶点只乘一次 $M_{\text{MVP}}$，算力直接省掉三分之二；
- **转置与逆矩阵反序律**：$(AB)^T = B^T A^T$，$(AB)^{-1} = B^{-1} A^{-1}$；
- **正交矩阵求逆等于转置**：若矩阵 $R$ 的列向量构成一组正交标准基，则 $R^T R = I$，即 **$R^{-1} = R^T$**。纯旋转矩阵和坐标轴旋转矩阵求逆时，把行列对调即可。

### 为什么三维线性变换逼出了四维齐次坐标

我们想把旋转、缩放、切变和**平移**全部统一写成“一个矩阵乘一个向量”。但在三维笛卡尔坐标下，任意 $3 \times 3$ 矩阵 $M$ 乘零向量永远等于零向量：

$$
\begin{pmatrix} m_{11} & m_{12} & m_{13} \\ m_{21} & m_{22} & m_{23} \\ m_{31} & m_{32} & m_{33} \end{pmatrix} \begin{pmatrix} 0 \\ 0 \\ 0 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \\ 0 \end{pmatrix}
$$

原点被锁死在 $(0,0,0)^T$ 无法移动。而平移变换 $\boldsymbol{p}' = \boldsymbol{p} + \boldsymbol{t}$ 会把原点搬到 $(t_x, t_y, t_z)^T$，所以**三维平移不属于三维线性变换**。如果不解决这个割裂，一串动作就得写成 $M_3(M_2(M_1 \boldsymbol{p} + \boldsymbol{t}_1) + \boldsymbol{t}_2) + \boldsymbol{t}_3$，结合律失效，硬件流水线也无法统一。

解决办法是升一维，引入**齐次坐标**（Homogeneous Coordinates）：给三维坐标补上第 4 个分量 $w$，用 $w$ 的取值把“点”和“向量”分开：

- **三维空间点**写成 $(x, y, z, 1)^T$（$w = 1$）；
- **三维方向向量**写成 $(v_x, v_y, v_z, 0)^T$（$w = 0$）；
- 更一般地，对任意 $w \neq 0$，四元组 $(x, y, z, w)^T$ 与同除 $w$ 后的 $\left(\frac{x}{w}, \frac{y}{w}, \frac{z}{w}, 1\right)^T$ 表示**同一个三维空间点**。

现在把平移写成 $4 \times 4$ 矩阵，分别乘上一个点和一个向量：

$$
\begin{pmatrix} 1 & 0 & 0 & t_x \\ 0 & 1 & 0 & t_y \\ 0 & 0 & 1 & t_z \\ 0 & 0 & 0 & 1 \end{pmatrix} \begin{pmatrix} x \\ y \\ z \\ 1 \end{pmatrix} = \begin{pmatrix} x + t_x \\ y + t_y \\ z + t_z \\ 1 \end{pmatrix}, \qquad \begin{pmatrix} 1 & 0 & 0 & t_x \\ 0 & 1 & 0 & t_y \\ 0 & 0 & 1 & t_z \\ 0 & 0 & 0 & 1 \end{pmatrix} \begin{pmatrix} v_x \\ v_y \\ v_z \\ 0 \end{pmatrix} = \begin{pmatrix} v_x \\ v_y \\ v_z \\ 0 \end{pmatrix}
$$

点的 $w = 1$ 把矩阵第 4 列的平移量 $(t_x, t_y, t_z)^T$ 带进了结果；而向量的 $w = 0$ 直接把第 4 列平移量清零，保持方向向量在平移下不变。

再看第 1 节讨论过的点与向量加减法，在齐次坐标下闭合性也自动对齐了：

| 几何运算 | 第 4 分量 $w$ 的变化 | 结果的几何身份 |
| :--- | :---: | :--- |
| 向量 $+$ 向量 | $0 + 0 = 0$ | 仍是方向向量 |
| 点 $-$ 点 | $1 - 1 = 0$ | 两点间的位移向量 |
| 点 $+$ 向量 | $1 + 0 = 1$ | 平移后的新空间点 |
| 点 $P$ $+$ 点 $Q$ | $1 + 1 = 2$ | 同除 $w=2$ 得 $\left(\frac{x_P+x_Q}{2}, \frac{y_P+y_Q}{2}, \frac{z_P+z_Q}{2}, 1\right)^T$，恰好是线段 $PQ$ 的**中点** |

这第 4 个分量 $w$，既把三维平移化成了四维空间里的线性切变，又守护了点与向量的几何语义，还为第 3 讲透视投影除以深度 $z$ 留好了通道。

**思考与小练 3**：已知相机位于点 $E(0, 3, 4)$，正对着原点 $O(0, 0, 0)$ 观察，参考上方向给定为 $\boldsymbol{b} = (0, 1, 0)^T$。若规定相机的局部 $+z$ 轴指向相机后方（即从目标 $O$ 指向相机 $E$），请构造相机局部右手正交标准基 $(\boldsymbol{u}, \boldsymbol{v}, \boldsymbol{w})$ 的具体数值（提示：按 $\boldsymbol{w} \to \boldsymbol{u} \to \boldsymbol{v}$ 顺序逐步计算并注意归一化）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先求从原点指向相机的向量 $\boldsymbol{a} = E - O$ 并归一化得 $\boldsymbol{w}$；再用 $\boldsymbol{b} \times \boldsymbol{w}$ 并归一化得右轴 $\boldsymbol{u}$；最后用 $\boldsymbol{w} \times \boldsymbol{u}$ 得修正后的真上轴 $\boldsymbol{v}$。

**完整解答**：

1. **计算 $\boldsymbol{w}$ 轴**：$\boldsymbol{a} = E - O = (0, 3, 4)^T$，模长 $\lVert \boldsymbol{a} \rVert = \sqrt{0^2 + 3^2 + 4^2} = 5$，因此

   $$
   \boldsymbol{w} = \left(0, \frac{3}{5}, \frac{4}{5}\right)^T = (0, 0.6, 0.8)^T
   $$

2. **计算 $\boldsymbol{u}$ 轴**：先算叉积 $\boldsymbol{b} \times \boldsymbol{w} = (0, 1, 0)^T \times (0, 0.6, 0.8)^T = (0.8, 0, 0)^T$。注意此时模长为 $0.8 \neq 1$，归一化后得

   $$
   \boldsymbol{u} = \frac{(0.8, 0, 0)^T}{0.8} = (1, 0, 0)^T
   $$

3. **计算 $\boldsymbol{v}$ 轴**：

   $$
   \boldsymbol{v} = \boldsymbol{w} \times \boldsymbol{u} = (0, 0.6, 0.8)^T \times (1, 0, 0)^T = (0, 0.8, -0.6)^T
   $$

验算：$\lVert \boldsymbol{v} \rVert = \sqrt{0.8^2 + (-0.6)^2} = 1$，且 $\boldsymbol{v} \cdot \boldsymbol{w} = 0.48 - 0.48 = 0$。相机因为从斜上方俯视原点，它的真头顶方向 $\boldsymbol{v}$ 自然向斜前上方 $(0, 0.8, -0.6)^T$ 倾斜。

**易错提醒**：第二步算完 $\boldsymbol{b} \times \boldsymbol{w}$ 最容易漏写归一化。本例中若不除以 $0.8$，右轴长度就缩成了 $0.8$，放进相机矩阵会导致整个世界在水平方向发生拉伸变形。

</details>

**思考与小练 4**：在四维齐次坐标中，有两个表示空间点的四元组 $\boldsymbol{p}_1 = (4, -2, 6, 2)^T$ 和 $\boldsymbol{p}_2 = (-6, 3, -9, -3)^T$，还有一个四元组 $\boldsymbol{q} = (2, -1, 3, 0)^T$。请问 $\boldsymbol{p}_1$ 和 $\boldsymbol{p}_2$ 在三维笛卡尔空间里的距离是多少？$\boldsymbol{q}$ 表示什么几何含义？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：比较或计算齐次坐标表示的三维点之前，必须先把 $w \neq 0$ 的齐次向量同除以各自的 $w$ 还原为标准形式 $(x, y, z, 1)^T$；而 $w = 0$ 不能做齐次除法。

**完整解答**：

对 $\boldsymbol{p}_1$ 同除以 $w_1 = 2$：

$$
\boldsymbol{p}_1 \cong \left(\frac{4}{2}, \frac{-2}{2}, \frac{6}{2}, 1\right)^T = (2, -1, 3, 1)^T
$$

对 $\boldsymbol{p}_2$ 同除以 $w_2 = -3$：

$$
\boldsymbol{p}_2 \cong \left(\frac{-6}{-3}, \frac{3}{-3}, \frac{-9}{-3}, 1\right)^T = (2, -1, 3, 1)^T
$$

两者对应三维空间中的**同一个点** $(2, -1, 3)$，因此它们之间的欧氏距离为 **$0$**。

而 $\boldsymbol{q} = (2, -1, 3, 0)^T$ 的第 4 分量 $w = 0$，表示沿 $(2, -1, 3)^T$ 方向的三维向量（在射影几何中也可看作沿该方向趋于无穷远的理想点）。

**易错提醒**：切忌不除 $w$ 就直接拿 $(4, -2, 6)$ 和 $(-6, 3, -9)$ 算欧氏距离。透视投影之后顶点的 $w$ 等于深度，求三维或屏幕位置时第一步永远是除以 $w$。

</details>
