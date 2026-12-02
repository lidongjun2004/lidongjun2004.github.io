---
title: "速成 · 工科数学分析下"
description: "串联数项与函数项级数、Fourier 展开、多元微分与极值、重积分与线面积分场论三大公式的全书考前速成与压轴套路作战手册。"
date: 2026-08-27
updated: 2026-12-02
tags: ["速成"]
---

《工科数学分析（下）》把上册的一元微积分同时往两个方向推进：**在“项数”上走向无穷（第 11–13 章无穷级数）**，**在“空间”上走向高维（第 14–18 章多元微积分与场论）**。

结合北航本课考核构成（期中占 30%，主考第 11–15 章级数与多元微分；期末占 40%–50%，重考第 16–18 章重积分、曲线曲面积分与三大公式；平时作业与单元小测占 20%–30%），考前冲刺最忌讳扎进碎公式堆里死背。只要抓住贯穿全书的**两个核心问题**，所有题型都会自动归位：

1. **无穷级数篇**：无限求和何时收敛？满足什么条件才允许**把极限、积分、求导符号放进无穷求和号 $\sum$ 内部交换运算次序**？
2. **高维微积分篇**：从一维直线搬到二维曲面、三维立体后，方向从“左右两条路”变成了“全方向无穷多条路”，**怎么控制全方向余项、怎么乘换元伸缩因子、怎么在“区域内部”与“闭合边界”之间来回转化**？

---

## 一、无穷级数判敛、换序与求和作战表（第 11–13 章）

### 1. 数项级数 $\sum_{n=1}^{\infty} a_n$ 判敛全景决策表

拿到级数**第一步永远先查必要条件**：若 $\lim_{n\to\infty} a_n \ne 0$，直接判**发散**！若 $a_n \to 0$，按正项或变号分流（牢记基准尺：**等比级数 $\sum q^n$** 当且仅当 $\lvert q \rvert < 1$ 收敛；**$p$-级数 $\sum \frac{1}{n^p}$** 与 **广义 $p$-级数 $\sum \frac{1}{n(\ln n)^p}$** 均当且仅当 **$p > 1$** 收敛）：

| 级数类型与特征 | 首选判别法 | 核心计算式与判据 | 考场必防失分点 |
| --- | --- | --- | --- |
| 正项：含 $n^p, \sin\frac{1}{n}, \ln(1+\dots)$ | **比较判别法（极限形式）** | 抓等价主部 $b_n = \frac{1}{n^p}$，算 $\lim \frac{a_n}{b_n} = l \in (0, +\infty)$ 同敛散 | **仅正项级数允许直接等价无穷小替换**；含 $a^n$ 需分 $a<1, a=1, a>1$ 讨论 |
| 正项：含 $n!, c^n$ | **d'Alembert 比值法** | $\rho = \lim_{n\to\infty} \frac{a_{n+1}}{a_n}$：$\rho < 1$ 收敛，$\rho > 1$ 发散 | **$\rho = 1$ 时判别失效**，不可妄下结论 |
| 正项：整体带 $n$ 次或 $n^2$ 次幂 | **Cauchy 根值法** | $\rho = \varlimsup_{n\to\infty} \sqrt[n]{a_n}$：$\rho < 1$ 收敛，$\rho > 1$ 发散 | 熟记 $\lim \sqrt[n]{n} = 1$，$\lim (1+\frac{1}{n})^n = e$ |
| 正项：含 $(2n-1)!!$ 且比值 $\rho = 1$ | **Raabe 判别法** | $R = \lim_{n\to\infty} n\left(\frac{a_n}{a_{n+1}} - 1\right)$：**$R > 1$ 收敛，$R < 1$ 发散** | 括号内是 **$\frac{a_n}{a_{n+1}}$**（分子是 $a_n$，与比值法上下颠倒！） |
| 正项：单调递减含 $\ln n$ 分母 | **Cauchy 积分判别法** | $f(x) \ge 0$ 单调递减时，$\sum_{n=1}^{\infty} f(n)$ 与 $\int_1^{+\infty} f(x)\,\mathrm{d}x$ 同敛散 | 使用前写明 $f(x)$ 非负且在 $[N, +\infty)$ 单调递减 |
| 变号：交错级数 $\sum (-1)^{n-1} u_n$ | **Leibniz 判别法** | $u_n > 0$，满足 $u_n \to 0$ 且 **$u_n \ge u_{n+1}$ 单调递减** $\Rightarrow$ 收敛 | **严禁直接等价替换**！遇 $\ln(1+\frac{(-1)^n}{\sqrt{n}})$ 必须 Taylor 展开到绝对收敛余项 |
| 变号：含 $\sin nx, \cos(2n)$ 振荡项 | **Dirichlet / Abel 判别法** | Dirichlet：$\sum_{k=1}^n a_k$ 有界且 $b_n$ 单调趋零；Abel：$\sum a_n$ 收敛且 $b_n$ 单调有界 | 判绝对收敛时用降幂放缩 **$\lvert \cos 2n \rvert \ge \cos^2 2n = \frac{1+\cos 4n}{2}$** 证绝对值发散 |

