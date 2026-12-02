---
title: "第 10 讲：重积分换元、雅可比行列式与三重积分"
description: "讲清换元雅可比行列式的面积体积拉伸本质，系统掌握二重极坐标、三重积分先一后二与先二后一，以及柱坐标 r 与球坐标 r²sinφ 的微元推导。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

在一元定积分换元 $x = \varphi(t)$ 里，微元 $\mathrm{d}x$ 换成了 $\varphi'(t)\,\mathrm{d}t$，前面的 $|
arphi'(t)|$ 衡量了一维小线段被拉伸或压缩的倍率。

到了二维和三维重积分，如果你把圆盘或球体区域换成了极坐标 $(r, \theta)$ 或球坐标 $(r, \varphi, \theta)$，却只把被积函数里的 $x, y, z$ 替换掉，直接把 $\mathrm{d}x\mathrm{d}y$ 抄成 $\mathrm{d}r\mathrm{d}\theta$，整道题会瞬间归零——因为你漏掉了网格变形时的**面积/体积伸缩率（雅可比行列式的绝对值）**。期末考前最值得在手背上默念三遍的口诀只有三句话：**极坐标乘 $r$，柱坐标乘 $r$，球坐标乘 $r^2\sin\varphi$！** 这一讲我们就把它们从哪儿来的、上下限怎么定彻底掰扯清楚。

## 一、二重积分换元法：雅可比行列式与极坐标

### 1. 为什么换元必须乘雅可比行列式的绝对值

设一一光滑变换 $x = x(u, v),\ y = y(u, v)$ 将 $uv$ 平面上的小矩形 $[u, u+\mathrm{d}u] \times [v, v+\mathrm{d}v]$ 映射到 $xy$ 平面上的一块曲边小四边形。

用第 6 讲的全微分做局部线性化：

- 当 $v$ 固定、$u$ 增加 $\mathrm{d}u$ 时，点沿着向量 $\mathbf{a} = (x_u\,\mathrm{d}u,\ y_u\,\mathrm{d}u)$ 移动；
- 当 $u$ 固定、$v$ 增加 $\mathrm{d}v$ 时，点沿着向量 $\mathbf{b} = (x_v\,\mathrm{d}v,\ y_v\,\mathrm{d}v)$ 移动。

在平面上，由 $\mathbf{a}$ 和 $\mathbf{b}$ 张成的小平行四边形面积等于它们叉积的模（即二阶行列式的绝对值）：

$$
\mathrm{d}\sigma = \lVert \mathbf{a} \times \mathbf{b} \rVert = \left\lvert \det \begin{pmatrix} x_u & x_v \\ y_u & y_v \end{pmatrix} \right\rvert \mathrm{d}u\mathrm{d}v = \left\lvert \frac{\partial(x, y)}{\partial(u, v)} \right\rvert \mathrm{d}u\mathrm{d}v!
$$

（注意外面是**绝对值**，因为面积永远非负，即便变换把左右手系翻转使行列式为负，面积微元依然取正！）由此得到**二重积分一般换元公式**：

$$
\iint_D f(x, y)\,\mathrm{d}x\mathrm{d}y = \iint_{\Delta} f\big(x(u,v), y(u,v)\big) \left\lvert \frac{\partial(x, y)}{\partial(u, v)} \right\rvert \mathrm{d}u\mathrm{d}v.
$$

**倒数技巧**：如果题目给的边界是平行线簇 $u = x + 2y \in [1, 3],\ v = 2x - y \in [0, 2]$，反解 $x(u, v), y(u, v)$ 太麻烦，直接利用逆映射雅可比互为倒数：$\left\lvert \frac{\partial(x,y)}{\partial(u,v)} \right\rvert = \frac{1}{\left\lvert \frac{\partial(u,v)}{\partial(x,y)} \right\rvert} = \frac{1}{\lvert 1\cdot(-1) - 2\cdot 2 \rvert} = \frac{1}{5}$，三秒钟搞定伸缩率！

