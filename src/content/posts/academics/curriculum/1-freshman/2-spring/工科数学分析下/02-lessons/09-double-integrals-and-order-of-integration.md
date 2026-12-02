---
title: "第 9 讲：二重积分、交换积分次序与对称性"
description: "从曲顶柱体体积直觉走向 X 型与 Y 型累次积分，练熟画图交换积分次序四步法，吃透奇偶对称、轮换对称秒杀技巧与含重积分函数方程。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

上册求曲边梯形面积时，我们把一维区间 $[a, b]$ 切成许多小段 $\Delta x_i$，用窄矩形面积 $f(\xi_i)\Delta x_i$ 求和取极限得到定积分 $\int_a^b f(x)\,\mathrm{d}x$。

现在维度升一级：地面上躺着一块有界闭区域 $D$，头顶罩着一张起伏的曲面 $z = f(x, y) \ge 0$，怎么算这块**曲顶柱体的体积**？顺理成章，拿纵横网格把地面区域 $D$ 剁成 $n$ 块小碎片 $\Delta\sigma_i$，每块碎片上立起一根高为 $f(\xi_i, \eta_i)$ 的细平顶柱子，把所有小柱子体积加起来令最大直径趋于 $0$，就进入了第 16 章——**重积分**的世界。

## 一、二重积分的几何直觉与积分中值定理

### 1. Riemann 和定义与核心性质

设 $f(x, y)$ 定义在有界闭区域 $D$ 上。将 $D$ 任意分割为 $n$ 个小闭区域 $\Delta\sigma_1, \dots, \Delta\sigma_n$（$\Delta\sigma_i$ 同时表示第 $i$ 块的面积），记最大小区域的直径为 $\lambda = \max_{1 \le i \le n} d(\Delta\sigma_i)$。若不论怎样分割及怎样在 $\Delta\sigma_i$ 上任取点 $(\xi_i, \eta_i)$，极限

$$
\lim_{\lambda \to 0} \sum_{i=1}^{n} f(\xi_i, \eta_i) \Delta\sigma_i = I
$$

恒存在，则称 $f$ 在 $D$ 上可积，记作 $\iint_D f(x, y)\,\mathrm{d}\sigma$ 或 $\iint_D f(x, y)\,\mathrm{d}x\mathrm{d}y$。

![把曲顶柱体分成许多底面积为 Δσi 的小柱体并求和](/images/academics/math-analysis-2/lessons/double-integral-columns.png)

有界闭区域上的**连续函数必可积**（甚至间断点只落在有限条光滑曲线上的有界函数也可积）。三条实战必用的基本性质：

1. **面积基准**：当被积函数恒为 $1$ 时，$\iint_D 1\,\mathrm{d}\sigma = \sigma(D)$（直接等于区域 $D$ 的面积！比如圆盘 $x^2+y^2 \le R^2$ 上积 $1$ 就是 $\pi R^2$，不用动笔算）。
2. **保序与估值**：若在 $D$ 上 $m \le f(x, y) \le M$，则 $m \cdot \sigma(D) \le \iint_D f\,\mathrm{d}\sigma \le M \cdot \sigma(D)$。
3. **二重积分中值定理（求极限神器！）**：若 $f(x, y)$ 在有界闭连通区域 $D$ 上连续，则至少存在一点 $(\xi, \eta) \in D$，使得

$$
\iint_D f(x, y)\,\mathrm{d}\sigma = f(\xi, \eta) \cdot \sigma(D).
$$

**考场秒杀缩域极限**：遇到 $\lim_{r \to 0^+} \frac{1}{\pi r^2} \iint_{x^2+y^2 \le r^2} f(x, y)\,\mathrm{d}x\mathrm{d}y$（其中 $f$ 连续），直接套中值定理化成 $\lim_{r \to 0^+} \frac{f(\xi_r, \eta_r) \cdot \pi r^2}{\pi r^2}$；当圆盘半径 $r \to 0^+$ 时，夹在圆盘里的 $(\xi_r, \eta_r)$ 必趋于 $(0, 0)$，由连续性直接写出答案 **$f(0, 0)$**！

---

## 二、化二重积分为累次积分与“交换积分次序”

定义里的二维网格没法直接求原函数，真正算数值靠的是“切吐司面包原理”（Fubini 定理）：先把立体沿一个方向切成一片片薄片，算出每片的截面面积，再把所有薄片沿垂直方向攒起来——把一个二重积分拆成**两次一元定积分**。

