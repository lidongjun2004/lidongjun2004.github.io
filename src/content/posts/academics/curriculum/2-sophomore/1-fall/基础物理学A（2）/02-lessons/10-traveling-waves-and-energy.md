---
title: "第 10 讲：机械波、波函数与能量传播"
description: "从相位延迟推导平面简谐行波方程，练透非原点已知振动与波形图判初相两大题型，揭示行波微元动能与势能同相相等的开放系统本质。"
date: 2026-08-27
updated: 2026-12-02
---

把一根长绳左端握在手里上下抖动，手只是在原地做简谐振动，绳子上的凸起波形却以恒定速度一路向右传到了墙根。注意这里有两个运动必须分清：**介质质点本身并没有顺着波速往前跑**（水面上的浮标只是在原地上下起伏），真正向前传播的是**振动状态（相位）与能量**。

只要既有作振动的**波源**，又有相邻质点间存在弹性相互作用力的**连续介质**，局部振动就会通过弹性力一节拉一节地传递开去，形成**机械波**（质点振动方向垂直于传播方向的叫**横波**，如绳波，依赖剪切形变故只能在固体或表面传播；振动方向平行于传播方向的叫**纵波**，如空气声波，靠疏密容变在固、液、气中皆可传播）。

![行波相位传播与驻波节点](/images/academics/basic-physics-a2/waves-travel-standing.svg)

## 波速、波长、频率与平面简谐行波方程

先把三个基本波参量的“决定权”归属划清，概念选择题常考：

- **频率 $\nu$（或周期 $T = 1/\nu$、角频率 $\omega = 2\pi\nu$）**：完全由**波源**决定，波跨入不同介质时频率保持不变；
- **波速 $u$**：在非色散线性介质中，完全由**介质自身的弹性性质与惯性密度**决定，与波源振幅和频率无关。常见波速公式统一形如 $\sqrt{\text{弹性模量} / \text{惯性密度}}$：拉紧柔绳横波 $u = \sqrt{F / \mu}$（$F$ 为张力，$\mu$ 为线密度）；固体细棒纵波 $u = \sqrt{Y / \rho}$（$Y$ 为杨氏模量）；无限大固体横波 $u = \sqrt{G / \rho}$（$G$ 为切变模量）；理想气体中的声波（声压疏密极快，来不及传热，属于**绝热过程**而非牛顿最早误以为的等温过程！）波速为 $u = \sqrt{\frac{\gamma p}{\rho}} = \sqrt{\frac{\gamma R T}{M_{\mathrm{mol}}}}$；
- **波长 $\lambda$**（同一波线上相邻两个振动状态完全相同、即相位差为 $2\pi$ 的质点间的距离）：由波源和介质共同决定，$\lambda = u T = \frac{u}{\nu}$。为书写紧凑，引入**角波数** $k = \frac{2\pi}{\lambda} = \frac{\omega}{u}$（含义是每单位长度上滞后的相位弧度数）。

现在我们来推导无吸收均匀介质中沿 $x$ 轴传播的**平面简谐行波方程（波函数）**。设坐标原点 $x = 0$ 处质点的振动方程已知为：

$$
y(0, t) = A \cos(\omega t + \varphi_0)
$$

- **（1）若波沿 $+x$ 方向（向右）传播**：位于 $x$ 处的质点，它的振动是由原点处传过来的，路程需要耗费时间 $\Delta t = \frac{x}{u}$。这意味着 **$x$ 处质点在当前 $t$ 时刻的位移，完全照抄原点在更早时刻 $\left(t - \frac{x}{u}\right)$ 的位移**！直接把原点方程里的 $t$ 替换成 $t - \frac{x}{u}$，得到右行波的三种等价标准写法：

$$
y(x, t) = A \cos\left[\omega\left(t - \frac{x}{u}\right) + \varphi_0\right] = A \cos\left[2\pi\left(\frac{t}{T} - \frac{x}{\lambda}\right) + \varphi_0\right] = A \cos(\omega t - kx + \varphi_0)
$$

