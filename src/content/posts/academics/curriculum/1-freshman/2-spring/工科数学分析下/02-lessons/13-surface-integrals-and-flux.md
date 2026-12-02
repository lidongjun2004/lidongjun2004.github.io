---
title: "第 13 讲：曲面积分与通量"
description: "对比第一型对面积与第二型对坐标曲面积分的几何物理意义、法向定向与奇偶对称反转规律，练熟“合一投影法”攻克不可导曲面积分大题。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

第 12 讲在一维曲线上建立了“算质量的弧长积分（第一型）”与“算做功的坐标积分（第二型）”。到了第 18 章前半部分，积分载体从一维铁丝铺展成了三维空间里的**二维弯曲薄壳 $\Sigma$（如球壳、圆锥壳、抛物面碗）**，两类积分平行升级：

- **第一型曲面积分（对面积 $\iint_\Sigma f(x, y, z)\,\mathrm{d}S$）**：面密度为 $f(x, y, z)$ 的弯曲蛋壳的总质量。蛋壳朝哪一面涂油漆都不影响重量——**与曲面的侧无关**。
- **第二型曲面积分（对坐标 $\iint_\Sigma P\,\mathrm{d}y\mathrm{d}z + Q\,\mathrm{d}z\mathrm{d}x + R\,\mathrm{d}x\mathrm{d}y$）**：流速场 $\mathbf{F} = (P, Q, R)$ 在单位时间内穿过有向渔网 $\Sigma$ 指定一侧的**净流量（通量）**。规定从内向外穿出为正，那从外向内流进就是负——**翻转曲面的侧，积分整体变号**！

## 一、第一型曲面积分：一投、二代、三换微元与球面对称秒杀

### 1. 标准投影计算口诀

设光滑曲面 $\Sigma$ 由显式方程 $z = z(x, y)$ 给出，它在 $xy$ 平面上的正投影区域为 $D_{xy}$。把第 11 讲推导过的曲面面积微元 $\mathrm{d}S = \sqrt{1 + z_x^2 + z_y^2}\,\mathrm{d}x\mathrm{d}y$ 搬过来，记住九字口诀**“一投、二代、三换微元”**：

$$
\iint_\Sigma f(x, y, z)\,\mathrm{d}S = \iint_{D_{xy}} f\big(x,\ y,\ z(x, y)\big) \sqrt{1 + \left(\frac{\partial z}{\partial x}\right)^2 + \left(\frac{\partial z}{\partial y}\right)^2}\,\mathrm{d}x\mathrm{d}y.
$$

- 若曲面是竖直柱面（如 $x^2 + y^2 = R^2$），它在 $xy$ 面上的投影退化成了一条圆弧线（面积为 $0$），**绝不能往 $xy$ 面投**！必须拆成前后或左右两半，往 $xz$ 面或 $yz$ 面投影（甚至对圆柱面直接用柱面参数化 $x = R\cos\theta, y = R\sin\theta, z = z$，面积微元就是展开长方形的 $\mathrm{d}S = R\,\mathrm{d}\theta\,\mathrm{d}z$，快上十倍！）。

### 2. 第一型曲面积分三大秒杀利器（动笔求导前必查！）

**第 1 步**，**先代曲面方程化简被积函数**：积分点全在曲面 $\Sigma$ 上！若 $\Sigma$ 是球面 $x^2 + y^2 + z^2 = a^2$，看到被积函数里有 $x^2 + y^2 + z^2$ 直接换成常数 $a^2$！

**第 2 步**，**奇偶对称性（偶倍奇零，与重积分完全一致！）**：若曲面 $\Sigma$ 关于 $yz$ 平面对称（即 $(x,y,z) \in \Sigma \iff (-x,y,z) \in \Sigma$），且 $f(-x, y, z) = -f(x, y, z)$（关于 $x$ 是奇函数），则 **$\iint_\Sigma f\,\mathrm{d}S = 0$**！

