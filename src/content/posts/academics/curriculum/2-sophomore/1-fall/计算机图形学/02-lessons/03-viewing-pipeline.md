---
title: "第 3 讲：观测与投影管线（MVP 到屏幕视口）"
description: "打通模型变换、LookAt 视图变换、正交与透视投影挤压推导、非线性深度精度 Z-fighting 成因、透视除法与视口映射的完整坐标流水线"
date: 2026-08-27
updated: 2026-12-02
---

前面两讲我们掌握了如何用 $4 \times 4$ 矩阵在三维空间搬动顶点。现在我们要把“端起相机拍一张照片”的物理过程翻译成数学流水线：建模师在原点建好的茶壶，怎么摆进房间、架好摄像机取景、算出“近大远小”的透视变形，最终落到一张 $800 \times 600$ 像素的图片数组里？

整条几何观测流水线共有五道坐标转换工序：顶点从局部坐标出发，依次左乘 **Model（模型）$\to$ View（视图）$\to$ Projection（投影）** 三个矩阵进入裁剪空间，经**透视除法**落入 $[-1, 1]^3$ 规范立方体，最后由**视口变换**映射到屏幕像素坐标：

![从模型到像素的坐标流水线](/images/academics/computer-graphics/rendering-pipeline.svg)

这一讲我们把每一站矩阵的每个元素推导清楚，并与本课第一次编程作业中的 `LookAt`、`Ortho`、`Perspective` 三个函数逐行印证。

## 1. 模型变换与视图变换：把世界搬到相机面前

### 几何移动与坐标系切换的互逆关系

一个模型刚从 `.obj` 文件读取进来时，它的顶点坐标是相对于模型自身中心定义的，称为**模型空间**（Object / Model Space）。场景里有多个模型时，第一步是用各自的**模型矩阵 $M$**（缩放、旋转、平移的组合）把它们摆放到统一的**世界空间**（World Space）：$\boldsymbol{p}_{\text{world}} = M \boldsymbol{p}_{\text{model}}$。

接下来放置摄像机。假设相机摆在世界位置 $\boldsymbol{e}$（eye），镜头对准目标点 $\boldsymbol{c}$（center），参考头顶方向为 $\boldsymbol{u}_{\text{up}}$（up）。

如果在任意偏斜的相机位置直接算投影，公式会非常繁琐。利用相对运动原理，我们可以**保持相机与世界里所有物体的相对位置不变，把相机连同整个世界一起平移和旋转，直到相机恰好坐落在原点 $(0, 0, 0)$、头顶朝 $+y$、右侧朝 $+x$、镜头沿 $-z$ 轴观察**。

从矩阵求逆的角度看这件事同样直观：如果把一台原本位于原点标准姿态的相机搬进世界空间，需要先用旋转矩阵 $R_{\text{cam}}$ 把标准基 $(\boldsymbol{x}, \boldsymbol{y}, \boldsymbol{z})$ 转成相机的三根正交轴 $(\boldsymbol{r}, \boldsymbol{u}, \boldsymbol{w})$，再用平移矩阵 $T(\boldsymbol{e})$ 把相机原点搬到 $\boldsymbol{e}$：

$$
C = T(\boldsymbol{e}) R_{\text{cam}} = \begin{pmatrix} 1 & 0 & 0 & e_x \\ 0 & 1 & 0 & e_y \\ 0 & 0 & 1 & e_z \\ 0 & 0 & 0 & 1 \end{pmatrix} \begin{pmatrix} r_x & u_x & w_x & 0 \\ r_y & u_y & w_y & 0 \\ r_z & u_z & w_z & 0 \\ 0 & 0 & 0 & 1 \end{pmatrix}
$$

这是相机到世界的矩阵 $C$。而**视图矩阵**（View Matrix，$M_{\text{view}}$ 或简记为 $V$）要把世界坐标改写成相机局部坐标，因此严格等于 $C$ 的逆矩阵。利用反序律 $(T R)^{-1} = R^{-1} T^{-1}$ 以及正交旋转阵求逆等于转置 $R_{\text{cam}}^{-1} = R_{\text{cam}}^T$，直接写出：

