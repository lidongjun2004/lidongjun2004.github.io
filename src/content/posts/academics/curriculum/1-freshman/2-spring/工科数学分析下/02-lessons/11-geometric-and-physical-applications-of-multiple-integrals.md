---
title: "第 11 讲：重积分的几何与物理应用"
description: "以微元法一统曲面面积、质心形心、转动惯量与万有引力计算，厘清转动惯量到轴距离平方与引力矢量方向的常考误区。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

很多同学复习到第 16.4 节“重积分的应用”时，看着满页的曲面面积、质心、转动惯量、万有引力公式头皮发麻，总怕考场上背串下标。

其实整节没有一个公式需要死记硬背。它们全都遵循同一个两步动作——**微元法**：先在空间切出一小块位置在 $(x, y, z)$、体积为 $\mathrm{d}V$（或面积为 $\mathrm{d}\sigma$）的小微元，把它当成一个集中在该点的**质点 $\mathrm{d}m = \rho(x, y, z)\,\mathrm{d}V$**，写出这一个质点对目标几何/物理量的贡献，最后套上积分号全区域求和。

## 一、几何应用：空间曲面的面积 $\Delta S$

平面区域面积 $\sigma(D) = \iint_D 1\,\mathrm{d}x\mathrm{d}y$ 与空间立体体积 $V(\Omega) = \iiint_\Omega 1\,\mathrm{d}x\mathrm{d}y\mathrm{d}z$ 在前两讲已经熟透了。这里真正的新问题是：**一张在三维空间里弯曲倾斜的曲面 $\Sigma: z = f(x, y)\ ((x, y) \in D_{xy})$，它的真实表面积怎么算？**

### 1. 切平面倾角投影放大推导

不能直接拿水平投影面积 $\Delta\sigma_i$ 当曲面片面积 $\Delta S_i$——就像斜屋顶的瓦片面积一定比房屋占地面积大！大多少倍呢？

在曲面片上取一点作**切平面**，切平面小片面积 $\Delta A_i$ 在水平面 $xy$ 上的投影是 $\Delta\sigma_i = \Delta A_i \cos\gamma$，其中 $\gamma \in [0, \frac{\pi}{2})$ 是曲面在该点的上侧法向量 $\mathbf{n} = (-f_x, -f_y, 1)$ 与竖直 $z$ 轴单位向量 $\mathbf{k} = (0, 0, 1)$ 的夹角！算这个夹角余弦：

$$
\cos\gamma = \frac{\mathbf{n} \cdot \mathbf{k}}{\lVert \mathbf{n} \rVert \cdot \lVert \mathbf{k} \rVert} = \frac{1}{\sqrt{1 + f_x^2 + f_y^2}} \implies \mathrm{d}S = \frac{\mathrm{d}\sigma}{\cos\gamma} = \sqrt{1 + \left(\frac{\partial z}{\partial x}\right)^2 + \left(\frac{\partial z}{\partial y}\right)^2}\,\mathrm{d}x\mathrm{d}y!
$$

求和取极限，立即得到**显式曲面面积公式**：

$$
S = \iint_{D_{xy}} \sqrt{1 + z_x^2 + z_y^2}\,\mathrm{d}x\mathrm{d}y.
$$

- 若曲面改由 $x = g(y, z)$ 给出，就往 $yz$ 面投影：$S = \iint_{D_{yz}} \sqrt{1 + x_y^2 + x_z^2}\,\mathrm{d}y\mathrm{d}z$；
- 若曲面由一般参数方程 $\mathbf{r}(u, v) = (x(u,v), y(u,v), z(u,v))\ ((u,v) \in D)$ 给出，两个切向量 $\mathbf{r}_u, \mathbf{r}_v$ 张成的小平行四边形面积模长为 $\lVert \mathbf{r}_u \times \mathbf{r}_v \rVert = \sqrt{EG - F^2}$（其中第一基本量 $E = \lVert \mathbf{r}_u \rVert^2,\ F = \mathbf{r}_u \cdot \mathbf{r}_v,\ G = \lVert \mathbf{r}_v \rVert^2$），故 $S = \iint_D \sqrt{EG - F^2}\,\mathrm{d}u\mathrm{d}v$。

