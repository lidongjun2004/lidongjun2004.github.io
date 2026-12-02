---
title: "第 5 讲 · Pandas 与图像数组实践"
description: "从 RGB 图像三维张量与手绘素描光影重构出发，掌握 Pandas 的 Series/DataFrame、loc 与 iloc 索引、缺失值清洗、groupby 聚合及 Matplotlib 可视化。"
date: 2026-08-27
updated: 2026-12-02
tags: ["AI"]
---

上一讲我们学会了把纯数字塞进 NumPy 的 `ndarray` 里做高速矩阵运算。但真正动手做课程实验时，你拿到的原始材料往往长成另外两副模样：要么是一张张 `.jpg` 彩色照片，要么是一张既有中文姓名、又有日期字符串、还夹杂着不少空白漏填格子的 `.csv` 业务表格。

第五讲沿着这两类真实数据展开两条实战线：前半讲用十来行 NumPy 数组运算把一张普通风景照重构成“手绘素描图”，亲眼验证“图像在底层只是三维数字张量”；后半讲引入数据分析主力工具 **Pandas** 与绘图库 **Matplotlib**，解决带标签异构表格的索引对齐、缺失值清洗、分组统计与可视化。

## 数字图像本质上就是三维数组

在计算机眼里，一张彩色照片没有任何神秘之处：屏幕上的每一个像素点都由**红（R）、绿（G）、蓝（B）**三原色光叠加而成，每个通道的亮度用 `0` 到 `255` 之间的无符号 8 位整数（`uint8`，占 1 字节）表示——`(0, 0, 0)` 是纯黑，`(255, 255, 255)` 是纯白，`(255, 0, 0)` 是正红。

用第三方图像处理库 `Pillow`（导入名 `PIL`）读入一张高度为 $H$、宽度为 $W$ 的彩色图片并转成 NumPy 数组，得到的就是一个形状为 `(H, W, 3)` 的三维数组：

```python
from PIL import Image
import numpy as np

# 读入彩色图：shape 为 (高度 H, 宽度 W, 3)，dtype 为 uint8
rgb = np.asarray(Image.open("beijing.jpg"))
inv = 255 - rgb                        # 底片反色：广播用 255 减去每个通道值
gray = np.asarray(Image.open("beijing.jpg").convert("L"))  # 转灰度图：shape 变为二维 (H, W)
```

这里有两个写图像代码时极易踩中的坑：

1. **坐标轴顺序是 `(高 H, 宽 W, 通道 3)`，即 `(行 y, 列 x, 通道)`**：日常画平面直角坐标系习惯先说横坐标 $x$（宽）、再说纵坐标 $y$（高），但矩阵下标永远是先第 0 维（行 = 高度 $H$）、再第 1 维（列 = 宽度 $W$）。一张分辨率标称 $1920 \times 1080$（宽 $\times$ 高）的壁纸，读进 NumPy 后的 `shape` 是 `(1080, 1920, 3)`。
2. **`uint8` 整数回绕溢出**：`uint8` 只能存 `0` 到 `255`。如果你直接对 `uint8` 数组做 `rgb + 50`，原本亮度 `220` 的像素加 `50` 不会停在 `255`，而是对 $256$ 取模变成 `14`（高光瞬间变死黑）！因此凡是涉及加减乘除和梯度的图像运算，第一步必须先 `.astype(float)` 转成浮点数算，算完用 `.clip(0, 255)` 截断越界值，最后再 `.astype('uint8')` 存盘。

### 实战拆解：15 行代码实现图像手绘素描效果

课件与课程配套代码 `HandDrawPic.ipynb` 给出了一个非常巧妙的实验：不用任何深度学习模型，仅靠**灰度梯度 + 虚拟三维光源点积**，就能把普通建筑风景照变成黑白铅笔手绘风。我们先看手绘素描的四个视觉特征：**黑白灰单色、物体轮廓边界线条深重、大片同色平坦区域趋近纯白、带有斜向光影立体感**。

怎么用数学公式把这四个特征同时造出来？核心思想是把二维灰度图 $a(x, y)$ 想象成一块**高低起伏的虚拟浮雕地形**，然后从斜上方打一束平行光过去算每个点的反光强度：

