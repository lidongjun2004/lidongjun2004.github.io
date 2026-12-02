---
title: "第 8 讲：OpenGL 可编程管线与 GLSL 实战"
description: "结合本课编程作业拆透现代 OpenGL 状态机、VAO/VBO/EBO 显存绑定机制、Attribute/Uniform/Varying 数据流、GLSL 着色器与 FBO 离屏渲染"
date: 2026-08-27
updated: 2026-12-02
---

前面七讲我们把整条三维渲染管线的数学原理从头推到了尾：MVP 矩阵变换、裁剪、光栅化插值、Z-Buffer、Blinn-Phong 光照、纹理采样与两趟 Shadow Mapping。到了编写第二次作业和太阳系大作业代码时，面对满屏的 `glGenVertexArrays`、`glBindBuffer`、`glVertexAttribPointer` 与 `layout(location = 0)`，不少初学者会困惑：数学公式都清楚，为什么调换两行绑定顺序窗口就一片漆黑？

这一讲我们结合现代 **OpenGL 3.3+ / 4.1 Core Profile（核心模式）**，把前七讲的每一条公式对应到 CPU 缓冲区代码与 GPU **GLSL 着色器**的具体行上。

## 1. 现代可编程管线的分工：硬件固定工位与用户 Shader

早期 OpenGL 1.0 采用固定功能管线（Fixed-Function Pipeline），只能调用内置的简单变换和光照开关。自 OpenGL 2.0 引入可编程着色器、**OpenGL 3.1+ 核心模式**移除旧固定接口后，现代 GPU 确立了“**两头可编程、中间硬件加速**”的流水线分工：

1. **CPU 应用程序端（Python / C++）**：将网格顶点与索引上传显存，加载纹理，每帧计算相机与物体的 MVP 矩阵，下发绘制指令（Draw Call）；
2. **顶点着色器（Vertex Shader，【可编程】）**：GPU 流处理器**逐顶点并行执行**——读取单个顶点的局部属性，乘以 MVP 矩阵输出必选的裁剪空间坐标 `gl_Position`，并把世界坐标、世界法线、UV 传给后续阶段；
3. **图元装配、裁剪、透视除法与视口映射（【硬件固定】）**：按索引将顶点组装成三角形，在裁剪空间 $[-w_c, w_c]^3$ 切掉越界部分，除以 $w_c$ 进入 NDC，再按 `glViewport` 映射到屏幕像素坐标；
4. **光栅化器（Rasterizer，【硬件固定】）**：用边函数与 Top-Left 规则找出覆盖的片元，并对顶点着色器输出的所有 `out` 变量自动执行**透视校正重心插值**；
5. **片元着色器（Fragment Shader，【可编程】）**：**逐候选片元并行执行**——接收插值后的平滑法线、世界位置与 UV，采样纹理、计算 Blinn-Phong 光照与阴影，输出该片元的 RGBA 颜色；
6. **逐采样测试与混合（ROP，【硬件固定】）**：执行模板测试、Z-Buffer 深度测试与 Alpha 半透明混合，写入帧缓冲（Framebuffer）。

## 2. 显存三剑客：VBO、EBO 与 VAO 分别保存什么

CPU 内存与 GPU 显存通过 PCIe 总线通信。为避免每帧重复拷贝大量顶点数据，现代 OpenGL 在初始化阶段把几何数据一次性上传驻留在 GPU 显存中，由三个对象协同管理：

### VBO 与 EBO：存储实际数据的显存缓冲区

- **VBO（Vertex Buffer Object，顶点缓冲对象，绑定目标 `GL_ARRAY_BUFFER`）**：
  显存中的一块连续字节数组，**真正存储顶点的浮点数数据**（位置 `x,y,z`、纹理坐标 `u,v`、法线 `nx,ny,nz`）。既可以像第二次作业那样为位置、UV、法线分别创建 3 个独立 VBO，也可以采用**交错数组（Interleaved Array）**将同一顶点的 `[x, y, z, u, v, nx, ny, nz]` 紧挨着存进 1 个 VBO 以提升缓存命中率。`glBufferData` 的最后一个参数是给驱动的内存管理提示：`GL_STATIC_DRAW`（几乎不修改，如静态网格）、`GL_DYNAMIC_DRAW`（频繁修改）、`GL_STREAM_DRAW`（每帧更新）。
