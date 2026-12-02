---
title: "速成 · 计算机图形学"
description: "顺着三维顶点走向屏幕像素的完整渲染管线，串联 MVP 投影、光栅化反走样、Z-Buffer 着色、纹理 Mipmap、阴影贴图、GLSL 与曲线网格六大考前母题"
date: 2026-08-27
updated: 2026-12-02
tags: ["速成"]
---

《计算机图形学基础》的 11 讲内容围绕同一条主线展开：**后三讲（第 9～11 讲）负责在三维世界里构建与处理几何形状（几何表示、曲线曲面与多边形网格），前八讲（第 1～8 讲）负责把三维形状稳定、无走样、带光影纹理地绘制到二维屏幕像素上（实时光栅化管线与 OpenGL 实现）。**

![计算机图形学渲染流水线](/images/academics/computer-graphics/rendering-pipeline.svg)

考前复习可以按“**一条六站坐标管线 $\to$ 一张易混概念辨析表 $\to$ 一套核心公式卡片 $\to$ 六道高频手算与编程母题**”依次梳理。

## 一、从局部顶点到屏幕像素：六站坐标流水线总览

列向量右乘约定下，一个三维顶点 $\boldsymbol{p}_{\text{obj}} = (x, y, z, 1)^T$ 依次经过以下六站到达屏幕：

| 站次与空间名称 | 维度与手系 | 施加的变换操作 | 核心几何与硬件任务 | 高频踩坑提示 |
| :--- | :---: | :--- | :--- | :--- |
| **1. 模型空间**（Object） | 4D 齐次（右手） | 左乘模型矩阵 $M$ | 将局部模型缩放、旋转、平移摆进世界 | **法向量不能乘 $M$**，须乘 $(M_{3\times 3}^{-1})^T$ |
| **2. 世界空间**（World） | 4D 齐次（右手） | 左乘视图矩阵 $V = R_{\text{cam}}^T T(-\boldsymbol{e})$ | 光源、相机与物体统一参照（光照常在此空间计算） | `LookAt` 须**先平移 $-\boldsymbol{e}$ 再旋转 $R^T$**；`up` 不可与视线共线 |
| **3. 相机空间**（Camera/Eye） | 4D 齐次（右手） | 左乘投影矩阵 $P$（`Ortho` 或 `Perspective`） | 相机位于原点看向 $-z$ 轴；透视投影挤压视锥并将 $-z_e$ 写入 $w_c$ | 区分课件负坐标 $0 > n > f$ 与 OpenGL 正距离 $\text{far} > \text{near} > 0$ |
| **4. 裁剪空间**（Clip） | $(x_c, y_c, z_c, w_c)^T$ | 齐次裁剪 $\to$ **除以 $w_c$**（透视除法） | 按 $-w_c \le x_c, y_c, z_c \le w_c$ 裁剪图元（Vertex Shader 输出 `gl_Position`） | **裁剪必须在除以 $w_c$ 之前执行**，避免背后 $w_c \le 0$ 除零翻转 |
| **5. 规范立方体**（NDC） | $[-1, 1]^3$（OpenGL 左手深度） | 视口映射 $M_{\text{viewport}}$ | 近平面映至 $-1$、远平面映至 $+1$；深度呈 $A + B/d$ 双曲线分布 | `near` 过小会导致远端精度严重挤压，引发 **Z-fighting** |
| **6. 屏幕空间**（Screen） | $[0, W]\times[0, H]$ | 光栅化 $\to$ 片元着色 $\to$ Z-Buffer | 包围盒内测边函数与 Top-Left 规则生成片元，**透视校正插值**属性并比深度 | OpenGL 原点在左下角，图像数组 `img[H-1-y][x]` 原点在左上角 |

## 二、跨章节易混概念辨析表

