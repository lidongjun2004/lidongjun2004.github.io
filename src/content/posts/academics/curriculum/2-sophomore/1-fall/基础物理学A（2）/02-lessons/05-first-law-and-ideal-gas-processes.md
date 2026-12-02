---
title: "第 5 讲：热力学第一定律与理想气体过程"
description: "统一功与热的正负号记账规则，完整推导绝热泊松方程与多方过程摩尔热容万能公式，掌握等体、等压、等温、绝热与任意准静态过程的标准计算步骤。"
date: 2026-08-27
updated: 2026-12-02
---

前四讲我们盯着容器内部，搞清了平衡态理想气体的内能 $U = \nu\frac{i}{2}RT$ 只取决于温度。现在我们要让系统动起来：给气缸加热、推动活塞膨胀或者压缩。在这个过程中，吸收的热量去了哪里？对外做了多少功？压强和体积沿着什么轨迹变化？

热力学第一定律就是热学过程的能量总账本。这一章公式虽多，但考场上出错往往不是因为微积分不会算，而是栽在**状态量与过程量混淆**和**功的正负号记反**上。先把这两条铁律立稳，后面所有过程方程都能顺藤摸瓜推出来。

## 准静态体积功、传热与第一定律符号约定

系统与外界交换能量只有两条途径：**做功**与**传热**。两者的宏观效果虽然都能改变系统的内能，但微观本质截然不同：做功是通过宏观物体的有规则位移（如活塞移动）与系统内分子的无规则热运动发生能量转换；传热则是依靠系统内外温差，直接通过分子无规则热运动的碰撞把能量传递过去。

设气缸横截面积为 $S$，内部气体处于压强为 $p$ 的准静态，推动无摩擦活塞向外移动微小距离 $\mathrm{d}x$。气体对外界施加推力 $F = pS$，系统对外界所做的元功为：

$$
\delta A = F\,\mathrm{d}x = p S\,\mathrm{d}x = p\,\mathrm{d}V
$$

若系统从初态体积 $V_1$ 经准静态过程变化到末态体积 $V_2$，**系统对外界做的总功**为：

$$
A = \int_{V_1}^{V_2} p\,\mathrm{d}V
$$

在 $p\text{-}V$ 图上，$A$ 的几何意义非常直观：**过程曲线正下方到 $V$ 轴所围成的有向面积**。体积膨胀（$V_2 > V_1$）时面积取正，$A > 0$（系统对外做正功）；体积压缩（$V_2 < V_1$）时面积取负，$A < 0$（即外界对系统做正功 $\lvert A\rvert$）。

注意微分符号的写法：内能 $U$ 是状态量（态函数），初末状态一旦给定，$\Delta U = U_2 - U_1$ 就唯一确定，与中间走哪条路径无关，微元记作精确全微分 $\mathrm{d}U$；而功 $A$ 和热量 $Q$ 都是**过程量**，同样的初末点在 $p\text{-}V$ 图上连直线的面积与连弧线的面积显然不同，不能写“系统含有多少功或热量”，微元专门记作 $\delta A$ 和 $\delta Q$。

**热力学第一定律**（能量守恒定律）：系统从外界吸收的热量 $Q$，一部分用来增加自身的内能 $\Delta U$，另一部分用来对外界做功 $A$：

$$
Q = \Delta U + A, \qquad \delta Q = \mathrm{d}U + \delta A
$$

统一明确本讲义（与北航期末试卷一致）的正负号规则：

- $Q > 0$ 表示系统从外界**吸热**，$Q < 0$ 表示系统向外界**放热**；
- $\Delta U > 0$ 表示系统内能增加（对理想气体即升温 $\Delta T > 0$），$\Delta U < 0$ 表示内能减少；
- $A > 0$ 表示系统**对外做正功**（膨胀），$A < 0$ 表示外界对系统做正功（压缩）。

