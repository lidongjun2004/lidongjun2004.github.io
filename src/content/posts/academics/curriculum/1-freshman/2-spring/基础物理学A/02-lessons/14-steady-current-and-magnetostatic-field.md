---
title: "第 14 讲：稳恒电流、毕奥-萨伐尔定律与安培环路定理"
description: "从电流连续性方程出发，完整打通毕奥-萨伐尔定律四大积分模型（直导线、圆弧、轴线、旋转带电体）与磁高斯定理、安培环路定理及偏心挖孔圆柱叠加法。"
date: 2026-08-27
updated: 2026-12-02
---

静止的电荷只在周围激发静电场；一旦电荷定向流动起来形成稳恒电流，周围空间就会额外长出一个不随时间变化的**恒定磁场 $\boldsymbol{B}$**。

好消息是，恒定磁场的整套数学架构与前两讲的静电场几乎完全对称：**毕奥-萨伐尔定律**扮演了库仑定律的角色（管任意形状电流的微元矢量积分），而**磁高斯定理**与**安培环路定理**则分别给出了磁场的通量与环流全局规律。但千万小心它们之间刚好颠倒过来的秉性：静电场是有源无旋场，而恒定磁场恰恰是**无源有旋场**，叉乘定方向成了这一章的第一道门槛。

## 电流密度、连续性方程与欧姆定律微分形式

宏观导线里的电流强度定义为单位时间内穿过某截面的净电荷量 $I = \mathrm{d}q / \mathrm{d}t$（规定**正电荷**定向移动方向为电流正方向；金属中电子向 $-x$ 漂移，电流方向则是 $+x$）。如果要精细描述大块三维导体内部每一点电流往哪流、有多密，必须引入矢量场**电流密度 $\boldsymbol{J}$**（方向为该点正电荷定向速度方向，大小等于垂直穿过单位面积的电流），穿过任意曲面 $S$ 的总电流就是 $\boldsymbol{J}$ 的通量：

$$
I = \iint_S \boldsymbol{J}\cdot\mathrm{d}\boldsymbol{S}
$$

若单位体积内有 $n$ 个载流子，每个载流子带电量为 $q$、平均漂移速度为 $\boldsymbol{v}_d$，在 $\mathrm{d}t$ 内穿过垂直微元面 $\mathrm{d}S_\perp$ 的圆柱体积为 $v_d\,\mathrm{d}t\,\mathrm{d}S_\perp$，立得微观表达式 $\boldsymbol{J} = nq\boldsymbol{v}_d$。

由电荷守恒定律：任意闭合曲面 $S$ 每秒向外流出的净电流 $\oiint_S \boldsymbol{J}\cdot\mathrm{d}\boldsymbol{S}$，必然等于面内总电荷减少的速率 $-\mathrm{d}q_{\text{in}}/\mathrm{d}t$。这就是**电流连续性方程**：

$$
\oiint_S \boldsymbol{J}\cdot\mathrm{d}\boldsymbol{S} = -\frac{\mathrm{d}q_{\text{in}}}{\mathrm{d}t} \quad \xrightarrow{\text{稳恒电流 } \partial\rho/\partial t = 0} \quad \oiint_S \boldsymbol{J}\cdot\mathrm{d}\boldsymbol{S} = 0
$$

这说明**稳恒电流的电流线必须是闭合曲线，绝不会在导体内任何一点凭空中断或堆积电荷**！同时，把高中熟悉的宏观欧姆定律 $U = IR$（其中 $R = \rho_e l / S$）缩小到一段长 $\mathrm{d}l$、截面 $\mathrm{d}S$ 的无穷小圆柱体上（$E\,\mathrm{d}l = (J\,\mathrm{d}S)(\rho_e\,\mathrm{d}l/\mathrm{d}S)$），几何尺寸全部消掉，得到逐点成立的**欧姆定律微分形式**（$\sigma = 1/\rho_e$ 为电导率）：

$$
\boldsymbol{J} = \sigma\boldsymbol{E} = \frac{1}{\rho_e}\boldsymbol{E}
$$

## 毕奥-萨伐尔定律与四大必背磁场积分模型

