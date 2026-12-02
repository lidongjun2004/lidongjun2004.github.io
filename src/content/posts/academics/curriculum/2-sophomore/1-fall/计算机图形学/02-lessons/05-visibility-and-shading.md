---
title: "第 5 讲：可见性、深度缓冲与局部光照着色"
description: "厘清背面剔除、画家算法与 Z-Buffer 消隐机制，推导重心坐标透视校正插值公式，并拆解 Blinn-Phong 局部光照模型与三种着色频率"
date: 2026-08-27
updated: 2026-12-02
---

光栅化器算出一个三角形覆盖了哪些像素之后，在把颜色真正写入帧缓冲之前，还必须回答两个相互独立的问题：

1. **可见性（Visibility / Hidden Surface Removal）**：同一个像素位置可能前后叠了多个不同物体的三角形，究竟谁在最前面、谁被挡住了看不见？
2. **着色（Shading）**：那个未被遮挡的表面片元，在当前光源、材质和相机视角下，应该算出什么明暗和颜色？

初学者容易把“背光变暗（Shading）”和“被前物遮挡（Visibility）”混为一谈。这一讲我们先把可见性算法从全局排序演进到硬件 **Z-Buffer**，再打通三角形内部的**重心坐标与透视校正插值**，最后建立 **Blinn-Phong 局部光照模型**。

## 1. 背面剔除与画家算法的循环遮挡瓶颈

### 背面剔除（Back-Face Culling）：只管朝向，不管遮挡

观察一个实心封闭不透明的茶壶或球体，任何时刻大约有一半的三角形背对着相机（它们必然被物体朝向相机的正面前壁挡在后面）。在光栅化之前把这些背面直接丢弃，可以省去约一半的光栅化与着色开销。

判别正面与背面有三种等价方式（默认约定正面顶点按**逆时针 CCW** 排列）：

1. **世界或相机空间点积法**：取三角形外法线 $\boldsymbol{n} = (B - A) \times (C - A)$ 与从三角形指向相机的视线向量 $\boldsymbol{v}$。若 $\boldsymbol{v} \cdot \boldsymbol{n} > 0$ 为正面；若 $\boldsymbol{v} \cdot \boldsymbol{n} \le 0$ 为背面，剔除；
2. **相机空间正交近似**：在正交投影下视线恒沿 $+z_e$，只需检查相机空间法线的 $z$ 分量 $n_z > 0$（注意透视投影下视线呈放射状，需算 $(-\boldsymbol{p}_e) \cdot \boldsymbol{n}_e > 0$ 或转到屏幕空间判绕序）；
3. **NDC / 屏幕空间绕序面积法（GPU 硬件实际采用）**：透视除法落到二维平面后，直接计算有向面积两倍 $(x_B - x_A)(y_C - y_A) - (y_B - y_A)(x_C - x_A)$，大于 $0$ 保持逆时针即为正面，小于等于 $0$ 已翻转为顺时针即为背面。

背面剔除有两个使用边界：**第一，它无法判断两个都朝向相机的正面谁挡住谁**（如近处的人物挡住远处的墙面）；**第二，对于未封闭的单层薄片（如旗帜、树叶、开口杯子）或半透明双面材质，不能直接开启背面剔除**，否则转到背面观察时模型会消失。

### 画家算法（Painter's Algorithm）的循环遮挡问题

油画家作画时，先画远处的天空和远山，再画中景的树木，最后把近处的人物覆盖涂在上面。模仿这个思路，在物体空间按三角形深度从远到近排序，依次光栅化写入帧缓冲，就是**画家算法**。

但在三维空间里，画家算法遇到两类几何构型就会失效：

1. **多边形互相穿插**：两个斜交穿插的三角形彼此穿过对方，不存在单一的前后深度顺序；
2. **循环遮挡（Cyclic Overlap）**：即便三个三角形互不相交，只要像三片风车扇叶一样首尾相压——三角形 $A$ 的右端压着 $B$，$B$ 的下端压着 $C$，$C$ 的左端又反过来压着 $A$，偏序关系形成环路 $A \prec B \prec C \prec A$，任何全局排序算法都无法排出先后顺序。

