---
title: "第 13 讲：电介质极化、电位移矢量与静电场能量"
description: "从微观偶极极化理解束缚电荷与场强削弱，掌握电位移矢量 D 的有介质高斯定理、串并联分层介质电容器界面连续条件对比及电场能量密度空间积分。"
date: 2026-08-27
updated: 2026-12-02
---

给平行板电容器充好电后断开电源，往两极板之间塞进一块玻璃板或云母片（绝缘体，即**电介质**），接在极板上的静电计指针张角会立刻大幅变小——极板上的自由电荷明明没地方逃跑，两极板间的电势差和电场强度怎么平白无故变弱了？

电介质里虽然没有能够跨宏观距离自由奔跑的自由电子，但每个原子或分子内部都有正原子核和负电子云。外电场一加，正负电荷在分子尺度上微微错开或转向，使电介质靠近正极板的一侧表面露出一层不能自由跑掉的**负束缚（极化）电荷**，靠近负极板一侧露出**正束缚电荷**，激发出反向退极化场削弱了总电场。

可麻烦随之而来：外电场决定极化强度，极化强度决定束缚电荷，束缚电荷反过来又改变总电场——形成了一个首尾咬死的“连环套”！为了打破这个连环套，高斯定理升级引入了一个只认**自由电荷**的辅助矢量：**电位移矢量 $\boldsymbol{D}$**。

## 电介质的极化与束缚电荷面密度

按微观分子结构，电介质极化分为两类机制：

- **无极分子的位移极化**（如 $\mathrm{H_2, CH_4, SiO_2}$）：无外场时正负电荷中心重合，固有偶极矩为零；加外场后正负中心拉扯错开产生感生电偶极矩。
- **有极分子的取向极化**（如水分子 $\mathrm{H_2O}$）：分子天生自带固有电偶极矩 $\boldsymbol{p}_0$，无外场时热运动杂乱无章，宏观统计和为零；加外场后受偶极力矩 $\boldsymbol{p}_0\times\boldsymbol{E}$ 驱动，集体向顺着外场 $\boldsymbol{E}$ 的方向偏转排列。

宏观上，取一个包含大量分子的物理无穷小体积元 $\Delta V$，定义单位体积内分子电偶极矩的矢量和为**电极化强度 $\boldsymbol{P}$**（单位 $\mathrm{C/m^2}$，注意量纲与电荷面密度完全一致！）：

$$
\boldsymbol{P} = \frac{\sum \boldsymbol{p}_i}{\Delta V}
$$

对于最常见的**各向同性线性电介质**，极化强度与介质内部**合电场强度 $\boldsymbol{E}$**（注意不是外场 $\boldsymbol{E}_0$，而是叠加后的最终总场 $\boldsymbol{E}$！）成正比：

$$
\boldsymbol{P} = \chi_e\varepsilon_0\boldsymbol{E} = (\varepsilon_r - 1)\varepsilon_0\boldsymbol{E}
$$

其中无量纲常数 $\chi_e \ge 0$ 称为电极化率，**$\varepsilon_r = 1 + \chi_e \ge 1$** 称为介质的**相对介电常量（相对电容率）**（真空 $\varepsilon_r = 1, \chi_e = 0$），$\varepsilon = \varepsilon_0\varepsilon_r$ 称为绝对介电常量。

在均匀极化的电介质内部，前一个分子的正头紧挨着后一个分子的负尾，正负抵消，体内无净束缚电荷；但在电介质的**外表面**上，偶极子的头或尾没人抵消了，露出来的**极化（束缚）电荷面密度 $\sigma'$** 满足（$\boldsymbol{e}_n$ 为**由该电介质内部指向外部**的单位外法线！）：

$$
\sigma' = \boldsymbol{P}\cdot\boldsymbol{e}_n = P\cos\theta
$$

若两块不同电介质 1、2 紧贴在一起，分界面上的总净束缚电荷面密度就是两块介质各自向界面外指的贡献之和：$\sigma'_{\text{界面}} = \boldsymbol{P}_1\cdot\boldsymbol{e}_{n1} + \boldsymbol{P}_2\cdot\boldsymbol{e}_{n2} = (\boldsymbol{P}_1 - \boldsymbol{P}_2)\cdot\boldsymbol{e}_{1\to 2}$。

## 电位移矢量 $\boldsymbol{D}$ 与有电介质高斯定理

