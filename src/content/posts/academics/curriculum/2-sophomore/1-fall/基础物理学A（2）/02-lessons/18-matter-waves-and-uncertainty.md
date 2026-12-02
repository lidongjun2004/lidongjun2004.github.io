---
title: "第 18 讲：物质波与不确定关系"
description: "从德布罗意对称类比掌握低速、加速电压与相对论电子波长公式，结合戴维孙-革末实验理解概率波二象性，精通海森堡不确定关系的极值与寿命估算。"
date: 2026-08-27
updated: 2026-12-02
---

前面两讲展示了一个奇妙的反转：原本被麦克斯韦铁证为电磁波的“光”，在光电效应和康普顿碰撞里却像一颗颗怀揣能量 $h\nu$、动量 $h/\lambda$ 的小钢珠。1923 年，法国青年德布罗意在博士论文里反过来问了一句对称得让人拍案叫绝的话：**既然波（光）具有粒子性，那么原本被看作粒子的电子、质子、原子，会不会反过来也具有波动性？**

这一问直接掀开了现代波动力学的大幕。

![电子单缝衍射与不确定关系](/images/academics/basic-physics-a2/debroglie-uncertainty.svg)

## 德布罗意物质波关系与加速电子波长三公式

德布罗意大胆把爱因斯坦的光子公式 $\varepsilon = h\nu, p = h/\lambda$ 推广到自然界**一切静止质量不为零的实物粒子**：一个能量为 $E$、动量大小为 $p$ 的实物粒子，伴随它的波（称为**德布罗意波**或**物质波**）具有频率 $\nu$ 和**德布罗意波长 $\lambda$**：

$$
\nu = \frac{E}{h}, \qquad \lambda = \frac{h}{p}
$$

先拿这个假设回头看一眼第 17 讲玻尔硬塞进去的角动量量子化条件 $m_e v r = n\frac{h}{2\pi}$：把电子动量 $m_e v$ 换成 $\frac{h}{\lambda}$，两边整理竟然直接变成：

$$
2\pi r = n \lambda \qquad (n = 1, 2, 3, \dots)
$$

**圆轨道周长恰好等于电子德布罗意波长的整数倍！**玻尔当年凭直觉猜出来的量子化定态，物理图像瞬间清澈见底：如果圆周长不是波长的整数倍，电子波绕核一圈回来跟自己相位错位，绕上几万圈就会自相干涉抵消得一干二净；只有首尾相位严丝合缝接成闭合**环形驻波**的轨道，才能稳定存在！

在作业与期末考题中，求实物粒子（尤其是电子）的德布罗意波长必须先看速度或动能有没有踏入**相对论区**（电子静能 $E_{0e} = m_e c^2 \approx 0.511\,\mathrm{MeV}$；一颗棒球 $m=0.15\,\mathrm{kg}, v=40\,\mathrm{m/s}$ 算出的 $\lambda \approx 1.1\times 10^{-34}\,\mathrm{m}$，比原子核还小二十个数量级，所以宏观物体完全显不出衍射波动性）：

- **（1）非相对论低速情形**（$v \ll c$，或动能 $E_k \ll m_0 c^2$）：动量 $p = m_0 v = \sqrt{2 m_0 E_k}$。若初速度为零的电子经过加速电压 $U$（通常 $U \lesssim 10^4\,\mathrm{V}$）加速获得动能 $E_k = eU$，代入常数 $h, m_e, e$ 得到极好用的加速电子波长速算式：

$$
\lambda = \frac{h}{m_0 v} = \frac{h}{\sqrt{2 m_0 E_k}} = \frac{h}{\sqrt{2 m_e e U}} \approx \frac{1.226}{\sqrt{U(\mathrm{V})}}\,\mathrm{nm} = \frac{12.26}{\sqrt{U(\mathrm{V})}}\,\mathrm{\mathring{A}}
$$

- **（2）相对论高速情形**（当粒子速率 $v$ 与光速 $c$ 可比拟，如 $v = 0.6c$，或电子加速电压高达 $10^5\,\mathrm{V}$ 以上）：必须用相对论动量 $p = \frac{m_0 v}{\sqrt{1 - v^2/c^2}}$，或由相对论能量动量关系 $(pc)^2 = E^2 - (m_0 c^2)^2 = (E_k + m_0 c^2)^2 - (m_0 c^2)^2 = E_k(E_k + 2 m_0 c^2)$ 写出：

