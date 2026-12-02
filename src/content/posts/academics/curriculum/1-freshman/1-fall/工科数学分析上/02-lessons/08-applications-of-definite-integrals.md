---
title: "第 8 讲：定积分的几何与物理应用"
description: "掌握微元法的局部线性化本质，打通直角坐标、参数方程与极坐标下的平面面积、圆盘法与柱壳法旋转体体积、弧长三形式、旋转曲面侧面积、曲率及抽水功与静压力建模。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

很多同学背第 8 章时叫苦连天：面积三套公式、体积两套公式、弧长三套公式、侧面积两套公式，还要加曲率、做功和液体静压力。其实这些公式没有一个是凭空硬造出来的——它们全都是同一台机器在不同几何与物理场景下吐出来的产物。这台机器就是**微元法（元素法）**。

只要看清“怎么切一刀写出局部线性主部 $\mathrm{d}U$”，哪怕考场上临时忘掉某个公式，十秒钟画个小窄条就能现场推出来，而且绝不会把旋转半径或上下限写反。

## 微元法的底层逻辑：什么近似合法，什么近似致命

设想我们要算一个分布在区间 $[a, b]$ 上的几何量或物理总量 $U$（面积、体积、弧长、功、压力）。什么时候它能写成定积分？必须满足两条：

1. **区间可加性**：把 $[a, b]$ 切成若干小段，整体总量等于各小段分量 $\Delta U_i$ 之和；
2. **局部线性主部存在**：在典型小区间 $[x, x + \mathrm{d}x]$ 上，真实小增量 $\Delta U$ 可以写成“某连续函数 $f(x)$ 乘以 $\mathrm{d}x$ + 比 $\mathrm{d}x$ 高阶的无穷小 $o(\mathrm{d}x)$”。

把那个高阶无穷小尾巴 $o(\mathrm{d}x)$ 削掉，剩下的线性主部 $\mathrm{d}U = f(x)\,\mathrm{d}x$ 就叫**微元（元素）**；当分割无限加细（$\|\pi\| \to 0$）累加 $n$ 项时，$n$ 个 $o(\Delta x_i)$ 加起来的总误差依然趋于 $0$，而主部之和就精确收敛为定积分 $U = \int_a^b f(x)\,\mathrm{d}x$！

**为什么算面积、体积可以用平顶矩形/薄圆柱代替斜边（$\mathrm{d}x$），而算弧长和旋转曲面侧面积却绝对不能用水平段 $\mathrm{d}x$ 代替斜边 $\mathrm{d}s$？** 看一眼误差阶数就全明白了：

- **算面积时**：斜顶曲边窄条与平顶矩形 $y\,\mathrm{d}x$ 差的是顶上一个小曲边三角形，底是 $\mathrm{d}x$、高是 $\Delta y \approx y'\,\mathrm{d}x$，面积误差是 $\frac{1}{2}\mathrm{d}x \cdot \Delta y \sim \frac{1}{2}y'(\mathrm{d}x)^2 = o(\mathrm{d}x)$，确确实实是高阶无穷小，累加后归零！
- **算弧长与侧面积时**：斜线段微元长 $\mathrm{d}s = \sqrt{(\mathrm{d}x)^2 + (\mathrm{d}y)^2} = \sqrt{1 + (y')^2}\,\mathrm{d}x$，它与水平段 $\mathrm{d}x$ 之比是 $\sqrt{1 + (y')^2} \neq 1$！如果偷懒把 $\mathrm{d}s$ 换成 $\mathrm{d}x$，丢掉的不是高阶小尾巴 $o(\mathrm{d}x)$，而是**同阶的倍数比例**（就像走无数级极细的直角楼梯去逼近 $45^\circ$ 斜坡，楼梯横竖总长永远是 $2$，而真实斜坡长是 $\sqrt{2}$！）。所以凡涉及曲线长度和侧面积，必须老老实实用弧微分 $\mathrm{d}s$！

## 平面图形面积：三套坐标系微元对照

画草图定交点后，根据边界方程的给出形式选择最顺手的切片方向：

