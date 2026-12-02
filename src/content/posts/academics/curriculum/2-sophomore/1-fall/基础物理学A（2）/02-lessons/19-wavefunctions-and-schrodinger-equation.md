---
title: "第 19 讲：波函数、概率幅与薛定谔方程"
description: "吃透波函数的概率密度解释、三条标准条件与归一化积分计算，理解量子态叠加干涉机制，打通从自由粒子物质波到含时与定态薛定谔方程的建立逻辑。"
date: 2026-08-27
updated: 2026-12-02
---

既然微观粒子不再有经典的确定轨迹 $x(t)$，牛顿第二定律 $F = ma$ 在原子尺度彻底退场，那我们拿什么数学对象来完整描写一颗电子在空间和时间里的状态？这个数学对象又是按什么动力学方程随时间演化的？

1926 年，奥地利物理学家薛定谔给出了完整答案：用复数**波函数 $\Psi(\boldsymbol{r}, t)$** 描写微观粒子的量子态，用**薛定谔方程**取代牛顿第二定律支配它的演化。这一讲为你搭好进入量子力学定态计算的基石。

## 波函数的统计解释、标准条件与归一化计算

在量子力学中，微观粒子在时刻 $t$ 的状态由复值函数 $\Psi(\boldsymbol{r}, t) = \Psi(x, y, z, t)$ 完全描述，称为**波函数**（又称**概率幅**）。

注意：波函数 $\Psi$ 本身往往带有虚数单位 $i$，**不是可直接测量的物理量**。它的物理意义由玻恩统计解释给出：$t$ 时刻在空间点 $\boldsymbol{r}$ 处的体积元 $\mathrm{d}\tau = \mathrm{d}x\,\mathrm{d}y\,\mathrm{d}z$ 内发现该粒子的概率 $\mathrm{d}W$，正比于波函数在该处**模的平方 $\lvert\Psi(\boldsymbol{r}, t)\rvert^2 = \Psi^*(\boldsymbol{r}, t)\Psi(\boldsymbol{r}, t)$**：

$$
\mathrm{d}W = \lvert\Psi(\boldsymbol{r}, t)\rvert^2 \,\mathrm{d}\tau, \qquad w(\boldsymbol{r}, t) = \frac{\mathrm{d}W}{\mathrm{d}\tau} = \lvert\Psi(\boldsymbol{r}, t)\rvert^2
$$

其中 $w(\boldsymbol{r}, t) = \lvert\Psi(\boldsymbol{r}, t)\rvert^2$ 称为**概率密度**（单位体积内发现粒子的概率；若是一维运动 $\Psi(x, t)$，则 $\lvert\Psi(x, t)\rvert^2$ 为线概率密度，单位长度内发现粒子的概率，量纲为 $\mathrm{m^{-1}}$！）。因此，在一维有限区间 $[x_1, x_2]$ 内找到这颗粒子的概率为：

$$
P_{[x_1, x_2]} = \int_{x_1}^{x_2} \lvert\Psi(x, t)\rvert^2 \,\mathrm{d}x
$$

### 波函数的三个标准条件与归一化铁律

正因为 $\lvert\Psi\rvert^2$ 代表客观物理世界里的概率密度，并非随便写一个数学函数都有资格充当波函数。合法的物理波函数必须在全空间满足**三个标准条件**：

1. **单值性**：空间每一点在同一时刻只能有唯一确定的发现概率，故 $\Psi$ 必须是空间坐标的单值函数；
2. **有限性**：概率密度不能发散到无穷大，故 $\Psi$ 在全空间处处有限；
3. **连续性**：概率密度不会无缘无故发生断裂跳变，故 **$\Psi$ 在全空间处处连续**；不仅如此，只要势能 $U(x)$ 是有限跃变（没有出现 $\pm\infty$ 刚性墙壁），波函数的一阶空间导数 **$\frac{\partial\Psi}{\partial x}$ 也必须连续**！（下一讲一维无限深势阱因为墙壁处 $U \to \infty$，所以墙壁处只要求 $\psi$ 连续等于零，一阶导数发生了折角突变；而有限深势阱和方势垒在界面处 $\psi$ 和 $\psi'$ 都必须光滑连续拼接。）