补充对照：北大《热学》教材与部分课堂笔记喜欢定义“外界对系统做功 $W = -A = -\int p\,\mathrm{d}V$”，于是把第一定律写成 $W + Q = \Delta U$。两套记法完全等价，只是 $W = -A$ 差一个负号；做题时认准一套（推荐固定用 $Q = \Delta U + A$，膨胀为正、曲线下面积即 $A$）到底，绝不在半途混换。

## 摩尔热容、迈耶公式与焓

给 $1\,\mathrm{mol}$ 物质升温 $1\,\mathrm{K}$ 需要吸收多少热量？在液体和固体里体积变化极小，比热容近似是个常数；但在气体里，如果不限定过程，这个问题根本没有唯一答案——一边升温一边让气体大幅膨胀对外做功，需要的热量自然比锁死体积升温多得多。

对任意准静态过程，定义**摩尔热容** $C_m = \frac{1}{\nu}\frac{\delta Q}{\mathrm{d}T}$（单位 $\mathrm{J/(mol\cdot K)}$；若乘上摩尔数 $\nu$ 则为系统热容 $C = \nu C_m$，若按单位质量算则是比热容 $c = C_m / M_{\mathrm{mol}}$）。最核心的是定容与定压两个基准热容：

**（1）定容摩尔热容 $C_{V,m}$**（常简记为 $C_V$）：锁死体积 $\mathrm{d}V = 0$，不做体积功 $\delta A = 0$，吸收的热量全部变成内能增量 $(\delta Q)_V = \mathrm{d}U = \nu\frac{i}{2}R\,\mathrm{d}T$，故：

$$
C_{V,m} = \frac{1}{\nu}\left(\frac{\delta Q}{\mathrm{d}T}\right)_V = \frac{1}{\nu}\frac{\mathrm{d}U}{\mathrm{d}T} = \frac{i}{2}R
$$

反过来，因为理想气体的内能只与温度有关，所以**无论理想气体经历什么过程（哪怕是等压、绝热甚至非准静态过程），只要初末温差是 $\Delta T$，内能增量永远等于**：

$$
\Delta U = \nu C_{V,m} \Delta T = \nu \frac{i}{2} R \Delta T
$$

**（2）定压摩尔热容 $C_{p,m}$**（常简记为 $C_p$）：保持压强 $p$ 不变，对状态方程 $pV = \nu RT$ 两边微分得 $p\,\mathrm{d}V = \nu R\,\mathrm{d}T$。这说明 $1\,\mathrm{mol}$ 理想气体等压升温 $1\,\mathrm{K}$ 时，除了内能增加 $C_{V,m}$ 外，还必须额外对外膨胀做功 $R$！代入 $(\delta Q)_p = \mathrm{d}U + p\,\mathrm{d}V = \nu(C_{V,m} + R)\,\mathrm{d}T$，立刻得到**迈耶公式**与**比热容比（绝热指数）$\gamma$**：

$$
C_{p,m} - C_{V,m} = R = \left(\frac{i}{2} + 1\right)R - \frac{i}{2}R, \qquad \gamma = \frac{C_{p,m}}{C_{V,m}} = \frac{i + 2}{i} = 1 + \frac{2}{i}
$$

顺手可由 $\gamma$ 反解出热容（当题目不给自由度 $i$ 只给 $\gamma$ 时极好用）：$C_{V,m} = \frac{R}{\gamma - 1}$，$C_{p,m} = \frac{\gamma R}{\gamma - 1}$。熟记三类刚性分子的 $\gamma$ 值：单原子（$i=3$）$\gamma = \frac{5}{3} \approx 1.67$；刚性双原子（$i=5$）$\gamma = \frac{7}{5} = 1.40$；刚性多原子（$i=6$）$\gamma = \frac{8}{6} \approx 1.33$。

此外，工程热力学常引入组合态函数**焓** $H = U + pV$。在等压过程（$\mathrm{d}p = 0$）中，$\mathrm{d}H = \mathrm{d}U + p\,\mathrm{d}V + V\,\mathrm{d}p = (\delta Q)_p$，即**等压过程吸收的热量恰好等于态函数焓的增量** $Q_p = \Delta H$。

