---
title: "第 15 讲：洛伦兹力、安培力、磁矩与磁介质"
description: "统一微观洛伦兹力与宏观安培力，掌握霍尔效应、弯曲载流导线等效直连线、非匀强磁场线圈合力大题，并打通顺磁/抗磁/铁磁介质与有介质安培环路定理。"
date: 2026-08-27
updated: 2026-12-02
---

第 14 讲解决了“电流怎样激发磁场 $\boldsymbol{B}$”，这一讲我们把因果链倒过来：已知空间存在磁场 $\boldsymbol{B}$，它会对飞进来的运动电荷、通电导线和载流线圈施加怎样的力和力矩？如果再往磁场里塞进铜棒、铝块或软铁芯（**磁介质**），物质内部的微观分子电流又会如何响应，从而引出辅助物理量**磁场强度 $\boldsymbol{H}$**？

整章所有的磁力公式看似花样繁多，其实从头到尾都长在同一个微观根源上——单颗运动电荷受到的**洛伦兹磁力**。

## 洛伦兹力、螺旋磁约束与霍尔效应

一颗带电量为 $q$、以速度 $\boldsymbol{v}$ 运动的粒子，在同时存在电场 $\boldsymbol{E}$ 和磁场 $\boldsymbol{B}$ 的空间中所受的总电磁力称为**洛伦兹力**：

$$
\boldsymbol{F} = q(\boldsymbol{E} + \boldsymbol{v}\times\boldsymbol{B})
$$

在北航课程中，常把其中的磁场力部分 $\boldsymbol{F}_m = q\boldsymbol{v}\times\boldsymbol{B}$ 单独简称为洛伦兹力。使用它时死守两条铁律：

![正负电荷在磁场中运动时洛伦兹力方向的右手定则](/images/academics/curriculum/basic-physics-a1/lessons/lorentz-force-directions.png)

1. **正负电荷反向（电子必添负号！）**：如上图所示，右手四指从速度 $\boldsymbol{v}$ 弯向磁场 $\boldsymbol{B}$，大拇指指向的是**正电荷（$q > 0$）**的受力方向；如果题目给的是**电子（$q = -e < 0$）**（如 2022 春填空第 9 题、2013 春填空第 9 题连续考查！），算完 $\boldsymbol{v}\times\boldsymbol{B}$ 行列式后**千万记得乘上负电号 $-1.6\times 10^{-19}\,\mathrm{C}$**！
2. **洛伦兹磁力永远不做功**：因为 $\boldsymbol{F}_m \perp \boldsymbol{v}$，瞬时功率 $P = \boldsymbol{F}_m\cdot\boldsymbol{v} \equiv 0$，**稳恒磁场永远只改变带电粒子的运动方向，绝不改变其速率和动能**！

### 匀强磁场中的圆周/螺旋轨道与磁镜

将粒子初速度分解为平行于磁场的 $\boldsymbol{v}_\parallel$ 和垂直于磁场的 $\boldsymbol{v}_\perp$（夹角为 $\theta$，$v_\parallel = v\cos\theta,\; v_\perp = v\sin\theta$）：

- 沿磁场方向不受力，做匀速直线运动；
- 垂直磁场平面内受恒定法向磁力 $\lvert q\rvert v_\perp B = \dfrac{mv_\perp^2}{R}$，做匀速圆周运动。两者叠加成等螺距螺旋线，三大参数必背：

  $$
  \text{回旋半径 } R = \frac{mv_\perp}{\lvert q\rvert B}, \qquad \text{回旋周期 } T = \frac{2\pi R}{v_\perp} = \frac{2\pi m}{\lvert q\rvert B}, \qquad \text{螺距 } h = v_\parallel T = \frac{2\pi m v\cos\theta}{\lvert q\rvert B}
  $$