此外，只要这颗粒子客观存在且没有湮灭消失，翻遍整个宇宙全空间找到它的总概率必定等于 $100\%$，这就是必考计算的**归一化条件**：

$$
\int_{\text{全空间}} \lvert\Psi(\boldsymbol{r}, t)\rvert^2 \,\mathrm{d}\tau = 1 \qquad \left(\text{一维：}\int_{-\infty}^{+\infty} \lvert\Psi(x, t)\rvert^2 \,\mathrm{d}x = 1\right)
$$

如果解微分方程得到的原始函数 $\tilde{\psi}(x)$ 积分出来不等于 $1$，而是某个有限正数 $I_0 = \int_{-\infty}^{+\infty} \lvert\tilde{\psi}(x)\rvert^2\,\mathrm{d}x > 0$，我们只需给它乘上一个归一化常数 $C = \frac{1}{\sqrt{I_0}}$（可差任意模为 $1$ 的常数相因子 $e^{i\alpha}$，通常取正实数），新波函数 $\psi(x) = C\tilde{\psi}(x)$ 就完成了归一化！

**思考与小练 1（课件考试说明复习题 11 原题 & 分段波函数综合）**：（1）一维微观粒子的未归一化高斯型波函数为 $f(x) = \exp\left(-\frac{\alpha^2 x^2}{2}\right)$（$-\infty < x < +\infty$，$\alpha > 0$ 为实常数，已知高斯积分公式 $\int_{-\infty}^{+\infty} e^{-u^2}\,\mathrm{d}u = \sqrt{\pi}$），求归一化后的波函数 $\psi(x)$。（2）若另一粒子的波函数在区间 $0 \le x \le a$ 内为线性函数 $\psi(x) = C x$，在区间外恒为 $0$，求正实归一化常数 $C$，并计算在右半区间 $\left[\frac{a}{2}, a\right]$ 内发现该粒子的概率。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：头号防坑警告——归一化积分积的是**模的平方 $\lvert\psi(x)\rvert^2$**，绝不是 $\psi(x)$ 本身！第（1）问把指数平方后 $-\frac{\alpha^2 x^2}{2} \times 2 = -\alpha^2 x^2$ 刚好凑成标准高斯积分；第（2）问必须把 $C x$ 先平方成 $C^2 x^2$ 再积分，千万别按三角形面积 $\int Cx\,\mathrm{d}x$ 算！

**完整解答**：（1）设归一化波函数为 $\psi(x) = C \exp\left(-\frac{\alpha^2 x^2}{2}\right)$（取 $C > 0$）。代入全空间归一化条件：

$$
\int_{-\infty}^{+\infty} \lvert\psi(x)\rvert^2 \,\mathrm{d}x = C^2 \int_{-\infty}^{+\infty} e^{-\alpha^2 x^2}\,\mathrm{d}x = 1
$$

令 $u = \alpha x$，则 $\mathrm{d}x = \frac{\mathrm{d}u}{\alpha}$，积分化为：

$$
\frac{C^2}{\alpha} \int_{-\infty}^{+\infty} e^{-u^2}\,\mathrm{d}u = \frac{C^2 \sqrt{\pi}}{\alpha} = 1 \implies C = \left(\frac{\alpha}{\sqrt{\pi}}\right)^{1/2}
$$

故归一化后的波函数为：

$$
\psi(x) = \left(\frac{\alpha}{\sqrt{\pi}}\right)^{1/2} \exp\left(-\frac{\alpha^2 x^2}{2}\right)
$$

（2）由归一化条件（注意被积函数是 $\lvert C x\rvert^2 = C^2 x^2$！）：

$$
\int_0^a C^2 x^2 \,\mathrm{d}x = C^2 \frac{a^3}{3} = 1 \implies C = \sqrt{\frac{3}{a^3}}
$$

在右半区间 $\left[\frac{a}{2}, a\right]$ 内发现粒子的概率为：