### 2. 极坐标与广义极坐标：三大标准圆域模板

令 $x = r\cos\theta,\ y = r\sin\theta$，算雅可比行列式 $\det\begin{pmatrix} \cos\theta & -r\sin\theta \\ \sin\theta & r\cos\theta \end{pmatrix} = r(\cos^2\theta + \sin^2\theta) = r$（几何上更好懂：扇形圆环块的弧长是 $r\,\mathrm{d}\theta$，径向厚是 $\mathrm{d}r$，相乘面积就是 **$r\,\mathrm{d}r\mathrm{d}\theta$**！）。

考场上 95% 的极坐标区域逃不出下面三种标准圆（从原点射出射线定 $r$ 的进出边界）：

| 圆盘方程与几何位置 | 极坐标下 $\theta$ 的扫角范围 | 射线穿出的 $r(\theta)$ 范围 | 累次积分标准式 |
| --- | --- | --- | --- |
| **圆心在原点** $x^2 + y^2 \le R^2$ | $0 \le \theta \le 2\pi$ | $0 \le r \le R$ | $\displaystyle\int_0^{2\pi}\mathrm{d}\theta \int_0^R f(r\cos\theta, r\sin\theta)\,r\,\mathrm{d}r$ |
| **偏心在 $x$ 轴** $x^2 + y^2 \le 2ax\ (a>0)$ | **$-\dfrac{\pi}{2} \le \theta \le \dfrac{\pi}{2}$**（圆切 $y$ 轴于原点，全在右半平面！） | $0 \le r \le 2a\cos\theta$ | $\displaystyle\int_{-\pi/2}^{\pi/2}\mathrm{d}\theta \int_0^{2a\cos\theta} f(r\cos\theta, r\sin\theta)\,r\,\mathrm{d}r$ |
| **偏心在 $y$ 轴** $x^2 + y^2 \le 2ay\ (a>0)$ | **$0 \le \theta \le \pi$**（圆切 $x$ 轴于原点，全在上半平面！） | $0 \le r \le 2a\sin\theta$ | $\displaystyle\int_0^{\pi}\mathrm{d}\theta \int_0^{2a\sin\theta} f(r\cos\theta, r\sin\theta)\,r\,\mathrm{d}r$ |

若是**椭圆盘** $\frac{x^2}{a^2} + \frac{y^2}{b^2} \le 1$，直接用**广义极坐标** $x = a r\cos\theta,\ y = b r\sin\theta$（$0 \le \theta \le 2\pi,\ 0 \le r \le 1$），雅可比因子变成 **$ab r$**！

---

## 二、三重积分直角坐标计算：先一后二 vs 先二后一

三重积分 $\iiint_\Omega f(x, y, z)\,\mathrm{d}x\mathrm{d}y\mathrm{d}z$ 把三维立体 $\Omega$ 切成小块 $\Delta V_i$ 累加（当 $f$ 为体密度时就是物体总质量，$f \equiv 1$ 时就是立体体积）。把它拆成定积分有两条截然不同的路线，选对路线能省掉 80% 的计算量：

### 1. 先一后二法（投影穿线法——常规通用主力）

把立体 $\Omega$ 往地面 $xy$ 平面做正投影得到平面区域 $D_{xy}$；然后在 $D_{xy}$ 内任取一点 $(x, y)$，拿一根竖直长针自下而上刺穿立体 $\Omega$，从下底面 $z = z_1(x, y)$ 刺入，从上顶面 $z = z_2(x, y)$ 刺出：

$$
\iiint_\Omega f(x, y, z)\,\mathrm{d}V = \iint_{D_{xy}} \mathrm{d}x\mathrm{d}y \int_{z_1(x, y)}^{z_2(x, y)} f(x, y, z)\,\mathrm{d}z.
$$

**适用特征**：上下顶底面方程简单，且投影域 $D_{xy}$ 是圆或三角形（内层积完 $z$ 后，外层二重积分可顺手无缝切换成极坐标！）。

### 2. 先二后一法（水平切片法——专治旋转体与单变量被积函数！）

