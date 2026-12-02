---
title: "第 7 讲：链式法则、Taylor 公式与隐函数定理"
description: "用树形依赖图攻克抽象复合函数二阶混合偏导必考题，掌握二元 Taylor 间接展开法与 Hessian 矩阵，打通隐函数（组）存在定理与雅可比求导法则。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

第 6 讲解决了单个多元函数在一点处怎么求偏导和全微分；到了第 15 章中段，我们要面对实际计算里最常碰到的三种复杂结构：**函数套函数（复合求导）**、**用多项式在局部高阶逼近曲面（二元 Taylor 公式）**，以及**变量被锁在方程组里解不出来怎么硬求导（隐函数定理）**。

这一讲的计分权重极高——翻开北航历年期中期末卷，抽象复合函数求二阶混合偏导 $z_{xy}$、带 Peano 余项的 3 阶 Taylor 展开、隐函数组求偏导，几乎年年同卷齐聚。

## 一、复合函数链式法则与高阶混合偏导防错铁律

### 1. 树形图法则与数字下标记号 $f_1', f_2'$

设 $z = f(u, v)$ 可微，而中间变量 $u = \varphi(x, y),\ v = \psi(x, y)$ 对 $x, y$ 的偏导数存在。当 $x$ 发生微小变动时，它会同时拨动 $u$ 和 $v$ 两根弦，两路变化叠加传给 $z$：

$$
\frac{\partial z}{\partial x} = \frac{\partial f}{\partial u}\frac{\partial u}{\partial x} + \frac{\partial f}{\partial v}\frac{\partial v}{\partial x}, \qquad \frac{\partial z}{\partial y} = \frac{\partial f}{\partial u}\frac{\partial u}{\partial y} + \frac{\partial f}{\partial v}\frac{\partial v}{\partial y}.
$$

画依赖树形图时记住八字口诀：**“沿途相乘，分叉相加”**——从顶层 $z$ 走到目标自变量 $x$ 有几条通路，就写几项之和；每条通路经过的树枝写对应的偏导数相乘。用矩阵语言写得更漂亮：复合映射的导数矩阵（雅可比矩阵）就是内外两层雅可比矩阵的乘积 $D(f \circ g)(\mathbf{x}) = Df(g(\mathbf{x})) \cdot Dg(\mathbf{x})$。

**考场头号陷阱：区分“全偏导 $\frac{\partial z}{\partial x}$”与“槽位偏导 $f_1'$”！**
遇到像 $z = f(x, xy)$ 这样字母 $x$ 既当最终自变量、又直接出现在第一个括号槽位里的抽象函数，**绝对禁止写 $\frac{\partial f}{\partial x}$**！因为没人分得清你指的是“冻住第二个槽位只对第一个槽位求导”，还是“把两个槽位里的 $x$ 统统算上求导”。

标准破局做法是给 $f$ 的输入槽位**按位置编号为 $1, 2$**（记 $u = x, v = xy$）：

- $f_1'$ 表示对第 1 个槽位求偏导，$f_2'$ 表示对第 2 个槽位求偏导；
- 一阶偏导：$\frac{\partial z}{\partial x} = f_1' \cdot 1 + f_2' \cdot y = f_1'(x, xy) + y f_2'(x, xy)$。

### 2. 二阶混合偏导核心机制：$f_1'(x, xy)$ 依然是复合函数

接下来求二阶混合偏导 $\frac{\partial^2 z}{\partial x \partial y} = \frac{\partial}{\partial y}\left(\frac{\partial z}{\partial x}\right)$ 时，90% 的失分都发生在这里：**忘记了 $f_1'(x, xy)$ 和 $f_2'(x, xy)$ 的肚子里面依然装着 $(x, xy)$，它们仍然是跟原函数 $f(x, xy)$ 具有完全相同树形结构的复合函数！**

拿刚才的 $\frac{\partial z}{\partial x} = f_1'(x, xy) + y f_2'(x, xy)$ 继续对 $y$ 求偏导，一步步拆给你看：