- **（2）若波沿 $-x$ 方向（向左）传播**：$x$ 处质点比原点**更早**接触到从右边传来的波，它在 $t$ 时刻的状态对应原点在未来时刻 $\left(t + \frac{x}{u}\right)$ 才会出现的状态，故中间符号变为加号：

$$
y(x, t) = A \cos\left[\omega\left(t + \frac{x}{u}\right) + \varphi_0\right] = A \cos(\omega t + kx + \varphi_0)
$$

**考场一秒验正负号法则**：万一题目写成 $y = A\cos(kx - \omega t + \varphi_0)$ 或正弦形式怎么办？盯住余弦里面的整个**相位** $\Phi(x, t)$，波传播就是等相面（$\Phi = \text{常量}$）在移动！对 $\Phi(x, t) = \text{常量}$ 两边对 $t$ 求导：若 $\omega t$ 与 $kx$ **异号**，则 $\frac{\mathrm{d}x}{\mathrm{d}t} = +\frac{\omega}{k} = +u > 0$，必沿 **$+x$ 正向**传播；若 $\omega t$ 与 $kx$ **同号**，则 $\frac{\mathrm{d}x}{\mathrm{d}t} = -u < 0$，必沿 **$-x$ 负向**传播！

还要看清波函数 $y(x,t)$ 是空间 $x$ 与时间 $t$ 的二元函数：

- 若固定某位置 $x = x_1$，得到一元函数 $y(x_1, t)$，它是**该处单个质点的振动图像（$y\text{-}t$ 图）**；对 $t$ 求偏导 $v_y = \frac{\partial y}{\partial t}$ 才是**质点的振动速度**（最大值 $\omega A$），千万别跟波的传播速度 $u = \frac{\omega}{k}$ 混为一谈！
- 若固定某时刻 $t = t_1$（如同按一下快门拍照片），得到一元函数 $y(x, t_1)$，它是**该时刻整根绳子上的波形曲线（$y\text{-}x$ 图）**；对 $x$ 求偏导 $\frac{\partial y}{\partial x}$ 是此刻绳子的切线斜率（剪切应变）。对比两个一阶偏导立即发现黄金桥梁：

$$
\frac{\partial y}{\partial t} = \mp u \frac{\partial y}{\partial x} \quad (\text{沿 } +x \text{ 传播取 } -,\ \text{沿 } -x \text{ 传播取 } +)
$$

## 两类高频必考波函数求解套路

### 套路一：已知非原点 $x = x_0$ 处的振动方程，写任意点的波函数

如果题目给的不是 $x = 0$，而是例如 $x_0 = -1\,\mathrm{m}$ 处质点的振动方程 $y(x_0, t) = A\cos(\omega t + \phi)$，怎么写全空间波函数最不容易错？

直接把 $x_0$ 当作临时参考点，任意点 $x$ 相对于参考点 $x_0$ 的有向坐标差就是 **$(x - x_0)$**！一行直接写出答案，连待定系数都不用解：

- 若波沿 $+x$ 方向传播：$y(x, t) = A\cos\left[\omega\left(t - \frac{x - x_0}{u}\right) + \phi\right]$；
- 若波沿 $-x$ 方向传播：$y(x, t) = A\cos\left[\omega\left(t + \frac{x - x_0}{u}\right) + \phi\right]$。

写完之后把 $x = x_0$ 代回去口算验一下：分式变为 $0$，瞬间退化回已知条件 $A\cos(\omega t + \phi)$，百分百保对！

### 套路二：已知某时刻 $t = t_0$ 的波形图 $y\text{-}x$ 与波速方向，求振动方程

遇到 2024 秋期末选择第 2 题这类读图题，按固定四步走：