- **加括号与重排规则**：收敛级数任意加括号仍收敛于原和，但加括号后收敛不可随意去括号；**绝对收敛**级数任意重排仍绝对收敛且和不变，**条件收敛**级数重排后可收敛于任意给定实数甚至发散（Riemann 重排定理）。

### 2. 一致收敛判别与三大换序定理

- **函数列一致收敛 $f_n \rightrightarrows f$（$x \in I$）**：$\sup_{x \in I} \lvert f_n(x) - f(x) \rvert \to 0$（几何上整条曲线同时钻进宽为 $2\varepsilon$ 的函数带管道）。**证不一致收敛首选点列否定法**：构造 $x_n \in I$ 使 $\lvert f_n(x_n) - f(x_n) \rvert \not\to 0$（或对级数找 $u_n(x_n) \not\to 0$）。
- **函数项级数一致收敛判别**：
  1. **Weierstrass $M$-判别法**：$\lvert u_n(x) \rvert \le M_n\ (\forall x \in I)$ 且数项级数 $\sum M_n < \infty$（常用均值不等式 $\frac{2nx}{1+n^2x^2} \le 1$ 放缩）；
  2. **一致 Dirichlet**：$\left\lvert \sum_{k=1}^n \sin kx \right\rvert \le \frac{1}{\sin(\delta/2)}$ 在 $[\delta, 2\pi-\delta]$ 一致有界，$b_n(x)$ 单调且一致趋零；
  3. **一致 Abel**：$\sum a_n(x)$ 一致收敛，$b_n(x)$ 对 $n$ 单调且在 $I$ 上一致有界（如 $\arctan(nx)$ 或 $[0,1]$ 上的 $x^n$）。
- **换序充分条件**：每项连续 $+$ 一致收敛 $\implies$ **和函数连续（极限可换序）** 且 **闭区间可逐项积分**；而 **逐项可导** 必须验证 **(1) 原级数至少一点收敛 + (2) 导数级数 $\sum u_n'(x)$ 一致收敛**！

### 3. 幂级数求和函数与 Fourier 展开核心公式

- **幂级数 $\sum a_n (x - x_0)^n$**：求收敛域**必须把两端点 $x = x_0 \pm R$ 单独代回判敛**！缺项级数 $\sum a_n x^{2n}$ 直接算通项比值 $\lim \left\lvert \frac{u_{n+1}(x)}{u_n(x)} \right\rvert < 1$ 防漏开方。
  - **分母含 $n$（如 $\frac{x^{2n}}{n(2n-1)}$）$\implies$ 先逐项求导消分母，再积分还原**（代 $S(0)$ 定常数，收敛端点用 $\lim_{x \to R^-} S(x)$ 求数项级数和）；
  - **分子含 $n$（如 $(n+1)x^n$）$\implies$ 先逐项积分降分子，再求导还原**。
- **六个必背麦克劳林级数**：
  - $\frac{1}{1-x} = \sum_{n=0}^{\infty} x^n\ (-1,1)$；$\ln(1+x) = \sum_{n=1}^{\infty} (-1)^{n-1}\frac{x^n}{n}\ (-1,1]$；$\arctan x = \sum_{n=0}^{\infty} (-1)^n\frac{x^{2n+1}}{2n+1}\ [-1,1]$；
  - $e^x = \sum_{n=0}^{\infty} \frac{x^n}{n!}$；$\sin x = \sum_{n=0}^{\infty} (-1)^n\frac{x^{2n+1}}{(2n+1)!}$；$\cos x = \sum_{n=0}^{\infty} (-1)^n\frac{x^{2n}}{(2n)!}\ (-\infty,+\infty)$。