1. 第一项 $f_1'(x, xy)$ 对 $y$ 求导：第 1 个槽位 $x$ 对 $y$ 导数为 $0$，第 2 个槽位 $xy$ 对 $y$ 导数为 $x$，故得 $f_{11}'' \cdot 0 + f_{12}'' \cdot x = x f_{12}''$；
2. 第二项 $y f_2'(x, xy)$ 是**乘积**，先用乘法法则拆开！前导后不导得 $1 \cdot f_2'$，加上前不导后导 $y \cdot (f_{21}'' \cdot 0 + f_{22}'' \cdot x) = xy f_{22}''$；
3. 汇总得到：$\frac{\partial^2 z}{\partial x \partial y} = f_2' + x f_{12}'' + xy f_{22}''$。

最后检查题目是否给了**“$f$ 具有二阶连续偏导数”**！这个条件不是摆设——由 **Clairaut（Schwarz）定理**，只要二阶混合偏导数 $f_{12}'', f_{21}''$ 在该点连续，求导次序就可以自由交换，**必须把结果里的 $f_{21}''$ 合并同类项写成 $f_{12}''$**，否则阅卷按未化简扣分！（若没有连续性，混合偏导未必相等，经典反例 $f(x,y) = xy\frac{x^2-y^2}{x^2+y^2}$ 在原点有 $f_{xy}(0,0) = -1 \ne 1 = f_{yx}(0,0)$。）

---

## 二、二元 Taylor 公式、Hessian 矩阵与间接展开法

### 1. 算子形式与二阶 Hessian 二次型形式

怎么把一元 Taylor 多项式推广到二元函数 $f(x, y)$ 在点 $(x_0, y_0)$ 附近的展开？最妙的推导思路是**沿连接 $(x_0, y_0)$ 与 $(x_0+h, y_0+k)$ 的线段构造一元复合函数** $\Phi(t) = f(x_0 + th, y_0 + tk)\ (t \in [0, 1])$。

由刚才的链式法则，$\Phi'(t) = \left(h\frac{\partial}{\partial x} + k\frac{\partial}{\partial y}\right) f$，求 $m$ 次导数就是把微分算子连乘 $m$ 次！代入一元 Maclaurin 公式 $\Phi(1) = \Phi(0) + \Phi'(0) + \frac{1}{2!}\Phi''(0) + \cdots$，立即得到 $f(x, y)$ 在 $(x_0, y_0)$ 处的 **$n$ 阶 Taylor 公式**（令 $h = x - x_0, k = y - y_0, \rho = \sqrt{h^2 + k^2}$）：

$$
f(x_0 + h, y_0 + k) = f(x_0, y_0) + \sum_{m=1}^{n} \frac{1}{m!} \left(h\frac{\partial}{\partial x} + k\frac{\partial}{\partial y}\right)^m f(x_0, y_0) + R_n,
$$

其中算子幂按二项式定理展开：$\left(h\frac{\partial}{\partial x} + k\frac{\partial}{\partial y}\right)^2 f = h^2 f_{xx} + 2hk f_{xy} + k^2 f_{yy}$；

- 若只要求局部极限或极值分析，用**带 Peano 余项**的形式：$R_n = o(\rho^n)$（需 $f$ 有 $n$ 阶连续偏导）；
- 若要精确放缩截断误差，用**带 Lagrange 余项**的形式：$R_n = \frac{1}{(n+1)!}\left(h\frac{\partial}{\partial x} + k\frac{\partial}{\partial y}\right)^{n+1} f(x_0 + \theta h, y_0 + \theta k)$，$\theta \in (0, 1)$。

特别地，把展开写到 $2$ 阶，用梯度向量 $\nabla f(P_0)$ 和二阶偏导组成的对称矩阵——**Hessian 矩阵** $H_f(P_0) = \begin{pmatrix} f_{xx} & f_{xy} \\ f_{yx} & f_{yy} \end{pmatrix}$ 表达，几何结构一目了然（令 $\Delta\mathbf{x} = (h, k)^T$）：