1820 年毕奥和萨伐尔通过实验测出，真空中一段载流微元 $I\mathrm{d}\boldsymbol{l}$（方向顺着电流流向）在距其位矢为 $\boldsymbol{r} = r\boldsymbol{e}_r$（**从电流元指向场点 $P$**！）处激发的磁感应强度微元为：

$$
\mathrm{d}\boldsymbol{B} = \frac{\mu_0}{4\pi}\frac{I\mathrm{d}\boldsymbol{l}\times\boldsymbol{e}_r}{r^2} = \frac{\mu_0}{4\pi}\frac{I\mathrm{d}\boldsymbol{l}\times\boldsymbol{r}}{r^3}
$$

其中真空磁导率 **$\mu_0 = 4\pi\times 10^{-7}\,\mathrm{T\cdot m/A}$**（或 $\mathrm{N/A^2}$、$\mathrm{H/m}$，注意 $\dfrac{\mu_0}{4\pi} = 10^{-7}$ 整整齐齐，比 $\varepsilon_0$ 好算得多！），磁感应强度 $\boldsymbol{B}$ 的单位是特斯拉（$\mathrm{T}$）。
如果把电流元还原成微观单颗低速运动点电荷（$I\mathrm{d}\boldsymbol{l} \leftrightarrow q\boldsymbol{v}$），立刻得到**运动点电荷的磁场公式**（2022 春选择题第 8 题直接考到！）：

$$
\boldsymbol{B} = \frac{\mu_0}{4\pi}\frac{q\boldsymbol{v}\times\boldsymbol{e}_r}{r^2}
$$

注意叉乘带来的第一条速判铁律：**在一段直导线自身的延长线上，由于 $\mathrm{d}\boldsymbol{l} \parallel \boldsymbol{e}_r$（夹角为 $0$ 或 $\pi$，$\sin\theta = 0$），整段直导线产生的磁场恒等于零！**

下面四个标准积分结论必须既会微元推导，又能一秒钟默写用于组合叠加题：

### 1. 有限长载流直导线（与半无限长、无限长特例）

载有电流 $I$ 的直导线，求距导线垂直距离为 $a$ 的场点 $P$ 处的磁感应强度。沿导线取微元 $I\mathrm{d}l$，由右手定则知**整根直导线上所有微元在 $P$ 点产生的 $\mathrm{d}\boldsymbol{B}$ 方向完全相同**（全部垂直穿过导线与 $P$ 构成的平面）！因此根本不用投影分解 $\mathrm{d}\boldsymbol{B}$，直接把标量大小积分即可！

设微元到 $P$ 的连线与电流前进方向夹角为 $\theta \in [\theta_1, \theta_2]$（用垂足距离 $l = -a\cot\theta \implies \mathrm{d}l = a\csc^2\theta\,\mathrm{d}\theta$，$r = a\csc\theta$，再次完美约掉 $\csc^2\theta$！；若改用与垂线 $OP$ 的有向夹角 $\beta \in [\beta_1, \beta_2]$ 则是 $\sin\beta_2 - \sin\beta_1$）：

$$
B = \int_{\theta_1}^{\theta_2} \frac{\mu_0 I(a\csc^2\theta\,\mathrm{d}\theta)\sin\theta}{4\pi(a\csc\theta)^2} = \frac{\mu_0 I}{4\pi a}\int_{\theta_1}^{\theta_2} \sin\theta\,\mathrm{d}\theta = \frac{\mu_0 I}{4\pi a}(\cos\theta_1 - \cos\theta_2)
$$

背熟三个特例（方向均用**安培右手螺旋定则**确定：大拇指顺电流方向，弯曲四指切向即为 $\boldsymbol{B}$ 方向）：

- **无限长直导线**（$\theta_1 = 0,\; \theta_2 = \pi$）：**$B = \dfrac{\mu_0 I}{2\pi a}$**；
- **半无限长直导线端点正侧方**（$\theta_1 = \pi/2,\; \theta_2 = \pi$，注意 $\cos\pi = -1$，故 $0 - (-1) = 1$）：**$B = \dfrac{\mu_0 I}{4\pi a}$**（恰为无限长的一半！）；
- **边长为 $L$ 的正方形载流框中心**（4 段等长直导线，$a = L/2,\; \theta_1 = 45^\circ,\; \theta_2 = 135^\circ$）：$B = 4\times\dfrac{\mu_0 I}{4\pi(L/2)}\left(\dfrac{\sqrt{2}}{2} - \left(-\dfrac{\sqrt{2}}{2}\right)\right) = \dfrac{2\sqrt{2}\mu_0 I}{\pi L}$。