| 易混对比组 | 前者机制与边界 | 后者机制与边界 |
| :--- | :--- | :--- |
| **齐次点 $(x,y,z,1)^T$ vs 向量 $(x,y,z,0)^T$** | $w=1$ 受平移矩阵第 4 列作用；点减点得向量，点加点除 $2$ 得中点 | $w=0$ 自动屏蔽平移分量；向量加向量仍为向量 |
| **欧拉角 vs 单位四元数 $q=(\cos\frac{\theta}{2}, \sin\frac{\theta}{2}\hat{\boldsymbol{u}})$** | 直观好调，但中间轴转 $\pm 90^\circ$ 会发生**万向节死锁**丢失 1 个自由度 | 无死锁，共轭即逆 $q^{-1}=q^*$，双边乘 $qpq^*$ 旋转，支持超球面匀速插值 **SLERP**（点积 $<0$ 先取反走短弧） |
| **背面剔除 vs Z-Buffer 深度测试** | 按 $\boldsymbol{v}\cdot\boldsymbol{n} \le 0$ 剔除背向面（开口薄片禁用），不解决正面间遮挡 | 逐像素记录最近深度，$O(n)$ 解决相机视线遮挡（半透明需关深度写并**从远到近**画） |
| **Z-Buffer 消隐 vs Shadow Mapping 阴影** | 站在**主相机**视角单趟测最近深度，决定表面能不能被相机看见 | 两趟渲染：第 1 趟存**光源**视角深度图，第 2 趟回投比深度判断**光线是否被挡** |
| **SSAA 超采样 vs MSAA 多重采样** | 每像素 $N$ 个子样本**各自运行 1 次 Fragment Shader** 后平均，开销增 $N$ 倍 | 覆盖与深度测 $N$ 个子样本，但**每三角形每像素只跑 1 次 Shader**，低成本平滑几何边缘 |
| **MSAA 几何反走样 vs Mipmap 纹理预滤波** | 只平滑三角形轮廓边缘覆盖率，管不了三角形内部高频贴图闪烁 | 离线预存逐级减半纹理金字塔（仅多占 **$1/3$** 显存），消除远景**纹理缩小摩尔纹** |
| **Mipmap 三线性过滤 vs 各向异性过滤** | 相邻两层双线性插值后再层间混合，假设正方形足迹，**斜视地面易过度模糊** | Ripmap 长宽独立减半（多占 **$3$ 倍**显存）查轴对齐矩形；EWA 沿椭圆长轴多次采样消除斜视模糊 |
| **凹凸/法线贴图 vs 位移贴图** | 用高度差分或 TBN 矩阵**只扰动法线改变明暗**，不改顶点，**外轮廓依然平直** | 在高细分网格上沿法线**真实移动顶点位置**，改变轮廓与真实自阴影 |
| **Phong 反射模型 vs Phong 着色频率** | 指环境光 $+$ 漫反射 $+$ 镜面高光经验公式（半程向量改进版为 Blinn-Phong） | 指将法线插值到片元着色器**重新归一化后逐片元算光照**（区别于逐面 Flat 与逐顶点 Gouraud） |
| **参数连续 $C^1$ vs 几何连续 $G^1$** | 接缝两侧一阶导速度大小方向全等：$\boldsymbol{Q}_1 - \boldsymbol{Q}_0 = \boldsymbol{P}_3 - \boldsymbol{P}_2$ | 两侧切向量只需同向共线（$k > 0$）：$\boldsymbol{Q}_1 - \boldsymbol{Q}_0 = k(\boldsymbol{P}_3 - \boldsymbol{P}_2)$ |
| **Loop 细分 vs Catmull-Clark 细分** | **仅限三角网格**，三角形 1 拆 4，新边点权重 $\frac{3}{8}, \frac{1}{8}$，旧顶点按度数 $n$ 更新 | **适用任意多边形网格**，第 1 轮后**全变四边形**，且**第 1 轮后奇异点（度数 $\neq 4$）总数冻结不变** |

## 三、核心公式速查卡片

