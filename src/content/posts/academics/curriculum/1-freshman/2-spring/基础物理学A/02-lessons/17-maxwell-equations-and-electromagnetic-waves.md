---
title: "第 17 讲：位移电流、麦克斯韦方程组与平面电磁波"
description: "从充电电容器的安培环路曲面矛盾引出位移电流假设，完整建立麦克斯韦方程组四大积分方程对称图景，并掌握平面电磁波正交同相关系与坡印廷能流密度矢量。"
date: 2026-08-27
updated: 2026-12-02
---

走到全书最后一讲，静电场、恒定磁场和法拉第电磁感应三块拼图都已经摆在桌面上。法拉第证明了“随时间变化的磁场会激发闭合的涡旋电场”；19 世纪 60 年代，麦克斯韦盯着这组方程追问了一个石破天惊的对称性问题：**反过来，随时间变化的电场，会不会也在周围空间激发出闭合的涡旋磁场？**

这绝不只是为了公式好看的哲学猜想——麦克斯韦拿一个最普通的**正在充电的平行板电容器**往恒定安培环路定理里一代，当场抓出了一个无法自圆其说的数学逻辑死结。正是为了修补这个死结而补上的最后一块拼图（**位移电流**），让电场与磁场挣脱导线和电荷的束缚，化作以光速 $c = 1/\sqrt{\varepsilon_0\mu_0}$ 飞向宇宙深处的电磁波，一举把电学、磁学和光学彻底融为一炉。

## 充电电容器的环路矛盾与麦克斯韦位移电流

设想用时变电流 $i(t)$ 通过直导线向一个圆形平行板电容器充电。我们围绕充电直导线画一个闭合圆环路 $L$，对这个**完全相同的闭合环路 $L$** 张两张不同的共边曲面来套恒定安培环路定理 $\oint_L \boldsymbol{H}\cdot\mathrm{d}\boldsymbol{l} = I_{\text{穿}}$：

- **选平坦圆面 $S_1$**（直接横截充电导线）：传导电流 $i(t)$ 实打实穿过了 $S_1$，右边算出来等于 $i(t)$；
- **选鼓包口袋面 $S_2$**（边界依然死死扣在 $L$ 上，但袋底从两块电容器极板的绝缘间隙中间穿过去）：极板之间是真空或绝缘电介质，没有任何自由电子穿过 $S_2$，传导电流为零，右边算出来竟然等于 **$0$**！

同一个线积分 $\oint_L \boldsymbol{H}\cdot\mathrm{d}\boldsymbol{l}$，怎么可能因为你脑子里随便换了一张曲面，一会儿等于 $i(t)$、一会儿等于 $0$？！

问题出在哪？在充电非稳恒过程中，导线里的电流流到正极板上停了下来，使正极板自由电荷量 $q(t)$ 随时间不断堆积增加：$i(t) = \dfrac{\mathrm{d}q}{\mathrm{d}t}$！虽然没有自由电荷穿过极板间的鼓包面 $S_2$，但在正负电荷不断堆积的同时，**穿过极板间曲面 $S_2$ 的电位移通量 $\Phi_D = \iint_{S_2} \boldsymbol{D}\cdot\mathrm{d}\boldsymbol{S}$ 正在随时间同步增长**！对包住正极板的闭合面 $S_1 + S_2$ 用有介质高斯定理，$\Phi_{D,S_2} = q(t)$（忽略边缘效应时导线侧无电通量），两边对时间 $t$ 求导：

$$
i(t) = \frac{\mathrm{d}q}{\mathrm{d}t} = \frac{\mathrm{d}\Phi_D}{\mathrm{d}t} = \iint_{S_2} \frac{\partial\boldsymbol{D}}{\partial t}\cdot\mathrm{d}\boldsymbol{S}
$$

严丝合缝接上了！在极板外面断掉的传导电流 $i(t)$，在极板间隙里被电位移通量的变化率一分不少地续成了完整的闭合环！为此麦克斯韦定义**位移电流密度 $\boldsymbol{J}_d$** 与穿过曲面 $S$ 的**位移电流 $I_d$**（单位同样是安培 $\mathrm{A}$）：