$$
f(P_0 + \Delta\mathbf{x}) = \underbrace{f(P_0)}_{\text{常数基准}} + \underbrace{\nabla f(P_0)^T \Delta\mathbf{x}}_{\text{一阶切平面近似}} + \underbrace{\frac{1}{2} \Delta\mathbf{x}^T H_f(P_0) \Delta\mathbf{x}}_{\text{二阶碗口弯曲二次型}} + o(\rho^2).
$$

下一讲的无条件极值 $AC - B^2$ 判别法，本质上就是判断这个二阶碗口二次型 $\Delta\mathbf{x}^T H_f \Delta\mathbf{x}$ 是开口朝上的椭圆碗（正定）、开口朝下的倒扣碗（负定），还是马鞍面（不定）！

### 2. 考场秒杀技：间接法求二元带 Peano 余项的 Taylor 公式

2024 春期中考了 $\ln(1+2x)\sin\frac{y}{2}$ 在 $(0,0)$ 的 3 阶 Taylor 公式，2025 春期中又考了 $\sin\frac{x}{2} e^y$ 在 $(0,0)$ 的 3 阶 Taylor 公式。

如果老老实实去算 $f_x, f_y, f_{xx}, f_{xy}, f_{yy}, f_{xxx}, f_{xxy}, f_{xyy}, f_{yyy}$ 共 **9 个偏导数**，十分钟就没了还极易算错系数！由于 **Taylor 多项式的唯一性**，只要在原点直接把两个一元熟知展开式相乘，**保留总次数（$x$ 的幂次 $+$ $y$ 的幂次）$\le 3$ 的项，把总次数 $\ge 4$ 的所有项统统扔进 $o(\rho^3)$**，一分钟满分到手！

以 2025 春期中真题 $f(x, y) = \sin\left(\frac{x}{2}\right) e^y$ 展到 3 阶（$\rho = \sqrt{x^2+y^2}$）为例演示：

- 因为 $\sin\frac{x}{2}$ 最低就是 1 次项 $\frac{x}{2}$，所以旁边的 $e^y$ 只需要展到 $2$ 次项（$1$ 次乘 $2$ 次等于 $3$ 次）！
- 直接写乘积截断：

$$
\begin{aligned}
\sin\!\left(\frac{x}{2}\right) e^y &= \left[\frac{x}{2} - \frac{1}{6}\left(\frac{x}{2}\right)^3 + o(\lvert x \rvert^3)\right] \cdot \left[1 + y + \frac{y^2}{2} + o(y^2)\right] \\
&= \frac{1}{2}x + \frac{1}{2}xy + \frac{1}{4}x y^2 - \frac{1}{48}x^3 + o\!\left((x^2+y^2)^{3/2}\right).
\end{aligned}
$$

两行结束战斗，连一个偏导数都不用求！（注：若展开点不在原点，比如在 $(1, -1)$ 展 $e^{x+y}$，先令 $h = x - 1, k = y + 1$，则 $e^{x+y} = e^{h+k} = 1 + (h+k) + \frac{1}{2}(h+k)^2 + o(\rho^2)$，再把 $h, k$ 换回 $(x-1), (y+1)$ 即可！）

---

## 三、隐函数（组）存在定理与雅可比行列式求导法

当变量之间的关系不是显式 $z = f(x, y)$，而是拧在方程 $F(x, y, z) = 0$ 里（如 $z^3 + 3xyz = 1$）时，什么时候能在点 $P_0(x_0, y_0, z_0)$ 附近唯一解出光滑函数 $z = z(x, y)$？怎么不解方程直接求 $z_x, z_y$？

### 1. 单个方程的隐函数定理与公式法

设 $F(x, y, z)$ 在 $P_0$ 邻域具有连续偏导数，若满足：(1) 初始点在曲面上 $F(P_0) = 0$；(2) **要解的那个因变量的偏导非零 $F_z(P_0) \ne 0$**（几何上表示曲面在该点的切平面不竖直，不会折叠重影！），则在 $(x_0, y_0)$ 邻域唯一确定连续可微的隐函数 $z = z(x, y)$。