注意看回旋周期 $T$（及回旋角频率 $\omega_c = \lvert q\rvert B/m$）：**在非相对论低速下，$T$ 与粒子速率 $v$ 和轨道半径 $R$ 完全无关！** 回旋加速器正是利用这一等时性，用固定频率的交变电场在 D 形盒缝隙里一圈圈给质子同步加速。而在两端磁场强、中间磁场弱的“橄榄形”非均匀磁场（**磁瓶**）中，粒子飞向强场端时磁感线收拢，垂直磁感线的洛伦兹力产生一个把粒子往回推的轴向分量，使粒子来回反射被囚禁在中间——受控核聚变托卡马克磁约束与地球外层捕获太阳风高能粒子形成范艾伦辐射带（及两极极光），靠的全是这套磁镜机制。

### 霍尔效应：一眼看穿半导体载流子正负

把一块宽为 $b$（上下高度）、厚为 $d$（前后沿磁场厚度）的矩形导电薄片放在垂直穿片的匀强磁场 $B$ 中，沿水平向右通入电流 $I$。不论导电的是带正电的空穴（向右跑）还是带负电的自由电子（向左跑），**由右手定则一比划就会发现：正空穴和负电子竟然受到同方向的向上（或同向下）洛伦兹力！**

这就造就了霍尔效应最神奇的应用——**判断 N 型（电子导电）还是 P 型（空穴导电）半导体**：如果载流子都往上表面偏转堆积，N 型材料上表面攒的是负电子（上低、下高），而 P 型材料上表面攒的是正空穴（上高、下低），拿电压表一测上下表面正负极立见分晓！当横向霍尔电场 $E_H = U_H / b$ 增大到与洛伦兹力平衡时：

$$
\lvert q\rvert E_H = \lvert q\rvert v_d B \implies \frac{U_H}{b} = v_d B
$$

代入微观电流公式 $I = J(bd) = n\lvert q\rvert v_d b d \implies v_d = \dfrac{I}{n\lvert q\rvert bd}$，消去漂移速率 $v_d$，两边宽 $b$ 自动约掉，得到**霍尔电压公式**（记霍尔系数 $R_H = \dfrac{1}{n\lvert q\rvert}$）：

$$
U_H = \frac{1}{n\lvert q\rvert}\frac{IB}{d} = R_H\frac{IB}{d}
$$

注意分母是沿磁场方向的**薄片厚度 $d$**（所以霍尔传感器总是做得极薄以放大 $U_H$）！

## 安培力与平面载流线圈磁矩

金属导线中无数运动载流子受洛伦兹力碰撞晶格，宏观合成就是磁场对通电导线的**安培力**。把微观关系 $I\mathrm{d}\boldsymbol{l} = (nq v_d \mathrm{d}S)\mathrm{d}l\,\boldsymbol{e}_v = \mathrm{d}N\cdot q\boldsymbol{v}_d$ 代入洛伦兹力求和，立即得到**安培定律**：

$$
\mathrm{d}\boldsymbol{F} = I\mathrm{d}\boldsymbol{l}\times\boldsymbol{B}, \qquad \boldsymbol{F} = \int_a^b I\mathrm{d}\boldsymbol{l}\times\boldsymbol{B}
$$

### 匀强磁场等效直连线定理 vs 非匀强磁场分段积分

1. **在匀强磁场 $\boldsymbol{B} = \text{常矢量}$ 中**：$\boldsymbol{B}$ 可以直接提到积分号外面！

   $$
   \boldsymbol{F} = I\left(\int_a^b \mathrm{d}\boldsymbol{l}\right)\times\boldsymbol{B} = I\boldsymbol{L}_{ab}\times\boldsymbol{B}
   $$

   其中 $\boldsymbol{L}_{ab}$ 是**从电流起点 $a$ 直接指向终点 $b$ 的有向直连线段**！不管中间导线弯成半圆、正弦曲线还是乱麻，在匀强磁场中受力永远等于拉直后的弦段受力；特殊地，**任意闭合载流线圈在匀强磁场中所受合安培力恒等于零**（因为起点终点重合，$\oint \mathrm{d}\boldsymbol{l} = \boldsymbol{0}$）！
