---
title: "圆上的流与非均匀振子：周期相空间、锁相与瓶颈周期积分"
description: "将一维相空间从直线卷成圆周 S^1，深入拆解非均匀振子的锁相与持续旋转相变、圆周鞍结无限周期分岔（SNIC）、瓶颈标度律及耦合振子频率同步"
date: 2026-08-24
updated: 2026-12-03
tags: ["数学"]
---

在第 03 讲里我们刚证明了一条铁律：直线上的一维自治流 $\dot{x} = f(x)$ 绝不可能出现周期振荡，因为质点往一个方向走就回不了头。

但如果状态变量换成**角度 $\theta$** 呢？想一想钟表上旋转的指针、在粘稠液体里受恒定力矩驱动的过阻尼旋转摆、超导约瑟夫森结两端的量子相位差，或者夏夜里一明一暗调整发光节律的萤火虫。在这些系统里，角度转过一圈回到 $\theta + 2\pi$，对应的物理状态和 $\theta$ **完全是同一个点**！

把实数轴 $\mathbb{R}$ 按照“每隔 $2\pi$ 粘合一次”（$\theta \equiv \theta + 2\pi$）卷起来，相空间就从无限长直线变成了**圆周 $S^1$**。拓扑结构这一卷，一维自治系统立刻打破了“无周期运动”的禁令：只要圆周上处处 $\dot{\theta} > 0$，状态点不需要掉头，顺着同一个方向一直往前跑，每转满 $2\pi$ 就严丝合缝回到起点，天然形成周期振荡！

## 什么样的方程才能定义圆周上的向量场

圆周上的自治流写成：

$$
\dot{\theta} = f(\theta), \qquad \theta \in S^1
$$

这里有一道初学者容易忽略的门槛（本课第 4 章作业第 1 题）：**并不是随便写一个关于 $\theta$ 的函数都能放到圆周上！**既然 $\theta$ 和 $\theta + 2\pi$ 是圆上的同一个点，那么在该点绑定的瞬时角速度必须唯一，不能转一圈回来速度变了样。也就是说，$f(\theta)$ 必须是以 $2\pi$ 为周期（即 $2\pi$ 是其基本周期的整数倍）的单值函数：

$$
f(\theta + 2\pi) = f(\theta), \qquad \forall \theta \in \mathbb{R}
$$

举个反例：$\dot{\theta} = \sin\left(\frac{1}{2}\theta\right)$ 能不能做圆周上的流？不能！因为在 $\theta = \pi$ 处它给出 $\dot{\theta} = \sin\frac{\pi}{2} = +1$，而在同一个物理位置 $\theta = 3\pi$ 处它却给出 $\dot{\theta} = \sin\frac{3\pi}{2} = -1$，速度场在圆周上自相矛盾。一般地，$\dot{\theta} = \sin(a\theta)$ 当且仅当 **$a \in \mathbb{Z}$（整数）** 时才定义了合法的圆周向量场。

一旦 $f(\theta)$ 在圆周上光滑且合法，圆周上的不动点分布就有一条很漂亮的拓扑规律：**如果圆周流的所有不动点都是双曲的（即导数 $f'(\theta^*) \ne 0$），那么不动点的总个数必然是偶数，而且稳定点与不稳定点在圆周上严格一替一个地排列**。道理很直观：光滑周期函数穿出横轴向上走几次，转回起点前就必须向下穿回横轴几次，只有发生相切（半稳定点）时才会出现奇数个不动点。

## 核心母题：非均匀振子（Nonuniform Oscillator）

整章最重要、也是期末试卷连续两年直接出题（2023 秋 T1、2024 秋 T2）的模型，是**非均匀振子**：

$$
\dot{\theta} = \omega - a\sin\theta
$$

为了物理图像清晰，我们先设驱动参数 $\omega \ge 0$、不均匀调制幅度 $a \ge 0$。