### 2. 圆弧载流导线圆心与载流圆线圈轴线

- **半径为 $R$、圆心角为 $\varphi$（弧度制！）的载流圆弧在圆心 $O$ 处**：每一小段 $\mathrm{d}\boldsymbol{l}$ 都严格垂直于径向 $\boldsymbol{e}_r$（$\sin 90^\circ = 1$），距离恒为 $R$，弧长总和 $R\varphi$，一步写出：

  $$
  B_O = \frac{\mu_0 I\varphi}{4\pi R} \quad \xrightarrow{\text{完整一圈 } \varphi = 2\pi} \quad B_{\text{圆心}} = \frac{\mu_0 I}{2R}
  $$

  （千万对比分母：无限长直导线是 **$2\pi a$ 有 $\pi$**，完整圆线圈圆心是 **$2R$ 没有 $\pi$**！半圆弧则是 $\dfrac{\mu_0 I}{4R}$！）
- **半径为 $R$ 的载流圆线圈在轴线距圆心 $x$ 处**：微元 $\mathrm{d}\boldsymbol{l}$ 依然垂直于斜边 $r = \sqrt{R^2 + x^2}$，故 $\mathrm{d}B = \dfrac{\mu_0 I\,\mathrm{d}l}{4\pi(R^2+x^2)}$；但因为 $\mathrm{d}\boldsymbol{B}$ 垂直于斜边 $r$，垂直轴线的分量绕一圈抵消，沿轴线分量需乘 $\sin\alpha = \dfrac{R}{\sqrt{R^2+x^2}}$（注意分子乘的是 **$R$**，而第 10 讲带电圆环轴线电场分子乘的是 $x$！）：

  $$
  B(x) = \frac{\mu_0 I R^2}{2(R^2 + x^2)^{3/2}} \quad \xrightarrow{\text{远场 } x \gg R} \quad \boldsymbol{B} \approx \frac{\mu_0}{2\pi}\frac{\boldsymbol{p}_m}{\lvert x\rvert^3}\;(\text{其中磁矩 } \boldsymbol{p}_m = I\pi R^2\boldsymbol{e}_n)
  $$

### 3. 旋转带电体的“微元等效电流法”

一个绝缘圆盘（半径 $R$，均匀带电面密度 $\sigma$）绕过盘心垂直轴以匀角速度 $\omega$ 旋转，求盘心处的磁感应强度 $B_O$。
破题口诀：**切同心细环，把一圈电荷除以旋转周期 $T = 2\pi / \omega$ 变成等效圆电流 $\mathrm{d}I$！**
在半径 $r$ 处切宽为 $\mathrm{d}r$ 的细圆环，环上总电量 $\mathrm{d}q = \sigma\cdot 2\pi r\,\mathrm{d}r$。每隔一个周期 $T = 2\pi / \omega$，整环电量 $\mathrm{d}q$ 都完整流过环上任一截面一次，因此等效微电流为：

$$
\mathrm{d}I = \frac{\mathrm{d}q}{T} = \frac{\omega}{2\pi}\mathrm{d}q = \omega\sigma r\,\mathrm{d}r
$$

每个微圆电流在圆心贡献 $\mathrm{d}B_O = \dfrac{\mu_0\,\mathrm{d}I}{2r} = \dfrac{1}{2}\mu_0\omega\sigma\,\mathrm{d}r$（$r$ 竟然约掉了！），从 $0$ 积分到 $R$ 立得盘心磁场：**$B_O = \dfrac{1}{2}\mu_0\sigma\omega R$**！（顺手积分总磁矩 $p_m = \int_0^R \pi r^2\,\mathrm{d}I = \dfrac{1}{4}\pi\sigma\omega R^4 = \dfrac{1}{4}Q\omega R^2$，对比圆盘角动量 $L = \frac{1}{2}mR^2\omega$，你会发现任何电荷质量均匀成比例分布的刚体都满足神奇的经典旋磁比恒等式：**$\dfrac{\boldsymbol{p}_m}{\boldsymbol{L}} = \dfrac{Q}{2m}$**！）