- **Fourier 级数（周期 $2l$，令 $l = \pi$ 即周期 $2\pi$）**：
  - $f(x) \sim \frac{a_0}{2} + \sum_{n=1}^{\infty}\left(a_n\cos\frac{n\pi x}{l} + b_n\sin\frac{n\pi x}{l}\right)$，其中 $a_n = \frac{1}{l}\int_{-l}^{l} f(x)\cos\frac{n\pi x}{l}\,\mathrm{d}x\ (n\ge 0)$，$b_n = \frac{1}{l}\int_{-l}^{l} f(x)\sin\frac{n\pi x}{l}\,\mathrm{d}x\ (n\ge 1)$（**首项为 $\frac{a_0}{2}$，勿漏除以 $2$**）。
  - $[0, l]$ 上展**正弦级数**作奇延拓（$a_n=0$，节点处 $S(kl) \equiv 0$）；展**余弦级数**作偶延拓（$b_n=0$，端点连续不跳变）。
  - **Dirichlet 收敛定理**：按段光滑周期函数在连续点收敛于 $f(x)$，在跳跃间断点收敛于 **$\frac{f(x^-) + f(x^+)}{2}$**（主区间拼缝端点为 $\frac{f(-l^+) + f(l^-)}{2}$）。代入 $x=0$ 或 $\pi$ 可反求数项级数和（熟记 $\sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6}$，$\sum_{k=1}^{\infty} \frac{1}{(2k-1)^2} = \frac{\pi^2}{8}$，$\sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{n^2} = \frac{\pi^2}{12}$）。
  - **Parseval 等式**：$\frac{1}{l}\int_{-l}^{l} [f(x)]^2\,\mathrm{d}x = \frac{a_0^2}{2} + \sum_{n=1}^{\infty}(a_n^2 + b_n^2)$。

---

## 二、多元微分逻辑反例网与求导极值套路（第 14–15 章）

### 1. 多元极限与可微性四大概念蕴含网

- **重极限**：证不存在用**同阶曲线试探**（如 $\frac{xy^2}{x^2+y^4}$ 沿所有直线为 $0$，取抛物线 $x = y^2$ 得 $\frac{1}{2}$；$\frac{xy}{x+y}$ 取 $y = -x + x^3$ 趋于 $\infty$）；证存在用**极坐标 $\rho \to 0^+$ 一致控 $\theta$** 或均值不等式夹逼。重极限与累次极限存在互不蕴含，若都存在必相等。
- **单向逻辑链**：**一阶偏导连续 ($C^1$) $\implies$ 可微 $\implies$ 全连续 $+$ 各偏导存在 $+$ 沿任意方向的方向导数 $\nabla f \cdot \mathbf{e}_l$ 存在**。所有逆命题均不成立，四大反例对照如下：

| 经典反例（$(0,0)$ 处均定义为 $0$） | 连续性 | 偏导存在性 | 可微性 | 偏导连续性 | 考场核心证伪用途 |
| --- | --- | --- | --- | --- | --- |
| $\dfrac{xy}{x^2+y^2}$ | 否 | 是（$0,0$） | 否 | 否 | 偏导存在推不出连续，也推不出可微 |
| $\sqrt{x^2+y^2}$ | 是 | 否 | 否 | 否 | 连续推不出偏导存在 |
| $\dfrac{x^2 y}{x^2+y^2}$ | 是 | 是（$0,0$） | **否** | 否 | **连续 $+$ 偏导存在（甚至全方向导数存在）推不出可微** |
| $(x^2+y^2)\sin\dfrac{1}{\sqrt{x^2+y^2}}$ | 是 | 是（$0,0$） | **是** | **否** | **可微推不出偏导数连续** |

- **判定 $(0,0)$ 可微三步法**：(1) 验重极限连续；(2) 用定义 $f_x(0,0) = \lim_{x\to 0}\frac{f(x,0)-f(0,0)}{x}$ 算出 $A, B$；(3) 验 $\lim_{(x,y)\to(0,0)} \frac{[f(x,y)-f(0,0)] - Ax - By}{\sqrt{x^2+y^2}}$ 是否为 $0$。
- **方向导数与梯度**：可微时 $\frac{\partial f}{\partial l} = \nabla f \cdot \frac{\mathbf{l}}{\lVert \mathbf{l} \rVert}$（**切记先把 $\mathbf{l}$ 除以模长单位化**！）。梯度 $\nabla f = (f_x, f_y, f_z)$ 垂直于等值面，指向最快上升方向，最大方向导数为 $\lVert \nabla f \rVert$。

### 2. 链式求导、隐函数、几何切法结构与极值最值

