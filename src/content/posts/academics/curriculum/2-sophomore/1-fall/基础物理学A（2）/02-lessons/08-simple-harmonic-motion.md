---
title: "第 8 讲：简谐振动与能量"
description: "打通线性回复力、二阶常微分方程与余弦运动学解的等价链条，用旋转矢量法秒定初相象限与两点最短运动时间，掌握简谐振动动能与势能的双倍频转换规律。"
date: 2026-08-27
updated: 2026-12-02
---

从这一讲开始，我们从热学转入机械振动与波动。别觉得学科跨度大：第 3 讲算双原子分子振动自由度时提到的原子核往复伸缩、后面第 12 讲光波的电场振荡、乃至第 19 讲量子力学里的定态波函数，底层的数学骨架全都是同一个方程——**简谐振动（Simple Harmonic Motion, SHM）**。

为什么自然界里千奇百怪的微小摆动（弹簧、钟摆、扭摆、琴弦、晶格原子）全都长得像余弦函数？因为在任何稳定平衡位置 $x=0$ 附近把势能 $E_p(x)$ 做泰勒展开，一阶导为零（受力平衡），起主导作用的最低阶非零项永远是二次抛物线势阱 $E_p(x) \approx \frac{1}{2}kx^2$，求负导数就必然给出与位移成正比、方向总拉回平衡位置的**线性回复力**。

![简谐振动的旋转矢量与能量交换](/images/academics/basic-physics-a2/shm-phase-energy.svg)

## 简谐振动的三重等价判据与周期求解套路

以无摩擦水平面上的弹簧振子（劲度系数 $k$，滑块质量 $m$，弹簧原长处取 $x=0$）为原型，简谐振动有三条完全等价的定义，分别对应物理因果链的上游、中游和下游：

**1. 动力学受力判据（上游）**：质点受到的合外力（或刚体受到的合外力矩）总指向平衡位置，且大小与偏离平衡位置的位移 $x$（或角位移 $\theta$）成正比：

$$
F = -k x \quad (\text{或回复力矩 } M = -D\theta)
$$

**2. 微分方程判据（中游——考场求固有周期的标准方法）**：由牛顿第二定律 $m\frac{\mathrm{d}^2 x}{\mathrm{d}t^2} = -kx$，两边除以质量 $m$ 并记常数 $\omega^2 = \frac{k}{m}$，化为标准齐次线性常微分方程：

$$
\frac{\mathrm{d}^2 x}{\mathrm{d}t^2} + \omega^2 x = 0
$$

**考场万能求周期四步套路**：遇到任何陌生摆动系统（浮在水面的木柱、U 形管液体、小角度单摆、扭摆、复摆），第一步找平衡位置建坐标 $q$；第二步在任意小偏离 $q$ 处列牛顿第二定律或刚体定轴转动定律 $J\ddot{\theta} = M$；第三步做小角度近似（$\sin\theta \approx \theta$）并消去重力与初态静形变等常数项，整理成 $\ddot{q} + (\text{正系数})\cdot q = 0$ 的标准长相；第四步直接把 $q$ 前面的正系数开根号读出固有角频率 $\omega$，代入 $T = \frac{2\pi}{\omega}$ 写出周期！

熟记本课四大常见简谐模型的固有角频率 $\omega$ 与周期 $T$：

| 振动模型 | 标准微分方程 | 固有角频率 $\omega$ | 固有周期 $T = \frac{2\pi}{\omega}$ |
| --- | --- | --- | --- |
| 弹簧振子（水平或竖直悬挂！） | $\ddot{x} + \frac{k}{m}x = 0$ | $\sqrt{\frac{k}{m}}$ | $2\pi\sqrt{\frac{m}{k}}$ |
| 小角度单摆（摆长 $l$，$\theta \ll 1\,\mathrm{rad}$） | $\ddot{\theta} + \frac{g}{l}\theta = 0$ | $\sqrt{\frac{g}{l}}$ | $2\pi\sqrt{\frac{l}{g}}$ |
| 扭摆（扭转系数 $D$，转动惯量 $J_0$） | $\ddot{\psi} + \frac{D}{J_0}\psi = 0$ | $\sqrt{\frac{D}{J_0}}$ | $2\pi\sqrt{\frac{J_0}{D}}$ |
| 复摆/物理摆（质量 $m$，转轴到质心距 $d$，惯量 $J$） | $\ddot{\theta} + \frac{mgd}{J}\theta = 0$ | $\sqrt{\frac{mgd}{J}}$ | $2\pi\sqrt{\frac{J}{mgd}}$ |