想象拿一把锋利的水平刀，在高度 $z \in [c, d]$ 处把土豆 $\Omega$ 横切成一片片水平截面 $D_z$：

$$
\iiint_\Omega f(x, y, z)\,\mathrm{d}V = \int_c^d \mathrm{d}z \iint_{D_z} f(x, y, z)\,\mathrm{d}x\mathrm{d}y.
$$

**看到两个信号立刻无脑选“先二后一”**：

1. **被积函数只含单个变量 $z$**（如 $\iiint_\Omega z^2 e^z\,\mathrm{d}V$），且水平截面 $D_z$ 是圆或椭圆（面积 $S(z)$ 一眼能写出来，比如抛物面 $x^2 + y^2 \le z$ 的截面圆面积就是 $\pi z$）！把 $f(z)$ 提到内层二重积分外面，三重积分**一秒退化成单重定积分** $\int_c^d f(z) S(z)\,\mathrm{d}z$！
2. 椭球体 $\frac{x^2}{a^2} + \frac{y^2}{b^2} + \frac{z^2}{c^2} \le 1$ 切片面积 $S(z) = \pi ab\left(1 - \frac{z^2}{c^2}\right)$。

---

## 三、柱面坐标与球面坐标：彻底看懂 $r$ 与 $r^2\sin\varphi$

### 1. 柱面坐标（极坐标 $+$ 原样保留高度 $z$）

令 $\begin{cases} x = r\cos\theta \\ y = r\sin\theta \\ z = z \end{cases}$（实质上就是“先一后二法”在外层 $D_{xy}$ 用极坐标！），体积微元就是底面扇形环面积 $r\,\mathrm{d}r\mathrm{d}\theta$ 乘高 $\mathrm{d}z$：

$$
\mathrm{d}V = r\,\mathrm{d}r\,\mathrm{d}\theta\,\mathrm{d}z.
$$

**最配地形**：圆柱面 $x^2 + y^2 = R^2$（即 $r = R$）、旋转抛物面 $z = x^2 + y^2$（即 $z = r^2$）、圆锥面 $z = \sqrt{x^2 + y^2}$（即 $z = r$）围成的立体！

### 2. 球面坐标（三维立体径向对称终极杀器）

对空间一点 $P(x, y, z)$，引入三个球坐标 $(r, \varphi, \theta)$：

- **$r = \sqrt{x^2 + y^2 + z^2} \in [0, +\infty)$**：点 $P$ 到原点 $O$ 的直线距离；
- **$\varphi \in [0, \pi]$（天顶角/极角）**：射线 $OP$ 与 **$z$ 轴正半轴**的夹角！（注意北极点 $\varphi = 0$，赤道平面 $z=0$ 是 $\varphi = \frac{\pi}{2}$，南极点是 $\varphi = \pi$，**绝不是到 $2\pi$**！）；
- **$\theta \in [0, 2\pi]$（方位角）**：$OP$ 在 $xy$ 平面上的投影长度为 **$r\sin\varphi$**，该投影射线与 $x$ 轴正半轴的夹角为 $\theta$。

由此一眼读出直角坐标变换式：先投影到 $z$ 轴得 $z = r\cos\varphi$，投影到地面得水平半径 $\rho = r\sin\varphi$，再按极坐标拆成 $x, y$：

$$
\begin{cases} x = r\sin\varphi\cos\theta, \\ y = r\sin\varphi\sin\theta, \\ z = r\cos\varphi. \end{cases}
$$

**几何拆解体积微元 $\mathrm{d}V = r^2\sin\varphi\,\mathrm{d}r\,\mathrm{d}\varphi\,\mathrm{d}\theta$**：
当 $r, \varphi, \theta$ 各自微小增加 $\mathrm{d}r, \mathrm{d}\varphi, \mathrm{d}\theta$ 时，在空间切出一块近似长方体的“小曲边砖块”，三条互相垂直的棱长分别是：