**思考与小练 1**（2020 春选择题第 8 题 & 2009 春选择题第 9 题融合：折弯导线与分流圆环磁场）：（1）将一根无限长导线弯成“左半无限长直导线（沿 $x$ 轴从 $-\infty$ 到 $-R$）+ 上半圆弧（半径 $R$，圆心在原点 $O$）+ 右半无限长直导线（沿 $x$ 轴从 $+R$ 到 $+\infty$）”的平面形状，通以电流 $I = 2.0\,\mathrm{A}$，$R = 0.20\,\mathrm{m}$，求圆心 $O$ 处的磁感应强度大小；（2）若将一个半径为 $R$ 的均匀电阻细圆环在任意两点 $A, B$ 焊接引线通入总电流 $I$ 并从另一点流出，求圆心 $O$ 处的合磁感应强度。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：凡是组合导线题，**先把整条导线拆成几段直线和圆弧，逐段检查“是不是在延长线上”**！第（1）问两段半无限长直导线的延长线竟然都直接穿过圆心 $O$！第（2）问并联分流电阻与弧长成正比，电流与弧长成反比，算算两段圆弧的 $I_1\varphi_1$ 和 $I_2\varphi_2$ 会发生什么！

**完整解答**：

1. 拆成三段叠加：
   - 左半无限长直导线与右半无限长直导线的延长线均穿过原点 $O$（$\mathrm{d}\boldsymbol{l} \parallel \boldsymbol{r}$），故两段直导线在 $O$ 点激发的磁场均为 **$0$**！
   - 只有半径为 $R$ 的上半圆弧（圆心角 $\varphi = \pi$）在 $O$ 点激发垂直纸面向里的磁场：

     $$
     B_O = \frac{\mu_0 I}{4R} = \frac{4\pi\times 10^{-7} \times 2.0}{4 \times 0.20}\,\mathrm{T} = \pi\times 10^{-6}\,\mathrm{T} \approx 3.14\times 10^{-6}\,\mathrm{T}
     $$

   （注：若 2020 春原卷配图中两段半无限长直导线是垂直于直径相切引出——即呈 U 形槽，则两段半无限长直导线距圆心垂距为 $R$ 且与半圆弧同向绕行，此时 $B_O = 2\times\dfrac{\mu_0 I}{4\pi R} + \dfrac{\mu_0 I}{4R} = \dfrac{\mu_0 I}{2R}\left(\dfrac{1}{\pi} + \dfrac{1}{2}\right) = 4.1\times 10^{-6}\,\mathrm{T}$，正好对应原卷选项 A！看图时只需看直导线是“对准圆心径向进出”还是“切向平行引出”，两种考法全在掌中！）

2. 设两段圆弧圆心角分别为 $\varphi_1$ 和 $\varphi_2 = 2\pi - \varphi_1$。均匀电阻丝阻值正比于弧长：$R_1 / R_2 = \varphi_1 / \varphi_2$。并联电压相等使电流反比于电阻：$I_1 \varphi_1 = I_2 \varphi_2$！
   两段圆弧绕圆心的流向一个顺时针、一个逆时针，在圆心产生的磁场方向严格相反、大小分别为 $\dfrac{\mu_0 I_1\varphi_1}{4\pi R}$ 与 $\dfrac{\mu_0 I_2\varphi_2}{4\pi R}$——**无论引线接在圆环上哪两个点（哪怕把两个半圆折成互相垂直的空间角时再按矢量正交合成），平面同圆环并联分流在圆心处的合磁场永远精确抵消为 $0$**！（前提是两端引出直导线沿径向延长线进出，不额外贡献磁场。）

**易错提醒**：看清半无限长直导线与圆弧是“径向连接（直导线过圆心，$B_{\text{直}}=0$）”还是“切向连接（直导线垂距为 $R$，$B_{\text{直}}=\frac{\mu_0 I}{4\pi R}$）”，这是期末选择题最爱变的两个双胞胎图！

</details>

## 磁场高斯定理与安培环路定理

与静电场一对一对比，恒定磁场的两条基本积分定理把性质完全翻了个面：