- **直角坐标系**：
  - 竖直切窄条（$X$ 型区域，$a \le x \le b$）：$\mathrm{d}A = \bigl[y_{\text{上}}(x) - y_{\text{下}}(x)\bigr]\,\mathrm{d}x \implies A = \int_a^b \bigl[y_{\text{上}}(x) - y_{\text{下}}(x)\bigr]\,\mathrm{d}x$；
  - 水平切窄条（$Y$ 型区域，$c \le y \le d$）：$\mathrm{d}A = \bigl[x_{\text{右}}(y) - x_{\text{左}}(y)\bigr]\,\mathrm{d}y \implies A = \int_c^d \bigl[x_{\text{右}}(y) - x_{\text{左}}(y)\bigr]\,\mathrm{d}y$。（遇到抛物线 $y^2 = 2x$ 与直线 $y = x - 4$ 围成的区域，竖切要在拐弯处分两段积分，改用横切对 $y$ 积分一段到底！）
- **参数方程曲线** $x = x(t),\ y = y(t)$ 与 $x$ 轴围成的面积：直接把 $y = y(t)$ 和 $\mathrm{d}x = x'(t)\,\mathrm{d}t$ 代入竖切公式（注意让 $x(t)$ 从左往右单调走，或整体加绝对值）：

$$
A = \int_\alpha^\beta |y(t)| \cdot |x'(t)|\,\mathrm{d}t \quad (\text{当 } x(\alpha) < x(\beta) \text{ 且 } x'(t) \ge 0, y(t) \ge 0 \text{ 时即 } \int_\alpha^\beta y(t)x'(t)\,\mathrm{d}t).
$$

- **极坐标系曲线 $r = r(\theta)\ (\alpha \le \theta \le \beta)$**：从极点 $O$ 发出的射线按小夹角 $\mathrm{d}\theta$ 切出的是**小扇形**而不是小矩形！半径为 $r$、圆心角为 $\mathrm{d}\theta$ 的扇形面积是 $\mathrm{d}A = \frac{1}{2}r^2(\theta)\,\mathrm{d}\theta$，故

$$
A = \frac{1}{2}\int_\alpha^\beta r^2(\theta)\,\mathrm{d}\theta \quad \left(\text{夹在内外两曲线间则为 } \frac{1}{2}\int_\alpha^\beta \bigl[r_{\text{外}}^2(\theta) - r_{\text{内}}^2(\theta)\bigr]\,\mathrm{d}\theta\right).
$$

（极坐标最易错的是**积分上下限 $\alpha, \beta$**：例如双纽线 $r^2 = a^2\cos 2\theta$ 右半瓣的上下边界发生在 $r = 0 \iff \cos 2\theta = 0 \iff \theta = \pm\frac{\pi}{4}$，利用对称性算第一象限 $[0, \frac{\pi}{4}]$ 乘以 $4$ 即得全图两瓣总面积 $4 \times \frac{1}{2}\int_0^{\pi/4} a^2\cos 2\theta\,\mathrm{d}\theta = a^2$！）

## 立体体积：圆盘垫圈法 vs 柱壳法怎么选

如果已知垂直于 $x$ 轴的每个横截面面积函数 $S(x)$（如底面为圆、横截面全是正三角形的立体），直接积分 $V = \int_a^b S(x)\,\mathrm{d}x$。考得最多的是平面区域 $D$ **绕某条直线旋转一周**生成的旋转体体积——手里同时握好**圆盘/垫圈法**和**柱壳法**，考场上能避开一切恶心反函数！