1. 从波形图纵轴峰值读出振幅 $A$，从相邻波峰间距（或半波长的 $2$ 倍）读出波长 $\lambda$，结合已知波速 $u$（或某点周期）算出 $\omega = \frac{2\pi u}{\lambda}$；
2. 找目标点（如原点 $x=0$）在图片拍摄时刻 $t_0$ 的位移 $y(0, t_0)$；
3. **用“波形微平移法”秒判该质点此刻的振动速度方向 $v_y$**：在图上顺着波速箭头方向把整条正弦波轻轻描出向右（或向左）平移一小点的虚线新波形——看目标横坐标 $x=0$ 处，虚线是在原实线的**上方**（说明下一瞬间质点往上跑，$v_y > 0$）还是**下方**（说明下一瞬间质点往下跑，$v_y < 0$）！（也可以直接用刚才的偏导公式 $v_y = \mp u \frac{\partial y}{\partial x}$ 看切线斜率正负号，结论完全一致。）
4. 由 $t_0$ 时刻的位移和 $v_y$ 正负号，用第 8 讲旋转矢量法读出此刻相位 $\Phi(0, t_0) = \omega t_0 + \varphi_0$，解出 $\varphi_0$ 即可写出完整方程！

**思考与小练 1（2022 秋填空第 5 题 & 2024 秋选择第 2 题实战）**：（1）一平面简谐波沿 $x$ 轴**负方向**传播，波速为 $u$。已知 $x = -1\,\mathrm{m}$ 处质点的振动方程为 $y = A\cos(\omega t + \phi)$，写出此波的波函数表达式。（2）一沿 $x$ 轴**负方向**传播的平面简谐波，在 $t = 2\,\mathrm{s}$ 时的波形图满足：振幅 $A = 0.50\,\mathrm{m}$，原点 $O(x=0)$ 处此刻位移 $y=0$，波峰在 $x = 1\,\mathrm{m}$ 处，波谷在 $x = 3\,\mathrm{m}$ 处；若波速 $u = 1.0\,\mathrm{m/s}$，求原点 $O$ 的振动方程。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第（1）问直接套相对位移 $(x - x_0) = x - (-1) = x + 1$ 的负向传播模板；第（2）问由波峰 $x=1$ 到波谷 $x=3$ 读出半波长 $\lambda/2 = 2\,\mathrm{m}$，再把波形向左（$-x$）微移一下，看原点 $x=0$ 右侧的高坡移过来使原点向上运动（$v_y > 0$）！

**完整解答**：（1）波沿 $-x$ 方向传播，已知参考点 $x_0 = -1\,\mathrm{m}$，代入相对坐标公式：

$$
y(x, t) = A\cos\left[\omega\left(t + \frac{x - (-1)}{u}\right) + \phi\right] = A\cos\left[\omega\left(t + \frac{x + 1}{u}\right) + \phi\right]
$$

（代入 $x = -1$ 检验得 $A\cos(\omega t + \phi)$，且 $t$ 与 $x$ 同号对应 $-x$ 传播，完全正确。）

（2）由 $t = 2\,\mathrm{s}$ 的波形图知：$A = 0.50\,\mathrm{m}$；波峰（$x=1\,\mathrm{m}$）到相邻波谷（$x=3\,\mathrm{m}$）距离为半个波长 $\frac{\lambda}{2} = 3 - 1 = 2\,\mathrm{m}$，故波长 $\lambda = 4.0\,\mathrm{m}$。由 $u = 1.0\,\mathrm{m/s}$ 得角频率：

$$
\omega = \frac{2\pi u}{\lambda} = \frac{2\pi \times 1.0}{4.0} = \frac{\pi}{2}\,\mathrm{rad/s}
$$

在 $t = 2\,\mathrm{s}$ 时，原点 $x=0$ 位于平衡位置（$y=0$），其右侧 $x=1\,\mathrm{m}$ 处是波峰（原点处切线斜率 $\frac{\partial y}{\partial x} > 0$）。因为波沿 $-x$ 方向向左平移，右侧的波峰正往原点推过来，故 $t = 2\,\mathrm{s}$ 时原点质点正通过平衡位置向 **$+y$ 正方向**运动（$v_y = +u\frac{\partial y}{\partial x} > 0$）！