1. **磁场的高斯定理（无源场 / 无磁单极子）**：
   自然界至今从未发现单独存在的“北极磁荷”或“南极磁荷”，每一根磁感线都是**既无起点也无终点的闭合曲线**（在磁铁外部从 N 极到 S 极，在磁铁内部又从 S 极穿回 N 极闭合成圈）。因此穿过**任意闭合曲面 $S$** 的磁通量恒等于零（2022 春选择题第 9 题原题）：

   $$
   \Phi_m = \oiint_S \boldsymbol{B}\cdot\mathrm{d}\boldsymbol{S} = 0
   $$

2. **真空恒定磁场的安培环路定理（有旋场）**：
   在**稳恒闭合电流**激发的磁场中，磁感应强度 $\boldsymbol{B}$ 沿任意闭合环路 $L$ 的线积分（环流），等于穿过以 $L$ 为边界的任意曲面 $S$ 的净电流代数和乘以 $\mu_0$：

   $$
   \oint_L \boldsymbol{B}\cdot\mathrm{d}\boldsymbol{l} = \mu_0 \sum_{L\text{内}} I_{\text{穿}}
   $$

   **正负号右手螺旋法则**：右手四指弯曲顺着你人为选定的闭合环路 $L$ 绕行积分方向，大拇指指出的方向为正法向——与大拇指同向穿过的电流记为 $+I$，反向穿过的记为 $-I$，没穿过环路的电流（在环路外）记为 $0$！

像静电场高斯定理一样，必须钉死两条概念红线：

- **左端 $\boldsymbol{B}$ 由环路内外全部电流共同产生，右端环流只由穿过环路的电流决定**（环外电流改变环上每一点的 $\boldsymbol{B}$，但不改变整圈线积分）；
- **为什么一段孤立的有限长直导线不能套 $\oint \boldsymbol{B}\cdot\mathrm{d}\boldsymbol{l} = \mu_0 I$？**（北航第 24 讲课件开头灵魂拷问！）若一段短直导线长为 $2a$，在中垂面上画半径为 $a$ 的圆环，圆上每点 $B = \dfrac{\mu_0 I}{4\pi a}(\cos 45^\circ - \cos 135^\circ) = \dfrac{\sqrt{2}\mu_0 I}{4\pi a}$，乘周长 $2\pi a$ 算得环流只有 $\dfrac{\sqrt{2}}{2}\mu_0 I \neq \mu_0 I$！原因在于：**孤立有限长导线两端在不断堆积正负电荷，不是稳恒闭合电流**，漏掉了两端时变电场贡献的位移电流（第 17 讲揭晓）！

### 四大对称电流分布选安培环路速查表

| 稳恒对称电流场源 | 选取的闭合安培环路 $L$ | 环路方程与磁场分布标准结论 |
| --- | --- | --- |
| **无限长均匀载流圆柱体**（半径 $R$，总电流 $I$） | 垂直轴线的同心圆环（周长 $2\pi r$） | **柱外**（$r \ge R$）：$B = \dfrac{\mu_0 I}{2\pi r}$；**柱内**（$r < R$，$I_{\text{穿}} = I\frac{r^2}{R^2}$）：**$B = \dfrac{\mu_0 I r}{2\pi R^2}$**（矢量式 $\boldsymbol{B} = \dfrac{1}{2}\mu_0\boldsymbol{J}\times\boldsymbol{r}$！若为空心薄圆筒，筒内 $B \equiv 0$） |
| **无限长密绕直螺线管**（单位长度匝数 $n$，电流 $I$） | 一边在管内平行轴线（长 $l$）、一边在管外无穷远（$B_{\text{外}}=0$）、两短边垂直磁感线的**矩形环路** | $Bl + 0 + 0 + 0 = \mu_0(nl)I \implies$ **管内匀强场 $B = \mu_0 n I$**，管外 $B = 0$（注意管口端面中心恰为一半 $\frac{1}{2}\mu_0 n I$） |
| **密绕细螺绕环**（总匝数 $N$，电流 $I$，环半径 $r$） | 环管内部同心圆环（周长 $2\pi r$，穿过全部 $N$ 匝！） | $B\cdot 2\pi r = \mu_0 N I \implies$ **管内 $B = \dfrac{\mu_0 N I}{2\pi r}$**（细环平均周长 $l=2\pi R$ 时即 $\mu_0 n I$），环管外处处 $B = 0$ |
| **无限大均匀载流薄平面**（面线电流密度为 $i$，即单位宽度电流） | 垂直穿过电流板、上下对称平行板面的**矩形环路**（宽 $l$，穿入电流 $il$） | $Bl + Bl = \mu_0(il) \implies$ **两侧反向匀强磁场 $B = \dfrac{1}{2}\mu_0 i$** |