2. **两平行无限长直导线间的相互作用力**：相距 $d$、通有电流 $I_1, I_2$，导线 2 处在导线 1 激发的 $B_1 = \dfrac{\mu_0 I_1}{2\pi d}$ 中，单位长度所受安培力大小为 **$f = \dfrac{\mu_0 I_1 I_2}{2\pi d}$**，方向遵守**“同向电流相吸，反向电流相斥”**（注意与同种电荷相斥正好相反！）。
3. **在非匀强磁场中（如长直导线旁放一个矩形线圈，2024 春期末计算题压轴！）**：$\boldsymbol{B}$ 随位置变化，**绝对不能把整圈合力直接判零**，必须按四条边分段计算或积分！

### 载流线圈的磁矩、外场力矩与势能

把一个面积为 $S$、匝数为 $N$、通有电流 $I$ 的平面闭合小线圈放进匀强磁场 $\boldsymbol{B}$ 中，合力虽然为零，但相对的两条边受力反向形成力偶，驱动线圈转动！为了与第 10 讲电偶极子 $\boldsymbol{p}_e$ 完全写成同一套数学格式，定义线圈的**磁矩（磁偶极矩）矢量**：

$$
\boldsymbol{p}_m = NIS\boldsymbol{e}_n
$$

其中单位正法向 $\boldsymbol{e}_n$ 由右手四指顺着线圈电流环绕方向弯曲时大拇指给出（单位 $\mathrm{A\cdot m^2}$ 或 $\mathrm{J/T}$）。无论线圈是矩形、圆形还是正三角形（如 2020 春选择题第 9 题：边长 $a$ 的正三角形面积 $S = \frac{\sqrt{3}}{4}a^2$，当 $\boldsymbol{e}_n \perp \boldsymbol{B}$ 时力矩一行写出 $I\cdot\frac{\sqrt{3}}{4}a^2\cdot B$，根本不用去拆三条斜边的力臂！），它在匀强外磁场 $\boldsymbol{B}$ 中受到的**磁力矩**与**磁偶极势能**恒为：

$$
\boldsymbol{M} = \boldsymbol{p}_m\times\boldsymbol{B}, \qquad W_m = -\boldsymbol{p}_m\cdot\boldsymbol{B} = -p_m B\cos\theta
$$

- 当 $\theta = 0$（线圈正法向 $\boldsymbol{e}_n$ 与外磁场 $\boldsymbol{B}$ **同向**）时，$M = 0$，$W_m = -p_m B$ 最低，处于**稳定平衡**（外磁感线顺着线圈自身磁感线穿过，线圈边缘被往外拉张）；
- 当 $\theta = \pi$（$\boldsymbol{e}_n$ 与 $\boldsymbol{B}$ **反向**）时，$M = 0$，$W_m = +p_m B$ 最高，处于**不稳定平衡**（稍微一晃就会翻转 $180^\circ$！）。

**思考与小练 1**（2024 春期末计算题第 4 题压轴真题：长直导线对共面矩形线圈的合力与磁偶极梯度力证明）：一根无限长直导线载有向上电流 $I_1$，一矩形刚性导线框与它共面放置于右侧，矩形长边（长 $l$）与直导线平行，宽为 $b$，靠近直导线的左边距直导线为 $a$，矩形框中通有顺时针（假设左边电流向上与 $I_1$ 同向、右边向下）电流 $I_2$。（1）求长直导线 $I_1$ 作用在矩形回路上的合安培力大小与方向；（2）证明当矩形线圈宽度极小（$b \ll a$）时，线圈所受合力大小满足 $F = p_m\left\lvert\dfrac{\partial B}{\partial x}\right\rvert$，其中 $p_m$ 为矩形线圈的磁矩，$\dfrac{\partial B}{\partial x}$ 为直导线磁场沿垂直导线方向（$x$ 方向）的梯度。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：分上下左右四条边逐段看！上下两条宽边关于彼此对称且电流反向，到直导线的距离分布完全一模一样，积分出的竖直安培力一上一下**严格抵消**！只剩左长边（距导线近，磁场强）和右长边（距导线远，磁场弱）受力相减！第二问把 $\dfrac{1}{a} - \dfrac{1}{a+b}$ 在 $b \ll a$ 下化简对比导数立证。