### 1. X 型区域（上下穿线）与 Y 型区域（左右穿线）

![竖直直线与 x 型区域边界至多相交两次的示意](/images/academics/math-analysis-2/lessons/x-simple-regions.png)

| 区域类型 | 几何穿线动作 | 不等式描述 | 累次积分公式（外层永远是常数限！） |
| --- | --- | --- | --- |
| **X 型区域** | 拿**竖直箭**自下而上穿过 $D$：从下边界 $y = \varphi_1(x)$ 射入，从上边界 $y = \varphi_2(x)$ 射出 | $a \le x \le b$，$\varphi_1(x) \le y \le \varphi_2(x)$ | $\displaystyle\int_a^b \mathrm{d}x \int_{\varphi_1(x)}^{\varphi_2(x)} f(x, y)\,\mathrm{d}y$（先积 $y$，视 $x$ 为常数） |
| **Y 型区域** | 拿**水平箭**自左向右穿过 $D$：从左边界 $x = \psi_1(y)$ 射入，从右边界 $x = \psi_2(y)$ 射出 | $c \le y \le d$，$\psi_1(y) \le x \le \psi_2(y)$ | $\displaystyle\int_c^d \mathrm{d}y \int_{\psi_1(y)}^{\psi_2(y)} f(x, y)\,\mathrm{d}x$（先积 $x$，视 $y$ 为常数） |

**绝对红线**：**外层积分的上下限必须是纯常数**，绝不允许残留任何变量 $x$ 或 $y$！内层积分的上下限只能含外层变量，积完内层代完上下限后，内层变量必须彻底消失。

### 2. 期末必考题型：为什么要画图交换积分次序

看这个积分：$\int_0^1 \mathrm{d}x \int_x^1 e^{y^2}\,\mathrm{d}y$。
内层让你求 $\int e^{y^2}\,\mathrm{d}y$（同类的著名“积不出原函数黑名单”还有 $\frac{\sin y}{y}$、$\cos(y^2)$、$\frac{1}{\ln y}$、$\sqrt{1+y^3}$）。直接算死路一条！
但只要交换积分次序变成**先对 $x$ 积、再对 $y$ 积**，内层 $\int_0^y e^{y^2}\,\mathrm{d}x$ 里 $e^{y^2}$ 只是常数，积完直接多吐出一个因子 $y$，变成 $y e^{y^2} = \frac{1}{2}(e^{y^2})'$，外层积分一秒钟凑微分秒杀！

**交换积分次序绝对零失误四步法**（严禁不画图凭感觉对调上下限！）：

1. **第 1 步（翻译不等式）**：将原累次积分完整还原为平面区域不等式组。例如 $\int_0^1 \mathrm{d}x \int_x^1 e^{y^2}\,\mathrm{d}y$ 对应 $\begin{cases} 0 \le x \le 1 \\ x \le y \le 1 \end{cases}$。
2. **第 2 步（画草图标交点）**：在直角坐标系画出四条边界线 $x=0, x=1, y=x, y=1$，涂黑围成的左上方直角三角形区域 $D$，标清三个顶点 $(0,0), (0,1), (1,1)$。
3. **第 3 步（定新外层常数范围）**：把区域往 $y$ 轴投影，读出最低点与最高点的纵坐标：$0 \le y \le 1$。
4. **第 4 步（穿水平箭定新内层边界，遇拐点必拆段！）**：在 $[0, 1]$ 内任取高度 $y$，从左往右射一枝水平箭——从左边界 $x = 0$ 射入，从斜线右边界 $x = y$ 射出！若在不同高度区间射入或射出的曲线换了人（比如左边界下半段是抛物线、上半段是直线），**必须在分界高度处拆成两个累次积分之和**！

按这四步立刻写出换序结果并算出数值：

$$
\int_0^1 \mathrm{d}x \int_x^1 e^{y^2}\,\mathrm{d}y = \int_0^1 \mathrm{d}y \int_0^y e^{y^2}\,\mathrm{d}x = \int_0^1 y e^{y^2}\,\mathrm{d}y = \frac{1}{2} e^{y^2}\Bigg|_0^1 = \frac{e - 1}{2}.
$$

---

## 三、对称性降维打击：偶倍奇零与轮换对称性