为什么叫“非均匀”振子？如果 $a = 0$，方程退化为 $\dot{\theta} = \omega$，指针在圆周上以恒定角速度 $\omega$ 匀速旋转（均匀振子）。现在加上 $-a\sin\theta$ 项——你可以把它想象成浸在浓糖浆里的旋转摆，受到恒定电机转矩 $\omega$ 逆时针推动，同时受到重力力矩 $-a\sin\theta$ 拉扯（设 $\theta = 0$ 为最低点，$\theta = \pi/2$ 为右侧水平最吃力的爬坡点，$\theta = -\pi/2$ 为左侧顺重力下坠的最快点）：

- 在右侧水平位置 $\theta = \frac{\pi}{2}$，$\sin\theta = 1$，重力拼命往下拽，净角速度跌到最低谷 $\dot{\theta}_{\min} = \omega - a$；
- 在左侧水平位置 $\theta = -\frac{\pi}{2}$（即 $\frac{3\pi}{2}$），$\sin\theta = -1$，重力顺着推一把，净角速度冲到最高峰 $\dot{\theta}_{\max} = \omega + a$。

整个系统的命运，完全取决于电机转矩 $\omega$ 能不能顶过最陡爬坡处的最大阻力 $a$！由此分出三种截然不同的参数相态：

### 1. $\omega < a$：电机顶不过重力，系统“锁相”静止

当 $0 \le \omega < a$ 时，比率 $\frac{\omega}{a} \in [0, 1)$，方程 $\sin\theta^* = \frac{\omega}{a}$ 在一个圆周 $[0, 2\pi)$ 内有**两个不动点**：

- 一个在第一象限：$\theta_1^* = \arcsin\left(\frac{\omega}{a}\right) \in \left[0, \frac{\pi}{2}\right)$；
- 另一个在第二象限：$\theta_2^* = \pi - \arcsin\left(\frac{\omega}{a}\right) \in \left(\frac{\pi}{2}, \pi\right]$。

求导判稳定性：$f'(\theta) = -a\cos\theta$。

- 在第一象限 $\theta_1^*$ 处，$\cos\theta_1^* = +\sqrt{1 - (\omega/a)^2} > 0 \implies f'(\theta_1^*) < 0$，故 **$\theta_1^*$ 渐近稳定**（实心点）；
- 在第二象限 $\theta_2^*$ 处，$\cos\theta_2^* = -\sqrt{1 - (\omega/a)^2} < 0 \implies f'(\theta_2^*) > 0$，故 **$\theta_2^*$ 不稳定**（空心圈）。

在圆周上标出箭头：只要初始角度没恰好停在悬崖顶 $\theta_2^*$ 上，不管从哪里松手，摆锤最终都会停靠在第一象限的平衡角 $\theta_1^*$ 处不再转动。用振子语言说，振子被死死钉在了固定相位上，称为**锁相（Phase-locking / Overdamped pinning）**。

### 2. $\omega = a$：圆周上的鞍结分岔（SNIC）

随着驱动力 $\omega$ 增大到刚好等于 $a$，第一象限的稳定点 $\theta_1^*$ 和第二象限的不稳定点 $\theta_2^*$ 同时向 $\theta_c = \frac{\pi}{2}$ 靠拢并迎头相撞！此时方程变为：

$$
\dot{\theta} = a(1 - \sin\theta) \ge 0
$$

在 $\theta^* = \frac{\pi}{2}$ 处速度为零，而在圆周其他所有位置速度都严格为正（逆时针旋转）。于是 $\theta^* = \frac{\pi}{2}$ 成了一个**半稳定不动点**：从下方逼近它的轨线爬向 $\frac{\pi}{2}$ 渐近停住；一旦从 $\frac{\pi}{2}$ 往上稍微推过一丝丝，它就会顺着上半圆、左半圆一路畅通无阻绕整整一圈，最后又从下方缓缓爬回 $\frac{\pi}{2}$！

### 3. $\omega > a$：挣脱束缚，非均匀持续旋转（周期振荡）

一旦 $\omega > a$，哪怕在最吃力的 $\theta = \frac{\pi}{2}$ 处也有 $\dot{\theta}_{\min} = \omega - a > 0$。圆周上**不再有任何不动点**！摆锤一圈接一圈逆时针不停旋转，只是转速快慢不均：每次经过 $\theta = \frac{\pi}{2}$ 附近时像老牛拉破车一样慢吞吞挪过去，一转到 $\theta = \frac{3\pi}{2}$ 附近就嗖地一下滑过去。