1. **Rodrigues 绕任意单位轴 $\hat{\boldsymbol{u}}$ 旋转 $\theta$ 公式**：

   $$
   \boldsymbol{r}' = \cos\theta \, \boldsymbol{r} + (1 - \cos\theta)(\hat{\boldsymbol{u}} \cdot \boldsymbol{r})\hat{\boldsymbol{u}} + \sin\theta \, (\hat{\boldsymbol{u}} \times \boldsymbol{r})
   $$

2. **四元数乘法与 SLERP 插值**：

   $$
   q_1 q_2 = (s_1 s_2 - \boldsymbol{v}_1\cdot\boldsymbol{v}_2, \; s_1\boldsymbol{v}_2 + s_2\boldsymbol{v}_1 + \boldsymbol{v}_1\times\boldsymbol{v}_2), \qquad \operatorname{Slerp}(q_0, q_1; t) = \frac{\sin((1-t)\Omega)}{\sin\Omega}q_0 + \frac{\sin(t\Omega)}{\sin\Omega}q_1
   $$

3. **透视挤压矩阵（课件负坐标约定 $0 > n > f$）与正交投影矩阵**：

   $$
   M_{\text{persp}\to\text{ortho}} = \begin{pmatrix} n & 0 & 0 & 0 \\ 0 & n & 0 & 0 \\ 0 & 0 & n+f & -nf \\ 0 & 0 & 1 & 0 \end{pmatrix}, \qquad M_{\text{ortho}} = \begin{pmatrix} \frac{2}{r-l} & 0 & 0 & -\frac{r+l}{r-l} \\ 0 & \frac{2}{t-b} & 0 & -\frac{t+b}{t-b} \\ 0 & 0 & \frac{2}{n-f} & -\frac{n+f}{n-f} \\ 0 & 0 & 0 & 1 \end{pmatrix}
   $$

4. **透视校正重心插值公式**（屏幕二维权重 $\alpha', \beta', \gamma'$，裁剪空间正深度 $w_A, w_B, w_C$）：

   $$
   I_P = \frac{\alpha' (I_A / w_A) + \beta' (I_B / w_B) + \gamma' (I_C / w_C)}{\alpha' / w_A + \beta' / w_B + \gamma' / w_C}
   $$

5. **Blinn-Phong 光照与 PCSS 半影宽度公式**：

   $$
   L = k_a I_a + \sum_i \frac{I_i}{r_i^2}\Bigl[k_d \max(0, \hat{\boldsymbol{n}}\cdot\hat{\boldsymbol{l}}_i) + k_s \max(0, \hat{\boldsymbol{n}}\cdot\hat{\boldsymbol{h}}_i)^p\Bigr], \qquad w_{\text{penumbra}} = \frac{d_{\text{receiver}} - d_{\text{blocker}}}{d_{\text{blocker}}} w_{\text{light}}
   $$

6. **三次 Bézier 曲线与闭合流形欧拉公式**：

   $$
   \boldsymbol{B}(t) = (1-t)^3\boldsymbol{P}_0 + 3(1-t)^2 t\boldsymbol{P}_1 + 3(1-t)t^2\boldsymbol{P}_2 + t^3\boldsymbol{P}_3, \qquad V - E + F = 2 - 2g \quad (\text{三角网格 } F \approx 2V, E \approx 3V)
   $$

## 四、六大高频手算与编程母题操作清单