1. 径向外推厚度：**$\mathrm{d}r$**；
2. 沿经线（半径为 $r$ 的大圆）南北摆动弧长：**$r\,\mathrm{d}\varphi$**；
3. 沿纬线圈（注意该纬度圈绕 $z$ 轴转动的水平半径是 **$r\sin\varphi$** 而不是 $r$！）东西旋转弧长：**$r\sin\varphi\,\mathrm{d}\theta$**。

三条棱长相乘，体积微元水落石出：

$$
\mathrm{d}V = (\mathrm{d}r) \cdot (r\,\mathrm{d}\varphi) \cdot (r\sin\varphi\,\mathrm{d}\theta) = r^2\sin\varphi\,\mathrm{d}r\,\mathrm{d}\varphi\,\mathrm{d}\theta!
$$

**考场必背球坐标三大常见边界翻译表**：

- 球心在原点 $x^2 + y^2 + z^2 = R^2 \iff r = R$；
- 球心在 $(0, 0, R)$ 的偏心球 $x^2 + y^2 + z^2 = 2Rz \iff r^2 = 2Rr\cos\varphi \iff r = 2R\cos\varphi$（全部位于上半空间，故 $0 \le \varphi \le \frac{\pi}{2}$！）；
- 开口朝上的圆锥面 $z = \sqrt{x^2 + y^2} \iff r\cos\varphi = r\sin\varphi \iff \varphi = \frac{\pi}{4}$（若是 $z = \sqrt{3(x^2+y^2)}$，则 $\cot\varphi = \sqrt{3} \iff \varphi = \frac{\pi}{6}$，冰淇淋甜筒区域就是 $0 \le \varphi \le \frac{\pi}{6}$！）。

---

**思考与小练 1（极坐标转直角坐标并交换次序真题）**：设函数 $f(x, y)$ 连续，将极坐标累次积分 $I = \int_0^{\pi/4} \mathrm{d}\theta \int_0^{2\sin\theta} f(r\cos\theta, r\sin\theta)\,r\,\mathrm{d}r$ 化为直角坐标系下先对 $y$ 积分、后对 $x$ 积分的累次积分。（2025 春期末真题选择题第 2 题，提示：先认出 $r = 2\sin\theta$ 是哪个偏心圆！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：两边同乘 $r$，把上界 $r = 2\sin\theta$ 还原成直角坐标方程 $r^2 = 2r\sin\theta \iff x^2 + y^2 = 2y \iff x^2 + (y - 1)^2 = 1$！再画出射线 $\theta = 0$（$x$ 轴正半轴）和 $\theta = \frac{\pi}{4}$（直线 $y = x$），看清围住的是圆外还是圆内哪一块月牙形！

**完整解答**：

**第 1 步**，**还原积分区域 $D$ 并画图**：

- $\theta$ 从 $0$ 到 $\frac{\pi}{4}$，夹在射线 $y = 0\ (x \ge 0)$ 与直线 $y = x\ (x \ge 0)$ 之间；
- $r$ 从 $0$ 到 $2\sin\theta$，即满足 $x^2 + y^2 \le 2y \iff x^2 + (y - 1)^2 \le 1$（圆心在 $(0, 1)$、半径为 $1$ 的圆盘内部）。

联立直线 $y = x$ 与圆周 $x^2 + y^2 = 2y$，解得交点为原点 $(0, 0)$ 与 **$(1, 1)$**。
注意在 $[0, 1]$ 上，圆的下半弧方程由 $(y - 1)^2 = 1 - x^2$（取下半圆 $y \le 1$）解得 **$y = 1 - \sqrt{1 - x^2}$**！圆心 $(0,1)$ 在直线 $y=x$ 上方，圆弧在原点切 $x$ 轴，因此在 $0 \le x \le 1$ 内，圆盘内部夹在下半圆弧 $y = 1 - \sqrt{1 - x^2}$ **上方**、直线 $y = x$ **下方**！