1. **提取纵横灰度梯度并按虚拟深度缩放**：用上一讲学过的 `grad_x, grad_y = np.gradient(a)` 算出相邻像素在行方向和列方向的亮度变化率。平坦天空处相邻像素几乎一样，$(g_x, g_y) \approx (0, 0)$；屋檐边缘处明暗剧烈跳变，$\lvert g_x \rvert, \lvert g_y \rvert$ 很大。乘上深度系数 `depth / 100.`（`depth` 取 `0`–`100`，默认 `10`）调节浮雕凹凸程度。
2. **构造归一化三维表面单位法向量 $\boldsymbol{n}$**：浮雕表面在水平方向坡度为 $(g_x, g_y)$、竖直基准高度为 $1$，用勾股定理除以模长 $A = \sqrt{g_x^2 + g_y^2 + 1}$ 得到模长为 $1$ 的单位法向量：

   $$
   \boldsymbol{n} = (u_x, u_y, u_z) = \left(\frac{g_x}{\sqrt{g_x^2 + g_y^2 + 1}},\; \frac{g_y}{\sqrt{g_x^2 + g_y^2 + 1}},\; \frac{1}{\sqrt{g_x^2 + g_y^2 + 1}}\right)
   $$

   看清这个式子的几何妙处：在色彩均匀的平坦区域（$g_x = g_y = 0$），法向量 $\boldsymbol{n} = (0, 0, 1)$ 笔直朝天，正对上方光源，反光最强（接近白色 `255`）；而在物体轮廓边界处（$g_x$ 或 $g_y$ 很大），分母 $A$ 变大使得竖直分量 $u_z$ 急剧变小，表面法向量猛烈倾斜偏离头顶光源，反光变暗，自然勾勒出深灰与黑色的铅笔重线！

3. **计算斜上方虚拟光源方向向量 $\boldsymbol{d}$ 与漫反射点积**：设光源相对水平面的俯视角（仰角 Elevation）为 $\alpha = \pi / 2.2$（接近头顶正上方但略带倾角），水平面内的方位角（Azimuth）为 $\theta = \pi / 4$。单位光线先向水平面投影出长度 $\cos\alpha$，再分解到 $x, y$ 轴，得到三维单位光源向量：

   $$
   \boldsymbol{d} = (d_x, d_y, d_z) = (\cos\alpha\cos\theta,\; \cos\alpha\sin\theta,\; \sin\alpha)
   $$

   最后把每个像素的单位法向量与光源向量做内积并映射到 `0`–`255`：

   $$
   b = \operatorname{clip}\big(255 \times (d_x u_x + d_y u_y + d_z u_z),\; 0,\; 255\big)
   $$

把这三步写成完整可运行的 Python 代码，全程没有任何一层 `for` 循环，全靠 NumPy 广播并行算完百万像素：

```python
from PIL import Image
import numpy as np

# 1. 读入图像转灰度（'L' 模式），并转为 float 防止后续差分下溢
a = np.asarray(Image.open("./beijing.jpg").convert("L")).astype("float")

# 2. 计算横纵梯度并构造三维单位法向量 (uni_x, uni_y, uni_z)
depth = 10.0                        # 虚拟深度 (0~100)，越大轮廓阴影越重
grad_x, grad_y = np.gradient(a)
grad_x = grad_x * depth / 100.0
grad_y = grad_y * depth / 100.0
A = np.sqrt(grad_x ** 2 + grad_y ** 2 + 1.0)
uni_x, uni_y, uni_z = grad_x / A, grad_y / A, 1.0 / A

# 3. 设定虚拟光源俯视角与方位角，点积重构灰度并裁剪回 uint8
vec_el = np.pi / 2.2                # 俯视角（弧度）
vec_az = np.pi / 4.0                # 方位角（弧度）
dx = np.cos(vec_el) * np.cos(vec_az)
dy = np.cos(vec_el) * np.sin(vec_az)
dz = np.sin(vec_el)

b = (255.0 * (dx * uni_x + dy * uni_y + dz * uni_z)).clip(0, 255)
Image.fromarray(b.astype("uint8")).save("./beijingHD.jpg")
```