$$
\lambda = \frac{h\sqrt{1 - v^2 / c^2}}{m_0 v} = \frac{h c}{\sqrt{E_k(E_k + 2 m_0 c^2)}} = \frac{h}{\sqrt{2 m_e e U\left(1 + \frac{eU}{2 m_e c^2}\right)}}
$$

同时务必注意：真空中光波满足 $\lambda\nu = c$，但对实物粒子的德布罗意波，相速度 $u_p = \lambda\nu = \frac{E}{p} = \frac{mc^2}{mv} = \frac{c^2}{v} > c$（只代表相位移动，不传递能量信息，波包群速度才等于粒子运动速度 $v$），所以**实物粒子物质波绝不能套 $c = \lambda\nu$**！

### 戴维孙-革末电子衍射实验与概率波本质

1927 年，戴维孙和革末用经过 $U = 54\,\mathrm{V}$ 加速的低能电子束照射镍单晶表面，原本以为电子只会像散弹一样漫散射，结果在散射角 $\theta = 50^\circ$ 处测到了极其尖锐的衍射极大峰！由镍晶面间距 $D = 0.215\,\mathrm{nm}$ 算出实测波长 $\lambda = D\sin 50^\circ \approx 0.165\,\mathrm{nm}$；再按德布罗意公式口算 $\lambda = \frac{1.226}{\sqrt{54}} \approx 0.167\,\mathrm{nm}$——实验与理论完美吻合！（同年 G. P. 汤姆孙——当年发现电子是粒子的 J. J. 汤姆孙的亲儿子——让高速电子穿过金属多晶薄膜，拍到了跟 X 射线一模一样的同心衍射圆环，父子俩一个证明电子是粒子、一个证明电子是波，双双捧回诺贝尔奖。）

更颠覆三观的是**弱电子流双缝干涉实验**：把电子枪调暗到每次只发射**一颗**电子，底片上最开始只看到一个个东一榔头西一棒槌随机落下的独立亮点（每颗电子打在屏上都是整颗到达，展现纯粹粒子性）；但耐心攒够几万颗电子后，亮点密集区竟然一五一十拼出了明暗相间的双缝干涉条纹！

玻恩（Max Born）由此给出了物质波的**统计解释**：物质波既不是像水波那样的机械介质振动，也不是电子本身摔碎摊开成了电磁云，而是一种**概率波（几率波）**——空间某处物质波的强度（波函数模的平方），决定了粒子在该处出现的**概率大小**！大量粒子按概率分布统计聚集成明纹，单个粒子落点受该概率支配。

**思考与小练 1（2022 秋选择第 10 题 & 2024 秋量子作业 3.2 组合）**：（1）一束动量大小为 $p$ 的单能电子束，垂直通过缝宽为 $a$ 的狭缝，在距离狭缝为 $R$（$R \gg a$）处放置荧光屏，求屏上电子衍射图样中央亮纹的线宽度 $d$。（2）若一颗光子和一颗电子的波长相等，均为 $\lambda = 0.20\,\mathrm{nm}$（即 $2.0\,\mathrm{\mathring{A}}$），它们的动量大小各是多少？光子的能量与电子的动能又各是多少 $\mathrm{eV}$？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第（1）问直接把第 14 讲夫琅禾费单缝衍射中央明纹线宽公式 $\Delta x_0 = \frac{2R\lambda}{a}$ 里的光波长替换成德布罗意波长 $\lambda = \frac{h}{p}$！第（2）问动量公式 $p = h/\lambda$ 对光子和实物粒子完全通用，但算能量时光子用 $pc$、低速电子用 $\frac{p^2}{2m_e}$！

**完整解答**：（1）电子的德布罗意波长为 $\lambda = \frac{h}{p}$。通过宽度为 $a$ 的单缝后，第一级衍射暗纹满足 $a\sin\theta_1 = \lambda$，小角度下屏上两侧第一级暗纹之间的中央最大宽度为：

$$
d = 2 R \sin\theta_1 = \frac{2 R \lambda}{a} = \frac{2 R h}{a p}
$$

（2）由于波长均为 $\lambda = 2.0\times 10^{-10}\,\mathrm{m}$，由 $p = \frac{h}{\lambda}$ 知光子和电子的**动量大小完全相等**：

