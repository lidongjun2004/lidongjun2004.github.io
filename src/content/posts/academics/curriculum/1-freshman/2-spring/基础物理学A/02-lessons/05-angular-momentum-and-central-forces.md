---
title: "第 5 讲：角动量、力矩与有心力场天体运动"
description: "从对定点的力矩与角动量出发，打通有心力场角动量守恒、开普勒面积定律、天体近远拱点双守恒联立模板与三种宇宙速度。"
date: 2026-08-27
updated: 2026-12-02
---

花样滑冰运动员在冰面上旋转时，只要把伸开的双臂猛地收拢抱在胸前，哪怕冰面光滑没有任何外力推她，她的转速也会瞬间翻倍；地球绕太阳沿椭圆轨道公转，近日点跑得飞快，远日点走得慢悠悠，合外力（太阳引力）明明时刻不为零，线动量每时每刻都在拐弯，但某种控制“绕转快慢与半径乘积”的物理量却雷打不动。

单靠动量定理和动能定理，我们解不开这种“距离一缩、速度必涨”的旋转锁定关系。要在三维空间里精准刻画质点绕某个参考点旋转的强弱，必须把位矢 $\boldsymbol{r}$ 叉乘进来，引入**角动量**与**力矩**。

## 对参考点的角动量与力矩

在惯性系中选定一个**固定参考点 $O$**，设质点相对于 $O$ 点的位矢为 $\boldsymbol{r}$，动量为 $\boldsymbol{p} = m\boldsymbol{v}$，所受合力为 $\boldsymbol{F}$：

- **质点对 $O$ 点的角动量**：

  $$
  \boldsymbol{L}_O = \boldsymbol{r}\times\boldsymbol{p} = \boldsymbol{r}\times(m\boldsymbol{v})
  $$

  大小为 $L_O = rmv\sin\varphi = mvd_v$（$\varphi$ 为 $\boldsymbol{r}$ 与 $\boldsymbol{v}$ 的夹角，$d_v = r\sin\varphi$ 是参考点 $O$ 到速度所在直线的垂直距离），方向由右手螺旋定则确定，单位是 $\mathrm{kg\cdot m^2\cdot s^{-1}}$。
- **力对 $O$ 点的力矩**：

  $$
  \boldsymbol{M}_O = \boldsymbol{r}\times\boldsymbol{F}
  $$

  大小为 $M_O = rF\sin\theta = Fd_F$（$d_F = r\sin\theta$ 即**力臂**），单位是 $\mathrm{N\cdot m}$（注意：虽然量纲与功 $\mathrm{J}$ 一样，但力矩是叉乘矢量，绝不能写成焦耳 $\mathrm{J}$！）。

这里必须破除一个高中遗留的直觉误区：**做匀速直线运动的质点，有没有角动量？完全可以有！** 只要它的运动直线不穿过参考点 $O$（垂直距离 $d_v \neq 0$），在运动过程中虽然 $r$ 在变、夹角 $\varphi$ 在变，但乘积 $r\sin\varphi = d_v$ 恒定不变，因此它对 $O$ 点拥有恒定角动量 $L_O = mvd_v$！这也挑明了最关键的规矩：**说角动量和力矩，必须指明对哪一个参考点 $O$**；换一个参考点 $O'$，$\boldsymbol{r}$ 变了，$\boldsymbol{L}$ 和 $\boldsymbol{M}$ 立刻跟着变。

## 质点与质点系的角动量定理

对 $\boldsymbol{L}_O = \boldsymbol{r}\times\boldsymbol{p}$ 两边关于时间 $t$ 求导（保持叉乘顺序）：

$$
\frac{\mathrm{d}\boldsymbol{L}_O}{\mathrm{d}t} = \frac{\mathrm{d}\boldsymbol{r}}{\mathrm{d}t}\times(m\boldsymbol{v}) + \boldsymbol{r}\times\frac{\mathrm{d}\boldsymbol{p}}{\mathrm{d}t}
$$

看右边第一项：因为 $\mathrm{d}\boldsymbol{r}/\mathrm{d}t = \boldsymbol{v}$，自己叉乘自己 $\boldsymbol{v}\times(m\boldsymbol{v}) \equiv \boldsymbol{0}$！而第二项里的 $\mathrm{d}\boldsymbol{p}/\mathrm{d}t$ 恰为质点所受合力 $\boldsymbol{F}$。于是瞬间得到**质点对固定点的角动量定理**（微分形式与积分冲量矩形式）：

