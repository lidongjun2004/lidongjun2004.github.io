---
title: "第 16 讲：电磁感应、动生与感生电动势、自感互感及磁能"
description: "从法拉第定律与楞次定律出发，彻底打通动生电动势（切割与补回路法）和涡旋电场感生电动势（圆柱变磁场弦棒必考母题），掌握自感、互感与磁场能量积分。"
date: 2026-08-27
updated: 2026-12-02
---

1820 年奥斯特发现电流能使磁针偏转（电生磁）之后，法拉第苦苦追寻了整整十一年才揭开逆过程的真相：把一块再强的磁铁静静放在闭合铜线圈里，电流表指针也纹丝不动；只有**拔出或插入磁铁、闭合或断开邻近开关、或者转动线圈的那一瞬间**，回路里才会涌出感应电流。

决定“磁生电”的不是磁场 $\boldsymbol{B}$ 本身有多强，而是穿过回路的**磁通量随时间的变化率 $\mathrm{d}\Phi_m / \mathrm{d}t$**。更深刻的是，虽然法拉第定律用一个极简的公式统摄了所有现象，但微观底层的物理机制却截然分成两条互相对偶的路：导体在恒定磁场中运动，靠的是**洛伦兹力**搬运电荷（**动生电动势**）；导体不动而磁场随时间变化，靠的则是空间激发出的一圈圈闭合**感生涡旋电场 $\boldsymbol{E}_k$**（**感生电动势**）。这两大模型外加自感互感，承包了期末试卷将近四分之一的压轴分值。

## 电动势、法拉第电磁感应定律与楞次定律

光靠静电场不可能维持稳恒闭合电流（因为静电场环流 $\oint \boldsymbol{E}_{\text{静}}\cdot\mathrm{d}\boldsymbol{l} = 0$，正电荷从高电势流到低电势后，必须有一股**非静电力 $\boldsymbol{F}_k$** 把它逆着静电场重新扛回高电势极！）。定义单位正电荷受到的非静电力为**非静电场强 $\boldsymbol{E}_k = \boldsymbol{F}_k / q$**，沿电源内部从负极到正极（或绕整个闭合回路一周）非静电力对单位正电荷做的功，就定义为**电动势 $\mathcal{E}$**（单位伏特 $\mathrm{V}$）：

$$
\mathcal{E} = \oint_L \boldsymbol{E}_k\cdot\mathrm{d}\boldsymbol{l} \quad \text{或对一段有源导体 } \mathcal{E}_{ab} = \int_a^b \boldsymbol{E}_k\cdot\mathrm{d}\boldsymbol{l}
$$

对任意选定了绕行正方向的闭合回路 $L$（右手四指顺回路绕行正向，大拇指规定所围曲面 $S$ 的正法向 $\boldsymbol{e}_n$），当穿过回路的磁通量 $\Phi_m = \iint_S \boldsymbol{B}\cdot\mathrm{d}\boldsymbol{S}$（若为 $N$ 匝串联线圈，总磁通链数即**全磁通** $\Psi = \sum_{k=1}^N \Phi_{mk} = N\Phi_m$）随时间变化时，回路中的感应电动势服从**法拉第电磁感应定律**：

$$
\mathcal{E}_i = -\frac{\mathrm{d}\Psi}{\mathrm{d}t} = -N\frac{\mathrm{d}\Phi_m}{\mathrm{d}t}
$$

盯住这个公式的三个考场核心考点：