1. **抽象复合函数 $z = f(u(x,y), v(x,y))$ 二阶偏导**：用槽位记号 $f_1', f_2'$；求二阶导时牢记 **$f_1'(u, v)$ 仍是复合函数**，需再走一次链式法则，且外挂系数（如 $y e^{xy} f_2'$）必须用乘积法则；$C^2$ 条件下合并 $f_{21}'' = f_{12}''$。
2. **隐函数（组）求导**：单方程 $F(x,y,z)=0 \implies z_x = -\frac{F_x}{F_z}$（勿漏负号）；方程组 $\begin{cases} F(x,y,u,v)=0 \\ G(x,y,u,v)=0 \end{cases}$ 直接两边对 $x$ 求偏导（视 $y$ 为常数，$u,v$ 带 $u_x, v_x$）解二元一次方程组，或套雅可比商 $u_x = -\frac{\partial(F,G)/\partial(x,v)}{\partial(F,G)/\partial(u,v)}$。
3. **空间几何切法向量**：参数曲线 $\mathbf{r}(t)$ 切向量 $\mathbf{T} = \mathbf{r}'(t_0)$；**两曲面交线 $F=0, G=0$ 切向量 $\mathbf{T} = \nabla F \times \nabla G$**；隐式曲面 $F(x,y,z)=0$ 法向量 $\mathbf{n} = \nabla F$；**显式曲面 $z = f(x,y)$ 法向量 $\mathbf{n} = (-f_x, -f_y, 1)$**。
4. **三类极值与最值**：
   - **无条件极值**：解驻点 $f_x = f_y = 0$，算 $A = f_{xx}, B = f_{xy}, C = f_{yy}$。**$AC - B^2 > 0$** 有极值（$A>0$ 极小，$A<0$ 极大）；**$AC - B^2 < 0$** 鞍点非极值；**$AC - B^2 = 0$ 失效**，回定义用曲线或配方法判号。
   - **条件极值（Lagrange 乘数法）**：列 $\nabla L = \nabla(f + \lambda\varphi + \mu\psi) = \mathbf{0}$；求距离最值一律**先设距离平方 $d^2$**，收尾别忘开平方根。
   - **有界闭区域 $D$ 全局最值**：**内部驻点 $+$ 边界条件驻点（或代入边界化一元）$+$ 边界交界角点**，列值直接比大小。

---

## 三、重积分与一二型线面积分全对比总表（第 16–18 章）

### 1. 重积分三大坐标换元速查（口诀：极乘 $r$，柱乘 $r$，球乘 $r^2\sin\varphi$！）

| 积分与坐标系 | 坐标变换公式 | 面积 / 体积微元（漏乘直接零分） | 高频典型区域上下限速写 |
| --- | --- | --- | --- |
| **二重一般换元** | $x = x(u,v),\ y = y(u,v)$ | $\left\lvert \dfrac{\partial(x,y)}{\partial(u,v)} \right\rvert \mathrm{d}u\mathrm{d}v$ | 平行线簇可用逆雅可比倒数 $\left\lvert \frac{\partial(u,v)}{\partial(x,y)} \right\rvert^{-1}$ |
| **二重极坐标** | $x = r\cos\theta,\ y = r\sin\theta$ | **$r\,\mathrm{d}r\mathrm{d}\theta$**（椭圆广义极坐标为 $abr\,\mathrm{d}r\mathrm{d}\theta$） | $x^2+y^2 \le 2ax$: $\theta \in [-\frac{\pi}{2}, \frac{\pi}{2}], r \in [0, 2a\cos\theta]$；$x^2+y^2 \le 2ay$: $\theta \in [0, \pi], r \in [0, 2a\sin\theta]$ |
| **三重柱面坐标** | $x = r\cos\theta,\ y = r\sin\theta,\ z = z$ | **$r\,\mathrm{d}r\mathrm{d}\theta\mathrm{d}z$** | 抛物面碗与圆柱/圆锥围成立体；若被积式只含 $z$ 优先用**先二后一切片法** $\int_c^d f(z)S(z)\,\mathrm{d}z$ |
| **三重球面坐标** | $x=r\sin\varphi\cos\theta,\ y=r\sin\varphi\sin\theta,\ z=r\cos\varphi$ | **$r^2\sin\varphi\,\mathrm{d}r\mathrm{d}\varphi\mathrm{d}\theta$** | 天顶角 **$\varphi \in [0, \pi]$**（上半空间 $[0, \frac{\pi}{2}]$，锥 $z=\sqrt{x^2+y^2}$ 为 $\varphi = \frac{\pi}{4}$）；偏心球 $x^2+y^2+z^2 \le 2Rz$ 为 $r \le 2R\cos\varphi$ |

- **物理应用速查**：曲面面积 $S = \iint_{D_{xy}} \sqrt{1+z_x^2+z_y^2}\,\mathrm{d}x\mathrm{d}y$；质心 $\bar{x} = \frac{1}{M}\iiint x\rho\,\mathrm{d}V$；绕 $z$ 轴转动惯量 **$J_z = \iiint (x^2+y^2)\rho\,\mathrm{d}V$**（到转轴距离平方）；对 $(x_0,y_0,z_0)$ 单位质点引力 $F_z = k\iiint \frac{(z-z_0)\rho}{r^3}\,\mathrm{d}V$。

### 2. 四类曲线、曲面积分计算与对称性终极对照表