**完整解答**：

建立坐标系：以长直导线为 $y$ 轴（电流 $I_1$ 沿 $+y$），垂直导线向右为 $+x$ 轴。直导线在右侧 $x > 0$ 处产生的磁场垂直纸面向里：$\boldsymbol{B}(x) = -\dfrac{\mu_0 I_1}{2\pi x}\boldsymbol{k}$。

1. 分析矩形四条边的受力（设矩形框电流顺时针：左边 $x=a$ 向上与 $I_1$ 同向，右边 $x=a+b$ 向下与 $I_1$ 反向）：
   - **上边与下边**：在相同的 $x \in [a, a+b]$ 处磁场相同而电流方向相反（一右一左），所受安培力一个向上、一个向下，等大反向合力为零：$\boldsymbol{F}_{\text{上}} + \boldsymbol{F}_{\text{下}} = \boldsymbol{0}$；
   - **左边**（$x = a$，长 $l$，同向相吸）：受力水平向左，$\boldsymbol{F}_{\text{左}} = -I_2 l B(a)\boldsymbol{i} = -\dfrac{\mu_0 I_1 I_2 l}{2\pi a}\boldsymbol{i}$；
   - **右边**（$x = a + b$，长 $l$，反向相斥）：受力水平向右，$\boldsymbol{F}_{\text{右}} = +I_2 l B(a+b)\boldsymbol{i} = +\dfrac{\mu_0 I_1 I_2 l}{2\pi(a + b)}\boldsymbol{i}$。

   因为 $a < a + b$，吸引边比排斥边更强，故合安培力**水平向左（指向长直导线，若线圈逆时针通电则水平向右背离直导线）**，大小为：

   $$
   F = \frac{\mu_0 I_1 I_2 l}{2\pi}\left(\frac{1}{a} - \frac{1}{a + b}\right) = \frac{\mu_0 I_1 I_2 l b}{2\pi a(a + b)}
   $$

2. **小线圈极限证明（$b \ll a$）**：
   当 $b \ll a$ 时，分母中 $a(a + b) \approx a^2$，且矩形面积为 $S = lb$，线圈磁矩大小为 $p_m = I_2 S = I_2 lb$。于是第一问合力近似为：

   $$
   F \approx \frac{\mu_0 I_1}{2\pi a^2}(I_2 l b) = p_m \cdot \frac{\mu_0 I_1}{2\pi a^2}
   $$

   另一方面，对直导线磁场大小 $B(x) = \dfrac{\mu_0 I_1}{2\pi x}$ 在 $x = a$ 处求空间梯度：

   $$
   \left.\frac{\partial B}{\partial x}\right\rvert_{x=a} = -\frac{\mu_0 I_1}{2\pi a^2} \implies \left\lvert\frac{\partial B}{\partial x}\right\rvert = \frac{\mu_0 I_1}{2\pi a^2}
   $$

   对比两式即证得：**$F = p_m\left\lvert\dfrac{\partial B}{\partial x}\right\rvert$**（这正是量子物理著名的施特恩-盖拉赫实验用非均匀磁场分离原子自旋磁矩的经典力学公式！）。

**易错提醒**：哪怕考卷不给定矩形电流是顺时针还是逆时针（只画了箭头），一定要先看清近边电流与直导线是同向还是反向：近边永远占主导——近边同向则整框被吸过去，近边反向则整框被推开！

</details>

## 磁介质、磁化强度 $\boldsymbol{M}$ 与有介质安培环路定理

