---
title: "第 4 讲：连续时间傅里叶变换"
description: "从周期信号谱线加密导出连续频谱密度，吃透奇异信号广义变换、对偶性与复合时频运算链式法则，打通周期与非周期傅里叶分析。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

第 3 讲的傅里叶级数解决了一切周期信号的频谱拆解，但现实世界里绝大多数有用信号——一句语音口令、一次雷达回波、一个单次开关脉冲——都不是周期重复的。它们还能拆成正弦波的叠加吗？

回想上一讲算周期矩形脉冲时发现的规律：保持中心那个脉宽为 $\tau$ 的矩形不动，把周期 $T_1$ 成倍往外拉大，相邻谐波谱线的间隔 $\Delta\omega = \omega_1 = \frac{2\pi}{T_1}$ 就会成倍缩小。如果我们干脆让 $T_1 \to \infty$，左右两侧的重复脉冲被推到无穷远消失了，留在原地的恰恰就是一个非周期矩形脉冲！与此同时，频谱图上原本离散的谐波谱线无限靠拢、融成一片**连续频谱**。这就是**连续时间傅里叶变换（CTFT）**的物理来历。

## 一、从离散谐波幅度到连续频谱密度

### 1. 为什么 $F(\omega)$ 叫“频谱密度”而不是幅度

当 $T_1 \to \infty$ 时，每根谐波谱线的真实幅度 $F_n = \frac{1}{T_1}\int_{-T_1/2}^{T_1/2} f(t)e^{-jn\omega_1 t}\,\mathrm{d}t$ 因为分母除以 $T_1 \to \infty$，都会趋近于无穷小 $0$！既然每根谱线高度都变成了 $0$，那怎么比较不同频率成分谁多谁少？

这就好比一根质量为 $1\text{ kg}$ 的细铁丝：某一个几何点上的“单点质量”是 $0$，但“单位长度的质量（线密度）”却有确定的有限值。同理，虽然单个频率点上的幅度 $F_n \to 0$，但用它除以相邻谱线间距 $\frac{\omega_1}{2\pi} = \frac{1}{T_1}$，即定义单位频率间隔内的相对幅度：

$$
F(\omega) = \lim_{T_1 \to \infty} \big( T_1 F_n \big) = \int_{-\infty}^{+\infty} f(t)e^{-j\omega t}\,\mathrm{d}t
$$

再把离散变量 $n\omega_1$ 过渡为连续角频率 $\omega$、间距 $\omega_1$ 过渡为微元 $\mathrm{d}\omega$，原来的无穷求和 $f(t) = \sum_{n=-\infty}^{+\infty} (T_1 F_n) e^{jn\omega_1 t} \frac{\omega_1}{2\pi}$ 就严丝合缝地变成了定积分——我们得到了**连续时间傅里叶变换对**（注：北航试卷中常记作 $F(\omega)$ 或 $F(j\omega)$，两者完全等价）：

$$
F(\omega) = \mathcal{F}[f(t)] = \int_{-\infty}^{+\infty} f(t)e^{-j\omega t}\,\mathrm{d}t, \qquad f(t) = \mathcal{F}^{-1}[F(\omega)] = \frac{1}{2\pi} \int_{-\infty}^{+\infty} F(\omega)e^{j\omega t}\,\mathrm{d}\omega
$$

一般 $F(\omega) = \lvert F(\omega) \rvert e^{j\varphi(\omega)}$ 是复函数，其中 $\lvert F(\omega) \rvert$ 称为**连续幅度谱（密度）**，$\varphi(\omega)$ 称为**连续相位谱**。非周期连续信号的频谱总体呈现出**连续性、非周期性**。

### 2. 三组基础能量信号的变换对推导

傅里叶积分按经典微积分收敛的充分条件是 Dirichlet 条件，其中最核心的一条是**绝对可积** $\int_{-\infty}^{+\infty} \lvert f(t) \rvert\,\mathrm{d}t < \infty$。我们先亲手推三个所有后续题目都要调用的“母变换对”：