$$
P_{\left[\frac{a}{2}, a\right]} = \int_{a/2}^a \frac{3}{a^3} x^2 \,\mathrm{d}x = \frac{3}{a^3} \cdot \frac{1}{3}\left[a^3 - \left(\frac{a}{2}\right)^3\right] = 1 - \frac{1}{8} = \frac{7}{8} = 87.5\%
$$

**易错提醒**：再看一眼第（2）问的数字对比：如果误对 $\psi$ 积分会算出 $75\%$，正确对 $\lvert\psi\rvert^2 \propto x^2$ 积分则是 $87.5\%$！同时检查量纲：$C = \sqrt{3 / a^3}$ 的单位是 $\mathrm{m^{-3/2}}$，乘以 $x$ 后 $\psi$ 的单位是 $\mathrm{m^{-1/2}}$，平方后 $\lvert\psi\rvert^2$ 恰好是线概率密度单位 $\mathrm{m^{-1}}$，再乘 $\mathrm{d}x$ 无量纲！用量纲一验就能抓出有没有漏平方。

</details>

## 量子态叠加原理：概率幅相加而非概率直接相加

如果单电子双缝实验中，只开缝 1 时电子到达屏某点的波函数为 $\Psi_1$，只开缝 2 时为 $\Psi_2$；当两缝同时打开时，屏上该点的总概率密度为什么不是两个概率简单相加 $\lvert\Psi_1\rvert^2 + \lvert\Psi_2\rvert^2$，而会出现零点暗纹？

这源自量子力学最核心的公理之一——**态叠加原理**：若 $\Psi_1$ 和 $\Psi_2$ 都是微观体系可能处的状态，那么它们的任意线性组合

$$
\Psi = c_1 \Psi_1 + c_2 \Psi_2 \qquad (c_1, c_2 \text{ 为复常数})
$$

也是该体系可能处的一个合法量子态！在叠加态中，**先相加的是复数波函数（概率幅），相加完了再统一取模的平方算概率**：

$$
\lvert\Psi\rvert^2 = \lvert c_1 \Psi_1 + c_2 \Psi_2 \rvert^2 = \lvert c_1 \Psi_1 \rvert^2 + \lvert c_2 \Psi_2 \rvert^2 + c_1^* c_2 \Psi_1^* \Psi_2 + c_1 c_2^* \Psi_1 \Psi_2^*
$$

后面多出来的两项复共轭交叉项就是**量子干涉项**，正是它让单颗电子自己跟自己干涉出了明暗条纹！

当体系处于能量本征态 $\psi_1, \psi_2, \dots$（对应能量本征值 $E_1, E_2, \dots$，且各本征函数彼此正交归一 $\int \psi_m^* \psi_n\,\mathrm{d}\tau = \delta_{mn}$）的叠加态 $\Psi = \sum_n c_n \psi_n e^{-i E_n t / \hbar}$ 时，系数模平方 $\lvert c_n\rvert^2$ 有极清楚的测量意义：若对该态测量粒子能量，测得结果为 $E_n$ 的**概率就是 $\lvert c_n\rvert^2$**（归一化要求 $\sum_n \lvert c_n\rvert^2 = 1$），大量重复测量的**能量期望值（平均值）**为 $\overline{E} = \sum_n \lvert c_n\rvert^2 E_n$。

## 含时薛定谔方程与定态薛定谔方程

薛定谔方程作为微观世界的基本运动定律，无法从经典力学“推导”出来（就像 $F=ma$ 不能从更初等定理证出来一样），但我们可以通过**自由粒子的平面单色物质波**一眼看清它的每一项是怎么对应出来的！

设质量为 $m$ 的自由粒子不受外力（势能 $U = 0$），以确定动量 $p$、确定能量 $E = \frac{p^2}{2m}$ 沿 $+x$ 轴运动。第 10 讲的右行余弦波写成复指数形式就是 $\exp\left[-i(\omega t - kx)\right]$；代入德布罗意关系 $\omega = 2\pi\nu = \frac{2\pi E}{h} = \frac{E}{\hbar}$ 和 $k = \frac{2\pi}{\lambda} = \frac{p}{\hbar}$，得到**一维自由粒子的物质波波函数**：

