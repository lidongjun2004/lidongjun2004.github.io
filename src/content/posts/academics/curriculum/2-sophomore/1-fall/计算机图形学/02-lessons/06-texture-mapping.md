---
title: "第 6 讲：纹理映射、Mipmap 与凹凸贴图"
description: "从 UV 反向映射、双线性插值手算，深入到纹理缩小摩尔纹与 Mipmap 三线性/各向异性过滤，以及 TBN 凹凸法线贴图与立方体环境贴图"
date: 2026-08-27
updated: 2026-12-02
---

在上一讲的 Blinn-Phong 公式里，漫反射系数 $k_d$ 对整个物体只是一个固定常数。但现实中的地球表面有海洋与陆地，木桌有深浅交错的纹路，橙子表皮布满细密的凹坑——如果为每个花纹色块和微米级小坑去建立海量微型三角形，几何开销根本无法承受。

**纹理映射**（Texture Mapping）的思路是让多边形网格只负责宏观轮廓，把表面逐点变化的属性（漫反射颜色 $k_d$、粗糙度、高度或法线方向）预先存储在二维图像里，在片元着色阶段按坐标查表映射。

## 1. UV 参数化与反向映射（Backward Mapping）

### 纹理坐标 $(u, v)$ 与纹素（Texel）

我们将二维纹理图像的横纵坐标归一化到 $[0, 1] \times [0, 1]$，记为 $(u, v)$（在 OpenGL 课件中也常记作 $(s, t)$）；为与屏幕像素（Pixel）区分，纹理图像里的像素单元称为**纹素**（Texel，Texture Element）。

在三维表面与二维纹理之间建立对应关系的过程称为**参数化**（Parameterization）：建模时为每个三角形顶点指定一组 $(u, v)$ 坐标。例如第二次作业生成地球仪网格 `sphere_mesh` 时，利用经度角 $\theta \in [0, 2\pi]$ 和纬度角 $\phi \in [-\frac{\pi}{2}, \frac{\pi}{2}]$ 建立球面映射：

$$
x = R\cos\phi\cos\theta, \quad y = R\sin\phi, \quad z = R\cos\phi\sin\theta \implies u = \frac{\theta}{2\pi} \in [0, 1], \quad v = \frac{\phi + \pi/2}{\pi} \in [0, 1]
$$

球面经纬展开在赤道附近较均匀，但在南北极点 $\cos\phi = 0$ 处会产生聚集扭曲；复杂模型则通常沿接缝剪开摊平，拼成一张 **Texture Atlas**。当 $(u, v)$ 超出 $[0, 1]$ 时，可通过环绕模式控制：`GL_REPEAT` 取小数部分实现地砖无缝重复平铺；`GL_CLAMP_TO_EDGE` 则钳制在边缘纹素上。

### 为什么管线采用反向映射

如果从纹理出发，遍历每个纹素计算它投到屏幕的位置（正向映射 Forward Mapping），当物体靠近相机放大时，屏幕像素之间会留下未被覆盖的空洞。

因此光栅化管线统一采用**反向映射**（Backward Mapping）：**遍历屏幕上的每个片元 $(x, y)$ $\to$ 用透视校正重心坐标插值出该片元的 $(u, v)$ $\to$ 到二维纹理图像中反查颜色**：

![参数坐标和纹理坐标经世界坐标映射到屏幕坐标](/images/academics/computer-graphics/lessons/texture-mapping-flow.webp)

反向映射消除了空洞，但插值得到的纹素坐标通常不是整数，且单个屏幕像素在纹理图上覆盖的“足迹”（Footprint）随距离大幅变化，由此引出**纹理放大**与**纹理缩小**两类过滤问题。

## 2. 纹理放大（Magnification）与双线性插值手算

当相机离物体很近时，**纹理分辨率不足**：屏幕上十几个像素落在同一个纹素内部（像素足迹面积 $< 1$ 个纹素），称为**纹理放大**。

设纹理尺寸为 $W_t \times H_t$，片元的归一化坐标 $(u, v)$ 换算到纹素网格坐标为 $(x_t, y_t) = (u \cdot W_t, \; v \cdot H_t)$，每个纹素 $(i, j)$ 的颜色定义在方格中心 $(i + 0.5, j + 0.5)$ 处：

1. **最近邻采样（Nearest-Neighbor，`GL_NEAREST`）**：
   直接取距离采样点 $(x_t, y_t)$ 最近的单个纹素 $(\lfloor x_t \rfloor, \lfloor y_t \rfloor)$。计算最快，但邻近多个屏幕像素取到完全相同的颜色，会呈现明显的马赛克方块感。