**思考与小练**：在上面的手绘图像重构算法中，假设某一片纯色天空区域的所有像素灰度值恒为 $120$，如果我们把虚拟光源俯视角设为正头顶直射 $\alpha = \pi / 2$，请手算出这片天空重构后的像素亮度 $b$ 是多少？如果换到另一处垂直边缘，缩放后的梯度达到 $g_x = \sqrt{3},\; g_y = 0$（仍保持光源正头顶直射 $\alpha = \pi/2$），该边缘像素重构后的亮度 $b$ 又变成了多少？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先写出 $\alpha = \pi/2$ 时的光源方向向量 $(d_x, d_y, d_z)$（注意 $\cos(\pi/2)=0,\; \sin(\pi/2)=1$），再分别代入平坦区域 $(g_x,g_y)=(0,0)$ 和边缘区域 $(g_x,g_y)=(\sqrt{3},0)$ 计算点积。

**完整解答**：

1. **求光源向量**：当 $\alpha = \pi/2$ 时，$\cos\alpha = 0,\; \sin\alpha = 1$，因此光源方向为单位竖直向量 $\boldsymbol{d} = (0, 0, 1)$，点积简化为 $b = 255 \times u_z$。
2. **平坦天空区域**：像素值恒为 $120$，相邻无变化，故 $g_x = 0,\; g_y = 0$。此时 $A = \sqrt{0 + 0 + 1} = 1$，$u_z = 1 / 1 = 1$，重构亮度为：

   $$
   b_{\text{平坦}} = 255 \times 1 = 255
   $$

   可见原本灰蒙蒙（灰度 $120$）的天空，在手绘图里自动变成了纯白画纸底色！

3. **边缘突变区域**：代入 $g_x = \sqrt{3},\; g_y = 0$，得模长 $A = \sqrt{(\sqrt{3})^2 + 0 + 1} = \sqrt{4} = 2$，于是 $u_z = 1 / 2 = 0.5$，重构亮度骤降为：

   $$
   b_{\text{边缘}} = 255 \times 0.5 = 127.5 \xrightarrow{\text{astype(uint8)}} 127
   $$

   边缘处亮度直接减半形成清晰的深灰线条，这正是“相同色彩趋白、边界线条变重”的数学机制。

**易错提醒**：最后转回 `uint8` 存图前**绝对不能漏掉 `.clip(0, 255)`**——当光源斜射（$\alpha < \pi/2$）且梯度与光源反向时，$d_x u_x + d_y u_y + d_z u_z$ 可能算出来是负数（背阴面），负数直接 `.astype('uint8')` 会下溢绕回 `200` 以上的刺眼亮斑！

</details>

## Pandas 的两个核心结构：Series 与 DataFrame

NumPy 要求整个数组必须是同一种数据类型，而且只能靠 `0, 1, 2` 整数下标找数据。但在处理真实业务表（比如第三次作业的垃圾短信数据集，一列是 `'spam'/'ham'` 标签文本，另一列是不定长英文句子；或者医院体检表，既有姓名又有血压和漏测的空项）时，我们需要**允许不同列拥有不同类型、且行列自带业务名称索引**的容器——这就是构建在 NumPy 之上的 **Pandas**。

### 一维带标签数组 Series 与二维表格 DataFrame

- **`Series`**：一维数据数组 `.values` 加上一套与之绑定的索引对象 `.index`。它同时兼顾了 `ndarray` 的向量化运算和 Python `dict` 的按键查找（支持 `'Lee' in s` 和 `s.get('Bob', 0)`）。
- **`DataFrame`**：共用同一套行索引（`index`，沿 `axis=0`）的多列 `Series` 拼成的二维表格，每一列有自己的列名（`columns`，沿 `axis=1`），不同列的数据类型可以完全不同。

```python
import pandas as pd

# 从字典创建 DataFrame：字典的键自动变成列名 columns
df = pd.DataFrame({
    "name": ["Lee", "Alice", "Bob", "Carol"],
    "group": ["A", "A", "B", "B"],
    "score": [88.0, 92.0, None, 76.0]   # None 在数值列中自动转为浮点缺失标记 NaN
}, index=["s1", "s2", "s3", "s4"])

print(df.shape)        # (4, 3) —— 4 行 3 列
print(df.dtypes)       # 查看每列各自的数据类型
print(df.head(2))      # 查看前 2 行（tail 查看末尾行）
print(df.describe())   # 针对数值列一键汇总非空计数 count、均值、标准差、最小/中位/四分位/最大值
```