$$
\frac{\mathrm{d}\boldsymbol{L}_O}{\mathrm{d}t} = \boldsymbol{M}_O, \qquad \int_{t_1}^{t_2} \boldsymbol{M}_O\,\mathrm{d}t = \boldsymbol{L}_{O2} - \boldsymbol{L}_{O1}
$$

推广到由许多质点组成的**质点系**，把所有质点对同一个固定点 $O$ 的角动量加起来 $\boldsymbol{L}_O = \sum_i \boldsymbol{r}_i\times\boldsymbol{p}_i$。成对出现的有心内力不仅等大反向（$\boldsymbol{f}_{ij} = -\boldsymbol{f}_{ji}$），而且**沿着两质点连线方向**（共线），它们对同一点 $O$ 的力臂完全相同、转向相反：

$$
\boldsymbol{r}_i\times\boldsymbol{f}_{ij} + \boldsymbol{r}_j\times\boldsymbol{f}_{ji} = (\boldsymbol{r}_i - \boldsymbol{r}_j)\times\boldsymbol{f}_{ij} = \boldsymbol{0}
$$

因此**所有内力矩之和恒为零**！质点系对固定点 $O$ 的总角动量变化率只由**合外力矩**决定：

$$
\frac{\mathrm{d}\boldsymbol{L}_O}{\mathrm{d}t} = \boldsymbol{M}_{O,\text{外}} \implies \text{若 } \boldsymbol{M}_{O,\text{外}} = \boldsymbol{0}, \text{ 则 } \boldsymbol{L}_O = \sum_i \boldsymbol{r}_i\times m_i\boldsymbol{v}_i = \text{常矢量}
$$

请注意“合外力矩为零”比“合外力为零”宽容得多：**哪怕系统受到很大的外力（例如固定转轴的支撑力、穿心细绳的拉力、太阳对行星的万有引力），只要这些外力的作用线全部穿过我们选定的参考点 $O$（力臂为零），系统对 $O$ 点的角动量依然严格守恒！**

例如两颗质量均为 $m$ 的小球穿在光滑水平横杆上，用穿过竖直转轴中心的细绳拉住，初始在半径 $r_1 = 15\,\mathrm{cm}$ 处以 $\omega_0 = 4\,\mathrm{rad/s}$ 旋转；向下拉绳把旋转半径缩到 $r_2 = 5\,\mathrm{cm}$（忽略横杆转动惯量），拉绳力虽然做了正功使总动能猛增，但拉力始终指向转轴中心、力矩为零，角动量守恒直接给出：$2m r_1^2\omega_0 = 2m r_2^2\omega \implies \omega = (15/5)^2 \times 4 = 36\,\mathrm{rad/s}$，转速暴涨 9 倍，动能也增大到原来的 9 倍（多出来的动能全部来自人向下拉绳所做的功）！

## 有心力场、开普勒第二定律与天体双守恒母题

如果质点受到的合力始终指向（或背离）某一个固定力心 $O$，即 $\boldsymbol{F} = F(r)\boldsymbol{e}_r$，这种力场称为**有心力场**（万有引力场、点电荷静电场都是标准的有心力场）。把力心选作原点 $O$，立刻收获三条黄金性质：

1. **轨迹必为平面曲线**：因为 $\boldsymbol{M}_O = \boldsymbol{r}\times F(r)\boldsymbol{e}_r = \boldsymbol{0}$，角动量 $\boldsymbol{L}_O = \boldsymbol{r}\times m\boldsymbol{v}$ 的**大小和方向都恒定不变**！既然 $\boldsymbol{r}$ 永远垂直于常矢量 $\boldsymbol{L}_O$，质点就永远被锁死在过力心 $O$ 且垂直于 $\boldsymbol{L}_O$ 的固定平面内运动。
2. **开普勒第二定律（面积速度恒定）**：在平面极坐标下，$\boldsymbol{v} = \dot{r}\boldsymbol{e}_r + r\dot{\theta}\boldsymbol{e}_\theta$，算角动量模长只剩横向速度分量做贡献：

   $$
   L = \lvert r\boldsymbol{e}_r \times m(\dot{r}\boldsymbol{e}_r + r\dot{\theta}\boldsymbol{e}_\theta)\rvert = m r^2 \dot{\theta} = \text{常量}
   $$

   另一方面，在 $\mathrm{d}t$ 时间内位矢扫过的窄扇形面积微元为 $\mathrm{d}S = \dfrac{1}{2}r(r\,\mathrm{d}\theta) = \dfrac{1}{2}r^2\,\mathrm{d}\theta$。两边同除以 $\mathrm{d}t$，立得**掠面速度**：

   $$
   \frac{\mathrm{d}S}{\mathrm{d}t} = \frac{1}{2}r^2\dot{\theta} = \frac{L}{2m} = \text{常量}
   $$

   这就是开普勒第二定律（行星与太阳连线在相等时间内扫过相等面积）的动力学本质——**面积定律完全等价于对力心的角动量守恒**，只要是有心力就成立，甚至不需要引力满足平方反比！