由旋转矢量法，过平衡位置向正方向运动对应的相位为 $-\frac{\pi}{2}$（在模 $2\pi$ 意义下）：

$$
\omega t_0 + \varphi_0 = \frac{\pi}{2} \times 2 + \varphi_0 = -\frac{\pi}{2} + 2k\pi \implies \varphi_0 = -\frac{3\pi}{2} + 2k\pi
$$

取主值 $k = 1$ 得 $\varphi_0 = +\frac{\pi}{2}$。因此原点 $O$ 的振动方程为：

$$
y(0, t) = 0.50\cos\left(\frac{\pi}{2}t + \frac{\pi}{2}\right)\,\mathrm{m}
$$

**易错提醒**：很多同学算出 $t=2\,\mathrm{s}$ 时的相位是 $-\frac{\pi}{2}$ 后，直接把 $-\frac{\pi}{2}$ 当成 $t=0$ 的初相 $\varphi_0$ 填进去了！千万看清图片拍的是 **$t = 2\,\mathrm{s}$** 而不是 $t = 0$，必须列 $2\omega + \varphi_0 = -\frac{\pi}{2}$ 把那 $2\,\mathrm{s}$ 倒推回去！

</details>

## 行波的能量密度、同相特征与能流密度（波强）

在波动介质中切出一小块体积为 $\mathrm{d}V$、质量为 $\mathrm{d}m = \rho\,\mathrm{d}V$ 的微元（以弹性细棒纵波 $y = A\cos(\omega t - kx + \varphi_0)$ 为例，横波结论完全相同）。我们来算这块介质微元同时拥有的振动动能 $\mathrm{d}E_k$ 与弹性形变势能 $\mathrm{d}E_p$：

- **（1）微元振动动能**：质点振动速度 $\frac{\partial y}{\partial t} = -\omega A\sin(\omega t - kx + \varphi_0)$，故：

$$
\mathrm{d}E_k = \frac{1}{2}(\mathrm{d}m)\left(\frac{\partial y}{\partial t}\right)^2 = \frac{1}{2}\rho \omega^2 A^2 \sin^2(\omega t - kx + \varphi_0)\,\mathrm{d}V
$$

- **（2）微元弹性势能**：微元的相对伸长（线应变）为 $\frac{\partial y}{\partial x} = k A\sin(\omega t - kx + \varphi_0)$。由胡克定律与波速公式 $Y = \rho u^2$、$k = \omega / u$，弹性势能为：

$$
\mathrm{d}E_p = \frac{1}{2} Y \left(\frac{\partial y}{\partial x}\right)^2 \mathrm{d}V = \frac{1}{2}(\rho u^2)\left(\frac{\omega^2}{u^2} A^2 \sin^2(\omega t - kx + \varphi_0)\right)\mathrm{d}V = \frac{1}{2}\rho \omega^2 A^2 \sin^2(\omega t - kx + \varphi_0)\,\mathrm{d}V
$$

请瞪大眼睛对比上面两行算出来的结果——这是整章最震撼也最爱考判断的物理结论：**在平面简谐行波中，任一介质微元的动能 $\mathrm{d}E_k$ 与弹性势能 $\mathrm{d}E_p$ 在任意时刻、任意位置都严格相等，同相变化！**

为什么第 8 讲的孤立弹簧振子是“动能最大时势能为零、总机械能守恒”，而这里的波微元却是“同增同减、总机械能随时间起伏不守恒”？
拿一根绳子看一眼就全通了：