注意 `Series` 求极值位置时有一对容易混淆的方法：**`s.argmax()` / `s.argmin()` 返回的是整数位置下标（`0, 1, 2...`），而 `s.idxmax()` / `s.idxmin()` 返回的是自定义索引标签（如 `'s2'`）！**

### loc（按标签）vs iloc（按整数位置）

因为 Pandas 对象同时存着“自定义标签索引（如 `'s1', 's2'`）”和“底层隐藏整数位置（`0, 1`）”，如果混用中括号很容易产生歧义（尤其当自定义行标签本身也是不连续整数 `[10, 20, 30]` 时，写 `df[10]` 到底找谁？）。因此工程规范统一用一对定位器把意图说死：

| 索引器 | 识别依据 | 切片区间规则（关键差异！） | 典型代码示例 |
| --- | --- | --- | --- |
| **`df.loc[行, 列]`** | **显式标签名**（`index` / `columns` 名字或布尔条件） | **闭区间 `[start, stop]`（包含右端点！）** | `df.loc["s1":"s3", ["name", "score"]]`（共取 s1, s2, s3 **三行**！） |
| **`df.iloc[行, 列]`** | **整数位置序号**（从 `0` 开始的物理行号/列号） | **左闭右开 `[start, stop)`（不含右端点！）** | `df.iloc[0:3, 0:2]`（取第 0, 1, 2 行，第 0, 1 列） |

为什么 `loc` 切片设计成包含右端点？想一下非常合理：如果你按日期或人名切 `df.loc['Alice':'Carol']`，你并不知道 `'Carol'` 下一个人的名字叫什么，如果不包含右端点你就切不到 `'Carol'` 本人。

筛选并修改满足条件的行时，**务必一次写全 `df.loc[条件, 列名] = 新值`**，不要写成两段链式方括号 `df[df["group"] == "A"]["score"] += 2`——后者可能先切出一份临时副本再往副本上加 2，导致原表根本没改成功并弹出 `SettingWithCopyWarning`：

```python
# 规范写法：一次 .loc 同时锁定行布尔掩码与目标列，安全修改原表
df.loc[df["group"] == "A", "score"] += 2.0
```

**思考与小练**：给定 `df = pd.DataFrame({"val": [10, 20, 30, 40]}, index=[1, 2, 3, 4])`（注意行索引标签是从 `1` 开始的整数！）。请直接写出 `df.loc[1:3, "val"]` 与 `df.iloc[1:3, 0]` 分别取出了哪几个数值？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：`loc` 只认标签 `index=[1, 2, 3, 4]` 且右端点闭合；`iloc` 完全无视标签长什么样，只按从 `0` 起算的物理位置下标 `0, 1, 2, 3` 左闭右开截取。

**完整解答**：

- `df.loc[1:3, "val"]`：找标签名为 `1` 到标签名为 `3` 的行（**含右端点标签 `3`**），取出 `[10, 20, 30]` 共 **3** 个数。
- `df.iloc[1:3, 0]`：找物理位置第 `1` 行（值为 `20`）到第 `3` 行之前（**不含位置 `3`**，即只取位置 `1` 和 `2`），取出 `[20, 30]` 共 **2** 个数。

**易错提醒**：只要行索引经过筛选（比如 `dropna` 删掉了中间几行后行号变成 `[0, 2, 5]`），标签号和物理位置号就错位了！此时按行号遍历或切片一定要分清自己要的是标签（`loc`）还是第几行（`iloc`），必要时用 `df.reset_index(drop=True)` 重置连续行号。

</details>

## 索引自动对齐、缺失值清洗与 groupby 分组聚合

### 算术对齐与缺失值处理

在 NumPy 里，两个长度为 3 的向量相加，直接第 0 个加第 0 个；但在 Pandas 里，**算术运算永远先按索引标签自动对齐，两边都有的标签才相加，只有一边有的标签结果一律变成 `NaN`（Not a Number，缺失值）**：

