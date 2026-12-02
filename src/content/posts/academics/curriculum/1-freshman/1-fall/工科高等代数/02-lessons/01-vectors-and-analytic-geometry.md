---
title: "第 1 讲 · 空间向量与解析几何"
description: "从空间标架与点积、叉积、混合积的几何直觉出发，串联平面与直线方程互化、异面直线公垂线、旋转曲面及二次曲面截痕分类。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

刚进入大学接触《工科高等代数》时，很多人会疑惑：为什么一门讲矩阵和高维空间的代数课，开头要先花几周讲三维空间里的直线、平面和曲面？

原因很简单：高维线性空间看不见摸不着，但它的几乎所有核心概念——基、坐标、线性相关、正交投影、核空间平移、二次型主轴——全是从三维空间的几何问题里长出来的。把解析几何吃透，后面学抽象向量空间时，你脑子里随时都有一幅清晰的几何画面。而解析几何本身也不靠死背十几条公式，只要抓住**位置（点）**、**直线方向向量 $\boldsymbol{s}$** 和**平面法向量 $\boldsymbol{n}$** 这三个抓手，所有问题都会自然归结为向量的三种乘法。

## 一、空间标架、共线共面与方向余弦

### 1. 自由向量、向径与坐标分解

在几何空间里，既有大小又有方向的量称为**向量**。我们在课上处理的都是**自由向量**：只要两个有向线段长度相等、方向相同，平移后能够重合，就视为同一个向量。

一旦在空间中选定一个原点 $O$ 和三个不共面的向量 $\boldsymbol{e}_1,\boldsymbol{e}_2,\boldsymbol{e}_3$，就建立了一个**仿射标架** $\{O;\boldsymbol{e}_1,\boldsymbol{e}_2,\boldsymbol{e}_3\}$。空间向量分解定理保证：任意向量 $\boldsymbol{v}$ 都能唯一地写成

$$
\boldsymbol{v} = x\boldsymbol{e}_1 + y\boldsymbol{e}_2 + z\boldsymbol{e}_3.
$$

如果三个基向量两两垂直、长度都为 $1$，且满足右手定则（右手四指从 $\boldsymbol{i}$ 弯向 $\boldsymbol{j}$ 时大拇指指向 $\boldsymbol{k}$），这就是最常用的**空间直角坐标系** $\{O;\boldsymbol{i},\boldsymbol{j},\boldsymbol{k}\}$。

做题时一定要分清**点**和**向量**：点 $P(x,y,z)$ 表示空间里的一个固定位置，它之所以能用三个数表示，是因为以原点为起点、$P$ 为终点的**向径** $\overrightarrow{OP} = x\boldsymbol{i}+y\boldsymbol{j}+z\boldsymbol{k}$ 恰好有这组坐标。空间任意两点 $A(x_1,y_1,z_1)$ 与 $B(x_2,y_2,z_2)$ 相减（终点减起点）才得到向量：

$$
\overrightarrow{AB} = (x_2 - x_1,\ y_2 - y_1,\ z_2 - z_1), \qquad \lVert \overrightarrow{AB} \rVert = \sqrt{(x_2-x_1)^2 + (y_2-y_1)^2 + (z_2-z_1)^2}.
$$

### 2. 共线、共面与三点共线判据

在还没引入坐标乘法之前，单靠向量的加法和数乘就能刻画“在一条线上”与“在一个面内”：

- **共线定理**：设 $\boldsymbol{a}\neq \boldsymbol{0}$，则 $\boldsymbol{b}\parallel \boldsymbol{a}$ 的充要条件是存在唯一实数 $\lambda$，使得 $\boldsymbol{b} = \lambda\boldsymbol{a}$。若去掉“$\boldsymbol{a}\neq \boldsymbol{0}$”的前提，对称写法是：$\boldsymbol{a},\boldsymbol{b}$ 共线当且仅当存在不全为零的实数 $k,l$ 使得 $k\boldsymbol{a}+l\boldsymbol{b}=\boldsymbol{0}$。
- **三点共线的向径判据**：设 $O$ 为空间任意参考点，不同的两点 $A,B$ 确定一条直线，则动点 $P$ 落在直线 $AB$ 上的充要条件是存在实数 $k,l$ 满足

$$
\overrightarrow{OP} = k\overrightarrow{OA} + l\overrightarrow{OB}, \qquad k + l = 1.
$$

为什么系数和必须等于 $1$？把 $P$ 在直线 $AB$ 上的条件写成 $\overrightarrow{AP} = t\overrightarrow{AB}$，拆成向径就是 $\overrightarrow{OP} - \overrightarrow{OA} = t(\overrightarrow{OB} - \overrightarrow{OA})$，移项即得 $\overrightarrow{OP} = (1-t)\overrightarrow{OA} + t\overrightarrow{OB}$，两个系数 $(1-t)$ 与 $t$ 相加恒等于 $1$。取 $t = \frac{1}{2}$ 就是中点公式 $\overrightarrow{OM} = \frac{1}{2}(\overrightarrow{OA}+\overrightarrow{OB})$。这个“系数和为 $1$”的结构，到第 4 讲还会原封不动地出现在非齐次线性方程组解的组合性质里。

- **共面定理**：若 $\boldsymbol{a},\boldsymbol{b}$ 不共线，则 $\boldsymbol{c}$ 与 $\boldsymbol{a},\boldsymbol{b}$ 共面的充要条件是存在唯一实数对 $x,y$ 使 $\boldsymbol{c} = x\boldsymbol{a}+y\boldsymbol{b}$；对称形式是三个向量 $\boldsymbol{a},\boldsymbol{b},\boldsymbol{c}$ 共面当且仅当存在不全为零的 $x,y,z$ 使 $x\boldsymbol{a}+y\boldsymbol{b}+z\boldsymbol{c}=\boldsymbol{0}$。这正是第 3 讲“线性相关”在三维空间的原型。

### 3. 方向角与方向余弦

设非零向量 $\boldsymbol{r} = (x,y,z)$ 与三条坐标轴正向的夹角分别为 $\alpha,\beta,\gamma \in [0,\pi]$，称为向量的**方向角**。把 $\boldsymbol{r}$ 除以它自身的模长，得到的同向单位向量 $\boldsymbol{e}_{\boldsymbol{r}}$ 的三个分量就是**方向余弦**：

$$
\boldsymbol{e}_{\boldsymbol{r}} = \frac{\boldsymbol{r}}{\lVert \boldsymbol{r} \rVert} = (\cos\alpha,\ \cos\beta,\ \cos\gamma) = \left(\frac{x}{\lVert \boldsymbol{r} \rVert},\ \frac{y}{\lVert \boldsymbol{r} \rVert},\ \frac{z}{\lVert \boldsymbol{r} \rVert}\right), \qquad \cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1.
$$

这里藏着一个期中判断题常考的陷阱：若非零自由向量 $\boldsymbol{r}$ 满足 $\cos\alpha = 0$，能不能直接说“$\boldsymbol{r}$ 在 $yOz$ 坐标面上”？严格来说，自由向量没有固定起点，$\cos\alpha = 0$ 表明它的 $x$ 分量为 $0$，即 $\boldsymbol{r}$ **平行于 $yOz$ 面**（包含落在 $yOz$ 面内的情形）；只有当明确指出它是从原点出发的向径 $\overrightarrow{OP}$ 时，点 $P$ 才一定落在 $yOz$ 面上。

## 二、三种向量乘法各管什么

如果只有加法和数乘，我们只能谈“平行”和“伸缩”，没法量长度、夹角、面积和体积。为此空间向量引入了三种乘法，每一种都精确对应一类几何测量。

### 1. 点积（数量积）：管长度、夹角与正交投影

对两个向量 $\boldsymbol{a}=(a_1,a_2,a_3)$ 与 $\boldsymbol{b}=(b_1,b_2,b_3)$（设夹角为 $\theta \in [0,\pi]$），**点积**定义为