期末考卷里只要积分区域是圆、椭圆、正方形或关于 $y=x$ 对称的图形，而式子里塞满了吓人的奇次幂或指数分式，**出题人 100% 是在考对称性化简**！动笔硬算前先花 5 秒扫一眼下面两把快刀：

### 1. 区域奇偶对称性（偶倍奇零）

**核心口诀：区域关于哪根轴对称，就遮住那个字母，看另一个反号字母的奇偶性！**

- 若区域 $D$ **关于 $y$ 轴对称**（即 $(x, y) \in D \iff (-x, y) \in D$，**变号的是 $x$**！）：
  - 若 $f(-x, y) = -f(x, y)$（关于 $x$ 是奇函数，如 $x^3 \cos y$、$\sin x \cdot e^{y^2}$），则 **$\iint_D f(x, y)\,\mathrm{d}\sigma = 0$**；
  - 若 $f(-x, y) = f(x, y)$（关于 $x$ 是偶函数），则 $\iint_D f(x, y)\,\mathrm{d}\sigma = 2 \iint_{D_{x \ge 0}} f(x, y)\,\mathrm{d}\sigma$。
- 同理，若区域 $D$ **关于 $x$ 轴对称**（**变号的是 $y$**），就看 $f(x, -y)$ 关于 $y$ 的奇偶性！
- **避坑警告**：用奇函数消零前，**先检查区域对称性**！例如偏心圆 $x^2 + y^2 \le 2x$ 只关于 $x$ 轴对称、**不关于 $y$ 轴对称**！在它上面积 $\iint y^3\,\mathrm{d}\sigma = 0$ 合法，但积 $\iint x\,\mathrm{d}\sigma$ **绝不等于 $0$**！

### 2. 轮换对称性（关于直线 $y = x$ 对称）

若把区域 $D$ 的不等式里的 $x$ 和 $y$ 对调后区域保持原样（即 $D$ **关于直线 $y = x$ 对称**，例如 $x^2 + y^2 \le 2x + 2y$ 或第一象限圆盘），则积分结果跟字母叫 $x$ 还是叫 $y$ 毫无关系，对调被积函数里的 $x, y$ 积分值不变，且等于两者取平均：

$$
\iint_D f(x, y)\,\mathrm{d}x\mathrm{d}y = \iint_D f(y, x)\,\mathrm{d}x\mathrm{d}y = \frac{1}{2} \iint_D \big[f(x, y) + f(y, x)\big]\,\mathrm{d}x\mathrm{d}y!
$$

立刻拿 **2025 春期末选择题第 3 题**感受什么叫一剑封喉：
设 $D = \{(x, y) \mid x^2 + y^2 \le 2x + 2y\}$，求 $I = \iint_D \frac{e^{x^2}}{e^{x^2} + e^{y^2}}\,\mathrm{d}x\mathrm{d}y$。

- 检查区域：$x^2 + y^2 \le 2x + 2y \iff (x - 1)^2 + (y - 1)^2 \le 2$，圆心在 $(1, 1)$、半径为 $\sqrt{2}$ 的圆盘，完美关于直线 $y = x$ 对称！
- 套轮换对称取平均：

$$
I = \frac{1}{2} \iint_D \left(\frac{e^{x^2}}{e^{x^2} + e^{y^2}} + \frac{e^{y^2}}{e^{y^2} + e^{x^2}}\right)\mathrm{d}x\mathrm{d}y = \frac{1}{2} \iint_D 1\,\mathrm{d}x\mathrm{d}y = \frac{1}{2} \cdot \pi (\sqrt{2})^2 = \pi!
$$

原本根本积不出来的 $e^{x^2}$ 分式，分子分母一加瞬间约成常数 $1$，十秒选出正确答案 $\pi$！

---

**思考与小练 1（两块拼接区域交换积分次序合并计算真题）**：通过改变积分次序计算累次积分 $I = \int_0^1 \mathrm{d}y \int_{y/2}^{y} e^{x^2}\,\mathrm{d}x + \int_1^2 \mathrm{d}y \int_{y/2}^{1} e^{x^2}\,\mathrm{d}x$。（北航期末复习重点第二类第 2 题原题，提示：把两块子区域画在同一张图上，合并后竖直穿线只需要算一次！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：原式内层 $\int e^{x^2}\,\mathrm{d}x$ 没有初等原函数，按原顺序根本算不出来。分别画出两块 Y 型子区域 $D_1, D_2$，你会发现它们在高度 $y = 1$ 处严丝合缝拼成一个单块 X 型大三角形 $D$，改为先积 $y$ 后积 $x$ 瞬间吐出因子 $x$ 凑成微分！

