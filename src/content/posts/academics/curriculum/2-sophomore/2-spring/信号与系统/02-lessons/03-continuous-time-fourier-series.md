---
title: "第 3 讲：连续周期信号的傅里叶级数"
description: "打通三角形式与复指数形式傅里叶级数，掌握周期矩形波 Sa 包络推导、四类波形对称性速判、Gibbs 现象与功率谱 Parseval 定理。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

上一讲我们证明了：在长度为 $T_1$ 的区间上，以基波角频率 $\omega_1 = \frac{2\pi}{T_1}$ 及其整数倍谐波 $n\omega_1$ 构成的三角函数集和复指数函数集，是两套天然完备的正交坐标轴。

现在，把这个数学工具直接对准任意满足工程光滑性条件的**连续周期信号 $f(t) = f(t + T_1)$**：只要在一个周期内算出正交投影系数，由于基函数自身都以 $T_1$ 为周期，拼出来的无穷级数就会在整条时间轴 $(-\infty, +\infty)$ 上自动同步重复，完美复现原周期波形。这就是**连续时间傅里叶级数（CTFS）**。

它从物理上告诉我们：无论方波、锯齿波还是心电图波形长得有多棱角分明，只要具有周期 $T_1$，就全都是由**直流分量、基波 $\omega_1$ 以及二次、三次等整数倍谐波 $n\omega_1$** 按特定幅度和初相叠加出来的。

## 一、傅里叶级数的三种等价形式与系数互化

设周期信号 $f(t)$ 的周期为 $T_1$，基波角频率 $\omega_1 = \frac{2\pi}{T_1}$，积分区间任取一个完整周期 $T_1$（如 $(-\frac{T_1}{2}, \frac{T_1}{2})$ 或 $(0, T_1)$）。

### 1. 三角形式与余弦幅相形式

直接将上一讲的投影公式 $c_n = \frac{\langle f, \varphi_n \rangle}{K_n}$（直流 $K_0 = T_1$，正余弦 $K_n = \frac{T_1}{2}$）代入，得到**三角形式傅里叶级数**（采用教材标准约定，常数项写为 $\frac{a_0}{2}$ 以统一积分公式）：

$$
f(t) = \frac{a_0}{2} + \sum_{n=1}^{\infty} \big[ a_n \cos(n\omega_1 t) + b_n \sin(n\omega_1 t) \big]
$$

其中各项系数为：

$$
\frac{a_0}{2} = \frac{1}{T_1} \int_{T_1} f(t)\,\mathrm{d}t, \quad a_n = \frac{2}{T_1} \int_{T_1} f(t)\cos(n\omega_1 t)\,\mathrm{d}t, \quad b_n = \frac{2}{T_1} \int_{T_1} f(t)\sin(n\omega_1 t)\,\mathrm{d}t
$$

注意直流项 $\frac{a_0}{2}$ 其实就是第 1 讲学过的区间直流均值（因此 $a_0 = \frac{2}{T_1}\int_{T_1} f(t)\,\mathrm{d}t$ 恰好符合 $a_n$ 在 $n = 0$ 时的通式，这也是为什么要除个 $2$ 的原因）。把同一频率 $n\omega_1$ 的余弦和正弦用辅助角合并，即得物理意义最直观的**同频余弦（单边）形式**：

$$
f(t) = C_0 + \sum_{n=1}^{\infty} C_n \cos(n\omega_1 t + \varphi_n)
$$

其中 $C_0 = \frac{a_0}{2}$，第 $n$ 次谐波的真实物理振幅为 $C_n = \sqrt{a_n^2 + b_n^2} \ge 0$，且 $a_n = C_n \cos\varphi_n$，$b_n = -C_n \sin\varphi_n$（注意余弦和差公式 $\cos(\alpha + \varphi) = \cos\alpha\cos\varphi - \sin\alpha\sin\varphi$ 中间的负号！求相位 $\varphi_n = \operatorname{atan2}(-b_n, a_n)$ 时要结合 $(a_n, -b_n)$ 所在象限定角）。

### 2. 复指数形式与双边频谱关系