## 理想气体的四个典型准静态过程

![理想气体等温线、绝热线与循环功](/images/academics/basic-physics-a2/pv-processes.svg)

把等体（定容）、等压、等温和准静态绝热四个基本过程放在同一张对照表里，每一项都能口算核验：

| 过程名称 | 过程特征与过程方程 | 内能增量 $\Delta U$ | 对外做功 $A = \int p\,\mathrm{d}V$ | 吸收热量 $Q = \Delta U + A$ |
| --- | --- | --- | --- | --- |
| **等体过程** | $V = \text{常量}$，$\frac{p}{T} = C$ | $\nu C_{V,m}(T_2 - T_1) = \frac{i}{2}V(p_2 - p_1)$ | $0$ | $\Delta U = \nu C_{V,m}(T_2 - T_1)$ |
| **等压过程** | $p = \text{常量}$，$\frac{V}{T} = C$ | $\nu C_{V,m}(T_2 - T_1)$ | $p(V_2 - V_1) = \nu R(T_2 - T_1)$ | $\nu C_{p,m}(T_2 - T_1) = \frac{i+2}{2}p(V_2 - V_1)$ |
| **等温过程** | $T = \text{常量}$，$pV = C$ | $0$ | $\nu RT \ln\frac{V_2}{V_1} = \nu RT \ln\frac{p_1}{p_2}$ | $A = \nu RT \ln\frac{V_2}{V_1}$ |
| **绝热过程** | $\delta Q = 0$，$pV^\gamma = C$ | $\nu C_{V,m}(T_2 - T_1)$ | $-\Delta U = \frac{p_1 V_1 - p_2 V_2}{\gamma - 1}$ | $0$ |

这里有两个必须亲手推一遍的核心细节：

### 1. 准静态绝热过程泊松方程的推导与斜率比较

绝热意味着全程与外界无热量交换 $\delta Q = 0$，由第一定律得 $\mathrm{d}U + p\,\mathrm{d}V = 0$，即：

$$
\nu C_{V,m}\,\mathrm{d}T + p\,\mathrm{d}V = 0
$$

同时理想气体在任何准静态平衡点都满足状态方程 $pV = \nu RT$，对其全微分得 $p\,\mathrm{d}V + V\,\mathrm{d}p = \nu R\,\mathrm{d}T$。把 $\nu\,\mathrm{d}T = \frac{p\,\mathrm{d}V + V\,\mathrm{d}p}{R}$ 代入上式消去 $\mathrm{d}T$：

$$
C_{V,m}\frac{p\,\mathrm{d}V + V\,\mathrm{d}p}{R} + p\,\mathrm{d}V = 0 \implies (C_{V,m} + R)p\,\mathrm{d}V + C_{V,m} V\,\mathrm{d}p = 0
$$

利用迈耶公式 $C_{V,m} + R = C_{p,m}$，两边同除以 $C_{V,m} p V$ 并记 $\gamma = C_{p,m}/C_{V,m}$，立刻分离变量：

$$
\gamma \frac{\mathrm{d}V}{V} + \frac{\mathrm{d}p}{p} = 0 \implies \ln(p V^\gamma) = \text{常量}
$$

再结合 $pV = \nu RT$ 两两消元，就得到**准静态绝热泊松三方程**：

$$
p V^\gamma = C_1, \qquad T V^{\gamma - 1} = C_2, \qquad p^{\gamma - 1} T^{-\gamma} = C_3
$$

注意泊松方程的**两个严苛前提**：必须是**理想气体**，且必须是**准静态绝热过程**（若向真空绝热自由膨胀，$Q=0$ 且 $A=0$，$\Delta U=0$，初末温度不变 $p_1V_1 = p_2V_2$，绝不能套 $pV^\gamma = C$！）。

在 $p\text{-}V$ 图上，设等温线 $pV = C$ 与绝热线 $pV^\gamma = C'$ 相交于同一点 $(p, V)$。分别对 $V$ 求导看切线斜率：