$$
\boldsymbol{a}\cdot\boldsymbol{b} = \lVert \boldsymbol{a} \rVert \lVert \boldsymbol{b} \rVert \cos\theta = a_1b_1 + a_2b_2 + a_3b_3.
$$

为什么几何定义 $\lVert\boldsymbol{a}\rVert\lVert\boldsymbol{b}\rVert\cos\theta$ 恰好等于直角坐标对应分量相乘再相加？在三角形中对 $\boldsymbol{a}-\boldsymbol{b}$ 用余弦定理：$\lVert \boldsymbol{a}-\boldsymbol{b} \rVert^2 = \lVert\boldsymbol{a}\rVert^2 + \lVert\boldsymbol{b}\rVert^2 - 2\lVert\boldsymbol{a}\rVert\lVert\boldsymbol{b}\rVert\cos\theta$，把左边按坐标展开消去平方项，剩下的交叉项刚好就是 $a_1b_1+a_2b_2+a_3b_3$。

点积直接解决三件事：

1. **判垂直**：$\boldsymbol{a}\perp \boldsymbol{b} \iff \boldsymbol{a}\cdot\boldsymbol{b} = 0$（约定零向量与任意向量垂直）；
2. **求夹角**：$\cos\theta = \dfrac{a_1b_1+a_2b_2+a_3b_3}{\sqrt{a_1^2+a_2^2+a_3^2}\sqrt{b_1^2+b_2^2+b_3^2}}$；
3. **算投影**：这是最容易混淆标量和向量的地方。当 $\boldsymbol{b}\neq \boldsymbol{0}$ 时，$\boldsymbol{a}$ 在 $\boldsymbol{b}$ 轴上的**数量投影**（常记作 $(\boldsymbol{a})_{\boldsymbol{b}}$ 或 $\operatorname{comp}_{\boldsymbol{b}}\boldsymbol{a}$）是一个带正负号的**实数**，而**向量投影** $\operatorname{proj}_{\boldsymbol{b}}\boldsymbol{a}$ 则是沿 $\boldsymbol{b}$ 方向的分**向量**：

$$
(\boldsymbol{a})_{\boldsymbol{b}} = \lVert \boldsymbol{a} \rVert \cos\theta = \frac{\boldsymbol{a}\cdot\boldsymbol{b}}{\lVert \boldsymbol{b} \rVert}, \qquad \operatorname{proj}_{\boldsymbol{b}}\boldsymbol{a} = (\boldsymbol{a})_{\boldsymbol{b}} \frac{\boldsymbol{b}}{\lVert \boldsymbol{b} \rVert} = \frac{\boldsymbol{a}\cdot\boldsymbol{b}}{\boldsymbol{b}\cdot\boldsymbol{b}}\boldsymbol{b}.
$$

记住分母的区别：数量投影分母是一次模长 $\lVert\boldsymbol{b}\rVert$；向量投影因为还要再乘一个单位向量 $\boldsymbol{b}/\lVert\boldsymbol{b}\rVert$，分母变成了模长的平方 $\lVert\boldsymbol{b}\rVert^2 = \boldsymbol{b}\cdot\boldsymbol{b}$。

![空间向量在给定轴上的正交投影示意](/images/academics/freshman-linear-algebra/lessons/vector-projection.png)

### 2. 叉积（向量积）：管公垂法向与平行四边形面积

在三维空间里，给定两个不共线的向量 $\boldsymbol{a}$ 和 $\boldsymbol{b}$，我们经常需要找一个**同时垂直于它们俩**的新向量（例如求平面的法向量，或者找两条异面直线的公垂方向）。点积的结果是个数，给不出方向；**叉积** $\boldsymbol{a}\times\boldsymbol{b}$ 就是专门造出这个垂直向量的机器：

- **大小**：$\lVert \boldsymbol{a}\times\boldsymbol{b} \rVert = \lVert \boldsymbol{a} \rVert \lVert \boldsymbol{b} \rVert \sin\theta$，数值上等于以 $\boldsymbol{a},\boldsymbol{b}$ 为邻边的**平行四边形面积**（从而 $\triangle ABC$ 的面积为 $S_{\triangle ABC} = \frac{1}{2}\lVert \overrightarrow{AB}\times\overrightarrow{AC} \rVert$）；
- **方向**：同时垂直于 $\boldsymbol{a}$ 与 $\boldsymbol{b}$，且 $(\boldsymbol{a},\boldsymbol{b},\boldsymbol{a}\times\boldsymbol{b})$ 构成**右手系**。

在右手直角坐标系下，利用 $\boldsymbol{i}\times\boldsymbol{j}=\boldsymbol{k}$、$\boldsymbol{j}\times\boldsymbol{k}=\boldsymbol{i}$、$\boldsymbol{k}\times\boldsymbol{i}=\boldsymbol{j}$ 按分配律展开，叉积可以用形式三阶行列式一口气算出来：

$$
\boldsymbol{a}\times\boldsymbol{b} = \begin{vmatrix} \boldsymbol{i} & \boldsymbol{j} & \boldsymbol{k} \\ a_1 & a_2 & a_3 \\ b_1 & b_2 & b_3 \end{vmatrix} = \left( \begin{vmatrix} a_2 & a_3 \\ b_2 & b_3 \end{vmatrix},\ -\begin{vmatrix} a_1 & a_3 \\ b_1 & b_3 \end{vmatrix},\ \begin{vmatrix} a_1 & a_2 \\ b_1 & b_2 \end{vmatrix} \right) = (a_2b_3 - a_3b_2,\ a_3b_1 - a_1b_3,\ a_1b_2 - a_2b_1).
$$

手算时最容易漏掉中间第二个分量前面的负号（或者直接记轮换顺序 $23-32,\ 31-13,\ 12-21$）。举个具体例子：取 $\boldsymbol{a}=(1,2,-1)$，$\boldsymbol{b}=(2,0,1)$，则

$$
\boldsymbol{a}\times\boldsymbol{b} = \bigl(2\cdot 1 - (-1)\cdot 0,\ (-1)\cdot 2 - 1\cdot 1,\ 1\cdot 0 - 2\cdot 2\bigr) = (2, -3, -4).
$$

做完立刻花两秒钟验算点积：$(2,-3,-4)\cdot(1,2,-1)=2-6+4=0$，$(2,-3,-4)\cdot(2,0,1)=4+0-4=0$，只要两个点积都为 $0$，你的叉积方向就几乎不可能算错。

使用叉积有三条**绝对不能套用普通实数习惯**的代数规则：

1. **反交换律**：$\boldsymbol{a}\times\boldsymbol{b} = -\boldsymbol{b}\times\boldsymbol{a}$，特别地 $\boldsymbol{a}\times\boldsymbol{a}=\boldsymbol{0}$，且 $\boldsymbol{a}\parallel \boldsymbol{b} \iff \boldsymbol{a}\times\boldsymbol{b}=\boldsymbol{0}$；
2. **不满足消去律**：若 $\boldsymbol{a}\neq\boldsymbol{0}$ 且 $\boldsymbol{a}\times\boldsymbol{b} = \boldsymbol{a}\times\boldsymbol{c}$，**不能**推出 $\boldsymbol{b}=\boldsymbol{c}$，甚至加上 $\lVert\boldsymbol{b}\rVert=\lVert\boldsymbol{c}\rVert$ 也不能推出相等（例如取 $\boldsymbol{a}=(1,0,0)$，$\boldsymbol{b}=(1,1,0)$，$\boldsymbol{c}=(-1,1,0)$，模长相等且叉积都等于 $(0,0,1)$，但 $\boldsymbol{b}\neq\boldsymbol{c}$）。正确的推论是移项得 $\boldsymbol{a}\times(\boldsymbol{b}-\boldsymbol{c})=\boldsymbol{0}$，即 $\boldsymbol{b}-\boldsymbol{c}$ 与 $\boldsymbol{a}$ 共线；
3. **不满足结合律**：$(\boldsymbol{a}\times\boldsymbol{b})\times\boldsymbol{c}$ 一般不等于 $\boldsymbol{a}\times(\boldsymbol{b}\times\boldsymbol{c})$。双重外积满足“中远减近”展开公式：