**完整解答**：

**第 1 步**，**还原并拼接平面区域**：

- 第一块 $D_1 = \{(x, y) \mid 0 \le y \le 1,\ \frac{y}{2} \le x \le y\}$，位于直线 $y = x$ 与 $y = 2x$ 之间（高度 $0 \le y \le 1$）；
- 第二块 $D_2 = \{(x, y) \mid 1 \le y \le 2,\ \frac{y}{2} \le x \le 1\}$，位于直线 $y = 2x$ 与竖直线 $x = 1$ 之间（高度 $1 \le y \le 2$）。

在平面上拼合 $D = D_1 \cup D_2$，恰好是由下边界 $y = x$、上边界 $y = 2x$ 与右边界 $x = 1$ 围成的单个 X 型三角形（顶点为 $(0,0), (1,1), (1,2)$）！

**第 2 步**，**改写为 X 型累次积分并计算**：
投影范围 $0 \le x \le 1$，固定 $x$ 自下而上穿线，从 $y = x$ 射入，从 $y = 2x$ 射出：

$$
\begin{aligned}
I &= \iint_D e^{x^2}\,\mathrm{d}x\mathrm{d}y = \int_0^1 \mathrm{d}x \int_{x}^{2x} e^{x^2}\,\mathrm{d}y = \int_0^1 (2x - x) e^{x^2}\,\mathrm{d}x \\
&= \int_0^1 x e^{x^2}\,\mathrm{d}x = \frac{1}{2} e^{x^2}\Bigg|_0^1 = \frac{e - 1}{2}.
\end{aligned}
$$

**易错提醒**：为什么原题非要拆成两段？因为水平穿线时，右边界在 $y = 1$ 下方是斜线 $x = y$，在 $y = 1$ 上方变成了竖直线 $x = 1$；而换成竖直穿线后，上下边界从头到尾都是 $y = x$ 和 $y = 2x$，合二为一还顺手消掉了积不出来的 $e^{x^2}$！

</details>

**思考与小练 2（含二重积分定值的函数方程真题）**：设二元函数 $f(x, y)$ 在平面上连续，且满足方程 $f(x, y) = xy - \iint_D f(x, y)\,\mathrm{d}x\mathrm{d}y$，其中区域 $D$ 由 $y = 0$、$x = 1$ 及抛物线 $y = x^2$ 围成，求函数 $f(x, y)$ 的表达式。（2025 春期末真题第 二.2 题，提示：定区域上的二重积分算出来是一个实常数！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：不管 $f(x, y)$ 长什么样，它在固定区域 $D$ 上的二重积分 $\iint_D f(x, y)\,\mathrm{d}x\mathrm{d}y$ 只是一个**实常数 $C$**！令 $C = \iint_D f(x, y)\,\mathrm{d}x\mathrm{d}y$，则 $f(x, y) = xy - C$。把 $f(x, y) = xy - C$ 代回 $C$ 的定义式，在区域 $D$ 上两边同时积分，解一元一次方程求出 $C$！

**完整解答**：

**第 1 步**，**设积分定值为常数 $C$**：令 $C = \iint_D f(x, y)\,\mathrm{d}x\mathrm{d}y$，则原方程化为

$$
f(x, y) = xy - C.
$$

**第 2 步**，**两边在区域 $D$ 上取二重积分建立关于 $C$ 的方程**：
区域 $D$ 为 X 型区域：$\{(x, y) \mid 0 \le x \le 1,\ 0 \le y \le x^2\}$。将 $f(x, y) = xy - C$ 在 $D$ 上积分：

$$
C = \iint_D (xy - C)\,\mathrm{d}x\mathrm{d}y = \iint_D xy\,\mathrm{d}x\mathrm{d}y - C \iint_D 1\,\mathrm{d}x\mathrm{d}y.
$$

**第 3 步**，**分别计算两个基础积分**：

- $\iint_D xy\,\mathrm{d}x\mathrm{d}y = \int_0^1 x\,\mathrm{d}x \int_0^{x^2} y\,\mathrm{d}y = \int_0^1 x \cdot \frac{x^4}{2}\,\mathrm{d}x = \frac{1}{12}$；
- $\iint_D 1\,\mathrm{d}x\mathrm{d}y = \int_0^1 x^2\,\mathrm{d}x = \frac{1}{3}$。