$$
\left(\frac{\mathrm{d}p}{\mathrm{d}V}\right)_T = -\frac{p}{V}, \qquad \left(\frac{\mathrm{d}p}{\mathrm{d}V}\right)_S = -\gamma \frac{p}{V}
$$

因为 $\gamma = 1 + 2/i > 1$，所以在任意交点处，**绝热线比等温线更陡**！物理原因很清楚：等温膨胀时，体积增大导致压强下降；而绝热膨胀不仅体积增大，对外做功消耗自身内能还导致温度 $T$ 下降，双重打击之下压强自然跌得更猛。

**思考与小练 1（2022 秋期末选择第 2 题原题）**：一定质量的理想气体经历准静态绝热过程，若以压强 $p$ 为横坐标、气体质量密度 $\rho$ 为纵坐标画图像，曲线应当呈现怎样的单调性与凹凸性（斜率递增还是递减）？（提示：用 $\rho = M/V$ 代入泊松方程，检查幂指数 $1/\gamma$ 与 $1$ 的大小。）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：质量 $M$ 一定时，气体体积 $V = M/\rho \propto \rho^{-1}$。代入 $pV^\gamma = C$ 即可直接写出 $\rho(p)$ 的函数式，求一阶导和二阶导定形状。

**完整解答**：由 $pV^\gamma = C$ 及 $V = M/\rho$，得：

$$
p \left(\frac{M}{\rho}\right)^\gamma = C \implies \rho = K p^{1/\gamma}
$$

其中 $K > 0$ 为常量。因为理想气体 $\gamma > 1$，所以幂指数满足 $0 < \frac{1}{\gamma} < 1$（类似根号函数 $y = \sqrt{x}$）。对 $p$ 求导：

$$
\frac{\mathrm{d}\rho}{\mathrm{d}p} = \frac{K}{\gamma} p^{\frac{1}{\gamma} - 1} > 0, \qquad \frac{\mathrm{d}^2 \rho}{\mathrm{d}p^2} = \frac{K}{\gamma}\left(\frac{1}{\gamma} - 1\right) p^{\frac{1}{\gamma} - 2} < 0
$$

因此，$\rho$ 随 $p$ 从原点出发**单调递增，且切线斜率随 $p$ 增大而递减（曲线向 $p$ 轴一侧弯曲，即上凸/下凹，形如抛物线右半支 $y = x^{0.6}$）**。若换成等温过程（$\gamma \to 1$），$\rho = \frac{M_{\mathrm{mol}}}{RT}p$ 则是过原点的斜直线。

**易错提醒**：看清题目谁做横轴谁做纵轴！若以 $\rho$ 为横轴、$p$ 为纵轴，则 $p \propto \rho^\gamma$（$\gamma > 1$），斜率随 $\rho$ 递增；而本题以 $p$ 为横轴、$\rho$ 为纵轴，$\rho \propto p^{1/\gamma}$，斜率随 $p$ 递减。

</details>

## 多方过程与摩尔热容万能公式

实际工程中的压缩或膨胀既很难做到完全绝热，也很难做到完全恒温，往往介于两者之间，过程方程统一满足**多方过程**：

$$
p V^n = C \quad (n \text{ 为常数，称为多方指数})
$$

它像一把万能钥匙，把前四个过程全部收编为特例：$n = 0$ 为等压过程（$p=C$）；$n = 1$ 为等温过程（$pV=C$）；$n = \gamma$ 为准静态绝热过程（$pV^\gamma = C$）；$n \to \infty$（两边开 $n$ 次方得 $p^{1/n}V = C'$，令 $n \to \infty$ 即 $V = C'$）为等体过程。

当 $n \neq 1$ 时，直接积分计算多方过程对外做的功（与绝热功推导完全同构，把 $\gamma$ 换成 $n$ 即可）：

$$
A = \int_{V_1}^{V_2} C V^{-n}\,\mathrm{d}V = \frac{C V_2^{1-n} - C V_1^{1-n}}{1 - n} = \frac{p_1 V_1 - p_2 V_2}{n - 1} = \frac{\nu R(T_1 - T_2)}{n - 1}
$$