1. **感应电动势与回路是什么材料、导不导电、闭不闭合完全无关！**（2024 春期末选择题第 9 题原题：形状完全相同的**铜环和木环**放在同一变化磁场中，不计自感时，两环中的**感应电动势严格相等**！只是铜环电阻小有大感应电流，木环绝缘电阻极大几乎无感应电流而已。）
2. **负号就是楞次定律的数学化身**：算出 $\mathcal{E}_i > 0$ 说明感应电动势实际绕行方向与你预先选定的回路正向**一致**；$\mathcal{E}_i < 0$ 说明与选定正向**相反**。定性判向直接用楞次定律口诀 **“增反减同、来拒去留”**：感应电流激发的磁场总是反抗（阻碍）原磁通量的变化——这就是能量守恒定律在电磁感应中的必然要求（如果助长变化，轻轻一推磁铁就会自己越吸越快凭空造出无穷动能！）。
3. **流过回路某截面的感应总电量 $q$ 只与始末磁通差有关，与快慢无关**：若闭合回路总电阻为 $R$，瞬时电流 $i = \lvert\mathcal{E}_i\rvert / R = \dfrac{1}{R}\left\lvert\dfrac{\mathrm{d}\Psi}{\mathrm{d}t}\right\rvert$，对时间积分消去 $\mathrm{d}t$ 立得冲击电流计测磁场的黄金公式：

   $$
   q = \int_{t_1}^{t_2} i\,\mathrm{d}t = \frac{\lvert\Psi_2 - \Psi_1\rvert}{R} = \frac{N\lvert\Delta\Phi_m\rvert}{R}
   $$

## 动生电动势：洛伦兹力非静电搬运与两条解题通道

当磁场 $\boldsymbol{B}$ 不随时间变化，而一段导体棒 $ab$ 在磁场中以速度 $\boldsymbol{v}$ 运动时，棒内的自由电子随棒一起以 $\boldsymbol{v}$ 运动，受到洛伦兹力 $\boldsymbol{f}_m = q(\boldsymbol{v}\times\boldsymbol{B})$。因此这里的**非静电场强就是 $\boldsymbol{E}_k = \boldsymbol{v}\times\boldsymbol{B}$**！沿导体从 $a$ 端积分到 $b$ 端，即得普适的**动生电动势公式**：

$$
\mathcal{E}_{ab} = \int_a^b (\boldsymbol{v}\times\boldsymbol{B})\cdot\mathrm{d}\boldsymbol{l}
$$

**正负极与电势高低铁律（极易写反！）**：

- 若积出 $\mathcal{E}_{ab} > 0$，表示非静电力把**正电荷从 $a$ 端搬向 $b$ 端**——因此 **$b$ 端聚集正电荷，是等效电源的正极（高电势端），$a$ 端是负极（低电势端）**！
- 若这段导体棒**断路孤立运动**（外电路无电流，$I = 0$），内部静电场完美平衡非静电场，两端电势差直接等于电动势大小：**$U_b - U_a = \lvert\mathcal{E}_{ab}\rvert > 0$**（若问 $U_a - U_b$ 则是负值！）。
- 若该导体棒作为电源接入电阻为 $R$ 的外闭合回路（棒内阻为 $r$，流过电流 $I$），小心：**在电源内部电流从负极 $a$ 流向正极 $b$，但路端电势仍然是正极 $b$ 高于负极 $a$**，不过要扣掉内阻压降：$U_b - U_a = \mathcal{E}_{ab} - Ir = IR > 0$！

记住两个必背模型与**“补齐虚拟闭合回路法”**：

1. **直导体棒绕一端 $O$ 在垂直匀强磁场 $B$ 中匀速转动**（棒长 $R$，角速度 $\omega = 2\pi n$，2024 春填空第 7 题四辐条金属车轮原题！）：
   距转轴 $r$ 处线速度 $v = \omega r$，三矢量两两垂直：

   $$
   \mathcal{E} = \int_0^R (\omega r) B\,\mathrm{d}r = \frac{1}{2}B\omega R^2 = \pi n B R^2
   $$

   （特别注意 2024 春真题陷阱：车轮有 **4 根相同的导体辐条**连接轮心 $O$ 与导电轮缘！这 4 根辐条相当于 **4 节电动势完全相同为 $\pi n B R^2$ 的电池并联**在轮心与轮缘之间，并联总电动势**依然是 $\pi n B R^2$，绝不能乘 4**！）
2. **弯曲导线或空间旋转框的“补齐闭合回路法”**：如果一段半圆形金属丝在匀强磁场中平动，或者一个直角三角形导体框绕平行于 $\boldsymbol{B}$ 的边旋转（2022 春选择题第 10 题！），硬积 $(\boldsymbol{v}\times\boldsymbol{B})\cdot\mathrm{d}\boldsymbol{l}$ 角度很容易晕；用假想的直线段把它补成闭合回路，由于匀强磁场中刚性平动闭合框总磁通不变（$\mathcal{E}_{\text{闭合}} = 0$），**弯曲导线的动生电动势大小直接等于首尾直连有效切割弦长的电动势**！