- **单边衰减指数** $f(t) = e^{-at}u(t)$（$a > 0$）：

$$
F(\omega) = \int_{0}^{+\infty} e^{-at}e^{-j\omega t}\,\mathrm{d}t = \int_{0}^{+\infty} e^{-(a + j\omega)t}\,\mathrm{d}t = \left[ \frac{e^{-(a+j\omega)t}}{-(a+j\omega)} \right]_{0}^{+\infty} = \frac{1}{a + j\omega}
$$

  它的幅度谱 $\lvert F(\omega) \rvert = \frac{1}{\sqrt{a^2 + \omega^2}}$ 是典型的低通曲线，相位谱 $\varphi(\omega) = -\arctan\!\left(\frac{\omega}{a}\right)$。注意若 $a < 0$，积分在 $+\infty$ 处发散，普通傅里叶变换不存在！

- **双边对称衰减指数** $f(t) = e^{-a\lvert t \rvert}$（$a > 0$）：拆成右半轴 $e^{-at}u(t)$ 与左半轴 $e^{at}u(-t)$ 相加（左半轴令 $\tau = -t$ 即得 $\frac{1}{a - j\omega}$）：

$$
\mathcal{F}\big[e^{-a\lvert t \rvert}\big] = \frac{1}{a + j\omega} + \frac{1}{a - j\omega} = \frac{2a}{a^2 + \omega^2}
$$

  注意实偶函数算出来的频谱果然是一个纯实偶函数！

- **矩形门函数** $G_\tau(t) = \begin{cases} E, & \lvert t \rvert < \frac{\tau}{2} \\ 0, & \lvert t \rvert > \frac{\tau}{2} \end{cases}$：直接把第 3 讲的 $T_1 F_n$ 拿过来：

$$
\mathcal{F}[G_\tau(t)] = \int_{-\tau/2}^{\tau/2} E e^{-j\omega t}\,\mathrm{d}t = E\tau \operatorname{Sa}\!\left(\frac{\omega\tau}{2}\right)
$$

  同理，底宽为 $\tau$（即 $\lvert t \rvert < \frac{\tau}{2}$）、峰值为 $E$ 的偶对称三角脉冲（可视为两个宽度 $\frac{\tau}{2}$ 的矩形卷积），其频谱为 $\frac{E\tau}{2}\operatorname{Sa}^2\!\left(\frac{\omega\tau}{4}\right)$，主瓣宽度是同总宽矩形波的两倍，但旁瓣恒非负且以 $\frac{1}{\omega^2}$ 快速衰减。

## 二、奇异信号与功率信号的广义傅里叶变换

冲激 $\delta(t)$、直流常数 $1$、符号函数 $\operatorname{sgn}(t)$ 和单位阶跃 $u(t)$ 都不满足普通函数意义下的绝对可积（后三者在无穷远处根本不衰减），但在广义函数意义下，它们的傅里叶变换是信号分析的脊梁，推导链条环环相扣：

**第 1 环：单位冲激与直流常数**。由冲激抽样性质直接积分：

$$
\mathcal{F}[\delta(t)] = \int_{-\infty}^{+\infty} \delta(t)e^{-j\omega t}\,\mathrm{d}t = e^{-j\omega \cdot 0} = 1
$$

冲激在时域缩成无限窄的一点，频域就展宽成从 $-\infty$ 到 $+\infty$ 所有频率分量等幅为 $1$ 的均匀白谱（俗称“均匀频谱”）。反过来，将 $F(\omega) = 2\pi\delta(\omega)$ 代入逆变换公式：$\frac{1}{2\pi}\int_{-\infty}^{+\infty} 2\pi\delta(\omega)e^{j\omega t}\,\mathrm{d}\omega = e^{j0\cdot t} = 1$！于是得到直流信号变换对：

$$
1 \longleftrightarrow 2\pi\delta(\omega)
$$

物理意义一目了然：永恒不变的直流 $1$ 只含有零频 $\omega = 0$，因为总能量无穷大，它在频谱密度图上凝聚成原点处一根强度为 $2\pi$ 的冲激针！