2. **双线性插值（Bilinear Interpolation，`GL_LINEAR`）**：
   找出包围采样点 $(x_t, y_t)$ 的**周围 4 个最近纹素中心**：记左下为 $(x_0, y_0)$（颜色 $c_{00}$）、右下为 $(x_1, y_0)$（颜色 $c_{10}$）、左上为 $(x_0, y_1)$（颜色 $c_{01}$）、右上为 $(x_1, y_1)$（颜色 $c_{11}$），计算采样点距左下中心的小数偏移：

   $$
   s = x_t - x_0 \in [0, 1], \qquad t = y_t - y_0 \in [0, 1]
   $$

   记一维线性插值 $\operatorname{lerp}(k, a, b) = (1 - k)a + k b$，按“**先水平插两次、再竖直插一次**”三步计算：

   - **第 1 步（底排水平插值）**：$u_0 = \operatorname{lerp}(s, \; c_{00}, \; c_{10}) = (1 - s)c_{00} + s c_{10}$；
   - **第 2 步（顶排水平插值）**：$u_1 = \operatorname{lerp}(s, \; c_{01}, \; c_{11}) = (1 - s)c_{01} + s c_{11}$；
   - **第 3 步（纵向合成插值）**：

     $$
     c(x_t, y_t) = \operatorname{lerp}(t, \; u_0, \; u_1) = (1 - s)(1 - t)c_{00} + s(1 - t)c_{10} + (1 - s)t c_{01} + s t c_{11}
     $$

### 最小手算算例

设有一张 $4 \times 4$ 灰度纹理，纹素 $(1, 1), (2, 1), (1, 2), (2, 2)$ 的中心分别位于 $(1.5, 1.5), (2.5, 1.5), (1.5, 2.5), (2.5, 2.5)$，灰度值依次为 $c_{00} = 10,\; c_{10} = 50,\; c_{01} = 30,\; c_{11} = 90$。求归一化坐标 $(u, v) = (0.4375, 0.5625)$ 处的双线性插值结果：

1. 换算纹素坐标：$x_t = 0.4375 \times 4 = 1.75$，$y_t = 0.5625 \times 4 = 2.25$；
2. 左下纹素中心为 $(1.5, 1.5)$，小数偏移 $s = 1.75 - 1.5 = 0.25$，$t = 2.25 - 1.5 = 0.75$；
3. 底排水平插值：$u_0 = 0.75 \times 10 + 0.25 \times 50 = 20$；
4. 顶排水平插值：$u_1 = 0.75 \times 30 + 0.25 \times 90 = 45$；
5. 竖直插值：$c = 0.25 \times 20 + 0.75 \times 45 = 38.75$。

## 3. 纹理缩小（Minification）摩尔纹与 Mipmap 金字塔

纹理缩小时往往会产生比放大更严重的视觉伪影。正如第二次作业 Task 2 初始 `texture.py` 所示：近处棋盘格清晰整齐，远处地平线附近却拧成一片剧烈闪烁的**摩尔纹**。

### 为什么缩小时双线性插值依然失效

远处地面上**单个屏幕像素的足迹可能覆盖纹理图里 $64 \times 64 = 4096$ 个黑白交替的纹素**。这片区域真实的平均颜色应当是 $50\%$ 中性灰，但无论是最近邻取 1 个纹素，还是双线性插值取 4 个纹素，都只是在 4096 个纹素里做局部点采样——镜头微动就会在纯黑和纯白之间跳变，造成严重欠采样走样。

实时遍历几千个纹素求平均代价过高。Lance Williams 于 1983 年提出将“运行期遍历求和”转化为“离线预计算区域平均值（Range Query）”：在加载纹理时预先生成一套尺寸逐级减半的图像金字塔，即 **Mipmap**。

![Mipmap 为同一纹理预存逐级缩小的分辨率层次](/images/academics/computer-graphics/lessons/mipmap-hierarchy.webp)

### Mipmap 层级结构与“仅多占 $1/3$ 显存”推导

设原始纹理（第 $0$ 层，Level $0$）分辨率为 $N \times N$（$N = 2^k$）：

- 第 $1$ 层将每 $2 \times 2$ 纹素平均为 1 个，分辨率为 $\frac{N}{2} \times \frac{N}{2}$（面积为原图的 $\frac{1}{4}$）；
- 第 $2$ 层分辨率为 $\frac{N}{4} \times \frac{N}{4}$（面积为原图的 $\frac{1}{16}$）；
- 依此类推直到最后一层 $1 \times 1$，共 $\log_2 N + 1$ 层。