## 感生电动势与感生涡旋电场 $\boldsymbol{E}_k$（必考大题！）

反过来，如果闭合铜环静静摆在桌面上完全不动（$\boldsymbol{v} = \boldsymbol{0}$，根本没有洛伦兹力！），仅仅让穿过环内的磁场 $\boldsymbol{B}(t)$ 随时间增强，为什么静止铜环里的自由电子也会定向跑起来？

麦克斯韦一针见血指出：**任何随时间变化的磁场，都会在周围空间（哪怕是绝对真空，没有任何导体环！）自动激发出一圈圈闭合的感生电场（又称涡旋电场 $\boldsymbol{E}_k$）！** 导体环只不过刚好摆在那里，让自由电子顺着现成的涡旋电场跑了起来而已。把 $\mathcal{E}_i = \oint_L \boldsymbol{E}_k\cdot\mathrm{d}\boldsymbol{l}$ 与法拉第定律联立，即得麦克斯韦感生电场环路方程：

$$
\oint_L \boldsymbol{E}_k\cdot\mathrm{d}\boldsymbol{l} = -\iint_S \frac{\partial\boldsymbol{B}}{\partial t}\cdot\mathrm{d}\boldsymbol{S}
$$

**考场填空/选择题必背静电场 $\boldsymbol{E}_{\text{静}}$ vs 感生涡旋电场 $\boldsymbol{E}_k$ 四大对立性质**（2024 春填空第 9 题、2013 春选择第 8 题原题！）：

- 静电场由电荷激发，是**有源无旋保守场**（$\oiint \boldsymbol{E}_{\text{静}}\cdot\mathrm{d}\boldsymbol{S} = q/\varepsilon_0,\; \oint \boldsymbol{E}_{\text{静}}\cdot\mathrm{d}\boldsymbol{l} = 0$），电场线不闭合，**能引入电势**；
- 感生电场由**变化的磁场**激发，是**无源有旋非保守场**（$\oiint \boldsymbol{E}_k\cdot\mathrm{d}\boldsymbol{S} = 0,\; \oint \boldsymbol{E}_k\cdot\mathrm{d}\boldsymbol{l} \neq 0$），**电场线是无头无尾的闭合曲线**，做功与路径有关，因此**在感生电场中绝对不能引入单值电势的概念**！

### 压轴母题全解：圆柱形匀强变磁场内外的 $\boldsymbol{E}_k(r)$ 与弦棒电动势

![圆柱形时变磁场内旋涡电场与两根导体棒的几何关系](/images/academics/curriculum/basic-physics-a1/lessons/induced-electric-field-geometry.png)

设半径为 $R$ 的无限长圆柱形区域内存在平行于轴线的匀强磁场 $\boldsymbol{B}(t)$，圆柱外磁场为零，且磁感应强度随时间均匀变化（变化率 $\dfrac{\mathrm{d}B}{\mathrm{d}t}$ 为常数）。

1. **第一步：由轴对称性求圆柱内外的涡旋电场大小 $E_k(r)$**
   以圆柱轴心 $O$ 为圆心作半径为 $r$ 的同心圆环路（涡旋电场线就是一圈圈同心圆，方向由楞次定律定：若向里的 $B$ 增大，感应电流逆时针产生向外磁场反抗，$\boldsymbol{E}_k$ 沿逆时针切向！）：
   - **圆柱磁场区内（$r \le R$）**：包围的变磁场面积是 $\pi r^2$！

     $$
     E_k(r)\cdot 2\pi r = \left\lvert\frac{\mathrm{d}B}{\mathrm{d}t}\right\rvert \pi r^2 \implies E_k(r) = \frac{r}{2}\left\lvert\frac{\mathrm{d}B}{\mathrm{d}t}\right\rvert \propto r
     $$

   - **圆柱磁场区外（$r > R$）**：虽然 $r > R$ 处本地 $\boldsymbol{B} = \boldsymbol{0}$，但半径 $r$ 的大圆把里面整个 $\pi R^2$ 的变磁场全包进去了，**外部照样有涡旋电场**！

     $$
     E_k(r)\cdot 2\pi r = \left\lvert\frac{\mathrm{d}B}{\mathrm{d}t}\right\rvert \pi R^2 \implies E_k(r) = \frac{R^2}{2r}\left\lvert\frac{\mathrm{d}B}{\mathrm{d}t}\right\rvert \propto \frac{1}{r}
     $$