$$
M_{\text{view}} = C^{-1} = R_{\text{cam}}^T \, T(-\boldsymbol{e})
$$

### 推导 `LookAt(eye, center, up)` 矩阵

按第 1 讲的三步叉乘法算出相机的三根单位轴（OpenGL 右手系约定相机镜头朝局部 **$-z$** 观察，记朝前的单位视线为 $\boldsymbol{f} = \operatorname{normalize}(\boldsymbol{c} - \boldsymbol{e})$，则相机局部 $+z$ 轴 $\boldsymbol{w} = -\boldsymbol{f}$ 指向相机后方）：

1. **前向视线 $\boldsymbol{f}$ 与后向轴 $\boldsymbol{w}$**：$\boldsymbol{f} = \dfrac{\boldsymbol{c} - \boldsymbol{e}}{\lVert \boldsymbol{c} - \boldsymbol{e} \rVert}$，$\boldsymbol{w} = -\boldsymbol{f} = \dfrac{\boldsymbol{e} - \boldsymbol{c}}{\lVert \boldsymbol{e} - \boldsymbol{c} \rVert}$；
2. **相机右轴 $\boldsymbol{r}$**：$\boldsymbol{r} = \dfrac{\boldsymbol{f} \times \boldsymbol{u}_{\text{up}}}{\lVert \boldsymbol{f} \times \boldsymbol{u}_{\text{up}} \rVert} = \dfrac{\boldsymbol{u}_{\text{up}} \times \boldsymbol{w}}{\lVert \boldsymbol{u}_{\text{up}} \times \boldsymbol{w} \rVert}$；
3. **相机真上轴 $\boldsymbol{u}$**：$\boldsymbol{u} = \boldsymbol{r} \times \boldsymbol{f} = \boldsymbol{w} \times \boldsymbol{r}$。

把列向量转置排进 $R_{\text{cam}}^T$ 的前三行，右乘“先把相机移回原点”的 $T(-\boldsymbol{e})$：

$$
M_{\text{view}} = \underbrace{\begin{pmatrix} r_x & r_y & r_z & 0 \\ u_x & u_y & u_z & 0 \\ -f_x & -f_y & -f_z & 0 \\ 0 & 0 & 0 & 1 \end{pmatrix}}_{R_{\text{cam}}^T} \underbrace{\begin{pmatrix} 1 & 0 & 0 & -e_x \\ 0 & 1 & 0 & -e_y \\ 0 & 0 & 1 & -e_z \\ 0 & 0 & 0 & 1 \end{pmatrix}}_{T(-\boldsymbol{e})} = \begin{pmatrix} r_x & r_y & r_z & -\boldsymbol{r}\cdot\boldsymbol{e} \\ u_x & u_y & u_z & -\boldsymbol{u}\cdot\boldsymbol{e} \\ -f_x & -f_y & -f_z & \boldsymbol{f}\cdot\boldsymbol{e} \\ 0 & 0 & 0 & 1 \end{pmatrix}
$$

**注意乘法顺序**：必须是**先平移 $T(-\boldsymbol{e})$ 把相机移回原点，再旋转 $R_{\text{cam}}^T$ 对齐三根坐标轴**。把相机自身的世界坐标 $(\boldsymbol{e}, 1)^T$ 代入验证：$T(-\boldsymbol{e})$ 将其变为 $(0,0,0,1)^T$，左乘 $R_{\text{cam}}^T$ 仍为 $(0,0,0,1)^T$，与作业一中的 `mat = rot @ trans` 一致。

## 2. 正交投影：长方体打包进 $[-1, 1]^3$ 标准盒