**高频真题暗礁（球面被圆柱面截割——Viviani 穹顶）**：求球面 $x^2 + y^2 + z^2 = a^2$ 含在偏心圆柱面 $x^2 + y^2 = ax\ (a > 0)$ 内部的那部分面积。

- **第 1 坑（漏算下半球！）**：题目说的是**球面** $x^2+y^2+z^2=a^2$，既包含上半球 $z = +\sqrt{a^2-x^2-y^2}$，**也包含下半球 $z = -\sqrt{a^2-x^2-y^2}$**！而投影圆 $x^2 + y^2 \le ax$ 关于 $x$ 轴对称，左右两半对称，上下两面也对称，所以总面积等于第一卦限那一片面积的 **$4$ 倍**！（如果题目明确写“上半球面 $z = \sqrt{a^2-x^2-y^2}$”，那就只乘 $2$ 倍，审题看清有没有“上半”二字！）
- **第 2 坑**：球面的 $\sqrt{1 + z_x^2 + z_y^2} = \frac{a}{\sqrt{a^2 - x^2 - y^2}}$ 在点 $(a, 0)$ 处分母为 $0$，是个无界瑕积分，换极坐标 $0 \le \theta \le \frac{\pi}{2},\ 0 \le r \le a\cos\theta$ 后，内层 $\int_0^{a\cos\theta} \frac{a r}{\sqrt{a^2 - r^2}}\,\mathrm{d}r = a\big[-\sqrt{a^2 - r^2}\big]_0^{a\cos\theta} = a^2(1 - \sin\theta)$（注意 $\theta \in [0, \frac{\pi}{2}]$ 时 $\sqrt{1 - \cos^2\theta} = \lvert \sin\theta \rvert = \sin\theta$！若在 $[-\frac{\pi}{2}, \frac{\pi}{2}]$ 直接去根号忘记加绝对值 $\lvert \sin\theta \rvert$ 就会把 $\sin\theta$ 积成 $0$ 酿成大错！先用对称性折到 $[0, \frac{\pi}{2}]$ 正是避开绝对值符号的绝招！），最后算得 $S = 4 \int_0^{\pi/2} a^2(1 - \sin\theta)\,\mathrm{d}\theta = (2\pi - 4)a^2$。

---

## 二、物理应用三大件：质心、转动惯量与万有引力

设空间立体 $\Omega$ 的体密度为连续函数 $\rho(x, y, z)$（若是平面薄板 $D$，把三重积分换成二重积分、$\mathrm{d}V$ 换成 $\mathrm{d}\sigma$ 即可），质量微元为 $\mathrm{d}m = \rho(x, y, z)\,\mathrm{d}V$，总质量 $M = \iiint_\Omega \rho(x, y, z)\,\mathrm{d}V$。

### 1. 质心与形心（静矩除以总质量）

回想杠杆平衡原理，离散质点系的质心坐标是坐标按质量的加权平均 $\bar{x} = \frac{\sum m_i x_i}{\sum m_i}$。把求和换成积分：

$$
\bar{x} = \frac{1}{M} \iiint_\Omega x \rho(x, y, z)\,\mathrm{d}V, \qquad \bar{y} = \frac{1}{M} \iiint_\Omega y \rho(x, y, z)\,\mathrm{d}V, \qquad \bar{z} = \frac{1}{M} \iiint_\Omega z \rho(x, y, z)\,\mathrm{d}V.
$$

当物体密度均匀（$\rho = \text{常数}$）时，分子分母里的常数 $\rho$ 直接约掉，质心只由几何形状决定，称为**形心**（此时分母直接变为体积 $V$ 或面积 $A$）。
**提速口诀**：动笔前先看几何与密度对称性——若均匀半球体 $x^2+y^2+z^2 \le R^2\ (z \ge 0)$ 关于 $xz$ 面和 $yz$ 面对称，直接写“由对称性知 $\bar{x} = \bar{y} = 0$”，只需算一个 $\bar{z} = \frac{3}{8}R$！

### 2. 转动惯量 $J_l$（头号易错点：到转轴的垂直距离平方！）