2. **第二步：求圆柱内放置任意导体直棒 $AB$（长 $L$，圆心 $O$ 到棒的垂距为 $h$）的感生电动势**（如上图所示，北航第 28 讲课件与 2009 春选择第 10 题经典大题！）
   我们同时掌握**直接积分法**和**连接圆心构造辅助三角形秒杀法**：
   - **方法一（直接沿棒积分 $\boldsymbol{E}_k\cdot\mathrm{d}\boldsymbol{l}$）**：棒上任一点距圆心 $r$，切向 $\boldsymbol{E}_k$ 垂直于径矢 $r$，故 $\boldsymbol{E}_k$ 与棒方向 $\mathrm{d}\boldsymbol{l}$ 的夹角余弦恰等于直角三角形中的 $\cos\alpha = \dfrac{h}{r}$！代入一看，$r$ 直接消得一干二净：

     $$
     \mathcal{E}_{AB} = \int_A^B E_k(r)\cos\alpha\,\mathrm{d}l = \int_A^B \left(\frac{r}{2}\left\lvert\frac{\mathrm{d}B}{\mathrm{d}t}\right\rvert\right)\frac{h}{r}\,\mathrm{d}l = \frac{1}{2}hL\left\lvert\frac{\mathrm{d}B}{\mathrm{d}t}\right\rvert
     $$

   - **方法二（构造辅助闭合三角形 $\triangle OAB$ 法，3 秒口算！）**：从圆心 $O$ 沿两条半径画虚线连到棒两端 $OA$ 和 $OB$，组成闭合回路 $OABO$。在两条半径 $OA$ 和 $OB$ 上，同心圆切向的涡旋电场 $\boldsymbol{E}_k$ 处处**垂直于半径**（$\boldsymbol{E}_k \perp \mathrm{d}\boldsymbol{r}$），故半径段感生电动势**恒等于零**（$\mathcal{E}_{OA} = \mathcal{E}_{BO} = 0$）！于是整圈闭合回路的总电动势全部落在弦棒 $AB$ 一根身上：

     $$
     \lvert\mathcal{E}_{AB}\rvert = \lvert\mathcal{E}_{OABO}\rvert = S_{\triangle OAB}\left\lvert\frac{\mathrm{d}B}{\mathrm{d}t}\right\rvert = \frac{1}{2}hL\left\lvert\frac{\mathrm{d}B}{\mathrm{d}t}\right\rvert
     $$

   太漂亮了！特别地，如果导体棒**穿过圆心 $O$**（如上图过中心的直径棒 $CD$，$h = 0$，三角形面积退化为零），棒上的感生电动势**恒等于零**！（更进一步：若整根棒平移到了圆柱区外部 $r > R$，且 $\triangle OAB$ 只有一块圆心角为 $\theta_0$ 的扇形尖端切进了半径 $R$ 的圆内，连接 $OA, OB$ 后半径段依然为零，棒电动势直接等于**被 $\triangle OAB$ 切进磁场圆内的那块扇形面积 $\frac{1}{2}R^2\theta_0$** 乘以 $\lvert\mathrm{d}B/\mathrm{d}t\rvert$！一行积分都不用写！）