**第 2 步**，**写出 X 型累次积分**：
投影范围 $0 \le x \le 1$，竖直穿线从下边界 $y = 1 - \sqrt{1 - x^2}$ 射入，从上边界 $y = x$ 射出（注意 $r\,\mathrm{d}r\mathrm{d}\theta$ 整体还原为 $\mathrm{d}x\mathrm{d}y$，不再保留 $r$）：

$$
I = \int_0^1 \mathrm{d}x \int_{1 - \sqrt{1 - x^2}}^{x} f(x, y)\,\mathrm{d}y \quad (\text{选 A}).
$$

**易错提醒**：最容易栽跟头的地方是把区域看反成 $0 \le y \le 1 - \sqrt{1-x^2}$（选项 B）！拿特殊角度 $\theta = \frac{\pi}{6}$ 验一下：$r$ 从 $0$ 到 $1$，贴近原点出发沿着斜线撞上圆弧才停，所以区域在圆弧**内侧（上方）**，绝不在圆弧与 $x$ 轴之间的外部空隙里！

</details>

**思考与小练 2（三重积分球壳区域与奇偶对称综合真题）**：
(1) 设球体 $\Omega: x^2 + y^2 + z^2 \le 1$，不作硬算直接比较 $I_1 = \iiint_\Omega x\sin(x^2 + 2y^2 + 3z^2)\,\mathrm{d}V$、$I_2 = \iiint_\Omega (xyz + e^{y^2})\,\mathrm{d}V$、$I_3 = \iiint_\Omega \ln(x^2 + y^2 + z^2)\,\mathrm{d}V$ 的大小（2025 春期末选择题第 1 题）；
(2) 计算球壳区域 $\Omega_0: \pi^2 \le x^2 + y^2 + z^2 \le 4\pi^2$ 上的三重积分 $J = \iiint_{\Omega_0} \frac{\cos\sqrt{x^2 + y^2 + z^2}}{x^2 + y^2 + z^2}\,\mathrm{d}x\mathrm{d}y\mathrm{d}z$（2023 春期末第 二.3 题）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：(1) 单位球关于三个坐标面全都对称！先用奇偶对称性砍掉奇项，再看剩下被积函数在单位球内部的正负号（$0 < r^2 < 1$ 时对数是正是负？），一眼排定座次！(2) 同心球壳配被积函数全由 $r = \sqrt{x^2+y^2+z^2}$ 构成，换球坐标后分母的 $r^2$ 正好跟体积微元里的 $r^2$ 完美对消！

**完整解答**：

**(1) 奇偶对称加符号判定**：

- $\Omega$ 关于 $yz$ 平面对称，被积函数 $x\sin(x^2+2y^2+3z^2)$ 关于 $x$ 是奇函数，故 **$I_1 = 0$**；
- 在 $I_2$ 中，$xyz$ 关于 $x$ 是奇函数积分为 $0$，而 $e^{y^2} \ge 1 > 0$，故 **$I_2 = \iiint_\Omega e^{y^2}\,\mathrm{d}V > 0$**；
- 在单位球内部 $0 < x^2 + y^2 + z^2 < 1$，恒有 $\ln(x^2 + y^2 + z^2) < 0$，故 **$I_3 < 0$**（注：原点虽为瑕点，但球坐标下 $\int_0^1 r^2 \ln(r^2)\,\mathrm{d}r$ 收敛且为负值）。

大小关系为 **$I_3 < I_1 < I_2$**（选 C）。

**(2) 球面坐标秒杀球壳积分**：
球壳 $\Omega_0$ 在球坐标下表示为 $\pi \le r \le 2\pi,\ 0 \le \varphi \le \pi,\ 0 \le \theta \le 2\pi$。代入 $\mathrm{d}V = r^2\sin\varphi\,\mathrm{d}r\mathrm{d}\varphi\mathrm{d}\theta$，三个变量上下限均为常数，直接拆成三个定积分相乘：