| 方法名称 | 切片方向与几何微元形状 | 标准微元公式（记清几何距离！） | 绕任意直线 $x = c$ 或 $y = d$ 怎么写？ |
| --- | --- | --- | --- |
| **圆盘 / 垫圈法** | **垂直于旋转轴**切一刀，切出来是带孔圆环垫圈，厚度为沿轴方向的微分 | $\mathrm{d}V = \pi\bigl(R_{\text{外}}^2 - r_{\text{内}}^2\bigr)\,\mathrm{d}(\text{轴坐标})$ | $D: 0 \le y \le f(x)$ 绕水平线 $y = -h\ (h>0)$ 转：外径 $f(x)+h$，内径 $h$，$\mathrm{d}V = \pi\bigl[(f(x)+h)^2 - h^2\bigr]\,\mathrm{d}x$ |
| **柱壳法（剥洋葱法）** | **平行于旋转轴**切窄条，转一圈卷成薄圆筒壳，展开就是长 $2\pi\rho$、高 $H$、厚 $\mathrm{d}w$ 的长方体薄板！ | $\mathrm{d}V = 2\pi \cdot (\text{窄条到旋转轴距离 } \rho) \cdot (\text{窄条高度 } H)\,\mathrm{d}(\text{垂直轴坐标})$ | $D: a \le x \le b,\ y_1(x) \le y \le y_2(x)$ **绕竖直线 $x = c$ 转**：半径 $\rho = \lvert x - c \rvert$，高 $H = y_2(x) - y_1(x)$，$\mathrm{d}V = 2\pi\lvert x - c \rvert[y_2(x)-y_1(x)]\,\mathrm{d}x$！ |

**考场一秒选法口诀**：若边界天然写成 $y = f(x)$（对 $x$ 好积、反解 $x = f^{-1}(y)$ 很难或要分段）：

- **绕水平轴（$x$ 轴或 $y = d$）转 $\implies$ 用圆盘/垫圈法**（对 $x$ 积分）；
- **绕竖直轴（$y$ 轴或 $x = c$）转 $\implies$ 用柱壳法**（还是对 $x$ 积分！连反函数都不用解！）。

**思考与小练 1**（2023 秋期末真题四）：已知抛物线弧 $y = x^2\ (0 < x < 1)$。

1. 求该曲线弧上一点 $M(c, d)$ 的坐标，使得由 $y = x^2,\ y = 0,\ x = c$ 所围平面图形 $D_1$ 的面积，等于由 $y = x^2,\ y = 1,\ x = c$ 所围平面图形 $D_2$ 的面积；
2. 分别计算 (1) 中的两个平面图形 $D_1$ 与 $D_2$ **绕竖直线 $x = c$** 旋转一周所得旋转体的体积 $V_1$ 与 $V_2$。（提示：分别试试柱壳法对 $x$ 积分和圆盘法对 $y$ 积分，体会绕非坐标轴旋转时半径 $|x - c|$ 怎么列式！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先画一张清晰的 $[0, 1] \times [0, 1]$ 正方形草图！抛物线 $y = x^2$ 从 $(0,0)$ 连到 $(1,1)$，竖直线 $x = c$ 把左下方曲边三角形 $D_1$（$0 \le x \le c,\ 0 \le y \le x^2$）和右上方曲边三角形 $D_2$（$c \le x \le 1,\ x^2 \le y \le 1$）分在两侧。第 2 问绕竖直线 $x = c$ 旋转，用**柱壳法**直接对 $x$ 积分全是简单多项式，连 $\sqrt{y}$ 的分数次幂都不用算！我们把柱壳法写出来，并用圆盘法对账。

**完整解答**：

**（1）求点 $M(c, d)$**：区域 $D_1$ 的面积为 $A_1 = \int_0^c x^2\,\mathrm{d}x = \frac{c^3}{3}$；区域 $D_2$ 的面积为 $A_2 = \int_c^1 (1 - x^2)\,\mathrm{d}x = (1 - c) - \frac{1 - c^3}{3} = \frac{2}{3} - c + \frac{c^3}{3}$。令 $A_1 = A_2$：

$$
\frac{c^3}{3} = \frac{2}{3} - c + \frac{c^3}{3} \implies c = \frac{2}{3}.
$$

代入抛物线方程得 $d = c^2 = \frac{4}{9}$，故点 $M$ 坐标为 $\left(\frac{2}{3}, \frac{4}{9}\right)$。

**（2）用柱壳法求绕直线 $x = \frac{2}{3}$ 旋转的体积**：