请留意这次在 $\omega_c = a$ 处的分岔有多特别：在直线流里，鞍结分岔消灭一对不动点后，轨线只能奔向无穷远；而在圆周 $S^1$ 上，不动点刚刚湮灭，圆周本身就闭合成了一条**全局吸引的周期轨道**！这种“不动点在闭轨上成对湮灭并直接诞生大振幅长周期振荡”的分岔，在非线性科学和计算神经科学（I 型神经元放电）里专门叫做 **SNIC 分岔（Saddle-Node on Invariant Circle，又称无限周期分岔）**。

## 精确周期积分与幽灵瓶颈的平方根标度律

当 $\omega > a$ 时，摆锤转满一整圈 $2\pi$ 需要多少时间 $T$？由 $\frac{d\theta}{dt} = \omega - a\sin\theta$ 分离变量积分一周：

$$
T = \int_0^{2\pi} \frac{d\theta}{\omega - a\sin\theta}
$$

我们把精确计算和物理近似两套手艺都走一遍。

### 1. 万能代换求精确周期公式

利用三角万能代换 $u = \tan\frac{\theta}{2}$（当 $\theta$ 从 $-\pi$ 走到 $\pi$ 时，$u$ 从 $-\infty$ 走到 $+\infty$，被积函数以 $2\pi$ 为周期，积分区间平移到 $[-\pi, \pi]$ 值不变），此时 $\sin\theta = \frac{2u}{1+u^2}$，$d\theta = \frac{2\,du}{1+u^2}$：

$$
\begin{aligned}
T &= \int_{-\pi}^{\pi} \frac{d\theta}{\omega - a\sin\theta} = \int_{-\infty}^{+\infty} \frac{\dfrac{2\,du}{1+u^2}}{\omega - a\dfrac{2u}{1+u^2}} \\
&= \int_{-\infty}^{+\infty} \frac{2\,du}{\omega u^2 - 2au + \omega} \\
&= \frac{2}{\omega} \int_{-\infty}^{+\infty} \frac{du}{\left(u - \dfrac{a}{\omega}\right)^2 + \left(1 - \dfrac{a^2}{\omega^2}\right)}
\end{aligned}
$$

因为 $\omega > a$，常数 $\beta^2 = 1 - \frac{a^2}{\omega^2} = \frac{\omega^2 - a^2}{\omega^2} > 0$。套用基本反常积分 $\int_{-\infty}^{+\infty} \frac{dv}{v^2 + \beta^2} = \frac{\pi}{\beta}$，立刻算出极其整洁的精确旋转周期：

$$
T = \frac{2}{\omega} \cdot \frac{\pi}{\dfrac{\sqrt{\omega^2 - a^2}}{\omega}} = \frac{2\pi}{\sqrt{\omega^2 - a^2}} \qquad (\omega > a)
$$

平均角速度则是 $\langle\dot{\theta}\rangle = \frac{2\pi}{T} = \sqrt{\omega^2 - a^2}$。当 $a = 0$ 时退回熟悉的 $T = \frac{2\pi}{\omega}$；而当 $\omega \to a^+$ 从上方逼近分岔点时，$\sqrt{\omega^2 - a^2} = \sqrt{(\omega+a)(\omega-a)} \approx \sqrt{2a(\omega - a)} \to 0$，周期 $T$ 按 **$1/\sqrt{\omega - a}$ 的平方根反比律发散到 $+\infty$**！

### 2. 鞍结“幽灵（Ghost）”与瓶颈近似法

如果遇到积不出初等原函数的复杂方程（比如 $\dot{x} = \varepsilon + x^2 + x^4\cos x$，$\varepsilon \to 0^+$），怎么求它的穿越时间标度？

秘诀在于：当 $\omega$ 刚刚比 $a$ 大一丁点（记 $\varepsilon = \omega - a,\ 0 < \varepsilon \ll a$）时，摆锤绕一整圈绝大部分时间全耗在刚刚湮灭的不动点遗址 $\theta = \frac{\pi}{2}$ 附近！虽然不动点已经消失了，但它的**幽灵（Ghost）**还在那里形成一条极其狭窄的慢速**瓶颈（Bottleneck）**。