$$
\Psi(x, t) = A \exp\left[-\frac{i}{\hbar}(E t - p x)\right]
$$

（注意验证：此刻全空间概率密度 $\lvert\Psi(x, t)\rvert^2 = \lvert A\rvert^2 = \text{常量}$，即动量完全确定 $\Delta p_x = 0$ 的自由粒子，在直线上任何位置出现的概率完全均等，$\Delta x \to \infty$，完美契合不确定关系！）

现在分别对时间 $t$ 求一阶偏导、对空间 $x$ 求二阶偏导，看指数上掉下来什么：

$$
\frac{\partial \Psi}{\partial t} = -\frac{i}{\hbar} E \Psi \implies i\hbar \frac{\partial \Psi}{\partial t} = E \Psi
$$

$$
\frac{\partial^2 \Psi}{\partial x^2} = \left(\frac{i p}{\hbar}\right)^2 \Psi = -\frac{p^2}{\hbar^2} \Psi \implies -\frac{\hbar^2}{2m}\frac{\partial^2 \Psi}{\partial x^2} = \frac{p^2}{2m} \Psi
$$

左右对比！在波函数身上做微分运算 **$i\hbar\frac{\partial}{\partial t}$** 刚好提取出总能量 $E$，做运算 **$-\frac{\hbar^2}{2m}\frac{\partial^2}{\partial x^2}$**（三维下为 $-\frac{\hbar^2}{2m}\nabla^2$，其中拉普拉斯算符 $\nabla^2 = \frac{\partial^2}{\partial x^2} + \frac{\partial^2}{\partial y^2} + \frac{\partial^2}{\partial z^2}$）刚好提取出动能 $\frac{p^2}{2m}$！
推广到粒子处在一般外势场 $U(\boldsymbol{r}, t)$ 中，把经典非相对论总能量关系 $E = \frac{p^2}{2m} + U(\boldsymbol{r}, t)$ 两边换成对应的算符作用在 $\Psi(\boldsymbol{r}, t)$ 上，就得到了普遍的**含时薛定谔方程**：

$$
i\hbar \frac{\partial \Psi(\boldsymbol{r}, t)}{\partial t} = -\frac{\hbar^2}{2m}\nabla^2 \Psi(\boldsymbol{r}, t) + U(\boldsymbol{r}, t)\Psi(\boldsymbol{r}, t)
$$

### 分离变量导出定态薛定谔方程

本课程遇到的实际问题（势阱、势垒、谐振子、氢原子库仑场），势能函数**都不显含时间 $t$**，即 $U(\boldsymbol{r}, t) = U(\boldsymbol{r})$。此时用分离变量法试探特解 $\Psi(\boldsymbol{r}, t) = \psi(\boldsymbol{r}) f(t)$，代入含时薛定谔方程并两边同除以 $\psi(\boldsymbol{r}) f(t)$：

$$
i\hbar \frac{1}{f(t)}\frac{\mathrm{d}f(t)}{\mathrm{d}t} = \frac{1}{\psi(\boldsymbol{r})}\left[-\frac{\hbar^2}{2m}\nabla^2 \psi(\boldsymbol{r}) + U(\boldsymbol{r})\psi(\boldsymbol{r})\right] = E
$$

等号左边只含时间 $t$，等号右边只含空间坐标 $\boldsymbol{r}$，两者要想恒相等，必须同时等于同一个与 $t, \boldsymbol{r}$ 均无关的分离常数——系统的确定总能量 **$E$**！
左边一阶常微分方程直接积出时间振荡因子 $f(t) = e^{-\frac{i}{\hbar}E t}$；右边空间函数 $\psi(\boldsymbol{r})$ 则满足重中之重的**定态薛定谔方程**：

$$
-\frac{\hbar^2}{2m}\nabla^2 \psi(\boldsymbol{r}) + U(\boldsymbol{r})\psi(\boldsymbol{r}) = E\psi(\boldsymbol{r})
$$