**第 4 步**，**解出 $C$ 并代回**：

$$
C = \frac{1}{12} - \frac{1}{3} C \implies \frac{4}{3} C = \frac{1}{12} \implies C = \frac{1}{16}.
$$

因此所求函数为 **$f(x, y) = xy - \frac{1}{16}$**。

**易错提醒**：对常数 $C$ 在区域 $D$ 上做二重积分，结果是 **$C \cdot \sigma(D) = \frac{1}{3}C$**，千万别漏乘区域面积写成 $C = \frac{1}{12} - C$！

</details>

**思考与小练 3（奇偶对称误区辨析与斜切半圆积分）**：设 $D = \{(x, y) \mid x^2 + y^2 \le 1,\ x + y \ge 0\}$，计算二重积分 $I = \iint_D \left(x^2 + y^3 + x\right)\mathrm{d}x\mathrm{d}y$。（提示：画出过原点的斜线 $x + y = 0$ 切出来的右上方半圆盘，先看清它到底关于哪条线对称！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：区域 $D$ 是单位圆盘位于直线 $y = -x$ 右上方的半个圆盘！它既不关于 $x$ 轴对称，也不关于 $y$ 轴对称，所以**绝对不能把奇次项 $y^3$ 和 $x$ 直接划掉写 $0$**！但它完美**关于直线 $y = x$ 对称**，对 $x^2$ 可用轮换对称性秒算，对 $y^3 + x$ 转极坐标 $\theta \in [-\frac{\pi}{4}, \frac{3\pi}{4}]$ 直接积出。

**完整解答**：

**第 1 步**，**利用关于 $y = x$ 的轮换对称性算第一项**：
将 $D$ 中 $x, y$ 互换，不等式 $x^2+y^2 \le 1$ 与 $x+y \ge 0$ 不变，故 $\iint_D x^2\,\mathrm{d}\sigma = \frac{1}{2}\iint_D (x^2 + y^2)\,\mathrm{d}\sigma$。又 $D$ 是半个单位圆盘，该径向积分恰为整圆积分的一半：

$$
\iint_D x^2\,\mathrm{d}\sigma = \frac{1}{2} \cdot \frac{1}{2} \int_0^{2\pi}\mathrm{d}\theta \int_0^1 r^3\,\mathrm{d}r = \frac{1}{4} \cdot 2\pi \cdot \frac{1}{4} = \frac{\pi}{8}.
$$

**第 2 步**，**极坐标计算其余两项**：在极坐标下 $D = \{(r, \theta) \mid 0 \le r \le 1,\ -\frac{\pi}{4} \le \theta \le \frac{3\pi}{4}\}$：

- $\iint_D x\,\mathrm{d}\sigma = \int_{-\pi/4}^{3\pi/4} \cos\theta\,\mathrm{d}\theta \int_0^1 r^2\,\mathrm{d}r = \frac{1}{3}\big[\sin\theta\big]_{-\pi/4}^{3\pi/4} = \frac{1}{3}\left(\frac{\sqrt{2}}{2} + \frac{\sqrt{2}}{2}\right) = \frac{\sqrt{2}}{3}$；
- $\iint_D y^3\,\mathrm{d}\sigma = \int_{-\pi/4}^{3\pi/4} (1 - \cos^2\theta)\sin\theta\,\mathrm{d}\theta \int_0^1 r^4\,\mathrm{d}r = \frac{1}{5}\left[-\cos\theta + \frac{\cos^3\theta}{3}\right]_{-\pi/4}^{3\pi/4} = \frac{1}{5}\left(\sqrt{2} - \frac{\sqrt{2}}{6}\right) = \frac{\sqrt{2}}{6}$。

**第 3 步**，**求和得最终结果**：

$$
I = \frac{\pi}{8} + \frac{\sqrt{2}}{6} + \frac{\sqrt{2}}{3} = \frac{\pi}{8} + \frac{\sqrt{2}}{2}.
$$

**易错提醒**：用“奇函数积分为零”之前，先拿铅笔把区域翻折一下看看重不重合——斜切半圆在第一象限完好无损，$x$ 和 $y$ 在右上方主体为正，积分必然大于 $0$！

</details>