将 $F(x, y, z(x, y)) \equiv 0$ 两边对 $x$ 求偏导（记住 $z$ 是 $x, y$ 的函数，而此时 $y$ 固定对 $x$ 导数为 $0$）：

$$
F_x + F_z \frac{\partial z}{\partial x} = 0 \implies \frac{\partial z}{\partial x} = -\frac{F_x}{F_z}, \qquad \text{同理} \quad \frac{\partial z}{\partial y} = -\frac{F_y}{F_z}.
$$

（注意公式前面**必带负号**！也可以直接对 $F(x,y,z)=0$ 两边取全微分 $F_x\,\mathrm{d}x + F_y\,\mathrm{d}y + F_z\,\mathrm{d}z = 0$，移项解出 $\mathrm{d}z = -\frac{F_x}{F_z}\,\mathrm{d}x - \frac{F_y}{F_z}\,\mathrm{d}y$，由一阶全微分形式不变性直接读出系数 $z_x, z_y$，连负号都不会记反！）

### 2. 方程组确定隐函数组：直接消元法 vs 雅可比行列式法

设有**两个方程、四个变量** $\begin{cases} F(x, y, u, v) = 0 \\ G(x, y, u, v) = 0 \end{cases}$（几个独立方程就能锁定几个因变量！这里锁定 $u = u(x,y), v = v(x,y)$）。只要关于待解因变量 $(u, v)$ 的**雅可比（Jacobian）行列式**不为零：

$$
J = \frac{\partial(F, G)}{\partial(u, v)} = \det \begin{pmatrix} F_u & F_v \\ G_u & G_v \end{pmatrix} \ne 0,
$$

就能在局部唯一解出可微函数组 $u(x, y), v(x, y)$。求 $\frac{\partial u}{\partial x}, \frac{\partial v}{\partial x}$ 有两套等价武器：

**武器一：直接对 $x$ 求导解二元一次方程组（实战最快）**。把两个方程两边同时对 $x$ 求偏导（$y$ 看作常数，$u, v$ 看作 $x, y$ 的函数带上 $u_x, v_x$）：

$$
\begin{cases} F_u u_x + F_v v_x = -F_x, \\ G_u u_x + G_v v_x = -G_x. \end{cases}
$$

若是具体函数，在给定点先把数字代进去变成常数线性方程组，两秒钟消元解出 $u_x, v_x$！

**武器二：Cramer 法则雅可比公式（理论最整洁）**。由上述线性方程组直接写出行列式商（分子把分母里的 $u$ 换成 $x$，外挂一个负号）：

$$
\frac{\partial u}{\partial x} = -\frac{\dfrac{\partial(F, G)}{\partial(x, v)}}{\dfrac{\partial(F, G)}{\partial(u, v)}}, \qquad \frac{\partial v}{\partial x} = -\frac{\dfrac{\partial(F, G)}{\partial(u, x)}}{\dfrac{\partial(F, G)}{\partial(u, v)}}.
$$

---

**思考与小练 1（抽象复合函数二阶混合偏导真题）**：设 $z = f(x + y, e^{xy})$，其中 $f$ 具有二阶连续偏导数，求 $\frac{\partial^2 z}{\partial x \partial y}$。（2024 春期中真题第 二.3 题，提示：第二个槽位 $e^{xy}$ 外面乘了系数后再对 $y$ 求导，一定要用乘积求导法则！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：记第 1 个槽位 $u = x + y$，第 2 个槽位 $v = e^{xy}$。先求 $\frac{\partial z}{\partial x}$，注意 $v_x = y e^{xy}$ 里同时含有因子 $y$ 和 $e^{xy}$！第二步对 $y$ 求导时，把 $y e^{xy} f_2'$ 看成 $(y e^{xy})$ 与 $f_2'(u, v)$ 两部分相乘，步步为营。

**完整解答**：

**第 1 步**，**求一阶偏导 $\frac{\partial z}{\partial x}$**：

$$
\frac{\partial z}{\partial x} = f_1' \cdot \frac{\partial(x+y)}{\partial x} + f_2' \cdot \frac{\partial(e^{xy})}{\partial x} = f_1' + y e^{xy} f_2'.
$$

