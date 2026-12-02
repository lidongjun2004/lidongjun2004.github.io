---
title: "第 12 讲：曲线积分、Green 公式与势函数"
description: "分清第一型对弧长与第二型对坐标曲线积分的方向与上下限规则，练透 Green 公式左内右外定向、奇点挖小椭圆洞必考大题与路径无关势函数求法。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

重积分是在平坦的平面区域 $D$ 或三维实心块 $\Omega$ 上累加；从第 17 章开始，积分舞台搬到了**弯弯曲曲的金属丝（空间或平面曲线 $L$）**上。

初学者最容易混淆的是：为什么曲线积分要分成“第一型”和“第二型”两套完全不同的规矩？用物理场景一对比就永远不会乱：

- **第一型曲线积分（对弧长 $\mathrm{d}s$）**：算一根粗细不均的铁丝的**总质量**。不管你从左端量到右端，还是从右端量到左端，铁丝的质量绝不会变成负数——**与曲线方向完全无关**！
- **第二型曲线积分（对坐标 $\mathrm{d}x, \mathrm{d}y, \mathrm{d}z$）**：算力场 $\mathbf{F} = (P, Q, R)$ 推着质点沿曲线从 $A$ 走到 $B$ **所做的功**。顺风走做正功，原路退回来就做负功——**路径一旦反向，积分立刻加负号**！

## 一、第一型与第二型曲线积分：参数化计算与黄金铁律

### 1. 第一型曲线积分（对弧长 $\int_L f(x,y,z)\,\mathrm{d}s$）