- 拿 **2025 春期末第 二.4 题**实战：算上半球面 $\Sigma: z = \sqrt{R^2 - x^2 - y^2}$ 上的 $\iint_\Sigma (2x^3 - y^5 + z)\,\mathrm{d}S$。上半球面既关于 $yz$ 面对称，又关于 $xz$ 面对称，于是 $2x^3$ 和 $-y^5$ 两项瞬间归零！只剩 $\iint_\Sigma z\,\mathrm{d}S$，而球面上 $\mathrm{d}S = \frac{R}{\sqrt{R^2-x^2-y^2}}\,\mathrm{d}x\mathrm{d}y = \frac{R}{z}\,\mathrm{d}x\mathrm{d}y$，跟被积函数的 $z$ 当场约光，变成 $\iint_{x^2+y^2 \le R^2} R\,\mathrm{d}x\mathrm{d}y = R \cdot \pi R^2 = \pi R^3$，三十秒收工！

**第 3 步**，**整球面轮换对称性**：在整颗球面 $\Sigma: x^2 + y^2 + z^2 = a^2$ 上，$x, y, z$ 地位完全平等：

$$
\iint_\Sigma x^2\,\mathrm{d}S = \iint_\Sigma y^2\,\mathrm{d}S = \iint_\Sigma z^2\,\mathrm{d}S = \frac{1}{3}\iint_\Sigma (x^2 + y^2 + z^2)\,\mathrm{d}S = \frac{1}{3} a^2 \cdot (4\pi a^2) = \frac{4}{3}\pi a^4!
$$

（这就是 **2025 春期末选择题第 4 题**原题，口算 5 秒直接拿走 4 分！）

---

## 二、双侧曲面的定向与第二型曲面积分（通量）

### 1. 怎么看懂“上侧、下侧、前侧、外侧”的符号规定

在光滑双侧曲面 $\Sigma$ 上选定一侧，等价于在每一点指定一个连续变化的**单位法向量 $\mathbf{n} = (\cos\alpha, \cos\beta, \cos\gamma)$**（像 Möbius 纸带那种蚂蚁爬一圈回到原地头朝下的扭曲曲面是单侧曲面，不能做第二型曲面积分）。考场判符号全看 $\mathbf{n}$ 与对应坐标轴正向的夹角是锐角（$>0$）还是钝角（$<0$）：

| 题目指定的侧 | 针对哪一项坐标微元 | 单位法向对应余弦符号 | 化为平面投影二重积分前冠以的符号 |
| --- | --- | --- | --- |
| **上侧** / **下侧**（曲面 $z = z(x,y)$） | $\iint_\Sigma R(x,y,z)\,\mathrm{d}x\mathrm{d}y$ | $\cos\gamma > 0$ / $\cos\gamma < 0$ | 上侧取正号 $+$，下侧取负号 $-$ |
| **前侧** / **后侧**（曲面 $x = x(y,z)$） | $\iint_\Sigma P(x,y,z)\,\mathrm{d}y\mathrm{d}z$ | $\cos\alpha > 0$ / $\cos\alpha < 0$ | 前侧（$x$ 正向）取 $+$，后侧取 $-$ |
| **右侧** / **左侧**（曲面 $y = y(z,x)$） | $\iint_\Sigma Q(x,y,z)\,\mathrm{d}z\mathrm{d}x$ | $\cos\beta > 0$ / $\cos\beta < 0$ | 右侧（$y$ 正向）取 $+$，左侧取 $-$ |
| **外侧** / **内侧**（封闭曲面如球面） | 拆成上下/前后两片分别看 | 外法向背离球心向外刺出 | 例如球外侧：上半球是**上侧 $+$**，下半球是**下侧 $-$**！ |

向量场 $\mathbf{F} = (P, Q, R)$ 穿过有向曲面 $\Sigma$ 的通量定义为第一型与法向量的点积，通过投影微元 $\cos\alpha\,\mathrm{d}S = \mathrm{d}y\mathrm{d}z$ 等写成坐标形式：

$$
\Phi = \iint_\Sigma (\mathbf{F} \cdot \mathbf{n})\,\mathrm{d}S = \iint_\Sigma (P\cos\alpha + Q\cos\beta + R\cos\gamma)\,\mathrm{d}S = \iint_\Sigma P\,\mathrm{d}y\mathrm{d}z + Q\,\mathrm{d}z\mathrm{d}x + R\,\mathrm{d}x\mathrm{d}y.
$$