三角形式积分时要分头算 $\cos$ 和 $\sin$，在推导性质时非常笨重。改用复指数完备正交集 $\{e^{jn\omega_1 t}\}_{n=-\infty}^{+\infty}$（模方统一为 $K_n = T_1$），正逆公式立刻对称浓缩成两行：

$$
f(t) = \sum_{n=-\infty}^{+\infty} F_n e^{jn\omega_1 t}, \qquad F_n = \frac{1}{T_1} \int_{T_1} f(t) e^{-jn\omega_1 t} \,\mathrm{d}t
$$

这里出现了初学者最困惑的**“负频率”**（$n < 0$）。负频率并不是物理世界里时光倒流的振动，而是欧拉公式拆解实正弦波产生的数学配对：将 $e^{-jn\omega_1 t} = \cos(n\omega_1 t) - j\sin(n\omega_1 t)$ 代入 $F_n$ 的积分式，对比 $a_n, b_n$ 的定义，对任意实信号 $f(t)$ 立得（$n \ge 1$）：

$$
F_0 = \frac{a_0}{2} = C_0, \qquad F_n = \frac{a_n - j b_n}{2} = \frac{1}{2}C_n e^{j\varphi_n}, \qquad F_{-n} = \frac{a_n + j b_n}{2} = F_n^* = \frac{1}{2}C_n e^{-j\varphi_n}
$$

你看，$n$ 与 $-n$ 两项加在一起：$F_n e^{jn\omega_1 t} + F_{-n} e^{-jn\omega_1 t} = \frac{1}{2}C_n e^{j(n\omega_1 t + \varphi_n)} + \frac{1}{2}C_n e^{-j(n\omega_1 t + \varphi_n)} = C_n \cos(n\omega_1 t + \varphi_n)$！在复平面上，一顺一逆两个转速相同、模长各占一半 $\frac{1}{2}C_n$ 的旋转相量，虚部时刻抵消，实部叠加出真实世界里振幅为 $C_n$ 的余弦振荡。

由此得到画频谱图时的核心准则：

- **单边谱**（横轴 $n\omega_1 \ge 0$）：只画非负频率，直流高度为 $\lvert C_0 \rvert$，各次谐波谱线高度为 $C_n$；
- **双边谱**（横轴 $-\infty < n\omega_1 < +\infty$）：直流高度不变仍为 $\lvert F_0 \rvert = \lvert C_0 \rvert$，其余每根正谐波高度劈成两半，对称分给 $\pm n\omega_1$（$\lvert F_n \rvert = \lvert F_{-n} \rvert = \frac{1}{2}C_n$），且实信号的**双边幅度谱 $\lvert F_n \rvert$ 必为偶对称，双边相位谱 $\varphi_n$ 必为奇对称**。
- **连续周期信号的频谱特征**（2020 春 A 卷选择题原题）：只在离散点 $\omega = n\omega_1$ 上有谱线，且包络随 $n \to \pm\infty$ 衰减趋于零，因此具有**离散性、非周期性**。

## 二、典型算例：周期矩形脉冲与时宽-带宽反比律

我们亲手把最经典的**周期偶对称矩形脉冲序列**从头算到底：设周期为 $T_1$（$\omega_1 = \frac{2\pi}{T_1}$），在中心一个周期 $\left(-\frac{T_1}{2}, \frac{T_1}{2}\right)$ 内，信号在 $\lvert t \rvert < \frac{\tau}{2}$ 处取高度 $E$，其余位置为 $0$（占空比为 $\frac{\tau}{T_1}$）。

1. 当 $n = 0$ 时，直流分量就是矩形面积除以周期：$F_0 = \frac{1}{T_1}\int_{-\tau/2}^{\tau/2} E\,\mathrm{d}t = \frac{E\tau}{T_1}$；
2. 当 $n \neq 0$ 时，直接积分复指数（也可利用欧拉公式合并奇对称虚部）：

$$
F_n = \frac{1}{T_1} \int_{-\tau/2}^{\tau/2} E e^{-jn\omega_1 t}\,\mathrm{d}t = \frac{E}{T_1} \left[ \frac{e^{-jn\omega_1 t}}{-jn\omega_1} \right]_{-\tau/2}^{\tau/2} = \frac{E}{T_1} \cdot \frac{e^{jn\omega_1 \tau/2} - e^{-jn\omega_1 \tau/2}}{2j \cdot \frac{n\omega_1}{2}} = \frac{E\tau}{T_1} \operatorname{Sa}\!\left( \frac{n\omega_1 \tau}{2} \right)
$$