| 积分种类 | 物理原型与方向依赖 | 能否先代曲线/曲面方程化简 | 直接化定积分 / 二重积分核心公式 | 对称性口诀（区域关于 $yz$ 面对称，看 $x$ 奇偶性） |
| --- | --- | --- | --- | --- |
| **第一型曲线** $\int_L f\,\mathrm{d}s$ | 铁丝质量；**与方向无关** | **能（必先代！）** | $\int_\alpha^\beta f(\mathbf{r}(t))\sqrt{x'^2+y'^2+z'^2}\,\mathrm{d}t$（**下限 $\alpha < \beta$**） | **偶倍奇零** |
| **第二型曲线** $\int_L \mathbf{F}\cdot\mathrm{d}\mathbf{r}$ | 变力做功；**反向变号** | **能**（连同 $\mathrm{d}x=x'\mathrm{d}t$ 一并代） | $\int_{t_{\text{起}}}^{t_{\text{终}}} (Px' + Qy' + Rz')\,\mathrm{d}t$（**起点在下，终点在上，无根号**） | 需连同微元 $\mathrm{d}x$ 变号一起判，慎用口算 |
| **第一型曲面** $\iint_\Sigma f\,\mathrm{d}S$ | 蛋壳质量；**与侧无关** | **能（必先代！）** | $\iint_{D_{xy}} f(x,y,z(x,y))\sqrt{1+z_x^2+z_y^2}\,\mathrm{d}x\mathrm{d}y$ | **偶倍奇零**；整球面 $\iint x^2\,\mathrm{d}S = \frac{4}{3}\pi a^4$ |
| **第二型曲面** $\iint_\Sigma \mathbf{F}\cdot\mathrm{d}\mathbf{S}$ | 流体通量；**翻侧变号** | 直接投能代；**拟套 Gauss 则严禁提前代方程** | **合一投影法**（$z=z(x,y)$ 上侧 $+$ 下侧 $-$）：$\pm\iint_{D_{xy}} (-Pz_x - Qz_y + R)\,\mathrm{d}x\mathrm{d}y$ | 对镜像外张侧的 $\iint P\,\mathrm{d}y\mathrm{d}z$：**奇倍偶零（与第一型相反！）** |

---

## 四、Green / Gauss / Stokes 三大公式补线添盖挖洞手册

| 定理 | 标准公式与正向规定 | 不闭合怎么补 | 内部含奇点怎么挖（两个黄金常数） | 路径无关与原函数 $U$ |
| --- | --- | --- | --- | --- |
| **Green 公式**（二维平面） | $\oint_{\partial D^+} P\,\mathrm{d}x + Q\,\mathrm{d}y = \iint_D (Q_x - P_y)\,\mathrm{d}\sigma$；正向：**左内右外**（外逆内顺，顺时针冠 $-$） | 添直线段 $L_1$ 闭合，算完**减去 $\int_{L_1}$** | 分母 $a^2(x-x_0)^2 + b^2(y-y_0)^2 = 0$：挖同向小椭圆 $L_\varepsilon = \varepsilon^2$；漩涡核 $\oint_{L^+} \frac{-y\,\mathrm{d}x + x\,\mathrm{d}y}{x^2+y^2} = 2\pi$ | 平面单连通内 $P_y \equiv Q_x$；$U = \int_{x_0}^x P(t,y_0)\,\mathrm{d}t + \int_{y_0}^y Q(x,t)\,\mathrm{d}t$ |
| **Gauss 公式**（三维体表） | $\oiint_{\partial\Omega^+} \mathbf{F}\cdot\mathrm{d}\mathbf{S} = \iiint_\Omega (P_x + Q_y + R_z)\,\mathrm{d}V$；正向：**外侧**（内侧冠 $-$） | 添平盖子 $\Sigma_1: z=c$，**画剖面图核对谁是外侧**（碗下侧 $+$ 盖上侧 $=$ 外侧） | 分母 $r^3 = [(x-x_0)^2+(y-y_0)^2+(z-z_0)^2]^{3/2}$：挖外侧小球 $S_\varepsilon: r=\varepsilon$；点源核 $\oiint_{\Sigma^+} \frac{(x-x_0)\mathrm{d}y\mathrm{d}z+\cdots}{r^3} = 4\pi$（在外部为 $0$） | $\operatorname{div}(\operatorname{rot}\mathbf{F}) \equiv 0$；含不可导项 $f(xy)$ 禁用 Gauss，改用**合一投影法** |
| **Stokes 公式**（三维曲面） | $\oint_\Gamma \mathbf{F}\cdot\mathrm{d}\mathbf{r} = \iint_\Sigma \operatorname{rot}\mathbf{F} \cdot \mathrm{d}\mathbf{S}$；正向：**右手螺旋定则** | 空间闭曲线 $\Gamma$ 天然闭合，**选截口平面片当 $\Sigma$** 最省力 | 用平面合一投影 $(-z_x, -z_y, 1)\,\mathrm{d}x\mathrm{d}y$ 一步压回 $D_{xy}$ 二重积分 | 空间单连通内 $\operatorname{rot}\mathbf{F} \equiv \mathbf{0}$；$U = \int_0^x P(t,0,0)\,\mathrm{d}t + \int_0^y Q(x,t,0)\,\mathrm{d}t + \int_0^z R(x,y,t)\,\mathrm{d}t$ |