```python
s1 = pd.Series([100, 200], index=["苹果", "香蕉"])
s2 = pd.Series([50,  80],  index=["香蕉", "梨"])

print(s1 + s2)
# 梨      NaN
# 苹果    NaN
# 香蕉    250.0  <-- 只有共同标签“香蕉”算出了和，其余未配对项全变 NaN！

# 如果希望“某一边没卖过的水果按销量 0 参与相加”，改用方法形式并指定 fill_value：
print(s1.add(s2, fill_value=0))
# 梨       80.0
# 苹果    100.0
# 香蕉    250.0
```

真实数据集里经常含有 `NaN`。注意在 Python 里 **`NaN == NaN` 的结果是 `False`**，所以不能写 `df["score"] == np.nan` 去找空值，需要采用标准检测与清洗步骤：

1. **排查空值分布**：`df.isna().sum()` 统计每一列各有多少个缺失值（相反地，`df.count()` 只统计每列非 `NaN` 的有效个数）；
2. **丢弃残缺记录**：`df.dropna(subset=["score"])` 删掉关键列为空的行（样本充足且随机少量缺失时常用）；
3. **合理填补空值**：数值特征常用中位数或均值 `df["score"] = df["score"].fillna(df["score"].median())`（中位数比均值更抗极端高分/低分离群点干扰）；按时间顺序采样的传感器或股价序列，则常用 `reindex` / `fillna` 配合前向填充 `ffill`（延续上一时刻读数）避免引入未来信息。不要随意 `fillna(0)`——把漏测的体温填成 `0℃` 会直接把回归直线拉偏。

### Split-Apply-Combine：groupby 分组统计与相关性分析

当实验报告需要回答“**每个**班级（或**每个**鸢尾花品种）的平均分和最高分分别是多少”时，不用手写 `for` 循环去筛子表，直接用 `groupby` 执行**拆分（Split）→ 应用（Apply）→ 合并（Combine）**三步操作：

```python
data = pd.DataFrame({
    "dept":   ["AI", "AI", "CS", "CS", "AI"],
    "gender": ["F",  "M",  "F",  "M",  "F"],
    "salary": [22,   26,   20,   24,   27]
})

# 按 dept 拆成两组 -> 分别算均值、最大值和人数 -> 合并成汇总表
summary = data.groupby("dept", as_index=False).agg(
    avg_salary=("salary", "mean"),
    max_salary=("salary", "max"),
    headcount=("salary", "count")
)
print(summary)
#   dept  avg_salary  max_salary  headcount
# 0   AI        25.0          27          3
# 1   CS        22.0          24          2
```

如果要考察两个连续特征 $X$ 和 $Y$ 之间是否存在线性联动，课件还给出了两个统计方法：

- **协方差 `df.cov()`**：$\operatorname{Cov}(X, Y) = \mathbb{E}[(X - \mu_X)(Y - \mu_Y)]$。大于 $0$ 说明同向增减（正相关），小于 $0$ 说明反向变化（负相关），但它受量纲影响（把身高从“米”换成“厘米”，协方差放大 100 倍，没法跨特征比强弱）；
- **相关系数矩阵 `df.corr()`**：把协方差除以两个变量各自的标准差，归一化到无量纲闭区间 **$[-1, 1]$**（默认 Pearson 相关系数 $r$）：$\lvert r \rvert \in [0.8, 1.0]$ 为极强线性相关，$[0.6, 0.8)$ 为强相关，$[0, 0.2)$ 为极弱或无线性相关。但务必记住：**强相关不自动等于因果关系**（夏天雪糕销量与溺水人数高度正相关，只是因为背后共同受“气温升高”驱动）。

此外，对时间序列（先用 `pd.to_datetime` 转时间索引，或 `pd.date_range` 生成），用 `s.cumsum()` 可算前 $n$ 项累计和，用 `s.rolling(3).mean()` 可算窗口宽度为 $3$ 的滑动平均以平滑短期波动。多表拼接则按场景选择：上下堆叠同结构表用 `pd.concat([df1, df2], ignore_index=True)`，像 SQL 一样按公共列主键关联两张表用 `pd.merge(left, right, on="id")`。

## Matplotlib 常用统计图选型与模板

把数据洗干净后，建模前最好先画图摸底。课件末尾列出了七种常用图表，关键是清楚**什么问题该画什么图**：