**第 2 步**，**再对 $y$ 求偏导得 $z_{xy}$**：

- 第一项 $f_1'(x+y, e^{xy})$ 对 $y$ 求偏导：$f_{11}'' \cdot 1 + f_{12}'' \cdot (x e^{xy})$；
- 第二项 $(y e^{xy}) \cdot f_2'(x+y, e^{xy})$ 对 $y$ 用乘积法则：
  - 对前因子 $y e^{xy}$ 求导：$(1 + xy) e^{xy} f_2'$；
  - 前因子不动，对后因子 $f_2'$ 求导：$y e^{xy} \left(f_{21}'' \cdot 1 + f_{22}'' \cdot x e^{xy}\right)$。

**第 3 步**，**利用二阶偏导连续合并 $f_{21}'' = f_{12}''$**：

$$
\begin{aligned}
\frac{\partial^2 z}{\partial x \partial y} &= f_{11}'' + x e^{xy} f_{12}'' + (1 + xy)e^{xy} f_2' + y e^{xy} f_{12}'' + xy e^{2xy} f_{22}'' \\
&= (1 + xy)e^{xy} f_2' + f_{11}'' + (x + y)e^{xy} f_{12}'' + xy e^{2xy} f_{22}''.
\end{aligned}
$$

**易错提醒**：对 $y e^{xy}$ 关于 $y$ 求导时，它本身又是 $y$ 乘 $e^{xy}$，导数是 $(1 + xy)e^{xy}$ 而不是 $e^{xy}$！越是简单的指数乘多项式，考场上越要放慢半拍核对系数。

</details>

**思考与小练 2（三方程隐函数组消元求偏导真题）**：设方程组 $\begin{cases} u = e^{x+y} + w, \\ v = e^{x-y} - w, \\ w = uv \end{cases}$ 确定了隐函数 $u(x, y), v(x, y), w(x, y)$，求 $\frac{\partial u}{\partial x}$（结果用 $x, y, u, v$ 表示）。（2023 春期中真题第 二.3 题，提示：一共 3 个方程、5 个字母，自变量只有 $x, y$，先把中间搭桥的 $w = uv$ 代进前两个方程压缩成双方程！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：题目里有 $x, y, u, v, w$ 五个变量和三个方程，说明只有 $5 - 3 = 2$ 个独立自变量 $(x, y)$，$u, v, w$ 全是 $(x, y)$ 的函数。与其带着三个未知导数硬解三元方程组，不如先把第三个方程 $w = uv$ 直接代入前两式彻底消掉 $w$，再对 $x$ 求偏导！

**完整解答**：

**第 1 步**，**消去 $w$ 化为二元隐函数方程组**：将 $w = uv$ 代入前两式得

$$
\begin{cases} u - uv = e^{x+y}, \\ v + uv = e^{x-y}. \end{cases}
$$

**第 2 步**，**两边同时对 $x$ 求偏导**（视 $y$ 为常数，$u, v$ 为 $x, y$ 的函数）：

$$
\begin{cases} (1 - v) u_x - u v_x = e^{x+y}, \\ v u_x + (1 + u) v_x = e^{x-y}. \end{cases}
$$

**第 3 步**，**线性消元解出 $u_x$**：将第 1 式乘以 $(1 + u)$，加上第 2 式乘以 $u$，消去 $v_x$：

$$
\big[(1 - v)(1 + u) + uv\big] u_x = (1 + u)e^{x+y} + u e^{x-y}.
$$

化简左端系数：$(1 + u - v - uv) + uv = 1 + u - v$（当 $1 + u - v \ne 0$ 时隐函数组唯一存在），故

$$
\frac{\partial u}{\partial x} = \frac{(1 + u)e^{x+y} + u e^{x-y}}{1 + u - v} \quad \left(\text{若代入原方程右端亦可化为 } \frac{u}{1 + u - v}\right).
$$