我们令 $\phi = \theta - \frac{\pi}{2}$ 表示偏离瓶颈中心的小角度，在 $\phi = 0$ 附近做二阶泰勒展开：$\sin\left(\frac{\pi}{2} + \phi\right) = \cos\phi \approx 1 - \frac{1}{2}\phi^2$，于是局部方程简化成纯二次型：

$$
\dot{\phi} = \omega - a\left(1 - \frac{1}{2}\phi^2\right) = (\omega - a) + \frac{a}{2}\phi^2
$$

既然跑出瓶颈区之后速度飞快、耗时可以忽略，穿越整个圆周的总周期 $T$ 就近似等于 $\phi$ 从 $-\infty$ 爬过瓶颈到 $+\infty$ 的积分时间：

$$
T \approx T_{\text{bottleneck}} = \int_{-\infty}^{+\infty} \frac{d\phi}{(\omega - a) + \dfrac{a}{2}\phi^2} = \frac{\pi}{\sqrt{(\omega - a)\cdot \dfrac{a}{2}}} = \frac{\pi\sqrt{2}}{\sqrt{a(\omega - a)}}
$$

回头对比刚才精确公式在 $\omega \to a^+$ 时的渐近展开：$\frac{2\pi}{\sqrt{(\omega+a)(\omega-a)}} \approx \frac{2\pi}{\sqrt{2a(\omega-a)}} = \frac{\pi\sqrt{2}}{\sqrt{a(\omega - a)}}$——连前面的常数系数 $\pi\sqrt{2}$ 都分毫不差！这就是所有光滑鞍结分岔脱离瞬间普适共享的 **$\varepsilon^{-1/2}$ 瓶颈慢化律**。

## 物理延伸：两只萤火虫怎样实现同步闪烁

为什么圆周上的非均匀振子在工程与生物界到处都是？因为它正是**两个耦合振子能否实现频率同步（Synchronization）**的精确数学内核！

假设东南亚红树林里有两只萤火虫，单独关在黑屋子里时，它们的发光相位各自按固有角频率匀速增长：$\dot{\theta}_1 = \omega_1,\ \dot{\theta}_2 = \omega_2$（一快一慢，$\omega_1 \ne \omega_2$）。现在把它们放进同一棵树上互相看见对方：每当 1 号看到 2 号比自己超前，就加快一点节奏追赶；2 号看到 1 号落后，就放慢一点节奏等待。最简单的正弦相互耦合模型（Kuramoto 双振子模型）写成：

$$
\begin{cases}
\dot{\theta}_1 = \omega_1 + K\sin(\theta_2 - \theta_1) \\
\dot{\theta}_2 = \omega_2 + K\sin(\theta_1 - \theta_2)
\end{cases} \qquad (K > 0)
$$

这看起来是个二维系统，但我们关心的“同不同步”只看两者的**相位差 $\phi = \theta_1 - \theta_2 \in S^1$**！把两式相减，注意 $\sin(-\phi) = -\sin\phi$，二维方程瞬间坍缩成我们刚学透的一维圆周非均匀振子：

$$
\dot{\phi} = (\omega_1 - \omega_2) - 2K\sin\phi = \Delta\omega - 2K\sin\phi
$$

套用刚才的结论，一秒钟读出同步相图：

- **当耦合强度足够大（$2K > \lvert \omega_1 - \omega_2 \rvert$）时**：$\phi$ 拥有一个稳定的锁相不动点 $\phi^* = \arcsin\left(\frac{\omega_1 - \omega_2}{2K}\right)$。稳态下 $\dot{\phi} = 0 \implies \dot{\theta}_1 = \dot{\theta}_2 = \frac{\omega_1 + \omega_2}{2}$！两只原本快慢不一的萤火虫，锁定在恒定相位差 $\phi^*$ 上，以完全相同的折中频率齐刷刷闪烁！
- **当天生频率差太大或耦合太弱（$2K < \lvert \omega_1 - \omega_2 \rvert$）时**：圆周上无不动点，相位差 $\phi(t)$ 持续旋转滑移（Phase slip / Drift），每隔周期 $T = \frac{2\pi}{\sqrt{(\Delta\omega)^2 - 4K^2}}$ 快振子就多套慢振子一圈，无法实现同步。