$$
\boldsymbol{a}\times(\boldsymbol{b}\times\boldsymbol{c}) = (\boldsymbol{a}\cdot\boldsymbol{c})\boldsymbol{b} - (\boldsymbol{a}\cdot\boldsymbol{b})\boldsymbol{c}.
$$

### 3. 混合积：管共面判定与有向体积

把前两种乘法接起来，先算 $\boldsymbol{a}\times\boldsymbol{b}$ 得到底面法向与底面积，再与第三个向量 $\boldsymbol{c}$ 做点积乘上高，就得到了**混合积**（记作 $[\boldsymbol{a},\boldsymbol{b},\boldsymbol{c}]$ 或 $(\boldsymbol{a},\boldsymbol{b},\boldsymbol{c})$）：

$$
[\boldsymbol{a},\boldsymbol{b},\boldsymbol{c}] = (\boldsymbol{a}\times\boldsymbol{b})\cdot\boldsymbol{c} = \begin{vmatrix} a_1 & a_2 & a_3 \\ b_1 & b_2 & b_3 \\ c_1 & c_2 & c_3 \end{vmatrix}.
$$

它的几何含义非常纯粹：

- **绝对值** $\lvert [\boldsymbol{a},\boldsymbol{b},\boldsymbol{c}] \rvert$ 是以 $\boldsymbol{a},\boldsymbol{b},\boldsymbol{c}$ 为同一顶点三条邻边的**平行六面体体积** $V$；而由四个顶点 $A,B,C,D$ 围成的**四面体体积**是同底等高平行六面体的六分之一（底面三角形占平行四边形一半，锥体体积再乘三分之一）：

$$
V_{\text{四面体 }ABCD} = \frac{1}{6}\left\lvert [\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD}] \right\rvert.
$$

- **符号与零值**：当 $(\boldsymbol{a},\boldsymbol{b},\boldsymbol{c})$ 成右手系时混合积为正，左手系时为负；**三个向量共面当且仅当体积被压扁为 $0$，即 $[\boldsymbol{a},\boldsymbol{b},\boldsymbol{c}]=0$**。由此立得空间四点 $A_i(x_i,y_i,z_i)\ (i=1,2,3,4)$ 共面的充要条件（把后三行减第一行即化成三个边向量的三阶混合积）：

$$
\begin{vmatrix} x_1 & y_1 & z_1 & 1 \\ x_2 & y_2 & z_2 & 1 \\ x_3 & y_3 & z_3 & 1 \\ x_4 & y_4 & z_4 & 1 \end{vmatrix} = 0.
$$

混合积继承了三阶行列式的轮换对称性：循环轮换不改值，即 $[\boldsymbol{a},\boldsymbol{b},\boldsymbol{c}] = [\boldsymbol{b},\boldsymbol{c},\boldsymbol{a}] = [\boldsymbol{c},\boldsymbol{a},\boldsymbol{b}]$；对调任意两个向量则变号。

**思考与小练 1**：设三维空间中的向量 $\boldsymbol{a},\boldsymbol{b},\boldsymbol{c}$ 满足 $\boldsymbol{a}+\boldsymbol{b}+\boldsymbol{c}=\boldsymbol{0}$。
（1）证明：$\boldsymbol{a}\times\boldsymbol{b} = \boldsymbol{b}\times\boldsymbol{c} = \boldsymbol{c}\times\boldsymbol{a}$，并解释这一等式对应的平面几何定理；
（2）若进一步已知 $\lVert\boldsymbol{a}\rVert = \lVert\boldsymbol{b}\rVert = \lVert\boldsymbol{c}\rVert = 1$，求 $\boldsymbol{a}\cdot\boldsymbol{c}$ 的值。（提示：分别对等式左叉乘和做点积，利用 $\boldsymbol{x}\times\boldsymbol{x}=\boldsymbol{0}$ 消项。）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：已知向量和为零时，想造出叉积就拿同一个向量去叉乘整条等式，利用自身叉积为零消去一项；想求点积就把待求的两个向量留在同侧（或对整体自身点积）展开模长平方。

**完整解答**：

（1）在 $\boldsymbol{a}+\boldsymbol{b}+\boldsymbol{c}=\boldsymbol{0}$ 两边同时左叉乘 $\boldsymbol{a}$，由分配律得

$$
\boldsymbol{a}\times\boldsymbol{a} + \boldsymbol{a}\times\boldsymbol{b} + \boldsymbol{a}\times\boldsymbol{c} = \boldsymbol{0}.
$$

因为 $\boldsymbol{a}\times\boldsymbol{a}=\boldsymbol{0}$，且反交换律给出 $\boldsymbol{a}\times\boldsymbol{c} = -\boldsymbol{c}\times\boldsymbol{a}$，代入即得 $\boldsymbol{a}\times\boldsymbol{b} = \boldsymbol{c}\times\boldsymbol{a}$。同理，在原式两边左叉乘 $\boldsymbol{b}$，可得 $\boldsymbol{b}\times\boldsymbol{a} + \boldsymbol{b}\times\boldsymbol{b} + \boldsymbol{b}\times\boldsymbol{c} = \boldsymbol{0}$，即 $\boldsymbol{b}\times\boldsymbol{c} = \boldsymbol{a}\times\boldsymbol{b}$。故 $\boldsymbol{a}\times\boldsymbol{b} = \boldsymbol{b}\times\boldsymbol{c} = \boldsymbol{c}\times\boldsymbol{a}$。

几何解释：$\boldsymbol{a}+\boldsymbol{b}+\boldsymbol{c}=\boldsymbol{0}$ 说明首尾相接的三个向量围成一个封闭三角形，它们两两叉积的模长都等于该三角形面积的 $2$ 倍，即 $\lVert\boldsymbol{a}\rVert\lVert\boldsymbol{b}\rVert\sin C = \lVert\boldsymbol{b}\rVert\lVert\boldsymbol{c}\rVert\sin A = \lVert\boldsymbol{c}\rVert\lVert\boldsymbol{a}\rVert\sin B$，同除以 $\lVert\boldsymbol{a}\rVert\lVert\boldsymbol{b}\rVert\lVert\boldsymbol{c}\rVert$ 正是平面几何的**正弦定理**。

（2）将已知等式移项为 $\boldsymbol{a}+\boldsymbol{c} = -\boldsymbol{b}$，两边与自身做点积：

$$
(\boldsymbol{a}+\boldsymbol{c})\cdot(\boldsymbol{a}+\boldsymbol{c}) = (-\boldsymbol{b})\cdot(-\boldsymbol{b}) \implies \lVert\boldsymbol{a}\rVert^2 + 2\boldsymbol{a}\cdot\boldsymbol{c} + \lVert\boldsymbol{c}\rVert^2 = \lVert\boldsymbol{b}\rVert^2.
$$

代入 $\lVert\boldsymbol{a}\rVert=\lVert\boldsymbol{b}\rVert=\lVert\boldsymbol{c}\rVert=1$，得 $1 + 2\boldsymbol{a}\cdot\boldsymbol{c} + 1 = 1$，解得 $\boldsymbol{a}\cdot\boldsymbol{c} = -\dfrac{1}{2}$。

**易错提醒**：第（2）问如果画等边三角形看夹角，注意三个向量是**首尾相接**成环（$\overrightarrow{AB}+\overrightarrow{BC}+\overrightarrow{CA}=\boldsymbol{0}$），把起点平移到同一点后两两夹角是外角 $120^\circ$ 而不是内角 $60^\circ$，所以余弦是 $-\frac{1}{2}$ 而非 $+\frac{1}{2}$。代数移项平方能彻底避开看错夹角方向的失误。

</details>

## 三、平面方程与空间直线方程互化