- **EBO / IBO（Element Buffer Object，索引缓冲对象，绑定目标 `GL_ELEMENT_ARRAY_BUFFER`）**：
  显存中存储**无符号整数顶点下标**的缓冲区。例如绘制一个矩形需要两个三角形共 6 个角，实际只有 4 个不重复顶点；在 VBO 中存 4 个顶点，在 EBO 中存 6 个索引 `[0, 1, 2, 0, 2, 3]`，配合 `glDrawElements` 即可避免重复存储与重复顶点变换。

### VAO（Vertex Array Object）：记录解析格式的档案袋

VBO 里存放的只是无类型的 `float` 字节流，需要调用 `glVertexAttribPointer` 告诉 GPU 如何切分每个属性：

```python
# 参数依次为：(槽位 location, 分量个数, 数据类型, 是否归一化, 步长 stride, 起始字节偏移 offset)
glVertexAttribPointer(0, 3, GL_FLOAT, GL_FALSE, 8 * 4, ctypes.c_void_p(0))       # 位置 xyz：偏移 0 字节
glEnableVertexAttribArray(0)
glVertexAttribPointer(1, 2, GL_FLOAT, GL_FALSE, 8 * 4, ctypes.c_void_p(3 * 4))   # 纹理 uv：偏移 12 字节
glEnableVertexAttribArray(1)
glVertexAttribPointer(2, 3, GL_FLOAT, GL_FALSE, 8 * 4, ctypes.c_void_p(5 * 4))   # 法线 n：偏移 20 字节
glEnableVertexAttribArray(2)
```

核对最后两个以字节为单位的参数（每个 32 位 `float` 占 **4 字节**）：

- **步长 `stride`**：相邻两个顶点的同名属性起点之间相隔的字节数。上例每顶点含 $3 + 2 + 3 = 8$ 个 `float`，步长统一为 $8 \times 4 = 32$ 字节（仅当整个 VBO 紧密只存单一属性时才可传 `0`）；
- **起始偏移 `offset`**：当前属性在**单个顶点记录内部**距离开头的字节数。位置在开头为 `0`；UV 跨过前 3 个 `float` 为 `12`；法线跨过前 $5$ 个 `float` 为 `20`。

为避免每绘制一个物体都重复写十几行格式配置，核心模式强制使用 **VAO（顶点数组对象）**。**VAO 本身不拷贝也不存储任何顶点浮点数**，它只记录三类绑定状态：

1. 每个属性槽位 `location` 的启用/禁用状态（`glEnableVertexAttribArray`）；
2. 每个槽位调用 `glVertexAttribPointer` 时的解析格式（分量数、类型、`stride`、`offset`），以及**调用 `glVertexAttribPointer` 那一刻绑定在 `GL_ARRAY_BUFFER` 上的 VBO 引用**；
3. **当前绑定在 `GL_ELEMENT_ARRAY_BUFFER` 槽位上的 EBO 引用**。

注意第 2 条与第 3 条的时机差异：**初始化结束解绑时，可以先 `glBindBuffer(GL_ARRAY_BUFFER, 0)` 解绑 VBO，但绝对不能在 `glBindVertexArray(0)` 之前调用 `glBindBuffer(GL_ELEMENT_ARRAY_BUFFER, 0)` 解绑 EBO**——否则 VAO 会把“EBO 为 0”记录进去，导致后续 `glDrawElements` 访问空指针崩溃。渲染循环中只需执行 `glBindVertexArray(planetVAO)` 加 `glDrawElements(...)` 两行即可。

## 3. GLSL 三类通信变量、矩阵列主序与完整着色器拆解

OpenGL 是一台**上下文状态机**（State Machine）：调用 `glUseProgram`、`glBindTexture` 改变的都是当前全局激活槽位，绘制多物体、多着色器场景（如太阳系大作业中的恒星着色器与行星着色器）时，每次 Draw Call 前需确保当前绑定的 Program、VAO 和纹理单元无误。

### 着色器三类数据通道对比