物质内部原子的电子绕核轨道运动与自旋，等效于一个个微小的环形**安培分子电流**（分子磁矩 $\boldsymbol{p}_m$）。定义单位体积内分子磁矩矢量和为**磁化强度 $\boldsymbol{M} = \dfrac{\sum \boldsymbol{p}_{mi}}{\Delta V}$**（单位 $\mathrm{A/m}$）。均匀磁化介质表面未抵消的分子电流汇合成宏观**面束缚（磁化）电流**，线密度为 $\boldsymbol{j}' = \boldsymbol{M}\times\boldsymbol{e}_n$（注意这里是叉乘，而电介质 $\sigma' = \boldsymbol{P}\cdot\boldsymbol{e}_n$ 是点乘！）。

在存在磁化电流 $I'$ 时，真空安培环路定理需写为 $\oint_L \boldsymbol{B}\cdot\mathrm{d}\boldsymbol{l} = \mu_0(\sum I_0 + \sum I')$。利用几何关系 $\sum I' = \oint_L \boldsymbol{M}\cdot\mathrm{d}\boldsymbol{l}$ 移项合并，定义辅助矢量**磁场强度 $\boldsymbol{H}$**（单位也是 $\mathrm{A/m}$！）：

$$
\boldsymbol{H} = \frac{\boldsymbol{B}}{\mu_0} - \boldsymbol{M} \implies \oint_L \boldsymbol{H}\cdot\mathrm{d}\boldsymbol{l} = \sum_{L\text{内}} I_{0,\text{穿}}
$$

这就是**有磁介质时的安培环路定理**——右端只算宏观导线里的**自由传导电流 $I_0$**，彻底甩掉了未知的磁化电流！（同时有磁介质时磁高斯定理 $\oiint_S \boldsymbol{B}\cdot\mathrm{d}\boldsymbol{S} = 0$ 依然严格对 $\boldsymbol{B}$ 成立。）

在各向同性介质中，$\boldsymbol{M} = \chi_m\boldsymbol{H}$，令**相对磁导率 $\mu_r = 1 + \chi_m$**，磁导率 $\mu = \mu_0\mu_r$，则有：

$$
\boldsymbol{B} = \mu_0(1 + \chi_m)\boldsymbol{H} = \mu_0\mu_r\boldsymbol{H} = \mu\boldsymbol{H}
$$

考场选择题常考**三类磁介质**的微观机理与 $\mu_r$ 判据（2009 春填空第 8 题 $B$-$H$ 曲线判别）：

| 磁介质类别 | 相对磁导率 $\mu_r$ 特征 | 附加磁场 $\boldsymbol{B}'$ 与外场关系 | 代表材料与核心机制 |
| --- | --- | --- | --- |
| **顺磁质** | $\mu_r > 1$（略大于 $1$，常量） | 与外磁场**同向**（微弱增强） | 铝、氧、锰；分子固有磁矩在外场中取向排列 |
| **抗磁质** | $\mu_r < 1$（略小于 $1$，常量；超导体为完全抗磁性 $\mu_r = 0$） | 与外磁场**反向**（微弱削弱，这是**电介质里没有的反常现象**！因为电介质永远 $\varepsilon_r \ge 1$） | 铜、银、铋、水、惰性气体；外磁场变化在电子轨道诱发反向进动感生磁矩（一切物质皆有抗磁效应，只是顺磁质被固有磁矩盖过了） |
| **铁磁质** | $\mu_r \gg 1$（高达 $10^2\sim 10^5$，**非常量，随 $H$ 非线性变化**！） | 同向剧烈增强 | 铁、钴、镍及其合金；内部存在自发磁化的**磁畴**，展现**磁饱和、磁滞回线（剩磁 $B_r$ 与矫顽力 $H_c$）**，温度高于**居里点 $T_C$** 时磁畴瓦解退化为顺磁质！ |