把介质放入电场后，真空高斯定理依然成立，但右端必须把**自由电荷 $q_0$** 和讨厌的未知**束缚电荷 $q'$** 一起包进去：$\oiint_S \boldsymbol{E}\cdot\mathrm{d}\boldsymbol{S} = \dfrac{1}{\varepsilon_0}(q_{0,\text{in}} + q'_{\text{in}})$。
利用偶极子穿出闭合曲面的几何关系可以严格证明：闭合面内净留下的束缚电荷正好等于极化强度穿出该闭合面的负通量，即 $q'_{\text{in}} = -\oiint_S \boldsymbol{P}\cdot\mathrm{d}\boldsymbol{S}$！代入上式并把 $\boldsymbol{P}$ 移到等号左边合并进同一个面积分里：

$$
\oiint_S (\varepsilon_0\boldsymbol{E} + \boldsymbol{P})\cdot\mathrm{d}\boldsymbol{S} = q_{0,\text{in}}
$$

定义括号里的组合矢量为**电位移矢量 $\boldsymbol{D}$**（单位也是 $\mathrm{C/m^2}$）：

$$
\boldsymbol{D} = \varepsilon_0\boldsymbol{E} + \boldsymbol{P} \quad \xrightarrow{\text{各向同性线性介质}} \quad \boldsymbol{D} = \varepsilon_0\varepsilon_r\boldsymbol{E} = \varepsilon\boldsymbol{E}
$$

立刻得到破除连环套的**有电介质静电场高斯定理**（同时静电场环路定理 $\oint_L \boldsymbol{E}\cdot\mathrm{d}\boldsymbol{l} = 0$ 在有介质时**原封不动依然成立**！注意环路积分是对 $\boldsymbol{E}$ 而不是对 $\boldsymbol{D}$！）：

$$
\oiint_S \boldsymbol{D}\cdot\mathrm{d}\boldsymbol{S} = \sum_{S\text{内}} q_0
$$

当场源和电介质分布**同时满足**球、柱或面对称性时，破题链条变成一气呵成的直线：**自由电荷 $q_0 \xrightarrow{\text{高斯定理}} \boldsymbol{D} \xrightarrow{\div \varepsilon_0\varepsilon_r} \boldsymbol{E} \xrightarrow{-\varepsilon_0\boldsymbol{E}} \boldsymbol{P} \xrightarrow{\cdot\boldsymbol{e}_n} \sigma'$**！

### 必考大坑：双层介质电容器“串联叠放” vs “并联并排”

这是 2024 春期末选择题第 7 题直接命中的头号杀手！同样往间距为 $d$、接恒压电源 $U$ 的平行板电容器里塞两块相对介电常量分别为 $\varepsilon_{r1}, \varepsilon_{r2}$（绝对介电常量 $\varepsilon_1, \varepsilon_2$）的介质板，**横着叠放**和**竖着并排**，界面连续条件完全相反：

| 构型对比 | 构型 A：上下叠放（串联，界面**平行**于金属极板，厚 $d_1+d_2=d$） | 构型 B：左右并排（并联，界面**垂直**于金属极板，面积各占一半 $S/2$，**2024 春第 7 题原题！**） |
| --- | --- | --- |
| **物理连接关系** | 同一块金属极板面密度 $\sigma_0$ 均匀；两介质交界面无自由电荷 | 左右两块介质同时直接顶住上下两块等势金属极板，电压均为 $U$ |
| **哪个量相等** | **电位移相等**：$D_1 = D_2 = \sigma_0$（法向 $D_n$ 连续） | **电场强度相等**：$E_1 = E_2 = \dfrac{U}{d}$（切向 $E_t$ 连续 + 等势差！） |
| **另一个量怎么算** | $E_1 = \dfrac{D}{\varepsilon_1},\; E_2 = \dfrac{D}{\varepsilon_2}$，再由 $U = E_1 d_1 + E_2 d_2$ 反解出 $D = \dfrac{U}{d_1/\varepsilon_1 + d_2/\varepsilon_2}$ | **$D_1 = \varepsilon_1 E_1 = \dfrac{\varepsilon_1 U}{d}$，$D_2 = \varepsilon_2 E_2 = \dfrac{\varepsilon_2 U}{d}$**（金属极板贴着 $\varepsilon_1$ 和 $\varepsilon_2$ 的两半自由电荷面密度不同：$\sigma_{01} = D_1 \neq \sigma_{02} = D_2$！） |
| **等效总电容 $C$** | 串联：$\dfrac{1}{C} = \dfrac{d_1}{\varepsilon_1 S} + \dfrac{d_2}{\varepsilon_2 S}$ | 并联：$C = \dfrac{\varepsilon_1 (S/2)}{d} + \dfrac{\varepsilon_2 (S/2)}{d} = \dfrac{(\varepsilon_1 + \varepsilon_2)S}{2d}$ |