注：竖直悬挂弹簧振子在静平衡处弹簧已伸长 $x_{\text{静}} = mg/k$（$kx_{\text{静}} = mg$），以该静平衡处为新原点 $x=0$ 时，合外力 $F = mg - k(x_{\text{静}} + x) = -kx$，重力被初始静伸长完全抵消，周期依然是 $2\pi\sqrt{m/k}$，与重力加速度 $g$ 无关！

**3. 运动学位移判据（下游）**：二阶微分方程的通解含有两个由初始条件决定的任意积分常数（振幅 $A > 0$ 与初相位 $\varphi_0$）：

$$
x(t) = A \cos(\omega t + \varphi_0)
$$

对时间连续求导两次，得到简谐振动的**速度 $v(t)$** 与**加速度 $a(t)$**：

$$
v(t) = \frac{\mathrm{d}x}{\mathrm{d}t} = -\omega A \sin(\omega t + \varphi_0) = \omega A \cos\left(\omega t + \varphi_0 + \frac{\pi}{2}\right)
$$

$$
a(t) = \frac{\mathrm{d}^2 x}{\mathrm{d}t^2} = -\omega^2 A \cos(\omega t + \varphi_0) = -\omega^2 x(t) = \omega^2 A \cos(\omega t + \varphi_0 + \pi)
$$

记住三个极值和相位超前关系：位移最大值为 $A$，**速度最大值为 $v_m = \omega A$**（在平衡位置 $x=0$ 处取到），**加速度最大值为 $a_m = \omega^2 A$**（在最大位移端点 $x = \pm A$ 处取到）；相位上，速度比位移超前 $\frac{\pi}{2}$，加速度比位移超前 $\pi$（即与位移时刻反相）。

若已知 $t = 0$ 时刻的初始位移 $x_0$ 和初始速度 $v_0$，将 $x_0 = A\cos\varphi_0$ 与 $v_0 = -\omega A\sin\varphi_0$ 联立消去 $\varphi_0$ 和 $A$，即可解出振幅与初相正切：

$$
A = \sqrt{x_0^2 + \left(\frac{v_0}{\omega}\right)^2}, \qquad \tan\varphi_0 = -\frac{v_0}{\omega x_0}
$$

## 旋转矢量法（相量法）：一秒锁死初相象限与运动时间

单靠 $\tan\varphi_0 = -\frac{v_0}{\omega x_0}$ 求初相有一个致命缺陷：正切函数的周期是 $\pi$，在 $(-\pi, \pi]$（或 $[0, 2\pi)$）内总有两个相差 $\pi$ 的角满足同一个正切值！一旦选错象限，写出的振动方程在 $t=0$ 时刻的速度符号就会完全反掉。

最高效、零失误的工具是**旋转矢量法**：在平面上以原点 $O$ 为圆心、振幅 $A$ 为半径画一个辅助圆。想象一根长度为 $A$ 的有向线段（旋转矢量 $\boldsymbol{A}$），在 $t=0$ 时与 $+x$ 轴夹角为 $\varphi_0$，随后以恒定角速度 $\omega$ **逆时针匀速旋转**。任意时刻 $t$，矢量与 $+x$ 轴夹角为 $\varphi(t) = \omega t + \varphi_0$，矢量尖端在水平 $x$ 轴上的投影点坐标恰好就是 $x(t) = A\cos(\omega t + \varphi_0)$！

盯着**逆时针旋转**的矢量尖端看它在 $x$ 轴上的影子怎么走，所有初相与时间难题迎刃而解：

1. **上下半圆直接锁死速度正负号**：
   - 当旋转矢量处于**上半圆**（第一、二象限，$\varphi \in (0, \pi)$）时，逆时针转动使矢量尖端**向左摆**，投影点向 $-x$ 方向运动，必有 **$v < 0$**（这与公式 $v = -\omega A\sin\varphi < 0$ 完全一致！）；
   - 当旋转矢量处于**下半圆**（第三、四象限，$\varphi \in (-\pi, 0)$ 或 $(\pi, 2\pi)$）时，逆时针转动使矢量尖端**向右摆**，投影点向 $+x$ 方向运动，必有 **$v > 0$**！