把这个功代入第一定律 $Q = \Delta U + A = \nu C_{V,m}(T_2 - T_1) + \frac{\nu R(T_2 - T_1)}{1 - n}$，两边除以 $\nu(T_2 - T_1)$，就得到了秒杀热学压轴计算题与热容比较题的**多方摩尔热容万能公式**：

$$
C_n = C_{V,m} + \frac{R}{1 - n}
$$

检验一下四个特例：$n=0$ 得 $C_0 = C_{V,m} + R = C_{p,m}$；$n \to \infty$ 得 $C_\infty = C_{V,m}$；$n=1$（等温，$\mathrm{d}T=0$ 而 $\delta Q \neq 0$）得 $C_1 \to \infty$；$n=\gamma$ 代入 $R/(\gamma-1)=C_{V,m}$ 得 $C_\gamma = 0$（绝热不吸热）。更有意思的是，当 **$1 < n < \gamma$**（曲线斜率介于等温线和绝热线之间）时，$\frac{R}{1-n} < -C_{V,m}$，会出现**负摩尔热容 $C_n < 0$**——即气体膨胀对外做功太多，外界补给的一点热量不够抵消做功消耗，结果系统一边吸热（$Q>0$）一边反而降温（$\Delta T < 0$）！

**思考与小练 2（2022 秋期末计算第 1(2) 题原题）**：$1\,\mathrm{mol}$ 单原子理想气体，从初态 $(p_0, V_0)$ 经过一个准静态过程压缩到终态 $(8p_0, \frac{1}{4}V_0)$。已知在全过程的每一小步中，气体对外做功 $\delta A$ 与吸收热量 $\delta Q$ 之比恒为 $\frac{\delta A}{\delta Q} = 4$。求此准静态过程的过程方程，并验证终态点确实落在该方程曲线上。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：两种解法任选其一——方法一（多方公式秒杀法）：$\delta A / \delta Q = 4$ 意味着摩尔热容 $C_n$ 为常数，属于多方过程，直接由 $\frac{\delta A}{\delta Q} = \frac{\delta Q - \mathrm{d}U}{\delta Q} = 1 - \frac{C_{V,m}}{C_n} = 4$ 算出 $C_n$ 再反解 $n$；方法二（微分方程标准法）：把 $\delta Q = \frac{1}{4}\delta A$ 代入 $\mathrm{d}U = \delta Q - \delta A$，联立 $pV = RT$ 分离变量积分。考场写大题推荐写清方法二，用方法一秒验结果！

**完整解答**：**标准微分解法**：单原子理想气体 $\nu = 1\,\mathrm{mol}$，$C_{V,m} = \frac{3}{2}R$，$\mathrm{d}U = \frac{3}{2}R\,\mathrm{d}T$。
由题意 $\delta Q = \frac{1}{4}\delta A$，代入热力学第一定律 $\mathrm{d}U = \delta Q - \delta A$：

$$
\frac{3}{2}R\,\mathrm{d}T = \frac{1}{4}\delta A - \delta A = -\frac{3}{4}\delta A = -\frac{3}{4}p\,\mathrm{d}V
$$

两边约去 $\frac{3}{2}$，并代入理想气体状态方程 $p = \frac{RT}{V}$：

$$
R\,\mathrm{d}T = -\frac{1}{2}\frac{RT}{V}\,\mathrm{d}V \implies \frac{\mathrm{d}T}{T} + \frac{1}{2}\frac{\mathrm{d}V}{V} = 0
$$

两边积分得 $T V^{1/2} = \text{常量}$。再用 $T = \frac{pV}{R}$ 消去 $T$，得到 $p\text{-}V$ 过程方程：

$$
p V^{3/2} = \text{常量} = p_0 V_0^{3/2}
$$