$$
p_\gamma = p_e = \frac{6.626\times 10^{-34}}{2.0\times 10^{-10}} \approx 3.31\times 10^{-24}\,\mathrm{kg\cdot m/s}
$$

光子的能量（即其全部动动能）为：

$$
E_\gamma = \frac{h c}{\lambda} \approx \frac{1240\,\mathrm{eV\cdot nm}}{0.20\,\mathrm{nm}} = 6.2\times 10^3\,\mathrm{eV} = 6.2\,\mathrm{keV}
$$

电子的动能（因 $37\,\mathrm{eV} \ll 0.511\,\mathrm{MeV}$，完全适用非相对论公式）：

$$
E_{k,e} = \frac{p_e^2}{2 m_e} = \frac{(3.313\times 10^{-24})^2}{2 \times 9.11\times 10^{-31}} \approx 6.02\times 10^{-18}\,\mathrm{J} \approx 37.6\,\mathrm{eV}
$$

**易错提醒**：波长同为 $0.20\,\mathrm{nm}$（晶体原子间距量级，都能用来做晶体衍射分析），X 射线光子能量高达 $6200\,\mathrm{eV}$ 极具电离破坏性，而同波长的慢电子动能却只有温柔的 $38\,\mathrm{eV}$，因此低能电子衍射（LEED）成了无损探测固体表面原子结构的绝佳工具！

</details>

## 海森堡不确定关系及其压轴题模型

在经典力学里，一颗质点在任一时刻同时拥有绝对精确的位置坐标 $x$ 和绝对精确的动量 $p_x$，合起来画出一条光滑轨道。但既然微观粒子本质上是概率波，把波包在空间上挤得越窄，组成这个窄波包所需的不同波长正弦波叠加范围就越宽！

用上面的电子单缝衍射看一眼最清楚不过：没过狭缝前，沿 $y$ 轴正方向飞来的平面电子波横向动量精确为 $p_x = 0$，但横向位置完全不确定（$\Delta x \to \infty$）；一旦穿过宽为 $a$ 的狭缝，我们强行把电子的横向位置卡死在了 **$\Delta x \approx a$** 的窄区间内，代价是衍射立刻让电子获得了横向随机散开的动量！约 $85\%$ 以上的电子落在中央明纹内（半角宽 $\sin\theta_1 = \frac{\lambda}{a}$），对应的横向动量不确定度至少为 **$\Delta p_x \approx p \sin\theta_1 = p \cdot \frac{h / p}{a} = \frac{h}{a}$**。两式一乘，缝宽 $a$ 消掉了：$\Delta x \cdot \Delta p_x \approx h$！你想把狭缝 $a$ 捏得更窄去测准位置，衍射角就炸得更宽，横向动量就越测不准。

1927 年海森堡严格证明：这不是测量仪器手工粗糙造成的误差，而是微观粒子波粒二象性决定的**客观内禀极限**！以量子态标准差（均方根偏差）严格定义位置不确定量 $\Delta x$ 与同方向动量不确定量 $\Delta p_x$，满足**海森堡坐标–动量不确定关系**：

$$
\Delta x \cdot \Delta p_x \ge \frac{\hbar}{2}, \qquad \Delta y \cdot \Delta p_y \ge \frac{\hbar}{2}, \qquad \Delta z \cdot \Delta p_z \ge \frac{\hbar}{2}
$$

（注：注意只有**同一方向**的共轭坐标与动量如 $x$ 与 $p_x$ 才受不确定关系制约，不同方向如 $\Delta x$ 与 $\Delta p_y$ 可以同时精确确定！此外，在作半定量**数量级估算**时，教材与参考答案常取 $\Delta x \Delta p_x \approx \hbar$ 或 $\Delta x \Delta p_x \ge h$——做题时若求理论严格下界写 $\frac{\hbar}{2}$，若题干如单缝/束流估算按 $\hbar$ 或 $h$ 均可，写明所用的估算式即给满分！）

与之成对的还有**能量–时间不确定关系**：

$$
\Delta E \cdot \Delta t \ge \frac{\hbar}{2} \qquad (\text{数量级估算常用 } \Delta E \cdot \tau \approx \hbar \text{ 或 } h)
$$