在三维空间里，一个平面损失了 $1$ 个自由度（二维图形），所以只需要**一个法向量**用 $1$ 个方程锁死垂直方向；一条直线损失了 $2$ 个自由度（一维图形），所以要么给出**一个方向向量**用参数生成，要么用**两个平面的交线**联立 $2$ 个方程锁死。

### 1. 平面的五种方程形式

只要拿到平面上一点 $P_0(x_0,y_0,z_0)$ 和一个非零法向量 $\boldsymbol{n}=(A,B,C)$，平面上任意动点 $P(x,y,z)$ 满足 $\overrightarrow{P_0P}\perp \boldsymbol{n}$，点积为零立即给出**点法式**，展开合并常数项就是**一般式**：

| 平面方程形式 | 标准写法 | 适用条件与快速读图要点 |
| --- | --- | --- |
| 点法式 | $A(x-x_0)+B(y-y_0)+C(z-z_0)=0$ | 已知一点 $P_0$ 和法向量 $\boldsymbol{n}=(A,B,C)$，列方程首选 |
| 一般式 | $Ax+By+Cz+D=0$ | 一次项系数直接读出法向量 $\boldsymbol{n}=(A,B,C)$；$D=0$ 过原点；$A=0$ 平行于 $x$ 轴（若同时 $D=0$ 则包含 $x$ 轴） |
| 截距式 | $\dfrac{x}{a}+\dfrac{y}{b}+\dfrac{z}{c}=1$ | 平面不过原点且与三轴交于 $(a,0,0),(0,b,0),(0,0,c)$ |
| 三点式 | $[\overrightarrow{P_1P},\overrightarrow{P_1P_2},\overrightarrow{P_1P_3}]=0$ | 已知不共线三点 $P_1,P_2,P_3$，实战常先算 $\boldsymbol{n}=\overrightarrow{P_1P_2}\times\overrightarrow{P_1P_3}$ 再代点法式 |
| 参数式 | $\boldsymbol{r}=\boldsymbol{r}_0 + u\boldsymbol{a} + v\boldsymbol{b}$ | 已知一点 $P_0$ 与面内两个不共线方向 $\boldsymbol{a},\boldsymbol{b}$（叉乘即得法向量 $\boldsymbol{n}=\boldsymbol{a}\times\boldsymbol{b}$） |

### 2. 空间直线的四种方程与互化套路

给定直线上一点 $P_0(x_0,y_0,z_0)$ 和非零方向向量 $\boldsymbol{s}=(m,n,p)$，动点满足 $\overrightarrow{P_0P} = t\boldsymbol{s}$，写出以下几种等价形态：

- **参数式**：$\begin{cases} x = x_0 + mt \\ y = y_0 + nt \\ z = z_0 + pt \end{cases}$（$t\in\mathbb{R}$）。需要求线面交点、或者设直线上动点坐标时，**一律第一时间转成参数式**，把三个未知数压成一个参数 $t$。
- **对称式（点向式）**：消去参数 $t$ 写成连等比例

$$
\frac{x-x_0}{m} = \frac{y-y_0}{n} = \frac{z-z_0}{p}.
$$

北航试卷和教材中有一种约定俗成的简记：当方向向量某个分量为 $0$ 时，比如 $\dfrac{x-1}{0} = \dfrac{y-2}{1} = \dfrac{z-4}{1}$，这里的分母 $0$ **不是除以零运算**，而是对应分子必须恒为 $0$ 的比例记号，代表方程组 $\begin{cases} x - 1 = 0 \\ y - 2 = z - 4 \end{cases}$。如果方向有两个分量为 $0$，如 $\boldsymbol{s}=(0,0,1)$，直线就是 $\begin{cases} x=x_0 \\ y=y_0 \end{cases}$。

- **两点式**：过不同两点 $P_1,P_2$ 时，取 $\boldsymbol{s}=\overrightarrow{P_1P_2}=(x_2-x_1,y_2-y_1,z_2-z_1)$ 代入对称式即可。
- **一般式（两平面交线）**：

$$
L: \begin{cases} A_1x + B_1y + C_1z + D_1 = 0, \\ A_2x + B_2y + C_2z + D_2 = 0, \end{cases} \qquad \boldsymbol{n}_1=(A_1,B_1,C_1)\nparallel \boldsymbol{n}_2=(A_2,B_2,C_2).
$$

**固定操作：怎么把直线的一般式快速化成对称式和参数式？**
我们拿一道真题算例直接走一遍：化直线 $L:\begin{cases} 2x+3y-z-4=0 \\ 3x-5y+2z+1=0 \end{cases}$ 为对称式与参数式。

**第 1 步（叉乘两平面法向得直线方向）**：直线同时躺在两个平面里，所以 $\boldsymbol{s}$ 同时垂直于 $\boldsymbol{n}_1=(2,3,-1)$ 和 $\boldsymbol{n}_2=(3,-5,2)$：

$$
\boldsymbol{s} = \boldsymbol{n}_1\times\boldsymbol{n}_2 = \begin{vmatrix} \boldsymbol{i} & \boldsymbol{j} & \boldsymbol{k} \\ 2 & 3 & -1 \\ 3 & -5 & 2 \end{vmatrix} = (6-5,\ -3-4,\ -10-9) = (1, -7, -19).
$$

**第 2 步（令某一坐标为常数求直线上一点 $P_0$）**：观察到刚才 $\boldsymbol{s}$ 的第一个分量 $m = 1 \neq 0$，说明直线不平行于 $yOz$ 面，必然穿过 $x=0$（或选更好算的整数，比如令 $z=0$ 或 $x=1$）。不妨令 $x=1$ 代入原方程组得 $\begin{cases} 3y-z=2 \\ -5y+2z=-4 \end{cases}$，口算解得 $y=0, z=-2$，得到直线上一点 $P_0(1,0,-2)$。（注：若选某坐标等于 $0$ 导致剩下二元方程无解，说明该方向分量为 $0$，换令另一个坐标为 $0$ 即可。）

**第 3 步（写出方程并回代验算）**：对称式为 $\dfrac{x-1}{1}=\dfrac{y}{-7}=\dfrac{z+2}{-19}$，参数式为 $x=1+t,\ y=-7t,\ z=-2-19t$。取 $t=1$ 得 $(2,-7,-21)$ 代回原两平面：$4-21+21-4=0$，$6+35-42+1=0$，完全吻合。

### 3. 平面束方程与投影直线

如果题目要求“过已知交线 $L:\begin{cases}\Pi_1=0\\ \Pi_2=0\end{cases}$ 且满足某一个附加条件（如过某点、垂直于某面、与某面成定角）的平面”，千万不要先费力把 $L$ 化成对称式！直接设**平面束方程**：

$$
(A_1x+B_1y+C_1z+D_1) + \lambda(A_2x+B_2y+C_2z+D_2) = 0.
$$

只要两平面相交，无论 $\lambda$ 取什么实数，这个一次方程都自动满足交线上所有点的坐标，而且把四个未知系数瞬间压缩成了**唯一一个未知参数 $\lambda$**。

**防漏根警告**：单参数写法 $\Pi_1+\lambda\Pi_2=0$ 表示经过直线 $L$ 的**除平面 $\Pi_2=0$ 本身以外**的所有平面！如果按条件列出的关于 $\lambda$ 的二次方程退化成了一次方程（少了一个解），一定要回头单独检验 $\Pi_2=0$ 本身是不是漏掉的那个解（或者对称地设 $\mu\Pi_1+\lambda\Pi_2=0$）。

利用平面束求**直线 $L$ 在平面 $\Pi_0$ 上的投影直线**：只需求出过 $L$ 且垂直于 $\Pi_0$ 的投影平面 $\Pi_{\text{投}}$（由平面束法向量与 $\boldsymbol{n}_0$ 点积为 $0$ 解出 $\lambda$），则投影直线就是交线 $\begin{cases} \Pi_{\text{投}} = 0 \\ \Pi_0 = 0 \end{cases}$。

### 4. 夹角与平行垂直对照表