3. **中心对称有心力必为保守力，机械能同时守恒**：因为 $\boldsymbol{F} = F(r)\boldsymbol{e}_r$，元功 $\mathrm{d}W = F(r)\boldsymbol{e}_r\cdot(\mathrm{d}r\boldsymbol{e}_r + r\,\mathrm{d}\theta\boldsymbol{e}_\theta) = F(r)\,\mathrm{d}r$ 只与始末径向距离 $r$ 有关。对于质量为 $M$ 的中心天体与质量为 $m$（$m \ll M$）的卫星，万有引力场中**角动量守恒 + 机械能守恒**双剑合璧，是解一切天体变轨、椭圆拱点与彗星散射大题的唯一通法！

### 必考模板：近拱点与远拱点双守恒联立

在椭圆轨道的**近日点 $A$**（距力心 $r_1$）和**远日点 $B$**（距力心 $r_2$），径向距离取极值，$\dot{r} = 0$，**速度方向严格垂直于径矢 $\boldsymbol{r}$**（夹角 $\varphi = 90^\circ$，$sin 90^\circ = 1$！在椭圆其他一般点夹角不是 $90^\circ$，千万别漏乘 $\sin\varphi$！）。直接写下雷打不动的两个方程：

$$
\begin{cases}
mv_1 r_1 = mv_2 r_2 & (\text{对力心 } O \text{ 角动量守恒}) \\[6pt]
\dfrac{1}{2}mv_1^2 - G\dfrac{Mm}{r_1} = \dfrac{1}{2}mv_2^2 - G\dfrac{Mm}{r_2} & (\text{引力场机械能守恒})
\end{cases}
$$

消去 $m$ 和其中一个速度（由第一式代 $v_2 = v_1 r_1 / r_2$ 入第二式，利用平方差 $1 - r_1^2/r_2^2 = (r_2 - r_1)(r_2 + r_1)/r_2^2$ 约掉 $(r_2 - r_1)$！），三行算出近远拱点速度及椭圆总机械能（记椭圆半长轴 $a = \dfrac{r_1 + r_2}{2}$）：

$$
v_1 = \sqrt{\frac{2GMr_2}{r_1(r_1 + r_2)}}, \qquad v_2 = \sqrt{\frac{2GMr_1}{r_2(r_1 + r_2)}}, \qquad E = -\frac{GMm}{r_1 + r_2} = -\frac{GMm}{2a}
$$

顺手还能用面积速度等于椭圆总面积 $\pi ab$（半短轴 $b = \sqrt{r_1 r_2}$）除以周期 $T$，直接证出**开普勒第三定律**：$T = \dfrac{\pi a\sqrt{r_1 r_2}}{L/(2m)} = \dfrac{2\pi a^{3/2}}{\sqrt{GM}} \implies \dfrac{T^2}{a^3} = \dfrac{4\pi^2}{GM}$！

### 三种宇宙速度与轨道形状能量判据

在地球表面附近（地球质量 $M_E$，半径 $R_E$，表面重力加速度满足黄金代换 $GM_E = gR_E^2$）：

- **第一宇宙速度（环绕速度）**：贴近地表做圆周运动，引力充当向心力 $\dfrac{GM_E m}{R_E^2} = \dfrac{mv_1^2}{R_E} \implies v_1 = \sqrt{\dfrac{GM_E}{R_E}} = \sqrt{gR_E} \approx 7.9\,\mathrm{km/s}$，此时总机械能 $E = -\dfrac{GM_E m}{2R_E} < 0$（注意圆轨道上永远有 $E_k = -\dfrac{1}{2}E_p = -E$）；
- **第二宇宙速度（脱离速度）**：刚好能飞到无穷远且末动能为零，总机械能临界为零：$\dfrac{1}{2}mv_2^2 - \dfrac{GM_E m}{R_E} = 0 \implies v_2 = \sqrt{\dfrac{2GM_E}{R_E}} = \sqrt{2}v_1 \approx 11.2\,\mathrm{km/s}$。总结引力场总能量判据：**$E < 0$ 为闭合椭圆/圆束缚轨道；$E = 0$ 为抛物线逃逸轨道；$E > 0$ 为双曲线飞掠轨道**；
- **第三宇宙速度**：挣脱地球和太阳双重引力束缚飞出太阳系所需的地面最小发射速度，$v_3 \approx 16.7\,\mathrm{km/s}$。