进入相机空间后，相机已位于原点看向 $-z$ 方向。投影变换的目标，是把相机能看到的视景体空间统一塞进边长为 $2$ 的**规范立方体**（Canonical Cube）$[-1, 1]^3$，便于后续裁剪和光栅化。

**正交投影**（Orthographic Projection）的光线彼此平行射向成像面，没有近大远小效果，常用于工程制图、2D 界面以及平行光阴影贴图。

先按潘成伟老师课件与 GAMES101 的**相机空间坐标值约定**，记视景体长方体在三轴上的坐标范围为 $[l, r] \times [b, t] \times [f, n]$——因为相机看向 $-z$，近平面坐标 $n$ 和远平面坐标 $f$ 都是负数，且 **$0 > n > f$**（例如 $n = -0.1, f = -100$；下一节末尾会给出与 OpenGL 正距离参数 `near, far` 的换算关系）。

要把长方体 $[l, r] \times [b, t] \times [f, n]$ 映射进 $[-1, 1]^3$，只需两步：

1. **先把长方体中心平移到原点**：中心坐标为 $\left(\frac{l+r}{2}, \frac{b+t}{2}, \frac{n+f}{2}\right)$，反向平移即可；
2. **再把长宽高缩放到长度 $2$**：原宽度为 $r - l$、高度为 $t - b$、深度跨度为 $n - f$，分别乘以 $\frac{2}{r-l}$、$\frac{2}{t-b}$、$\frac{2}{n-f}$。

两步合乘，得到正交投影矩阵 $M_{\text{ortho}}$：

$$
M_{\text{ortho}} = \begin{pmatrix} \frac{2}{r-l} & 0 & 0 & 0 \\ 0 & \frac{2}{t-b} & 0 & 0 \\ 0 & 0 & \frac{2}{n-f} & 0 \\ 0 & 0 & 0 & 1 \end{pmatrix} \begin{pmatrix} 1 & 0 & 0 & -\frac{l+r}{2} \\ 0 & 1 & 0 & -\frac{b+t}{2} \\ 0 & 0 & 1 & -\frac{n+f}{2} \\ 0 & 0 & 0 & 1 \end{pmatrix} = \begin{pmatrix} \frac{2}{r-l} & 0 & 0 & -\frac{r+l}{r-l} \\ 0 & \frac{2}{t-b} & 0 & -\frac{t+b}{t-b} \\ 0 & 0 & \frac{2}{n-f} & -\frac{n+f}{n-f} \\ 0 & 0 & 0 & 1 \end{pmatrix}
$$

第 4 行依然是 $(0, 0, 0, 1)$，说明正交投影属于仿射变换，变换后 $w = 1$ 不变，平行线始终保持平行。

## 3. 透视投影：把截头视锥体“挤”成长方体

人眼和针孔相机遵循“近大远小”，平行的铁轨在远处会汇聚于灭点。此时相机可见区域是一个从原点张开、被近平面 $z = n$ 和远平面 $z = f$ 截断的四棱台，称为**视锥体**（View Frustum）。

推导透视投影矩阵 $M_{\text{persp}}$ 的经典分解思路是：**先构造一个“挤压矩阵” $M_{\text{persp}\to\text{ortho}}$，把张开的视锥体挤压成与近平面同宽同高的长方体 $[l, r] \times [b, t] \times [f, n]$，再左乘上一节现成的 $M_{\text{ortho}}$。**

### 逐元素推导挤压矩阵 $M_{\text{persp}\to\text{ortho}}$

从侧面观察相机原点 $(0,0,0)$、近平面 $z = n$ 以及视锥内任意一点 $(x, y, z)$。连接原点与 $(x, y, z)$ 的视线穿过近平面 $z = n$ 时，由直角相似三角形直接写出挤压后的横向与纵向坐标 $(x', y')$：

$$
y' = \frac{n}{z} y, \qquad x' = \frac{n}{z} x
$$

（在相机前方 $n < 0, z < 0$，且越远 $\lvert z \rvert$ 越大，比值 $0 < \frac{n}{z} \le 1$，远处的 $x, y$ 被按比例向中心压缩。）