空间中两直线夹角、两平面夹角均规定取 $[0,\frac{\pi}{2}]$ 内的锐角（或直角），线面夹角取直线与其在平面上投影直线的夹角 $\theta\in[0,\frac{\pi}{2}]$：

| 对象组合 | 平行判据 | 垂直判据 | 夹角公式（$\theta \in [0, \pi/2]$） |
| --- | --- | --- | --- |
| 两平面 $\Pi_1, \Pi_2$（法向 $\boldsymbol{n}_1, \boldsymbol{n}_2$） | $\boldsymbol{n}_1 \parallel \boldsymbol{n}_2$ | $\boldsymbol{n}_1 \cdot \boldsymbol{n}_2 = 0$ | $\cos\theta = \dfrac{\lvert \boldsymbol{n}_1\cdot\boldsymbol{n}_2 \rvert}{\lVert\boldsymbol{n}_1\rVert\lVert\boldsymbol{n}_2\rVert}$ |
| 两直线 $L_1, L_2$（方向 $\boldsymbol{s}_1, \boldsymbol{s}_2$） | $\boldsymbol{s}_1 \parallel \boldsymbol{s}_2$ | $\boldsymbol{s}_1 \cdot \boldsymbol{s}_2 = 0$ | $\cos\theta = \dfrac{\lvert \boldsymbol{s}_1\cdot\boldsymbol{s}_2 \rvert}{\lVert\boldsymbol{s}_1\rVert\lVert\boldsymbol{s}_2\rVert}$ |
| 直线 $L$（$\boldsymbol{s}$）与平面 $\Pi$（$\boldsymbol{n}$） | $\boldsymbol{s} \cdot \boldsymbol{n} = 0$ | $\boldsymbol{s} \parallel \boldsymbol{n}$ | $\sin\theta = \dfrac{\lvert \boldsymbol{s}\cdot\boldsymbol{n} \rvert}{\lVert\boldsymbol{s}\rVert\lVert\boldsymbol{n}\rVert}$ |

注意最后一行与其他两行完全反过来：因为平面用的是**法向量**（垂直于面），而直线用的是**方向向量**（平行于线），所以线平行于面时 $\boldsymbol{s}\perp\boldsymbol{n}$，线面夹角 $\theta$ 与 $\langle\boldsymbol{s},\boldsymbol{n}\rangle$ 互余，左边必须写 $\sin\theta$。

**思考与小练 2**（2023 秋期中真题）：设直线 $l:\begin{cases} x-2y-z+1=0 \\ -x+y-z-2=0 \end{cases}$，平面 $\pi: x-y-2z-4=0$。求过直线 $l$ 且与平面 $\pi$ 夹角为 $\arccos\dfrac{5}{6}$ 的平面方程。（提示：用平面束设出法向量，列出余弦平方方程后留意解的个数。）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：所求平面经过两平面交线 $l$，直接套平面束方程设出含 $\lambda$ 的法向量 $\boldsymbol{n}(\lambda)$；但动笔前先顺手看一眼第二个平面 $\Pi_2: -x+y-z-2=0$ 本身与 $\pi$ 的夹角，防止漏解。

**完整解答**：

记 $\Pi_1: x-2y-z+1=0$，$\Pi_2: -x+y-z-2=0$。先单独检验 $\Pi_2=0$：其法向量 $\boldsymbol{n}_2=(-1,1,-1)$，已知平面 $\pi$ 的法向量 $\boldsymbol{n}_\pi=(1,-1,-2)$，夹角余弦为

$$
\frac{\lvert \boldsymbol{n}_2\cdot\boldsymbol{n}_\pi \rvert}{\lVert\boldsymbol{n}_2\rVert\lVert\boldsymbol{n}_\pi\rVert} = \frac{\lvert -1-1+2 \rvert}{\sqrt{3}\sqrt{6}} = 0 \neq \frac{5}{6},
$$

说明 $\Pi_2=0$ 不是所求平面，可以放心设平面束方程：

$$
(x-2y-z+1) + \lambda(-x+y-z-2) = 0 \iff (1-\lambda)x + (\lambda-2)y - (1+\lambda)z + (1-2\lambda) = 0.
$$

该平面的法向量为 $\boldsymbol{n} = (1-\lambda,\ \lambda-2,\ -1-\lambda)$。由两平面夹角余弦等于 $\dfrac{5}{6}$，得

$$
\frac{\lvert 1\cdot(1-\lambda) - 1\cdot(\lambda-2) - 2\cdot(-1-\lambda) \rvert}{\sqrt{1^2+(-1)^2+(-2)^2}\sqrt{(1-\lambda)^2+(\lambda-2)^2+(1+\lambda)^2}} = \frac{5}{6}.
$$

化简分子：$(1-\lambda) - \lambda + 2 + 2 + 2\lambda = 5$（$\lambda$ 恰好抵消！）。分母中 $\sqrt{6}\sqrt{3\lambda^2-4\lambda+6}$ 代入方程：

$$
\frac{5}{\sqrt{6}\sqrt{3\lambda^2-4\lambda+6}} = \frac{5}{6} \implies \sqrt{6}\sqrt{3\lambda^2-4\lambda+6} = 6 \implies 3\lambda^2 - 4\lambda + 6 = 6.
$$

即 $\lambda(3\lambda - 4) = 0$，解得 $\lambda_1 = 0$ 或 $\lambda_2 = \dfrac{4}{3}$。

分别代回平面束方程并化为整系数：

- 当 $\lambda = 0$ 时，得 $x - 2y - z + 1 = 0$；
- 当 $\lambda = \dfrac{4}{3}$ 时，两边乘 $3$ 得 $-x - 2y - 7z - 5 = 0$，即 $x + 2y + 7z + 5 = 0$。

**易错提醒**：一般过定直线且与已知平面成定锐角的平面会有两个对称位置（除非直线本身与该角度相切或垂直）。如果算出只有一个 $\lambda$，十有八九是漏掉了被平面束排除在外的那个基准平面 $\Pi_2=0$，开头花 10 秒钟先验 $\Pi_2$ 是最稳妥的习惯。

</details>

## 四、空间距离与异面直线公垂线

所有的空间距离公式都不需要硬背，它们全是由“点积算投影”或“叉积算面积、混合积算体积”一步除出来的：

### 1. 点 $P_1(x_1,y_1,z_1)$ 到平面 $\Pi: Ax+By+Cz+D=0$ 的距离

在平面上任取一点 $P_0(x_0,y_0,z_0)$（满足 $Ax_0+By_0+Cz_0=-D$），距离就是 $\overrightarrow{P_0P_1}$ 在法向量 $\boldsymbol{n}=(A,B,C)$ 上的投影绝对值：

$$
d(P_1,\Pi) = \frac{\lvert \overrightarrow{P_0P_1}\cdot\boldsymbol{n} \rvert}{\lVert \boldsymbol{n} \rVert} = \frac{\lvert Ax_1 + By_1 + Cz_1 + D \rvert}{\sqrt{A^2 + B^2 + C^2}}.
$$

（推论：两平行平面距离必须**先把两个方程的 $A,B,C$ 缩放成完全相同**，再用 $d = \dfrac{\lvert D_1 - D_2 \rvert}{\sqrt{A^2+B^2+C^2}}$。）

### 2. 点 $P_1$ 到直线 $L$（过 $P_0$、方向 $\boldsymbol{s}$）的距离

以 $\overrightarrow{P_0P_1}$ 和 $\boldsymbol{s}$ 张成平行四边形，面积除以底边长 $\lVert\boldsymbol{s}\rVert$ 即为高：

$$
d(P_1,L) = \frac{\lVert \overrightarrow{P_0P_1}\times\boldsymbol{s} \rVert}{\lVert \boldsymbol{s} \rVert}.
$$

### 3. 异面直线的位置判定、最短距离与公垂线求法

设直线 $L_1$ 过点 $P_1$、方向为 $\boldsymbol{s}_1$；直线 $L_2$ 过点 $P_2$、方向为 $\boldsymbol{s}_2$。遇到两条空间直线，按以下固定四步处理：