**思考与小练 2**（2020 春期末填空题第 9 题真题：库仑力与洛伦兹力共同充当向心力）：在光滑绝缘水平面上，$S$ 点固定一颗带负电的点电荷 $-Q\;(Q > 0)$。当空间加有垂直水平面向里的匀强磁场 $B$ 时，一荷质比为 $k = q/m\;(q > 0)$ 的正电粒子恰能以速率 $v_0$ 绕 $S$ 点沿**逆时针**方向做半径为 $R_0$ 的匀速圆周运动。（1）求固定负电荷电量大小 $Q$；（2）若突然撤去磁场 $B$，调整使该粒子仍以同一速率 $v_0$ 绕 $S$ 做匀速圆周运动，求新的轨道半径 $R$。（静电力常量记为 $\frac{1}{4\pi\varepsilon_0}$。）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先用右手定则判洛伦兹力是指向圆心还是背离圆心！正粒子**逆时针**旋转，磁场垂直纸面**向里（$\otimes$）**，右手四指顺着逆时针切线方向，掌心迎着向里的磁场，大拇指**严格指向圆心 $S$**！也就是说，此时向内的库仑吸引力与向内的洛伦兹力**联手**提供向心力（千万看清如果粒子顺时针转，洛伦兹力就变成向外背离圆心了！）。

**完整解答**：

1. 有磁场时，正电荷 $+q$ 受 $-Q$ 的库仑引力指向圆心 $S$，洛伦兹力 $qv_0 B$ 亦指向圆心 $S$，列法向牛顿第二定律：

   $$
   \frac{1}{4\pi\varepsilon_0}\frac{Qq}{R_0^2} + qv_0 B = m\frac{v_0^2}{R_0}
   $$

   两边同除以 $q$ 并代入 $m/q = 1/k$，解得固定电荷电量大小：

   $$
   Q = 4\pi\varepsilon_0 R_0^2\left(\frac{v_0^2}{k R_0} - v_0 B\right) = \frac{4\pi\varepsilon_0 R_0 v_0}{k}(v_0 - k B R_0)
   $$

   （隐含存在条件为洛伦兹力尚未独自包揽全部向心力，即 $v_0 > k B R_0$。）

2. 撤去磁场后，仅靠库仑引力提供向心力，速率仍为 $v_0$：

   $$
   \frac{1}{4\pi\varepsilon_0}\frac{Qq}{R^2} = m\frac{v_0^2}{R} \implies \frac{Q}{4\pi\varepsilon_0 R} = \frac{v_0^2}{k}
   $$

   将第（1）问求出的 $\dfrac{Q}{4\pi\varepsilon_0} = \dfrac{R_0 v_0(v_0 - k B R_0)}{k}$ 代入上式，约去 $k$ 和 $v_0$，立得新圆轨道半径：

   $$
   R = R_0\left(1 - \frac{k B R_0}{v_0}\right) < R_0
   $$

   物理核验：少了一份帮忙往里拉的洛伦兹力，要想拉住同样快的 $v_0$，粒子只能缩到更靠近 $-Q$ 的内圈去借更大的库仑引力，$R < R_0$ 完全合理！

**易错提醒**：这类电磁复合圆周题，成败全在第一秒右手定则判洛伦兹力正负号！逆时针配向里磁场向心，顺时针配向里磁场离心。

</details>

**思考与小练 3**（北航第 26 讲课件母题：双层同轴磁介质长直导体的 $H, B, M$ 与磁化电流）：一根半径为 $R_1$ 的无限长直圆柱金属导体（相对磁导率为 $\mu_{r1}$），外面紧套一层内半径 $R_1$、外半径 $R_2$ 的同轴圆筒形磁介质套管（相对磁导率为 $\mu_{r2}$），最外部（$r > R_2$）为真空。今在中心金属导体（$r < R_1$）截面上均匀通以轴向稳恒总电流 $I$。求三区域（$r < R_1$，$R_1 < r < R_2$，$r > R_2$）的磁场强度 $H(r)$、磁感应强度 $B(r)$，以及内交界面 $r = R_1$ 上的总磁化面电流 $I'_{R_1}$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：电流与同轴磁介质具有完美的**圆柱轴对称性**！直接画半径为 $r$ 的同心圆安培环路，有介质安培环路定理 $\oint \boldsymbol{H}\cdot\mathrm{d}\boldsymbol{l} = H(r)\cdot 2\pi r = I_{0,\text{穿}}$ 一步算出全空间的 $H(r)$（与 $\mu_r$ 完全无关！），再分段乘各自的 $\mu_0\mu_r$ 即得 $B(r)$！