因为 $\operatorname{Sa}(0) = 1$，$n = 0$ 自然包含在这个通式里！仔细端详 $F_n = \frac{E\tau}{T_1} \operatorname{Sa}\!\left(\frac{n\omega_1 \tau}{2}\right)$ 这根公式，它藏着整门课频谱分析最核心的物理直觉：

- **谱线间隔 $\Delta\omega = \omega_1 = \frac{2\pi}{T_1}$ 只取决于周期 $T_1$**：若保持脉宽 $\tau$ 不变、把周期 $T_1$ 拉大一倍，谱线密度翻倍（间距减半），每根谱线高度减半，但外层包络曲线的形状和过零点位置纹丝不动！（想象 $T_1 \to \infty$ 时谱线挤成连续曲线，就是下一讲的傅里叶变换。）
- **频谱包络过零点与有效带宽只取决于脉宽 $\tau$**：令 $\frac{\omega \tau}{2} = k\pi$，第一个过零点出现在 $\omega = \frac{2\pi}{\tau}$（即 $f = \frac{1}{\tau}$）。工程上把主瓣区间 $\left[0, \frac{2\pi}{\tau}\right]$ 内的能量（占总能量约 $90\%$ 以上）对应宽度定义为脉冲的**等效频带宽度 $B = \frac{1}{\tau}$**（Hz）。脉宽 $\tau$ 越窄（时域脉冲越尖锐），频谱主瓣 $\frac{2\pi}{\tau}$ 就越宽——**信号在时域压缩，必然在频域展宽**。
- 如果矩形脉冲没有居中，而是向右平移了 $t_0$（例如起点在 $0$、终点在 $\tau$，即中心在 $t_0 = \frac{\tau}{2}$），换元积分会发现新的系数只是乘上了一个纯相位因子 $F'_n = F_n e^{-jn\omega_1 t_0}$：**时移绝对不改变幅度谱 $\lvert F_n \rvert$，只给第 $n$ 次谐波附加线性相移 $-n\omega_1 t_0$**。

**思考与小练**：设偶对称周期三角波 $f(t)$ 的周期为 $T_1 = 4$（基频 $\omega_1 = \frac{\pi}{2}$），在中心一个周期 $[-2, 2]$ 上定义为 $f(t) = 1 - \lvert t \rvert$（在 $t = 0$ 处取峰值 $1$，在 $t = \pm 1$ 处过零，在 $t = \pm 2$ 处取谷值 $-1$，改编自第 2 次作业第 1 题）。求 $f(t)$ 的三角形式傅里叶级数，并说明为什么它的谐波系数按 $\frac{1}{n^2}$ 衰减而周期矩形波只按 $\frac{1}{n}$ 衰减。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先观察 $[-2, 2]$ 上的波形——它不仅是偶函数（$b_n = 0$，且平均面积直流项 $\frac{a_0}{2} = 0$），平移半周期 $2$ 后还满足 $f(t + 2) = -f(t)$！直接锁定只需在四分之一周期 $[0, 1]$ 上积分乘 $4$ 倍即可算出奇次余弦系数 $a_n$（或者对它求导变成周期方波，利用求导关系秒出系数！）。

**完整解答**：

**方法一（直接积分法）**：因 $f(t)$ 为偶函数且一个周期内正负三角形面积相等，故 $\frac{a_0}{2} = 0,\; b_n = 0$。在 $[0, 2]$ 上 $f(t) = 1 - t$，关于中点 $t = 1$ 中心奇对称，故偶次项 $a_{2k} = 0$；当 $n = 2k - 1$ 为奇数时，半周期积分翻倍缩到 $[0, 1]$ 的 $2$ 倍（即全周期的 $4$ 倍除以 $T_1 = 4$）：

$$
a_n = \frac{4}{4} \int_{0}^{2} (1 - t)\cos\!\left(\frac{n\pi}{2}t\right)\mathrm{d}t = 2 \int_{0}^{1} (1 - t)\cos\!\left(\frac{n\pi}{2}t\right)\mathrm{d}t
$$