### 2. 高危大坑：第二型曲面积分的对称性跟第一型正好相反

务必打起十二分精神（**2023 春期末选择题第 5 题**专门设伏抓这个！）：
设 $\Sigma$ 为上半球面 $z = \sqrt{1 - x^2 - y^2}$ **取上侧**，问 $\iint_\Sigma x^2\,\mathrm{d}y\mathrm{d}z$ 和 $\iint_\Sigma x\,\mathrm{d}y\mathrm{d}z$ 哪个等于 $0$？
很多同学看到偶函数 $x^2$ 觉得大于 $0$，看到奇函数 $x$ 觉得等于 $0$——**全反了！**
为什么？因为微元是 $\mathrm{d}y\mathrm{d}z$（看前后侧）！把上半球面按 $yz$ 平面劈成前半碗 $\Sigma_{\text{前}}\ (x > 0)$ 和后半碗 $\Sigma_{\text{后}}\ (x < 0)$：

- 上半球取**上侧**意味着法向量从球心往外斜向上指：在前半碗 $x > 0$ 处法向量朝前（**前侧 $+$**），在后半碗 $x < 0$ 处法向量朝后（**后侧 $-$**）！
- 当被积函数关于 $x$ 是**偶函数**（如 $x^2$ 或 $y^2$ 或 $y$）：前半碗得 $+\iint_{D_{yz}} x^2\,\mathrm{d}y\mathrm{d}z$，后半碗得 $-\iint_{D_{yz}} (-x)^2\,\mathrm{d}y\mathrm{d}z$，一正一负**抵消等于 $0$**！
- 当被积函数关于 $x$ 是**奇函数**（如 $x$）：后半碗被积函数变号 $(-x)$，法向后侧又变一次号 $(-)$，**负负得正变成 $2$ 倍**，绝不等于 $0$！

记住**第二型曲面积分对称性反转铁律**：若曲面 $\Sigma$ 关于 $yz$ 面对称，且左右两半所取的侧关于 $yz$ 面呈镜像外张（一边前侧一边后侧），则对 $\iint_\Sigma P(x,y,z)\,\mathrm{d}y\mathrm{d}z$ 是**“奇倍偶零”**！

---

## 三、核心破题绝技：“合一投影法”（一招通吃三项坐标微元）

如果一道大题同时含有 $\mathrm{d}y\mathrm{d}z$、$\mathrm{d}z\mathrm{d}x$、$\mathrm{d}x\mathrm{d}y$ 三项，而且被积函数里塞了一个**“连续但不可导的抽象函数 $f(xy)$”**（如 **2025 春期末第 三 题**、**2023 春期末第 三 题**），因为不可导，第 14 讲的 Gauss 公式无法使用！难道要分别往 $yz$ 面、$zx$ 面、$xy$ 面投影算三次吗？不仅慢，抽象函数 $f(xy)$ 单项还根本积不出来！

破局的唯一钥匙是**“合一投影法”**——把三项一次性全部压到同一个 $xy$ 平面投影域 $D_{xy}$ 上，让棘手项在同一个积分号下当场相互抵消！

### 推导：两行算清三个坐标微元的比例

对于显式曲面 $\Sigma: z = z(x, y)\ ((x, y) \in D_{xy})$，它的上侧单位法向量是：

$$
\mathbf{n}_{\text{上}} = \frac{(-z_x,\ -z_y,\ 1)}{\sqrt{1 + z_x^2 + z_y^2}}, \qquad \text{而面积微元 } \mathrm{d}S = \sqrt{1 + z_x^2 + z_y^2}\,\mathrm{d}x\mathrm{d}y.
$$

把这两者乘起来造有向面积元向量 $\mathrm{d}\mathbf{S} = (\mathrm{d}y\mathrm{d}z,\ \mathrm{d}z\mathrm{d}x,\ \mathrm{d}x\mathrm{d}y) = \mathbf{n}\,\mathrm{d}S$，分母的根号瞬间约得无影无踪！