设第 $0$ 层原图占用字节数为 $M$，新增的所有金字塔层级总显存按无穷等比级数求和：

$$
\Delta \text{Mem} = M \left( \frac{1}{4} + \frac{1}{16} + \frac{1}{64} + \cdots \right) = M \sum_{i=1}^{\infty} \left(\frac{1}{4}\right)^i = M \cdot \frac{1/4}{1 - 1/4} = \frac{1}{3} M
$$

整套 Mipmap 金字塔**仅额外增加原图 $\frac{1}{3}$（约 $33.3\%$）的显存开销**。

### 屏幕偏导数算层级 $D$ 与三线性插值（Trilinear Interpolation）

GPU 以 $2 \times 2$ 像素块并行执行片元着色器，通过右邻像素 $(x+1, y)$ 与上邻像素 $(x, y+1)$ 的纹理坐标差分（已乘上原图宽高 $(W_t, H_t)$ 换算为纹素单位），估算屏幕像素足迹在纹理空间的两条边长 $L_x, L_y$：

$$
L_x = \sqrt{\left(\frac{\partial u}{\partial x}\right)^2 + \left(\frac{\partial v}{\partial x}\right)^2}, \qquad
L_y = \sqrt{\left(\frac{\partial u}{\partial y}\right)^2 + \left(\frac{\partial v}{\partial y}\right)^2}, \qquad
L = \max(L_x, L_y)
$$

连续 Mipmap 层级 $D$ 由以 $2$ 为底的对数确定：

$$
D = \log_2 L \qquad (\text{当 } D < 0 \text{ 时钳制为 } D = 0)
$$

若将小数 $D$（如 $2.3$）直接四舍五入为整数层级，地面上不同层交界处会出现明显的清晰度突变环带。**三线性插值**（Trilinear Interpolation，对应 OpenGL 的 `GL_LINEAR_MIPMAP_LINEAR`）在相邻两层之间再做一次线性过渡：

1. 在下层 $D_1 = \lfloor D \rfloor$ 做一次**双线性插值**，得颜色 $c_{\text{floor}}$；
2. 在上层 $D_2 = \lfloor D \rfloor + 1$ 做一次**双线性插值**，得颜色 $c_{\text{ceil}}$；
3. 按层间小数权重 $w = D - \lfloor D \rfloor$ 线性混合：

   $$
   c_{\text{trilinear}} = (1 - w) c_{\text{floor}} + w c_{\text{ceil}}
   $$

### 斜视过度模糊（Overblur）与各向异性过滤

Mipmap 的每一层都是长宽同步减半的正方形。当相机以低掠射角斜看远方路面时，屏幕正方形像素投到地面纹理上的足迹是一个狭长矩形（例如横向仅跨 $L_x = 2$ 个纹素，纵向拉长跨 $L_y = 64$ 个纹素）。按 $L = \max(2, 64) = 64$ 计算会选出第 $6$ 层，导致横向原本只需模糊 2 倍的细节也被迫模糊了 64 倍，造成远处斜视地面过度模糊（Overblur）。

**各向异性过滤**（Anisotropic Filtering）专门针对非正方形足迹：

- **Ripmap（矩形金字塔）**：允许水平和竖直方向独立减半，可准确查询**轴对齐矩形**区域。总显存变为原图的 $(1 + \frac{1}{2} + \frac{1}{4} + \cdots)^2 = 4$ 倍，即**额外多占 $3$ 倍显存**；
- **EWA 过滤（Elliptical Weighted Average）**：Ripmap 仍难以应对对角线斜向拉长的椭圆足迹。现代 GPU 开启各向异性过滤（如 16x AF）时，会沿椭圆足迹长轴多次采样较清晰的低层 Mipmap 做加权平均，在保持 $+\frac{1}{3}$ 显存开销的同时消除任意角度的斜视模糊。

**思考与小练 1**：设原始纹理第 $0$ 层分辨率为 $256 \times 256$。渲染某屏幕像素 $(x, y)$ 时，测得其归一化纹理坐标为 $(0.5, 0.5)$，右邻像素 $(x+1, y)$ 为 $(0.5 + \frac{3}{256}, \; 0.5 + \frac{4}{256})$，上邻像素 $(x, y+1)$ 为 $(0.5, \; 0.5 + \frac{2}{256})$。请计算该像素对应的连续 Mipmap 层级 $D$；若开启三线性插值，它将在哪两层之间按什么权重混合？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先把归一化 UV 差分乘以纹理尺寸 $256$ 化为纹素跨度，算出 $L_x, L_y$ 取最大值得 $L$，再求 $D = \log_2 L$。