分部积分（注意奇数 $n$ 有 $\cos\!\left(\frac{n\pi}{2}\right) = 0$，$\cos(0) = 1$）：

$$
a_n = 2\left[ \frac{(1 - t)\sin\!\left(\frac{n\pi}{2}t\right)}{\frac{n\pi}{2}} + \frac{\cos\!\left(\frac{n\pi}{2}t\right)}{\left(\frac{n\pi}{2}\right)^2} \right]_{0}^{1} = 2\left[ 0 - \frac{1}{\left(\frac{n\pi}{2}\right)^2} \right] \text{?}
$$

慢着！检查最后一项符号：$\int \sin(at)\,\mathrm{d}t = -\frac{1}{a}\cos(at)$，分部积分 $\int_0^1 (1-t)\,\mathrm{d}\!\left[\frac{\sin(at)}{a}\right] = 0 - \int_0^1 (-1)\frac{\sin(at)}{a}\,\mathrm{d}t = \left[-\frac{\cos(at)}{a^2}\right]_0^1 = \frac{1 - \cos(a)}{a^2}$！代入 $a = \frac{n\pi}{2}$（奇数 $n$ 时 $\cos\!\left(\frac{n\pi}{2}\right) = 0$），得 $a_n = 2 \cdot \frac{1}{(n\pi/2)^2} = \frac{8}{n^2 \pi^2} > 0$！故三角形式展开为：

$$
f(t) = \frac{8}{\pi^2} \sum_{k=1}^{\infty} \frac{1}{(2k - 1)^2} \cos\!\left[\frac{(2k - 1)\pi}{2}t\right]
$$

**方法二（求导化方波秒算法，零分部积分失误！）**：对 $f(t)$ 求一次导，在 $(-2, 0)$ 斜率为 $+1$、在 $(0, 2)$ 斜率为 $-1$，恰为幅值 $1$ 的奇对称周期方波 $g(t) = -\frac{4}{\pi}\sum_{k=1}^\infty \frac{1}{2k-1}\sin\!\left[\frac{(2k-1)\pi}{2}t\right]$！逐项从 $0$ 积分（常数项为 $0$）：$-\frac{4}{n\pi} \div \left(-\frac{n\pi}{2}\right) = \frac{8}{n^2 \pi^2}$，一秒钟验出正号完全正确！这也揭示了衰减快慢的本质：矩形波有阶跃跳变（一阶导即出冲激），系数按 $\frac{1}{n}$ 慢衰减；三角波处处连续、只在折角处斜率跳变（二阶导才出冲激），多积了一次分就多除了一次 $n$，故按 $\frac{1}{n^2}$ 快速收敛。

**易错提醒**：手算分部积分最容易弄反第二项正负号——因为 $f(0) = 1 > 0$ 在原点凸起，基波余弦系数 $a_1$ 必定严格为正（$+\frac{8}{\pi^2}$），考场上用 $t = 0$ 处的凹凸方向做一次正负号直觉校验，立刻就能抓出积分符号笔误！

</details>

## 三、波形对称性速判谐波成分（期末必考）

考场上遇到判断傅里叶级数含有哪些分量（或求系数前化简积分），第一步永远不是低头硬积，而是看一个周期内的**对称性**：

| 对称类型 | 时域判据 | 含有的谐波项与系数特征 | 半周期积分简化 |
| --- | --- | --- | --- |
| **偶函数** | $f(-t) = f(t)$ | 仅含直流与**余弦项**（$b_n = 0$）；$F_n$ 为实偶序列 | $a_n = \frac{4}{T_1}\int_0^{T_1/2} f(t)\cos(n\omega_1 t)\,\mathrm{d}t$ |
| **奇函数** | $f(-t) = -f(t)$ | 直流 $a_0 = 0$ 且 $a_n = 0$，仅含**正弦项**；$F_n$ 为纯虚奇序列 | $b_n = \frac{4}{T_1}\int_0^{T_1/2} f(t)\sin(n\omega_1 t)\,\mathrm{d}t$ |
| **奇谐函数（半波镜像对称）** | $f\!\left(t \pm \frac{T_1}{2}\right) = -f(t)$ | 直流与所有**偶次谐波全为 $0$**（$a_{2k}=b_{2k}=F_{2k}=0$），**仅含奇次谐波** $n = 1, 3, 5, \dots$ | 奇数 $n$ 时积分翻倍缩到 $\int_0^{T_1/2}$ |
| **偶谐函数（半波重复）** | $f\!\left(t \pm \frac{T_1}{2}\right) = f(t)$ | 所有**奇次谐波全为 $0$**，仅含直流与偶次谐波（本质是周期减半成了 $T_1/2$） | 直接按新周期 $T'_1 = T_1/2$ 计算 |