- **对 $D_1\ (0 \le x \le \frac{2}{3},\ 0 \le y \le x^2)$**：竖窄条位于旋转轴 $x = \frac{2}{3}$ 左侧，到旋转轴的距离为 $\rho_1 = \frac{2}{3} - x$，高度为 $x^2$，故

$$
V_1 = 2\pi \int_0^{\frac{2}{3}} \left(\frac{2}{3} - x\right)x^2\,\mathrm{d}x = 2\pi \left[\frac{2}{9}x^3 - \frac{1}{4}x^4\right]_0^{\frac{2}{3}} = 2\pi \left(\frac{16}{243} - \frac{4}{81}\right) = 2\pi \cdot \frac{4}{243} = \frac{8\pi}{243}.
$$

- **对 $D_2\ (\frac{2}{3} \le x \le 1,\ x^2 \le y \le 1)$**：竖窄条位于旋转轴 $x = \frac{2}{3}$ 右侧，到旋转轴的距离为 $\rho_2 = x - \frac{2}{3}$，高度为 $1 - x^2$，故

$$
V_2 = 2\pi \int_{\frac{2}{3}}^1 \left(x - \frac{2}{3}\right)(1 - x^2)\,\mathrm{d}x = 2\pi \int_{\frac{2}{3}}^1 \left(-x^3 + \frac{2}{3}x^2 + x - \frac{2}{3}\right)\mathrm{d}x
$$

$$
= 2\pi \left[-\frac{1}{4}x^4 + \frac{2}{9}x^3 + \frac{1}{2}x^2 - \frac{2}{3}x\right]_{\frac{2}{3}}^1 = 2\pi \left[\left(-\frac{7}{36}\right) - \left(-\frac{4}{81} + \frac{16}{243} + \frac{2}{9} - \frac{4}{9}\right)\right] = \frac{11\pi}{486}.
$$

（若改用水平圆盘法验算 $V_2$：当 $\frac{4}{9} \le y \le 1$ 时水平半径为 $\sqrt{y} - \frac{2}{3}$，$V_2 = \pi \int_{4/9}^1 (\sqrt{y} - \frac{2}{3})^2\,\mathrm{d}y = \pi\left[\frac{y^2}{2} - \frac{8}{9}y^{3/2} + \frac{4}{9}y\right]_{4/9}^1 = \pi\left(\frac{1}{18} - \frac{8}{243}\right) = \frac{11\pi}{486}$，两种切法分毫不差！）

**易错提醒**：绕直线 $x = c$ 旋转时，千万别惯性思维把柱壳半径写成 $x$（或把圆盘半径写成 $\sqrt{y}$）！旋转半径永远是**微元点到实际旋转轴 $x = c$ 的垂直距离 $|x - c|$**！

</details>

## 平面曲线弧长、旋转曲面侧面积与曲率

### 弧微分 $\mathrm{d}s$ 的三种坐标形式与侧面积公式