## 考场防错对比：$\sin\theta$ 模型与 $\cos\theta$ 模型

北航期末卷第 1 或第 2 题考圆周流时，常在 $\sin\theta$ 和 $\cos\theta$ 之间切换：

- **2023 秋真题 T1**：$\dot{\theta} = \frac{1}{2} - \sin\theta$。不动点满足 $\sin\theta^* = \frac{1}{2}$，即 $\theta_1^* = \frac{\pi}{6}$ 和 $\theta_2^* = \frac{5\pi}{6}$。求导 $f'(\theta) = -\cos\theta$：故 $\frac{\pi}{6}$ 处 $f' = -\frac{\sqrt{3}}{2} < 0$ **稳定**，$\frac{5\pi}{6}$ 处 $f' = +\frac{\sqrt{3}}{2} > 0$ **不稳定**。
- **2024 秋真题 T2**：$\dot{\theta} = \omega - a\cos\theta\ (a > \omega > 0)$。不动点满足 $\cos\theta^* = \frac{\omega}{a} \in (0, 1)$，这次两个根落在**第一象限 $\theta_1^* \in (0, \pi/2)$ 和第四象限 $\theta_2^* = 2\pi - \theta_1^* \in (3\pi/2, 2\pi)$**！而且求导变成了 **$f'(\theta) = +a\sin\theta$**（负负得正！）：
  - 上半圆根 $\theta_1^*$ 满足 $\sin\theta_1^* > 0 \implies f'(\theta_1^*) > 0$，**反而成了不稳定点**；
  - 下半圆根 $\theta_2^*$ 满足 $\sin\theta_2^* < 0 \implies f'(\theta_2^*) < 0$，**才是稳定点**！

所以考场上千万别背“第一象限稳定”这种死结论，老老实实对右端求一次导数代符号，再在圆周上取 $\theta = 0,\ \frac{\pi}{2},\ \pi,\ \frac{3\pi}{2}$ 四个特殊点标一下逆时针（$\dot{\theta} > 0$）或顺时针（$\dot{\theta} < 0$）箭头互相对照，绝对不会出错。

---

### 思考与小练

**思考题 1（作业 4.1.2 & 4.1.4 圆周流双曲与非双曲分类）**：对下列定义在圆周 $S^1 = [0, 2\pi)$ 上的流，分别求出所有不动点、判断其稳定性，并说明圆周上半圆和下半圆的箭头旋转方向（规定 $\dot{\theta} > 0$ 为逆时针）：
(a) $\dot{\theta} = 1 + 2\cos\theta$；
(b) $\dot{\theta} = \sin^3\theta$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：注意在 $[0, 2\pi)$ 内不遗漏也不重复（$\theta = 0$ 与 $\theta = 2\pi$ 只算同一个不动点！）；(b) 中导数为零，直接看上下半圆 $\sin^3\theta$ 的正负号。

**完整解答**：

**(a) $\dot{\theta} = f(\theta) = 1 + 2\cos\theta$**：
令 $1 + 2\cos\theta^* = 0 \implies \cos\theta^* = -\frac{1}{2}$，在 $[0, 2\pi)$ 内有两个不动点：

$$
\theta_1^* = \frac{2\pi}{3}, \qquad \theta_2^* = \frac{4\pi}{3}
$$

求导 $f'(\theta) = -2\sin\theta$：

- 在 $\theta_1^* = \frac{2\pi}{3}$ 处，$f'\left(\frac{2\pi}{3}\right) = -2 \times \frac{\sqrt{3}}{2} = -\sqrt{3} < 0$，为**稳定不动点**；
- 在 $\theta_2^* = \frac{4\pi}{3}$ 处，$f'\left(\frac{4\pi}{3}\right) = -2 \times \left(-\frac{\sqrt{3}}{2}\right) = +\sqrt{3} > 0$，为**不稳定不动点**。