| 变量类别 | 现代 GLSL 语法 | 数据来源与更新频率 | 典型存放内容 |
| :--- | :--- | :--- | :--- |
| **顶点属性**（Attribute） | Vertex Shader 顶部的 `layout(location = i) in` | 来自 VBO，**逐顶点各取一份不同值** | 局部坐标 `position`、纹理坐标 `texcoord`、顶点法线 `norm` |
| **全局常量**（Uniform） | 任一 Shader 顶部的 `uniform` | CPU 通过 `glUniform*` 设置，**同一次 Draw Call 内所有顶点和片元共享同一只读值** | `M / V / P` 矩阵、光源与相机世界位置、材质参数、纹理采样器 `sampler2D` |
| **插值变量**（Varying） | Vertex `out` 同名对接 Fragment `in` | 顶点输出后由光栅化器**自动做透视校正重心插值**（加 `flat` 则禁用插值） | 片元世界坐标 `fragPos`、插值法线 `fragNormal`、插值 UV `vt_texcoord` |

### 矩阵列主序与纹理单元编号

1. **矩阵列主序（Column-Major）**：
   GLSL 的 `mat4` 按**列优先**存储（最后 4 个浮点数第 4 列存放平移 $(t_x, t_y, t_z, 1)$），`MVP * pos` 表示矩阵左乘列向量。若在 Python 中用行优先的 `numpy` 数组构造数学形态矩阵，调用 `glUniformMatrix4fv(loc, 1, transpose, mat)` 时第三个参数需传 `GL_TRUE` 在上传时自动转置；若使用本身即为列主序的 `PyGLM`（`glm.value_ptr`），则传 `GL_FALSE`。
2. **纹理单元（Texture Unit）绑定**：
   当片元着色器同时采样多张贴图（如漫反射贴图 `diffuseMap` 与凹凸贴图 `bumpMap`）时，**传给 `uniform sampler2D` 的整数不是 `glGenTextures` 返回的纹理对象 ID，而是它所绑定的硬件纹理单元槽位号 `0, 1, 2`**：

   ```python
   glActiveTexture(GL_TEXTURE0)                 # 1. 激活 0 号硬件纹理单元
   glBindTexture(GL_TEXTURE_2D, diffuseTexId)   # 2. 将漫反射纹理挂到 0 号单元
   glUniform1i(glGetUniformLocation(prog, "diffuseMap"), 0)  # 3. 令 sampler2D 读取 0 号单元

   glActiveTexture(GL_TEXTURE1)                 # 1. 切换到 1 号硬件纹理单元
   glBindTexture(GL_TEXTURE_2D, bumpTexId)      # 2. 将凹凸纹理挂到 1 号单元
   glUniform1i(glGetUniformLocation(prog, "bumpMap"), 1)     # 3. 令第二个 sampler2D 读取 1 号单元
   ```

### 逐行拆解：现代 GLSL Blinn-Phong + 纹理完整着色器

下面这套 `#version 330 core` 着色器代码将前六讲的核心运算串联在一起：

```glsl
// ================ 顶点着色器 (Vertex Shader) ================
#version 330 core
layout(location = 0) in vec3 aPos;       // 来自 VBO 槽位 0：模型空间顶点坐标
layout(location = 1) in vec2 aTexCoord;  // 来自 VBO 槽位 1：UV 纹理坐标
layout(location = 2) in vec3 aNormal;    // 来自 VBO 槽位 2：模型空间顶点法线

uniform mat4 uMVP;          // 预乘好的 P * V * M 矩阵
uniform mat4 uModel;        // 模型矩阵 M
uniform mat3 uNormalMat;    // CPU 预计算的法线逆转置矩阵 mat3(transpose(inverse(uModel)))

out vec2 vTexCoord;         // 传给光栅化器做透视校正插值
out vec3 vFragPos;          // 世界空间坐标
out vec3 vNormal;           // 世界空间法线

void main() {
    gl_Position = uMVP * vec4(aPos, 1.0);          // 点的齐次 w = 1.0，输出裁剪空间坐标
    vFragPos    = vec3(uModel * vec4(aPos, 1.0));  // 第 3 讲：模型空间 -> 世界空间
    vNormal     = uNormalMat * aNormal;            // 第 2 讲：法线乘逆转置矩阵
    vTexCoord   = aTexCoord;
}
```