它最经典的物理场景是**原子激发态能级自然宽度与平均寿命**：原子基态稳定不衰变（$\tau \to \infty \implies \Delta E = 0$，基态能级是一条极细的线）；而激发态粒子平均只能存活极短的寿命 $\tau \sim 10^{-8}\,\mathrm{s}$ 就会自发跃迁，因此激发态能级本身就带有内禀宽度 $\Delta E \approx \frac{\hbar}{\tau}$（或 $\frac{h}{\tau}$），导致跃迁发出的光谱线即使在绝对零度无多普勒热展宽时也有固有谱线宽度 $\Delta\lambda$！

**思考与小练 2（2024 秋期末计算第 3 题 10 分原题）**：一束纵向动量为 $\bar{p}$ 的平行原子射线，垂直通过一个缝宽 $a$ 可以自由调节的狭缝 $S$；在与狭缝相距为 $D$ 处平行放置一块接收屏 $C$。试根据不确定关系式，求狭缝宽度 $a$ 调节到多大时，接收屏 $C$ 上的原子束总痕迹宽度 $b$ 可达到最小值？并求出该最小痕迹宽度 $b_{\min}$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：这是一道物理思想极漂亮的极值压轴题！如果狭缝 $a$ 开得太大，几何直投过去的影子宽度 $a$ 本身就很宽；如果把狭缝 $a$ 捏得太窄，由不确定关系引发的横向动量衍射发散宽度 $\Delta_{\text{衍}} \propto \frac{1}{a}$ 又会急剧膨胀！总宽度 $b(a) = a + \Delta_{\text{衍}}(a)$ 刚好是中学最熟悉的对勾均值不等式 $a + \frac{K}{a} \ge 2\sqrt{K}$！

**完整解答**：原子通过宽为 $a$ 的狭缝时，横向位置不确定量为 $\Delta x \approx a$。由海森堡不确定关系估算式 $\Delta x \cdot \Delta p_x \approx \hbar$（注：参考答案采用 $\hbar$ 估算），原子获得横向动量不确定量：

$$
\Delta p_x \approx \frac{\hbar}{a}
$$

原子束以纵向动量 $\bar{p}$ 飞越距离 $D$ 到达接收屏（小角度发散半角 $\theta \approx \frac{\Delta p_x}{\bar{p}}$），在屏上向两侧各展宽 $D\frac{\Delta p_x}{\bar{p}}$，衍射造成的总横向展宽为：

$$
\Delta_{\text{衍}} \approx 2 D \frac{\Delta p_x}{\bar{p}} = \frac{2 D \hbar}{a \bar{p}}
$$

计入狭缝本身的几何投影宽度 $a$，接收屏上痕迹的总宽度为：

$$
b(a) = a + \frac{2 D \hbar}{a \bar{p}}
$$

对 $a$ 求导令 $\frac{\mathrm{d}b}{\mathrm{d}a} = 1 - \frac{2D\hbar}{a^2 \bar{p}} = 0$（或直接用均值不等式，当且仅当几何宽等于衍射展宽 $a = \frac{2D\hbar}{a\bar{p}}$ 时取极小值），解得最佳狭缝宽度与最小痕迹宽度：

$$
a = \sqrt{\frac{2 D \hbar}{\bar{p}}}, \qquad b_{\min} = 2\sqrt{\frac{2 D \hbar}{\bar{p}}}
$$

（注：若不确定关系采用 $\Delta x \Delta p_x \approx \frac{\hbar}{2}$ 或 $\approx h$，结果同构仅根号内常数相应变为 $\frac{D\hbar}{\bar{p}}$ 或 $\frac{2Dh}{\bar{p}}$，推导逻辑完全一致。）

**易错提醒**：别忘了屏上双侧发散要乘 **$2$**（向 $+x$ 和 $-x$ 两边各偏转 $\Delta p_x / \bar{p}$），且总痕迹宽度是“原缝宽 $a$ $+$ 衍射展宽”，否则没法求极小值！

</details>