为什么满足 $f\!\left(t + \frac{T_1}{2}\right) = -f(t)$ 就一定没有偶次谐波？我们花两行推一遍就终身难忘：把积分区间拆成前半周期 $\left(0, \frac{T_1}{2}\right)$ 和后半周期 $\left(\frac{T_1}{2}, T_1\right)$，对后半段令 $\tau = t - \frac{T_1}{2}$，利用 $e^{-jn\omega_1(\tau + T_1/2)} = e^{-jn\omega_1 \tau} e^{-jn\pi} = (-1)^n e^{-jn\omega_1 \tau}$：

$$
F_n = \frac{1}{T_1} \int_{0}^{T_1/2} f(t)e^{-jn\omega_1 t}\,\mathrm{d}t + \frac{1}{T_1} \int_{0}^{T_1/2} \big[-f(\tau)\big](-1)^n e^{-jn\omega_1 \tau}\,\mathrm{d}\tau = \frac{1 - (-1)^n}{T_1} \int_{0}^{T_1/2} f(t)e^{-jn\omega_1 t}\,\mathrm{d}t
$$

你看分子 $1 - (-1)^n$：只要 $n$ 是偶数（含 $n = 0$），$1 - 1 = 0$，偶次谐波瞬间团灭；当 $n$ 是奇数时，$1 - (-1) = 2$，只需算半个周期乘 2 即可！

更妙的是，**奇偶性与奇谐性可以叠加使用**！例如 2020 春 A 卷选择题：一个周期方波在 $(0, T_1/2)$ 取 $+1$、在 $(-T_1/2, 0)$ 取 $-1$，它既是**奇函数**（排除直流与全部余弦项），又是**奇谐函数**（平移半周期变负号，排除全部偶次项），两者一交集，立刻断定它的傅里叶级数**只含正弦分量的奇次谐波**！

还有一种隐藏的偶对称/奇对称叫**平移后对称**：若原图既不奇也不偶，但扣掉直流常数后上下对称，或者左右平移一点就变成奇/偶函数，说明它原本的谐波阶次（奇次/偶次）与标准奇偶波形一致，只是平移把纯正弦/余弦旋转成了正余弦混合。

**思考与小练**：
（1）（2023 春 A 卷选择真题）已知 $x(t)$ 是以 $T$ 为周期的任意周期信号，构造新信号 $y(t) = x(t) - x\!\left(t + \frac{5}{2}T\right)$，判断 $y(t)$ 的傅里叶级数中含有哪些谐波分量；
（2）（第 2 次作业经典题）已知周期为 $T$ 的信号 $f(t)$ 在前四分之一周期 $\left[0, \frac{T}{4}\right]$ 上是斜率为 $1$ 的斜坡 $f(t) = t$。若要求 $f(t)$ 同时满足“是偶函数”且“仅含奇次谐波”，请写出它在其余三段 $\left[\frac{T}{4}, \frac{T}{2}\right]$、$\left[\frac{T}{2}, \frac{3T}{4}\right]$、$\left[\frac{3T}{4}, T\right]$ 上的分段解析式。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：（1）先利用 $x(t)$ 周期为 $T$ 化简 $\frac{5}{2}T = 2T + \frac{1}{2}T$，再检验 $y(t + \frac{T}{2})$ 与 $y(t)$ 的符号关系；（2）“仅含奇次谐波”等价于奇谐条件 $f(t + \frac{T}{2}) = -f(t)$，结合偶函数 $f(T - t) = f(-t) = f(t)$，像折纸一样把 $\left[0, \frac{T}{4}\right]$ 镜像过去！