**用多方热容公式口算验算**：$1 - \frac{C_{V,m}}{C_n} = 4 \implies C_n = -\frac{1}{3}C_{V,m} = -\frac{1}{2}R$。代入 $C_n = \frac{3}{2}R + \frac{R}{1-n} = -\frac{1}{2}R$，得 $\frac{1}{1-n} = -2 \implies n = \frac{3}{2}$，完全吻合！再把终态 $(8p_0, \frac{1}{4}V_0)$ 代入检验：$8p_0 \cdot \left(\frac{1}{4}V_0\right)^{3/2} = 8p_0 \cdot \frac{1}{8}V_0^{3/2} = p_0 V_0^{3/2}$，终态分毫不差落在该多方曲线上。

**易错提醒**：审清题干给的是“对外做功 $\delta A$ 与吸热 $\delta Q$ 之比”还是“内能增量 $\mathrm{d}U$ 与吸热 $\delta Q$ 之比”，列完第一行先看压缩（$\mathrm{d}V < 0$）时温度是升是降，与终态 $T_2 = \frac{8p_0 \cdot V_0/4}{R} = 2T_1$ 是否一致。

</details>

**思考与小练 3（2024 秋作业 4.1 拓展）**：$\nu\,\mathrm{mol}$ 刚性双原子理想气体经历过原点的直线膨胀过程 $p = k V$（$k > 0$ 为常数），体积从 $V_1$ 膨胀至 $V_2 = 2V_1$。求该过程中：（1）气体对外做的功 $A$、内能增量 $\Delta U$ 与吸收的热量 $Q$（用 $k, V_1$ 表示）；（2）该直线过程的摩尔热容 $C_m$ 是否为常量？若是，求出其数值（用 $R$ 表示）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：$p = kV$ 即 $pV^{-1} = k$，本质上就是多方指数 $n = -1$ 的多方过程！在 $p\text{-}V$ 图上功等于梯形面积（或直接积分 $\int kV\,\mathrm{d}V$），内能增量直接套 $\Delta U = \frac{i}{2}(p_2 V_2 - p_1 V_1)$ 省去中间算温度。

**完整解答**：（1）初态压强 $p_1 = kV_1$，末态体积 $V_2 = 2V_1$、末态压强 $p_2 = 2kV_1$。
气体对外做功等于曲线下直角梯形面积（或积分）：

$$
A = \int_{V_1}^{2V_1} kV\,\mathrm{d}V = \frac{1}{2}k\left[(2V_1)^2 - V_1^2\right] = \frac{3}{2} k V_1^2
$$

刚性双原子分子 $i = 5$，利用 $pV = \nu RT$，内能增量为：

$$
\Delta U = \frac{5}{2}\nu R(T_2 - T_1) = \frac{5}{2}(p_2 V_2 - p_1 V_1) = \frac{5}{2}\left(4kV_1^2 - kV_1^2\right) = \frac{15}{2} k V_1^2
$$

由热力学第一定律，吸收的热量为：

$$
Q = \Delta U + A = \frac{15}{2} k V_1^2 + \frac{3}{2} k V_1^2 = 9 k V_1^2
$$

（2）因为 $p = kV \iff pV^{-1} = k$ 是多方指数 $n = -1$ 的多方过程，摩尔热容恒为常量！代入多方热容公式（$C_{V,m} = \frac{5}{2}R$，$n = -1$）：

$$
C_m = C_{V,m} + \frac{R}{1 - (-1)} = \frac{5}{2}R + \frac{1}{2}R = 3R
$$

（也可直接验证：$\nu R\Delta T = p_2V_2 - p_1V_1 = 3kV_1^2$，故 $C_m = \frac{Q}{\nu\Delta T} = \frac{9kV_1^2}{3kV_1^2 / R} = 3R$。）

**易错提醒**：注意只有**过原点的直线 $p = kV$** 才是 $n=-1$、摩尔热容恒为常数的多方过程；如果是不经过原点的斜直线 $p = a - bV$，摩尔热容随位置变化，甚至会在中途发生吸热变放热的转折！这正是下一讲循环过程热机效率题的最大陷阱。

</details>