记住最核心的一句话：**$\oiint \boldsymbol{D}\cdot\mathrm{d}\boldsymbol{S} = q_{0,\text{in}}$ 并不意味着 $\boldsymbol{D}$ 只与自由电荷总电量有关而与介质分布无关！** 在构型 B（或第 21 讲课件“一半浸在 $\varepsilon_r=3$ 油槽里、一半露在空气里的带电金属球”）中，为了维持整块金属导体是**等势体**（球外同半径处切向场强 $E_{\text{上}} = E_{\text{下}}$ 处处相等！），浸在油里的下半球电位移 $D_{\text{油}} = \varepsilon_r \varepsilon_0 E$ 是空气上半球 $D_{\text{气}} = \varepsilon_0 E$ 的 $\varepsilon_r$ 倍，导体上的自由电荷会自动往介电常数更大的油里聚集（$Q_{\text{油}} : Q_{\text{气}} = \varepsilon_r : 1 = 3 : 1$）！

## 静电场能量与电容器“恒压 vs 断电”变化表

给电容器从 $q=0$ 充电到 $Q$ 的过程中，外力克服极板间电势差 $u(q) = q/C$ 搬运微元电荷 $\mathrm{d}q$ 做的总功，转化为电容器储存的**静电能**：

$$
W_e = \int_0^Q \frac{q}{C}\,\mathrm{d}q = \frac{Q^2}{2C} = \frac{1}{2}CU^2 = \frac{1}{2}QU
$$

那么这份能量到底储存在极板金属上，还是储存在极板之间的**电场空间**里？用平行板电容器参数 $C = \varepsilon S / d$、$U = Ed$ 代入 $\frac{1}{2}CU^2$：

$$
W_e = \frac{1}{2}\left(\frac{\varepsilon S}{d}\right)(Ed)^2 = \left(\frac{1}{2}\varepsilon E^2\right)(Sd) = w_e \cdot V
$$

麦克斯韦将这一结论推广到任意非均匀静电场乃至电磁波：只要空间某处存在电场，该处就具有**静电场能量密度**（单位体积内的电场能量，单位 $\mathrm{J/m^3}$），全空间总静电能等于能量密度的体积分：

$$
w_e = \frac{1}{2}\boldsymbol{D}\cdot\boldsymbol{E} = \frac{1}{2}\varepsilon_0\varepsilon_r E^2, \qquad W_e = \iiint_V \frac{1}{2}\boldsymbol{D}\cdot\boldsymbol{E}\,\mathrm{d}V
$$

### 考场秒查表：平行板电容器操作前后各物理量怎么变

做电容器动态变化题（2022 春选择题第 7 题、2020 春第 7 题、2015 春填空第 8 题、2009 春填空第 7 题每年必出一题！），**第一步永远先圈死谁是不变量**：

- **充电后断开电源（孤立极板）**：极板自由电荷 **$Q$ 恒定不变**（面密度 $\sigma_0$ 不变，$D = \sigma_0$ 不变），能量优先选 **$W_e = \dfrac{Q^2}{2C}$** 判断！
- **始终与恒压电源相连**：极板电势差 **$U$ 恒定不变**，能量优先选 **$W_e = \dfrac{1}{2}CU^2$** 判断！