2. **四个高频特殊位置的初相秒读表**（统一对余弦标准式 $x = A\cos(\omega t + \varphi_0)$）：
   - $t=0$ 在正向最大位移处（$x_0 = +A, v_0 = 0$）：矢量指 $+x$ 轴，$\varphi_0 = 0$；
   - $t=0$ 在负向最大位移处（$x_0 = -A, v_0 = 0$）：矢量指 $-x$ 轴，$\varphi_0 = \pi$；
   - $t=0$ 过平衡位置向**负方向**运动（$x_0 = 0, v_0 = -v_m < 0$）：矢量指正上方 $+y$ 轴，**$\varphi_0 = +\frac{\pi}{2}$**；
   - $t=0$ 过平衡位置向**正方向**运动（$x_0 = 0, v_0 = +v_m > 0$）：矢量指正下方 $-y$ 轴，**$\varphi_0 = -\frac{\pi}{2}$**（或 $\frac{3\pi}{2}$）。
3. **求质点从位置 $x_1$ 运动到 $x_2$ 的最短时间 $\Delta t$**：简谐振动不是匀速运动，绝不能用路程除平均速度硬猜！直接在半径为 $A$ 的圆上标出 $x_1$ 和 $x_2$ 对应的旋转矢量位置（注意结合运动方向区分上半圆还是下半圆），读出旋转矢量**逆时针扫过的圆心角 $\Delta\varphi$**，直接除角速度即得时间：

$$
\Delta t = \frac{\Delta\varphi}{\omega} = \frac{\Delta\varphi}{2\pi} T
$$

比如质点从平衡位置 $x=0$ 向正方向运动到半振幅处 $x = +A/2$：旋转矢量从正下方 $-\frac{\pi}{2}$ 逆时针转到第四象限的 $-\frac{\pi}{3}$（因为 $\cos(-\pi/3) = 1/2$），扫过角度仅为 $\Delta\varphi = \frac{\pi}{6}$，耗时 $\Delta t = \frac{\pi/6}{2\pi}T = \frac{T}{12}$；而继续从 $+A/2$ 走到端点 $+A$（矢量从 $-\frac{\pi}{3}$ 转到 $0$），同样走半个振幅的路程，扫过角度却是 $\frac{\pi}{3}$，耗时 $\frac{T}{6}$（越靠端点越慢，足足多花了一倍时间）！

**思考与小练 1（2024 秋选择第 1 题 & 2022 秋填空第 3 题组合）**：（1）一金属细杆上端固定，下端连在转动惯量为 $J_0$ 的水平圆盘中心组成扭摆；扭转小角度 $\psi$ 时细杆施加回复力矩 $M = -D\psi$，求扭摆周期 $T$。（2）一质点作简谐振动，已知速度最大值 $v_m = 5\,\mathrm{cm/s}$，振幅 $A = 2\,\mathrm{cm}$。若取速度达到**正最大值**的那一时刻为 $t = 0$，写出该质点的振动表达式（要求分别写成余弦标准式和最简正弦式），并求出从 $t = 0$ 起质点第一次到达 $x = -1\,\mathrm{cm}$ 处所需的时间。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第（1）问列定轴转动定律 $J_0 \ddot{\psi} = -D\psi$ 秒读 $\omega$；第（2）问用 $v_m = \omega A$ 算出 $\omega$，用旋转矢量法（速度正最大对应平衡位置向右运动，矢量指正下方 $-\pi/2$）定出 $\varphi_0$，再画圆看从 $-\pi/2$ 逆时针转到 $x = -A/2$（上半圆第二象限 $2\pi/3$）扫过了多少弧度！

**完整解答**：（1）对圆盘列刚体定轴转动定律：

$$
J_0 \frac{\mathrm{d}^2 \psi}{\mathrm{d}t^2} = -D \psi \implies \frac{\mathrm{d}^2 \psi}{\mathrm{d}t^2} + \frac{D}{J_0}\psi = 0
$$