**思考与小练 2**（2024 春期末选择题第 8 题原题：偏心挖空长直圆柱导体的空腔磁场）：在半径为 $R$ 的无限长直金属圆柱体内部，偏心地挖去一个半径为 $r\;(r < R)$ 的无限长直圆柱形空腔，两圆柱体轴线平行且轴间距离为 $a\;(a + r < R)$。今在此剩余空心导体上沿轴向通以总电流 $I$，电流在剩余横截面上均匀分布。求空心部分轴线 $O'$（乃至整个空腔内任意一点！）处的磁感应强度大小。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：跟第 11 讲偏心球腔电场一模一样的**补偿叠加法**！先算出电流密度大小 $J$（**头号大坑：总电流 $I$ 流过的是挖孔后的净面积 $\pi(R^2 - r^2)$，绝不是 $\pi R^2$！**），然后把空腔填上 $+\boldsymbol{J}$ 和 $-\boldsymbol{J}$，套柱内矢量公式 $\boldsymbol{B}_{\text{内}} = \dfrac{1}{2}\mu_0\boldsymbol{J}\times\boldsymbol{r}$ 两行秒杀！

**完整解答**：

1. **先求真实电流密度 $J$**：电流均匀分布在净截面积 $S_{\text{净}} = \pi R^2 - \pi r^2$ 上，故：

   $$
   J = \frac{I}{\pi(R^2 - r^2)}
   $$

2. **矢量补偿叠加求腔内任意点 $P$ 的磁场**：
   将挖孔导体等效为【半径 $R$、电流密度 $+\boldsymbol{J}$ 的完整实心大圆柱】与【半径 $r$、反向电流密度 $-\boldsymbol{J}$ 的完整实心小圆柱】的叠加。
   设空腔内任一点 $P$ 相对大柱轴 $O$ 的径向位矢为 $\boldsymbol{r}_1$，相对空腔轴 $O'$ 的径向位矢为 $\boldsymbol{r}_2$，两轴间距矢量 $\overrightarrow{OO'} = \boldsymbol{a}$，满足 $\boldsymbol{r}_1 - \boldsymbol{r}_2 = \boldsymbol{a}$。
   由实心圆柱内部磁场矢量式 $\boldsymbol{B}_{\text{柱内}}(\boldsymbol{r}) = \dfrac{\mu_0 J r}{2}\boldsymbol{e}_\varphi = \dfrac{1}{2}\mu_0\boldsymbol{J}\times\boldsymbol{r}$（因 $\boldsymbol{J} \perp \boldsymbol{r}$）：

   $$
   \boldsymbol{B}(P) = \frac{1}{2}\mu_0\boldsymbol{J}\times\boldsymbol{r}_1 + \frac{1}{2}\mu_0(-\boldsymbol{J})\times\boldsymbol{r}_2 = \frac{1}{2}\mu_0\boldsymbol{J}\times(\boldsymbol{r}_1 - \boldsymbol{r}_2) = \frac{1}{2}\mu_0\boldsymbol{J}\times\boldsymbol{a}
   $$

   可见**整个偏心圆柱空腔内部（自然包含轴线 $O'$）是严格匀强磁场**！因为 $\boldsymbol{J} \perp \boldsymbol{a}$，代入 $J = \dfrac{I}{\pi(R^2 - r^2)}$ 立得大小：

   $$
   B = \frac{1}{2}\mu_0 J a = \frac{\mu_0 I a}{2\pi(R^2 - r^2)} = \frac{\mu_0 I}{2\pi a}\cdot\frac{a^2}{R^2 - r^2}
   $$

