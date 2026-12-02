---
title: "第 4 讲：恰当方程与积分因子"
description: "从二元势函数的等高线理解恰当微分方程，掌握单连通区域判据、原函数重建三法以及单变量、齐次与分组积分因子的构造套路。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

前面三讲把一阶方程写成了显式斜率形式 $y' = f(x, y)$，似乎默认 $x$ 是自变量、$y$ 是因变量。但只要把导数拆成对称的微分形式

$$
M(x, y)\,\mathrm{d}x + N(x, y)\,\mathrm{d}y = 0
$$

$x$ 与 $y$ 就处在完全平等的地位上。设想平面上有一座起伏的山丘，高度由二元势函数 $u(x, y)$ 给出；如果你沿着海拔恒定的**等高线** $u(x, y) = C$ 行走，高度微元变化量必然为零：

$$
\mathrm{d}u = \frac{\partial u}{\partial x}\,\mathrm{d}x + \frac{\partial u}{\partial y}\,\mathrm{d}y = 0
$$

反过来想：要是手头这个微分方程左端 $M\,\mathrm{d}x + N\,\mathrm{d}y$ **本来就是某个二元函数 $u(x, y)$ 的全微分 $\mathrm{d}u$**，那我们根本不需要分离变量或换元，直接写出等势线 $u(x, y) = C$ 就拿到通解了！这类方程就叫做**恰当微分方程**（或**全微分方程**）。

## 恰当性判据与“单连通”陷阱

### 混合偏导相等为什么是充要条件？

怎么一眼看穿 $M(x, y)\,\mathrm{d}x + N(x, y)\,\mathrm{d}y$ 是不是某个 $u(x, y)$ 的全微分？

- **必要性**：假设存在二阶连续可微的势函数 $u(x, y)$ 满足 $u_x = M,\ u_y = N$。由多元微积分的 Schwarz 定理，混合偏导数与求导次序无关，即 $u_{xy} = u_{yx}$，立刻推出

  $$
  \frac{\partial M}{\partial y} = \frac{\partial N}{\partial x}
  $$

- **充分性（格林公式视角）**：设 $M(x, y), N(x, y)$ 在**单连通区域** $G$ 内连续且有一阶连续偏导数。只要在 $G$ 内恒有 $\frac{\partial M}{\partial y} = \frac{\partial N}{\partial x}$，由格林公式可知第二型曲线积分 $\int_L M\,\mathrm{d}x + N\,\mathrm{d}y$ 在 $G$ 内**与路径无关**。任取定点 $(x_0, y_0) \in G$，定义函数 $u(x, y) = \int_{(x_0, y_0)}^{(x, y)} M\,\mathrm{d}x + N\,\mathrm{d}y$，就能严格证出 $\mathrm{d}u = M\,\mathrm{d}x + N\,\mathrm{d}y$，原方程通解就是 **$u(x, y) = C$**。

注意看偏导方向：**$\mathrm{d}x$ 前面的 $M$ 要对 $y$ 求偏导，$\mathrm{d}y$ 前面的 $N$ 要对 $x$ 求偏导**（交叉求偏导相等），考场上千万别顺手写成 $M_x = N_y$！

还要留心定理里的限定词“**单连通区域**”（区域内部没有洞）。最经典的反例是涡旋场微分方程：

$$
\frac{-y\,\mathrm{d}x + x\,\mathrm{d}y}{x^2 + y^2} = 0 \quad \bigl((x, y) \ne (0, 0)\bigr)
$$

在挖掉原点的平面 $\mathbb{R}^2 \setminus \{(0, 0)\}$ 上，算偏导得 $M_y = \frac{y^2 - x^2}{(x^2+y^2)^2} = N_x$，处处相等；但由于原点是个奇点“洞”，绕原点逆时针走一圈的环路积分为 $2\pi \ne 0$，全局不存在单值连续势函数（在任意不绕原点的单连通扇形域内，它确实等于 $\mathrm{d}\!\left(\arctan\frac{y}{x}\right)$，对应过原点的射线族）。

## 重建势函数 $u(x, y)$ 的三种实战手法