```glsl
// ================ 片元着色器 (Fragment Shader) ================
#version 330 core
in vec2 vTexCoord;          // 已由硬件完成透视校正插值的 UV
in vec3 vFragPos;           // 插值后的片元世界坐标
in vec3 vNormal;            // 插值后的法线（线性插值后模长通常小于 1）

uniform sampler2D uDiffuseMap;
uniform vec3 uLightPos;
uniform vec3 uViewPos;
uniform vec3 uLightColor;

out vec4 FragColor;         // 送往深度测试与颜色缓冲的 RGBA

void main() {
    vec3 kd   = texture(uDiffuseMap, vTexCoord).rgb;     // 第 6 讲：纹理采样（自动查 Mipmap）
    vec3 norm = normalize(vNormal);                      // 第 5 讲：Phong 着色插值后重新归一化

    // 1. 环境光项
    vec3 ambient = 0.1 * uLightColor * kd;

    // 2. 漫反射项（Lambert 余弦律）
    vec3 lightDir = normalize(uLightPos - vFragPos);
    float diff    = max(dot(norm, lightDir), 0.0);
    vec3 diffuse  = diff * uLightColor * kd;

    // 3. 镜面高光项（Blinn-Phong 半程向量）
    vec3 viewDir = normalize(uViewPos - vFragPos);
    vec3 halfDir = normalize(lightDir + viewDir);
    float spec   = (diff > 0.0) ? pow(max(dot(norm, halfDir), 0.0), 32.0) : 0.0;
    vec3 specular = 0.5 * spec * uLightColor;

    FragColor = vec4(ambient + diffuse + specular, 1.0);
}
```

## 4. 帧缓冲对象 FBO：多趟离屏渲染机制

窗口创建时系统默认分配 ID 为 `0` 的屏幕帧缓冲。而在 **Shadow Mapping** 第 1 趟生成深度图、环境反射渲染或屏幕后处理（Bloom 泛光、色调映射）中，需要把第 1 趟结果直接画进一张自定义纹理而非屏幕上，这就需要**帧缓冲对象 FBO**（Framebuffer Object）：

1. **组装自定义 FBO**：调用 `glGenFramebuffers(1)` 创建并绑定 FBO，通过 `glFramebufferTexture2D(GL_FRAMEBUFFER, GL_DEPTH_ATTACHMENT, GL_TEXTURE_2D, depthTex, 0)` 挂载深度纹理附件（或挂载 `GL_COLOR_ATTACHMENT0` 颜色纹理附件；只写不采样的附件可使用渲染缓冲对象 **RBO**），并用 `glCheckFramebufferStatus` 校验完整性；
2. **Pass 1（离屏写入纹理）**：调用 `glBindFramebuffer(GL_FRAMEBUFFER, fbo)`，将 `glViewport` 设为离屏纹理尺寸，`glClear` 后执行绘制，输出结果直接写入绑定的纹理；
3. **Pass 2（切回屏幕采样合成）**：调用 `glBindFramebuffer(GL_FRAMEBUFFER, 0)` **切回默认窗口帧缓冲**，恢复窗口尺寸 `glViewport`，将上一趟生成的纹理绑定到纹理单元参与着色计算。

**思考与小练 1**：某三维模型的单个顶点按顺序交错打包了 4 项属性：三维位置 `pos`（3 个 `float`）、RGBA 顶点颜色 `color`（4 个 `float`）、法线 `normal`（3 个 `float`）、纹理坐标 `uv`（2 个 `float`），全部紧密存入同一个 VBO。请写出配置第 3 项 `normal`（`location = 2`）和第 4 项 `uv`（`location = 3`）时，`glVertexAttribPointer` 中的分量个数 `size`、步长 `stride`（字节）和起始偏移 `offset`（字节）的具体数值。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先统计单个顶点包含的 `float` 总数乘以 $4$ 得出统一 `stride`；再数目标属性前面排了几个 `float` 乘以 $4$ 得出各自的 `offset`。

**完整解答**：

单个顶点共含 $3 + 4 + 3 + 2 = 12$ 个 `float`，每个 `float` 占 $4$ 字节，统一字节步长为：