顺便补充课程小论文的一个深刻物理结论：为什么计算地球外部引力时可以把整个均匀地球浓缩到地心，而钻进均匀球壳内部任意一点所受万有引力恒为零？把球壳切成无数以场点 $P$ 连线为轴的细环带积分就会发现，**“均匀球壳内部引力处处为零”与“闭合有心束缚轨道严格闭合不进动（伯特兰定理）”都唯一依赖于引力严格服从 $1/r^2$ 平方反比律**——这与第 11 讲静电场高斯定理完全同构！

**思考与小练 1**（改编自 2024 春期末填空题第 2 题真题）：质点 $P$ 的质量 $m = 2.0\,\mathrm{kg}$，在 $Oxy$ 平面内运动。某时刻位矢 $\boldsymbol{r}$ 模长为 $r = 3.0\,\mathrm{m}$，速度大小 $v = 4.0\,\mathrm{m/s}$（方向从 $\boldsymbol{r}$ 延长线逆时针转过 $150^\circ$），所受合力大小 $F = 2.0\,\mathrm{N}$（方向从 $\boldsymbol{r}$ 延长线逆时针转过 $30^\circ$）。试写出此刻质点对原点 $O$ 的角动量 $\boldsymbol{L}_O$ 与力矩 $\boldsymbol{M}_O$ 的完整矢量表达式（含单位）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：填空题求角动量 $\boldsymbol{L}_O$ 和力矩 $\boldsymbol{M}_O$ 时，看清题目字母头上有没有箭头！标有矢量符号 $\boldsymbol{L}$、$\boldsymbol{M}$ 时，**必须写出单位矢量 $\boldsymbol{k}$（或指明方向）以及正确国际单位**，只写标量数字直接扣一半甚至全扣！

**完整解答**：

两矢量均在 $Oxy$ 平面内，右手四指从 $\boldsymbol{r}$ 延长线分别经小于 $\pi$ 的逆时针角（$150^\circ$ 与 $30^\circ$）弯向 $\boldsymbol{v}$ 和 $\boldsymbol{F}$，大拇指均指向垂直纸面向外的 $+z$ 轴（即 $+\boldsymbol{k}$ 方向），且 $\sin 150^\circ = \sin 30^\circ = 0.5$。
计算角动量：

$$
\boldsymbol{L}_O = \boldsymbol{r}\times(m\boldsymbol{v}) = rmv\sin 150^\circ\,\boldsymbol{k} = 3.0\times 2.0\times 4.0\times 0.5\,\boldsymbol{k} = 12\boldsymbol{k}\;\mathrm{kg\cdot m^2\cdot s^{-1}}
$$

计算力矩：

$$
\boldsymbol{M}_O = \boldsymbol{r}\times\boldsymbol{F} = rF\sin 30^\circ\,\boldsymbol{k} = 3.0\times 2.0\times 0.5\,\boldsymbol{k} = 3.0\boldsymbol{k}\;\mathrm{N\cdot m}
$$

**易错提醒**：第一，切勿漏写 $\boldsymbol{k}$；第二，检查叉乘顺序永远是 $\boldsymbol{r}$ 在前、$\boldsymbol{p}$ 或 $\boldsymbol{F}$ 在后（若从 $\boldsymbol{r}$ 顺时针转小角才到 $\boldsymbol{F}$，方向则是 $-\boldsymbol{k}$）；第三，力矩单位写 $\mathrm{N\cdot m}$，不要写成 $\mathrm{J}$。

</details>

**思考与小练 2**（2020 春期末填空题第 4 题真题：双曲线引力散射最短距离）：质量为 $m_A$ 的小行星 $A$ 从无穷远处以初速率 $v_0$ 飞向固定大天体 $B$，初速度所在直线到 $B$ 的垂直距离（瞄准距离 / 碰撞参数）为 $D$。$A$ 仅受 $B$ 的万有引力作用，测得其飞掠轨道到 $B$ 的**最短距离**为 $d$（$d < D$）。试求天体 $B$ 的质量 $m_B$。（万有引力常量为 $G$。）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：无穷远处势能为零，瞄准距离 $D$ 直接给出了初态对力心 $B$ 的角动量力臂 $L_B = m_A v_0 D$！而在轨道距 $B$ **最短距离 $d$** 处，径向速度必为零，瞬时速度 $v_{\max}$ 严格垂直于径矢！对无穷远初态与最近点末态联立角动量守恒与机械能守恒即可。

**完整解答**：

设小行星在最近点 $r_{\min} = d$ 处的速率为 $v$（方向垂直于连线）。