**第 2 环：符号函数 $\operatorname{sgn}(t)$**。构造一个双边奇对称衰减信号 $g_a(t) = e^{-a\lvert t \rvert}\operatorname{sgn}(t) = e^{-at}u(t) - e^{at}u(-t)$（$a > 0$），当参数 $a \to 0^+$ 时，它逐点逼近 $\operatorname{sgn}(t)$。先算 $g_a(t)$ 的变换再取极限：

$$
\mathcal{F}[\operatorname{sgn}(t)] = \lim_{a \to 0^+} \left( \frac{1}{a + j\omega} - \frac{1}{a - j\omega} \right) = \lim_{a \to 0^+} \frac{-2j\omega}{a^2 + \omega^2} = \frac{2}{j\omega}
$$

**第 3 环：单位阶跃 $u(t)$（绝不能漏掉冲激项！）**。不少初学者背错成“$u(t)$ 积分是 $\frac{1}{j\omega}$”——只要看一眼奇偶性就知道错了：$\frac{1}{j\omega}$ 是纯虚奇函数，它的逆变换必定是奇函数（即 $\frac{1}{2}\operatorname{sgn}(t)$），怎么可能还原出非奇非偶、直流均值为 $\frac{1}{2}$ 的 $u(t)$？正确推导必须利用第 1 讲的奇偶拆解 $u(t) = \frac{1}{2} + \frac{1}{2}\operatorname{sgn}(t)$：

$$
\mathcal{F}[u(t)] = \frac{1}{2}\mathcal{F}[1] + \frac{1}{2}\mathcal{F}[\operatorname{sgn}(t)] = \pi\delta(\omega) + \frac{1}{j\omega}
$$

前面那项 $\pi\delta(\omega)$ 恰恰承载了 $u(t)$ 在全轴上的直流平均值 $\frac{1}{2}$！

## 三、傅里叶变换性质与复合运算链式拆解（每年必考大题）

翻开北航 2020、2023、2024 春期末试卷，计算题第 2 题几乎雷打不动地考查“已知 $\mathcal{F}[f(t)] = F(\omega)$，求复合变形信号的傅里叶变换”。要把这道送分题稳稳揣进兜里，不能死记零散结论，而要吃透每条性质背后的换元逻辑。

### 1. 对偶性（对称性）：时频互换白捡一半公式

比较正变换 $F(\omega) = \int_{-\infty}^{+\infty} f(t)e^{-j\omega t}\,\mathrm{d}t$ 与逆变换 $2\pi f(t) = \int_{-\infty}^{+\infty} F(\omega)e^{j\omega t}\,\mathrm{d}\omega$，两者的积分长相除了指数差一个负号和常数 $2\pi$ 外几乎一模一样！在逆变换公式中先将 $t$ 换成 $-t$，再把哑变量字母 $\omega$ 与 $t$ 对调，立刻得到**对称性（对偶性）**：

$$
\text{若 } f(t) \longleftrightarrow F(\omega), \quad \text{则 } F(t) \longleftrightarrow 2\pi f(-\omega)
$$

当原信号 $f(t)$ 还是**偶函数**（$f(-\omega) = f(\omega)$）时，连负号都省了：$F(t) \longleftrightarrow 2\pi f(\omega)$！比如刚才已知门函数 $G_{2\omega_0}(t)$（在 $\lvert t \rvert < \omega_0$ 取 $1$）$\longleftrightarrow 2\omega_0 \operatorname{Sa}(\omega_0 \omega)$，套用偶函数对偶性再同除以 $2\pi$，一行积分都不用算就直接写出理想低通冲激响应的频谱：

$$
\frac{\omega_0}{\pi}\operatorname{Sa}(\omega_0 t) \longleftrightarrow G_{2\omega_0}(\omega) = u(\omega + \omega_0) - u(\omega - \omega_0)
$$

### 2. 核心运算性质总表与物理含义