$$
\boldsymbol{J}_d = \frac{\partial\boldsymbol{D}}{\partial t}, \qquad I_d = \iint_S \boldsymbol{J}_d\cdot\mathrm{d}\boldsymbol{S} = \iint_S \frac{\partial\boldsymbol{D}}{\partial t}\cdot\mathrm{d}\boldsymbol{S} = \frac{\mathrm{d}\Phi_D}{\mathrm{d}t}
$$

将**传导电流 $I_0$ + 位移电流 $I_d$** 合称为**全电流**（全电流在任何非稳恒电路中永远连续闭合！），修补后的普适定理即为**全电流安培环路定理**：

$$
\oint_L \boldsymbol{H}\cdot\mathrm{d}\boldsymbol{l} = I_{0,\text{穿}} + I_{d,\text{穿}} = \iint_S \left(\boldsymbol{J}_0 + \frac{\partial\boldsymbol{D}}{\partial t}\right)\cdot\mathrm{d}\boldsymbol{S}
$$

### 考场必考辨析：位移电流的方向、磁场计算与焦耳热异同

这是近五年期末填空题压轴位（第 10 题）的包场常客（2024 春填空第 10 题、2022 春填空第 10 题、2020 春填空第 10 题三连考！），务必把下面四条细节刻进脑子里：