$$
\begin{aligned}
J &= \int_0^{2\pi} \mathrm{d}\theta \int_0^{\pi} \sin\varphi\,\mathrm{d}\varphi \int_{\pi}^{2\pi} \frac{\cos r}{r^2} \cdot r^2\,\mathrm{d}r \\
&= 2\pi \cdot \big[-\cos\varphi\big]_0^{\pi} \cdot \big[\sin r\big]_{\pi}^{2\pi} = 2\pi \cdot 2 \cdot (0 - 0) = 0.
\end{aligned}
$$

**易错提醒**：全包球壳的角度积分因子 $\int_0^{2\pi}\mathrm{d}\theta \int_0^\pi \sin\varphi\,\mathrm{d}\varphi = 2\pi \times 2 = 4\pi$（正好是单位球表面积！上半球 $\varphi \in [0, \frac{\pi}{2}]$ 则是 $2\pi \times 1 = 2\pi$），熟记这个常数能让你在考场上快人一步！

</details>

**思考与小练 3（球坐标化三重积分为变上限积分求极限真题）**：已知函数 $f(x)$ 在 $[0, 1]$ 上可导，且 $f(0) = 0,\ f'(0) = 1$。设 $\Omega$ 是上半球面 $z = \sqrt{t^2 - x^2 - y^2}\ (z \ge 0, t > 0)$ 与 $xy$ 平面所围成的区域，求极限 $\lim_{t \to 0^+} \frac{1}{t^4} \iiint_\Omega f\!\left(\sqrt{x^2 + y^2 + z^2}\right)\mathrm{d}x\mathrm{d}y\mathrm{d}z$。（2025 春期末真题第 二.5 题，2022 春期末第 一.5 题同款母题！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：被积函数含抽象函数 $f(\sqrt{x^2+y^2+z^2}) = f(r)$，千万别对着三重积分傻眼——先用球坐标把三重积分算成关于 $t$ 的一元变上限积分 $2\pi \int_0^t r^2 f(r)\,\mathrm{d}r$！瞬间变回上册最熟悉的变上限积分洛必达 + 导数定义题（注意题目只给了在 $0$ 一点可导、没说导函数连续，最后一步必须用导数定义 $\frac{f(t)-f(0)}{t} \to f'(0)$，不能对 $f(t)$ 再洛必达！）。

**完整解答**：

**第 1 步**，**用球面坐标降维化为变上限积分**：
上半球区域 $\Omega$ 在球坐标下为 $0 \le r \le t,\ 0 \le \varphi \le \frac{\pi}{2},\ 0 \le \theta \le 2\pi$。于是

$$
\iiint_\Omega f\!\left(\sqrt{x^2+y^2+z^2}\right)\mathrm{d}V = \int_0^{2\pi}\mathrm{d}\theta \int_0^{\pi/2}\sin\varphi\,\mathrm{d}\varphi \int_0^t f(r) r^2\,\mathrm{d}r = 2\pi \int_0^t r^2 f(r)\,\mathrm{d}r.
$$

**第 2 步**，**应用一次洛必达法则接导数定义求极限**：
因 $f$ 在 $[0, 1]$ 上可导必连续，故变上限积分可导。对 $\frac{0}{0}$ 型极限用一次洛必达法则：

$$
\begin{aligned}
\lim_{t \to 0^+} \frac{2\pi \int_0^t r^2 f(r)\,\mathrm{d}r}{t^4} &= \lim_{t \to 0^+} \frac{2\pi t^2 f(t)}{4 t^3} = \frac{\pi}{2} \lim_{t \to 0^+} \frac{f(t) - f(0)}{t} \\
&= \frac{\pi}{2} f'(0) = \frac{\pi}{2}.
\end{aligned}
$$

**易错提醒**：最后一步 $\lim_{t\to 0^+} \frac{f(t)}{t}$ **严禁再写等于 $\lim_{t\to 0^+} f'(t)$**！因为题面只说“$f(x)$ 在 $[0,1]$ 上可导”，没给“$f'(x)$ 在 $0$ 处连续”（导函数可能有振荡间断），直接套 $f(0)=0$ 的导数定义才是满分标准写法！

</details>