1. 对固定力心 $B$ 角动量守恒：

   $$
   m_A v_0 D = m_A v d \implies v = \frac{D}{d}v_0
   $$

2. 万有引力场机械能守恒（取无穷远为势能零点，$E_{p,\infty} = 0$）：

   $$
   \frac{1}{2}m_A v_0^2 + 0 = \frac{1}{2}m_A v^2 - G\frac{m_A m_B}{d}
   $$

将 $v = \dfrac{D}{d}v_0$ 代入能量方程并约去 $m_A$：

$$
G\frac{m_B}{d} = \frac{1}{2}v_0^2\left(\frac{D^2}{d^2} - 1\right) = \frac{v_0^2(D^2 - d^2)}{2d^2}
$$

解得中心天体 $B$ 的质量：

$$
m_B = \frac{v_0^2(D^2 - d^2)}{2Gd}
$$

检查合理性：由于引力是吸引力，小行星被往里拉弯，最近距离必然满足 $d < D$，故分子 $D^2 - d^2 > 0$，质量为正；若引力趋近于零（$m_B \to 0$），小行星走直线，最近距离退化为 $d = D$，完全吻合！

**易错提醒**：无穷远处虽然 $r \to \infty$，但夹角 $\varphi \to 0$，$r\sin\varphi \equiv D$ 有限且非零！千万不要因为看到“无穷远”就误以为初角动量为零或无穷大。

</details>

**思考与小练 3**（霍曼变轨经典计算）：一颗质量为 $m$ 的人造卫星原本在半径为 $R_1$ 的近地圆轨道 I 上绕地球（质量 $M$）匀速运行。现要通过两次短时切向点火加速，将其送入半径为 $R_2$（$R_2 > R_1$）的高空圆轨道 III：第一次在轨道 I 的 $P$ 点瞬间加速进入以 $P$ 为近地点（$r_1 = R_1$）、$Q$ 为远地点（$r_2 = R_2$）的椭圆转移轨道 II；飞到远地点 $Q$ 时第二次瞬间加速进入圆轨道 III。求两次点火点 $P, Q$ 处分别需要增加的速度增量 $\Delta v_P$ 和 $\Delta v_Q$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：圆轨道速率直接由向心力公式给出；椭圆转移轨道 II 在近地点 $P$ 和远地点 $Q$ 的速率直接套我们刚推过的双守恒拱点公式，作差即得两次点火的速度增量。

**完整解答**：

1. 在半径为 $R_1$ 和 $R_2$ 的圆轨道 I、III 上，环绕速率分别为：

   $$
   v_{\text{I}} = \sqrt{\frac{GM}{R_1}}, \qquad v_{\text{III}} = \sqrt{\frac{GM}{R_2}}
   $$

2. 在椭圆转移轨道 II 上，近地点 $r_1 = R_1$、远地点 $r_2 = R_2$，联立 $v_P R_1 = v_Q R_2$ 与 $\dfrac{1}{2}v_P^2 - \dfrac{GM}{R_1} = \dfrac{1}{2}v_Q^2 - \dfrac{GM}{R_2}$，解得：

   $$
   v_P = \sqrt{\frac{2GMR_2}{R_1(R_1 + R_2)}}, \qquad v_Q = \sqrt{\frac{2GMR_1}{R_2(R_1 + R_2)}}
   $$

3. 注意对比大小：因为 $\dfrac{2R_2}{R_1 + R_2} > 1$，故 $v_P > v_{\text{I}}$（第一次点火需加速离心外抛）；而到了远地点 $Q$，由于 $\dfrac{2R_1}{R_1 + R_2} < 1$，椭圆远地点速率 $v_Q < v_{\text{III}}$（若不点火卫星又会掉回近地点，因此**第二次点火依然需要正向加速**才能撑起大圆轨道！）。两次速度增量分别为：

   $$
   \Delta v_P = \sqrt{\frac{GM}{R_1}}\left(\sqrt{\frac{2R_2}{R_1 + R_2}} - 1\right), \qquad \Delta v_Q = \sqrt{\frac{GM}{R_2}}\left(1 - \sqrt{\frac{2R_1}{R_1 + R_2}}\right)
   $$

**易错提醒**：最反直觉却最常考的定性问题就是：“高轨道圆周速率 $v_{\text{III}}$ 明明比低轨道 $v_{\text{I}}$ 小，为什么两次变轨却都要点火**加速**？”——因为爬升重力势能吃掉了远超动能差的那一大截能量，总机械能从 $-\frac{GMm}{2R_1}$ 升高到了 $-\frac{GMm}{2R_2}$！

</details>