在一维运动 $U = U(x)$ 下，移项写成解二阶常微分方程最好用的标准式：

$$
\frac{\mathrm{d}^2 \psi(x)}{\mathrm{d}x^2} + \frac{2m}{\hbar^2}\left[E - U(x)\right]\psi(x) = 0
$$

把这种具有确定能量 $E$ 的状态 $\Psi(\boldsymbol{r}, t) = \psi(\boldsymbol{r}) e^{-\frac{i}{\hbar}E t}$ 称为**定态（Stationary State）**。看清定态为什么叫“定”态：求概率密度时，时间复指数因子与其复共轭相乘恒为 $1$：

$$
\lvert\Psi(\boldsymbol{r}, t)\rvert^2 = \psi^*(\boldsymbol{r}) e^{+\frac{i}{\hbar}Et} \cdot \psi(\boldsymbol{r}) e^{-\frac{i}{\hbar}Et} = \lvert\psi(\boldsymbol{r})\rvert^2
$$

**在单一能量定态下，空间各处的概率密度不随时间发生任何改变！**（这也彻底圆上了玻尔当年硬假设“电子处于定态不向外辐射电磁波”的悬案：定态电子云电荷分布 $\rho_e = -e\lvert\psi(\boldsymbol{r})\rvert^2$ 是不随时间变动的静态分布，没有随时间振荡的偶极矩，按电磁理论自然不辐射电磁波！只有处于两个不同能级定态的**叠加态** $c_1\psi_1 e^{-iE_1 t/\hbar} + c_2\psi_2 e^{-iE_2 t/\hbar}$ 时，交叉项才会以差频 $\omega = \frac{\lvert E_2 - E_1\rvert}{\hbar}$ 振荡并辐射出玻尔跃迁光子！）

**思考与小练 2**：设一维自由粒子沿 $+x$ 方向运动，动能为 $E_k = 4.0\,\mathrm{eV}$，粒子质量为电子质量 $m_e = 9.11\times 10^{-31}\,\mathrm{kg}$，在 $x = 0, t = 0$ 处波函数值为实正数 $A$。写出该自由粒子含时波函数 $\Psi(x, t)$ 的具体数值指数表达式（算出角频率 $\omega = E/\hbar$ 与波数 $k = p/\hbar$ 的数值）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：自由粒子 $U = 0$，总能量 $E = E_k = 4.0 \times 1.602\times 10^{-19}\,\mathrm{J}$，动量 $p = \sqrt{2 m_e E}$，分别除以 $\hbar \approx 1.055\times 10^{-34}\,\mathrm{J\cdot s}$ 即可写出平面波 $\Psi(x, t) = A e^{-i(\omega t - kx)}$。

**完整解答**：将能量化为国际单位：$E = 4.0 \times 1.602\times 10^{-19}\,\mathrm{J} = 6.41\times 10^{-19}\,\mathrm{J}$。
物质波角频率为：

$$
\omega = \frac{E}{\hbar} = \frac{6.41\times 10^{-19}}{1.055\times 10^{-34}} \approx 6.08\times 10^{15}\,\mathrm{rad/s}
$$

动量大小 $p = \sqrt{2 m_e E} = \sqrt{2 \times 9.11\times 10^{-31} \times 6.41\times 10^{-19}} \approx 1.08\times 10^{-24}\,\mathrm{kg\cdot m/s}$，角波数为：

$$
k = \frac{p}{\hbar} = \frac{1.08\times 10^{-24}}{1.055\times 10^{-34}} \approx 1.02\times 10^{10}\,\mathrm{m^{-1}}
$$

故沿 $+x$ 轴运动的含时波函数为：

$$
\Psi(x, t) = A \exp\left[-i\left(6.08\times 10^{15}\,t - 1.02\times 10^{10}\,x\right)\right]
$$