**完整解答**：

**（1）** 因为 $x(t)$ 以 $T$ 为周期，平移整数倍周期 $2T$ 不改变函数值，所以：

$$
y(t) = x(t) - x\!\left(t + 2T + \frac{T}{2}\right) = x(t) - x\!\left(t + \frac{T}{2}\right)
$$

检验半周期平移后的 $y\!\left(t + \frac{T}{2}\right)$：

$$
y\!\left(t + \frac{T}{2}\right) = x\!\left(t + \frac{T}{2}\right) - x(t + T) = x\!\left(t + \frac{T}{2}\right) - x(t) = -y(t)
$$

可见无论 $x(t)$ 长什么样，$y(t)$ 恒满足奇谐函数定义！因此 $y(t)$ 的傅里叶级数中**只可能含有奇次谐波**（不含直流和任何偶次谐波）。

**（2）** 我们分三步“折纸”补全 $[0, T]$：

- 第一步定 $\left[\frac{3T}{4}, T\right]$：利用偶函数性质与周期性 $f(t) = f(-t) = f(T - t)$。当 $t \in \left[\frac{3T}{4}, T\right]$ 时，$T - t \in \left[0, \frac{T}{4}\right]$，故 $f(t) = T - t$；
- 第二步定 $\left[\frac{T}{4}, \frac{T}{2}\right]$：利用奇谐条件 $f(t) = -f\!\left(t + \frac{T}{2}\right)$。当 $t \in \left[\frac{T}{4}, \frac{T}{2}\right]$ 时，$t + \frac{T}{2} \in \left[\frac{3T}{4}, T\right]$，代入上一步结果得 $f(t) = -\left[T - \left(t + \frac{T}{2}\right)\right] = t - \frac{T}{2}$；
- 第三步定 $\left[\frac{T}{2}, \frac{3T}{4}\right]$：当 $t \in \left[\frac{T}{2}, \frac{3T}{4}\right]$ 时，$t - \frac{T}{2} \in \left[0, \frac{T}{4}\right]$，由 $f(t) = -f\!\left(t - \frac{T}{2}\right)$ 得 $f(t) = -\left(t - \frac{T}{2}\right) = \frac{T}{2} - t$。

汇总起来，这是一个在 $t = \frac{T}{4}$ 处由 $+\frac{T}{4}$ 跳变到 $-\frac{T}{4}$、在 $t = \frac{3T}{4}$ 处由 $-\frac{T}{4}$ 跳变回 $+\frac{T}{4}$ 的对称锯齿折线。

**易错提醒**：在补全四分之一周期波形时，记住两个对称轴——偶函数关于半周期中点 $t = \frac{T}{2}$ **左右偶对称**（$f(T - t) = f(t)$）；若同时又是奇谐函数，则必然关于四分之一周期点 $t = \frac{T}{4}$ **中心奇对称**（$f\!\left(\frac{T}{2} - t\right) = -f(t)$），直接绕 $\left(\frac{T}{4}, 0\right)$ 旋转 $180^\circ$ 就能秒画出第二段！

</details>

## 四、收敛条件、Gibbs 现象与周期信号功率谱

### 1. Dirichlet 条件与 Gibbs 过冲现象

并不是数学家构造出的所有病态周期函数都能展开成收敛的傅里叶级数。工程信号要使傅里叶级数收敛，需满足**狄利克雷（Dirichlet）充分条件**（在一周期内）：

1. 绝对可积：$\int_{T_1} \lvert f(t) \rvert\,\mathrm{d}t < \infty$（排除了周期重复的 $\frac{1}{t}$ 这类无界发散奇点）；
2. 只有有限个极值点（排除了 $\sin\!\left(\frac{1}{t}\right)$ 这类在有限区间内无穷次高频震荡的波形）；
3. 只有有限个第一类间断点（左右极限均存在且有限）。

满足 Dirichlet 条件时，级数在连续点严格收敛于原值 $f(t)$，而在跳变间断点 $t_0$ 处，对称的正余弦和会自动取**左右极限的算术平均值**：

$$
S(t_0) = \frac{f(t_0^-) + f(t_0^+)}{2}
$$