设 $f(t) \longleftrightarrow F(\omega)$，$f_1(t) \longleftrightarrow F_1(\omega)$，$f_2(t) \longleftrightarrow F_2(\omega)$：

| 性质名称 | 时域表达式 | 频域表达式 | 关键细节与防坑提示 |
| --- | --- | --- | --- |
| 尺度展缩 | $f(at)\;(a \neq 0)$ | $\dfrac{1}{\lvert a \rvert}F\!\left(\dfrac{\omega}{a}\right)$ | 外部除以绝对值 $\lvert a \rvert$，内部保留 $a$ 的正负号！特例：$f(-t) \leftrightarrow F(-\omega)$ |
| 时移特性 | $f(t - t_0)$ | $F(\omega)e^{-j\omega t_0}$ | 幅度谱不变，相位线性倾斜 $-\omega t_0$ |
| 频移（调制） | $f(t)e^{j\omega_0 t}$ | $F(\omega - \omega_0)$ | 实余弦调制拆为 $\frac{1}{2}[F(\omega - \omega_0) + F(\omega + \omega_0)]$；实正弦注意分母 $2j$！ |
| 时域微分 | $\dfrac{\mathrm{d}^n f(t)}{\mathrm{d}t^n}$ | $(j\omega)^n F(\omega)$ | 前提：$\lim_{t \to \pm\infty} f(t) = 0$（对阶跃等非零极限需用广义导数检验） |
| 时域积分 | $\displaystyle\int_{-\infty}^{t} f(\tau)\,\mathrm{d}\tau$ | $\dfrac{1}{j\omega}F(\omega) + \pi F(0)\delta(\omega)$ | 只要净面积 $F(0) = \int_{-\infty}^{\infty} f(\tau)\,\mathrm{d}\tau \neq 0$，必带冲激项！ |
| 频域微分 | $(-jt)^n f(t)$ 即 $t f(t)$ | $t f(t) \longleftrightarrow j\dfrac{\mathrm{d}F(\omega)}{\mathrm{d}\omega}$ | 当内部是 $F(-\omega/3)$ 时，对 $\omega$ 求导必须乘复合内层导数 $-1/3$！ |
| 时域卷积 | $f_1(t) * f_2(t)$ | $F_1(\omega)F_2(\omega)$ | LTI 系统滤波核心：时域卷积变频域直乘 |
| 时域相乘 | $f_1(t)f_2(t)$ | $\dfrac{1}{2\pi} F_1(\omega) * F_2(\omega)$ | 频域卷积定理前面必带系数 $\dfrac{1}{2\pi}$！ |

特别拎出 2023 春 B 卷和 2020 春 A 卷反复考的**正余弦调制定理**对比：利用 $\cos(\omega_0 t) = \frac{1}{2}(e^{j\omega_0 t} + e^{-j\omega_0 t})$ 与 $\sin(\omega_0 t) = \frac{1}{2j}(e^{j\omega_0 t} - e^{-j\omega_0 t}) = -\frac{j}{2}(e^{j\omega_0 t} - e^{-j\omega_0 t})$，立刻得到：

$$
f(t)\cos(\omega_0 t) \longleftrightarrow \frac{1}{2}\big[F(\omega - \omega_0) + F(\omega + \omega_0)\big]
$$

$$
f(t)\sin(\omega_0 t) \longleftrightarrow \frac{1}{2j}\big[F(\omega - \omega_0) - F(\omega + \omega_0)\big] = \frac{j}{2}\big[F(\omega + \omega_0) - F(\omega - \omega_0)\big]
$$

考场上做选择题时看准正弦调制前面是 $+\frac{j}{2}$ 配“加减次序 $\omega + \omega_0$ 在前、$\omega - \omega_0$ 在后”，千万别因为 $\frac{1}{j} = -j$ 把正负号选反！

### 3. 复合变形题的三步零失误套路

遇到像 2023 春 A 卷求 $\mathcal{F}[(t - 1)f(-3t)]$ 或求 $\mathcal{F}\!\left[t\frac{\mathrm{d}f(t)}{\mathrm{d}t}\right]$ 这样的复合题，切忌一口气跳步，严格按**由内向外构造中间函数 $g(t)$** 走：