1. **忽略边缘效应时，平行板电容器极板间的总位移电流恒等于外电路充放电传导电流：$I_d = i(t)$！**（例如 2024 春填空第 10 题：给电容 $C$ 充电电流 $i = 0.2\mathrm{e}^{-t}\,\mathrm{A}$，$t=0$ 无电荷，先积分电量算出板间电压 $U(t) = \frac{1}{C}\int_0^t 0.2\mathrm{e}^{-t'}\,\mathrm{d}t' = \frac{0.2(1 - \mathrm{e}^{-t})}{C}\,\mathrm{V}$；第二空问极板间总位移电流，连算都不用算，直接抄传导电流 **$I_d = i(t) = 0.2\mathrm{e}^{-t}\,\mathrm{A}$**！）
2. **位移电流的方向怎么判**（2022 春填空第 10 题原题！）：看定义式 $\boldsymbol{J}_d = \dfrac{\partial\boldsymbol{D}}{\partial t} = \varepsilon\dfrac{\partial\boldsymbol{E}}{\partial t}$！
   - 当电容器**充电（场强大小 $E$ 随时间增大，$\partial E/\partial t > 0$）**时，位移电流方向与电场强度 $\boldsymbol{E}$ 方向**相同**；
   - 当电容器**放电（如 $E = E_0\mathrm{e}^{-t/\tau}$ 随时间衰减，$\partial E/\partial t < 0$）**时，位移电流方向与电场强度 $\boldsymbol{E}$ 方向**相反**！
3. **圆形平行板电容器极板间磁场分布 $B(r)$**（设圆极板半径为 $R$，板间真空，总位移电流为 $I_d$）：
   在极板间垂直轴线画半径为 $r$ 的同心圆环路，板间无传导电流（$I_0 = 0$），完全等价于一根半径为 $R$、均匀流过总电流 $I_d$ 的粗圆柱！
   - **极板内部（$r \le R$）**：包围面积占比 $r^2/R^2$，$H\cdot 2\pi r = I_d\dfrac{r^2}{R^2} \implies$ **$B(r) = \dfrac{\mu_0 I_d r}{2\pi R^2} = \dfrac{1}{2}\mu_0\varepsilon_0 r\left\lvert\dfrac{\mathrm{d}E}{\mathrm{d}t}\right\rvert$**；
   - **极板外部（$r > R$）**：包围全部位移电流 $I_d$，**$B(r) = \dfrac{\mu_0 I_d}{2\pi r}$**。
4. **位移电流与传导电流的本质异同**：两者**唯有激发磁场的效应完全相同**！但位移电流的本质只是电场随时间变化，没有载流子宏观迁移碰撞晶格，因此在真空或理想无耗介质中**位移电流不产生焦耳热，也不受安培力**。

## 麦克斯韦方程组：经典电磁学的四行总纲

把全书学过的四条积分定理并排摆在一起，人类科学史上最对称和谐的**麦克斯韦方程组（积分形式）**就完整呈现在眼前（辅以各向同性介质本构关系 $\boldsymbol{D} = \varepsilon\boldsymbol{E},\; \boldsymbol{B} = \mu\boldsymbol{H},\; \boldsymbol{J}_0 = \sigma\boldsymbol{E}$）：

| 方程名称 | 积分数学形式 | 核心物理图像一句话总结 |
| --- | --- | --- |
| **1. 电场高斯定理** | $\displaystyle\oiint_S \boldsymbol{D}\cdot\mathrm{d}\boldsymbol{S} = \iiint_V \rho_0\,\mathrm{d}V$ | 自由电荷激发有源电场（电力线起于正自由电荷、止于负自由电荷；而感生电场无源闭合） |
| **2. 法拉第-麦克斯韦感应定律** | $\displaystyle\oint_L \boldsymbol{E}\cdot\mathrm{d}\boldsymbol{l} = -\iint_S \frac{\partial\boldsymbol{B}}{\partial t}\cdot\mathrm{d}\boldsymbol{S}$ | **变化的磁场激发有旋电场**（负号体现楞次定律抗变方向） |
| **3. 磁场高斯定理** | $\displaystyle\oiint_S \boldsymbol{B}\cdot\mathrm{d}\boldsymbol{S} = 0$ | 磁场永远是无源场（自然界无磁单极子，磁感线必为闭合曲线） |
| **4. 全电流安培-麦克斯韦定律** | $\displaystyle\oint_L \boldsymbol{H}\cdot\mathrm{d}\boldsymbol{l} = \iint_S \left(\boldsymbol{J}_0 + \frac{\partial\boldsymbol{D}}{\partial t}\right)\cdot\mathrm{d}\boldsymbol{S}$ | 传导电流与**变化的电场共同激发有旋磁场** |

特别观察远离一切电荷和导线的**无源自由空间**（$\rho_0 = 0,\; \boldsymbol{J}_0 = \boldsymbol{0}$）：第 2 式说 $\partial\boldsymbol{B}/\partial t \neq \boldsymbol{0}$ 激发 $\boldsymbol{E}$，第 4 式说 $\partial\boldsymbol{D}/\partial t \neq \boldsymbol{0}$ 又激发 $\boldsymbol{H}$！

![时变电场与时变磁场在空间中相互激发的连续过程](/images/academics/curriculum/basic-physics-a1/lessons/electric-magnetic-field-regeneration.png)

如上图所示，哪怕你把发射天线上的电源关掉，已经辐射出去的时变电场和时变磁场也会在虚空中像左手拉右手一样交替互生、一环扣一环地向远方传播出去——这就是**电磁波**！

## 平面简諧电磁波的五大铁律与坡印廷矢量

在均匀各向同性无耗介质（$\varepsilon = \varepsilon_0\varepsilon_r,\; \mu = \mu_0\mu_r,\; \rho_0=0,\; \boldsymbol{J}_0=\boldsymbol{0}$）中，由麦克斯韦方程组可导出 $\boldsymbol{E}$ 和 $\boldsymbol{H}$ 均满足标准三维波动方程，其平面简谐电磁波解（设沿 $+x$ 方向以波速 $u$ 传播，$\boldsymbol{E}$ 沿 $y$ 轴，$\boldsymbol{H}$ 沿 $z$ 轴）：

$$
E_y(x, t) = E_0\cos\left[\omega\left(t - \frac{x}{u}\right) + \varphi_0\right], \qquad H_z(x, t) = H_0\cos\left[\omega\left(t - \frac{x}{u}\right) + \varphi_0\right]
$$

考场选择题和计算题专门围绕平面电磁波的**五条黄金性质**出题：

1. **偏振横波性**：$\boldsymbol{E} \perp \boldsymbol{u}$ 且 $\boldsymbol{H} \perp \boldsymbol{u}$，电磁波永远是**横波**（机械声波在气体液体里是纵波，电磁波绝无纵分量）。
2. **三矢量右手正交螺旋系**：在空间任一点任一时刻，$\boldsymbol{E} \perp \boldsymbol{H}$，且**右手四指从电场 $\boldsymbol{E}$ 经 $90^\circ$ 弯向磁场 $\boldsymbol{H}$（或 $\boldsymbol{B}$）时，大拇指严格指向波的传播速度方向 $\boldsymbol{u}$**（即 $\boldsymbol{E}\times\boldsymbol{H}$ 沿 $\boldsymbol{u}$ 方向！已知其中任意两个方向，立判第三个方向！）。
3. **严格同相位（最大易错点！）**：虽然定性语言说“电生磁、磁生电交替激发”，但在自由传播的平面行波中，**同一点的 $\boldsymbol{E}$ 和 $\boldsymbol{H}$ 相位完全相同**——同一时刻同时达到波峰最大值，同一时刻同时过零点！（切勿误以为一个最大时另一个为零！）
4. **相速度与真空光速预言**：电磁波在介质中的传播速率为 $u = \dfrac{1}{\sqrt{\varepsilon\mu}} = \dfrac{c}{\sqrt{\varepsilon_r\mu_r}}$（因为光学折射率 $n = c/u$，导出麦克斯韦折射率关系 $n = \sqrt{\varepsilon_r\mu_r}$，非磁性透明介质 $\mu_r \approx 1$ 时 $n \approx \sqrt{\varepsilon_r}$）。在真空中代入电学测出的 $\varepsilon_0$ 和磁学测出的 $\mu_0$：

   $$
   c = \frac{1}{\sqrt{\varepsilon_0\mu_0}} = \frac{1}{\sqrt{8.854\times 10^{-12} \times 4\pi\times 10^{-7}}}\,\mathrm{m/s} \approx 2.998\times 10^8\,\mathrm{m/s}
   $$

   不偏不倚正好等于实验测出的光速——直接宣告**光就是特定波长范围的电磁波**！
5. **瞬时幅值定量锁定与能量均分**：任一时刻任一点的场强与磁场满足：

   $$
   \sqrt{\varepsilon}E = \sqrt{\mu}H \quad \xrightarrow{\text{真空中}} \quad E = cB, \qquad \frac{E}{H} = \sqrt{\frac{\mu_0}{\varepsilon_0}} \approx 377\,\Omega\;(\text{真空波阻抗})
   $$

   把 $\varepsilon E^2 = \mu H^2$ 代入第 13 讲电能密度 $w_e = \frac{1}{2}\varepsilon E^2$ 和第 16 讲磁能密度 $w_m = \frac{1}{2}\mu H^2$，立即发现电磁波中**电能密度与磁能密度每时每刻严格相等**：

   $$
   w_e = w_m = \frac{1}{2}\varepsilon E^2 = \frac{1}{2}\mu H^2 \implies \text{总能量密度 } w = w_e + w_m = \varepsilon E^2 = \mu H^2 = EH\sqrt{\varepsilon\mu} = \frac{EB}{\mu}
   $$

### 坡印廷矢量（能流密度矢量）$\boldsymbol{S}$ 与辐射光压

电磁波以波速 $u = 1/\sqrt{\varepsilon\mu}$ 携带着能量向前奔跑。单位时间内垂直穿过单位面积的电磁能量（即瞬时能流密度，方向沿波传播方向）大小为 $S = w\cdot u = (EH\sqrt{\varepsilon\mu})\cdot\dfrac{1}{\sqrt{\varepsilon\mu}} = EH$！结合右手螺旋方向，定义为**坡印廷矢量（Poynting vector）**：

$$
\boldsymbol{S} = \boldsymbol{E}\times\boldsymbol{H} = \frac{1}{\mu}\boldsymbol{E}\times\boldsymbol{B}
$$

单位是 $\mathrm{W/m^2}$。对简谐电磁波求一个周期的时间平均值（$\overline{\cos^2\omega t} = 1/2$），平均能流密度（即光学里的**光强 / 辐照度** $I$）为：

$$
\overline{S} = I = \frac{1}{2}E_0 H_0 = \frac{E_0^2}{2\sqrt{\mu/\varepsilon}} \quad \xrightarrow{\text{真空中}} \quad I = \frac{1}{2}c\varepsilon_0 E_0^2 = \frac{E_0 B_0}{2\mu_0}
$$

顺手和第 9 讲狭义相对论光子公式 $E = pc$ 首尾呼应：电磁波不仅携带能量，还携带**电磁动量**！单位体积电磁动量密度为 $\boldsymbol{g} = \boldsymbol{S}/c^2$；当平均光强为 $I$ 的电磁波垂直照射到表面时，若被**完全吸收**，产生的辐射光压为 $P_{\text{吸}} = I / c$；若被镜面**完全反射**（动量反向加倍，恰似第 3 讲弹性撞墙 $\Delta p = 2p$！），产生的辐射光压翻倍为 $P_{\text{反}} = 2I / c$。从第 1 讲矢量求导、第 3 讲动量冲量、第 9 讲光子动量直到第 17 讲麦克斯韦电磁波，整门《基础物理学A1》在这里完成了真正的大一统。

**思考与小练 1**（2022 春填空第 10 题 & 2020 春填空第 10 题融合真题：圆形平行板电容器位移电流与内部磁场）：由两块半径均为 $R$ 的圆形金属板组成的空气平行板电容器（电容为 $C$，忽略边缘效应）。（1）若给电容器加线性增长电压 $U(t) = Kt\;(K > 0)$，求极板间总位移电流 $I_d$ 大小，以及板间距中心轴线 $r\;(r < R)$ 处的磁感应强度 $B(r)$ 大小；（2）若电容器充好电后通过电阻放电，板间电场强度随时间衰减规律为 $E(t) = E_0\mathrm{e}^{-t/\tau}$（$E_0, \tau > 0$ 为常数），求 $t$ 时刻两板间位移电流的大小，并判断其方向与场强 $\boldsymbol{E}$ 方向相同还是相反。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第（1）问已知电容 $C$ 和电压 $U = Kt$，极板电量 $Q(t) = CU(t) = CKt$，总位移电流直接等于传导充电电流 $I_d = \mathrm{d}Q/\mathrm{d}t = CK$！再对半径 $r < R$ 的同心圆套全电流安培环路定理（注意只圈进面积占比 $r^2/R^2$！）。第（2）问直接算 $\Phi_D = \varepsilon_0 E(t)\cdot \pi R^2$ 对时间求导，看导数负号定方向！

**完整解答**：

1. **线性升压充电时**：
   极板自由电荷 $Q(t) = CU(t) = CKt$，忽略边缘效应，全极板总位移电流恒等于充电电流：

   $$
   I_d = i(t) = \frac{\mathrm{d}Q}{\mathrm{d}t} = CK
   $$

   在板间距轴线 $r < R$ 处作同心圆环路 $L$，穿过 $L$ 的位移电流为 $I_{d,\text{穿}} = I_d\dfrac{\pi r^2}{\pi R^2} = CK\dfrac{r^2}{R^2}$。由全电流安培环路定理 $B(r)\cdot 2\pi r = \mu_0 I_{d,\text{穿}}$，解得：

   $$
   B(r) = \frac{\mu_0 C K r}{2\pi R^2} \qquad (r < R)
   $$

2. **指数衰减放电时**：
   板间电位移大小 $D(t) = \varepsilon_0 E(t) = \varepsilon_0 E_0\mathrm{e}^{-t/\tau}$，总电位移通量 $\Phi_D(t) = \pi R^2 \varepsilon_0 E_0\mathrm{e}^{-t/\tau}$。对时间求导：

   $$
   I_d = \frac{\mathrm{d}\Phi_D}{\mathrm{d}t} = -\frac{\pi R^2\varepsilon_0 E_0}{\tau}\mathrm{e}^{-t/\tau}
   $$

   故位移电流大小为 **$\dfrac{\pi R^2\varepsilon_0 E_0}{\tau}\mathrm{e}^{-t/\tau}$**；因为导数为负（场强正在减弱），位移电流方向与场强 $\boldsymbol{E}$ 的方向**相反**！

**易错提醒**：第一问注意题目给的是宏观电容 $C$（没有给板间距 $d$！），所以用 $I_d = C\,\mathrm{d}U/\mathrm{d}t = CK$ 直接出结果，千万别写未知的 $d$ 进去！第二问给了 $R$ 和 $E(t)$ 没给 $C$，则用 $\varepsilon_0\pi R^2 \lvert\mathrm{d}E/\mathrm{d}t\rvert$，看题下菜碟最稳。

</details>

**思考与小练 2**（平面电磁波矢量方向与参数全套互推）：真空中一列平面简谐电磁波沿 $+z$ 轴正方向传播，频率为 $\nu = 100\,\mathrm{MHz}$。已知在某点某时刻电场强度达到最大值 $\boldsymbol{E} = 60\,\boldsymbol{i}\;(\mathrm{V/m})$。（1）求同一时刻该点磁感应强度矢量 $\boldsymbol{B}$ 与坡印廷矢量 $\boldsymbol{S}$（含方向单位矢量）；（2）写出以该点该时刻为坐标与时间零点的 $\boldsymbol{E}(z,t)$ 和 $\boldsymbol{B}(z,t)$ 波动表达式。（取 $c = 3.0\times 10^8\,\mathrm{m/s},\; \mu_0 = 4\pi\times 10^{-7}\,\mathrm{H/m}$。）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：利用 $(\boldsymbol{E}, \boldsymbol{B}, \boldsymbol{c})$ 成右手螺旋正交系：波沿 $+\boldsymbol{k}$ 传播，$\boldsymbol{E}$ 沿 $+\boldsymbol{i}$，由于 $\boldsymbol{i}\times\boldsymbol{j} = +\boldsymbol{k}$，一眼锁定同一时刻同相位的 $\boldsymbol{B}$ 必沿 **$+\boldsymbol{j}$** 方向，且大小 $B_0 = E_0 / c$！

**完整解答**：

1. 因为 $\boldsymbol{E}$ 与 $\boldsymbol{B}$ 严格同相位，当 $\boldsymbol{E}$ 取最大值 $60\boldsymbol{i}\,\mathrm{V/m}$ 时，$\boldsymbol{B}$ 也同时取正向最大值。由右手螺旋 $\boldsymbol{i}\times\boldsymbol{j} = \boldsymbol{k}$（传播方向）及 $E_0 = cB_0$：

   $$
   \boldsymbol{B} = \frac{E_0}{c}\boldsymbol{j} = \frac{60}{3.0\times 10^8}\boldsymbol{j}\,\mathrm{T} = 2.0\times 10^{-7}\,\boldsymbol{j}\;(\mathrm{T})
   $$

   此刻瞬时坡印廷矢量 $\boldsymbol{S} = \dfrac{1}{\mu_0}\boldsymbol{E}\times\boldsymbol{B}$ 为：

   $$
   \boldsymbol{S} = \frac{60 \times 2.0\times 10^{-7}}{4\pi\times 10^{-7}}\boldsymbol{k}\,\mathrm{W/m^2} = \frac{30}{\pi}\boldsymbol{k}\,\mathrm{W/m^2} \approx 9.55\,\boldsymbol{k}\;(\mathrm{W/m^2})
   $$

   （顺手可知该电磁波的平均辐射强度为 $\overline{S} = \frac{1}{2}S_{\max} = \frac{15}{\pi}\,\mathrm{W/m^2} \approx 4.77\,\mathrm{W/m^2}$。）

2. 圆频率 $\omega = 2\pi\nu = 2\pi\times 10^8\,\mathrm{rad/s}$，波长 $\lambda = c/\nu = 3.0\,\mathrm{m}$，波数 $k = \omega/c = \dfrac{2\pi}{3}\,\mathrm{m^{-1}}$。在 $z=0, t=0$ 时取正向峰值（初相为 $0$）：

   $$
   \boldsymbol{E}(z,t) = 60\cos\left(2\pi\times 10^8 t - \frac{2\pi}{3}z\right)\boldsymbol{i}\;(\mathrm{V/m})
   $$

   $$
   \boldsymbol{B}(z,t) = 2.0\times 10^{-7}\cos\left(2\pi\times 10^8 t - \frac{2\pi}{3}z\right)\boldsymbol{j}\;(\mathrm{T})
   $$

**易错提醒**：若题目改成沿 **$-z$（$-\boldsymbol{k}$）方向**传播，波动相位括号里要改成 $(2\pi\times 10^8 t + \frac{2\pi}{3}z)$，同时右手螺旋变成 $\boldsymbol{i}\times(-\boldsymbol{j}) = -\boldsymbol{k}$，$\boldsymbol{B}$ 的方向也要同步反号变为 $-\boldsymbol{j}$！

</details>

**思考与小练 3**（点源球面电磁波辐射场强与太阳帆光压估算）：一功率为 $P = 1.2\,\mathrm{kW}$ 的各向同性点状无线电发射源置于真空中，向四周均匀辐射电磁波。求距发射源 $r = 100\,\mathrm{m}$ 处电磁波的平均能流密度 $\overline{S}$、电场强度振幅 $E_0$ 与磁感应强度振幅 $B_0$。（已知 $\mu_0 = 4\pi\times 10^{-7}\,\mathrm{H/m},\; c = 3.0\times 10^8\,\mathrm{m/s}$。）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：各向同性点波源发出的能量均匀摊在半径为 $r$ 的大球面（面积 $4\pi r^2$）上！先由能量守恒 $\overline{S} = \dfrac{P}{4\pi r^2}$ 算出平均能流密度，再用真空简谐波关系 $\overline{S} = \dfrac{E_0 B_0}{2\mu_0} = \dfrac{E_0^2}{2\mu_0 c}$ 反解出 $E_0$ 和 $B_0$！

**完整解答**：

1. 在距源 $r = 100\,\mathrm{m}$ 球面上，平均能流密度（辐射强度）为：

   $$
   \overline{S} = \frac{P}{4\pi r^2} = \frac{1200}{4\pi\times 100^2}\,\mathrm{W/m^2} = \frac{0.03}{\pi}\,\mathrm{W/m^2} \approx 9.55\times 10^{-3}\,\mathrm{W/m^2}
   $$

2. 由 $\overline{S} = \dfrac{E_0 H_0}{2} = \dfrac{E_0^2}{2\mu_0 c}$，注意 $\mu_0 c = 4\pi\times 10^{-7}\times 3.0\times 10^8 = 120\pi\,\Omega$，代入反解电场强度振幅 $E_0$（发现 $\pi$ 刚好和分母完美消掉！）：

   $$
   E_0 = \sqrt{2\mu_0 c \overline{S}} = \sqrt{2 \times 120\pi \times \frac{0.03}{\pi}}\,\mathrm{V/m} = \sqrt{7.2}\,\mathrm{V/m} \approx 2.68\,\mathrm{V/m}
   $$

   （注意：如果题目问的是电场强度**有效值 $E_{\text{rms}}$**，则是 $E_0 / \sqrt{2} = \sqrt{3.6} \approx 1.90\,\mathrm{V/m}$，审题时务必分清“振幅/最大值”还是“有效值”！）

3. 磁感应强度振幅为：

   $$
   B_0 = \frac{E_0}{c} = \frac{2.68}{3.0\times 10^8}\,\mathrm{T} \approx 8.94\times 10^{-9}\,\mathrm{T}
   $$

   同时你会发现一个有趣的规律：点波源辐射的平均强度 $\overline{S} \propto 1/r^2$，而电场与磁场振幅 $E_0, B_0 \propto \sqrt{\overline{S}} \propto 1/r$——电磁辐射场按 **$1/r$** 缓慢衰减，所以百亿光年外的星光才能传到我们的望远镜里，而静电场与偶极近场 $1/r^2, 1/r^3$ 早就衰减没影了！

**易错提醒**：牢记黄金常数换算 **$\mu_0 c = \sqrt{\mu_0 / \varepsilon_0} \approx 120\pi\,\Omega \approx 377\,\Omega$**，算点源辐射题时分子里的 $120\pi$ 和球面积 $4\pi r^2$ 里的 $\pi$ 每次都能对消，心算又快又准！

</details>