**思考与小练 1**（2022 春期末选择题第 10 题真题：旋转直角三角形框的总电动势与分段电势差）：一直角三角形刚性导体回路 $abc$（$\angle b = 90^\circ$，两直角边长 $ab = bc = l$）放在匀强磁场 $\boldsymbol{B}$ 中，磁场 $\boldsymbol{B}$ 的方向与直角边 $ab$ **平行**（设沿 $b \to a$ 方向）。当整个三角形回路绕 $ab$ 边以匀角速度 $\omega$ 旋转（设在图示瞬时，从 $b$ 往 $a$ 看 $bc$ 边正顺时针——或垂直纸面向里——转动）时，求整个闭合回路 $abc$ 中的总感应电动势 $\mathcal{E}$，以及 $a, c$ 两点间的电势差 $U_a - U_c$ 大小。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第一问先看整个闭合回路的磁通量：因为磁场 $\boldsymbol{B}$ 平行于转轴 $ab$ 边，而三角形平面始终包含转轴 $ab$，**磁感线永远擦着三角形表面滑过去，任何时刻穿过三角形回路的磁通量 $\Phi_m \equiv 0$**！所以总电动势瞬间为零！但总电动势为零只代表回路里**没有感应电流**（$I = 0$），绝不代表 $a, c$ 两点间没有电势差——斜边 $ac$ 和底边 $bc$ 都在切割磁感线，电动势并接在 $a, c$ 之间！

**完整解答**：

1. **闭合回路总电动势**：任意时刻三角形平面与平行于转轴 $ab$ 的磁场 $\boldsymbol{B}$ 平行，$\Phi_m(t) \equiv 0$，由法拉第定律得回路总感应电动势 **$\mathcal{E} = -\mathrm{d}\Phi_m/\mathrm{d}t = 0$**，回路中感应电流 $I = 0$。

2. **求 $a, c$ 两点间电势差**：
   由于回路无电流（$I = 0$），沿更简单的直角折线路径 $a \to b \to c$ 计算最轻松：
   - **$ab$ 边**：静止在转轴上（$v = 0$ 且平行于 $\boldsymbol{B}$），不产生动生电动势，故 **$U_a = U_b$**！
   - **$bc$ 边**：长为 $l$，垂直于转轴 $ab$ 和磁场 $\boldsymbol{B}$，绕 $b$ 端以角速度 $\omega$ 旋转切割磁感线，等效于单根长 $l$ 的转动半径辐条，动生电动势大小为：

     $$
     \lvert\mathcal{E}_{bc}\rvert = \int_0^l (\omega r) B\,\mathrm{d}r = \frac{1}{2}B\omega l^2
     $$

   至于正负号：看清原卷给定的旋转转向与 $\boldsymbol{B}$ 方向，用右手判 $\boldsymbol{v}\times\boldsymbol{B}$ 是指向外侧 $c$ 还是指向轴上 $b$——若 $\boldsymbol{v}\times\boldsymbol{B}$ 指向 $c$，则正电荷聚于 $c$（$U_c > U_b = U_a$），此时 $U_a - U_c = -\dfrac{1}{2}B\omega l^2$；反之若指向转轴 $b$（如 2022 春原卷转向设定），则 $U_a = U_b > U_c$，$U_a - U_c = +\dfrac{1}{2}B\omega l^2$。（同时你也看明白了为什么总回路电动势为零：斜边 $ac$ 也在转，算出来的电动势同样指向 $c$ 或同样指向 $a$，大小也是 $\frac{1}{2}B\omega l^2$，两支路同极相对并联，绕一圈正好一正一负抵消为 $0$！）

**易错提醒**：凡是“回路无电流 $I = 0$”时求某段弯曲斜边 $ac$ 的两端电势差，永远绕道走直轴 + 垂直边的折线 $a \to b \to c$ 算，省去斜边角度投影的麻烦！

</details>

## 自感、互感与磁场能量密度

### 1. 自感系数 $L$ 与自感电动势

单个线圈通有电流 $I$ 时，它自身激发的磁场穿过自身产生全磁通 $\Psi = N\Phi_m$。当周围无铁磁质（线性磁介质）时，$\Psi$ 与 $I$ 严格成正比，比例系数定义为线圈的**自感系数（自感）$L$**，单位亨利（$\mathrm{H}$）：

$$
L = \frac{\Psi}{I}, \qquad \mathcal{E}_L = -\frac{\mathrm{d}\Psi}{\mathrm{d}t} = -L\frac{\mathrm{d}I}{\mathrm{d}t} \quad (L\text{ 不变时})
$$