早期静态场景引擎曾用 **BSP 树**（Binary Space Partitioning Tree，二叉空间分割树）在预处理阶段沿多边形所在平面递归切碎跨界三角形，但建树耗时且难以应对高频移动的动态物体。

## 2. Z-Buffer 深度缓冲与半透明混合顺序

### Z-Buffer：放弃全局排序，在每个像素独立记录最近深度

三角形之间可能互相循环遮挡，但在屏幕上某一个具体的采样像素 $(x, y)$ 处，穿过该点的视线与各个三角形交出的深度 $z$ 只是一组实数，实数永远可以比较大小求最小值。

这就是 **Z-Buffer（深度缓冲）算法**。除了存储颜色的帧缓冲 `color_buf[W][H]`，在显存中再开辟一张同分辨率的二维浮点数组 `depth_buf[W][H]`，记录每个像素“截至目前见过的最近深度”（设深度 $z$ 越小代表离相机越近）：

```python
# 每一帧开始前：清空颜色缓冲，将深度缓冲全部初始化为无穷远 (+inf 或 1.0)
for x in range(W):
    for y in range(H):
        color_buf[x][y] = BACKGROUND_COLOR
        depth_buf[x][y] = float("inf")

# 按任意顺序遍历场景里的每一个三角形 T
for T in triangles:
    for (x, y, z_frag, color_frag) in rasterize(T):
        if z_frag < depth_buf[x][y]:       # 新片元比当前记录的最近表面更近
            depth_buf[x][y] = z_frag       # 更新最近深度记录
            color_buf[x][y] = color_frag   # 覆盖写入新颜色
        # 否则被更近的物体挡住，直接丢弃该片元
```

Z-Buffer 之所以成为所有现代 GPU 的硬件标准，源于三条性质：

- **时间复杂度为线性 $O(n)$**（假设每个三角形平均覆盖常数个像素）：Z-Buffer 并没有对 $n$ 个三角形做 $O(n \log n)$ 的全序排序，而是在每个像素独立求一组数的最小值 $\min$，扫描一遍即可完成；
- **绘制结果与不透明三角形的提交顺序无关**（不计共面 Z-fighting）：无论先画近处再画远处，还是像作业一第 d 问 `render([t2, t1])` 那样先画远再画近，最终留下的都是深度最小的片元（工程优化中常粗略按**从近到远**提交不透明物体，使近处遮挡物尽早压低 `depth_buf`，让后续被挡片元在运行 Fragment Shader 前就被硬件 **Early-Z** 提前剔除）；
- **与 MSAA 配合时逐子样本存深度**：开启 $4\times \text{MSAA}$ 时，`depth_buf` 容量同步扩大为每像素 4 个槽位，逐子样本做深度测试，确保斜边遮挡处同样平滑。

### 为什么半透明物体必须关闭深度写入并按“从远到近”绘制

处理**半透明物体**（如彩色玻璃、烟雾）时，当前片元不透明度为 $\alpha \in [0, 1]$，需要与帧缓冲已有颜色 $C_{\text{dst}}$ 做 **Alpha 混合**：

$$
C_{\text{out}} = \alpha C_{\text{src}} + (1 - \alpha) C_{\text{dst}}
$$

单纯依赖 Z-Buffer 会遇到两个障碍：

1. **近处透明层遮断远处背景**：若先绘制近处的半透明玻璃（$z = 2$）并把 $z = 2$ 写进 `depth_buf`，随后绘制玻璃后方的远山（$z = 10$）时，Z-Buffer 判定 $10 > 2$ 会直接丢弃远山，导致透过玻璃看不到后方物体；
2. **Alpha 混合不可交换**：先画远山再叠玻璃，与先画玻璃再叠远山，计算出的 $\alpha C_1 + (1-\alpha)C_2$ 结果不同。

因此，实时渲染处理半透明物体的标准两阶段流程为：

1. **第 1 步**：开启深度测试与深度写入（`glDepthMask(GL_TRUE)`），绘制场景中**所有不透明物体**；
2. **第 2 步**：**保持深度测试开启**（被不透明墙壁挡在后面的玻璃仍需剔除），但**关闭深度缓冲写入**（`glDepthMask(GL_FALSE)`），将所有**半透明图元按距离相机从远到近排序**，依次做 Alpha 混合绘制。