设光滑曲线 $L$ 的参数方程为 $\mathbf{r}(t) = \big(x(t), y(t), z(t)\big)$，参数范围为 $\alpha \le t \le \beta$。由勾股定理，微小弧段长度（弧长微元）为 $\mathrm{d}s = \sqrt{[x'(t)]^2 + [y'(t)]^2 + [z'(t)]^2}\,\mathrm{d}t$。代入即化成普通一元定积分：

$$
\int_L f(x, y, z)\,\mathrm{d}s = \int_{\alpha}^{\beta} f\big(x(t), y(t), z(t)\big) \sqrt{[x'(t)]^2 + [y'(t)]^2 + [z'(t)]^2}\,\mathrm{d}t \quad (\text{铁律：必须保证下限 } \alpha < \beta!).
$$

- 若平面曲线为显式 $y = y(x)\ (a \le x \le b)$，拿 $x$ 当参数，$\mathrm{d}s = \sqrt{1 + [y'(x)]^2}\,\mathrm{d}x$；
- 若为极坐标曲线 $r = r(\theta)\ (\theta_1 \le \theta \le \theta_2)$，代入 $x = r\cos\theta, y = r\sin\theta$ 化简得 **$\mathrm{d}s = \sqrt{[r(\theta)]^2 + [r'(\theta)]^2}\,\mathrm{d}\theta$**。

**考场提速第一铁律：先代曲线方程化简被积函数！**
在重积分 $\iint_{x^2+y^2 \le 4} (x^2+y^2)\,\mathrm{d}x\mathrm{d}y$ 里，绝对禁止把 $x^2+y^2$ 换成 $4$（因为圆盘内部 $x^2+y^2 < 4$）；但在曲线积分 $\int_{x^2+y^2=4} (x^2+y^2 + x)\,\mathrm{d}s$ 里，所有积分点**100% 踩在圆周 $x^2+y^2 = 4$ 上**！直接把被积函数里的 $x^2+y^2$ 替换成常数 $4$，再用对称性消掉奇项 $x$，原式直接等于 $4 \times \text{圆周长 } (4\pi) = 16\pi$，一秒钟不用求导！

### 2. 第二型曲线积分（对坐标 $\int_L P\,\mathrm{d}x + Q\,\mathrm{d}y + R\,\mathrm{d}z$）

设向量场 $\mathbf{F} = (P, Q, R)$，有向曲线 $L$ 从**起点 $A$（对应参数 $t = t_{\text{起}}$）**走向**终点 $B$（对应参数 $t = t_{\text{终}}$）**。把 $x = x(t),\ \mathrm{d}x = x'(t)\,\mathrm{d}t$ 等直接代入：

$$
\int_L P\,\mathrm{d}x + Q\,\mathrm{d}y + R\,\mathrm{d}z = \int_{t_{\text{起}}}^{t_{\text{终}}} \Big[P\big(\mathbf{r}(t)\big)x'(t) + Q\big(\mathbf{r}(t)\big)y'(t) + R\big(\mathbf{r}(t)\big)z'(t)\Big]\mathrm{d}t.
$$

**对比看清三大铁律**：

1. **下限必须是起点参数 $t_{\text{起}}$，上限必须是终点参数 $t_{\text{终}}$**！哪怕 $t_{\text{起}} = \pi > t_{\text{终}} = 0$（如从 $(-1, 0)$ 沿上半圆顺时针走到 $(1, 0)$），也必须老老实实写 $\int_{\pi}^{0}$！
2. **没有根号**！$\mathrm{d}x = x'(t)\,\mathrm{d}t$ 本身带正负号，自动编码了前进方向。
3. **两类积分转换桥梁**：记曲线正向的单位切向量为 $\mathbf{T} = (\cos\alpha, \cos\beta, \cos\gamma) = \frac{\mathbf{r}'(t)}{\lVert \mathbf{r}'(t) \rVert}$，则有向位移微元 $\mathrm{d}\mathbf{r} = (\mathrm{d}x, \mathrm{d}y, \mathrm{d}z) = \mathbf{T}\,\mathrm{d}s$，故 $\int_L P\,\mathrm{d}x + Q\,\mathrm{d}y + R\,\mathrm{d}z = \int_L (P\cos\alpha + Q\cos\beta + R\cos\gamma)\,\mathrm{d}s$。

---

## 二、Green 公式：边界环流与内部旋度的桥梁及“挖洞绝技”

在一元微积分里，Newton-Leibniz 公式 $\int_a^b F'(x)\,\mathrm{d}x = F(b) - F(a)$ 把一维区间**内部**的导数积分，转换成了 $0$ 维**边界端点**上的函数值之差。

把维度升到二维平面：平面有界闭区域 $D$ **内部**的偏导数二重积分，能不能转换成它的一维**闭合边界曲线 $\partial D$** 上的第二型曲线积分？这就是统帅整个平面线积分的 **Green 公式**！

### 1. Green 公式的精确条件与“左内右外”定向法则

设平面有界闭区域 $D$ 由分段光滑曲线围成，规定边界的正向 $\partial D^+$ 为：**人沿着边界行走时，区域 $D$ 的内部永远在你的左手边（左内右外）**！

- 对没有洞的单连通区域，正向就是**逆时针方向**；
- 对中间挖了洞的多连通（环形）区域，**外圈边界是逆时针，内洞边界必须是顺时针**！（只有顺时针绕着洞走，左脚才踩在环形的肉里，右脚悬在洞里！）

**Green 公式**：若函数 $P(x, y), Q(x, y)$ 在闭区域 $D$ 上连续且**具有一阶连续偏导数**（无奇点！），则

$$
\oint_{\partial D^+} P\,\mathrm{d}x + Q\,\mathrm{d}y = \iint_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)\mathrm{d}x\mathrm{d}y.
$$

（**顺时针怎么办？** 如果题目指定闭曲线是顺时针方向，在右端二重积分前面**先重重写上一个负号 $-$**！）
顺手白捡**平面围域面积公式**：令 $P = -y, Q = x$，则 $\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} = 1 - (-1) = 2$，除以 $2$ 立得

$$
A = \iint_D 1\,\mathrm{d}x\mathrm{d}y = \frac{1}{2} \oint_{\partial D^+} x\,\mathrm{d}y - y\,\mathrm{d}x \quad \left(\text{例如椭圆 } x=a\cos t, y=b\sin t \text{ 代入秒得 } \pi ab!\right).
$$

### 2. 考场压轴必考题：不闭合补线法 vs 内部含奇点“挖小椭圆洞法”

直接套 Green 公式的选择题只值 4 分；期末 10 分大题专考“条件差一点点不满足”时的修补手术：

- **手术一（曲线不闭合 $\implies$ 添线段凑闭路）**：设 $L$ 是从 $A$ 到 $B$ 的复杂曲线（如抛物线或余弦弧 $y = \pi\cos\frac{x}{2}$），且区域无奇点、$\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}$ 极简（常数或 $0$）。添加从 $B$ 回到 $A$ 的简单直线段 $L_{BA}$ 拼成闭回路 $L + L_{BA}$（看清围成的是逆时针还是顺时针！），则

$$
\int_L = \oint_{L + L_{BA}} - \int_{L_{BA}} = \pm \iint_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)\mathrm{d}x\mathrm{d}y - \int_{L_{BA}}.
$$

- **手术二（分母在区域内部有零点奇点 $\implies$ 挖同心小圆/小椭圆洞！）**：

看漩涡标准场 $P = \frac{-y}{x^2 + y^2},\ Q = \frac{x}{x^2 + y^2}$。在除原点 $(0,0)$ 外的任意点，求偏导一算：

$$
\frac{\partial Q}{\partial x} = \frac{y^2 - x^2}{(x^2+y^2)^2} = \frac{\partial P}{\partial y} \implies \frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} \equiv 0 \quad ((x, y) \ne (0, 0))!
$$

如果闭曲线 $L$ **不包围**原点 $(0,0)$，内部处处光滑，套 Green 公式结果确实等于 **$0$**；可如果逆时针闭曲线 $L$ **把原点 $(0,0)$ 包在了肚子里**，在 $(0,0)$ 处 $P, Q$ 分母为零无定义，**绝不能在整块区域套 Green 公式**！

**满分标准挖洞四步法**（以更一般的椭圆分母 $\frac{-y\,\mathrm{d}x + x\,\mathrm{d}y}{a^2 x^2 + b^2 y^2}$ 或平移奇点 $(x_0, y_0)$ 为例）：

**第 1 步（顺着分母长相造小洞）**：取充分小的 $\varepsilon > 0$，作完全包含在 $L$ 内部的小椭圆（或小圆）**$L_\varepsilon: a^2(x-x_0)^2 + b^2(y-y_0)^2 = \varepsilon^2$**，方向取与外圈 $L$ **相同的逆时针方向**！

**第 2 步（在穿孔环形域 $D_\varepsilon$ 上合法套 Green 公式）**：$D_\varepsilon$ 内部已把奇点挖掉，处处无奇点！注意环形正向边界是 $L$（逆时针）加上 $-L_\varepsilon$（顺时针），故

$$
\oint_L - \oint_{L_\varepsilon} = \iint_{D_\varepsilon} \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)\mathrm{d}x\mathrm{d}y.
$$

（若 $\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} = 0$，直接推出 $\oint_L = \oint_{L_\varepsilon}$！若不为 $0$ 而等于常数 $c$，后面令 $\varepsilon \to 0^+$ 小洞面积趋于 $0$，照样变成 $c \cdot \sigma(D) + \lim_{\varepsilon\to 0^+}\oint_{L_\varepsilon}$！）

**第 3 步（把分母常数 $\varepsilon^2$ 代入 $L_\varepsilon$ 化简）**：在 $L_\varepsilon$ 上分母恒等于常数 $\varepsilon^2$，直接提到积分号外面！

**第 4 步（参数化或小洞面积公式秒出答案）**：令 $a(x-x_0) = \varepsilon\cos t,\ b(y-y_0) = \varepsilon\sin t\ (0 \le t \le 2\pi)$，分子里的 $\varepsilon^2$ 与分母的 $\varepsilon^2$ 彻底约光！特别记牢单位漩涡基准值：

$$
\oint_{L^+} \frac{-y\,\mathrm{d}x + x\,\mathrm{d}y}{x^2 + y^2} = \begin{cases} 2\pi, & (0, 0) \text{ 在逆时针闭曲线 } L^+ \text{ 内部}, \\ 0, & (0, 0) \text{ 在 } L^+ \text{ 外部}. \end{cases}
$$

---

## 三、曲线积分与路径无关的四大等价条件及原函数求法

在重力场或静电场中，把物体从 $A$ 搬到 $B$ 做的功只取决于起点和终点的电势差，跟中间绕了多少弯路毫无关系。在数学上，什么时候平面曲线积分 $\int_L P\,\mathrm{d}x + Q\,\mathrm{d}y$ 只认端点、不认路径？

![区域 D 内从 A 到 B 的两条不同路径 L1 和 L2](/images/academics/math-analysis-2/lessons/path-independent-curves.png)

### 1. 单连通区域内的四大等价条件

设 $D$ 是平面**单连通开区域**（区域内部没有洞！），$P(x, y), Q(x, y)$ 在 $D$ 内具有一阶连续偏导数，则以下四个命题互相等价：

1. **路径无关**：在 $D$ 内任取两点 $A, B$，$\int_A^B P\,\mathrm{d}x + Q\,\mathrm{d}y$ 与连接 $A, B$ 的光滑路径 $L \subset D$ 无关；
2. **闭路为零**：沿 $D$ 内**任意**分段光滑闭曲线 $C$，恒有 $\oint_C P\,\mathrm{d}x + Q\,\mathrm{d}y = 0$；
3. **存在原函数（势函数）**：在 $D$ 内存在可微函数 $U(x, y)$，使得全微分 $\mathrm{d}U = P\,\mathrm{d}x + Q\,\mathrm{d}y$（即 $\nabla U = (P, Q)$，此时 $\int_A^B P\,\mathrm{d}x + Q\,\mathrm{d}y = U(B) - U(A)$！）；
4. **交叉偏导恒等（无旋判据）**：在 $D$ 内处处成立 **$\frac{\partial P}{\partial y} \equiv \frac{\partial Q}{\partial x}$**！

（再强调一遍：**前三条在任意区域都等价，唯独第 4 条“$P_y = Q_x \Rightarrow$ 前三条”依赖“$D$ 单连通无奇点”**——刚才挖洞的漩涡场在穿孔平面 $\mathbb{R}^2 \setminus \{(0,0)\}$ 上处处满足 $P_y = Q_x$，但绕原点一周环流为 $2\pi \ne 0$，正因为穿孔平面不是单连通区域！）

### 2. 求原函数 $U(x, y)$ 的三种趁手兵器

一旦验明 $P_y = Q_x$ 且区域单连通，求原函数 $U(x, y)$（进而秒算 $\int_A^B = U(B) - U(A)$）挑最顺手的一种：

**第 1 步**，**折线定积分法（最快、最机械、一步到位）**：选定区域内一个好算的基准点 $(x_0, y_0)$（通常选 $(0,0)$ 或 $(1,0)$，避开分母零点），先沿水平线 $(x_0, y_0) \to (x, y_0)$ 走（此时 $\mathrm{d}y = 0$），再沿竖直线 $(x, y_0) \to (x, y)$ 走（此时 $\mathrm{d}x = 0$，前一段终点横坐标 $x$ 已到位保持不变！）：

$$
U(x, y) = \int_{x_0}^{x} P(t, y_0)\,\mathrm{d}t + \int_{y_0}^{y} Q(x, t)\,\mathrm{d}t + C!
$$

**第 2 步**，**偏积分待定函数法**：先由 $U_x = P$ 对 $x$ 不定积分得 $U(x, y) = \int P(x, y)\,\mathrm{d}x + \varphi(y)$（注意积分常数是关于 $y$ 的待定函数 $\varphi(y)$！），再对 $y$ 求偏导令其等于 $Q(x, y)$（此时所有含 $x$ 的项必自动抵消，若没消掉说明算错了！），解出 $\varphi'(y)$ 积分即得。

**第 3 步**，**凑全微分口算法**：熟记黄金凑微分对：$x\,\mathrm{d}y + y\,\mathrm{d}x = \mathrm{d}(xy)$，$x\,\mathrm{d}x + y\,\mathrm{d}y = \frac{1}{2}\mathrm{d}(x^2+y^2)$，$\frac{x\,\mathrm{d}y - y\,\mathrm{d}x}{x^2} = \mathrm{d}\!\left(\frac{y}{x}\right)$，$\frac{x\,\mathrm{d}y - y\,\mathrm{d}x}{x^2 + y^2} = \mathrm{d}\!\left(\arctan\frac{y}{x}\right)$。

---

**思考与小练 1（第一型曲线积分先代方程化简真题）**：计算第一型曲线积分 $I = \int_\Gamma \frac{z^2}{x^2 + y^2}\,\mathrm{d}s$，其中 $\Gamma$ 为圆柱螺线 $\begin{cases} x = a\cos t, \\ y = a\sin t, \\ z = at, \end{cases}\ 0 \le t \le 2\pi$，常数 $a > 0$。（2025 春期末真题第 二.3 题）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先看被积函数分母 $x^2 + y^2$，在圆柱螺线上恒等于 $a^2\cos^2 t + a^2\sin^2 t = a^2$！再算弧长微元 $\mathrm{d}s = \sqrt{x'^2 + y'^2 + z'^2}\,\mathrm{d}t$，一切全部化成最简单的幂函数积分。

**完整解答**：

**第 1 步**，**计算弧长微元 $\mathrm{d}s$**：
由 $x'(t) = -a\sin t,\ y'(t) = a\cos t,\ z'(t) = a$，得

$$
\mathrm{d}s = \sqrt{(-a\sin t)^2 + (a\cos t)^2 + a^2}\,\mathrm{d}t = \sqrt{2a^2}\,\mathrm{d}t = \sqrt{2}a\,\mathrm{d}t \quad (a > 0).
$$

**第 2 步**，**代入螺线方程计算定积分**：
在 $\Gamma$ 上 $x^2 + y^2 = a^2$，$z^2 = a^2 t^2$，参数 $0 \le t \le 2\pi$：

$$
I = \int_0^{2\pi} \frac{a^2 t^2}{a^2} \cdot \sqrt{2}a\,\mathrm{d}t = \sqrt{2}a \left[\frac{t^3}{3}\right]_0^{2\pi} = \frac{8\sqrt{2}\pi^3 a}{3}.
$$

**易错提醒**：题目若未指明 $a > 0$，开根号 $\sqrt{2a^2}$ 必须写 $\sqrt{2}\lvert a \rvert$；本题明确给出 $a > 0$，放心写 $\sqrt{2}a$，但千万别漏掉最后那个字母 $a$（螺线放大 $a$ 倍，弧长自然带一次量纲 $a$）！

</details>

**思考与小练 2（Green 公式内部含奇点挖小椭圆洞压轴真题）**：已知 $L$ 为包围点 $(1, 0)$ 的简单闭曲线，取逆时针方向，利用 Green 公式求曲线积分 $I = \oint_L \frac{y\,\mathrm{d}x + (1 - x)\,\mathrm{d}y}{(x - 1)^2 + 4y^2}$。（2025 春期末真题第 四 题，2023 春期末第 四 题同款变形！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：分母 $(x - 1)^2 + 4y^2$ 在点 $(1, 0)$ 处等于 $0$，而 $L$ 偏偏把奇点 $(1, 0)$ 包在里面！绝对不能直接套 Green 得 $0$。先在 $(x,y) \ne (1,0)$ 处验算 $\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} = 0$，再顺着分母长相挖一个同心逆时针小椭圆 $L_\varepsilon: (x - 1)^2 + 4y^2 = \varepsilon^2$，注意分子是 $+y\,\mathrm{d}x + (1 - x)\,\mathrm{d}y$（和标准漩涡 $-y\,\mathrm{d}x + x\,\mathrm{d}y$ 正负号刚好相反，结果必为负！）。

**完整解答**：

**第 1 步**，**验证非奇点处的旋度为零**：记 $P = \frac{y}{(x-1)^2 + 4y^2},\ Q = \frac{1 - x}{(x-1)^2 + 4y^2}$。当 $(x, y) \ne (1, 0)$ 时：

$$
\frac{\partial Q}{\partial x} = \frac{-\big[(x-1)^2 + 4y^2\big] - (1-x)\cdot 2(x-1)}{\big[(x-1)^2 + 4y^2\big]^2} = \frac{(x-1)^2 - 4y^2}{\big[(x-1)^2 + 4y^2\big]^2},
$$

$$
\frac{\partial P}{\partial y} = \frac{\big[(x-1)^2 + 4y^2\big] - y \cdot 8y}{\big[(x-1)^2 + 4y^2\big]^2} = \frac{(x-1)^2 - 4y^2}{\big[(x-1)^2 + 4y^2\big]^2}.
$$

故在 $\mathbb{R}^2 \setminus \{(1, 0)\}$ 上恒有 $\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} = 0$。

**第 2 步**，**挖小椭圆洞应用 Green 公式**：
因 $(1, 0)$ 在 $L$ 内部，取充分小的 $\varepsilon > 0$，使小椭圆 $L_\varepsilon: (x - 1)^2 + 4y^2 = \varepsilon^2$ 完全包含在 $L$ 内部，且 $L_\varepsilon$ 取逆时针方向。在 $L$ 与 $L_\varepsilon$ 所夹的闭环形域 $D_\varepsilon$ 上 $P, Q$ 有连续偏导，应用 Green 公式得：

$$
\oint_L P\,\mathrm{d}x + Q\,\mathrm{d}y - \oint_{L_\varepsilon} P\,\mathrm{d}x + Q\,\mathrm{d}y = \iint_{D_\varepsilon} 0\,\mathrm{d}x\mathrm{d}y = 0 \implies I = \oint_{L_\varepsilon} \frac{y\,\mathrm{d}x + (1 - x)\,\mathrm{d}y}{(x - 1)^2 + 4y^2}.
$$

**第 3 步**，**在 $L_\varepsilon$ 上代常数分母并计算**：
在 $L_\varepsilon$ 上分母恒为 $\varepsilon^2$！将逆时针椭圆参数化为 $x - 1 = \varepsilon\cos t,\ y = \frac{\varepsilon}{2}\sin t\ (0 \le t \le 2\pi)$，则 $\mathrm{d}x = -\varepsilon\sin t\,\mathrm{d}t,\ \mathrm{d}y = \frac{\varepsilon}{2}\cos t\,\mathrm{d}t$，代入得：

$$
\begin{aligned}
I &= \frac{1}{\varepsilon^2} \oint_{L_\varepsilon} y\,\mathrm{d}x - (x - 1)\,\mathrm{d}y \\
&= \frac{1}{\varepsilon^2} \int_0^{2\pi} \left[\left(\frac{\varepsilon}{2}\sin t\right)(-\varepsilon\sin t) - (\varepsilon\cos t)\left(\frac{\varepsilon}{2}\cos t\right)\right]\mathrm{d}t \\
&= \int_0^{2\pi} \left(-\frac{1}{2}\right)\mathrm{d}t = -\pi.
\end{aligned}
$$

**易错提醒**：脱去分母 $\varepsilon^2$ 后的分子 $\oint_{L_\varepsilon} y\,\mathrm{d}x - (x-1)\,\mathrm{d}y$ 内部已无任何奇点，在草稿纸上直接对小椭圆套一次面积公式 $-2 \times \left(\pi \cdot \varepsilon \cdot \frac{\varepsilon}{2}\right) / \varepsilon^2 = -\pi$，3 秒即可复核正负号与系数！

</details>

**思考与小练 3（路径无关反求未知函数与折线积分真题）**：设 $\varphi(y), \psi(y)$ 具有一阶连续导数，平面曲线积分 $I = \int_L 2\big[x\varphi(y) + \psi(y)\big]\mathrm{d}x + \big[x^2\psi(y) - 2x\varphi(y)\big]\mathrm{d}y$ 在全平面内与路径无关。(1) 若 $\varphi(0) = 0,\ \psi(0) = 1$，求 $\varphi(y)$ 与 $\psi(y)$；(2) 计算从 $O(0, 0)$ 到 $N\!\left(\pi, \frac{\pi}{2}\right)$ 的曲线积分 $I$。（2023 春期末真题第 七 题，提示：列出 $P_y \equiv Q_x$ 后按 $x$ 的不同幂次对比系数，立刻拆成常微分方程组！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：全平面 $\mathbb{R}^2$ 单连通，与路径无关当且仅当对一切 $(x, y) \in \mathbb{R}^2$ 恒有 $\frac{\partial P}{\partial y} = \frac{\partial Q}{\partial x}$！算完偏导整理成关于 $x$ 的一次多项式恒为零，令 $x$ 的系数和常数项分别等于 $0$，解简单的二阶常系数微分方程组，最后选最简单的折线 $(0,0) \to (\pi, 0) \to (\pi, \frac{\pi}{2})$ 算积分！

**完整解答**：

**第 1 步**，**利用 $P_y \equiv Q_x$ 建立微分方程组求 $\varphi(y), \psi(y)$**：
由 $P = 2x\varphi(y) + 2\psi(y),\ Q = x^2\psi(y) - 2x\varphi(y)$，在 $\mathbb{R}^2$ 内与路径无关等价于

$$
\frac{\partial P}{\partial y} = 2x\varphi'(y) + 2\psi'(y) \equiv 2x\psi(y) - 2\varphi(y) = \frac{\partial Q}{\partial x}, \quad \forall (x, y) \in \mathbb{R}^2.
$$

移项按 $x$ 整理得 $\big[\varphi'(y) - \psi(y)\big] x + \big[\psi'(y) + \varphi(y)\big] \equiv 0$。因对任意 $x \in \mathbb{R}$ 恒成立，系数必同时为零：

$$
\begin{cases} \varphi'(y) = \psi(y), \\ \psi'(y) = -\varphi(y). \end{cases}
$$

将第 1 式求导代入第 2 式得 $\varphi''(y) + \varphi(y) = 0$，通解为 $\varphi(y) = C_1 \cos y + C_2 \sin y$，从而 $\psi(y) = \varphi'(y) = -C_1 \sin y + C_2 \cos y$。
代入初值 $\varphi(0) = C_1 = 0$，$\psi(0) = C_2 = 1$，解得 **$\varphi(y) = \sin y,\ \psi(y) = \cos y$**。

**第 2 步**，**选直角折线路径计算 $I$**：
将 $\varphi, \psi$ 代回得 $I = \int_{(0,0)}^{(\pi, \pi/2)} (2x\sin y + 2\cos y)\,\mathrm{d}x + (x^2\cos y - 2x\sin y)\,\mathrm{d}y$。
由于积分与路径无关，选取折线 $O(0, 0) \xrightarrow{L_1: y=0} M(\pi, 0) \xrightarrow{L_2: x=\pi} N\!\left(\pi, \frac{\pi}{2}\right)$：

- 在 $L_1$ 上：$y = 0,\ \mathrm{d}y = 0,\ x: 0 \to \pi$，得 $\int_0^{\pi} (0 + 2)\,\mathrm{d}x = 2\pi$；
- 在 $L_2$ 上：$x = \pi,\ \mathrm{d}x = 0,\ y: 0 \to \frac{\pi}{2}$，得 $\int_0^{\pi/2} (\pi^2 \cos y - 2\pi \sin y)\,\mathrm{d}y = \big[\pi^2 \sin y + 2\pi \cos y\big]_0^{\pi/2} = \pi^2 - 2\pi$。

两段相加得 **$I = 2\pi + (\pi^2 - 2\pi) = \pi^2$**！（验算：原函数为 $U(x, y) = x^2\sin y + 2x\cos y$，代端点 $U(\pi, \frac{\pi}{2}) - U(0,0) = \pi^2$，完全一致。）

**易错提醒**：题目第 (1) 问若要求最终写成关于自变量 $x$ 的表达式 $\varphi(x), \psi(x)$，结题时顺手将字母换写为 $\varphi(x) = \sin x,\ \psi(x) = \cos x$，严格贴合设问记号！

</details>