这里出现了变量除以变量 $z$，普通矩阵乘法无法直接做除法。此时利用第 1 讲的**齐次坐标等价性**——$(x', y', z', 1)^T$ 与全体同乘 $z$ 后的 $(zx', zy', zz', z)^T$ 表示同一个空间点，将 $x', y'$ 代入：

$$
\begin{pmatrix} x \\ y \\ z \\ 1 \end{pmatrix} \xrightarrow{M_{\text{persp}\to\text{ortho}}} \begin{pmatrix} nx \\ ny \\ \text{未知项} \\ z \end{pmatrix} \cong \begin{pmatrix} \frac{n}{z}x \\ \frac{n}{z}y \\ \frac{\text{未知项}}{z} \\ 1 \end{pmatrix}
$$

通过把第 4 分量改成 $z$，除法被推迟到了后续的“透视除法”，而矩阵 $M_{\text{persp}\to\text{ortho}}$ 的第 1、2、4 行已经确定：

$$
M_{\text{persp}\to\text{ortho}} = \begin{pmatrix} n & 0 & 0 & 0 \\ 0 & n & 0 & 0 \\ ? & ? & ? & ? \\ 0 & 0 & 1 & 0 \end{pmatrix}
$$

只剩决定挤压后深度 $z'$ 的第 3 行未知。利用挤压操作的两条几何约束即可解出：

1. **约束一：近平面 $z = n$ 上的任意点 $(x, y, n, 1)^T$ 挤压前后位置不变**。
   结果仍为 $(x, y, n, 1)^T$，同乘 $w = n$ 后齐次向量必为 $(nx, ny, n^2, n)^T$。由于第 3 分量 $n^2$ 对近平面上任意 $(x, y)$ 恒成立，与 $x, y$ 无关，第 3 行的前两个元素**必定为 $0$**。设第 3 行为 $(0, 0, A, B)$，代入 $z = n$ 得第一个方程：

   $$
   0\cdot x + 0\cdot y + A n + B \cdot 1 = n^2 \implies A n + B = n^2
   $$

2. **约束二：远平面 $z = f$ 上的点挤压前后 $z$ 坐标保持 $f$ 不变**。
   取远平面中心点 $(0, 0, f, 1)^T$，挤压后仍为 $(0, 0, f, 1)^T$，同乘 $w = f$ 后齐次向量必为 $(0, 0, f^2, f)^T$。与第 3 行 $(0, 0, A, B)$ 做点积，得第二个方程：

   $$
   A f + B = f^2
   $$

两式相减得 $A(n - f) = n^2 - f^2 = (n - f)(n + f)$。因 $n \neq f$，消去得 **$A = n + f$**，回代得 **$B = -nf$**。

于是挤压矩阵与透视投影矩阵完整得出：

$$
M_{\text{persp}\to\text{ortho}} = \begin{pmatrix} n & 0 & 0 & 0 \\ 0 & n & 0 & 0 \\ 0 & 0 & n+f & -nf \\ 0 & 0 & 1 & 0 \end{pmatrix}, \qquad M_{\text{persp}} = M_{\text{ortho}} \, M_{\text{persp}\to\text{ortho}}
$$

### 对齐 OpenGL / PyGLM 与作业代码的正距离参数

在编写 OpenGL 代码（如 `glm.perspective(fov, aspect, near, far)` 和作业一的 `Perspective` 函数）时，有两处API 约定需要换算：