---

## 五、考前跨章串联自测题

**综合自测 1（幂级数先积后导求和 $+$ 数项级数求值）**：求幂级数 $\sum_{n=0}^{\infty} (-1)^n \frac{2n + 2}{(2n + 1)!} x^{2n+1}$ 的收敛域与和函数 $S(x)$，并据此求出数项级数 $\sum_{n=0}^{\infty} (-1)^n \frac{n + 1}{(2n + 1)!}$ 的精确和。（2023 春期中真题第 五 题，提示：分母有 $(2n+1)!$ 联想到 $\sin x$，分子多出的 $2n + 2$ 恰好可通过逐项积分消去！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：阶乘分母让收敛半径直接等于 $+\infty$。看分子 $2n + 2$ 与幂次 $x^{2n+1}$：直接对 $(2n+2)x^{2n+1}$ 从 $0$ 到 $x$ 积分一次就变成 $x^{2n+2} = x \cdot x^{2n+1}$，凑出 $x \sin x$ 后再求一次导即出和函数！

**完整解答**：

**第 1 步**，**求收敛域**：记 $u_n(x) = (-1)^n \frac{2n+2}{(2n+1)!} x^{2n+1}$。对任意 $x \ne 0$：

$$
\lim_{n\to\infty} \left\lvert \frac{u_{n+1}(x)}{u_n(x)} \right\rvert = \lim_{n\to\infty} \frac{2n + 4}{(2n + 2)(2n + 3)(2n + 2)} x^2 = 0 < 1,
$$

故幂级数在 **$(-\infty, +\infty)$** 上处处绝对收敛，收敛域为 $(-\infty, +\infty)$。

**第 2 步**，**先积后导求和函数 $S(x)$**：在 $(-\infty, +\infty)$ 上对 $S(x)$ 从 $0$ 到 $x$ 逐项积分：

$$
\int_0^x S(t)\,\mathrm{d}t = \sum_{n=0}^{\infty} (-1)^n \frac{x^{2n+2}}{(2n + 1)!} = x \sum_{n=0}^{\infty} (-1)^n \frac{x^{2n+1}}{(2n + 1)!} = x \sin x.
$$

两边对 $x$ 求导即得和函数：

$$
S(x) = (x \sin x)' = \sin x + x \cos x, \quad x \in (-\infty, +\infty).
$$

**第 3 步**，**代入 $x = 1$ 求数项级数和**：
令 $x = 1$，得 $\sum_{n=0}^{\infty} (-1)^n \frac{2n + 2}{(2n + 1)!} = S(1) = \sin 1 + \cos 1$，两边同除以 $2$：

$$
\sum_{n=0}^{\infty} (-1)^n \frac{n + 1}{(2n + 1)!} = \frac{\sin 1 + \cos 1}{2}.
$$

**易错提醒**：看到 $(2n+1)!$ 或 $(2n)!$ 别去硬做两次逐项求导解微分方程——直接配出 $\sin x$ 或 $\cos x$ 的幂次，一次积分一次求导两分钟封顶。

</details>

**综合自测 2（方向导数最大值 $+$ 边界 Lagrange 最值跨章大题）**：设 $xy$ 平面上的闭椭圆区域 $D = \{(x, y) \mid x^2 + y^2 - xy \le 75\}$，二元函数 $h(x, y) = 75 - x^2 - y^2 + xy$。(1) 求 $h(x, y)$ 在点 $M(x_0, y_0)$ 处方向导数的最大值 $g(x_0, y_0)$ 的表达式；(2) 在 $D$ 的边界曲线 $x^2 + y^2 - xy = 75$ 上找出使 $g(x, y)$ 达到最大值的点。（2023 春期中压轴第 七 题）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第 (1) 问考第 6 讲“方向导数最大值等于梯度的模 $\lVert \nabla h \rVert$”；第 (2) 问把梯度模的平方 $\big[g(x,y)\big]^2$ 当作新目标函数，在边界椭圆上套第 8 讲的 Lagrange 乘数法，利用两式相加减因式分解秒求驻点！

**完整解答**：

**第 1 步**，**求最大方向导数表达式 $g(x_0, y_0)$**：
$h(x, y)$ 为多项式处处可微，梯度为 $\nabla h(x, y) = (-2x + y,\ x - 2y)$。
沿梯度方向的方向导数最大，最大值为梯度的模：

$$
g(x_0, y_0) = \lVert \nabla h(x_0, y_0) \rVert = \sqrt{(-2x_0 + y_0)^2 + (x_0 - 2y_0)^2} = \sqrt{5x_0^2 - 8x_0 y_0 + 5y_0^2}.
$$