物理学中，质量为 $\mathrm{d}m$ 的质点绕固定轴 $l$ 旋转的转动惯量为 $\mathrm{d}J_l = d^2\,\mathrm{d}m$，其中 **$d$ 是点 $(x, y, z)$ 到转轴 $l$ 的垂直距离**！

**千万别把三维空间里点 $(x, y, z)$ 到 $z$ 轴的距离错写成 $z$！** 画个三维坐标轴看看：点 $(x, y, z)$ 往 $z$ 轴作垂线，垂足是 $(0, 0, z)$，两点间的水平距离平方是 **$x^2 + y^2$**！因此按北航课件标准记号：

| 物体维度与转轴 | 点到转轴的距离平方 $d^2$ | 转动惯量积分公式 |
| --- | --- | --- |
| **空间立体 $\Omega$** 绕 $x$ 轴 / $y$ 轴 / $z$ 轴 | $y^2+z^2$ / $z^2+x^2$ / **$x^2+y^2$** | $J_x = \iiint_\Omega (y^2+z^2)\rho\,\mathrm{d}V$，$J_z = \iiint_\Omega (x^2+y^2)\rho\,\mathrm{d}V$ |
| **空间立体 $\Omega$** 对原点 $O$（极惯性矩） | $x^2 + y^2 + z^2$ | $J_O = \iiint_\Omega (x^2+y^2+z^2)\rho\,\mathrm{d}V = \frac{1}{2}(J_x + J_y + J_z)$ |
| **$xy$ 平面薄板 $D$** 绕 $x$ 轴 / $y$ 轴 | **$y^2$** / **$x^2$**（因为 $z=0$！） | $J_x = \iint_D y^2 \rho(x,y)\,\mathrm{d}\sigma$，$J_y = \iint_D x^2 \rho(x,y)\,\mathrm{d}\sigma$ |

**轮换对称秒算均质球转动惯量**：求半径为 $R$、常密度 $\rho$（总质量 $M = \frac{4}{3}\pi R^3 \rho$）的实心球绕直径（取为 $z$ 轴）的转动惯量 $J_z$。
在球体上由轮换对称性知 $\iiint x^2 = \iiint y^2 = \iiint z^2 = \frac{1}{3}\iiint r^2$，故 $x^2 + y^2$ 的积分正好等于 $\frac{2}{3}(x^2 + y^2 + z^2)$ 的积分！连 $\sin^3\varphi$ 都不用积：

$$
J_z = \frac{2}{3}\rho \iiint_\Omega r^2\,\mathrm{d}V = \frac{2}{3}\rho \cdot 4\pi \int_0^R r^4\,\mathrm{d}r = \frac{8}{15}\pi R^5 \rho = \frac{2}{5} M R^2!
$$

### 3. 万有引力 $\mathbf{F}$（认准矢量箭头方向！）

设空间物体 $\Omega$ 外有一点 $P_0(x_0, y_0, z_0)$，放着一个**质量为 $1$ 的单位质点**（若质量为 $m$ 最后整体乘 $m$）。物体上位于 $P(x, y, z)$ 的质量微元 $\mathrm{d}m = \rho(x,y,z)\,\mathrm{d}V$ 对 $P_0$ 产生吸引力。

- 两点距离 $r = \sqrt{(x - x_0)^2 + (y - y_0)^2 + (z - z_0)^2}$，引力大小 $\mathrm{d}F = \frac{k \cdot 1 \cdot \mathrm{d}m}{r^2}$（$k$ 或 $G$ 为引力常量）；
- **方向是谁拉谁？** 是物体上的微元 $P(x,y,z)$ 把质点 $P_0(x_0,y_0,z_0)$ **往 $P$ 自己身边拉**！所以力的单位方向向量是从 $P_0$ 指向 $P$ 的 $\frac{\overrightarrow{P_0 P}}{r} = \frac{(x - x_0,\ y - y_0,\ z - z_0)}{r}$！

大小乘单位方向向量（分母 $r^2 \cdot r$ 合成 **$r^3$**！），得到引力三个分量的标准公式：