1. **由视场角与宽高比确定边界**：对称视锥满足 $l = -r, b = -t$。给定垂直视场角 $\text{fov}_y$ 和宽高比 $\text{aspect} = \frac{W}{H} = \frac{r}{t}$，在侧面直角三角形中有 $\tan\frac{\text{fov}_y}{2} = \frac{t}{\lvert n \rvert}$。记 $\cot\frac{\text{fov}_y}{2} = \frac{1}{\tan(\text{fov}_y / 2)}$，则纵向缩放项为 $\cot\frac{\text{fov}_y}{2}$，横向缩放项为 $\frac{\cot(\text{fov}_y / 2)}{\text{aspect}}$。
2. **输入 `near, far` 为正距离，且 OpenGL NDC 深度为左手系**（近平面映到 $z_{\text{ndc}} = -1$，远平面映到 $z_{\text{ndc}} = +1$，且相机前方 $z_e < 0$ 的点满足 $w_c = -z_e > 0$）：令 $n = -\text{near},\; f = -\text{far}$（其中 $\text{far} > \text{near} > 0$），调整符号并反转 NDC 的 $z$ 轴后，得到标准 OpenGL 透视投影矩阵（与作业一 `Perspective` 函数逐项对应）：

$$
M_{\text{persp}}^{\text{OpenGL}} = \begin{pmatrix} \frac{\cot(\text{fov}_y / 2)}{\text{aspect}} & 0 & 0 & 0 \\ 0 & \cot(\text{fov}_y / 2) & 0 & 0 \\ 0 & 0 & \frac{\text{far} + \text{near}}{\text{near} - \text{far}} & \frac{2 \cdot \text{far} \cdot \text{near}}{\text{near} - \text{far}} \\ 0 & 0 & -1 & 0 \end{pmatrix}
$$

检验两个平面端点：相机前方近平面点 $(0, 0, -\text{near}, 1)^T$ 乘上该矩阵得 $(0, 0, -\text{near}, +\text{near})^T$，除以 $w_c = \text{near}$ 得 $z_{\text{ndc}} = -1$；远平面点 $(0, 0, -\text{far}, 1)^T$ 乘完得 $(0, 0, +\text{far}, +\text{far})^T$，除以 $w_c = \text{far}$ 得 $z_{\text{ndc}} = +1$。近小远大，$w_c = -z_e > 0$ 保存了顶点到相机的真实正深度。

**思考与小练 1（经典必考母题）**：在课件推导的挤压矩阵 $M_{\text{persp}\to\text{ortho}}$ 下，近平面 $z = n$ 和远平面 $z = f$ 上的点 $z$ 坐标都不变。那么视锥体正中间的点 $\left(0, 0, \frac{n+f}{2}, 1\right)^T$（其中 $0 > n > f$），经过挤压并除以 $w$ 之后，它的新坐标 $z'$ 还是 $\frac{n+f}{2}$ 吗？它是被推向了近平面 $n$ 还是被推向了远平面 $f$？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：直接把 $\left(0, 0, \frac{n+f}{2}, 1\right)^T$ 乘进 $M_{\text{persp}\to\text{ortho}}$，除以第 4 分量算出 $z'$，再与原中点 $\frac{n+f}{2}$ 作差比大小（注意 $n, f$ 都是负数且 $0 > n > f$）。

**完整解答**：

将 $z = \frac{n+f}{2}$ 代入挤压后的深度公式 $z' = \frac{(n+f)z - nf}{z}$：

$$
z' = \frac{(n+f)\frac{n+f}{2} - nf}{\frac{n+f}{2}} = \frac{(n+f)^2 - 2nf}{n+f} = \frac{n^2 + f^2}{n + f}
$$

与原中点 $\frac{n+f}{2}$ 作差：

$$
z' - \frac{n+f}{2} = \frac{2(n^2 + f^2) - (n+f)^2}{2(n+f)} = \frac{(n - f)^2}{2(n + f)}
$$

分析符号：分子 $(n - f)^2 > 0$ 恒为正；因为 $0 > n > f$（两者皆为负数），分母 $2(n + f) < 0$ 恒为负。因此：

$$
z' - \frac{n+f}{2} < 0 \implies f < z' < \frac{n+f}{2} < n < 0
$$