那么，如果我们用有限的前 $N$ 次谐波部分和 $S_N(t) = \sum_{n=-N}^{N} F_n e^{jn\omega_1 t}$ 去逼近带有垂直跳变的周期方波，会发生什么？看下面这张叠加了 1 项、2 项和 3 项有效谐波的实测对比图：

![方波用不同数量傅里叶级数项逼近的对比](/images/academics/signals-and-systems/lessons/fourier-series-approximation.png)

随着项数 $N$ 增加，平坦段的波纹越来越小，振荡向跳变边缘挤压得越来越窄；**但在跳变点两侧紧邻处的最高过冲尖峰却死活降不下去**——哪怕令 $N \to \infty$，这个最大过冲幅度始终稳定在**总跳变高度 $\Delta = \lvert f(t_0^+) - f(t_0^-) \rvert$ 的约 $8.95\%$（常记作约 $9\%$）**，仅是尖峰宽度收缩成测度为零的一根针（因此均方误差能量仍趋于 $0$，不违背 Parseval 定理）。这就是著名的**吉布斯（Gibbs）现象**，后面第 12、13 讲里频域理想低通滤波器对图像边缘造成的“振铃伪影”，正是 Gibbs 现象在空域的翻版。

### 2. 波形光滑度与谐波衰减阶次、Parseval 功率定理

看波形还能一眼看出谐波幅度 $\lvert F_n \rvert$ 随 $n \to \infty$ 衰减得有多快：

- 若波形本身含冲激串（如周期冲激序列），$\lvert F_n \rvert \sim O(1)$ 恒定不衰减；
- 若波形有有限跳变（如周期方波、锯齿波，求一次导就出冲激），$\lvert F_n \rvert \sim O\!\left(\frac{1}{n}\right)$，高频拖尾很长，收敛慢且有 Gibbs 过冲；
- 若波形处处连续、但折角处斜率跳变（如周期对称三角波，求两次导才出冲激），$\lvert F_n \rvert \sim O\!\left(\frac{1}{n^2}\right)$，仅靠前 3 项谐波就能拟得非常圆润！

最后，把上一讲的 Parseval 能量等式两边同除以周期 $T_1$，即得**周期信号的帕斯瓦尔功率守恒定理**：

$$
P = \frac{1}{T_1} \int_{T_1} \lvert f(t) \rvert^2 \,\mathrm{d}t = \sum_{n=-\infty}^{+\infty} \lvert F_n \rvert^2 = C_0^2 + \frac{1}{2}\sum_{n=1}^{\infty} C_n^2 = \left(\frac{a_0}{2}\right)^2 + \frac{1}{2}\sum_{n=1}^{\infty} (a_n^2 + b_n^2)
$$

时域算出来的总平均功率，分毫不差地等于直流功率 $C_0^2$ 与各次谐波平均功率 $\frac{1}{2}C_n^2 = \lvert F_n \rvert^2 + \lvert F_{-n} \rvert^2$ 的总和。如果让周期信号通过一个截止频率为 $\omega_c$ 的理想低通滤波器，输出信号的平均功率根本不用回时域求积分，直接把落在 $\lvert n\omega_1 \rvert \le \omega_c$ 通带内的 $\lvert F_n \rvert^2$ 加起来就完事了！

**思考与小练**：设周期奇对称方波 $f(t)$ 的周期为 $T_1 = 2\pi$（$\omega_1 = 1$），在一个周期 $(-\pi, \pi)$ 内定义为 $f(t) = \begin{cases} -1, & -\pi < t < 0 \\ 1, & 0 < t < \pi \end{cases}$。
（1）求 $f(t)$ 的三角形式与复指数形式傅里叶级数，并指出在间断点 $t = 0$ 处级数的收敛值以及有限项截断时的最大峰值约为多少；
（2）若将该方波输入一个截止角频率为 $\omega_c = 4\text{ rad/s}$、通带增益为 $1$ 的理想低通滤波器，求输出信号 $y(t)$ 的平均功率占原输入方波总功率的百分比（保留一位小数），并顺手推导出欧拉级数 $\sum_{k=1}^{\infty} \frac{1}{(2k-1)^2}$ 的精确值。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：（1）先判对称性：$f(t)$ 既是奇函数又是奇谐函数，只有正弦奇次项 $b_{2k-1} \neq 0$，半周期积分秒出；注意跳变总高度是 $1 - (-1) = 2$，别算成 $1$！（2）通带 $\lvert \omega \rvert \le 4$ 只放行 $n = \pm 1, \pm 3$ 两次奇谐波，用 Parseval 定理直接累加功率。