$$
F_x = k \iiint_\Omega \frac{\rho(x,y,z)(x - x_0)}{r^3}\,\mathrm{d}V, \quad F_y = k \iiint_\Omega \frac{\rho(x,y,z)(y - y_0)}{r^3}\,\mathrm{d}V, \quad F_z = k \iiint_\Omega \frac{\rho(x,y,z)(z - z_0)}{r^3}\,\mathrm{d}V.
$$

例如水平面 $z = 0$ 上的圆盘薄板吸引正上方 $P_0(0, 0, a)\ (a > 0)$ 处的单位质点：圆盘上 $z = 0$，故分子 $z - z_0 = 0 - a = -a < 0$，算出来的 $F_z$ 天然带负号（向下拉向圆盘），物理直觉与数学符号严丝合缝！

---

**思考与小练 1（圆锥面截旋转抛物面复合立体表面积计算）**：求由旋转抛物面 $x^2 + y^2 = az$ 与圆锥面 $z = 2a - \sqrt{x^2 + y^2}\ (a > 0)$ 所围成立体的**全部表面积**。（北航课件 16.4 例 2 经典题，提示：立体表面由上下两张不同的曲面拼成，先联立求交线定公共投影域 $D_{xy}$！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：闭立体的表面积等于下底面（抛物面碗底 $S_1$）加上顶盖（圆锥面尖顶 $S_2$）两部分曲面面积之和。先消去 $x^2+y^2$ 求交线高度 $z$，得到两张曲面在 $xy$ 平面上有同一个圆盘投影 $x^2 + y^2 \le a^2$，分别算 $\sqrt{1+z_x^2+z_y^2}$ 相加再转极坐标即可。

**完整解答**：

**第 1 步**，**联立求交线与投影域 $D_{xy}$**：
将 $\sqrt{x^2 + y^2} = \sqrt{az}\ (z \ge 0)$ 代入 $z = 2a - \sqrt{x^2 + y^2}$，得 $z + \sqrt{az} - 2a = (\sqrt{z} + 2\sqrt{a})(\sqrt{z} - \sqrt{a}) = 0 \implies z = a$。
代回得交线圆周为 $\begin{cases} x^2 + y^2 = a^2 \\ z = a \end{cases}$，故两片曲面在 $xy$ 面上的投影域均为 $D_{xy} = \{(x, y) \mid x^2 + y^2 \le a^2\}$。

**第 2 步**，**分别计算面积放大因子**：

- 下部旋转抛物面 $S_1: z = \frac{x^2 + y^2}{a}$，$z_x = \frac{2x}{a},\ z_y = \frac{2y}{a}$，故 $\sqrt{1 + z_x^2 + z_y^2} = \frac{1}{a}\sqrt{a^2 + 4(x^2 + y^2)}$；
- 上部圆锥面 $S_2: z = 2a - \sqrt{x^2 + y^2}$，在非零点处 $z_x = \frac{-x}{\sqrt{x^2+y^2}},\ z_y = \frac{-y}{\sqrt{x^2+y^2}}$，故 $\sqrt{1 + z_x^2 + z_y^2} = \sqrt{1 + 1} = \sqrt{2}$（圆锥母线倾角 $45^\circ$，面积恒为底投影面积的 $\sqrt{2}$ 倍！）。

**第 3 步**，**极坐标积分求和**：

$$
\begin{aligned}
S = S_1 + S_2 &= \iint_{D_{xy}} \frac{1}{a}\sqrt{a^2 + 4(x^2 + y^2)}\,\mathrm{d}x\mathrm{d}y + \iint_{D_{xy}} \sqrt{2}\,\mathrm{d}x\mathrm{d}y \\
&= \frac{1}{a} \int_0^{2\pi}\mathrm{d}\theta \int_0^a \sqrt{a^2 + 4r^2}\,r\,\mathrm{d}r + \sqrt{2} \cdot \pi a^2 \\
&= \frac{2\pi}{a} \cdot \frac{1}{8} \cdot \frac{2}{3}\big[(a^2 + 4r^2)^{3/2}\big]_0^a + \sqrt{2}\pi a^2 = \frac{\pi a^2}{6}(5\sqrt{5} - 1 + 6\sqrt{2}).
\end{aligned}
$$