**必记铁律**（2024 春选择题第 10 题原题）：无铁磁质时，**$L$ 只由线圈的几何形状、尺寸、匝数及周围线性磁介质分布决定，与线圈中有没有电流、电流变大还是变小毫无关系！**
典型例子：**长为 $l$、横截面积为 $S$、总匝数为 $N$（匝数密度 $n = N/l$）、充满磁导率 $\mu$ 介质的长直螺线管**：$B = \mu n I \implies \Psi = N(BS) = (nl)(\mu n I)S = \mu n^2 V I$（$V = Sl$ 为管体积），一步除以 $I$ 得必背公式：

$$
L = \mu n^2 V = \frac{\mu N^2 S}{l}
$$

### 2. 互感系数 $M$ 与互易定理 $M_{12} = M_{21}$

两个邻近静止线圈 1 和 2（无铁磁质），线圈 1 通电流 $I_1$ 在线圈 2 中产生的全磁通 $\Psi_{21} = M_{21}I_1$；反之线圈 2 通电流 $I_2$ 在线圈 1 中产生的全磁通 $\Psi_{12} = M_{12}I_2$。理论上可由诺伊曼公式严格证明**互感互易定理**（2015 春选择题第 9 题、2020 春选择题第 10 题考点）：

$$
M_{12} = M_{21} = M, \qquad \mathcal{E}_{21} = -M\frac{\mathrm{d}I_1}{\mathrm{d}t}, \qquad \mathcal{E}_{12} = -M\frac{\mathrm{d}I_2}{\mathrm{d}t}
$$

这条定理在计算题里简直是救命恩人！比如让你求“一个矩形小线圈通交变电流 $I(t)$ 在旁边一根无限长直导线里产生的互感电动势”（**2022 春期末计算题第 4 题原题！**）——如果你傻傻去算矩形线圈在全空间激发的复杂三维磁场再对长直导线求磁通，考完试都积不出来！**立刻掉头反过来算**：设无限长直导线通电流 $I_1$，求穿过矩形线圈的磁通 $\Phi_{21}$ 算出 $M = \Phi_{21}/I_1$，利用 $M_{12} = M_{21} = M$ 直接乘 $-\mathrm{d}I_2/\mathrm{d}t$，三分钟满分交卷！

### 3. 磁场能量与磁能密度积分法求自感

建立自感为 $L$、稳恒电流为 $I$ 的过程，电源克服自感电动势做的功全部储存在线圈磁场中：**$W_m = \dfrac{1}{2}LI^2$**。代入长直螺线管 $L = \mu n^2 V$ 与 $H = nI,\; B = \mu nI$，得 $W_m = \frac{1}{2}(\mu n^2 I^2)V = \left(\frac{1}{2}BH\right)V$。推广到任意磁场空间，得到与静电场能量密度 $w_e = \frac{1}{2}\boldsymbol{D}\cdot\boldsymbol{E}$ 完美对偶的**磁场能量密度**与**总磁能体积分公式**：

$$
w_m = \frac{1}{2}\boldsymbol{B}\cdot\boldsymbol{H} = \frac{B^2}{2\mu_0\mu_r} = \frac{1}{2}\mu_0\mu_r H^2, \qquad W_m = \iiint_V \frac{1}{2}\boldsymbol{B}\cdot\boldsymbol{H}\,\mathrm{d}V
$$

- **快速定性判断应用**（2024 春填空题第 8 题原题）：两根平行长直导线组成闭合回路，保持电流 $I$ 不变，将两导线间距 $a$ **拉大**，空间总磁能怎么变？——电流反向，两导线外部远区磁场互相抵消，磁场主要集中在两导线**中间区域**；间距拉大后，中间强磁场覆盖的空间体积变大（等效回路面积增大、自感 $L$ 增大），在 $I$ 不变下由 $W_m = \frac{1}{2}LI^2$ 立知空间总磁能**增大**！
- **磁能法反求粗导线内部内自感**：当导线本身有一定粗细（如内芯半径 $R_1$、外壳内径 $R_2$ 的同轴电缆），导线肉内部也有磁场，不好定义“穿过哪一匝的磁通”，直接先积出单位长度总磁能 $W_{m,1} = \int w_m\,\mathrm{d}V$，再令 $W_{m,1} = \frac{1}{2}L_1 I^2$ 一除即得精确自感！