$$
(\mathrm{d}y\mathrm{d}z,\ \mathrm{d}z\mathrm{d}x,\ \mathrm{d}x\mathrm{d}y) = \pm (-z_x,\ -z_y,\ 1)\,\mathrm{d}x\mathrm{d}y \qquad (\text{上侧取 } +,\ \text{下侧取 } -)!
$$

代进通量积分，得到考场含金量最高的**合一投影公式**：

$$
\iint_\Sigma P\,\mathrm{d}y\mathrm{d}z + Q\,\mathrm{d}z\mathrm{d}x + R\,\mathrm{d}x\mathrm{d}y = \pm \iint_{D_{xy}} \Big[-P\big(x, y, z(x,y)\big) \frac{\partial z}{\partial x} - Q\big(x, y, z(x,y)\big) \frac{\partial z}{\partial y} + R\big(x, y, z(x,y)\big)\Big]\mathrm{d}x\mathrm{d}y!
$$

（**记忆小窍门**：其实就等于在 $\Sigma$ 上令 $\mathrm{d}z = z_x\,\mathrm{d}x + z_y\,\mathrm{d}y$，按外积反交换律 $\mathrm{d}y \wedge \mathrm{d}z = \mathrm{d}y \wedge (z_x\mathrm{d}x + z_y\mathrm{d}y) = -z_x\,\mathrm{d}x\wedge\mathrm{d}y$，$\mathrm{d}z \wedge \mathrm{d}x = -z_y\,\mathrm{d}x\wedge\mathrm{d}y$，最后按上侧 $+$、下侧 $-$ 封顶定号，一辈子不会背错 $-z_x, -z_y, +1$！）

---

**思考与小练 1（整球面第一型曲面积分对称性组合真题）**：计算第一型曲面积分 $I = \iint_\Sigma \big[4x^2 + 5y^2 - \sin(x z^2)\big]\mathrm{d}S$，其中 $\Sigma$ 是单位球面 $x^2 + y^2 + z^2 = 1$。（2023 春期末真题第 二.5 题）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：在单位球面上动笔写任何偏导数之前，先打对称组合拳：第三项 $-\sin(x z^2)$ 关于 $x$ 是奇函数，直接归零；前两项 $4x^2 + 5y^2$ 用整球面轮换对称性统一替换成 $\frac{1}{3}(x^2+y^2+z^2) = \frac{1}{3}$，三行出答案！

**完整解答**：

**第 1 步**，**利用奇偶对称消去奇项**：
球面 $\Sigma: x^2 + y^2 + z^2 = 1$ 关于 $yz$ 平面对称，而被积项 $\sin(x z^2)$ 关于 $x$ 为奇函数，故 $\iint_\Sigma \sin(x z^2)\,\mathrm{d}S = 0$。

**第 2 步**，**利用轮换对称与球面方程计算平方项**：
在整球面 $\Sigma$ 上由轮换对称性有

$$
\iint_\Sigma x^2\,\mathrm{d}S = \iint_\Sigma y^2\,\mathrm{d}S = \iint_\Sigma z^2\,\mathrm{d}S = \frac{1}{3}\iint_\Sigma (x^2 + y^2 + z^2)\,\mathrm{d}S = \frac{1}{3}\iint_\Sigma 1\,\mathrm{d}S = \frac{4\pi}{3}.
$$

**第 3 步**，**代入系数求和**：

$$
I = (4 + 5) \times \frac{4\pi}{3} - 0 = 12\pi.
$$

**易错提醒**：如果题目把 $\Sigma$ 改成**上半球面 $z = \sqrt{1 - x^2 - y^2}$**，轮换对称还能把 $x^2, y^2, z^2$ 三者画等号吗？依然能！（因为把上半球往第一卦限折 $4$ 块，第一卦限球面片关于 $x, y, z$ 完全对称，所以上半球面上照样有 $\iint x^2 = \iint y^2 = \iint z^2 = \frac{1}{3} \times 2\pi a^4 = \frac{2}{3}\pi a^4$——这正是 2023 春期末选择题第 4 题的精髓！）

</details>

**思考与小练 2（合一投影法秒杀含不可导抽象函数大题）**：计算第二型曲面积分