- **在波峰或波谷处**（$y = \pm A$，对应 $\sin = 0$）：质点到达最高/最低点瞬间速度为零，故**动能为零**；同时波峰/波谷顶部切线是水平的（$\frac{\partial y}{\partial x} = 0$），这段微元没有被斜向拉长，故**形变势能也为零**！总能量此刻为零；
- **在平衡位置处**（$y = 0$，对应 $\sin = \pm 1$）：质点冲过中心速度最大，**动能最大**；同时正弦曲线在过零点处**切线最陡**（$\lvert\frac{\partial y}{\partial x}\rvert = kA$ 最大），微元被拉伸得最厉害，故**形变势能也同时达到最大**！

波中的每一小段介质都不是孤立系统，而是**开放的接力站**：上游微元对它做功把动能和势能一起塞进来，下一刻它又对下游微元做功把整包能量全传走，所以微元自身的总能量 $\mathrm{d}E = \mathrm{d}E_k + \mathrm{d}E_p = \rho\omega^2 A^2 \sin^2(\omega t - kx + \varphi_0)\,\mathrm{d}V$ 随时间周期性吞吐起伏！

除以体积 $\mathrm{d}V$ 得到瞬时**能量密度** $w = \frac{\mathrm{d}E}{\mathrm{d}V} = \rho\omega^2 A^2 \sin^2(\omega t - kx + \varphi_0)$；对一个周期取时间平均（$\overline{\sin^2} = \frac{1}{2}$），得到**平均能量密度 $\bar{w}$**：

$$
\bar{w} = \frac{1}{2} \rho \omega^2 A^2
$$

能量以波速 $u$ 向前流动，在 $1\,\mathrm{s}$ 内通过垂直于波传播方向单位面积的平均能量，定义为**波的强度 $I$（平均能流密度）**（单位 $\mathrm{W/m^2}$）：

$$
I = \bar{w} u = \frac{1}{2} \rho u \omega^2 A^2 = \frac{1}{2} Z \omega^2 A^2
$$

其中乘积 $Z = \rho u$ 称为介质的**特性阻抗**。对于各向同性均匀介质中的点波源发出的**球面简谐波**，若无介质吸收，穿过半径为 $r$ 的球面总平均功率 $P = 4\pi r^2 I$ 守恒，故球面波强度 $I \propto \frac{1}{r^2}$，而**球面波的振幅与距离 $r$ 成反比衰减** $A(r) = \frac{A_0}{r}$，球面波函数写为 $y(r, t) = \frac{A_0}{r}\cos(\omega t - kr + \varphi_0)$。

**思考与小练 2（2022 秋期末填空第 4 题原题）**：一简谐空气声波，沿半径为 $R$ 的圆柱形直管无衰减传播。已知波的强度为 $I$，频率为 $\nu$，波速为 $u$。求：（1）管中波的平均能量密度 $\bar{w}$；（2）管中每两个相邻同相面之间的波段中所含有的波的总能量 $W$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：题干没给空气密度 $\rho$ 和振幅 $A$，直接用波强与平均能量密度的定义关系 $I = \bar{w} u$ 反解 $\bar{w}$！第二问“相邻两个同相面之间的距离”就是**一个波长 $\lambda = u / \nu$**，由于一个整波长内 $\sin^2(\omega t - kx)$ 对空间积分恰好等于 $\frac{1}{2}\lambda$，所以一整波长管段内的瞬时总能量恒为定值，直接等于 $\bar{w}$ 乘以这段圆柱体积！

**完整解答**：（1）由波的强度（平均能流密度）关系 $I = \bar{w} u$，直接解出平均能量密度：

$$
\bar{w} = \frac{I}{u}
$$

（2）相邻两个同相面之间的轴向距离为一个波长 $\lambda = \frac{u}{\nu}$，对应圆柱管段的体积为 $V_{\lambda} = \pi R^2 \lambda = \frac{\pi R^2 u}{\nu}$。
在一个完整波长区间 $[x_0, x_0 + \lambda]$ 上对瞬时能量密度积分：