**思考与小练 2**（2022 春计算第 4 题 & 2020 春计算第 4 题双真题合练：长直导线与共面矩形框的互感、动生与感生）：长直导线与共面矩形单匝导线框（长边 $l$ 与直导线平行，宽为 $b$，近边到直导线的距离为 $a$）放置在同一平面内。（1）导出长直导线与矩形框之间的互感系数 $M$；若如 2022 春真题给定 $M = \dfrac{\mu_0 l}{2\pi}$，反求距离 $a$ 与宽 $b$ 的关系，并在矩形框通以电流 $I_2 = I_0\sin\omega t$ 时求出长直导线中的感生电动势大小；（2）若长直导线通恒定电流 $I_0$，矩形框从距导线 $a$ 处以恒定速度 $v$ 垂直远离长直导线（$t=0$ 时近边距导线为 $a$），写出 $t$ 时刻框中感应电动势 $\mathcal{E}_1(t)$ 的大小。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：在矩形框内取平行于直导线的细长条面元 $\mathrm{d}S = l\,\mathrm{d}x$（因同一 $x$ 处直导线磁场 $B = \dfrac{\mu_0 I_1}{2\pi x}$ 大小相等！绝不能不积分直接拿中心磁场乘总面积 $lb$！），积分从 $a$ 到 $a + b$ 一把拿到互感 $M$，后面三问全迎刃而解！

**完整解答**：

1. **推导互感系数 $M$**：设长直导线通电流 $I_1$，在距其 $x$ 处取宽 $\mathrm{d}x$、长 $l$ 的窄条微元，穿过整个矩形框的磁通量为：

   $$
   \Phi_{21} = \int_a^{a+b} \frac{\mu_0 I_1}{2\pi x}\cdot l\,\mathrm{d}x = \frac{\mu_0 I_1 l}{2\pi}\ln\frac{a + b}{a}
   $$

   故互感系数为：

   $$
   M = \frac{\Phi_{21}}{I_1} = \frac{\mu_0 l}{2\pi}\ln\frac{a + b}{a}
   $$

   在 2022 春真题条件下，已知 $M = \dfrac{\mu_0 l}{2\pi}$，对比立得 $\ln\dfrac{a + b}{a} = 1 \implies \dfrac{a + b}{a} = \mathrm{e} \implies a = \dfrac{b}{\mathrm{e} - 1}$！
   当矩形框通入 $I_2(t) = I_0\sin\omega t$ 时，由 $M_{12} = M_{21} = M$，长直导线中的互感电动势大小为：

   $$
   \lvert\mathcal{E}_{12}\rvert = M\left\lvert\frac{\mathrm{d}I_2}{\mathrm{d}t}\right\rvert = \frac{\mu_0 l \omega I_0}{2\pi}\lvert\cos\omega t\rvert
   $$

2. **矩形框以速度 $v$ 垂直远离恒流 $I_0$ 直导线**：
   $t$ 时刻近边位于 $x_1(t) = a + vt$，远边位于 $x_2(t) = a + b + vt$。
   既可以直接对 $\Phi(t) = \dfrac{\mu_0 I_0 l}{2\pi}\ln\dfrac{a + b + vt}{a + vt}$ 关于 $t$ 求导，也可以直接用左右两条长边切割磁感线的动生电动势相减（上下两条宽边左右对称切割抵消！），两种方法瞬间给出同一结果：

   $$
   \lvert\mathcal{E}_1(t)\rvert = B(x_1)lv - B(x_2)lv = \frac{\mu_0 I_0 l v}{2\pi}\left(\frac{1}{a + vt} - \frac{1}{a + b + vt}\right) = \frac{\mu_0 I_0 l b v}{2\pi(a + vt)(a + b + vt)}
   $$