- **示范 1：求 $\mathcal{F}[(t - 1)f(-3t)]$**
  第 1 步（先剥离内层尺度）：令 $g(t) = f(-3t)$，套尺度公式（$a = -3$，外部 $\frac{1}{\lvert -3 \rvert} = \frac{1}{3}$，内部 $-\frac{\omega}{3}$）得 $G(\omega) = \frac{1}{3}F\!\left(-\frac{\omega}{3}\right)$。
  第 2 步（拆分外层线性组合）：$(t - 1)f(-3t) = t g(t) - g(t)$。
  第 3 步（对整个 $G(\omega)$ 关于 $\omega$ 求导，盯紧链式法则！）：

$$
\mathcal{F}[t g(t)] = j\frac{\mathrm{d}G(\omega)}{\mathrm{d}\omega} = j\frac{\mathrm{d}}{\mathrm{d}\omega}\left[\frac{1}{3}F\!\left(-\frac{\omega}{3}\right)\right] = j \cdot \frac{1}{3} F'\!\left(-\frac{\omega}{3}\right) \cdot \left(-\frac{1}{3}\right) = -\frac{j}{9}F'\!\left(-\frac{\omega}{3}\right)
$$

  合并结果：$\mathcal{F}[(t - 1)f(-3t)] = -\frac{j}{9}F'\!\left(-\frac{\omega}{3}\right) - \frac{1}{3}F\!\left(-\frac{\omega}{3}\right)$。（注：$F'(u)$ 表示 $F$ 对其括号内自变量的导数 $\left.\frac{\mathrm{d}F(u)}{\mathrm{d}u}\right|_{u=-\omega/3}$；若保留未求出的全导数记号 $\frac{\mathrm{d}F(-\omega/3)}{\mathrm{d}\omega}$ 则系数为 $\frac{j}{3}$，答题时写清 $F'(-\omega/3)$ 或展开链式求导最清晰准确。）

- **示范 2：求 $\mathcal{F}\!\left[t\frac{\mathrm{d}f(t)}{\mathrm{d}t}\right]$（2020A & 2023B 真题）**
  先令内层 $g(t) = \frac{\mathrm{d}f(t)}{\mathrm{d}t} \longleftrightarrow G(\omega) = j\omega F(\omega)$；再对外层乘 $t$ 套用频域微分（乘积求导！）：