$$
I = \iint_\Sigma \big[x f(xy) + 2x - y\big]\mathrm{d}y\mathrm{d}z + \big[y f(xy) + 2y + x\big]\mathrm{d}z\mathrm{d}x + \big[z f(xy) + z\big]\mathrm{d}x\mathrm{d}y,
$$

其中曲面 $\Sigma$ 为圆锥面 $z = \sqrt{x^2 + y^2}$ 介于平面 $z = 1$、$z = 2$ 之间的部分，**取下侧**，$f$ 为连续但不可导的一元函数。（2025 春期末真题第 三 题，10 分满分大题！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：题眼已经明确写出——“$f$ 连续但不可导”，直接封杀了 Gauss 公式，考察**合一投影法**！曲面显式方程 $z = \sqrt{x^2 + y^2}$ 取**下侧**（前面冠负号 $-$），算出 $z_x = \frac{x}{z}, z_y = \frac{y}{z}$ 代入 $-(-P z_x - Q z_y + R)$，不可导的 $f(xy)$ 会整块抵消！

**完整解答**：

**第 1 步**，**确定投影圆环域 $D_{xy}$ 与曲面偏导**：
圆锥面 $z = \sqrt{x^2 + y^2}$ 介于 $1 \le z \le 2$ 之间，在 $xy$ 平面上的正投影为圆环域

$$
D_{xy} = \big\{(x, y) \mid 1 \le x^2 + y^2 \le 4\big\}.
$$

在 $D_{xy}$ 上 $z = \sqrt{x^2 + y^2} \ge 1 > 0$，求偏导得 $z_x = \frac{x}{\sqrt{x^2+y^2}} = \frac{x}{z}$，$z_y = \frac{y}{\sqrt{x^2+y^2}} = \frac{y}{z}$。

**第 2 步**，**应用下侧合一投影公式化简被积式**：
因 $\Sigma$ 取**下侧**，有 $(\mathrm{d}y\mathrm{d}z,\ \mathrm{d}z\mathrm{d}x,\ \mathrm{d}x\mathrm{d}y) = -(-z_x,\ -z_y,\ 1)\,\mathrm{d}x\mathrm{d}y = \left(\frac{x}{z},\ \frac{y}{z},\ -1\right)\mathrm{d}x\mathrm{d}y$。代入原式：

$$
\begin{aligned}
I &= \iint_{D_{xy}} \left\{\big[x f(xy) + 2x - y\big]\frac{x}{z} + \big[y f(xy) + 2y + x\big]\frac{y}{z} - \big[z f(xy) + z\big]\right\}\mathrm{d}x\mathrm{d}y \\
&= \iint_{D_{xy}} \left\{f(xy)\left(\frac{x^2 + y^2}{z} - z\right) + \frac{2(x^2 + y^2) - xy + xy}{z} - z\right\}\mathrm{d}x\mathrm{d}y.
\end{aligned}
$$

在圆锥面上 $x^2 + y^2 = z^2$，故 $\frac{x^2 + y^2}{z} = z$！括号里含 $f(xy)$ 的系数 $z - z = 0$ **完全抵消**！剩余部分化为极简的 $\frac{2z^2}{z} - z = z = \sqrt{x^2 + y^2}$！

**第 3 步**，**转极坐标计算圆环上的二重积分**：
在极坐标下 $D_{xy}: 0 \le \theta \le 2\pi,\ 1 \le r \le 2$，$\sqrt{x^2+y^2} = r$：

$$
I = \iint_{D_{xy}} \sqrt{x^2 + y^2}\,\mathrm{d}x\mathrm{d}y = \int_0^{2\pi}\mathrm{d}\theta \int_1^2 r \cdot r\,\mathrm{d}r = 2\pi \cdot \left[\frac{r^3}{3}\right]_1^2 = \frac{14\pi}{3}.
$$

**易错提醒**：看清题目给的是**下侧**！如果漏看“下侧”当成上侧算，最后会得出 $-\frac{14\pi}{3}$。物理直觉秒检：向量场剩下的净部分是 $(2x, 2y, z)$，向外扩张，而圆锥面取下侧（向外张开指向斜下方：$(x, y, -z)$ 方向与 $(2x, 2y, z)$ 的点积为 $2x^2 + 2y^2 - z^2 = z^2 > 0$！），通量必然是正数 $+\frac{14\pi}{3}$！