新坐标 $z'$ 比原中点更负，说明视锥体内部的点**一律被推向了远平面 $f$**。例如取 $n = -1, f = -9$，原中点为 $-5$，挤压后 $z' = \frac{1 + 81}{-10} = -8.2$，明显偏向远平面 $-9$。

**易错提醒**：若改用正距离记号（$0 < N < F$），差值 $\frac{N^2+F^2}{N+F} - \frac{N+F}{2} = \frac{(F-N)^2}{2(N+F)} > 0$，距离数值变大同样代表离相机更远，即偏向远平面，两种记号下的几何结论完全一致。

</details>

## 4. 非线性深度精度与 Z-fighting 成因

刚才的推导揭示了一个直接影响渲染质量的工程现象：透视投影之后，标准化深度 $z_{\text{ndc}}$ 与相机空间真实深度距离 $d = -z_e \in [\text{near}, \text{far}]$ 之间**并非线性关系，而是一条反比例双曲线**：

$$
z_{\text{ndc}}(d) = \frac{z_c}{w_c} = \frac{\text{far} + \text{near}}{\text{far} - \text{near}} - \frac{2 \cdot \text{far} \cdot \text{near}}{(\text{far} - \text{near}) \, d}
$$

代一组常见的新手参数看看会发生什么：设 $\text{near} = 0.01$ 米，$\text{far} = 1000$ 米，$z_{\text{ndc}} \in [-1, +1]$ 总跨度为 $2$。计算距离相机仅 **$1$ 米** 处的点对应的 $z_{\text{ndc}}(1)$：

$$
z_{\text{ndc}}(1) \approx 1.00002 - \frac{20}{999.99 \times 1} \approx +0.98
$$

从 $0.01$ 米到 $1$ 米这 $99$ 厘米的距离，占用了 $[-1, +0.98]$ 即 **$99\%$ 的深度编码区间**；而从 $1$ 米到 $1000$ 米整整 $999$ 米的空间，全挤在 $[+0.98, +1.00]$ 最后 **$1\%$** 的浮点数精度里。

如果在 $500$ 米远处有一面墙和一张贴在墙面上的标语（相距 $2$ 厘米），量化进 24 位深度缓冲后两者的深度值几乎相同。稍微移动相机，浮点舍入误差微调，两个表面就会交替覆盖彼此，产生剧烈闪烁的锯齿条纹，称为 **Z-fighting（深度冲突）**。

在太阳系大作业渲染八大行星时，轨道半径量级达 $10^8$，若把 `near` 设得过小，远端行星与卫星立刻出现破面闪烁。工程中缓解 Z-fighting 的主要手段有三条：

1. **尽量把 `near` 平面调大**（例如从 `0.001` 调到 `0.5`，远端精度直接提升约 500 倍，调大 `near` 比减小 `far` 有效得多）；
2. 共面贴花开启 `glPolygonOffset` 施加多边形深度偏移；
3. 在现代图形 API 中采用 **Reverse-Z**（将近平面映到 $1$、远平面映到 $0$ 并配合 32 位浮点深度缓冲，利用浮点数在 $0$ 附近极高的指数分辨率抵消 $1/d$ 非线性挤压）。

## 5. 齐次裁剪、透视除法与视口变换

顶点着色器输出 $\boldsymbol{p}_{\text{clip}} = M_{\text{persp}} M_{\text{view}} M_{\text{model}} \boldsymbol{p}_{\text{model}} = (x_c, y_c, z_c, w_c)^T$ 后，固定硬件管线接着完成三步收尾：

1. **裁剪空间（Clip Space）齐次裁剪**：
   **为什么必须在除以 $w_c$ 之前做裁剪？** 如果一条线段一端在相机前方（$w_c > 0$），另一端穿过相机背后（$w_c < 0$），中间会经过 $w_c = 0$。先做除法不仅会触发除零，相机背后的负坐标除以负的 $w_c$ 还会负负得正翻折到屏幕前方产生伪影。因此在齐次裁剪空间中，硬件直接依据不等式组裁剪图元：

   $$
   -w_c \le x_c \le w_c, \qquad -w_c \le y_c \le w_c, \qquad -w_c \le z_c \le w_c \quad (\text{且 } w_c > 0)
   $$