$$
\text{stride} = 12 \times 4 = 48 \text{ 字节}
$$

- **`normal`（`location = 2`）**：分量数 $\text{size} = 3$；前面排了 `pos`（3 个）和 `color`（4 个）共 $7$ 个 `float`，故起始偏移 $\text{offset} = 7 \times 4 = 28$ 字节；
- **`uv`（`location = 3`）**：分量数 $\text{size} = 2$；前面排了 $3 + 4 + 3 = 10$ 个 `float`，故起始偏移 $\text{offset} = 10 \times 4 = 40$ 字节。

**易错提醒**：每次调用 `glVertexAttribPointer(loc, ...)` 后必须调用 `glEnableVertexAttribArray(loc)` 启用该槽位，否则默认关闭状态下着色器读到的属性恒为 $(0, 0, 0, 1)$。

</details>

**思考与小练 2（代码排错实战）**：一位同学在初始化带索引的地球网格 VAO 时写了如下代码，运行到主循环的 `glDrawElements` 时立即触发内存访问异常。请找出其中的顺序错误并说明原因：

```python
glBindVertexArray(VAO)

glBindBuffer(GL_ARRAY_BUFFER, VBO)
glBufferData(GL_ARRAY_BUFFER, vertices.nbytes, vertices, GL_STATIC_DRAW)
glVertexAttribPointer(0, 3, GL_FLOAT, GL_FALSE, 12, None)
glEnableVertexAttribArray(0)

glBindBuffer(GL_ELEMENT_ARRAY_BUFFER, EBO)
glBufferData(GL_ELEMENT_ARRAY_BUFFER, indices.nbytes, indices, GL_STATIC_DRAW)

glBindBuffer(GL_ARRAY_BUFFER, 0)
glBindBuffer(GL_ELEMENT_ARRAY_BUFFER, 0)   # <--- 检查这一行
glBindVertexArray(0)
```

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：对比 VAO 记录 `GL_ARRAY_BUFFER` 和记录 `GL_ELEMENT_ARRAY_BUFFER` 的机制差异。

**完整解答**：

**错误所在行**：倒数第二行 `glBindBuffer(GL_ELEMENT_ARRAY_BUFFER, 0)` 出现在了 `glBindVertexArray(0)` **之前**。

**原因**：

- `GL_ARRAY_BUFFER`（VBO）是在调用 `glVertexAttribPointer` 时把当前 VBO 引用存入对应属性槽，之后解绑 `GL_ARRAY_BUFFER` 不影响已保存的引用；
- 而 `GL_ELEMENT_ARRAY_BUFFER`（EBO）绑定状态直接隶属于当前激活的 VAO。在 VAO 尚未解绑时将 EBO 绑为 `0`，会把 VAO 内部记录的 EBO 覆盖成空值 `0`。后续绘制绑定 VAO 调用 `glDrawElements(..., None)` 时因无有效 EBO 导致空指针访问崩溃。

**修复方法**：删掉 `glBindBuffer(GL_ELEMENT_ARRAY_BUFFER, 0)`，或将其移到 `glBindVertexArray(0)` **之后**。

**易错提醒**：同理，绑定 EBO 时也必须先确保目标 VAO 已处于绑定状态，否则该 EBO 不会关联到 VAO 上。

</details>

**思考与小练 3**：如果要在**不拆分复制共享顶点**的前提下实现 Flat Shading（每个三角形共用同一条法线算光照），现代 GLSL 330+ 提供了哪个插值限定符可以直接关掉光栅化阶段的重心插值？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：回顾第二次作业 Task 3 代码中三角形级别着色模式在 `out / in` 变量前添加的修饰符。

**完整解答**：

使用 **`flat`** 插值限定符：在顶点着色器声明 `flat out vec3 vFlatNormal;`，并在片元着色器对应声明 `flat in vec3 vFlatNormal;`。光栅化器将跳过重心插值，直接把该三角形触发顶点（Provoking Vertex）的输出值原样赋给三角形覆盖的所有片元。

**易错提醒**：顶点着色器的 `out` 与片元着色器的同名 `in` **必须同时添加 `flat`**，否则 `glLinkProgram` 阶段会报接口不匹配错误。

</details>