**完整解答**：

1. **求三区域的 $H(r)$ 与 $B(r)$**（方向均与电流 $I$ 成右手螺旋切向）：
   - **区域 I（导体内 $r < R_1$）**：穿过半径 $r$ 圆环的传导电流为 $I_{0,\text{穿}} = I\dfrac{r^2}{R_1^2}$，故：

     $$
     H_1(r) = \frac{Ir}{2\pi R_1^2}, \qquad B_1(r) = \mu_0\mu_{r1}H_1 = \frac{\mu_0\mu_{r1}Ir}{2\pi R_1^2}
     $$

   - **区域 II（介质套管内 $R_1 < r < R_2$）**：包围全部传导电流 $I_{0,\text{穿}} = I$，故：

     $$
     H_2(r) = \frac{I}{2\pi r}, \qquad B_2(r) = \mu_0\mu_{r2}H_2 = \frac{\mu_0\mu_{r2}I}{2\pi r}
     $$

   - **区域 III（真空外 $r > R_2$）**：同样包围全部传导电流 $I$，且真空 $\mu_r = 1$：

     $$
     H_3(r) = \frac{I}{2\pi r}, \qquad B_3(r) = \frac{\mu_0 I}{2\pi r}
     $$

2. **求 $r = R_1$ 交界面上的总轴向磁化面电流 $I'_{R_1}$**：
   在 $r = R_1$ 两侧紧邻处，$H_1(R_1^-) = H_2(R_1^+) = \dfrac{I}{2\pi R_1}$。
   内柱内部因 $M_1(r) \propto r$ 分布着与 $I$ 同向的体磁化电流 $+(\mu_{r1}-1)I$，而在 $r = R_1$ 外表面处外法线为 $+\boldsymbol{e}_r$，由 $\boldsymbol{j}'_1 = \boldsymbol{M}_1\times\boldsymbol{e}_r$（$\boldsymbol{e}_\varphi\times\boldsymbol{e}_r = -\boldsymbol{e}_z$）知内柱外表面贡献与 $I$ **反向**的面磁化电流 $-(\mu_{r1} - 1)I$；
   而外层套管在 $r = R_1$ 内表面的外法线指向轴心 $-\boldsymbol{e}_r$，$\boldsymbol{M}_2\times(-\boldsymbol{e}_r) = +M_2\boldsymbol{e}_z$，贡献与 $I$ **同向**的面磁化电流 $+(\mu_{r2} - 1)I$！
   把 $r = R_1$ 交界面上两层表面磁化电流相加（取原传导电流 $I$ 方向为正）：

   $$
   I'_{R_1} = \bigl[-(\mu_{r1} - 1) + (\mu_{r2} - 1)\bigr]I = (\mu_{r2} - \mu_{r1})I
   $$

   （同时最外表面 $r = R_2$ 处的面磁化电流为 $-(\mu_{r2} - 1)I$；把体内 $+(\mu_{r1}-1)I$、界面 $(\mu_{r2}-\mu_{r1})I$ 和外表面 $-(\mu_{r2}-1)I$ 全部加起来恰好等于 $0$，磁化电流整体闭合不生不灭，验算满分！）

**易错提醒**：算磁化面电流 $\boldsymbol{j}' = \boldsymbol{M}\times\boldsymbol{e}_n$ 时务必注意柱坐标叉乘顺序 $\boldsymbol{e}_\varphi \times \boldsymbol{e}_r = -\boldsymbol{e}_z$！最稳的交叉验算办法永远是对 $r = R_1^+$ 套一次真空安培环路定理 $B_2(R_1^+)\cdot 2\pi R_1 = \mu_0(I + I'_{\text{体}} + I'_{R_1})$，绝对不会错正负号。

</details>