1. **绕任意点/轴复合变换与法线更新**：按列向量**先执行放右边、后执行放左边**写出 $M = T(\boldsymbol{c}) R(\hat{\boldsymbol{u}}, \theta) T(-\boldsymbol{c})$，代入不动点 $\boldsymbol{c}$ 验算；求新法线时取左上 $3\times 3$ 子块 $A$ 计算 $\operatorname{normalize}\bigl((A^{-1})^T \boldsymbol{n}\bigr)$。
2. **三角形判内与透视校正插值**：算三次二维叉积边函数检验同号（共享边用 Top-Left 规则判归属）；只要三顶点深度 $w$ 不相等，必须先用屏幕权重插值 $1/w$ 与 $I/w$，最后相除还原。
3. **双线性插值与 Mipmap 层级 $D$**：将 $(u,v)$ 乘上 $(W_t, H_t)$ 减左下纹素中心 $(i+0.5, j+0.5)$ 得偏移 $(s,t)$ 做三次 `lerp`；用纹素单位偏导求最大边长 $L = \max(L_x, L_y)$，算出 $D = \log_2 L$ 在 $\lfloor D \rfloor$ 与 $\lfloor D \rfloor + 1$ 两层间做三线性插值。
4. **de Casteljau 求值与拼接连续性**：逐层按 $(1-t):t$ 缩减得曲线点，金字塔左右两腰给出左右子曲线控制点；检验拼接先看 $\boldsymbol{P}_3 = \boldsymbol{Q}_0$，再看 $\boldsymbol{Q}_1 - \boldsymbol{Q}_0 = k(\boldsymbol{P}_3 - \boldsymbol{P}_2)$ 中 $k=1$（$C^1$）还是 $k>0$（$G^1$）。
5. **半边遍历与细分/简化计数**：半边绕顶点一环固定写 `h = h.twin.next`；每次合法内部边坍缩减少 $1$ 顶点、$3$ 边、$2$ 面；QEM 误差矩阵由归一化平面外积 $\boldsymbol{p}\boldsymbol{p}^T$ 累加而成。
6. **OpenGL 黑屏排错五步**：① 解绑 EBO 不能早于解绑 VAO；② 检查 `glVertexAttribPointer` 字节步长/偏移及 `glEnableVertexAttribArray`；③ 核对 `glUseProgram` 与矩阵列主序 `transpose` 参数；④ 多纹理切换 `glActiveTexture` 并给 `sampler2D` 传单元号 `0, 1` 而非纹理句柄；⑤ 检查 `near/far` 范围与背面剔除绕序。

## 五、考前跨章节串联综合自测题

**综合自测 1（变换 + 透视投影 + 透视校正插值串联）**：相机位于原点看向 $-z$ 轴，$\text{near} = 1,\; \text{far} = 5$，视场角 $\text{fov}_y = 90^\circ$，宽高比 $\text{aspect} = 1$，视口尺寸 $100 \times 100$（起点 $(0,0)$）。空间线段连接 $A(0, 0, -1)$ 与 $B(2, 0, -2)$，端点属性分别为 $u_A = 0,\; u_B = 1$。求：① $A, B$ 的屏幕像素坐标；② 屏幕线段中点像素处的透视校正真实属性 $u_P$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：$\cot 45^\circ = 1,\; \text{aspect} = 1$，故 $x_{\text{ndc}} = \frac{x_e}{-z_e}$；先求屏幕坐标与中点，再用 $w_A = 1, w_B = 2$ 执行透视校正插值。

**完整解答**：

1. **投影到屏幕坐标**：
   - 点 $A(0, 0, -1)$：$w_A = 1 \implies (x_{\text{ndc}}, y_{\text{ndc}}) = (0, 0) \implies A_s(50, 50)$；
   - 点 $B(2, 0, -2)$：$w_B = 2 \implies (x_{\text{ndc}}, y_{\text{ndc}}) = (1, 0) \implies B_s(100, 50)$。

2. **屏幕中点 $P_s(75, 50)$（$\alpha' = \beta' = 0.5$）的透视校正属性**：

   $$
   \frac{1}{w_P} = 0.5 \times \frac{1}{1} + 0.5 \times \frac{1}{2} = \frac{3}{4}, \qquad \frac{u_P}{w_P} = 0.5 \times \frac{0}{1} + 0.5 \times \frac{1}{2} = \frac{1}{4} \implies u_P = \frac{1/4}{3/4} = \frac{1}{3}
   $$

**易错提醒**：未校正直接插值会得出错误值 $0.5$，透视投影后插值三维表面属性务必除以深度 $w$ 校正。

</details>