对比标准式得固有角频率 $\omega = \sqrt{\frac{D}{J_0}}$，故扭摆周期为 $T = \frac{2\pi}{\omega} = 2\pi\sqrt{\frac{J_0}{D}}$。

（2）由 $v_m = \omega A$ 得角频率 $\omega = \frac{v_m}{A} = \frac{5}{2} = 2.5\,\mathrm{rad/s}$。
设 $x(t) = A\cos(\omega t + \varphi_0)$。$t = 0$ 时速度具有正最大值（$x_0 = 0, v_0 = +v_m > 0$），旋转矢量指向正下方 $-y$ 轴，故 $\varphi_0 = -\frac{\pi}{2}$。代入得振动表达式（单位 $\mathrm{cm}$，或化为国际单位 $\mathrm{m}$）：

$$
x(t) = 2 \cos\left(2.5 t - \frac{\pi}{2}\right)\,\mathrm{cm} = 2 \sin(2.5 t)\,\mathrm{cm} \quad \left(\text{即 } 0.02\sin(2.5t)\,\mathrm{m}\right)
$$

求第一次到达 $x = -1\,\mathrm{cm} = -\frac{A}{2}$ 的时间：$t=0$ 时矢量在 $\varphi_0 = -\frac{\pi}{2}$，逆时针旋转先经过 $+x$ 轴（$\varphi = 0$，对应 $x=+2\,\mathrm{cm}$），再进入上半圆向左运动，首次投影到 $x = -\frac{A}{2}$ 时矢量位于第二象限角 $\varphi_1 = \frac{2\pi}{3}$（满足 $\cos\frac{2\pi}{3} = -\frac{1}{2}$）。旋转矢量扫过的总角度为：

$$
\Delta \varphi = \varphi_1 - \varphi_0 = \frac{2\pi}{3} - \left(-\frac{\pi}{2}\right) = \frac{7\pi}{6}
$$

所需最短时间为：

$$
\Delta t = \frac{\Delta \varphi}{\omega} = \frac{7\pi / 6}{2.5} = \frac{7\pi}{15}\,\mathrm{s} \approx 1.47\,\mathrm{s}
$$

**易错提醒**：看清圆上投影等于 $-A/2$ 的位置有两个：第二象限 $\frac{2\pi}{3}$（向左去往 $-A$ 途中，先经过）和第三象限 $\frac{4\pi}{3}$（从 $-A$ 折返途中，后经过）。逆时针画圆一眼就能分清谁是“第一次到达”。

</details>

## 简谐振动的机械能守恒与双倍频交换

弹簧振子系统中只有保守弹性力做功，总机械能守恒。把位移和速度代入动能 $E_k$ 与弹性势能 $E_p$：

$$
E_k(t) = \frac{1}{2} m v^2 = \frac{1}{2} m \omega^2 A^2 \sin^2(\omega t + \varphi_0) = \frac{1}{2} k A^2 \sin^2(\omega t + \varphi_0)
$$

$$
E_p(t) = \frac{1}{2} k x^2 = \frac{1}{2} k A^2 \cos^2(\omega t + \varphi_0)
$$

这里用到了 $m\omega^2 = k$。两式相加，$\sin^2 + \cos^2 = 1$，立即得到**简谐振动的总能量公式**：

$$
E = E_k(t) + E_p(t) = \frac{1}{2} k A^2 = \frac{1}{2} m \omega^2 A^2 = \text{常量}
$$

围绕这组能量式有三个常考结论，务必与后面第 10 讲“行波的能量”严格区分开：

1. **孤立振子的动能与势能异相互补，总机械能与振幅平方 $A^2$ 成正比**：在端点 $x = \pm A$ 处势能最大、动能为零；在平衡位置 $x = 0$ 处动能最大、势能为零（而在第 10 讲的平面行波中，介质微元的动能和势能却是同相同时达到最大、同时为零的，千万别串台！）。
2. **动能和势能的变化频率是位移振动频率的 $2$ 倍**：利用倍角公式 $\cos^2\theta = \frac{1 + \cos 2\theta}{2}$，势能写成 $E_p(t) = \frac{1}{4}kA^2 + \frac{1}{4}kA^2\cos(2\omega t + 2\varphi_0)$。可见位移每完成 $1$ 次全振动（历时 $T$），动能和势能各自完成 **$2$ 次**全周期起伏（能量周期为 $T/2$）。
3. **一个周期内的平均动能等于平均势能，各占总能量的一半**：因为 $\sin^2$ 和 $\cos^2$ 在一个整周期上的时间平均值都是 $\frac{1}{2}$，所以：