**第 2 步**，**在边界 $x^2 + y^2 - xy = 75$ 上求 $g(x, y)$ 的最大值点**：
最大化 $g(x, y)$ 等价于最大化 $F(x, y) = g^2(x, y) = 5x^2 - 8xy + 5y^2$。
构造 Lagrange 函数 $L(x, y, \lambda) = 5x^2 - 8xy + 5y^2 + \lambda(x^2 - xy + y^2 - 75)$：

$$
\begin{cases} L_x = 10x - 8y + \lambda(2x - y) = 0, & (1) \\ L_y = -8x + 10y + \lambda(2y - x) = 0. & (2) \end{cases}
$$

- $(1) + (2)$ 得 $(2 + \lambda)(x + y) = 0 \implies y = -x$ 或 $\lambda = -2$；
- $(1) - (2)$ 得 $(18 + 3\lambda)(x - y) = 0 \implies y = x$ 或 $\lambda = -6$。

分别代回约束 $x^2 - xy + y^2 = 75$：

- **当 $y = -x$（即 $\lambda = -6$）时**：$3x^2 = 75 \implies x = \pm 5$，得两点 **$(5, -5)$** 与 **$(-5, 5)$**，此时 $F = 450$，$g = 15\sqrt{2}$；
- **当 $y = x$（即 $\lambda = -2$）时**：$x^2 = 75 \implies x = \pm 5\sqrt{3}$，得两点 $(5\sqrt{3}, 5\sqrt{3})$ 与 $(-5\sqrt{3}, -5\sqrt{3})$，此时 $F = 150$，$g = 5\sqrt{6}$。

对比知，使 $g(x, y)$ 达到最大值的点为 **$(5, -5)$ 和 $(-5, 5)$**。

**易错提醒**：对称二元二次型方程组用“两式相加、两式相减”直接分解出 $(x+y)$ 和 $(x-y)$ 两条对称主轴，既快又不会漏掉负号对称点 $(-5, 5)$。

</details>

**综合自测 3（平面含奇点非闭合曲线换路计算真题）**：计算第二型曲线积分 $I = \int_L \frac{(3x + y)\,\mathrm{d}x - (x - 3y)\,\mathrm{d}y}{x^2 + y^2}$，其中 $L$ 是沿曲线 $y = \pi\cos\frac{x}{2}$ 从点 $A(0, \pi)$ 到点 $B(\pi, 0)$ 的一段弧。（2022 春期末真题第 四 题，12 分大题！提示：检查奇点 $(0,0)$ 位置，在第一象限去原点单连通域内换成等半径圆弧 $x^2+y^2 = \pi^2$ 即可让分母变常数！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：直接把 $y = \pi\cos\frac{x}{2}$ 代进分母没法积分。观察发现唯一奇点是原点 $(0, 0)$，而在 $x \in [0, \pi]$ 上曲线 $y = \pi\cos\frac{x}{2} \ge 0$ 且不经过原点！连接 $A(0,\pi)$ 到 $B(\pi,0)$ 换走第一象限圆弧 $L_1: x = \pi\cos t, y = \pi\sin t$，两曲线围成的区域不包住原点，积分完全相等且圆弧上分母恒为 $\pi^2$！

**完整解答**：

**第 1 步**，**验证非奇点区域无旋**：
记 $P = \frac{3x + y}{x^2 + y^2},\ Q = \frac{-x + 3y}{x^2 + y^2}$。在 $(x, y) \ne (0, 0)$ 处：

$$
\frac{\partial Q}{\partial x} = \frac{-(x^2+y^2) - (-x+3y)2x}{(x^2+y^2)^2} = \frac{x^2 - 6xy - y^2}{(x^2+y^2)^2} = \frac{\partial P}{\partial y}.
$$

**第 2 步**，**换走第一象限圆弧避开原点**：
连接起点 $A(0, \pi)$ 到终点 $B(\pi, 0)$ 作第一象限圆弧 $L_1: x = \pi\cos t,\ y = \pi\sin t$（参数 $t$ 从 $\frac{\pi}{2}$ 到 $0$）。
由于 $L$ 与 $L_1$ 均位于不含原点 $(0, 0)$ 的单连通区域（如右半开平面与上半开平面的并集）内，围成的闭区域内部无奇点，由 Green 公式知 $\int_L = \int_{L_1}$。

**第 3 步**，**在圆弧 $L_1$ 上代分母常数 $\pi^2$ 计算**：
在 $L_1$ 上 $x^2 + y^2 = \pi^2$，起点 $t = \frac{\pi}{2}$ 到终点 $t = 0$：