**思考与小练 3（2024 秋量子作业 3.5 & 3.8 组合）**：（1）一电子运动速度高达 $v = 1.8\times 10^8\,\mathrm{m/s}$，若其动量可在相对不确定度 $\frac{\Delta p}{p} = 0.1\%$（千分之一）的范围内测定，考虑相对论效应，求此刻电子位置不确定量 $\Delta x$ 的量级下限。（2）原子中电子从某激发态跃迁到基态时发出中心波长 $\lambda = 400.0\,\mathrm{nm}$ 的紫光谱线，因激发态寿命有限，测得该谱线的自然宽度为 $\Delta\lambda = 1.0\times 10^{-5}\,\mathrm{nm}$（即 $1.0\times 10^{-4}\,\mathrm{\mathring{A}}$），估算该激发态的平均寿命 $\tau$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第（1）问 $v = 1.8\times 10^8\,\mathrm{m/s} = 0.6c$，相对论因子 $\sqrt{1 - \beta^2} = \sqrt{1 - 0.36} = 0.8$ 刚好是勾三股四弦五整小数，必须用相对论动量 $p = \frac{m_0 v}{\sqrt{1-\beta^2}}$！第（2）问对 $E = \frac{hc}{\lambda}$ 两边取微分绝对值 $\Delta E = \frac{hc}{\lambda^2}\Delta\lambda$，代入 $\Delta E \cdot \tau \approx \hbar$（或作业答案采用的 $h$）即会发现普朗克常量直接约掉了！

**完整解答**：（1）电子速率比 $\beta = \frac{v}{c} = \frac{1.8\times 10^8}{3.0\times 10^8} = 0.60$，$\sqrt{1 - \beta^2} = 0.80$。相对论动量及动量不确定度为：

$$
p = \frac{m_e v}{\sqrt{1 - \beta^2}} = \frac{9.11\times 10^{-31} \times 1.8\times 10^8}{0.80} \approx 2.05\times 10^{-22}\,\mathrm{kg\cdot m/s}, \qquad \Delta p = 10^{-3} p \approx 2.05\times 10^{-25}\,\mathrm{kg\cdot m/s}
$$

若按量子力学严格下界 $\Delta x \ge \frac{\hbar}{2\Delta p}$：

$$
\Delta x_{\min} = \frac{1.055\times 10^{-34}}{2 \times 2.05\times 10^{-25}} \approx 2.57\times 10^{-10}\,\mathrm{m} \approx 0.26\,\mathrm{nm}
$$

（注：若按北大教材习题解答的数量级估算约定 $\Delta x \ge \frac{h}{\Delta p}$，则数值为 $\frac{6.626\times 10^{-34}}{2.05\times 10^{-25}} \approx 3.2\,\mathrm{nm} = 32\,\mathrm{\mathring{A}}$。）

（2）光子能量 $E = \frac{hc}{\lambda}$，两边微分取绝对值建立能级宽度 $\Delta E$ 与波长宽度 $\Delta\lambda$ 的关系：

$$
\Delta E = \left\lvert -\frac{h c}{\lambda^2}\Delta\lambda \right\rvert = \frac{h c \,\Delta\lambda}{\lambda^2}
$$

基态宽度为零，故谱线宽度完全来自该激发态能级宽度 $\Delta E$。若按教材习题估算式 $\tau \approx \frac{h}{\Delta E}$（$h$ 恰好上下约去，其实就是光走过一个相干波列长度 $\frac{\lambda^2}{\Delta\lambda}$ 的发光持续时间！）：

$$
\tau \approx \frac{h}{\Delta E} = \frac{\lambda^2}{c \,\Delta\lambda} = \frac{(4.00\times 10^{-7})^2}{3.00\times 10^8 \times 1.0\times 10^{-14}} \approx 5.3\times 10^{-8}\,\mathrm{s}
$$

（若采用 $\Delta E \cdot \tau \approx \frac{\hbar}{2}$ 或 $\hbar$，则除以 $4\pi$ 或 $2\pi$ 得 $\tau \sim 4.2\times 10^{-9}\,\mathrm{s}$ 至 $8.5\times 10^{-9}\,\mathrm{s}$，均在 $10^{-8}\,\mathrm{s}$ 原子自发辐射典型寿命量级。）

**易错提醒**：看清第（2）问里 $\frac{\lambda^2}{c\,\Delta\lambda}$ 跟第 12 讲光学相干时间 $\tau_c = \frac{L_c}{c} = \frac{\lambda^2}{c\,\Delta\lambda}$ 长得一模一样！原子一次跃迁发光的寿命有多长，发出的光波列相干时间就有多长——波动光学与量子力学在这里彻底贯通了！

</details>