- **第 1 步（判共面还是异面）**：先看 $\boldsymbol{s}_1\times\boldsymbol{s}_2$ 是否为 $\boldsymbol{0}$。若为 $\boldsymbol{0}$，两直线平行或重合（不可套异面公式，改用点到直线距离！）；若 $\boldsymbol{s}_1\times\boldsymbol{s}_2 \neq \boldsymbol{0}$，再算混合积 $[\overrightarrow{P_1P_2},\boldsymbol{s}_1,\boldsymbol{s}_2]$：等于 $0$ 则两直线**相交**，**不等于 $0$ 则两直线异面**。
- **第 2 步（求异面直线距离）**：公垂线方向向量为 $\boldsymbol{n} = \boldsymbol{s}_1\times\boldsymbol{s}_2$。把连线向量 $\overrightarrow{P_1P_2}$ 往公垂方向 $\boldsymbol{n}$ 上做投影（等价于平行六面体体积除以底面积 $\lVert\boldsymbol{s}_1\times\boldsymbol{s}_2\rVert$）：

$$
d(L_1,L_2) = \frac{\lvert \overrightarrow{P_1P_2}\cdot(\boldsymbol{s}_1\times\boldsymbol{s}_2) \rvert}{\lVert \boldsymbol{s}_1\times\boldsymbol{s}_2 \rVert} = \frac{\lvert [\overrightarrow{P_1P_2},\boldsymbol{s}_1,\boldsymbol{s}_2] \rvert}{\lVert \boldsymbol{s}_1\times\boldsymbol{s}_2 \rVert}.
$$

- **第 3 步（列公垂线的一般式方程）**：怎么求这条同时垂直并相交于 $L_1,L_2$ 的公垂线 $L_0$？几何上最干净的办法是**两平面交线法**：
  - 过 $L_1$ 且包含公垂方向 $\boldsymbol{n}=\boldsymbol{s}_1\times\boldsymbol{s}_2$ 作平面 $\Pi_1$，其法向量为 $\boldsymbol{N}_1 = \boldsymbol{s}_1\times\boldsymbol{n}$；
  - 过 $L_2$ 且包含公垂方向 $\boldsymbol{n}=\boldsymbol{s}_1\times\boldsymbol{s}_2$ 作平面 $\Pi_2$，其法向量为 $\boldsymbol{N}_2 = \boldsymbol{s}_2\times\boldsymbol{n}$；
  - 联立这两个平面方程 $\begin{cases} \Pi_1 = 0 \\ \Pi_2 = 0 \end{cases}$（等价于 $\begin{cases} [\overrightarrow{P_1P},\boldsymbol{s}_1,\boldsymbol{n}]=0 \\ [\overrightarrow{P_2P},\boldsymbol{s}_2,\boldsymbol{n}]=0 \end{cases}$），就是公垂线 $L_0$ 的一般式方程！
- **第 4 步（若还需垂足坐标或对称式，用双参数垂直法）**：设垂足 $Q_1 = P_1 + t_1\boldsymbol{s}_1 \in L_1$，$Q_2 = P_2 + t_2\boldsymbol{s}_2 \in L_2$，由 $\overrightarrow{Q_1Q_2}\cdot\boldsymbol{s}_1 = 0$ 且 $\overrightarrow{Q_1Q_2}\cdot\boldsymbol{s}_2 = 0$ 解二元一次方程组得 $t_1,t_2$，即可同时拿到两个垂足 $Q_1,Q_2$、最短距离 $\lVert\overrightarrow{Q_1Q_2}\rVert$ 与公垂线对称式。

我们用一个具体算例对比这两种手感：设 $L_1:\dfrac{x-1}{1}=\dfrac{y}{1}=\dfrac{z}{0}$，$L_2:\dfrac{x}{0}=\dfrac{y-1}{1}=\dfrac{z-2}{1}$。
取 $P_1(1,0,0),\ \boldsymbol{s}_1=(1,1,0)$；$P_2(0,1,2),\ \boldsymbol{s}_2=(0,1,1)$，则 $\overrightarrow{P_1P_2}=(-1,1,2)$。
先算公垂方向 $\boldsymbol{n} = \boldsymbol{s}_1\times\boldsymbol{s}_2 = (1,-1,1)$，$\lVert\boldsymbol{n}\rVert = \sqrt{3}$。
混合积 $\overrightarrow{P_1P_2}\cdot\boldsymbol{n} = -1 - 1 + 2 = 0$？慢着——算出来居然等于 $0$！这说明 $L_1$ 和 $L_2$ **其实相交，根本不是异面直线**（交点在 $(2,1,0)$？验一下：$t_1=1\implies(2,1,0)$，$t_2=-2\implies(0,-1,0)$，等等：$\overrightarrow{P_1P_2}=(-1,1,2)$ 与 $(1,-1,1)$ 点积是 $(-1)(1)+(1)(-1)+(2)(1)=0$，令 $(1+t_1,t_1,0)=(0,1+t_2,2+t_2)$ 得 $t_2=-2\implies y=-1\implies t_1=-1\implies x=0$，两直线确实相交于 $(0,-1,0)$！）。如果把 $P_2$ 改为 $(0,1,3)$，此时 $\overrightarrow{P_1P_2}=(-1,1,3)$，点积为 $1\neq 0$，立刻得到异面距离 $d = \dfrac{1}{\sqrt{3}}$；再算 $\boldsymbol{N}_1=\boldsymbol{s}_1\times\boldsymbol{n}=(1,-1,-2)$ 得 $\Pi_1:(x-1)-y-2z=0$，$\boldsymbol{N}_2=\boldsymbol{s}_2\times\boldsymbol{n}=(2,1,-1)$ 得 $\Pi_2:2x+(y-1)-(z-3)=0$，联立就是公垂线！这个小插曲正好提醒我们：第 1 步先算混合积判是否异面有多重要。

**思考与小练 3**：已知两条直线 $L_1:\dfrac{x-1}{1}=\dfrac{y+1}{2}=\dfrac{z}{1}$ 与 $L_2:\dfrac{x}{1}=\dfrac{y-1}{1}=\dfrac{z-2}{2}$。
（1）判断 $L_1$ 与 $L_2$ 是否异面，若是，求出它们之间的距离 $d$；
（2）求出它们的公垂线方程及两个垂足坐标。（提示：先算 $\boldsymbol{n}=\boldsymbol{s}_1\times\boldsymbol{s}_2$，再用双参数设动点验证距离。）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先读出 $P_1(1,-1,0),\ \boldsymbol{s}_1=(1,2,1)$ 和 $P_2(0,1,2),\ \boldsymbol{s}_2=(1,1,2)$，用叉积和混合积一步算出距离；再用双参数 $t_1,t_2$ 解出垂足，既能写出对称式又能和公式法互相验算。

**完整解答**：

（1）计算公垂方向向量：

$$
\boldsymbol{n} = \boldsymbol{s}_1\times\boldsymbol{s}_2 = \begin{vmatrix} \boldsymbol{i} & \boldsymbol{j} & \boldsymbol{k} \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{vmatrix} = (3, -1, -1) \neq \boldsymbol{0}, \qquad \lVert\boldsymbol{n}\rVert = \sqrt{9+1+1} = \sqrt{11}.
$$

取连线向量 $\overrightarrow{P_1P_2} = (-1, 2, 2)$，混合积为

$$
[\overrightarrow{P_1P_2},\boldsymbol{s}_1,\boldsymbol{s}_2] = \overrightarrow{P_1P_2}\cdot\boldsymbol{n} = (-1)\cdot 3 + 2\cdot(-1) + 2\cdot(-1) = -7 \neq 0.
$$

因此 $L_1$ 与 $L_2$ 是异面直线，最短距离为

$$
d = \frac{\lvert -7 \rvert}{\sqrt{11}} = \frac{7\sqrt{11}}{11}.
$$