$$
\begin{aligned}
I &= \int_{L_1} \frac{3(x\,\mathrm{d}x + y\,\mathrm{d}y) + (y\,\mathrm{d}x - x\,\mathrm{d}y)}{x^2 + y^2} \\
&= \left[\frac{3}{2}\ln(x^2 + y^2)\right]_{(0,\pi)}^{(\pi,0)} + \int_{\pi/2}^{0} \frac{(\pi\sin t)(-\pi\sin t) - (\pi\cos t)(\pi\cos t)}{\pi^2}\,\mathrm{d}t \\
&= 0 + \int_{\pi/2}^{0} (-1)\,\mathrm{d}t = \frac{\pi}{2}.
\end{aligned}
$$

**易错提醒**：换路时绝不能选经过原点 $(0,0)$ 的折线 $(0,\pi) \to (0,0) \to (\pi,0)$，因为原点正是分母为零的奇点；选第一象限圆弧既避开了奇点，又让起点和终点半径相等使对数项直接抵消为零！

</details>

**综合自测 4（Stokes 公式立方体斜截六边形环流压轴真题）**：计算空间曲线积分 $I = \oint_\Gamma (2e^x + y^2 - z^2)\,\mathrm{d}x + (y^2 + z^2 - x^2)\,\mathrm{d}y + (x^2 - y^2 + 4\ln(z^2 + 1))\,\mathrm{d}z$，其中 $\Gamma$ 是平面 $x + y + z = \frac{3}{2}$ 截单位立方体 $0 \le x \le 1,\ 0 \le y \le 1,\ 0 \le z \le 1$ 表面所得的截痕，从 $x$ 轴正向往原点看去取逆时针方向。（改编自 2023 春期末真题第 六 题）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：单变量自配项 $2e^x, y^2, 4\ln(z^2+1)$ 在求旋度时偏导全为 $0$！右手定则判出截口平面片 $\Sigma: x + y + z = \frac{3}{2}$ 取上侧，用合一投影法 $(\mathrm{d}y\mathrm{d}z, \mathrm{d}z\mathrm{d}x, \mathrm{d}x\mathrm{d}y) = (1, 1, 1)\,\mathrm{d}x\mathrm{d}y$ 压到地面单位正方形上，切掉两个小直角三角形即可口算出投影面积！

**完整解答**：

**第 1 步**，**选张成平面片 $\Sigma$ 并定侧**：
取 $\Sigma$ 为平面 $z = \frac{3}{2} - x - y$ 被单位立方体 $[0,1]^3$ 截出的正六边形平面片。从 $x$ 轴正向看去 $\Gamma$ 为逆时针，由右手螺旋定则知法向量与 $x$ 轴正向夹锐角，对应 $\Sigma$ 的**上侧**（法向与 $(1, 1, 1)$ 同向）。

**第 2 步**，**算旋度并用上侧合一投影化简**：
计算旋度得 $\operatorname{rot}\mathbf{F} = \big(-2y - 2z,\ -2z - 2x,\ -2x - 2y\big) = -2(y + z,\ z + x,\ x + y)$。
在平面 $z = \frac{3}{2} - x - y$ 上侧，$(\mathrm{d}y\mathrm{d}z, \mathrm{d}z\mathrm{d}x, \mathrm{d}x\mathrm{d}y) = (-z_x, -z_y, 1)\,\mathrm{d}x\mathrm{d}y = (1, 1, 1)\,\mathrm{d}x\mathrm{d}y$，由 Stokes 公式：

$$
\begin{aligned}
I &= \iint_{D_{xy}} -2\big[(y + z) + (z + x) + (x + y)\big]\mathrm{d}x\mathrm{d}y \\
&= \iint_{D_{xy}} -4(x + y + z)\,\mathrm{d}x\mathrm{d}y = \iint_{D_{xy}} -4 \cdot \frac{3}{2}\,\mathrm{d}x\mathrm{d}y = -6 \cdot \sigma(D_{xy}).
\end{aligned}
$$

**第 3 步**，**几何割补求地面投影域 $D_{xy}$ 的面积**：
$\Sigma$ 上的点满足 $0 \le x \le 1,\ 0 \le y \le 1$ 且 $0 \le \frac{3}{2} - x - y \le 1 \iff \frac{1}{2} \le x + y \le \frac{3}{2}$。
即从面积为 $1$ 的单位正方形 $[0,1]^2$ 中，切去左下角 $x + y < \frac{1}{2}$（直角边 $\frac{1}{2}$ 的等腰直角三角形，面积 $\frac{1}{8}$）和右上角 $x + y > \frac{3}{2}$（直角边 $\frac{1}{2}$ 的等腰直角三角形，面积 $\frac{1}{8}$）：

$$
\sigma(D_{xy}) = 1 - \frac{1}{8} - \frac{1}{8} = \frac{3}{4} \implies I = -6 \times \frac{3}{4} = -\frac{9}{2}.
$$

**易错提醒**：用合一投影直接落到地面正方形做割补减法，彻底省去了计算空间正六边形边长与斜率放大因子 $\sqrt{3}$ 的繁琐过程！

</details>