2. **透视除法（Perspective Divide）进入 NDC**：
   裁剪后的有效顶点同除以 $w_c$，落入与窗口分辨率无关的规范立方体 $[-1, 1]^3$：

   $$
   \boldsymbol{p}_{\text{ndc}} = \begin{pmatrix} x_{\text{ndc}} \\ y_{\text{ndc}} \\ z_{\text{ndc}} \\ 1 \end{pmatrix} = \begin{pmatrix} x_c / w_c \\ y_c / w_c \\ z_c / w_c \\ 1 \end{pmatrix}
   $$

3. **视口变换（Viewport Transformation）进入屏幕空间**：
   把 $x_{\text{ndc}}, y_{\text{ndc}} \in [-1, 1]$ 线性映射到左下角起点为 $(t_x, t_y)$、像素宽高为 $W \times H$ 的屏幕窗口 $[t_x, t_x + W] \times [t_y, t_y + H]$（OpenGL 同时把 $z_{\text{ndc}} \in [-1, 1]$ 映到窗口深度 $[0, 1]$）：

   $$
   M_{\text{viewport}} = \begin{pmatrix} \frac{W}{2} & 0 & 0 & \frac{W}{2} + t_x \\ 0 & \frac{H}{2} & 0 & \frac{H}{2} + t_y \\ 0 & 0 & \frac{1}{2} & \frac{1}{2} \\ 0 & 0 & 0 & 1 \end{pmatrix}, \qquad \begin{cases} x_{\text{screen}} = \dfrac{W}{2}(x_{\text{ndc}} + 1) + t_x \\[6pt] y_{\text{screen}} = \dfrac{H}{2}(y_{\text{ndc}} + 1) + t_y \end{cases}
   $$

   使用 `PIL.Image` 或 `numpy` 保存软光栅图像时要注意：OpenGL 屏幕坐标原点 $(0, 0)$ 在**左下角**（$y$ 向上增长），而图像数组 `img[row][col]` 的第 0 行在**左上角**（向下增长），写入数组前需翻转纵坐标为 `H - 1 - int(y_screen)`。

**思考与小练 2**：设相机位于世界坐标 $\boldsymbol{e} = (0, 0, 5)$，看向原点 $\boldsymbol{c} = (0, 0, 0)$，上方向 $\boldsymbol{u}_{\text{up}} = (0, 1, 0)$；透视投影参数为垂直视场角 $\text{fov}_y = 90^\circ$，宽高比 $\text{aspect} = \frac{4}{3}$，$\text{near} = 1$，$\text{far} = 9$；屏幕视口起点 $(0, 0)$，分辨率 $W = 800, H = 600$。现有一个世界空间顶点 $P_w = (2, 1.5, 1)$，请完整算出它在相机空间、裁剪空间、NDC 空间以及最终屏幕像素空间的坐标。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：按流水线顺序逐步计算：$P_w \xrightarrow{M_{\text{view}}} P_e \xrightarrow{M_{\text{persp}}^{\text{OpenGL}}} P_c \xrightarrow{\div w_c} P_{\text{ndc}} \xrightarrow{M_{\text{viewport}}} P_{\text{screen}}$。

**完整解答**：

1. **视图变换到相机空间 $P_e$**：
   相机位于 $+z$ 轴朝 $-z$ 看，$\boldsymbol{r} = (1,0,0), \boldsymbol{u} = (0,1,0), -\boldsymbol{f} = (0,0,1)$，仅需平移 $(0, 0, -5)$：

   $$
   P_e = M_{\text{view}} \begin{pmatrix} 2 \\ 1.5 \\ 1 \\ 1 \end{pmatrix} = \begin{pmatrix} 2 \\ 1.5 \\ 1 - 5 \\ 1 \end{pmatrix} = \begin{pmatrix} 2 \\ 1.5 \\ -4 \\ 1 \end{pmatrix}
   $$