**综合自测 2（法线逆转置 + Blinn-Phong + Shadow Mapping 串联）**：原点处的单位球经模型矩阵 $M = \operatorname{diag}(1, 2, 1, 1)$ 拉伸为椭球，原球面上点 $P_0(\frac{\sqrt{2}}{2}, \frac{\sqrt{2}}{2}, 0)$ 变为世界点 $P$。平行光沿 $\hat{\boldsymbol{l}} = (0, 1, 0)^T$ 照射，光强 $I = 1$，环境光 $k_a I_a = 0.1$，漫反射 $k_d = 0.8$，高光 $k_s = 0.5$。第 2 趟 Shadow Mapping 查得对应纹素深度 $z_{\text{map}} = 0.30$，而 $P$ 点自身光源深度 $z_{\text{current}} = 0.45$（$\text{bias} = 0.005$）。求：① 点 $P$ 的正确世界单位外法线 $\hat{\boldsymbol{n}}$；② 点 $P$ 最终渲染出的总亮度 $L$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第 ① 问用逆转置 $(A^{-1})^T = \operatorname{diag}(1, 0.5, 1)$ 求新法线；第 ② 问先检验阴影深度不等式 $z_{\text{current}} - \text{bias} > z_{\text{map}}$。

**完整解答**：

1. **世界空间单位外法线**：原法线 $\boldsymbol{n}_0 = (\frac{\sqrt{2}}{2}, \frac{\sqrt{2}}{2}, 0)^T$，左乘 $\operatorname{diag}(1, 0.5, 1)$ 后与 $(2, 1, 0)^T$ 同向，归一化得：

   $$
   \hat{\boldsymbol{n}} = \left(\frac{2}{\sqrt{5}}, \; \frac{1}{\sqrt{5}}, \; 0\right)^T
   $$

2. **阴影测试与总亮度**：
   因 $z_{\text{current}} - \text{bias} = 0.445 > z_{\text{map}} (0.30)$，点 $P$ **处于硬阴影之中**，漫反射与镜面高光同时置零，最终亮度仅剩环境光 **$L = 0.1$**。

**易错提醒**：处于阴影中的片元不仅没有漫反射，镜面高光也必须一并归零。

</details>

**综合自测 3（欧拉公式 + Loop 细分 + QEM 边坍缩串联）**：一个带 $1$ 个贯穿孔洞（亏格 $g = 1$，圆环拓扑）的闭合流形三角网格初始有 $V_0 = 1000$ 个顶点。① 求它精确的初始面数 $F_0$ 与边数 $E_0$；② 执行 **2 轮 Loop 细分**后，面数 $F_2$ 与顶点数 $V_2$ 各变为多少？③ 随后用 QEM 边坍缩每次合法坍缩 1 条内部边，需坍缩多少次才能将顶点数降回 $500$ 个？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：$g = 1 \implies V - E + F = 0$，联立闭合流形三角网格精确等式 $3F = 2E$ 求解。

**完整解答**：

1. **初始面数与边数**：由 $V_0 - 1.5 F_0 + F_0 = 0$ 得 **$F_0 = 2000,\; E_0 = 3000$**（在 $g=1$ 圆环上 $F = 2V, E = 3V$ 精确成立）。
2. **2 轮 Loop 细分后**：每轮每个三角形一拆为四且亏格保持 $g=1$，故 $F_2 = 16 \times 2000 = 32000$ 个三角形面，顶点数 **$V_2 = \frac{1}{2} F_2 = 16000$ 个**。
3. **边坍缩次数**：每次内部边坍缩严格减少 $1$ 个顶点（同时减少 $2$ 个面、$3$ 条边），从 $16000$ 个顶点降至 $500$ 个顶点需执行 **$16000 - 500 = 15500$ 次**边坍缩。

**易错提醒**：牢记内部边坍缩的原子变化量“$-1$ 顶点、$-3$ 边、$-2$ 面”，欧拉示性数 $(-1) - (-3) + (-2) = 0$ 在合法坍缩前后严格守恒。

</details>