一旦验证了 $M_y = N_x$，怎样把原函数 $u(x, y)$ 稳准快地捞出来？我按方程复杂度推荐三种递进写法：

### 手法一：偏积分 + 待定纯 $y$ 函数法（最稳健，零失误）

这是任何复杂式子都能保底算对的标准流程，以北航 2023 春期末真题 $(2x + 3y + 5)\,\mathrm{d}x + (3x - 4y)\,\mathrm{d}y = 0$ 为例（原卷写为 $(4y - 3x)y' = 2x + 3y + 5$，先移项化成对称式，注意符号：$M = 2x + 3y + 5,\ N = 3x - 4y$，验证 $M_y = 3 = N_x$）：

1. **对 $x$ 偏积分**：由 $\frac{\partial u}{\partial x} = M(x, y)$，把 $y$ 暂时看作常数对 $x$ 积分。**关键细节**：积分出来的“常数”对 $x$ 导数为零，但它完全可以依赖 $y$，所以必须写成待定函数 $\varphi(y)$！

   $$
   u(x, y) = \int (2x + 3y + 5)\,\mathrm{d}x + \varphi(y) = x^2 + 3xy + 5x + \varphi(y)
   $$

2. **对 $y$ 求偏导比对 $N$**：将上式对 $y$ 求偏导，令其等于 $N(x, y)$：

   $$
   \frac{\partial u}{\partial y} = 3x + \varphi'(y) = 3x - 4y \implies \varphi'(y) = -4y
   $$

   （**实时自检锁**：这一步消完后，$\varphi'(y)$ 右边**绝对不能残留任何 $x$**！如果还剩 $x$，要么方程根本不是恰当方程，要么第 1 步偏积分算错了，当场就能抓出 Bug！）
3. **积出 $\varphi(y)$ 写通解**：积分得 $\varphi(y) = -2y^2$（任意常数留到最后统一写），通解即为

   $$
   x^2 + 3xy + 5x - 2y^2 = C
   $$

### 手法二：直角折线积分公式

沿折线 $(x_0, y_0) \to (x, y_0) \to (x, y)$ 计算曲线积分：水平段 $\mathrm{d}y = 0$，竖直段横坐标固定为 $x$ 且 $\mathrm{d}x = 0$，直接写出：

$$
u(x, y) = \int_{x_0}^x M(t, y_0)\,\mathrm{d}t + \int_{y_0}^y N(x, s)\,\mathrm{d}s = C
$$

挑一个让式子最干净的起点（如 $(x_0, y_0) = (0, 0)$），比如对刚才的方程取 $(0, 0)$，口算 $\int_0^x (2t + 5)\,\mathrm{d}t + \int_0^y (3x - 4s)\,\mathrm{d}s = (x^2 + 5x) + (3xy - 2y^2) = C$，一行出答案。

### 手法三：分项组合凑全微分（考场提速利器）

如果对常见二元全微分敏感，很多填空和大题连偏导都不用算，直接把交叉项凑成全微分块即可。下面这张**高频全微分速查表**不仅能秒杀恰当方程，更是下一节一眼看穿积分因子的基本功：

| 微分组合块 | 合并后的全微分 $\mathrm{d}u$ | 隐含定义域提醒 |
| --- | --- | --- |
| $y\,\mathrm{d}x + x\,\mathrm{d}y$ | $\mathrm{d}(xy)$ | 全平面 |
| $x\,\mathrm{d}x \pm y\,\mathrm{d}y$ | $\frac{1}{2}\,\mathrm{d}(x^2 \pm y^2)$ | 全平面 |
| $\frac{x\,\mathrm{d}y - y\,\mathrm{d}x}{x^2}$ | $\mathrm{d}\!\left(\frac{y}{x}\right)$ | $x \ne 0$ |
| $\frac{y\,\mathrm{d}x - x\,\mathrm{d}y}{y^2}$ | $\mathrm{d}\!\left(\frac{x}{y}\right)$ | $y \ne 0$ |
| $\frac{x\,\mathrm{d}y - y\,\mathrm{d}x}{xy}$ | $\mathrm{d}\!\left(\ln\left\lvert\frac{y}{x}\right\rvert\right)$ | $x \ne 0,\ y \ne 0$ |
| $\frac{x\,\mathrm{d}y - y\,\mathrm{d}x}{x^2 + y^2}$ | $\mathrm{d}\!\left(\arctan\frac{y}{x}\right)$ | $x \ne 0$ |
| $\mathrm{e}^y\,\mathrm{d}x + x\mathrm{e}^y\,\mathrm{d}y$ | $\mathrm{d}(x\mathrm{e}^y)$ | 全平面 |