$$
\overline{E_k} = \overline{E_p} = \frac{1}{4} k A^2 = \frac{1}{2} E
$$

这也完美印证了我们在第 3 讲能量均分定理里说过的结论：一个一维简谐振子同时拥有平均动能和平均势能两份相等的能量，在热平衡时各分到 $\frac{1}{2}k_B T$，合计 $k_B T$。

**思考与小练 2**：一弹簧振子作振幅为 $A$ 的简谐振动。（1）当位移 $x$ 为何值时，振子的动能恰好等于势能？从平衡位置出发第一次到达该等能点需要多少个周期 $T$？（2）在“位置平均”与“时间平均”的对比中，我们已经知道动能对一个周期的时间平均值是 $\frac{1}{2}E$；若改对位移从 $-A$ 到 $+A$ 求**空间位置平均值** $\overline{E_k}^x = \frac{1}{2A}\int_{-A}^A E_k(x)\,\mathrm{d}x$，结果还等于 $\frac{1}{2}E$ 吗？为什么？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第（1）问列 $E_k = E_p \implies E_p = \frac{1}{2}E$，即 $\frac{1}{2}kx^2 = \frac{1}{2}\left(\frac{1}{2}kA^2\right)$；第（2）问把 $E_k(x) = \frac{1}{2}k(A^2 - x^2)$ 对 $x$ 积分，体会振子在高速区（平衡位置附近）待的时间短、走的空间长，而在低速端点附近待的时间长。

**完整解答**：（1）令 $E_k = E_p$，由 $E_k + E_p = E$ 知此时 $E_p = \frac{1}{2}E$：

$$
\frac{1}{2} k x^2 = \frac{1}{2} \left(\frac{1}{2} k A^2\right) \implies x = \pm \frac{\sqrt{2}}{2} A
$$

从平衡位置 $x = 0$（设向正方向运动，旋转矢量在 $-\frac{\pi}{2}$）第一次运动到 $x = +\frac{\sqrt{2}}{2}A$（第四象限，旋转矢量在 $-\frac{\pi}{4}$，因为 $\cos(-\pi/4) = \sqrt{2}/2$），旋转矢量扫过的角度恰好是 $\Delta\varphi = \frac{\pi}{4}$，所需时间为：

$$
\Delta t = \frac{\pi / 4}{2\pi} T = \frac{T}{8}
$$

（2）求动能对空间位置的平均值：由 $E_k(x) = E - E_p(x) = \frac{1}{2}k(A^2 - x^2)$，积分得：

$$
\overline{E_k}^x = \frac{1}{2A}\int_{-A}^{A} \frac{1}{2}k(A^2 - x^2)\,\mathrm{d}x = \frac{k}{2A}\int_0^A (A^2 - x^2)\,\mathrm{d}x = \frac{k}{2A}\left(A^3 - \frac{1}{3}A^3\right) = \frac{1}{3} k A^2 = \frac{2}{3} E
$$

相应的势能空间平均值仅为 $\frac{1}{3}E$，不等于时间平均值 $\frac{1}{2}E$！物理原因是：振子在靠近端点（势能大、动能小）的区域速度极慢，耗费了大量时间，拉高了势能的“时间权重”；而按空间长度均匀取平均时，中间大段高动能区域占了更大比重。

**易错提醒**：考试默认问的“平均动能、平均势能”均指**时间平均值**（各为 $\frac{1}{2}E$）；只有明确写“对位移求平均”时才是 $\frac{2}{3}E$ 与 $\frac{1}{3}E$。另外记住动能等于势能的位置是 $\pm\frac{\sqrt{2}}{2}A$，绝不是中点 $\pm\frac{1}{2}A$（在 $x = A/2$ 处，$E_p = \frac{1}{4}E$，$E_k = \frac{3}{4}E$，$E_k : E_p = 3 : 1$）。