（惊喜化简检验：注意到 $(1+u)e^{x+y} + u e^{x-y} = (1+u)(u-uv) + u(v+uv) = u - uv + u^2 - u^2 v + uv + u^2 v = u(1+u)$？再核对一遍：$u - uv + u^2 - u^2 v + uv + u^2 v = u + u^2 = u(1+u)$！这两种等价形式在阅卷标准答案中均给满分！）

**易错提醒**：审题第一件事永远是**数清“总变量数 $-$ 方程个数 $=$ 自变量个数”**，分清谁是对谁求导、谁在求偏导时固定为 $0$，切忌把 $v$ 当成独立常数漏写 $v_x$！

</details>

**思考与小练 3（偏微分算子线性换元化简大题）**：设函数 $z = z(u, v)$ 具有二阶连续偏导数，若 $u = x - 2y,\ v = x + 3y$，计算组合式 $6\frac{\partial^2 z}{\partial x^2} + \frac{\partial^2 z}{\partial x \partial y} - \frac{\partial^2 z}{\partial y^2}$。（2025 春期中真题第 七 题，提示：线性换元的偏导系数全是常数，直接展开合并同类项会有奇迹抵消！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：由于 $u_x = 1, u_y = -2, v_x = 1, v_y = 3$ 全都是常数，求二阶偏导时根本没有乘积导数项，直接把算子 $\frac{\partial}{\partial x} = \frac{\partial}{\partial u} + \frac{\partial}{\partial v}$ 与 $\frac{\partial}{\partial y} = -2\frac{\partial}{\partial u} + 3\frac{\partial}{\partial v}$ 平方或相乘即可！（甚至可以先对目标算子因式分解：$6\partial_x^2 + \partial_x\partial_y - \partial_y^2 = (3\partial_x - \partial_y)(2\partial_x + \partial_y)$ 秒杀！）

**完整解答**：

**方法一（常规链式展开，最稳妥）**：
由 $u = x - 2y,\ v = x + 3y$，一阶偏导为：

$$
\frac{\partial z}{\partial x} = z_u + z_v, \qquad \frac{\partial z}{\partial y} = -2 z_u + 3 z_v.
$$

继续求三个二阶偏导（因 $z$ 二阶偏导连续，$z_{uv} = z_{vu}$）：

$$
\begin{aligned}
\frac{\partial^2 z}{\partial x^2} &= (z_{uu} + z_{uv}) + (z_{vu} + z_{vv}) = z_{uu} + 2 z_{uv} + z_{vv}, \\
\frac{\partial^2 z}{\partial x \partial y} &= (-2 z_{uu} + 3 z_{uv}) + (-2 z_{vu} + 3 z_{vv}) = -2 z_{uu} + z_{uv} + 3 z_{vv}, \\
\frac{\partial^2 z}{\partial y^2} &= -2(-2 z_{uu} + 3 z_{uv}) + 3(-2 z_{vu} + 3 z_{vv}) = 4 z_{uu} - 12 z_{uv} + 9 z_{vv}.
\end{aligned}
$$

代入目标组合式合并同类项：

$$
\begin{aligned}
6 z_{xx} + z_{xy} - z_{yy} &= (6 - 2 - 4) z_{uu} + (12 + 1 - (-12)) z_{uv} + (6 + 3 - 9) z_{vv} \\
&= 25 \frac{\partial^2 z}{\partial u \partial v}.
\end{aligned}
$$

**方法二（算子因式分解验算，30 秒复核）**：
注意到 $6 a^2 + ab - b^2 = (3a - b)(2a + b)$。计算两个组合算子：

- $3\partial_x - \partial_y = 3(\partial_u + \partial_v) - (-2\partial_u + 3\partial_v) = 5\partial_u$；
- $2\partial_x + \partial_y = 2(\partial_u + \partial_v) + (-2\partial_u + 3\partial_v) = 5\partial_v$。

两常系数算子相乘立得 $(5\partial_u)(5\partial_v) z = 25 z_{uv}$，分毫不差！

**易错提醒**：大题卷面建议写方法一拿满全部中间步骤分，草稿纸上用方法二做 10 秒验算——如果 $z_{uu}$ 和 $z_{vv}$ 没消干净，立刻就能抓出哪一步加减号抄错了！

</details>