方向核验：在右侧弧段 $\left(-\frac{2\pi}{3}, \frac{2\pi}{3}\right)$（含 $\theta = 0$）上 $\dot{\theta} > 0$ 逆时针流向 $\frac{2\pi}{3}$；在左侧弧段 $\left(\frac{2\pi}{3}, \frac{4\pi}{3}\right)$（含 $\theta = \pi$）上 $\dot{\theta} < 0$ 顺时针流向 $\frac{2\pi}{3}$。

**(b) $\dot{\theta} = g(\theta) = \sin^3\theta$**：
令 $\sin^3\theta^* = 0$，在 $[0, 2\pi)$ 内有两个不动点：$\theta_1^* = 0$ 和 $\theta_2^* = \pi$（千万别把 $2\pi$ 再写成第三个不动点！）。
求导 $g'(\theta) = 3\sin^2\theta\cos\theta$，在 $0$ 和 $\pi$ 处导数全为 $0$，线性判据失效。直接考察圆周符号：

- 上半圆 $\theta \in (0, \pi)$：$\sin\theta > 0 \implies \dot{\theta} > 0$，箭头逆时针从 $0$ 流向 $\pi$；
- 下半圆 $\theta \in (\pi, 2\pi)$：$\sin\theta < 0 \implies \dot{\theta} < 0$，箭头顺时针从 $0$（即 $2\pi$）流向 $\pi$。

两侧箭头都在 $\theta_1^* = 0$ 处背离、在 $\theta_2^* = \pi$ 处汇合，故 **$\theta_1^* = 0$ 不稳定，$\theta_2^* = \pi$ 渐近稳定**。

**易错提醒**：画圆周相图时，标出 $\theta = 0$（最右端）和 $\theta = \pi$（最左端）即可，把 $\theta = 0$ 和 $2\pi$ 算成两个不动点会违背圆周拓扑定义。

</details>

**思考题 2（圆周上的对称破缺叉式分岔）**：考虑浸在流体中且自身绕竖直轴高速旋转的圆环上的小珠过阻尼模型：

$$
\dot{\theta} = \sin\theta(\gamma\cos\theta - 1), \qquad \gamma \ge 0,\ \theta \in [0, 2\pi)
$$

求该圆周系统在 $\gamma$ 从 $0$ 增大到大于 $1$ 的过程中，所有不动点的位置、稳定性，以及在临界值 $\gamma_c$ 处发生了什么类型的分岔。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先提取 $\sin\theta = 0$ 的固定不动点 $\theta = 0, \pi$，再看括号 $\cos\theta = 1/\gamma$ 何时在圆周上产生新根。

**完整解答**：

令 $f(\theta, \gamma) = \sin\theta(\gamma\cos\theta - 1) = 0$：

1. **固定不动点**：$\sin\theta = 0$ 给出最低点 $\theta_0^* = 0$ 与最高点 $\theta_\pi^* = \pi$，对一切 $\gamma \ge 0$ 恒存在。
2. **新分支不动点**：$\cos\theta = \frac{1}{\gamma}$。
   - 当 $0 \le \gamma \le 1$ 时（$\gamma = 1$ 时重合于 $\theta = 0$），无额外不动点；
   - 当 $\gamma > 1$ 时，$\frac{1}{\gamma} \in (0, 1)$，在 $\theta = 0$ 两侧对称分裂出两个新不动点：$\theta_+^* = \arccos\left(\frac{1}{\gamma}\right) \in \left(0, \frac{\pi}{2}\right)$ 与 $\theta_-^* = 2\pi - \arccos\left(\frac{1}{\gamma}\right) \in \left(\frac{3\pi}{2}, 2\pi\right)$。

3. **求导判稳定性**：
   $f_\theta(\theta, \gamma) = \cos\theta(\gamma\cos\theta - 1) - \gamma\sin^2\theta$。
   - 在最高点 $\theta_\pi^* = \pi$ 处：$f_\theta(\pi, \gamma) = (-1)(-\gamma - 1) - 0 = \gamma + 1 > 0$，对一切 $\gamma \ge 0$ 恒**不稳定**。
   - 在最低点 $\theta_0^* = 0$ 处：$f_\theta(0, \gamma) = 1 \cdot (\gamma - 1) = \gamma - 1$。故 $0 \le \gamma < 1$ 时**稳定**；$\gamma > 1$ 时**不稳定**。
   - 在对称侧立点 $\theta_\pm^*$ 处（$\gamma > 1$，$\gamma\cos\theta_\pm^* = 1$）：