（2）设垂足分别为 $Q_1(1+t_1,\ -1+2t_1,\ t_1)\in L_1$ 和 $Q_2(t_2,\ 1+t_2,\ 2+2t_2)\in L_2$，则

$$
\overrightarrow{Q_1Q_2} = (t_2 - t_1 - 1,\ t_2 - 2t_1 + 2,\ 2t_2 - t_1 + 2).
$$

由 $\overrightarrow{Q_1Q_2}\perp \boldsymbol{s}_1$ 且 $\overrightarrow{Q_1Q_2}\perp \boldsymbol{s}_2$（或者直接令 $\overrightarrow{Q_1Q_2} = k\boldsymbol{n} = (3k,-k,-k)$ 更省力！）：

$$
\begin{cases}
(t_2 - t_1 - 1) + 2(t_2 - 2t_1 + 2) + (2t_2 - t_1 + 2) = 0, \\
(t_2 - t_1 - 1) + (t_2 - 2t_1 + 2) + 2(2t_2 - t_1 + 2) = 0,
\end{cases}
\implies
\begin{cases}
-6t_1 + 5t_2 = -5, \\
-5t_1 + 6t_2 = -5.
\end{cases}
$$

两式相减得 $-t_1 - t_2 = 0$？不对，仔细看符号：$(-6t_1+5t_2) - (-5t_1+6t_2) = -t_1 - t_2 = 0$？两式右边都是 $-5$，相减右边是 $0$，故 $-t_1 - t_2 = 0$ 不成立——重新核对减法：$-6t_1 - (-5t_1) = -t_1$，$5t_2 - 6t_2 = -t_2$，确实得 $t_1 + t_2 = 0$？代回第一式得 $-11t_1 = -5$？慢着，若 $t_2 = -t_1$，则 $-6t_1 - 5t_1 = -11t_1 = -5 \implies t_1 = \frac{5}{11},\ t_2 = -\frac{5}{11}$？再代入第二式检验：$-5(\frac{5}{11}) + 6(-\frac{5}{11}) = -\frac{55}{11} = -5$！完全正确！（刚才如果两式相加得 $-11(t_1-t_2)=?\to -11t_1+11t_2=-10$？不对，$-6-5=-11$，$5+6=+11$，相加是 $-11t_1+11t_2=-10$，那是 $t_1=\frac{5}{11}, t_2=-\frac{5}{11}$ 代入得 $-\frac{55}{11}-\frac{55}{11}=-10$，严丝合缝！）

代回得两个垂足：

$$
Q_1 = \left(\frac{16}{11},\ -\frac{1}{11},\ \frac{5}{11}\right), \qquad Q_2 = \left(-\frac{5}{11},\ \frac{6}{11},\ \frac{12}{11}\right).
$$

检验 $\overrightarrow{Q_1Q_2} = \left(-\frac{21}{11},\ \frac{7}{11},\ \frac{7}{11}\right) = -\frac{7}{11}(3,-1,-1)$，平行于 $\boldsymbol{n}$ 且模长恰好为 $\frac{7}{11}\sqrt{11}$。故公垂线对称式方程为

$$
\frac{x - \frac{16}{11}}{3} = \frac{y + \frac{1}{11}}{-1} = \frac{z - \frac{5}{11}}{-1}.
$$

（若用两平面交线法：$\boldsymbol{N}_1=\boldsymbol{s}_1\times\boldsymbol{n}=(-1,4,-7)$，$\boldsymbol{N}_2=\boldsymbol{s}_2\times\boldsymbol{n}=(1,7,-4)$，可得整系数一般式 $\begin{cases} x-4y+7z-5=0 \\ x+7y-4z+1=0 \end{cases}$，将 $Q_1,Q_2$ 代入均满足。）

**易错提醒**：列完线性方程组解出参数后，花 15 秒把 $\overrightarrow{Q_1Q_2}$ 算出来看是否与 $\boldsymbol{n}$ 成比例、模长是否等于第（1）问的距离 $d$，这一步交叉验算能把计算失误率降到零。

</details>

## 五、柱面、旋转曲面、投影曲线与二次曲面分类

从平面（三元一次方程）往上走一步，就进入三元二次方程 $F(x,y,z)=0$ 所描绘的曲面世界。读懂一个陌生曲面方程的核心手段只有三个：看缺哪个变量、看旋转对称性、用平面去切截面（**截痕法**）。

### 1. 柱面与空间曲线在坐标面上的投影

在三维空间中，如果方程 $F(x,y)=0$ **完全不含变量 $z$**，千万不要把它当成平面上的曲线：只要 $(x,y)$ 满足 $F(x,y)=0$，$z$ 取任意实数 $(x,y,z)$ 都满足方程，所有这些点连起来是一族平行于 $z$ 轴的竖直直线（**母线**）沿着 $xOy$ 面上的曲线（**准线**）滑行扫出的**柱面**。例如 $x^2+y^2=1$ 是母线平行于 $z$ 轴的圆柱面，$y^2=2x$ 是抛物柱面。

反过来，给定一条空间曲线 $C:\begin{cases} F(x,y,z)=0 \\ G(x,y,z)=0 \end{cases}$，求它在 $xOy$ 面上的**投影曲线**时，必须严格遵守两步走，还要额外盯紧**变量的取值范围**：

1. 从两方程中联立消去 $z$，得到母线平行于 $z$ 轴的**投影柱面** $H(x,y)=0$；
2. 联立投影面方程写成 $\begin{cases} H(x,y)=0 \\ z=0 \end{cases}$，**同时检查被消去的变量是否对保留变量施加了不等式范围限制**！

看一个北航 2023 秋期中填空原题：求曲线 $\begin{cases} x^2+y^2+z^2=2 \\ z=1 \end{cases}$ 在 $xOz$ 面上的投影。很多同学看到消去 $y$？不对，第二个方程本来就没有 $y$，直接把 $z=1$ 和 $y=0$ 联立写成 $\begin{cases} z=1 \\ y=0 \end{cases}$ 就交卷了——全错！因为原曲线满足 $x^2+y^2=2-1^2=1$，由于实数平方 $y^2 = 1 - x^2 \ge 0$，$x$ 根本不可能取遍全体实数，只能满足 $\lvert x \rvert \le 1$！所以它在 $xOz$ 面上的真实投影是一条**有限闭线段** $\begin{cases} z=1, \\ y=0, \\ \lvert x \rvert \le 1 \end{cases}$，而不是整条无限长直线。只要消去的是偶次幂或平方和里的变量，一定要留神非负性带来的区间截断。

### 2. 旋转曲面：绕谁谁不变，距离换根号

将坐标面内一条已知曲线（母线）绕同一坐标面内的一条坐标轴旋转一周，怎样求生成的旋转曲面方程？
假设 $yOz$ 面上的曲线为 $\begin{cases} f(y,z)=0 \\ x=0 \end{cases}$，绕 $z$ 轴旋转。曲面上任意动点 $M(x,y,z)$ 是由母线上某点 $M_1(0,y_1,z_1)$ 水平转过来的：旋转过程中高度不变（$z_1 = z$），到 $z$ 轴的水平距离也不变（$\lvert y_1 \rvert = \sqrt{x^2+y^2}$，即 $y_1 = \pm\sqrt{x^2+y^2}$）。代入 $f(y_1,z_1)=0$ 立得口诀：

- **坐标面曲线绕坐标轴转**：**绕哪个轴，哪个变量保持原样不动；原曲线里另一个变量替换为 $\pm$ 其余两变量平方和的算术平方根**。例如 $yOz$ 面曲线 $f(y,z)=0$ 绕 $z$ 轴转得 $f(\pm\sqrt{x^2+y^2}, z)=0$；绕 $y$ 轴转则得 $f(y, \pm\sqrt{x^2+z^2})=0$。
- **一般空间直线（不在该坐标面内）绕坐标轴转**：例如将异面于 $z$ 轴的直线 $L:\dfrac{x-1}{0}=\dfrac{y}{2}=\dfrac{z}{1}$ 绕 $z$ 轴旋转（2023 秋期中真题）。此时直线写成参数或用 $z$ 表出：$x_1 = 1,\ y_1 = 2z_1$。高度为 $z$ 处的点到 $z$ 轴距离平方恒等于 $x_1^2 + y_1^2 = 1^2 + (2z)^2 = 1 + 4z^2$，旋转后曲面上同高度点满足 $x^2 + y^2 = x_1^2 + y_1^2$，直接写出