**完整解答**：

1. **换算纹素空间偏导跨度**：
   - 沿屏幕 $x$ 方向：$\frac{\partial u}{\partial x} = 3$，$\frac{\partial v}{\partial x} = 4 \implies L_x = \sqrt{3^2 + 4^2} = 5$（纹素）；
   - 沿屏幕 $y$ 方向：$\frac{\partial u}{\partial y} = 0$，$\frac{\partial v}{\partial y} = 2 \implies L_y = \sqrt{0^2 + 2^2} = 2$（纹素）。

2. **计算连续层级 $D$**：

   $$
   L = \max(5, 2) = 5 \implies D = \log_2 5 \approx 2.3219
   $$

3. **三线性插值层间权重**：
   $\lfloor D \rfloor = 2$，$\lceil D \rceil = 3$，小数权重 $w = \log_2 5 - 2 \approx 0.3219$。硬件将在 **Level 2（$64 \times 64$）** 和 **Level 3（$32 \times 32$）** 各做一次双线性插值，再按 **$0.6781 \times c_{\text{Level 2}} + 0.3219 \times c_{\text{Level 3}}$** 混合输出。

**易错提醒**：计算前必须把 $[0, 1]$ 归一化 UV 差分乘上原图宽高 $(W_t, H_t)$ 转为纹素单位，否则直接对小数取对数会得出负数层级。

</details>

## 4. 凹凸/法线贴图（TBN 空间）、位移贴图与环境贴图

纹理完全不必只存颜色，它同样可以存储高度场、切线空间法线或全景环境光。

### 凹凸贴图（Bump Mapping）与法线贴图（Normal Mapping）

根据光照公式 $L_d \propto \hat{\boldsymbol{n}} \cdot \hat{\boldsymbol{l}}$，人眼主要通过明暗变化感知表面微小起伏。**即使底层网格完全平坦，只要在每个片元处根据纹理扰动法线 $\hat{\boldsymbol{n}}$，光照结果就会呈现出逼真的凹凸质感。**

1. **凹凸贴图（高度差分求扰动法线，对应作业二 Task 4）**：
   单通道灰度图记录相对高度 $h(u, v)$。在表面局部**切线空间**（Tangent Space：切线 $\boldsymbol{T}$ 为 $x$ 轴、副切线 $\boldsymbol{B}$ 为 $y$ 轴、原几何法线 $\boldsymbol{N}$ 为 $+z$ 轴，原始法线为 $(0, 0, 1)^T$）中，用相邻纹素有限差分计算坡度：

   $$
   d_u = k_h \bigl( h(u + \Delta u, v) - h(u - \Delta u, v) \bigr), \qquad
   d_v = k_h \bigl( h(u, v + \Delta v) - h(u, v - \Delta v) \bigr)
   $$

   将切向量 $(1, 0, d_u)^T$ 与 $(0, 1, d_v)^T$ 叉乘并归一化，即得切线空间扰动法线：

   $$
   \boldsymbol{n}_{\text{tangent}} = \operatorname{normalize}\bigl( (-d_u, \; -d_v, \; 1)^T \bigr)
   $$

2. **法线贴图与 TBN 矩阵**：
   若把预计算好的 $\boldsymbol{n}_{\text{tangent}} \in [-1, 1]^3$ 经 $0.5 \boldsymbol{n}_{\text{tangent}} + 0.5$ 编码进 RGB 贴图，就是**法线贴图**（平坦处法线 $(0,0,1)$ 编码后为 $(0.5, 0.5, 1.0)$，因此法线贴图整体呈蓝紫色）。采样解码 `n_tan = normalize(texRGB * 2.0 - 1.0)` 后，需左乘由世界空间单位切线 $\boldsymbol{T}$、副切线 $\boldsymbol{B} = \boldsymbol{N} \times \boldsymbol{T}$、法线 $\boldsymbol{N}$ 按列组成的 **$3 \times 3$ TBN 正交矩阵**，变换回世界空间再参与光照：

   $$
   \boldsymbol{n}_{\text{world}} = \operatorname{normalize}\!\left( \begin{pmatrix} T_x & B_x & N_x \\ T_y & B_y & N_y \\ T_z & B_z & N_z \end{pmatrix} \boldsymbol{n}_{\text{tangent}} \right)
   $$