**易错提醒**：算长直导线旁矩形框的磁通量必须写成对数 $\ln\frac{a+b}{a}$，这是电磁感应出现频率排名第一的积分，务必烂熟于胸！

</details>

**思考与小练 3**（同轴电缆磁能密度积分求单位长度总自感）：一根无限长同轴电缆由半径为 $R_1$ 的实心圆柱内导体和内半径为 $R_2$（$R_2 > R_1$）、厚度忽略不计的同轴圆筒外导体组成，内外导体之间充满磁导率为 $\mu_0$ 的空气（内芯导体磁导率亦取 $\mu_0$）。电流 $I$ 从内导体均匀流去，从外圆筒壁等量流回。试用磁场能量体积分求出：（1）单位长度电缆储存的总磁能 $W_{m,1}$；（2）单位长度电缆的总自感系数 $L_1$（注意别漏掉内芯实心导体 $r < R_1$ 内部的磁场能量！）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先用安培环路定理写出三段区域的磁场：内芯导体内部（$r < R_1$）$B_1 = \dfrac{\mu_0 I r}{2\pi R_1^2}$；内外导体夹层（$R_1 < r < R_2$）$B_2 = \dfrac{\mu_0 I}{2\pi r}$；外圆筒外部（$r > R_2$）净电流 $+I - I = 0 \implies B_3 = 0$！取长为 $l = 1\,\mathrm{m}$ 的薄圆筒体积元 $\mathrm{d}V = 2\pi r\cdot 1\cdot\mathrm{d}r$，分两段积分 $w_m = \dfrac{B^2}{2\mu_0}$ 即可！

**完整解答**：

1. 在单位长度（$l = 1\,\mathrm{m}$）内，总磁能等于内芯内部磁能与夹层磁能之和：

   $$
   W_{m,1} = \int_0^{R_1} \frac{B_1^2}{2\mu_0}\cdot 2\pi r\,\mathrm{d}r + \int_{R_1}^{R_2} \frac{B_2^2}{2\mu_0}\cdot 2\pi r\,\mathrm{d}r
   $$

   分别算出两项：
   - **内芯磁能**：$\displaystyle\int_0^{R_1} \frac{1}{2\mu_0}\left(\frac{\mu_0 I r}{2\pi R_1^2}\right)^2 2\pi r\,\mathrm{d}r = \frac{\mu_0 I^2}{4\pi R_1^4}\int_0^{R_1} r^3\,\mathrm{d}r = \frac{\mu_0 I^2}{16\pi}$（竟然与内芯半径 $R_1$ 的具体数值无关！）；
   - **夹层磁能**：$\displaystyle\int_{R_1}^{R_2} \frac{1}{2\mu_0}\left(\frac{\mu_0 I}{2\pi r}\right)^2 2\pi r\,\mathrm{d}r = \frac{\mu_0 I^2}{4\pi}\int_{R_1}^{R_2} \frac{\mathrm{d}r}{r} = \frac{\mu_0 I^2}{4\pi}\ln\frac{R_2}{R_1}$。

   合并得单位长度总磁能：

   $$
   W_{m,1} = \frac{\mu_0 I^2}{16\pi} + \frac{\mu_0 I^2}{4\pi}\ln\frac{R_2}{R_1}
   $$

2. 对照 $W_{m,1} = \dfrac{1}{2}L_1 I^2$，两边同乘 $2/I^2$ 立得单位长度总自感：

   $$
   L_1 = \frac{\mu_0}{8\pi} + \frac{\mu_0}{2\pi}\ln\frac{R_2}{R_1}
   $$

   其中第一项 $\dfrac{\mu_0}{8\pi}$（数值恒为 $0.5\times 10^{-7}\,\mathrm{H/m}$）就是任何均匀通电圆截面直导线单位长度的**内自感**，第二项则是夹层磁通贡献的外自感！

**易错提醒**：看清题干说内导体是“实心圆柱”还是“空心薄壁管”：空心薄壁管内 $r < R_1$ 无磁场，自感只有后面那一项 $\frac{\mu_0}{2\pi}\ln\frac{R_2}{R_1}$；实心圆柱则多出一项固定的内自感 $\frac{\mu_0}{8\pi}$。

</details>