## 3. 重心坐标与透视校正插值

顶点着色器只在三角形的三个顶点 $A, B, C$ 上计算属性。光栅化得到三角形内部的像素后，需要通过**重心坐标**（Barycentric Coordinates）把顶点属性平滑插值到内部任一点 $P$。

### 重心坐标的面积比求法

在三角形 $\triangle ABC$ 所在平面内，任意一点 $P$ 可唯一表示为三顶点的仿射组合：

$$
P = \alpha A + \beta B + \gamma C, \qquad \alpha + \beta + \gamma = 1
$$

三元组 $(\alpha, \beta, \gamma)$ 即为点 $P$ 的重心坐标。

- **内外充要判据**：当且仅当 **$\alpha \ge 0,\; \beta \ge 0,\; \gamma \ge 0$** 同时成立时，点 $P$ 位于三角形内部或边上。顶点 $A, B, C$ 自身的重心坐标分别为 $(1,0,0), (0,1,0), (0,0,1)$，三角形重心为 $\left(\frac{1}{3}, \frac{1}{3}, \frac{1}{3}\right)$。
- **对面子三角形面积比公式**：连接 $PA, PB, PC$ 将原三角形分为三个子三角形（$A$ 对面为 $\triangle PBC$，$B$ 对面为 $\triangle PCA$，$C$ 对面为 $\triangle PAB$），各权重等于对面有向子面积与总有向面积之比，直接用二维叉积算出：

$$
\alpha = \frac{S_{\triangle PBC}}{S_{\triangle ABC}} = \frac{(\overrightarrow{PB} \times \overrightarrow{PC})_z}{(\overrightarrow{AB} \times \overrightarrow{AC})_z}, \qquad
\beta = \frac{S_{\triangle PCA}}{S_{\triangle ABC}} = \frac{(\overrightarrow{PC} \times \overrightarrow{PA})_z}{(\overrightarrow{AB} \times \overrightarrow{AC})_z}, \qquad
\gamma = 1 - \alpha - \beta
$$

### 为什么屏幕重心坐标直接插值会导致纹理扭曲