2. **透视投影到裁剪空间 $P_c$**：
   $\cot(90^\circ / 2) = 1$，$\frac{1}{\text{aspect}} = 0.75$；第 3 行两项分别为 $\frac{9+1}{1-9} = -1.25$ 和 $\frac{2\times 9\times 1}{1-9} = -2.25$：

   $$
   P_c = \begin{pmatrix} 0.75 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & -1.25 & -2.25 \\ 0 & 0 & -1 & 0 \end{pmatrix} \begin{pmatrix} 2 \\ 1.5 \\ -4 \\ 1 \end{pmatrix} = \begin{pmatrix} 1.5 \\ 1.5 \\ 2.75 \\ 4 \end{pmatrix}
   $$

   （齐次裁剪检查：$x_c, y_c, z_c$ 全部落在 $[-4, +4]$ 内，保留。）

3. **透视除法到 NDC 空间 $P_{\text{ndc}}$**：同除以 $w_c = 4$：

   $$
   P_{\text{ndc}} = \left(\frac{1.5}{4}, \; \frac{1.5}{4}, \; \frac{2.75}{4}\right)^T = (0.375, \; 0.375, \; 0.6875)^T
   $$

4. **视口变换到屏幕坐标 $P_{\text{screen}}$**：

   $$
   \begin{aligned}
   x_{\text{screen}} &= \frac{800}{2}(0.375 + 1) + 0 = 550 \\
   y_{\text{screen}} &= \frac{600}{2}(0.375 + 1) + 0 = 412.5 \\
   z_{\text{window}} &= 0.5 \times 0.6875 + 0.5 = 0.84375
   \end{aligned}
   $$

   最终该顶点落在屏幕像素坐标 **$(550, 412.5)$** 处。

**易错提醒**：留意第 3 步算出的 $z_{\text{ndc}} = +0.6875$——点 $P$ 到相机的距离 $d = 4$ 比视锥深度中点 $\frac{1+9}{2} = 5$ 更近，但它的 NDC 深度已超过 $0$ 来到 $+0.6875$，直观体现了深度值向远平面聚集的现象。

</details>

**思考与小练 3**：当用户拖拽窗口边缘把渲染窗口从 $800 \times 600$ 横向拉宽成 $1600 \times 600$ 时，如果程序只调用了 `glViewport(0, 0, 1600, 600)` 更新视口，却忘了同步重新计算透视投影矩阵 $M_{\text{persp}}$，屏幕上的地球仪会发生什么变形？为什么？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：区分投影矩阵里的 `aspect`（负责从世界取多宽的景压进 $[-1,1]^2$）与 `glViewport` 里的 `W, H`（负责把 $[-1,1]^2$ 铺到多宽的像素画布上）。

**完整解答**：

屏幕上的地球仪会被**水平横向拉伸成宽椭球（横向拉宽 $2$ 倍）**。

原因：透视投影矩阵里的 `aspect` 仍停留在旧值 $\frac{4}{3}$，它把世界里宽高比为 $4:3$ 的取景范围映射到正方形 NDC 区间 $[-1, 1]^2$；随后 `glViewport` 把 $[-1, 1]^2$ 横向拉伸到了 $16:6$（即 $8:3$，比 $4:3$ 宽了一倍）的窗口画布上，所有物体在水平方向都被放大了两倍。

正确的处理方式正如大作业 `FrameAdjust` 回调函数所示：窗口尺寸改变时，**既要调用 `glViewport(0, 0, newW, newH)`，也必须用新的 `newW / float(newH)` 重新计算投影矩阵中的 `aspect`**。

**易错提醒**：窗口最小化时 `newH` 可能变为 `0`，计算 `newW / newH` 前需先判断 `if newH == 0: return` 防止除零崩溃。

</details>