**易错提醒**：圆锥面 $z = k \sqrt{x^2 + y^2}$ 的面积微元永远是常数倍 $\sqrt{1 + k^2}\,\mathrm{d}x\mathrm{d}y$，哪怕锥顶 $(0,0)$ 处偏导不存在（单个奇点面积为零不影响积分），直接用投影面积乘 $\sqrt{1 + k^2}$ 就能秒出结果！

</details>

**思考与小练 2（两偏心圆夹缝薄片的形心坐标真题）**：求位于两个偏心圆 $r = a\cos\theta$ 与 $r = b\cos\theta\ (0 < a < b)$ 之间的均匀平面薄片 $D$ 的形心坐标 $(\bar{x}, \bar{y})$。（北航课件 16.4 思考题，提示：大圆面积减内切小圆面积根本不用积分就能口算分母 $A$！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：$r = a\cos\theta$ 是直径为 $a$（半径 $a/2$）的右偏圆，$r = b\cos\theta$ 是直径为 $b$（半径 $b/2$）的右偏圆，两者在原点内切且都关于 $x$ 轴对称！故 $\bar{y} = 0$，分母面积 $A = \pi(\frac{b}{2})^2 - \pi(\frac{a}{2})^2 = \frac{\pi}{4}(b^2 - a^2)$，只剩分子 $\iint_D x\,\mathrm{d}\sigma$ 用极坐标算一次！

**完整解答**：

**第 1 步**，**利用对称性定 $\bar{y}$ 与几何法算面积 $A$**：
区域 $D = \{(r, \theta) \mid -\frac{\pi}{2} \le \theta \le \frac{\pi}{2},\ a\cos\theta \le r \le b\cos\theta\}$ 关于 $x$ 轴对称，薄片均匀（$\rho = \text{常数}$），故 **$\bar{y} = 0$**。
面积 $A = \frac{\pi b^2}{4} - \frac{\pi a^2}{4} = \frac{\pi(b^2 - a^2)}{4}$。

**第 2 步**，**极坐标计算静矩 $\iint_D x\,\mathrm{d}\sigma$**（利用上下对称折半到 $[0, \frac{\pi}{2}]$ 乘 $2$）：

$$
\begin{aligned}
\iint_D x\,\mathrm{d}\sigma &= 2 \int_0^{\pi/2} \cos\theta\,\mathrm{d}\theta \int_{a\cos\theta}^{b\cos\theta} r \cdot r\,\mathrm{d}r = \frac{2(b^3 - a^3)}{3} \int_0^{\pi/2} \cos^4\theta\,\mathrm{d}\theta \\
&= \frac{2(b^3 - a^3)}{3} \cdot \frac{3}{4} \cdot \frac{1}{2} \cdot \frac{\pi}{2} = \frac{\pi(b^3 - a^3)}{8}.
\end{aligned}
$$

（注：这里用了华里士点火公式 $I_4 = \int_0^{\pi/2}\cos^4\theta\,\mathrm{d}\theta = \frac{3}{4}\cdot\frac{1}{2}\cdot\frac{\pi}{2} = \frac{3\pi}{16}$！）

**第 3 步**，**相除约分得 $\bar{x}$**：

$$
\bar{x} = \frac{\frac{\pi}{8}(b^3 - a^3)}{\frac{\pi}{4}(b^2 - a^2)} = \frac{b^2 + ab + a^2}{2(a + b)}.
$$

故所求形心坐标为 **$\left(\frac{a^2 + ab + b^2}{2(a + b)},\ 0\right)$**。

**易错提醒**：代入极端情况做物理验算——令内圆缩成一点 $a \to 0$，结果化为 $\bar{x} = \frac{b}{2}$，恰好就是直径为 $b$ 的整圆圆心 $(\frac{b}{2}, 0)$！令 $a \to b$，结果趋于 $\frac{3b^2}{4b} = \frac{3}{4}b$。两秒钟极值验算让你对结果胸有成竹！

</details>