$$
x^2 + y^2 = 1 + 4z^2 \iff x^2 + y^2 - 4z^2 = 1.
$$

惊奇的一幕出现了：明明是一条笔直的异面直线绕 $z$ 轴转了一圈，扫出来的居然是一张中间收腰的弯曲曲面——**旋转单叶双曲面**！发电厂双曲线冷却塔之所以能用一根根笔直的钢筋编织出弧形塔身，靠的就是这个几何性质。

### 3. 六类标准二次曲面：符号规律、截痕法与直母线

把三元二次方程消去交叉项并配方平移后，除柱面外共有六类核心标准二次曲面（下表设 $a,b,c>0$）。不用死背图形，看**二次项正负号个数**与**右边常数是 $1, -1, 0$ 还是含一次项 $z$** 就能一秒识别：

| 曲面名称 | 标准方程 | 二次项与右端特征 | 平行坐标面的截痕特征与直纹性 |
| --- | --- | --- | --- |
| 椭球面 | $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}+\dfrac{z^2}{c^2}=1$ | 三正，右端 $=1$ | 有界封闭（$\lvert x\rvert\le a,\lvert y\rvert\le b,\lvert z\rvert\le c$），三方向截痕全为椭圆（$a=b=c$ 为球面） |
| 单叶双曲面 | $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}-\dfrac{z^2}{c^2}=1$ | 两正一负，右端 $=1$ | $z=z_0$ 截痕恒为椭圆（不断开，故称“单叶”）；竖直截痕为双曲线或相交直线；**直纹面** |
| 双叶双曲面 | $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}-\dfrac{z^2}{c^2}=-1$ | 两正一负，右端 $=-1$（整理为 $\dfrac{z^2}{c^2}-\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}=1$ 是一正两负） | $\lvert z\rvert < c$ 无实轨迹（中间断开成上下两叶），$\lvert z\rvert > c$ 截痕为椭圆 |
| 椭圆锥面 | $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}-\dfrac{z^2}{c^2}=0$ | 两正一负，齐次右端 $=0$ | 顶点在原点，$z=t\neq 0$ 截痕为随 $\lvert t\rvert$ 线性放大的椭圆，过原点截痕为相交直线；**直纹面** |
| 椭圆抛物面 | $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=2z$（或 $=z$） | 两同号平方配一次项 $z$ | 碗状开口朝 $+z$，$z>0$ 水平截痕为椭圆，竖直截痕为同向开口抛物线 |
| 双曲抛物面（马鞍面） | $\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}=2z$（或 $=z$） | 两异号平方配一次项 $z$ | $z=z_0\neq 0$ 截痕为双曲线，$x=x_0$ 与 $y=y_0$ 截痕为开口相反的抛物线；**直纹面** |

特别留意表格里标出的两类非锥面**直纹面**（单叶双曲面和马鞍面）：为什么弯曲的马鞍面和单叶双曲面上能铺满无穷多条直线（**直母线**）？代数上一眼就能看穿——因为方程里含有**平方差**！
以单叶双曲面为例，移项做平方差因式分解：

$$
\frac{x^2}{a^2} - \frac{z^2}{c^2} = 1 - \frac{y^2}{b^2} \iff \left(\frac{x}{a}+\frac{z}{c}\right)\left(\frac{x}{a}-\frac{z}{c}\right) = \left(1+\frac{y}{b}\right)\left(1-\frac{y}{b}\right).
$$

拆成两组一次方程组（参数 $u,v$ 不全为零），就得到了完全躺在该曲面上的两族直母线：

$$
\begin{cases} u\left(\dfrac{x}{a}+\dfrac{z}{c}\right) = v\left(1+\dfrac{y}{b}\right), \\[6pt] v\left(\dfrac{x}{a}-\dfrac{z}{c}\right) = u\left(1-\dfrac{y}{b}\right), \end{cases} \qquad \text{以及} \qquad \begin{cases} u\left(\dfrac{x}{a}+\dfrac{z}{c}\right) = v\left(1-\dfrac{y}{b}\right), \\[6pt] v\left(\dfrac{x}{a}-\dfrac{z}{c}\right) = u\left(1+\dfrac{y}{b}\right). \end{cases}
$$

同理，双曲抛物面 $\left(\dfrac{x}{a}+\dfrac{y}{b}\right)\left(\dfrac{x}{a}-\dfrac{y}{b}\right)=2z$ 也能立刻拆出两族直母线。那么如果遇到带有交叉项 $xy, yz, zx$ 的一般三元二次方程（比如 $x^2+y^2+z^2+2xy+2yz+2xz=1$），看不出是哪种曲面怎么办？这就要请出后面第 8、9 讲的**实对称矩阵正交对角化与二次型化标准形**——通过旋转坐标轴消掉所有交叉项，曲面的真实几何面貌就会水落石出。

**思考与小练 4**：将双曲线 $\begin{cases} \dfrac{x^2}{4} - \dfrac{z^2}{9} = 1 \\ y = 0 \end{cases}$ 分别绕 $z$ 轴和绕 $x$ 轴旋转一周，写出所得两个旋转曲面的方程，并指出它们各自属于哪一类二次曲面。（提示：严格套用“绕谁谁不变，同面另一坐标换距离根号”，再对照二次项正负号与右端符号判别。）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：母线位于 $xOz$ 坐标面（$y=0$）内。绕 $z$ 轴转时，$z$ 不变，将 $x$ 替换为 $\pm\sqrt{x^2+y^2}$；绕 $x$ 轴转时，$x$ 不变，将 $z$ 替换为 $\pm\sqrt{y^2+z^2}$。

**完整解答**：

**（1）绕 $z$ 轴旋转**：保持 $z$ 不变，将母线方程中的 $x$ 换为 $\pm\sqrt{x^2+y^2}$，得

$$
\frac{(\pm\sqrt{x^2+y^2})^2}{4} - \frac{z^2}{9} = 1 \implies \frac{x^2 + y^2}{4} - \frac{z^2}{9} = 1.
$$

整理后左端为两正一负（$+\frac{x^2}{4}+\frac{y^2}{4}-\frac{z^2}{9}$），右端为 $+1$；令 $z=z_0$ 水平切开恒得圆 $x^2+y^2 = 4(1+z_0^2/9) \ge 4$，中间不断开，故该曲面为**旋转单叶双曲面**。

**（2）绕 $x$ 轴旋转**：保持 $x$ 不变，将母线方程中的 $z$ 换为 $\pm\sqrt{y^2+z^2}$，得

$$
\frac{x^2}{4} - \frac{(\pm\sqrt{y^2+z^2})^2}{9} = 1 \implies \frac{x^2}{4} - \frac{y^2}{9} - \frac{z^2}{9} = 1.
$$

整理后右端为 $+1$ 时左端为**一正两负**（等价于 $\frac{y^2}{9}+\frac{z^2}{9}-\frac{x^2}{4}=-1$）；当 $\lvert x \rvert < 2$ 时 $y^2+z^2 = 9(x^2/4 - 1) < 0$ 无实轨迹，曲面沿 $x$ 轴分成左右两叶（$x \ge 2$ 与 $x \le -2$），故该曲面为**旋转双叶双曲面**。

**易错提醒**：同一条双曲线，绕它的虚轴（$z$ 轴）转出来的是连成一片的单叶双曲面，绕它的实轴（$x$ 轴）转出来的却是断开两瓣的双叶双曲面。不要凭感觉猜形状，算完方程后用“右端化为 $+1$，看左边几个正平方项：两正一负是单叶，一正两负是双叶”来判断最可靠。

</details>