| 操作场景 | 锁定的不变量 | 电容 $C = \frac{\varepsilon_0\varepsilon_r S}{d}$ | 电量 $Q$ | 电压 $U$ | 场强 $E = \frac{U}{d} = \frac{D}{\varepsilon_0\varepsilon_r}$ | 电位移 $D = \frac{Q}{S}$ | 电场总能量 $W_e$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **断电后**充满介质 $\varepsilon_r$ | **$Q$ 不变** | 增大为 $\varepsilon_r C_0$ | 不变 | 减小为 $U_0/\varepsilon_r$ | **减小为 $E_0/\varepsilon_r$** | **不变** | **减小为 $W_0/\varepsilon_r$**（极化吸板做正功） |
| **接电源**充满介质 $\varepsilon_r$ | **$U$ 不变** | 增大为 $\varepsilon_r C_0$ | 增大为 $\varepsilon_r Q_0$ | 不变 | **不变**（$U/d$） | **增大为 $\varepsilon_r D_0$** | **增大为 $\varepsilon_r W_0$**（电源补电做功） |
| **断电后**拉开间距 $d \uparrow$ | **$Q$ 不变** | 减小 | 不变 | 增大 | **不变**（$\frac{\sigma_0}{\varepsilon_0}$） | 不变 | **增大**（人手克服吸力做正功） |
| **接电源**拉开间距 $d \uparrow$ | **$U$ 不变** | **减小** | **减小**（倒流回电源） | 不变 | **减小**（$U/d$） | **减小** | **减小**（见下方能量账本提醒！） |

（特别提醒第 22 讲课件压轴陷阱：保持接电源 $U$ 不变，把极板间距从 $d$ 缓慢拉大到 $nd$，$C' = C/n$，虽然电场能减少了 $\Delta W_e = W' - W = -\frac{n-1}{2n}CU^2 < 0$，但外力克服两板间吸引力依然是**做正功**的！因为极板电量减少了 $\Delta Q = -(1 - 1/n)CU$，电荷倒流回电源给电池反充电，电源做了负功 $W_{\text{电源}} = \Delta Q\cdot U = -\frac{n-1}{n}CU^2$，由功能关系 $W_{\text{外}} + W_{\text{电源}} = \Delta W_e$ 算得人手外力做功为 **$W_{\text{外}} = +\dfrac{n-1}{2n}CU^2 > 0$**！千万别漏算电源做功直接写 $W_{\text{外}} = \Delta W_e$！）