**思考与小练 3（圆锥冰淇淋体对 $z$ 轴转动惯量与对顶点万有引力）**：设均匀立体 $\Omega$（常密度 $\rho$）由上半球面 $z = \sqrt{R^2 - x^2 - y^2}$ 与圆锥面 $z = \sqrt{x^2 + y^2}$ 围成。求：(1) $\Omega$ 对 $z$ 轴的转动惯量 $J_z$；(2) $\Omega$ 对位于原点 $(0, 0, 0)$ 处的单位质点的万有引力 $\mathbf{F}$（引力常量为 $k$）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：冰淇淋甜筒区域 $\Omega$ 的顶点正好在原点！用球面坐标表示再舒服不过：$0 \le r \le R,\ 0 \le \varphi \le \frac{\pi}{4},\ 0 \le \theta \le 2\pi$。注意：(1) 对 $z$ 轴的距离平方是 $x^2 + y^2 = r^2\sin^2\varphi$，乘上微元 $r^2\sin\varphi$ 后变成 $r^4\sin^3\varphi$；(2) 原点恰好在立体尖端上，属于瑕积分，但球坐标里的 $r^2$ 把引力分母的 $r^3$ 约得干干净净，一点都不奇异！

**完整解答**：

在球面坐标下，$\Omega = \{(r, \varphi, \theta) \mid 0 \le r \le R,\ 0 \le \varphi \le \frac{\pi}{4},\ 0 \le \theta \le 2\pi\}$。

**第 1 步**，**计算对 $z$ 轴的转动惯量 $J_z$**：
因 $x^2 + y^2 = r^2\sin^2\varphi$，故

$$
\begin{aligned}
J_z &= \iiint_\Omega (x^2 + y^2)\rho\,\mathrm{d}V = \rho \int_0^{2\pi}\mathrm{d}\theta \int_0^{\pi/4} \sin^3\varphi\,\mathrm{d}\varphi \int_0^R r^4\,\mathrm{d}r \\
&= 2\pi \rho \cdot \frac{R^5}{5} \int_0^{\pi/4} (1 - \cos^2\varphi)\sin\varphi\,\mathrm{d}\varphi = \frac{2\pi \rho R^5}{5}\left[-\cos\varphi + \frac{\cos^3\varphi}{3}\right]_0^{\pi/4} \\
&= \frac{2\pi \rho R^5}{5}\left[\left(-\frac{\sqrt{2}}{2} + \frac{\sqrt{2}}{12}\right) - \left(-1 + \frac{1}{3}\right)\right] = \frac{\pi \rho R^5}{30}(8 - 5\sqrt{2}).
\end{aligned}
$$

**第 2 步**，**计算对原点 $(0, 0, 0)$ 单位质点的引力 $\mathbf{F}$**：
由 $\Omega$ 关于 $xz, yz$ 平面的对称性知 $F_x = F_y = 0$。对竖直分量 $F_z$，微元在 $(x, y, z)$，受力点在 $(0, 0, 0)$，分子为 $z - 0 = r\cos\varphi > 0$（向上拉！）：

$$
\begin{aligned}
F_z &= k\rho \iiint_\Omega \frac{z}{(x^2+y^2+z^2)^{3/2}}\,\mathrm{d}V = k\rho \int_0^{2\pi}\mathrm{d}\theta \int_0^{\pi/4} \frac{r\cos\varphi}{r^3} \cdot r^2\sin\varphi\,\mathrm{d}\varphi \int_0^R \mathrm{d}r \\
&= 2\pi k\rho R \int_0^{\pi/4} \sin\varphi\cos\varphi\,\mathrm{d}\varphi = 2\pi k\rho R \cdot \left[\frac{1}{2}\sin^2\varphi\right]_0^{\pi/4} = \frac{1}{2}\pi k\rho R.
\end{aligned}
$$

故引力矢量为 **$\mathbf{F} = \left(0,\ 0,\ \frac{1}{2}\pi k\rho R\right)$**。

**易错提醒**：算 $J_z$ 时，本身被积函数提供了 $\sin^2\varphi$，球坐标体积微元**还要再乘一个 $\sin\varphi$**，合起来是 $\sin^3\varphi$ 而不是 $\sin^2\varphi$！

</details>