| 图表类型 | 核心函数 | 适用场景与看图重点 |
| --- | --- | --- |
| **散点图** | `plt.scatter(x, y, c=label)` | 看两个连续特征的关系或二维分类样本分布（如第二次作业画鸢尾花两特征分布） |
| **折线图** | `plt.plot(t, y)` 或 `df.plot()` | 看指标随时间或训练轮次（Epoch）的连续变化趋势 |
| **柱状图** | `plt.bar(cats, vals)` | 对比离散类别之间的数值高低（如不同核函数 SVM 的测试准确率对比） |
| **直方图** | `plt.hist(x, bins=20)` | 看单个连续变量的频数分布形状（单峰、双峰还是偏态，不要和离散柱状图混淆！） |
| **箱线图** | `plt.boxplot(x)` | 识别中位数、四分位距（IQR）以及上下须之外的**异常离群点** |
| **热力图** | `sns.heatmap(corr, annot=True)` | 可视化 `df.corr()` 特征相关系数矩阵或分类器**混淆矩阵** |

画双指标对比或实验报告配图时，推荐统一用 `fig, ax = plt.subplots()` 面向对象接口组织画布：

```python
import matplotlib.pyplot as plt

fig, ax = plt.subplots(figsize=(6, 4))
ax.scatter(df["score"], [1, 2, 3, 4], color="steelblue", label="Students")
ax.set_title("Score Distribution")
ax.set_xlabel("Score")
ax.set_ylabel("Rank")
ax.legend()
plt.tight_layout()
plt.show()
```

**思考与小练**：预测下面这段 Pandas 代码运行后，`res` 中一共有几个元素、其中有几个是 `NaN`，并写出每个标签对应的精确数值：

```python
a = pd.Series([10, 20, 30], index=["k1", "k2", "k3"])
b = pd.Series([5,  15],     index=["k2", "k4"])
res = a + b
```

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先求 `a.index` 与 `b.index` 的并集确定 `res` 的全部标签，再检查哪些标签在两边同时存在。

**完整解答**：

`res` 的索引为并集 `["k1", "k2", "k3", "k4"]`，共 **4** 个元素，其中 **3** 个是 `NaN`：

- `k1: NaN`（`b` 中缺失 `k1`）
- `k2: 25.0`（唯一共同标签，`20 + 5 = 25.0`，因同列含 `NaN` 自动提升为 `float64`）
- `k3: NaN`（`b` 中缺失 `k3`）
- `k4: NaN`（`a` 中缺失 `k4`）

**易错提醒**：如果想把缺失当作 `0` 保留单侧已有数值，必须改写 `a.add(b, fill_value=0)`，千万不要写成 `(a + b).fillna(0)`——后者会把 `k1, k3, k4` 全抹成 `0`，丢失了原本 `10, 30, 15` 的有效数据！

</details>

**思考与小练**：现有一份实验记录表 `df`，包含三列：`"model"`（取值为 `"SVM"` 或 `"LR"`）、`"acc"`（准确率浮点数，含有少量 `NaN` 缺失值）和 `"time_ms"`（耗时）。请写出一段不超过 4 行的 Pandas 代码完成清洗与汇总：（1）先剔除 `"acc"` 为空的无效实验行；（2）按 `"model"` 分组计算每种模型的平均准确率 `mean_acc` 和最小耗时 `min_time`；（3）按 `mean_acc` 从高到低降序排列输出。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：依次串联 `dropna(subset=...)` → `groupby(...).agg(...)` → `sort_values(..., ascending=False)`。

**完整解答**：

```python
result = (
    df.dropna(subset=["acc"])
      .groupby("model", as_index=False)
      .agg(mean_acc=("acc", "mean"), min_time=("time_ms", "min"))
      .sort_values(by="mean_acc", ascending=False)
)
```

**易错提醒**：`sort_values` 默认是 `ascending=True`（从小到大升序）！排行榜和最高准确率对比一定要显式传 `ascending=False`；另外如果漏了 `dropna`，Pandas 的 `mean()` 虽然默认会自动跳过 `NaN`，但若后续还要统计有效实验轮数并过滤脏行，显式 `dropna(subset=["acc"])` 意图最清晰。

</details>