$$
\mathcal{F}\!\left[t\frac{\mathrm{d}f(t)}{\mathrm{d}t}\right] = j\frac{\mathrm{d}}{\mathrm{d}\omega}\big[j\omega F(\omega)\big] = j^2 \big[1 \cdot F(\omega) + \omega F'(\omega)\big] = -F(\omega) - \omega F'(\omega)
$$

## 四、周期信号的傅里叶变换与能量谱定理

有了 $1 \longleftrightarrow 2\pi\delta(\omega)$ 和频移性质 $e^{jn\omega_1 t} \longleftrightarrow 2\pi\delta(\omega - n\omega_1)$，第 3 讲的周期信号终于也能放进傅里叶变换的统一框架里了！设周期信号展开为 $f_T(t) = \sum_{n=-\infty}^{+\infty} F_n e^{jn\omega_1 t}$，逐项取傅里叶变换即得：

$$
\mathcal{F}[f_T(t)] = 2\pi \sum_{n=-\infty}^{+\infty} F_n \delta(\omega - n\omega_1)
$$

其中 $F_n = \frac{1}{T_1} F_0(n\omega_1)$，这里 $F_0(\omega)$ 是截取**单个周期脉冲 $f_0(t)$** 的连续傅里叶变换！例如极其重要的**周期单位冲激串** $\delta_{T_1}(t) = \sum_{m=-\infty}^{+\infty} \delta(t - m T_1)$，单周期就是原点处的 $\delta(t)$（$F_0(\omega) = 1$），故 $F_n = \frac{1}{T_1}$，从而得到第 11 讲推导采样定理的核心桥梁：

$$
\sum_{m=-\infty}^{+\infty} \delta(t - m T_1) \longleftrightarrow \omega_1 \sum_{n=-\infty}^{+\infty} \delta(\omega - n\omega_1), \qquad \omega_1 = \frac{2\pi}{T_1}
$$

最后，能量信号的 **Parseval 能量定理**把时域总能量变成频域积分：

$$
E = \int_{-\infty}^{+\infty} \lvert f(t) \rvert^2\,\mathrm{d}t = \frac{1}{2\pi} \int_{-\infty}^{+\infty} \lvert F(\omega) \rvert^2\,\mathrm{d}\omega = \int_{-\infty}^{+\infty} \lvert F(2\pi f) \rvert^2\,\mathrm{d}f
$$

由此把 $E(\omega) = \lvert F(\omega) \rvert^2$ 称为信号的**能量谱密度**——在窄频带 $\frac{\Delta\omega}{2\pi}$ 上积分它，就是信号落在该频段内的真实能量。

**思考与小练**：
**题 1（复合性质真题串烧）**：已知 $\mathcal{F}[f(t)] = F(\omega)$，求下列三个信号的傅里叶变换：
（1）$f(6 - 2t)$；
（2）$f(-3t)\cos(\omega_0 t)$（2024 春 A/B 卷真题）；
（3）求频谱 $X(\omega) = \pi\delta(\omega - \pi) + 3\pi\delta(\omega) + 5\pi\delta(\omega + \pi)$ 对应的时域原信号 $x(t)$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：（1）把 $f(6 - 2t)$ 看作先将 $f(t)$ 左移 $6$ 得 $f(t+6)$，再对 $t$ 做尺度变换 $t \to -2t$；（2）先算内层 $g(t) = f(-3t)$ 的频谱 $G(\omega)$，再把整个 $G(\omega)$ 左移和右移 $\omega_0$！（3）直接逆用 $e^{j\omega_0 t} \longleftrightarrow 2\pi\delta(\omega - \omega_0)$。

**完整解答**：

**（1）** 令 $g(t) = f(t + 6)$，由时移性质得 $G(\omega) = F(\omega)e^{j6\omega}$。再求 $g(-2t)$，由尺度性质（$a = -2$，外部除以 $\lvert -2 \rvert = 2$，把所有 $\omega$ 替换为 $-\frac{\omega}{2}$）：

$$
\mathcal{F}[f(6 - 2t)] = \frac{1}{2} G\!\left(-\frac{\omega}{2}\right) = \frac{1}{2} F\!\left(-\frac{\omega}{2}\right) e^{-j3\omega}
$$

（检验：若改用 $f[-2(t - 3)]$ 先缩放反转得 $\frac{1}{2}F(-\frac{\omega}{2})$ 再右移 $3$ 乘 $e^{-j3\omega}$，结果完全一致！）

**（2）** 先令 $g(t) = f(-3t) \longleftrightarrow G(\omega) = \frac{1}{3}F\!\left(-\frac{\omega}{3}\right)$。再对 $g(t)\cos(\omega_0 t)$ 应用余弦调制定理 $\frac{1}{2}[G(\omega - \omega_0) + G(\omega + \omega_0)]$，注意是把 $G(\omega)$ 里的 $\omega$ 整体替换成 $(\omega - \omega_0)$ 和 $(\omega + \omega_0)$：

$$
\mathcal{F}[f(-3t)\cos(\omega_0 t)] = \frac{1}{6}\left[ F\!\left(\frac{-\omega + \omega_0}{3}\right) + F\!\left(\frac{-\omega - \omega_0}{3}\right) \right]
$$

**（3）** 利用 $1 \longleftrightarrow 2\pi\delta(\omega)$ 与 $e^{j\omega_0 t} \longleftrightarrow 2\pi\delta(\omega - \omega_0)$（即 $\pi\delta(\omega - \omega_0) \longleftrightarrow \frac{1}{2}e^{j\omega_0 t}$），逐项逆变换：

$$
x(t) = \frac{1}{2}e^{j\pi t} + \frac{3}{2} + \frac{5}{2}e^{-j\pi t} = \frac{3}{2} + 3\cos(\pi t) - j 2\sin(\pi t)
$$

**易错提醒**：第（2）问最容易犯的致命错误是先对 $f(t)$ 频移写成 $\frac{1}{6}[F(-\frac{\omega}{3} - \omega_0) + \dots]$——不对！时域里 $\cos(\omega_0 t)$ 并没有被 $-3$ 缩放，必须先完成 $g(t) = f(-3t)$，最后一步再把 $\omega$ 平移为 $\omega \mp \omega_0$。第（3）问因频谱左右冲激强度不对称（$1 \neq 5$），原信号必然是复信号。

</details>

**题 2（对偶性与 Parseval 积分巧算）**：不查高等数学反常积分表，直接用傅里叶变换求以下两个积分的值：
（1）$I_1 = \int_{-\infty}^{+\infty} \frac{\sin(3t)}{\pi t}\,\mathrm{d}t$ 与 $I_2 = \int_{-\infty}^{+\infty} \left(\frac{\sin(3t)}{\pi t}\right)^2 \mathrm{d}t$；
（2）卷积结果 $y(t) = \frac{\sin(2t)}{\pi t} * \frac{\sin(5t)}{\pi t}$ 的时域显式表达式。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：认出母变换对 $h_{\omega_0}(t) = \frac{\omega_0}{\pi}\operatorname{Sa}(\omega_0 t) = \frac{\sin(\omega_0 t)}{\pi t} \longleftrightarrow G_{2\omega_0}(\omega)$（在 $\lvert \omega \rvert < \omega_0$ 取 $1$ 的理想低通门函数）！

**完整解答**：

**（1）** 记 $f(t) = \frac{\sin(3t)}{\pi t} = \frac{3}{\pi}\operatorname{Sa}(3t)$，其傅里叶变换为宽度 $6$、高度 $1$ 的矩形门 $F(\omega) = u(\omega + 3) - u(\omega - 3)$。

- 求面积 $I_1$：注意 $F(\omega) = \int_{-\infty}^{+\infty} f(t)e^{-j\omega t}\,\mathrm{d}t$，直接令 $\omega = 0$，得 $I_1 = \int_{-\infty}^{+\infty} f(t)\,\mathrm{d}t = F(0) = 1$！
- 求平方能量 $I_2$：由 Parseval 能量定理：

$$
I_2 = \int_{-\infty}^{+\infty} \lvert f(t) \rvert^2\,\mathrm{d}t = \frac{1}{2\pi}\int_{-\infty}^{+\infty} \lvert F(\omega) \rvert^2\,\mathrm{d}\omega = \frac{1}{2\pi}\int_{-3}^{3} 1^2\,\mathrm{d}\omega = \frac{6}{2\pi} = \frac{3}{\pi}
$$

**（2）** 时域卷积转频域相乘！$\frac{\sin(2t)}{\pi t} \longleftrightarrow G_4(\omega)$（通带 $[-2, 2]$），$\frac{\sin(5t)}{\pi t} \longleftrightarrow G_{10}(\omega)$（通带 $[-5, 5]$）。两扇矩形门相乘，宽门完全包住窄门，乘积仍等于窄门：

$$
Y(\omega) = G_4(\omega) \cdot G_{10}(\omega) = G_4(\omega) \implies y(t) = \frac{\sin(2t)}{\pi t}
$$

如果在时域硬积两个 $\frac{\sin t}{t}$ 的无穷反常积分会痛不欲生，切到频域画两个方框相乘只需 3 秒钟！

**易错提醒**：利用 $F(0) = \int_{-\infty}^{+\infty} f(t)\,\mathrm{d}t$ 求全轴定积分、利用 $f(0) = \frac{1}{2\pi}\int_{-\infty}^{+\infty} F(\omega)\,\mathrm{d}\omega$ 求频谱面积，是傅里叶变换选择填空题最隐蔽的提速利器。

</details>

**题 3（非线性平方调制与滤波器设计——2024 春期末真题第 3 大题）**：已知实带限信号 $x(t)$ 的频谱满足 $X(\omega) = 0$（当 $\lvert \omega \rvert > \omega_M$）。将信号 $x(t) + \cos(\omega_c t)$ 输入一个无记忆平方器 $w(t) = [x(t) + \cos(\omega_c t)]^2$，再将 $w(t)$ 通过一个理想带通滤波器（在通带 $\omega_l \le \lvert \omega \rvert \le \omega_h$ 内增益为常数 $A$，其余频段增益为 $0$）得到输出 $y(t)$。
（1）确定带通滤波器的参数 $A, \omega_l, \omega_h$，使得输出恰好还原出调幅信号 $y(t) = x(t)\cos(\omega_c t)$；
（2）为保证无失真分离，载波角频率 $\omega_c$ 与信号最高角频率 $\omega_M$ 之间必须满足什么不等式限制？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：把完全平方展开成四项，分别算出每一项在频域占据的频带区间（特别注意 $x^2(t)$ 在频域是自身卷积，带宽翻倍为 $2\omega_M$！），画频谱位置图让各段互不重叠即可。

**完整解答**：

**（1）展开平方器输出并定位频带**：利用倍角公式 $\cos^2(\omega_c t) = \frac{1}{2} + \frac{1}{2}\cos(2\omega_c t)$，有：

$$
w(t) = x^2(t) + 2x(t)\cos(\omega_c t) + \frac{1}{2} + \frac{1}{2}\cos(2\omega_c t)
$$

逐项分析占据的正频率（及对称负频率）范围：

- $x^2(t) \longleftrightarrow \frac{1}{2\pi}X(\omega) * X(\omega)$：两个支撑在 $[-\omega_M, \omega_M]$ 的频谱卷积，支撑区间相加扩展为 $\lvert \omega \rvert \le 2\omega_M$；
- $2x(t)\cos(\omega_c t) \longleftrightarrow X(\omega - \omega_c) + X(\omega + \omega_c)$：占据边带 $\omega_c - \omega_M \le \lvert \omega \rvert \le \omega_c + \omega_M$；
- $\frac{1}{2}$ 位于零频 $\omega = 0$；$\frac{1}{2}\cos(2\omega_c t)$ 位于二倍载频 $\lvert \omega \rvert = 2\omega_c$。

期望输出 $y(t) = x(t)\cos(\omega_c t)$ 的频谱是 $\frac{1}{2}[X(\omega - \omega_c) + X(\omega + \omega_c)]$，恰好是第二项的一半！因此带通滤波器只需完整框住 $\omega_c$ 两侧边带并乘 $\frac{1}{2}$：

$$
A = \frac{1}{2}, \qquad \omega_l = \omega_c - \omega_M, \qquad \omega_h = \omega_c + \omega_M
$$

**（2）无混叠分离条件**：要让通带 $[\omega_l, \omega_h]$ 不混入低端的 $x^2(t)$ 频谱，也不碰高端的 $2\omega_c$ 冲激，必须满足：

$$
\begin{cases} \omega_l > 2\omega_M \implies \omega_c - \omega_M > 2\omega_M \implies \omega_c > 3\omega_M \\ \omega_h < 2\omega_c \implies \omega_c + \omega_M < 2\omega_c \implies \omega_c > \omega_M \end{cases}
$$

取交集得严格限制条件为 **$\omega_c > 3\omega_M$**（若只考虑单点边界连续为零，写 $\omega_c \ge 3\omega_M$ 亦可，严格不等号 $\omega_c > 3\omega_M$ 最稳妥）。

**易错提醒**：最常栽的坑是漏算 $x^2(t)$ 的带宽翻倍，误写成 $\omega_c - \omega_M > \omega_M \implies \omega_c > 2\omega_M$！记住规律：**信号平方，频谱自卷积，最高频率必翻倍**。

</details>