$$
f_\theta(\theta_\pm^*, \gamma) = 0 - \gamma\left(1 - \frac{1}{\gamma^2}\right) = -\frac{\gamma^2 - 1}{\gamma} < 0
$$

   故新长出的两个对称侧立平衡位置 $\theta_\pm^*$ 均**渐近稳定**！

综上，当转速参数穿过临界值 **$\gamma_c = 1$** 时，最低点 $\theta^* = 0$ 从稳定变为不稳定，并对称长出两个稳定不动点，发生了**超临界叉式分岔**（离心力战胜重力把小珠甩向圆环左右两侧）。

**易错提醒**：圆周共有两处 $\sin\theta = 0$ 的点（$0$ 和 $\pi$），分岔只发生在 $\theta = 0$ 处，而最高点 $\theta = \pi$ 全程置身事外保持不稳定。

</details>

**思考题 3（耦合振子失锁后的拍频周期计算）**：设有两个非对称耦合的相位振子，演化方程为：

$$
\begin{cases}
\dot{\theta}_1 = \omega_1 + K_1\sin(\theta_2 - \theta_1) \\
\dot{\theta}_2 = \omega_2 + K_2\sin(\theta_1 - \theta_2)
\end{cases}
$$

其中固有频率 $\omega_1 = 9,\ \omega_2 = 4$，耦合常数为 $K_1 = 1,\ K_2 = 2$。
(1) 写出相位差 $\phi = \theta_1 - \theta_2$ 满足的圆周微分方程，判断两振子能否锁相；
(2) 若能锁相，求出稳定锁相角与共同振荡频率；若不能锁相，求出相位差滑移一周（产生一次拍频）的精确时间周期 $T$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：两式相减化为关于 $\phi = \theta_1 - \theta_2$ 的单变量方程，注意 $\sin(\theta_2 - \theta_1) = -\sin\phi$，不要把耦合项符号合并反了。

**完整解答**：

**(1) 相位差方程与锁相判定**：
将第一式减去第二式：

$$
\begin{aligned}
\dot{\phi} = \dot{\theta}_1 - \dot{\theta}_2 &= (\omega_1 - \omega_2) + K_1\sin(-\phi) - K_2\sin(\phi) \\
&= (\omega_1 - \omega_2) - (K_1 + K_2)\sin\phi
\end{aligned}
$$

代入给定数值 $\omega_1 - \omega_2 = 9 - 4 = 5$，$K_1 + K_2 = 1 + 2 = 3$，得到：

$$
\dot{\phi} = 5 - 3\sin\phi
$$

由于驱动频差 $\omega_{\text{eff}} = 5 > a_{\text{eff}} = 3$，对一切 $\phi \in [0, 2\pi)$ 均有 $\dot{\phi} \ge 5 - 3 = 2 > 0$，圆周上无不动点，因此两振子**无法锁相**，1 号振子持续比 2 号振子跑得快。

**(2) 精确拍频周期计算**：
套用非均匀振子旋转周期公式 $T = \int_0^{2\pi} \frac{d\phi}{\omega_{\text{eff}} - a_{\text{eff}}\sin\phi} = \frac{2\pi}{\sqrt{\omega_{\text{eff}}^2 - a_{\text{eff}}^2}}$（正好构成 $3\text{–}4\text{–}5$ 勾股数）：

$$
T = \frac{2\pi}{\sqrt{5^2 - 3^2}} = \frac{2\pi}{4} = \frac{\pi}{2}
$$

即每隔精确时间 $T = \frac{\pi}{2}$，1 号振子的相位就会比 2 号整整多超出一圈 $2\pi$。

**易错提醒**：非对称耦合时，两个耦合项在相减后是**相加增强**为 $(K_1 + K_2)\sin\phi$，而不是相减抵消成 $(K_1 - K_2)\sin\phi$！物理上“1 往 2 靠”和“2 往 1 靠”都在缩减两者的差距。

</details>