**易错提醒**：量子力学里约定右行物质波的相位写法是 **$\exp\left[-\frac{i}{\hbar}(Et - px)\right] = \exp\left[-i(\omega t - kx)\right]$**（时间项带 $-i\omega t$，空间项带 $+ikx$），这样作用算符 $i\hbar\frac{\partial}{\partial t}$ 和 $-i\hbar\frac{\partial}{\partial x}$ 掉下来的才是正的 $+E$ 和 $+p$！别把外面的负号漏掉或写反。

</details>

**思考与小练 3**：设某势阱中的粒子在 $t = 0$ 时刻处于基态 $\psi_1(x)$（实函数，能量 $E_1$）与第一激发态 $\psi_2(x)$（实函数，能量 $E_2$）的叠加态 $\Psi(x, 0) = C\left[\psi_1(x) + \sqrt{3}\,\psi_2(x)\right]$，其中 $\psi_1, \psi_2$ 已各自正交归一化（即 $\int \psi_1^2\,\mathrm{d}x = \int \psi_2^2\,\mathrm{d}x = 1$，$\int \psi_1\psi_2\,\mathrm{d}x = 0$）。求：（1）正实常数 $C$ 以及测量粒子能量得到 $E_1$ 和 $E_2$ 的概率、能量的统计平均值 $\overline{E}$；（2）写出任意 $t > 0$ 时刻的含时波函数 $\Psi(x, t)$，并判断该叠加态的概率密度 $\lvert\Psi(x, t)\rvert^2$ 是否随时间变化？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：利用正交归一性，交叉积分 $\int \psi_1\psi_2\,\mathrm{d}x = 0$，总模平方积分直接等于系数平方和 $C^2(1 + 3) = 1$！写 $t > 0$ 的含时演化时，千万记住**每个定态必须乘自己的专属时间因子 $e^{-iE_n t / \hbar}$**，不能在最外面括起来只乘一个公因子！

**完整解答**：（1）由归一化条件及 $\psi_1, \psi_2$ 正交归一性：

$$
\int_{-\infty}^{+\infty} \lvert\Psi(x, 0)\rvert^2\,\mathrm{d}x = C^2 \int_{-\infty}^{+\infty} \left(\psi_1^2 + 2\sqrt{3}\psi_1\psi_2 + 3\psi_2^2\right)\mathrm{d}x = C^2(1 + 0 + 3) = 4C^2 = 1 \implies C = \frac{1}{2}
$$

展开系数分别为 $c_1 = \frac{1}{2}$，$c_2 = \frac{\sqrt{3}}{2}$。因此测量能量得到 $E_1$ 的概率为 $P_1 = \lvert c_1\rvert^2 = \frac{1}{4} = 25\%$；得到 $E_2$ 的概率为 $P_2 = \lvert c_2\rvert^2 = \frac{3}{4} = 75\%$；能量的统计平均值为：

$$
\overline{E} = P_1 E_1 + P_2 E_2 = \frac{1}{4}E_1 + \frac{3}{4}E_2
$$

（2）因为 $\psi_1, \psi_2$ 对应不同能量 $E_1 \neq E_2$，各自按自身频率演化，故 $t$ 时刻的含时波函数为：

$$
\Psi(x, t) = \frac{1}{2}\psi_1(x) e^{-\frac{i}{\hbar}E_1 t} + \frac{\sqrt{3}}{2}\psi_2(x) e^{-\frac{i}{\hbar}E_2 t}
$$

取模的平方算概率密度：

$$
\lvert\Psi(x, t)\rvert^2 = \frac{1}{4}\psi_1^2(x) + \frac{3}{4}\psi_2^2(x) + \frac{\sqrt{3}}{2}\psi_1(x)\psi_2(x)\cos\left(\frac{E_2 - E_1}{\hbar}t\right)
$$

由于 $E_2 \neq E_1$，最后一项余弦交叉项以角频率 $\omega_{21} = \frac{E_2 - E_1}{\hbar}$ 不停周期性摆动，故**两个不同能级的叠加态不是定态，其空间概率密度随时间周期性往复振荡**！

**易错提醒**：单一定态概率密度恒定不变；不同能量本征态的线性叠加不再是定态，概率云以能级差对应的玻尔跃迁频率来回晃动！

</details>