$$
W = \int_{x_0}^{x_0 + \lambda} \rho\omega^2 A^2 \sin^2(\omega t - kx + \varphi_0) \cdot \pi R^2\,\mathrm{d}x = \pi R^2 \left(\frac{1}{2}\rho\omega^2 A^2\right)\lambda = \bar{w} \cdot \pi R^2 \lambda
$$

将 $\bar{w} = \frac{I}{u}$ 和 $\lambda = \frac{u}{\nu}$ 代入，波速 $u$ 约去，得到：

$$
W = \frac{I}{u} \cdot \pi R^2 \cdot \frac{u}{\nu} = \frac{\pi R^2 I}{\nu}
$$

（物理秒懂法：一个周期 $T = 1/\nu$ 内流过横截面 $\pi R^2$ 的能量正好填满一个波长长的管段，故 $W = P \cdot T = (I \cdot \pi R^2) \cdot \frac{1}{\nu} = \frac{\pi R^2 I}{\nu}$！）

**易错提醒**：看清虽然单个微元的能量随时间起伏，但**整整一个波长（或半个波长整数倍）管段内的总能量不随时间变化**，直接用平均能量密度乘体积即可。

</details>

**思考与小练 3**：一列沿 $+x$ 轴传播的平面简谐横波，波函数为 $y(x, t) = 0.04\cos(10\pi t - 0.5\pi x)\,\mathrm{m}$（$x, y$ 单位为 $\mathrm{m}$，$t$ 单位为 $\mathrm{s}$）。求：（1）波长 $\lambda$、频率 $\nu$、波速 $u$ 以及质点最大振动速率 $v_{y,\max}$；（2）在 $t = 0.1\,\mathrm{s}$ 时刻，处于 $x \in [0, 4\,\mathrm{m}]$ 区间内哪些位置处的介质微元**动能与形变势能同时达到最大值**？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：把给定方程与标准式 $A\cos(2\pi\nu t - \frac{2\pi}{\lambda}x)$ 逐项比对系数；第二问牢记行波微元动能和势能**在平衡位置 $y = 0$ 处同时取最大值**！

**完整解答**：（1）对比标准式 $y = A\cos(\omega t - kx)$，读出 $A = 0.04\,\mathrm{m}$，$\omega = 10\pi\,\mathrm{rad/s}$，$k = 0.5\pi\,\mathrm{m^{-1}}$。故：

$$
\nu = \frac{\omega}{2\pi} = 5.0\,\mathrm{Hz}, \qquad \lambda = \frac{2\pi}{k} = 4.0\,\mathrm{m}, \qquad u = \lambda \nu = \frac{\omega}{k} = 20\,\mathrm{m/s}
$$

质点最大振动速率为：

$$
v_{y,\max} = \omega A = 10\pi \times 0.04 = 0.40\pi\,\mathrm{m/s} \approx 1.26\,\mathrm{m/s} \quad (\text{注意远小于波速 } 20\,\mathrm{m/s})
$$

（2）行波中微元动能和势能同时最大的位置即位移过平衡位置（$y = 0$）处。代入 $t = 0.1\,\mathrm{s}$：

$$
y(x, 0.1) = 0.04\cos(\pi - 0.5\pi x) = 0 \implies \pi - 0.5\pi x = \left(m + \frac{1}{2}\right)\pi \quad (m \in \mathbb{Z})
$$

解得 $x = 1 - 2m$。在区间 $[0, 4\,\mathrm{m}]$ 内取 $m = 0$ 和 $m = -1$，得两个位置：

$$
x_1 = 1.0\,\mathrm{m}, \qquad x_2 = 3.0\,\mathrm{m}
$$

**易错提醒**：如果是孤立弹簧振子，势能最大在 $y = \pm A$；但在行波里问“势能最大位置”，答案和动能最大位置一样，全都在平衡位置 $y = 0$（即 $x = 1.0\,\mathrm{m}$ 和 $3.0\,\mathrm{m}$）！

</details>