</details>

**思考与小练 3（平面分卦限第二型曲面积分合一投影真题）**：计算第二型曲面积分 $I = \iint_\Sigma \big[g(x,y,z) + x\big]\mathrm{d}y\mathrm{d}z + \big[2g(x,y,z) + y\big]\mathrm{d}z\mathrm{d}x + \big[g(x,y,z) + z\big]\mathrm{d}x\mathrm{d}y$，其中 $g(x,y,z)$ 为连续函数，$\Sigma$ 为平面 $x - 2y + 3z = 4$ 在**第四卦限**部分的上侧。（2023 春期末真题第 三 题，提示：先确认空间八个卦限里“第四卦限”的 $x, y, z$ 正负号定义！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：三维空间上半层（$z > 0$）按地面 $xy$ 象限逆时针排 I, II, III, IV 卦限：因此**第四卦限是 $x \ge 0,\ y \le 0,\ z \ge 0$**！（检查平面 $x - 2y + 3z = 4$：当 $x\ge 0, y\le 0, z\ge 0$ 时，三个非负项 $x + (-2y) + 3z = 4$ 正好围成封闭的直角四面体斜面三角形！）再用合一投影消掉 $g$！

**完整解答**：

**第 1 步**，**确定显式方程与第四卦限投影域 $D_{xy}$**：
由 $x - 2y + 3z = 4$ 解出 $z = \frac{4 - x + 2y}{3}$，偏导数为常数 $z_x = -\frac{1}{3},\ z_y = \frac{2}{3}$。
第四卦限满足 $x \ge 0,\ y \le 0,\ z \ge 0$。令 $z = 0$ 得地面截线 $x - 2y = 4$，故投影域 $D_{xy}$ 是第四象限内由 $x = 0,\ y = 0,\ x - 2y = 4$ 围成的直角三角形（顶点 $(0,0), (4,0), (0,-2)$，面积 $\sigma(D_{xy}) = \frac{1}{2} \times 4 \times 2 = 4$！）。

**第 2 步**，**应用上侧合一投影法消去连续函数 $g$**：
$\Sigma$ 取**上侧**，$(\mathrm{d}y\mathrm{d}z,\ \mathrm{d}z\mathrm{d}x,\ \mathrm{d}x\mathrm{d}y) = (-z_x,\ -z_y,\ 1)\,\mathrm{d}x\mathrm{d}y = \left(\frac{1}{3},\ -\frac{2}{3},\ 1\right)\mathrm{d}x\mathrm{d}y$！代入原式：

$$
\begin{aligned}
I &= \iint_{D_{xy}} \left\{\frac{1}{3}\big[g + x\big] - \frac{2}{3}\big[2g + y\big] + 1\cdot\big[g + z(x,y)\big]\right\}\mathrm{d}x\mathrm{d}y \\
&= \iint_{D_{xy}} \left\{\left(\frac{1}{3} - \frac{4}{3} + 1\right)g + \frac{x - 2y + 3z(x,y)}{3}\right\}\mathrm{d}x\mathrm{d}y.
\end{aligned}
$$

这里同时发生两处化简：$g$ 的系数 $\frac{1}{3} - \frac{4}{3} + 1 = 0$ 归零；分子剩下的 $x - 2y + 3z(x,y)$ 在该平面上**恒等于常数 $4$**！

**第 3 步**，**面积计算收尾**：

$$
I = \iint_{D_{xy}} \frac{4}{3}\,\mathrm{d}x\mathrm{d}y = \frac{4}{3} \cdot \sigma(D_{xy}) = \frac{4}{3} \times 4 = \frac{16}{3}.
$$

**易错提醒**：代完合一投影后别急着把 $z = \frac{4-x+2y}{3}$ 拆散成单项式硬积——通分到同一个分母 $3$ 下面一看，$x - 2y + 3z$ 正好就是原平面方程左端等于 $4$，连一次累次积分都不用算，直接乘直角三角形面积 $4$ 就拿满分！

</details>