</details>

**思考与小练 3**：一质量为 $m = 0.10\,\mathrm{kg}$ 的弹簧振子，在 $t = 0$ 时位于 $x_0 = -2.0\,\mathrm{cm}$ 处，且此时正朝着 $-x$ 方向（奔向负向端点）运动；经过 $\Delta t = \frac{2}{3}\,\mathrm{s}$ 后，振子第一次回到 $x_0 = -2.0\,\mathrm{cm}$ 处，且已知振子在全过程中的最大速率为 $v_m = 4\pi\,\mathrm{cm/s}$。求该简谐振动的振幅 $A$、角频率 $\omega$、初相 $\varphi_0 \in (-\pi, \pi]$ 以及系统的总机械能 $E$（提示：画出辅助圆，从 $-2.0\,\mathrm{cm}$ 向左走到 $-A$ 再折返第一次回到 $-2.0\,\mathrm{cm}$，旋转矢量在圆上对称跨过了 $-x$ 轴 $\varphi = \pi$）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：在辅助圆左侧画一条竖直弦 $x = -2.0\,\mathrm{cm}$：$t=0$ 时向左运动（$v_0 < 0$），矢量必在上半圆第二象限（设为 $\pi - \alpha$，其中 $\alpha \in (0, \pi/2)$）；越过负端点 $\varphi = \pi$ 后折返第一次回到同一位置时向右运动，矢量必在下半圆第三象限对称角 $\pi + \alpha$。两者夹角 $2\alpha = \omega \Delta t$，联立 $A\cos\alpha = 2.0\,\mathrm{cm}$ 与 $\omega A = v_m$ 即可解出。

**完整解答**：设 $t = 0$ 时旋转矢量位于第二象限角 $\varphi_0 = \pi - \alpha$（$0 < \alpha < \frac{\pi}{2}$），投影满足 $x_0 = A\cos(\pi - \alpha) = -A\cos\alpha = -2.0\,\mathrm{cm}$，即：

$$
A \cos\alpha = 2.0\,\mathrm{cm}
$$

振子向左到达 $-A$（$\varphi = \pi$）后折返第一次回到 $x = -2.0\,\mathrm{cm}$ 时，旋转矢量转至第三象限对称角 $\pi + \alpha$，扫过的圆心角为 $\Delta\varphi = 2\alpha = \omega \Delta t = \frac{2}{3}\omega$，故 $\alpha = \frac{\omega}{3}$。

又已知最大速率 $v_m = \omega A = 4\pi\,\mathrm{cm/s}$，即 $A = \frac{4\pi}{\omega}\,\mathrm{cm}$。代入 $A\cos\alpha = 2.0$：

$$
\frac{4\pi}{\omega}\cos\left(\frac{\omega}{3}\right) = 2.0 \implies \cos\left(\frac{\omega}{3}\right) = \frac{\omega}{2\pi}
$$

函数 $f(\omega) = \cos(\omega/3) - \frac{\omega}{2\pi}$ 在 $(0, \frac{3\pi}{2})$ 上严格单调递减，代入 $\omega = \pi\,\mathrm{rad/s}$ 恰好有 $\cos\left(\frac{\pi}{3}\right) = \frac{1}{2} = \frac{\pi}{2\pi}$，故唯一解为：

$$
\omega = \pi\,\mathrm{rad/s}, \qquad \alpha = \frac{\pi}{3}, \qquad \varphi_0 = \pi - \frac{\pi}{3} = \frac{2\pi}{3}
$$

由此得振幅 $A = \frac{v_m}{\omega} = \frac{4\pi}{\pi} = 4.0\,\mathrm{cm} = 0.040\,\mathrm{m}$。系统总机械能直接由平衡位置最大动能求出：

$$
E = \frac{1}{2} m v_m^2 = \frac{1}{2} \times 0.10 \times (0.04\pi)^2 \approx 7.90\times 10^{-4}\,\mathrm{J}
$$

**易错提醒**：利用对称跨过端点列 $2\alpha = \omega\Delta t$ 比硬解三角方程快得多；同时注意求总机械能时直接用 $E = \frac{1}{2}mv_m^2$，只需质量和最大速率就能一步算出。

</details>