**完整解答**：

**（1）求傅里叶级数与 Gibbs 峰值**：因 $f(t)$ 为奇函数，$a_0 = 0$，$a_n = 0$；又因 $f(t + \pi) = -f(t)$ 为奇谐函数，偶次项 $b_{2k} = 0$。对奇数 $n = 2k - 1$（$k = 1, 2, \dots$）：

$$
b_n = \frac{4}{2\pi} \int_{0}^{\pi} 1 \cdot \sin(nt)\,\mathrm{d}t = \frac{2}{\pi} \cdot \frac{1 - \cos(n\pi)}{n} = \frac{4}{n\pi}
$$

故三角形式展开为：

$$
f(t) = \frac{4}{\pi} \sum_{k=1}^{\infty} \frac{\sin[(2k-1)t]}{2k - 1} = \frac{4}{\pi}\left( \sin t + \frac{1}{3}\sin 3t + \frac{1}{5}\sin 5t + \dots \right)
$$

由 $F_n = \frac{a_n - j b_n}{2} = -j\frac{b_n}{2}$，复指数形式系数为：当 $n$ 为奇数（含正负奇数）时 $F_n = \frac{2}{jn\pi} = -j\frac{2}{n\pi}$，当 $n$ 为偶数时 $F_n = 0$。
在间断点 $t = 0$ 处，级数收敛于 $\frac{f(0^-) + f(0^+)}{2} = \frac{-1 + 1}{2} = 0$。跳变量 $\Delta = 1 - (-1) = 2$，由 Gibbs 现象，过冲量约为 $2 \times 8.95\% \approx 0.179$，因此在 $t = 0^+$ 右侧附近的最大峰值约为 $1 + 0.179 \approx 1.18$。

**（2）低通滤波功率占比与级数求和**：先对照输入与滤波后的谐波项：

- 原方波处处 $\lvert f(t) \rvert^2 = 1$，总平均功率 $P_{\mathrm{in}} = \frac{1}{2\pi}\int_{-\pi}^{\pi} 1^2\,\mathrm{d}t = 1$。
- 截止频率 $\omega_c = 4$，保留的谐波频率满足 $\lvert n \cdot 1 \rvert \le 4$，非零奇次项仅有基波 $n = 1$（振幅 $b_1 = \frac{4}{\pi}$）和三次谐波 $n = 3$（振幅 $b_3 = \frac{4}{3\pi}$）。输出信号为 $y(t) = \frac{4}{\pi}\sin t + \frac{4}{3\pi}\sin 3t$，其平均功率为：

$$
P_{\mathrm{out}} = \frac{1}{2}b_1^2 + \frac{1}{2}b_3^2 = \frac{1}{2}\left( \frac{16}{\pi^2} + \frac{16}{9\pi^2} \right) = \frac{80}{9\pi^2} \approx 0.9006
$$

故仅保留前两个奇次谐波就已经拿下了原方波 **$90.1\%$** 的总功率！
令无穷项功率和等于总功率 $1$：$\frac{1}{2}\sum_{k=1}^{\infty} \left(\frac{4}{(2k-1)\pi}\right)^2 = 1 \implies \frac{8}{\pi^2}\sum_{k=1}^{\infty} \frac{1}{(2k-1)^2} = 1$，即得 $\sum_{k=1}^{\infty} \frac{1}{(2k-1)^2} = \frac{\pi^2}{8}$。

**易错提醒**：用三角系数算功率时千万别漏掉求和号前面的 $\frac{1}{2}$（正弦平方一个周期的均值是 $\frac{1}{2}$，只有直流项不乘 $\frac{1}{2}$）；若用复指数系数算，则必须把正负对称的 $\lvert F_1 \rvert^2 + \lvert F_{-1} \rvert^2 = 2 \times \left(\frac{2}{\pi}\right)^2 = \frac{8}{\pi^2}$ 成对全加上！

</details>