看北航 2025 春小测 1 第 1 题：求 $\mathrm{e}^y\,\mathrm{d}x + (x\mathrm{e}^y + y)\,\mathrm{d}y = 0$ 的通解。用表格最后一行拆项，原式就是 $(\mathrm{e}^y\,\mathrm{d}x + x\mathrm{e}^y\,\mathrm{d}y) + y\,\mathrm{d}y = \mathrm{d}(x\mathrm{e}^y) + \mathrm{d}(\frac{1}{2}y^2) = 0$，五秒写出通解 $x\mathrm{e}^y + \frac{1}{2}y^2 = C$！

**思考与小练 1**：（北航 2025 春小测 1 计算原题）设 $L$ 为平面上任意简单光滑曲线，曲线积分

$$
\int_L \left(\frac{3x^2}{2} + y\sin 2x\right)\mathrm{d}x + \bigl[f'(x) + 4f(x)\bigr]\mathrm{d}y
$$

在全平面与路径无关。已知 $f(x)$ 有二阶连续导数，且满足 $f(0) = 0,\ f'(0) = 0$，求函数 $f(x)$。（提示：曲线积分与路径无关在全平面 $\mathbb{R}^2$ 等价于被积微分形式满足恰当性判据 $M_y = N_x$，先列出关于 $f(x)$ 的微分方程，看清能不能直接对 $x$ 积分降阶！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：全平面 $\mathbb{R}^2$ 是单连通区域，且 $M, N$ 有连续一阶偏导，路径无关充要条件就是 $\frac{\partial M}{\partial y} = \frac{\partial N}{\partial x}$。

**完整解答**：

1. **列恰当性条件**：记 $M(x, y) = \frac{3x^2}{2} + y\sin 2x$，$N(x, y) = f'(x) + 4f(x)$。由 $M_y = N_x$ 得

   $$
   \sin 2x = f''(x) + 4f'(x)
   $$

2. **先积分一次降为一阶线性方程**：结合初始条件 $f(0) = 0,\ f'(0) = 0$，将上式两边从 $0$ 到 $x$ 对自变量积分：

   $$
   \int_0^x \bigl[f''(t) + 4f'(t)\bigr]\,\mathrm{d}t = \int_0^x \sin 2t\,\mathrm{d}t
   $$

   即

   $$
   \bigl[f'(x) - f'(0)\bigr] + 4\bigl[f(x) - f(0)\bigr] = \left[-\frac{1}{2}\cos 2t\right]_0^x = \frac{1 - \cos 2x}{2}
   $$

   代入 $f(0) = f'(0) = 0$，化为一阶线性初值问题：

   $$
   f'(x) + 4f(x) = \frac{1}{2} - \frac{1}{2}\cos 2x, \qquad f(0) = 0
   $$

3. **乘积分因子 $\mathrm{e}^{4x}$ 求解**：两边同乘 $\mathrm{e}^{4x}$ 得

   $$
   \bigl(\mathrm{e}^{4x}f(x)\bigr)' = \frac{1}{2}\mathrm{e}^{4x} - \frac{1}{2}\mathrm{e}^{4x}\cos 2x
   $$

   利用常见积分公式 $\int \mathrm{e}^{ax}\cos bx\,\mathrm{d}x = \frac{\mathrm{e}^{ax}(a\cos bx + b\sin bx)}{a^2 + b^2} + C$（这里 $a = 4, b = 2, a^2 + b^2 = 20$），两边从 $0$ 到 $x$ 积分：

   $$
   \mathrm{e}^{4x}f(x) = \left[\frac{1}{8}\mathrm{e}^{4t} - \frac{1}{2}\cdot\frac{\mathrm{e}^{4t}(4\cos 2t + 2\sin 2t)}{20}\right]_0^x = \frac{1}{8}(\mathrm{e}^{4x} - 1) - \frac{1}{20}\bigl[\mathrm{e}^{4x}(2\cos 2x + \sin 2x) - 2\bigr]
   $$

   合并常数项 $-\frac{1}{8} + \frac{1}{10} = -\frac{1}{40}$，再同除以 $\mathrm{e}^{4x}$，最终得到

   $$
   f(x) = \frac{1}{8} - \frac{1}{10}\cos 2x - \frac{1}{20}\sin 2x - \frac{1}{40}\mathrm{e}^{-4x}
   $$

   （验算：$f(0) = \frac{5 - 4 - 0 - 1}{40} = 0$；$f'(x) = \frac{1}{5}\sin 2x - \frac{1}{10}\cos 2x + \frac{1}{10}\mathrm{e}^{-4x}$，$f'(0) = 0$；且 $f'(x) + 4f(x) = \frac{1}{2} - \frac{1}{2}\cos 2x$，导数恰为 $\sin 2x$，完全正确！）

**易错提醒**：看到 $f''(x) + 4f'(x) = \sin 2x$ 时，既可以用后面第 9 讲的二阶待定系数法，也可以像上面这样利用不含 $f(x)$ 原函数的特点直接定积分降阶，一步带入两个初值，省去了最后解二元方程组求 $C_1, C_2$ 的计算量。

</details>

## 不恰当时怎么办：积分因子搜寻系统

现实中遇到的大多数方程 $M\,\mathrm{d}x + N\,\mathrm{d}y = 0$ 算出来 $M_y \ne N_x$。为什么会不相等？往往是因为前人在整理方程时**约掉了一个公因式**！比如恰当方程 $2xy\,\mathrm{d}x + x^2\,\mathrm{d}y = 0$（即 $\mathrm{d}(x^2 y) = 0$）被人除以 $x$ 写成了 $2y\,\mathrm{d}x + x\,\mathrm{d}y = 0$，此时 $M_y = 2 \ne N_x = 1$，恰当性就被破坏了。

我们的目标就是把这个丢失的非零乘子 $\mu(x, y)$ 找回来，使得乘上去之后的方程

$$
\mu(x, y)M(x, y)\,\mathrm{d}x + \mu(x, y)N(x, y)\,\mathrm{d}y = 0
$$

重新满足恰当性判据 $(\mu M)_y = (\mu N)_x$。这样的非零函数 $\mu(x, y)$ 就称为**积分因子**（乘积分因子时若令 $\mu(x, y) = 0$ 或 $\mu = \infty$，需顺手检查是否引入增解或丢掉零点解）。

把 $(\mu M)_y = (\mu N)_x$ 按乘积法则展开：

$$
N\frac{\partial \mu}{\partial x} - M\frac{\partial \mu}{\partial y} = \left(\frac{\partial M}{\partial y} - \frac{\partial N}{\partial x}\right)\mu
$$

这是一个比原常微分方程更难的一阶线性偏微分方程！好在**我们不需要它的通解，只需要抓出一个特殊形态的特解 $\mu$**。考场上按以下四条固定清单依次排查，99% 的积分因子题都能迎刃而解：

### 1. 单变量积分因子 $\mu(x)$ 或 $\mu(y)$（第一顺位必查！）

先算出差值 $\Delta = \frac{\partial M}{\partial y} - \frac{\partial N}{\partial x}$，拿它分别除以 $N$ 和 $-M$ 看一眼：

- **只依赖 $x$ 的积分因子**：若 $\mu = \mu(x)$，则 $\frac{\partial \mu}{\partial y} = 0$，上面偏微分方程退化为 $N \mu'(x) = (M_y - N_x)\mu(x)$。因此**充要条件**是比值

  $$
  \frac{\dfrac{\partial M}{\partial y} - \dfrac{\partial N}{\partial x}}{N} = \varphi(x) \quad (\text{化简后不含 } y)
  $$

  此时立刻取 $\mu(x) = \mathrm{e}^{\int \varphi(x)\,\mathrm{d}x}$！
- **只依赖 $y$ 的积分因子**：同理令 $\frac{\partial \mu}{\partial x} = 0$，**充要条件**是比值

  $$
  \frac{\dfrac{\partial N}{\partial x} - \dfrac{\partial M}{\partial y}}{M} = \psi(y) \quad (\text{化简后不含 } x)
  $$

  此时立刻取 $\mu(y) = \mathrm{e}^{\int \psi(y)\,\mathrm{d}y}$！

**防记混窍门**：分母永远是“被冷落的那个系数”——想求 $\mu(x)$，对 $x$ 求导落在 $(\mu N)_x$ 上，所以分母除的是 $N$，分子是正序 $M_y - N_x$；想求 $\mu(y)$，分母除的是 $M$，分子反号写成 $N_x - M_y$（或者记分母除 $-M$）。

看北航 2018 秋期末真题：解 $(e^x + y^2)\,\mathrm{d}x + x y\,\mathrm{d}y = 0$。算 $M_y = 2y,\ N_x = y$，差值 $M_y - N_x = y$。看分母：拿它除以 $N = xy$，恰好约掉 $y$ 得到纯 $x$ 函数 $\varphi(x) = \frac{y}{xy} = \frac{1}{x}$！于是积分因子 $\mu(x) = \mathrm{e}^{\int \frac{1}{x}\,\mathrm{d}x} = x$。乘回原方程得

$$
(x\mathrm{e}^x + x y^2)\,\mathrm{d}x + x^2 y\,\mathrm{d}y = 0 \iff x\mathrm{e}^x\,\mathrm{d}x + \mathrm{d}\!\left(\frac{1}{2}x^2 y^2\right) = 0
$$

积分即得 $(x - 1)\mathrm{e}^x + \frac{1}{2}x^2 y^2 = C$（同时检验乘子零点 $x = 0$：代入原方程得 $0 = 0$，若按微分形式看 $x = 0$ 也满足）。

### 2. 齐次方程专属积分因子 $\mu = \frac{1}{xM + yN}$

如果 $M(x, y)$ 和 $N(x, y)$ 都是同次（比如 $k$ 次）齐次函数，且 $xM + yN \not\equiv 0$，不用换元 $u = y/x$，直接有一个现成的积分因子：

$$
\mu(x, y) = \frac{1}{xM(x, y) + yN(x, y)}
$$

北航 2023 春期末填空第 5 题就直接点名考了这个公式：求 $(4x^2 + 6xy + 3y^2)\,\mathrm{d}x + (2x^2 + 3xy)\,\mathrm{d}y = 0$ 的一个积分因子与通解。

这里 $M, N$ 都是二次齐次多项式！直接套公式算分母：

$$
xM + yN = x(4x^2 + 6xy + 3y^2) + y(2x^2 + 3xy) = 4x^3 + 8x^2 y + 6x y^2 = 2x(2x^2 + 4xy + 3y^2)
$$

直接填积分因子 $\mu(x, y) = \frac{1}{2x(2x^2 + 4xy + 3y^2)}$（或去掉常数因子 $2$ 写 $\frac{1}{x(2x^2 + 4xy + 3y^2)}$）。甚至求通解时我们还能用单项式待定法 $\mu = x^\alpha y^\beta$ 找个更简单的整式乘子：试试乘 $x$！乘 $x$ 后变为 $(4x^3 + 6x^2 y + 3xy^2)\,\mathrm{d}x + (2x^3 + 3x^2 y)\,\mathrm{d}y = 0$，此时 $\tilde{M}_y = 6x^2 + 6xy = \tilde{N}_x$，**$\mu = x$ 竟然也是一个超简积分因子**！偏积分立刻得出通解 $x^4 + 2x^3 y + \frac{3}{2}x^2 y^2 = C$，即 $x^2(2x^2 + 4xy + 3y^2) = C_1$！

### 3. 复合变量积分因子 $\mu = \mu(\omega(x, y))$ 与待定幂乘子 $x^\alpha y^\beta$

如果考题明确问“方程具有形如 $\mu(\omega(x, y))$（如 $\mu(x + y)$、$\mu(xy)$、$\mu(x^2 + y^2)$）的积分因子的充要条件”（王进良老师串讲重点证明题），完全照搬单变量推导：令 $\mu = \mu(\omega)$，由链式法则 $\mu_x = \mu'(\omega)\omega_x,\ \mu_y = \mu'(\omega)\omega_y$，代入 $N\mu_x - M\mu_y = (M_y - N_x)\mu$ 得

$$
\frac{\mu'(\omega)}{\mu(\omega)} = \frac{M_y - N_x}{N\omega_x - M\omega_y}
$$

左端纯粹是 $\omega$ 的函数，因此**充要条件就是右端比值 $\frac{M_y - N_x}{N\omega_x - M\omega_y}$ 可以表示为仅含 $\omega$ 的单变量函数 $\psi(\omega)$**，此时积分因子为 $\mu(\omega) = \mathrm{e}^{\int \psi(\omega)\,\mathrm{d}\omega}$！例如取 $\omega = x + y$，则 $\omega_x = \omega_y = 1$，判据就是 $\frac{M_y - N_x}{N - M} = \psi(x + y)$。

### 4. 分组积分因子法

当方程能拆成两组微分之和 $(M_1\,\mathrm{d}x + N_1\,\mathrm{d}y) + (M_2\,\mathrm{d}x + N_2\,\mathrm{d}y) = 0$，第一组凑出全微分 $\mathrm{d}u_1$（乘 $\mu_1$ 后），如果剩下的第二组恰好只含 $u_1$ 和另一个独立变量，就能整体合并出公用积分因子。

**思考与小练 2**：（北航 2022 春期末 & 2025 春小测 1 双重重现真题）求微分方程 $x\,\mathrm{d}y + (2xy - \mathrm{e}^{-2x})\,\mathrm{d}x = 0$ 的一个积分因子 $\mu(x, y)$ 及其通解。（提示：写成标准对称式 $M\,\mathrm{d}x + N\,\mathrm{d}y = 0$，优先计算 $\frac{M_y - N_x}{N}$ 看是不是只含 $x$！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先对齐符号顺序！原题把 $\mathrm{d}y$ 写在了前面，务必先摆正成 $M\,\mathrm{d}x + N\,\mathrm{d}y = 0$，避免 $M, N$ 认反。

**完整解答**：

1. **找单变量积分因子**：写成对称标准形

   $$
   (2xy - \mathrm{e}^{-2x})\,\mathrm{d}x + x\,\mathrm{d}y = 0
   $$

   这里 $M(x, y) = 2xy - \mathrm{e}^{-2x}$，$N(x, y) = x$。计算偏导差：

   $$
   \frac{\partial M}{\partial y} = 2x, \qquad \frac{\partial N}{\partial x} = 1 \implies \frac{M_y - N_x}{N} = \frac{2x - 1}{x} = 2 - \frac{1}{x}
   $$

   结果纯粹是 $x$ 的函数！故存在只依赖 $x$ 的积分因子：

   $$
   \mu(x) = \exp\!\left(\int \left(2 - \frac{1}{x}\right)\mathrm{d}x\right) = \mathrm{e}^{2x - \ln\lvert x\rvert} \implies \text{可取 } \mu(x) = \frac{\mathrm{e}^{2x}}{x}
   $$

2. **乘积分因子凑全微分求解**：当 $x \ne 0$ 时（注：$x = 0$ 代入原方程左端为 $-\mathrm{e}^0\,\mathrm{d}0 = 0$，不构成显式函数解 $y(x)$），两边同乘 $\frac{\mathrm{e}^{2x}}{x}$：

   $$
   \left(2y\mathrm{e}^{2x} - \frac{1}{x}\right)\mathrm{d}x + \mathrm{e}^{2x}\,\mathrm{d}y = 0 \iff \mathrm{d}\!\left(y\mathrm{e}^{2x}\right) - \frac{\mathrm{d}x}{x} = 0
   $$

   直接积分得通解：

   $$
   y\mathrm{e}^{2x} - \ln\lvert x\rvert = C \quad \bigl(\text{或 } y = \mathrm{e}^{-2x}(\ln\lvert x\rvert + C)\bigr)
   $$

**易错提醒**：原题故意把 $x\,\mathrm{d}y$ 放第一项、$(2xy - \mathrm{e}^{-2x})\,\mathrm{d}x$ 放第二项！考场上每年都有同学不看 $\mathrm{d}x, \mathrm{d}y$ 直接把第一项当 $M$、第二项当 $N$，结果全错。养成**先写成 $(\cdots)\,\mathrm{d}x + (\cdots)\,\mathrm{d}y = 0$ 再动笔求偏导**的肌肉记忆。

</details>

**思考与小练 3**：（北航 2025 春小测 2 原题）解微分方程

$$
\left(2x y^2 + \frac{x}{y^2}\right)\mathrm{d}x + 4x^2 y\,\mathrm{d}y = 0
$$

（提示：既可以测试单变量积分因子 $\frac{N_x - M_y}{M}$ 找 $\mu(y)$，也可以观察全平面所有 $x$ 都成对以 $x\,\mathrm{d}x = \frac{1}{2}\mathrm{d}(x^2)$ 和 $x^2$ 出现、所有 $y$ 都以 $y\,\mathrm{d}y = \frac{1}{2}\mathrm{d}(y^2)$ 和 $y^2$ 出现，直接整体换元 $u = x^2, v = y^2$！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：定义域为 $y \ne 0$。我们同时展示积分因子标准套路与平方打包换元法，两种方法互相印证。

**完整解答**：

**方法一（单变量积分因子 $\mu(y)$）**：记 $M = 2xy^2 + xy^{-2}$，$N = 4x^2 y$。计算偏导：

$$
M_y = 4xy - 2xy^{-3}, \qquad N_x = 8xy
$$

于是 $N_x - M_y = 4xy + 2xy^{-3} = 2xy^{-1}(2y^2 + y^{-2})$，恰好与 $M = x(2y^2 + y^{-2})$ 成纯 $y$ 比例：

$$
\frac{N_x - M_y}{M} = \frac{2x y^{-1}(2y^2 + y^{-2})}{x(2y^2 + y^{-2})} = \frac{2}{y} = \psi(y)
$$

（当 $x = 0$ 时方程给出竖直轨迹 $x = 0$。）取积分因子 $\mu(y) = \mathrm{e}^{\int \frac{2}{y}\,\mathrm{d}y} = y^2$！将原方程两边同乘 $y^2$，瞬间变成整式恰当方程：

$$
(2x y^4 + x)\,\mathrm{d}x + 4x^2 y^3\,\mathrm{d}y = 0 \iff \mathrm{d}\!\left(x^2 y^4 + \frac{1}{2}x^2\right) = 0
$$

积分得通解：

$$
x^2\left(y^4 + \frac{1}{2}\right) = C_1 \iff x^2(2y^4 + 1) = C \quad (y \ne 0)
$$

**方法二（平方打包分离变量）**：令 $u = x^2,\ v = y^2 > 0$，则 $x\,\mathrm{d}x = \frac{1}{2}\mathrm{d}u,\ y\,\mathrm{d}y = \frac{1}{2}\mathrm{d}v$，原方程直接化为

$$
\frac{1}{2}\left(2v + \frac{1}{v}\right)\mathrm{d}u + 2u\,\mathrm{d}v = 0 \implies \frac{\mathrm{d}u}{u} + \frac{4v}{2v^2 + 1}\,\mathrm{d}v = 0
$$

积分得 $\ln\lvert u\rvert + \ln(2v^2 + 1) = C_0$，即 $u(2v^2 + 1) = C \implies x^2(2y^4 + 1) = C\ (y \ne 0)$，与方法一分毫不差！

**易错提醒**：原方程分母含有 $y^2$，隐含前提 $y \ne 0$。虽然乘上积分因子 $\mu(y) = y^2$ 后分母消失了，但答卷末尾最好注明 $y \ne 0$，避免把增进去的奇异点线 $y = 0$ 当成合法区域内的解。

</details>