3. **与位移贴图（Displacement Mapping）的对比**：
   凹凸贴图和法线贴图**不改变任何顶点位置**，因此物体边缘**轮廓线（Silhouette）依然是平直光滑的**，也无法产生凸起挡住凹坑的自阴影。**位移贴图**则在高度细分的密集网格上沿法线真实移动顶点 $\boldsymbol{p}' = \boldsymbol{p} + h(u, v)\boldsymbol{N}$，轮廓和阴影完全真实，代价是几何面数大幅上升。

### 环境贴图（Environment Mapping）：球面图与立方体贴图（Cube Map）

渲染光滑金属球对远方环境的镜面反射时，可在片元处计算视线反射方向 $\boldsymbol{r}$，直接去预先拍好的 $360^\circ$ 环境纹理查表：

- **球面贴图（Spherical Map）**：用单张经纬图存储，在上下极点存在严重拉伸扭曲；
- **立方体贴图（Cube Map）**：用外接正方体的 **6 张正方形贴图**（$\pm X, \pm Y, \pm Z$）存储，消除了极点畸变。给定反射方向 $\boldsymbol{r} = (r_x, r_y, r_z)^T$ 时：**先取绝对值最大的分量确定命中哪一面**（如 $\lvert r_x \rvert$ 最大且 $r_x > 0$ 则命中 $+X$ 面），再将其余两分量同除以该最大绝对值映射到 $[-1, 1]^2$，线性换算至 $[0, 1]^2$ 采样。

**思考与小练 2**：一张分辨率为 $1024 \times 1024$、每纹素占 $4$ 字节（RGBA8）的无压缩贴图，原图大小恰好是 $4\text{ MB}$。请问：① 生成全套 Mipmap 后，总显存占用约为多少 MB？② 若改为生成全套各向异性 Ripmap，总显存占用约为多少 MB？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：原图占 $4\text{ MB}$；Mipmap 额外增加原图的 $\frac{1}{3}$（总计 $\frac{4}{3}$ 倍），Ripmap 额外增加原图的 $3$ 倍（总计 $4$ 倍）。

**完整解答**：

1. **全套 Mipmap 总显存**：

   $$
   \text{Total}_{\text{Mipmap}} \approx 4\text{ MB} \times \left(1 + \frac{1}{3}\right) = \frac{16}{3}\text{ MB} \approx 5.33\text{ MB}
   $$

2. **全套 Ripmap 总显存**：

   $$
   \text{Total}_{\text{Ripmap}} \approx 4\text{ MB} \times 4 = 16\text{ MB}
   $$

**易错提醒**：审题时区分“**额外增加**多少显存”（Mipmap 为 $\frac{1}{3}$，Ripmap 为 $3$ 倍）与“连同原图在内的**总显存**”（Mipmap 为 $\frac{4}{3}$，Ripmap 为 $4$ 倍）。

</details>

**思考与小练 3**：金属球表面某点算出的世界空间反射向量为 $\boldsymbol{r} = (-2, \; 4, \; -1)^T$。采样天空盒 Cube Map 时，这束反射光会命中六个面（$\pm X, \pm Y, \pm Z$）中的哪一个面？打在该正方形面上的交点相对于面中心 $[-1, 1]^2$ 的其余两维坐标数值是多少？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：比较三个分量绝对值 $\lvert -2 \rvert = 2,\; \lvert 4 \rvert = 4,\; \lvert -1 \rvert = 1$，找出主导轴及正负号，再把其余两分量同除以最大绝对值。

**完整解答**：

1. **选定命中面**：三个分量绝对值中 $\lvert r_y \rvert = 4$ 最大，且 $r_y = +4 > 0$，射线命中顶面 **$+Y$ 面**（平面 $y = +1$）。
2. **求面内 $[-1, 1]^2$ 交点坐标**：将向量 $\boldsymbol{r}$ 同除以 $\lvert r_y \rvert = 4$：

   $$
   \frac{\boldsymbol{r}}{4} = (-0.5, \; 1, \; -0.25)^T
   $$

   交点在 $+Y$ 面上的局部归一化平面坐标为 $(x, z) = (-0.5, \; -0.25)$。

**易错提醒**：第二步除以的是最大分量的**绝对值** $\lvert r_{\max} \rvert$（正数），若误除以带负号的分量本身，命中负半轴面时坐标正负号会颠倒。

</details>