**思考与小练 1**（2022 春期末计算题第 3 题真题：非均匀体电荷介质球的场分布与极值）：半径为 $R$ 的绝缘电介质球，相对介电常量为 $\varepsilon_r$，球内自由电荷体密度随半径分布规律为 $\rho(r) = \rho_0\left(1 - \dfrac{r}{R}\right)$（$\rho_0 > 0$ 为常量，$0 \le r \le R$，球外无电荷）。求：（1）介质球内部（$r \le R$）的电位移矢量 $\boldsymbol{D}(r)$ 与电场强度 $\boldsymbol{E}(r)$；（2）介质球内部电场强度最大处的半径 $r_0$ 及最大场强 $E_{\max}$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：自由电荷分布与球形介质具有完美的**同心球对称性**！在球内半径 $r \le R$ 处画同心球形高斯面，注意体密度 $\rho(r')$ 随半径变化，计算高斯面内总自由电荷必须写成薄球壳体积元 $\mathrm{d}V' = 4\pi r'^2\,\mathrm{d}r'$ 的定积分！

**完整解答**：

1. 在介质球内距球心 $r\;(r \le R)$ 处作同心球形高斯面 $S$，其包围的自由电荷总量为：

   $$
   q_{0,\text{in}}(r) = \int_0^r \rho(r')\cdot 4\pi r'^2\,\mathrm{d}r' = 4\pi\rho_0\int_0^r \left(r'^2 - \frac{r'^3}{R}\right)\mathrm{d}r' = 4\pi\rho_0\left(\frac{r^3}{3} - \frac{r^4}{4R}\right)
   $$

   由球对称性及有电介质高斯定理 $\oiint_S \boldsymbol{D}\cdot\mathrm{d}\boldsymbol{S} = D(r)\cdot 4\pi r^2 = q_{0,\text{in}}(r)$，两边同除以 $4\pi r^2$ 立得球内电位移矢量与电场强度：

   $$
   \boldsymbol{D}(r) = \rho_0\left(\frac{r}{3} - \frac{r^2}{4R}\right)\boldsymbol{e}_r \qquad (r \le R)
   $$

   $$
   \boldsymbol{E}(r) = \frac{\boldsymbol{D}(r)}{\varepsilon_0\varepsilon_r} = \frac{\rho_0}{\varepsilon_0\varepsilon_r}\left(\frac{r}{3} - \frac{r^2}{4R}\right)\boldsymbol{e}_r \qquad (r \le R)
   $$

2. 对球内场强大小 $E(r) = \dfrac{\rho_0}{\varepsilon_0\varepsilon_r}\left(\dfrac{r}{3} - \dfrac{r^2}{4R}\right)$ 关于 $r$ 求一阶导数并令其为零：

   $$
   \frac{\mathrm{d}E}{\mathrm{d}r} = \frac{\rho_0}{\varepsilon_0\varepsilon_r}\left(\frac{1}{3} - \frac{r}{2R}\right) = 0 \implies r_0 = \frac{2}{3}R < R
   $$

   （由于二次项系数为负，确为极大值点且落在球体内部！）代入 $r_0 = \dfrac{2}{3}R$ 得最大场强：

   $$
   E_{\max} = \frac{\rho_0}{\varepsilon_0\varepsilon_r}\left(\frac{2R}{9} - \frac{4R}{36}\right) = \frac{\rho_0 R}{9\varepsilon_0\varepsilon_r}
   $$

**易错提醒**：积分时务必区分积分哑变量 $r'$ 和高斯面半径上限 $r$！千万不能把 $(1 - r/R)$ 当常数提到积分号外算成 $\rho_0(1 - r/R)\cdot\frac{4}{3}\pi r^3$。

</details>

**思考与小练 2**（上下叠放串联双层介质平行板电容器全参数精算）：平行板电容器极板面积为 $S$，两极板间距为 $d$，内部分上下两层紧贴充满厚度分别为 $d_1, d_2\;(d_1 + d_2 = d)$、相对介电常量分别为 $\varepsilon_{r1}, \varepsilon_{r2}$ 的均匀电介质。现给两极板加上恒定电势差 $U$（上板为正，下板为负），忽略边缘效应，求：（1）两层介质中的电位移大小 $D_1, D_2$ 与场强大小 $E_1, E_2$；（2）该电容器的总电容 $C$；（3）两层电介质交界面上的总束缚（极化）电荷面密度 $\sigma'_{\text{界面}}$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：这是刚才表里的**构型 A（串联叠放）**！设上极板自由电荷面密度为 $+\sigma_0$，高斯面切进第一层或第二层介质，包住的自由电荷都是 $+\sigma_0 S$，故 $D_1 = D_2 = \sigma_0$！再用 $U = E_1 d_1 + E_2 d_2$ 把 $\sigma_0$ 解出来，全盘皆活。

**完整解答**：

1. 设上极板自由电荷面密度为 $\sigma_0 = Q/S$。由有介质高斯定理得两层介质内电位移相同（方向均向下）：

   $$
   D_1 = D_2 = D = \sigma_0
   $$

   于是两层电场强度分别为 $E_1 = \dfrac{D}{\varepsilon_0\varepsilon_{r1}}$，$E_2 = \dfrac{D}{\varepsilon_0\varepsilon_{r2}}$。由总电压 $U = E_1 d_1 + E_2 d_2$ 反解出 $D$：

   $$
   D_1 = D_2 = \frac{\varepsilon_0 U}{\dfrac{d_1}{\varepsilon_{r1}} + \dfrac{d_2}{\varepsilon_{r2}}} = \frac{\varepsilon_0\varepsilon_{r1}\varepsilon_{r2}U}{\varepsilon_{r2}d_1 + \varepsilon_{r1}d_2}
   $$

   代回即得两层场强：

   $$
   E_1 = \frac{\varepsilon_{r2}U}{\varepsilon_{r2}d_1 + \varepsilon_{r1}d_2}, \qquad E_2 = \frac{\varepsilon_{r1}U}{\varepsilon_{r2}d_1 + \varepsilon_{r1}d_2}
   $$

2. 总电量 $Q = \sigma_0 S = D S$，故总电容为：

   $$
   C = \frac{Q}{U} = \frac{\varepsilon_0\varepsilon_{r1}\varepsilon_{r2}S}{\varepsilon_{r2}d_1 + \varepsilon_{r1}d_2}
   $$

3. 在两层介质交界面处：上层介质 1 的外法线 $\boldsymbol{e}_{n1}$ 向下（与 $\boldsymbol{P}_1$ 同向），贡献正极化面电荷 $+P_1 = (\varepsilon_{r1}-1)\varepsilon_0 E_1$；下层介质 2 的外法线 $\boldsymbol{e}_{n2}$ 向上（与向下的 $\boldsymbol{P}_2$ 反向），贡献负极化面电荷 $-P_2 = -(\varepsilon_{r2}-1)\varepsilon_0 E_2$。合并（利用 $\varepsilon_0\varepsilon_{r1}E_1 = \varepsilon_0\varepsilon_{r2}E_2 = D$ 消去第一项！）：

   $$
   \sigma'_{\text{界面}} = P_1 - P_2 = (D - \varepsilon_0 E_1) - (D - \varepsilon_0 E_2) = \varepsilon_0(E_2 - E_1) = \frac{\varepsilon_0(\varepsilon_{r1} - \varepsilon_{r2})U}{\varepsilon_{r2}d_1 + \varepsilon_{r1}d_2}
   $$

**易错提醒**：看最后一步用 $P = D - \varepsilon_0 E$ 来算 $P_1 - P_2$ 有多爽：$D$ 直接相减消掉了，连 $(\varepsilon_r - 1)$ 都不用展开，一步得到 $\varepsilon_0(E_2 - E_1)$！

</details>

**思考与小练 3**（北航第 22 讲课件例题：球体全空间电场能量积分与导体球对比）：真空中有一半径为 $R$、总带电量为 $Q$ 的**均匀带电绝缘球体**（介电常量近似取真空 $\varepsilon_0$）。试用电场能量密度体积分计算从球心到无穷远全空间储存的总静电能 $W_e$，并解释为什么它比同半径、带同电量 $Q$ 的**实心金属导体球**的总静电能更大。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：绝缘球在球内（$0 \le r < R$）和球外（$r > R$）场强函数不同，必须把体积分拆成 $\int_0^R + \int_R^\infty$ 两段，体元取同心薄球壳 $\mathrm{d}V = 4\pi r^2\,\mathrm{d}r$！

**完整解答**：

由高斯定理知：球内（$r < R$）$E_1 = \dfrac{Qr}{4\pi\varepsilon_0 R^3}$；球外（$r > R$）$E_2 = \dfrac{Q}{4\pi\varepsilon_0 r^2}$。
将全空间电场能量拆成球内与球外两段积分：

$$
W_e = \int_0^R \frac{1}{2}\varepsilon_0 E_1^2\cdot 4\pi r^2\,\mathrm{d}r + \int_R^\infty \frac{1}{2}\varepsilon_0 E_2^2\cdot 4\pi r^2\,\mathrm{d}r
$$

分别计算两项：

- **球内电能**：$W_{\text{内}} = 2\pi\varepsilon_0\left(\dfrac{Q}{4\pi\varepsilon_0 R^3}\right)^2 \int_0^R r^4\,\mathrm{d}r = \dfrac{Q^2}{8\pi\varepsilon_0 R^6}\cdot\dfrac{R^5}{5} = \dfrac{Q^2}{40\pi\varepsilon_0 R}$；
- **球外电能**：$W_{\text{外}} = 2\pi\varepsilon_0\left(\dfrac{Q}{4\pi\varepsilon_0}\right)^2 \int_R^\infty \frac{\mathrm{d}r}{r^2} = \dfrac{Q^2}{8\pi\varepsilon_0}\cdot\dfrac{1}{R} = \dfrac{Q^2}{8\pi\varepsilon_0 R}$。

相加得绝缘带电球的全空间总静电能：

$$
W_e = \frac{Q^2}{40\pi\varepsilon_0 R} + \frac{5Q^2}{40\pi\varepsilon_0 R} = \frac{3Q^2}{20\pi\varepsilon_0 R}
$$

**对比金属导体球**：若换成半径为 $R$ 的金属球，全部电荷 $Q$ 分布在球表面，球内场强 $E_1 \equiv 0$（球内电能 $W_{\text{内}} = 0$），只有球外电能 **$W_{\text{金属球}} = \dfrac{Q^2}{8\pi\varepsilon_0 R}$**（用孤立球电容 $C = 4\pi\varepsilon_0 R$ 算 $\frac{Q^2}{2C}$ 结果完全一致！）。物理原因非常直观：如果把均匀绝缘球突然变成导体，原本挤在球体内部的同种电荷会在库仑斥力推动下往球表面扩散，**电场力做正功释放掉球内那一份 $\dfrac{Q^2}{40\pi\varepsilon_0 R}$ 的静电能**，所以导体球处于能量更低的平衡态！

**易错提醒**：但凡用 $w_e = \frac{1}{2}\boldsymbol{D}\cdot\boldsymbol{E}$ 积分算带电体总电能，**千万别忘了球外（或电容器外）无穷远空间如果也有场，必须一直积分到 $\infty$**，不能只积到物体边界 $R$ 就停笔！

</details>