拿到屏幕二维投影三角形上的重心坐标 $(\alpha', \beta', \gamma')$ 后，若直接用 `alpha' * u_A + beta' * u_B + gamma' * u_C` 插值三维空间属性，斜向纵深延伸的棋盘格纹理会在对角线处明显折断扭曲。

**原因在于：透视投影包含除以深度 $w$ 的非线性变换，屏幕空间的二维重心坐标不等于三维空间的真实重心坐标（$(\alpha', \beta', \gamma') \neq (\alpha, \beta, \gamma)$）。**

用一个一维最小算例验证：设相机在原点看向 $-z$ 轴，近平面在 $z = -1$。空间有一条斜向深处的线段 $AB$：

- 近端点 $A = (-1, 0, -1)$（深度距离 $w_A = 1$，纹理坐标 $u_A = 0$）；
- 远端点 $B = (3, 0, -3)$（深度距离 $w_B = 3$，纹理坐标 $u_B = 1$）；
- 三维线段 $AB$ 的**真实几何中点**为 $M = (1, 0, -2)$（真实纹理坐标 $u_M = 0.5$，深度 $w_M = 2$）。

经透视投影 $x_{\text{ndc}} = \frac{x}{w} = \frac{x}{-z}$ 投到屏幕：

- $A$ 投到 $x'_A = -1$，$B$ 投到 $x'_B = +1$，三维真中点 $M$ 投到 $x'_M = \frac{1}{2} = +0.5$；
- 反过来求**屏幕中点 $x'_P = 0$（屏幕重心坐标 $\alpha' = 0.5, \beta' = 0.5$）对应的三维点**：设 $(1-t)A + tB = (4t - 1, 0, -1 - 2t)$，由 $\frac{4t - 1}{1 + 2t} = 0$ 解得 **$t = 0.25$**（对应真实深度 $w_P = 1.5$，真实纹理坐标 **$u_P = 0.25$**）。直接用屏幕权重算出的 $0.5$ 偏离了真实值一倍。

### 透视校正插值（Perspective-Correct Interpolation）三步公式

对比刚才的深度倒数：$\frac{1}{w_P} = \frac{1}{1.5} = \frac{2}{3}$，而 $0.5 \times \frac{1}{1} + 0.5 \times \frac{1}{3} = \frac{2}{3}$，两者严格相等。射影几何证明：**深度的倒数 $\frac{1}{w}$ 以及预除深度的属性 $\frac{I}{w}$ 在屏幕二维空间中满足严格的线性重心插值**。

给定屏幕二维重心坐标 $(\alpha', \beta', \gamma')$ 与三顶点的裁剪空间齐次深度 $(w_A, w_B, w_C)$，还原任意三维属性 $I$ 的固定三步流程为：

1. **在屏幕空间线性插值 $\dfrac{1}{w}$**：

   $$
   \frac{1}{w_P} = \alpha' \frac{1}{w_A} + \beta' \frac{1}{w_B} + \gamma' \frac{1}{w_C}
   $$

2. **在屏幕空间线性插值预除属性 $\dfrac{I}{w}$**：

   $$
   \frac{I_P}{w_P} = \alpha' \frac{I_A}{w_A} + \beta' \frac{I_B}{w_B} + \gamma' \frac{I_C}{w_C}
   $$

3. **相除还原真实属性 $I_P$**：

   $$
   I_P = \frac{\alpha' (I_A / w_A) + \beta' (I_B / w_B) + \gamma' (I_C / w_C)}{\alpha' / w_A + \beta' / w_B + \gamma' / w_C}
   $$

现代 OpenGL / GLSL 的默认插值器会在硬件中自动执行上述三步计算（若显式加上 `noperspective` 限定符则会退回纯屏幕线性插值）。

**思考与小练 1**：屏幕空间有一个三角形顶点为 $A'(0, 0), B'(6, 0), C'(0, 6)$，这三个顶点在投影前的相机空间真实正深度分别为 $w_A = 2,\; w_B = 6,\; w_C = 3$，绑定的纹理横坐标分别为 $u_A = 0,\; u_B = 1,\; u_C = 0.5$。求屏幕重心像素 $P'(2, 2)$ 处的屏幕重心坐标 $(\alpha', \beta', \gamma')$、未校正直接插值的 $u_{\text{wrong}}$，以及透视校正后的真实深度 $w_P$ 与真实纹理坐标 $u_P$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：$P'(2,2)$ 恰好是 $\triangle A'B'C'$ 的几何重心 $\left(\frac{1}{3}, \frac{1}{3}, \frac{1}{3}\right)$；随后按“插值 $1/w$ $\to$ 插值 $u/w$ $\to$ 相除”计算。

**完整解答**：

1. **屏幕二维重心坐标**：$\frac{A'+B'+C'}{3} = (2, 2) = P'$，故 $(\alpha', \beta', \gamma') = \left(\frac{1}{3}, \frac{1}{3}, \frac{1}{3}\right)$。
2. **未校正直接线性插值**：

   $$
   u_{\text{wrong}} = \frac{1}{3}(0 + 1 + 0.5) = 0.5
   $$

3. **透视校正插值**：
   - 插值 $\frac{1}{w}$：

     $$
     \frac{1}{w_P} = \frac{1}{3}\left(\frac{1}{2} + \frac{1}{6} + \frac{1}{3}\right) = \frac{1}{3} \times 1 = \frac{1}{3} \implies w_P = 3
     $$

   - 插值 $\frac{u}{w}$：

     $$
     \frac{u_P}{w_P} = \frac{1}{3}\left(\frac{0}{2} + \frac{1}{6} + \frac{0.5}{3}\right) = \frac{1}{3}\left(\frac{1}{6} + \frac{1}{6}\right) = \frac{1}{9}
     $$

   - 还原 $u_P$：

     $$
     u_P = \frac{1/9}{1/3} = \frac{1}{3} \approx 0.3333
     $$

   由于顶点 $A$（$w_A=2$）离相机最近，屏幕中点实际对应三维三角形上更偏向 $A$（$u_A=0$）的点，因此真实 $u_P = \frac{1}{3}$ 小于 $0.5$。

**易错提醒**：若题目给定的是相机右手系负坐标 $z_e < 0$，负号在分子 $I/z_e$ 和分母 $1/z_e$ 中会同时约掉，最终属性 $I_P$ 不变，但求深度本身时要注意正负号定义。

</details>

## 4. Blinn-Phong 局部光照模型与三种着色频率

潘成伟老师第 6 讲课件与第二次作业采用经典的 **Blinn-Phong 局部反射模型**。所谓“局部”，是指计算表面某点 $P$ 反射进相机的光强时，**只考察光源、着色点 $P$ 与相机三者的几何关系，不考虑其他物体的光线遮挡（因此局部光照本身不产生阴影），也不计算物体间的多次间接反射**。

### 四个归一化方向向量与平方反比衰减

在着色点 $P$ 处，将四个方向全部**归一化为单位向量**（起点均位于 $P$ 朝外指）：

- **$\hat{\boldsymbol{n}}$**：表面单位外法线；
- **$\hat{\boldsymbol{l}}$**：从着色点 $P$ 指向光源的单位光线向量（$\operatorname{normalize}(\boldsymbol{p}_{\text{light}} - \boldsymbol{p})$）；
- **$\hat{\boldsymbol{v}}$**：从着色点 $P$ 指向相机的单位视线向量（$\operatorname{normalize}(\boldsymbol{p}_{\text{eye}} - \boldsymbol{p})$）；
- **$\hat{\boldsymbol{h}}$**：光线 $\hat{\boldsymbol{l}}$ 与视线 $\hat{\boldsymbol{v}}$ 的角平分线单位向量，即**半程向量**（Halfway Vector）：

  $$
  \hat{\boldsymbol{h}} = \frac{\hat{\boldsymbol{l}} + \hat{\boldsymbol{v}}}{\lVert \hat{\boldsymbol{l}} + \hat{\boldsymbol{v}} \rVert}
  $$

点光源能量均匀分布在半径为 $r$、面积为 $4\pi r^2$ 的球面上。若距光源 $r=1$ 处的光强为 $I$，则传播到距离 $r = \lVert \boldsymbol{p}_{\text{light}} - \boldsymbol{p} \rVert$ 处时，到达着色点的光强按**距离平方反比衰减**为 **$I / r^2$**。

### Blinn-Phong 三大光照分量

1. **漫反射项（Lambertian Diffuse）**：
   粗糙表面将入射光向半球各方向均匀散射，观察亮度**与视线方向 $\hat{\boldsymbol{v}}$ 无关**。由 **Lambert 余弦定律**，单位面积接收的光能与 $\cos\theta = \hat{\boldsymbol{n}} \cdot \hat{\boldsymbol{l}}$ 成正比（背面受光截断为 $0$）：

   $$
   L_d = k_d \frac{I}{r^2} \max(0, \; \hat{\boldsymbol{n}} \cdot \hat{\boldsymbol{l}})
   $$

   其中漫反射系数 $k_d$ 表征表面固有颜色。

2. **镜面高光项（Blinn-Phong Specular）**：
   光滑表面在理想镜面反射方向 $\hat{\boldsymbol{r}}$ 附近形成高光，这在几何上等价于**表面法线 $\hat{\boldsymbol{n}}$ 接近半程向量 $\hat{\boldsymbol{h}}$**（计算半程向量加法比求反射向量更省算力）：

   $$
   L_s = k_s \frac{I}{r^2} \max(0, \; \hat{\boldsymbol{n}} \cdot \hat{\boldsymbol{h}})^p
   $$

   其中 $k_s$ 为镜面反射系数，**高光指数 $p$**（Shininess，常取 $32 \sim 256$）控制余弦曲线收窄速度——**$p$ 越大，高光光斑越小越锐利**。

3. **环境光项（Ambient）**：
   用常数项粗略近似环境间接散射光，防止背光面全黑：

   $$
   L_a = k_a I_a
   $$

对 $m$ 个光源叠加漫反射与高光（环境光只加一次），得到完整 **Blinn-Phong 公式**：

$$
L = k_a I_a + \sum_{i=1}^m \frac{I_i}{r_i^2} \Bigl[ k_d \max(0, \; \hat{\boldsymbol{n}} \cdot \hat{\boldsymbol{l}}_i) + k_s \max(0, \; \hat{\boldsymbol{n}} \cdot \hat{\boldsymbol{h}}_i)^p \Bigr]
$$

### 三种着色频率：Flat vs Gouraud vs Phong Shading

注意区分“反射模型公式”与“**着色频率**（在哪个阶段运行光照公式）”，对应第二次作业 Task 3 的三种模式：

| 着色频率 | 运行光照公式的粒度 | 法线来源 | 视觉效果与局限 |
| :--- | :--- | :--- | :--- |
| **Flat Shading**（逐面着色） | **每个三角形算 1 次** | 面叉积法线 $(B-A)\times(C-A)$（GLSL 用 `flat` 禁止插值） | 整块三角形颜色单一，低模球体呈切面棱角状 |
| **Gouraud Shading**（逐顶点着色） | **每个顶点算 1 次**（Vertex Shader），内部线性插值颜色 | 邻接三角形面法线按面积加权平均得到顶点法线 | 过渡平滑，但若**小高光落在稀疏三角形内部而未命中三个顶点**，高光会直接漏掉 |
| **Phong Shading**（逐像素/片元着色） | 顶点法线经重心插值送进 Fragment Shader，**逐片元归一化法线后算光照** | 插值后的顶点法线逐片元 `normalize(fragNormal)` | 低模表面也能呈现圆润准确的高光 |

实现 Phong Shading 时，三个顶点的单位法线经三角形内部线性插值后**模长会小于 $1$**，在片元着色器中点乘前**必须先执行 `normalize(fragNormal)`**，否则三角形内部高光会明显变暗。

**思考与小练 2**：在透明渲染测试中，某像素位置前后依次叠着：不透明白色墙壁 $W$（深度 $z=10$，颜色 $(1,1,1)$）、半透明蓝色玻璃 $B$（深度 $z=6$，颜色 $(0, 0, 1)$，不透明度 $\alpha_B = 0.5$）、半透明红色玻璃 $R$（深度 $z=3$，颜色 $(1, 0, 0)$，不透明度 $\alpha_R = 0.5$）。请按正确的渲染管线顺序算出该像素最终显示的 RGB 颜色；若将两块玻璃绘制顺序颠倒（先画 $R$、再画 $B$ 且关闭深度写入），算出的颜色会变成什么？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先画不透明墙壁 $W$ 写入底色 $(1, 1, 1)$；再按从远到近（$z=6$ 的蓝玻璃 $B$ $\to$ $z=3$ 的红玻璃 $R$）套两次混合公式 $C_{\text{new}} = \alpha C_{\text{src}} + (1-\alpha)C_{\text{dst}}$。

**完整解答**：

1. **正确顺序（不透明 $W$ $\to$ 远半透明 $B$ $\to$ 近半透明 $R$）**：
   - 画墙壁 $W$：帧缓冲底色 $C_0 = (1, 1, 1)$，深度缓冲记录 $z = 10$；
   - 画蓝玻璃 $B$（$z=6 < 10$ 通过测试，不改深度缓冲）：

     $$
     C_1 = 0.5 \times (0, 0, 1) + 0.5 \times (1, 1, 1) = (0.5, \; 0.5, \; 1.0)
     $$

   - 画红玻璃 $R$（$z=3 < 10$ 通过测试）：

     $$
     C_{\text{correct}} = 0.5 \times (1, 0, 0) + 0.5 \times (0.5, 0.5, 1.0) = (0.75, \; 0.25, \; 0.5)
     $$

2. **顺序颠倒（先画 $R$、后画 $B$）的错误结果**：
   - 先叠 $R$：$C'_1 = 0.5(1,0,0) + 0.5(1,1,1) = (1.0, 0.5, 0.5)$；
   - 再叠 $B$：$C_{\text{wrong}} = 0.5(0,0,1) + 0.5(1.0, 0.5, 0.5) = (0.5, \; 0.25, \; 0.75)$。
   蓝色分量变为 $0.75$ 盖过了红色 $0.5$，视觉前后关系颠倒。

**易错提醒**：若同时忘记调用 `glDepthMask(GL_FALSE)` 关闭深度写入且先画了近处 $R$（将 `depth_buf` 改为 $3$），后画的蓝玻璃 $B$（$z=6 > 3$）会被深度测试直接剔除，蓝玻璃将完全消失。

</details>

**思考与小练 3**：着色点位于世界原点 $P(0, 0, 0)$，单位法线 $\hat{\boldsymbol{n}} = (0, 1, 0)^T$。点光源位于 $(0, 2, 0)$（距离 $r = 2$），辐射光强 $I = 8$；相机位于 $(0, 1, 1)$；环境光强 $I_a = 1$。材质参数为标量 $k_a = 0.1,\; k_d = 0.5,\; k_s = 1.0$，高光指数 $p = 4$。请逐步算出 $\hat{\boldsymbol{l}}, \hat{\boldsymbol{v}}, \hat{\boldsymbol{h}}$ 以及 Blinn-Phong 总亮度 $L$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先把 $\hat{\boldsymbol{l}}$ 和 $\hat{\boldsymbol{v}}$ 归一化，相加再归一化求出 $\hat{\boldsymbol{h}}$，注意平方反比衰减因子 $I / r^2$。

**完整解答**：

1. **计算归一化方向向量**：
   - 光线方向：$\boldsymbol{p}_{\text{light}} - P = (0, 2, 0)^T$，距离 $r = 2$，单位向量 $\hat{\boldsymbol{l}} = (0, 1, 0)^T$；
   - 视线方向：$\boldsymbol{p}_{\text{eye}} - P = (0, 1, 1)^T$，模长 $\sqrt{2}$，单位向量 $\hat{\boldsymbol{v}} = \left(0, \frac{\sqrt{2}}{2}, \frac{\sqrt{2}}{2}\right)^T$；
   - 半程向量：$\hat{\boldsymbol{l}} + \hat{\boldsymbol{v}} = \left(0, \; 1 + \frac{\sqrt{2}}{2}, \; \frac{\sqrt{2}}{2}\right)^T$，模长平方为 $\left(1 + \frac{\sqrt{2}}{2}\right)^2 + \frac{1}{2} = 2 + \sqrt{2}$，因此

     $$
     (\hat{\boldsymbol{n}} \cdot \hat{\boldsymbol{h}})^2 = \frac{(1 + \sqrt{2}/2)^2}{2 + \sqrt{2}} = \frac{\frac{3}{2} + \sqrt{2}}{2 + \sqrt{2}} = \frac{2 + \sqrt{2}}{4}
     $$

2. **分项计算光照强度**（衰减后光强 $\frac{I}{r^2} = \frac{8}{4} = 2$）：
   - 环境光：$L_a = 0.1 \times 1 = 0.1$；
   - 漫反射：$\hat{\boldsymbol{n}} \cdot \hat{\boldsymbol{l}} = 1 \implies L_d = 0.5 \times 2 \times 1 = 1.0$；
   - 镜面高光：$(hat{\boldsymbol{n}} \cdot \hat{\boldsymbol{h}})^4 = \left(\frac{2 + \sqrt{2}}{4}\right)^2 = \frac{3 + 2\sqrt{2}}{8}$，故 $L_s = 1.0 \times 2 \times \frac{3 + 2\sqrt{2}}{8} = \frac{3 + 2\sqrt{2}}{4} \approx 1.457$。

3. **求和得总亮度**：

   $$
   L = L_a + L_d + L_s = \frac{7.4 + 2\sqrt{2}}{4} \approx 2.557
   $$

**易错提醒**：求半程向量 $\hat{\boldsymbol{h}}$ 时，**必须先把 $\hat{\boldsymbol{l}}$ 和 $\hat{\boldsymbol{v}}$ 分别归一化后再相加**。若直接把未归一化的 $(0,2,0)^T$ 与 $(0,1,1)^T$ 相加，距离更远的一侧会把方向拉偏，算出的将不再是角平分线。

</details>