**易错提醒**：2024 春原题选项 A 是 $\frac{\mu_0 I}{2\pi a}\cdot\frac{a^2}{R^2}$，选项 C 是 $\frac{\mu_0 I}{2\pi a}\cdot\frac{a^2}{R^2 - r^2}$——凡是选错 A 的同学，全都是把电流密度错算成了 $I / (\pi R^2)$，忘了洞里根本没有金属导电！

</details>

**思考与小练 3**（2022 春期末选择题第 8 题 & 填空第 8 题快速双练）：（1）一质点带电量 $q = 8.0\times 10^{-10}\,\mathrm{C}$，以速率 $v = 3.0\times 10^5\,\mathrm{m/s}$ 在半径 $R = 6.00\times 10^{-3}\,\mathrm{m}$ 的圆周上做匀速圆周运动，求它在轨道圆心处激发的磁感应强度大小 $B$ 和轨道运动磁矩大小 $p_m$；（2）平行无限长直导线 $A$（电流 $I$ 垂直纸面向里）与 $B$（电流 $2I$ 垂直纸面向外）相距 $a$，求连线中点 $P$ 的磁感应强度大小，以及沿逆时针包围 $A$ 和 $B$ 两根导线的闭合曲线 $L$ 的环流 $\oint_L \boldsymbol{B}\cdot\mathrm{d}\boldsymbol{l}$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第（1）问求瞬时圆心磁场必须用**单颗运动点电荷公式** $\frac{\mu_0 qv}{4\pi R^2}$（刚好等于等效圆电流 $I_{\text{eff}} = \frac{q}{2\pi R/v} = \frac{qv}{2\pi R}$ 代入 $\frac{\mu_0 I_{\text{eff}}}{2R}$！），磁矩则是 $I_{\text{eff}}\cdot \pi R^2 = \frac{1}{2}qvR$；第（2）问注意中点处两反向电流的磁场是**同向相加**还是相减，环流正负看右手大拇指！

**完整解答**：

1. 圆心处 $\boldsymbol{v} \perp \boldsymbol{e}_r$：

   $$
   B = \frac{\mu_0}{4\pi}\frac{qv}{R^2} = 10^{-7} \times \frac{8.0\times 10^{-10} \times 3.0\times 10^5}{(6.00\times 10^{-3})^2}\,\mathrm{T} = \frac{2.4\times 10^{-11}}{3.6\times 10^{-5}}\,\mathrm{T} = 6.67\times 10^{-7}\,\mathrm{T}
   $$

   等效平均电流 $I_{\text{eff}} = \dfrac{qv}{2\pi R}$，故轨道磁矩大小为：

   $$
   p_m = I_{\text{eff}}\pi R^2 = \frac{1}{2}qvR = \frac{1}{2}\times 8.0\times 10^{-10}\times 3.0\times 10^5\times 6.00\times 10^{-3}\,\mathrm{A\cdot m^2} = 7.20\times 10^{-7}\,\mathrm{A\cdot m^2}
   $$

2. 设 $A$ 在左（$\otimes I$）、$B$ 在右（$\odot 2I$），在中点 $P$（距两线均为 $a/2$）处：右手定则判出 $A$ 在右侧产生的磁场向下，$B$ 在左侧产生的磁场**也向下**（两反向平行电流在连线之间的磁场同向叠加！）：

   $$
   B_P = \frac{\mu_0 I}{2\pi(a/2)} + \frac{\mu_0(2I)}{2\pi(a/2)} = \frac{3\mu_0 I}{\pi a}
   $$

   若闭合环路 $L$ 沿**逆时针**绕行同时包住 $A, B$，右手四指逆时针弯，大拇指指向**纸面外（$\odot$ 为正）**，故 $I_A = -I$，$I_B = +2I$：

   $$
   \oint_L \boldsymbol{B}\cdot\mathrm{d}\boldsymbol{l} = \mu_0(-I + 2I) = \mu_0 I
   $$

   （考试看图时务必先看环路 $L$ 上的箭头是顺时针还是逆时针，以及哪根导线没被包进去！）

**易错提醒**：两根平行直导线若电流**同向**，连线中点磁场相减；电流**反向**，连线中点磁场反而同向相加！每次花 3 秒比划一下右手定则，绝不靠猜。

</details>