由直角三角形勾股定理 $(\mathrm{d}s)^2 = (\mathrm{d}x)^2 + (\mathrm{d}y)^2$，分别提出 $\mathrm{d}x$、$\mathrm{d}t$ 或代入极坐标 $x = r\cos\theta,\ y = r\sin\theta$（化简后交叉项恰好抵消剩 $r^2 + (r')^2$！），立刻得到**弧微分的三大标准形式**：

$$
\mathrm{d}s = \begin{cases}
\sqrt{1 + [y'(x)]^2}\,\mathrm{d}x, & \text{直角坐标 } y = y(x)\ (a \le x \le b), \\
\sqrt{[x'(t)]^2 + [y'(t)]^2}\,\mathrm{d}t, & \text{参数方程 } x = x(t), y = y(t)\ (\alpha \le t \le \beta), \\
\sqrt{r^2(\theta) + [r'(\theta)]^2}\,\mathrm{d}\theta, & \text{极坐标 } r = r(\theta)\ (\alpha \le \theta \le \beta).
\end{cases}
$$

把 $\mathrm{d}s$ 直接从起点积到终点就是**平面曲线弧长 $L = \int \mathrm{d}s$**；而将一段光滑曲线弧绕某条轴旋转一周生成的**旋转曲面侧面积 $S$**，微元是半径为“曲线上点到旋转轴距离”、母线长为 $\mathrm{d}s$ 的小圆台侧面积：

- **绕 $x$ 轴旋转**：$S_x = 2\pi \int |y|\,\mathrm{d}s$；
- **绕 $y$ 轴旋转**：$S_y = 2\pi \int |x|\,\mathrm{d}s$。

根据曲线给的是直角坐标、参数方程还是极坐标，直接把上面对应的 $\mathrm{d}s$ 往里一套即可，根本不用死记六条公式！

### 曲率与曲率半径：曲线弯得有多急

同样走过单位弧长 $\Delta s$，切线倾角 $\alpha$ 转过的角度 $|\Delta \alpha|$ 越大，曲线就弯得越急。定义曲线在一点处的**曲率**为 $K = \left|\frac{\mathrm{d}\alpha}{\mathrm{d}s}\right|$。利用 $\tan\alpha = y' \implies \alpha = \arctan y' \implies \mathrm{d}\alpha = \frac{y''}{1 + (y')^2}\,\mathrm{d}x$，除以 $\mathrm{d}s = \sqrt{1 + (y')^2}\,\mathrm{d}x$，立得直角坐标与参数方程下的**曲率公式**：

$$
K = \frac{|y''|}{\bigl[1 + (y')^2\bigr]^{\frac{3}{2}}}, \qquad K_{\text{参数}} = \frac{|x'(t)y''(t) - x''(t)y'(t)|}{\bigl([x'(t)]^2 + [y'(t)]^2\bigr)^{\frac{3}{2}}}.
$$

当 $K \neq 0$ 时，它的倒数 $\rho = \frac{1}{K}$ 称为该点处的**曲率半径**（即在该点与曲线二阶相切贴合的密切圆半径：直线的 $y'' = 0$ 故曲率为 $0$；半径为 $R$ 的圆处处曲率恒为 $\frac{1}{R}$，曲率半径就是 $R$）。

**思考与小练 2**（2022 秋期末真题六(1) & 2024 秋期末选 3 组合）：

1. 求变上限积分曲线 $y = \int_{-\frac{\pi}{4}}^x \sqrt{\cos 2t}\,\mathrm{d}t$ 在区间 $\left[-\frac{\pi}{4}, \frac{\pi}{4}\right]$ 上的弧长；
2. 设曲线 $L$ 是圆弧 $y = 1 - \sqrt{1 - x^2}\ (0 \le x \le 1)$，将曲线 $L$ 绕 $x$ 轴旋转一周产生旋转曲面 $\Sigma$，求 $\Sigma$ 的侧面积。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第 1 题用微积分基本定理求导 $y'(x) = \sqrt{\cos 2x}$，代入 $\sqrt{1 + (y')^2} = \sqrt{1 + \cos 2x} = \sqrt{2\cos^2 x} = \sqrt{2}|\cos x|$，半倍角直接脱掉根号！第 2 题绕 $x$ 轴转套 $S = 2\pi \int_0^1 y\sqrt{1 + (y')^2}\,\mathrm{d}x$，注意 $x = 1$ 时 $y'(x) = \frac{x}{\sqrt{1 - x^2}} \to +\infty$ 虽然是瑕积分（几何上是竖直切线），但和 $\mathrm{d}s$ 化简后分母 $\sqrt{1 - x^2}$ 非常温和（或者改用圆的参数方程 $x = \sin\theta,\ y = 1 - \cos\theta,\ \theta \in [0, \frac{\pi}{2}]$ 计算，彻底避开根式分母奇点！两种方法我们都掌握！）。

**完整解答**：

**（1）** 在 $\left(-\frac{\pi}{4}, \frac{\pi}{4}\right)$ 上求导得 $y'(x) = \sqrt{\cos 2x}$。利用二倍角公式 $1 + \cos 2x = 2\cos^2 x$ 及 $\cos x \ge 0\ \left(x \in \left[-\frac{\pi}{4}, \frac{\pi}{4}\right]\right)$：

$$
L = \int_{-\frac{\pi}{4}}^{\frac{\pi}{4}} \sqrt{1 + [y'(x)]^2}\,\mathrm{d}x = \int_{-\frac{\pi}{4}}^{\frac{\pi}{4}} \sqrt{1 + \cos 2x}\,\mathrm{d}x = \sqrt{2}\int_{-\frac{\pi}{4}}^{\frac{\pi}{4}} \cos x\,\mathrm{d}x = \sqrt{2}\bigl[\sin x\bigr]_{-\frac{\pi}{4}}^{\frac{\pi}{4}} = \sqrt{2} \cdot \sqrt{2} = 2.
$$

**（2）** 对 $y = 1 - \sqrt{1 - x^2}\ (0 \le x < 1)$ 求导得 $y' = \frac{x}{\sqrt{1 - x^2}}$，计算弧微分：

$$
\mathrm{d}s = \sqrt{1 + \frac{x^2}{1 - x^2}}\,\mathrm{d}x = \frac{1}{\sqrt{1 - x^2}}\,\mathrm{d}x.
$$

因在 $[0, 1]$ 上 $y = 1 - \sqrt{1 - x^2} \ge 0$，代入绕 $x$ 轴旋转侧面积公式：

$$
S = 2\pi \int_0^1 \bigl(1 - \sqrt{1 - x^2}\bigr) \cdot \frac{1}{\sqrt{1 - x^2}}\,\mathrm{d}x = 2\pi \int_0^1 \left(\frac{1}{\sqrt{1 - x^2}} - 1\right)\mathrm{d}x = 2\pi \bigl[\arcsin x - x\bigr]_0^1 = 2\pi\left(\frac{\pi}{2} - 1\right) = \pi^2 - 2\pi.
$$

（若用参数方程法验算：令 $x = \sin\theta,\ y = 1 - \cos\theta,\ \theta \in [0, \frac{\pi}{2}]$，则 $\mathrm{d}s = \sqrt{\cos^2\theta + \sin^2\theta}\,\mathrm{d}\theta = \mathrm{d}\theta$，于是 $S = 2\pi \int_0^{\pi/2} (1 - \cos\theta)\,\mathrm{d}\theta = 2\pi(\frac{\pi}{2} - 1) = \pi^2 - 2\pi$，连瑕点都没了！）

**易错提醒**：凡是遇到圆弧 $x^2 + (y - b)^2 = R^2$ 的弧长或侧面积，用圆心角参数化 $\mathrm{d}s = R\,\mathrm{d}\theta$ 比直角坐标根式求导快三倍且零奇点风险！

</details>

## 定积分的物理应用三模型

物理应用题考的就是“建坐标系 + 切薄片写微元 $\mathrm{d}U$”，记住冯伟老师课件里反复强调的三个核心模型：

### 1. 变力沿直线做功与水池抽水做功

- 沿 $x$ 轴变力 $F(x)$ 从 $a$ 推到 $b$ 做功：$W = \int_a^b F(x)\,\mathrm{d}x$（如弹簧胡克定律 $F = kx$、万有引力/静电力 $F = \frac{k}{r^2}$）；
- **容器抽水做功（分层切片！）**：不同深度的水被提升到池口的路程不同！建竖直坐标轴（例如液面或池底为原点，设水深坐标 $y \in [a, b]$），在高度 $y$ 处水平切一层厚为 $\mathrm{d}y$ 的薄水片，它的体积是横截面积 $A(y)\,\mathrm{d}y$，所受重力是 $\mathrm{d}G = \rho g A(y)\,\mathrm{d}y$，把这层水克服重力提到高度为 $H$ 的出水口需要走的路程是 $(H - y)$，故功微元为

$$
\mathrm{d}W = \rho g (H - y) A(y)\,\mathrm{d}y \implies W = \int_a^b \rho g (H - y) A(y)\,\mathrm{d}y.
$$

### 2. 竖直挡水闸门的液体静压力（水平切窄条）

静止液体在深度 $h$ 处的压强是 $p = \rho g h$（帕斯卡定律：向各个方向压强相等！）。竖直插在水里的平板，越往下压强越大，所以**必须水平切窄条**——这样同一窄条上各点的淹没深度 $h(y)$ 才相同！设深度 $h(y)$ 处闸门的水平宽度为 $w(y)$，窄条面积 $\mathrm{d}A = w(y)\,\mathrm{d}y$，压力微元就是压强乘面积：

$$
\mathrm{d}P = \rho g \, h(y) \, w(y)\,\mathrm{d}y \implies P = \int_c^d \rho g \, h(y) \, w(y)\,\mathrm{d}y.
$$

### 3. 细杆质量、质心与转动惯量

线密度为 $\lambda(x)$ 的细杆 $[a, b]$，质量微元 $\mathrm{d}m = \lambda(x)\,\mathrm{d}x$，总质量 $M = \int_a^b \lambda(x)\,\mathrm{d}x$，质心横坐标 $\bar{x} = \frac{\int_a^b x\lambda(x)\,\mathrm{d}x}{\int_a^b \lambda(x)\,\mathrm{d}x}$，绕原点的转动惯量 $I_O = \int_a^b x^2 \lambda(x)\,\mathrm{d}x$。

**思考与小练 3**（物理微元建模实战）：一半径为 $R$ 的半球形蓄水池（开口朝上，池口与地面平齐）内盛满了水（水的密度为 $\rho$，重力加速度为 $g$）。求将满池水全部抽出池口至少需要做多少功？（提示：把原点建在球心（即池口正中央）令竖直向下为 $x$ 轴正方向最省事！此时水深就是 $x \in [0, R]$，提取高度也是 $x$！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：建坐标系的好坏直接决定积分难易度！以池口圆心为原点 $O$，竖直向下为 $x$ 轴正方向，则水池从池口 $x = 0$ 延伸到池底 $x = R$。在深度 $x$ 处水平切一层厚 $\mathrm{d}x$ 的圆形水片：由球面勾股定理知该圆截面的半径 $r$ 满足 $r^2 + x^2 = R^2 \implies r^2 = R^2 - x^2$（连根号都不用开，因为面积 $\pi r^2 = \pi(R^2 - x^2)$！），而把深度 $x$ 处的水提到池口 $x = 0$ 走的路程恰好就是 $x$！

**完整解答**：以半球池口圆心为坐标原点 $O$，竖直向下为 $x$ 轴正方向，则水体分布在 $x \in [0, R]$。在任意深度 $[x, x + \mathrm{d}x]$ 处取水平薄圆水片：

- 该截面圆半径 $r(x)$ 满足 $[r(x)]^2 = R^2 - x^2$，体积微元为 $\mathrm{d}V = \pi(R^2 - x^2)\,\mathrm{d}x$；
- 薄水片所受重力为 $\mathrm{d}G = \rho g \,\mathrm{d}V = \pi \rho g (R^2 - x^2)\,\mathrm{d}x$；
- 提升至池口（$x = 0$）的铅直位移为 $x$，故克服重力做功微元为

$$
\mathrm{d}W = x \cdot \mathrm{d}G = \pi \rho g \, x(R^2 - x^2)\,\mathrm{d}x.
$$

在 $[0, R]$ 上积分得最少需做功：

$$
W = \pi \rho g \int_0^R \bigl(R^2 x - x^3\bigr)\,\mathrm{d}x = \pi \rho g \left[\frac{1}{2}R^2 x^2 - \frac{1}{4}x^4\right]_0^R = \frac{1}{4}\pi \rho g R^4.
$$

**易错提醒**：很多同学误把整个半球水的总体积 $\frac{2}{3}\pi R^3$ 乘上水深的一半 $\frac{R}{2}$ 算出 $\frac{1}{3}\pi\rho g R^4$——错了！因为上宽下窄的半球上面水多、下面水少，质心不在深度 $\frac{R}{2}$ 处，而是在 $\frac{3}{8}R$ 处（$\frac{2}{3}\pi R^3 \rho g \times \frac{3}{8}R = \frac{1}{4}\pi\rho g R^4$）！用分层微元积分才绝不会错。

</details>
