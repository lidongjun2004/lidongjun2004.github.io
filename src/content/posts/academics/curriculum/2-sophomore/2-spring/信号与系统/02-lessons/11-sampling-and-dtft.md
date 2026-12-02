---
title: "第 11 讲：离散时间傅里叶分析与采样定理"
description: "统一四种傅里叶变换的时频离散-周期对偶律，掌握 DFS 与 DTFT，彻底吃透冲激采样频谱复制、复合信号 Nyquist 间隔与欠采样混叠计算。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

学到这里，我们已经攒齐了连续信号的傅里叶级数（FS）与傅里叶变换（FT），也熟悉了离散序列和 $z$ 变换。现在只差两块拼图就能把连续世界和离散世界彻底焊死成一张整网：

第一，离散序列的频域到底长什么样？为什么北航期末选择题（2020A、2023A、2023B、2024A、2024B 连续五年必考！）年年都在问“连续周期、连续非周期、离散周期、离散非周期”这四种信号的频谱究竟谁连续、谁离散、谁周期？

第二，当模数转换器（ADC）每隔 $T_s$ 秒对连续波形抓拍一次样本时，样本之间的波形明明全扔掉了，凭什么奈奎斯特采样定理敢保证“一丝不差地还原出整条连续曲线”？一旦采样率不够发生**混叠（Aliasing）**，恢复出来的假正弦波频率该怎么定量算出来？

## 一、离散傅里叶级数（DFS）、DTFT 与四大傅里叶对偶总表

### 1. 离散周期序列的傅里叶级数（DFS）：为什么只有 $N$ 根独立谱线

设离散序列 $x_p[n] = x_p[n + N]$ 以正整数 $N$ 为周期，基波数字角频率为 $\Omega_0 = \frac{2\pi}{N}$。仿照第 3 讲，我们想拿谐波复指数序列 $\varphi_k[n] = e^{jk\Omega_0 n} = e^{jk\frac{2\pi}{N}n}$ 作正交基展开它。

但别急着从 $k = -\infty$ 加到 $+\infty$！回忆第 8 讲的数字频率 $2\pi$ 折叠性质，看看第 $(k + N)$ 号基序列跟第 $k$ 号基序列有什么关系：

$$
\varphi_{k + N}[n] = e^{j(k + N)\frac{2\pi}{N}n} = e^{jk\frac{2\pi}{N}n} \cdot \underbrace{e^{j2\pi n}}_{1} = \varphi_k[n]
$$

在连续时间里，$k$ 取无穷多个整数能造出无穷多个越振越快的不同谐波；而在周期为 $N$ 的离散世界里，**谐波序号 $k$ 每走过 $N$ 步就原地打转重复一次，总共只有 $N$ 个线性独立的复指数基序列**！利用有限等比求和正交性 $\sum_{n=0}^{N-1} e^{j(k - m)\frac{2\pi}{N}n} = \begin{cases} N, & k - m = rN \\ 0, & \text{其他} \end{cases}$，有限求和就能精确无误差地表示 $x_p[n]$——这就是**离散傅里叶级数（DFS）**（注：教材与作业中也常把 $\frac{1}{N}$ 放在逆变换上以与下一讲 DFT 统一记号，如下式）：

$$
X_p[k] = \sum_{n=0}^{N-1} x_p[n] e^{-jk\frac{2\pi}{N}n}, \qquad x_p[n] = \frac{1}{N} \sum_{k=0}^{N-1} X_p[k] e^{jk\frac{2\pi}{N}n}
$$

观察 $X_p[k + N] = \sum_{n=0}^{N-1} x_p[n]e^{-j(k+N)\frac{2\pi}{N}n} = X_p[k]$，立刻拿下 2024 春 A/B 卷选择题原题结论：**离散周期信号的频谱 $X_p[k]$ 同时具有“离散性”和“周期性”（周期仍为 $N$）**！

### 2. 离散时间傅里叶变换（DTFT）：单位圆上的 $z$ 变换

当非周期序列 $x[n]$ 看作周期 $N \to \infty$ 的极限时，谱线间距 $\Omega_0 = \frac{2\pi}{N} \to \mathrm{d}\Omega$ 融成连续变量 $\Omega$，但每隔 $2\pi$ 重复一次的周期性被原封不动地继承了下来，得到**离散时间傅里叶变换（DTFT）**：

$$
X(e^{j\Omega}) = \sum_{n=-\infty}^{+\infty} x[n] e^{-j\Omega n}, \qquad x[n] = \frac{1}{2\pi} \int_{-\pi}^{\pi} X(e^{j\Omega}) e^{j\Omega n}\,\mathrm{d}\Omega
$$

对照第 10 讲的双边 $z$ 变换 $X(z) = \sum_{n=-\infty}^{+\infty} x[n]z^{-n}$：当序列绝对可和 $\sum \lvert x[n] \rvert < \infty$（即 **$z$ 变换的 ROC 包含单位圆 $\lvert z \rvert = 1$**）时，**DTFT 就是 $X(z)$ 在单位圆周 $z = e^{j\Omega}$ 上的取值**！（2024 春 A 卷选择题原题结论。）

熟记三对最常用的 DTFT 变换对与核心性质：

- $\delta[n] \longleftrightarrow 1$；移位 $\delta[n - n_0] \longleftrightarrow e^{-j\Omega n_0}$；
- 单边衰减指数 $a^n u[n]\;(\lvert a \rvert < 1) \longleftrightarrow \dfrac{1}{1 - a e^{-j\Omega}}$；
- 直流常数序列 $1 \longleftrightarrow 2\pi \sum_{k=-\infty}^{+\infty} \delta(\Omega - 2\pi k)$（在每个 $2\pi$ 周期原点处立一根强度 $2\pi$ 的冲激）；
- 理想数字低通冲激响应 $\dfrac{\sin(\Omega_c n)}{\pi n} \longleftrightarrow$ 在主值区间 $[-\pi, \pi)$ 内满足 $\lvert \Omega \rvert < \Omega_c$ 取 $1$、其余取 $0$ 的周期矩形门函数（周期延拓间隔 $2\pi$）；
- 卷积定理 $x[n] * h[n] \longleftrightarrow X(e^{j\Omega})H(e^{j\Omega})$，以及 Parseval 能量守恒 $\sum_{n=-\infty}^{+\infty} \lvert x[n] \rvert^2 = \frac{1}{2\pi}\int_{-\pi}^{\pi} \lvert X(e^{j\Omega}) \rvert^2\,\mathrm{d}\Omega$。

### 3. 考场秒杀利器：四大傅里叶分析的“离散 $\leftrightarrow$ 周期”黄金对偶律

为什么四种傅里叶工具的特征总是记混？其实全宇宙只遵守同一条对称铁律——**一个域的“离散化”，必然导致另一个域的“周期化”；一个域的“连续非周期”，必然对应另一个域的“连续非周期”**：

| 分析工具 | 时域信号特征 | 频域频谱特征 | 核心物理成因 |
| --- | --- | --- | --- |
| **CTFS（连续傅里叶级数）** | 连续、**周期**（周期 $T_1$） | **离散**（间距 $\frac{2\pi}{T_1}$）、非周期 | 时域周期锁死了只能取基频整数倍谐波 |
| **CTFT（连续傅里叶变换）** | 连续、非周期 | 连续、非周期 | $T_1 \to \infty$ 使谱线间距缩为 $0$，采样间隔 $0$ 使周期推至 $\infty$ |
| **DTFT（离散时间傅里叶变换）** | **离散**（间隔 $T_s$）、非周期 | 连续、**周期**（周期 $2\pi$ 或 $\omega_s$） | 时域离散整数索引使频率每加 $2\pi$ 完全等价重复 |
| **DFS / DFT（离散傅里叶级数/变换）** | **离散**、**周期**（周期 $N$） | **离散**、**周期**（周期 $N$） | 时频双域同时离散且同时以 $N$ 点为周期！ |

考场上不管选择题问哪一种，心里默念四个字**“此离彼周”**（时域离散 $\iff$ 频域周期；时域周期 $\iff$ 频域离散），2 秒钟满分到手！

## 二、连续信号的理想采样与奈奎斯特（Nyquist）采样定理

### 1. 时域相乘冲激串 $\implies$ 频域周期搬移复制

现在把连续模拟信号 $x(t)$（设其连续傅里叶变换为 $X(\omega)$）每隔采样间隔 $T_s$ 秒抽取一次，在数学上建模为用周期单位冲激串 $p(t) = \delta_{T_s}(t) = \sum_{n=-\infty}^{+\infty} \delta(t - n T_s)$ 与原信号相乘，得到**理想冲激抽样信号 $x_s(t)$**：

$$
x_s(t) = x(t) \cdot \sum_{n=-\infty}^{+\infty} \delta(t - n T_s) = \sum_{n=-\infty}^{+\infty} x(n T_s)\delta(t - n T_s)
$$

采样后的频谱 $X_s(\omega)$ 变成了什么样？调用第 4 讲的两条武器——冲激串频谱 $P(\omega) = \omega_s \sum_{k=-\infty}^{+\infty} \delta(\omega - k\omega_s)$（其中**采样角频率 $\omega_s = \frac{2\pi}{T_s} = 2\pi f_s$**）与**频域卷积定理**（千万别忘前面的 $\frac{1}{2\pi}$！）：

$$
X_s(\omega) = \frac{1}{2\pi} X(\omega) * P(\omega) = \frac{1}{2\pi} X(\omega) * \left[ \frac{2\pi}{T_s} \sum_{k=-\infty}^{+\infty} \delta(\omega - k\omega_s) \right] = \frac{1}{T_s} \sum_{k=-\infty}^{+\infty} X(\omega - k\omega_s)
$$

看着这行清晰的公式，采样在频域干的事真相大白：**采样并没有打碎原频谱的形状，而是把原连续频谱 $X(\omega)$ 幅度乘上 $\frac{1}{T_s}$ 后，沿着频率轴每隔采样角频率 $\omega_s$ 无限次平移复制（周期延拓）！**（对比提取出的离散序列 $x[n] = x(n T_s)$ 的 DTFT，利用 $\Omega = \omega T_s$ 立得 $X(e^{j\Omega}) = X_s(\omega)\big\rvert_{\omega = \Omega / T_s} = \frac{1}{T_s}\sum_{k=-\infty}^{+\infty} X\!\left(\frac{\Omega - 2\pi k}{T_s}\right)$。）

### 2. 奈奎斯特采样定理与理想低通内插重建

既然 $X_s(\omega)$ 里原封不动躺着 $k = 0$ 那份中央原版频谱 $\frac{1}{T_s}X(\omega)$，什么时候我们能拿一把剪刀（理想低通滤波器）把它干干净净剪出来还原成 $x(t)$？

两个前提缺一不可：

- **原信号必须是带限信号**：存在最高截止角频率 $\omega_m = 2\pi f_m$，使得当 $\lvert \omega \rvert > \omega_m$ 时 $X(\omega) = 0$；
- **相邻频谱副本不能互相踩脚重叠**：中央副本的右边缘在 $+\omega_m$，右侧 $k = 1$ 号副本的左边缘在 $\omega_s - \omega_m$。要让两者不交叠，必须满足 $\omega_s - \omega_m \ge \omega_m$（若在最高频 $\pm\omega_m$ 处恰好含有正弦冲激如 $\cos(\omega_m t)$，则必须严格大于 $\omega_s > 2\omega_m$，否则两个冲激叠在一起相位抵消可能采样全为 $0$！）：

$$
\omega_s \ge 2\omega_m \iff f_s \ge 2 f_m \iff T_s \le \frac{1}{2 f_m} = \frac{\pi}{\omega_m}
$$

这就是**奈奎斯特-香农（Nyquist-Shannon）采样定理**！记住两个专属名词：最低允许采样率 **$f_N = 2 f_m$（或 $\omega_N = 2\omega_m$）称为奈奎斯特频率（奈奎斯特率）**；最大允许采样时间间隔 **$T_N = \frac{1}{2 f_m} = \frac{\pi}{\omega_m}$ 称为奈奎斯特间隔**。

当满足过采样条件 $\omega_s > 2\omega_m$ 时，中央副本与 $k = 1$ 副本之间会留出一段空白缓冲带 $(\omega_m, \omega_s - \omega_m)$！此时只需让 $x_s(t)$ 通过一个**通带增益为 $T_s$**（把刚才缩小的 $\frac{1}{T_s}$ 补回来！）、**截止频率 $\omega_c$ 落在空隙里**的理想低通滤波器：

$$
\omega_m < \omega_c < \omega_s - \omega_m, \qquad f_m < f_c < f_s - f_m
$$

就能分毫不差地取出 $Y(\omega) = X_s(\omega)H_{\mathrm{LP}}(\omega) = X(\omega)$！若取正中间 $\omega_c = \frac{\omega_s}{2} = \frac{\pi}{T_s}$，其冲激响应为 $h_{\mathrm{LP}}(t) = T_s \cdot \frac{\omega_c}{\pi}\operatorname{Sa}(\omega_c t) = \operatorname{Sa}\!\left[\frac{\pi}{T_s}t\right]$，在时域与冲激串卷积即得著名的 **Whittaker-Shannon $\operatorname{Sa}$ 内插重建公式**：

$$
x(t) = x_s(t) * h_{\mathrm{LP}}(t) = \sum_{n=-\infty}^{+\infty} x(n T_s) \operatorname{Sa}\!\left[ \frac{\pi}{T_s}(t - n T_s) \right]
$$

每个采样点 $n T_s$ 都长出一朵峰值等于样本值 $x(n T_s)$、在其余所有采样点 $m T_s\;(m \neq n)$ 恰好过零点的 $\operatorname{Sa}$ 波，无数朵 $\operatorname{Sa}$ 波在样本之间天衣无缝地填平还原出光滑连续曲线！

### 3. 期末高频母题：复合变形信号的最高频率与最大采样间隔

如果已知 $f(t)$ 的最高角频率为 $\omega_m$，题目不直接采 $f(t)$，而是采经过加、乘、卷积、尺度变换后的复合信号（2024 春 A 卷填空第 1 题、2024 未标卷真题、2026 春第 8 次作业连续全考！），记住下面四条**带宽代数法则**，30 秒内通杀一切变形：

- **时间尺度展缩** $f(at + b)$：平移 $b$ 不改带宽；由尺度性质 $\frac{1}{\lvert a \rvert}F\!\left(\frac{\omega}{a}\right)$，非零范围 $\left\lvert \frac{\omega}{a} \right\rvert \le \omega_m \implies \lvert \omega \rvert \le \lvert a \rvert \omega_m$，**最高频率乘以 $\lvert a \rvert$**！
- **两信号相加** $g_1(t) + g_2(t)$：频谱直接相加 $G_1(\omega) + G_2(\omega)$，支撑集取并集，**最高频率取较大者 $\max(\omega_1, \omega_2)$**！
- **两信号时域相乘** $g_1(t) \cdot g_2(t)$：频域做卷积 $\frac{1}{2\pi}G_1(\omega) * G_2(\omega)$，支撑集首尾相加，**最高频率等于两者之和 $\omega_1 + \omega_2$**！（特例：$f^n(t)$ 的最高频率为 $n\omega_m$。）
- **两信号时域卷积** $g_1(t) * g_2(t)$：频域直接相乘 $G_1(\omega)G_2(\omega)$，只要有一个因子为零乘积即为零（支撑集取交集），**最高频率取较小者 $\min(\omega_1, \omega_2)$**！

算完复合信号的最终最高角频率 $\omega_{\max}$ 后，套用 $T_{\max} = \frac{\pi}{\omega_{\max}}$（或最小采样角频率 $\omega_{s,\min} = 2\omega_{\max}$），一步到位！

### 4. 欠采样混叠（Aliasing）：高频怎么伪装成低频

如果违反采样定理，用过低的采样率 $\omega_0 < \omega_s < 2\omega_0$ 去采单频余弦 $x(t) = \cos(\omega_0 t)$（原频谱在 $\pm\omega_0$ 处有一对强度 $\pi$ 的冲激），会发生什么不可逆灾难？

画频谱周期复制图（以截止频率 $\omega_c = \frac{\omega_s}{2}$ 的低通重建滤波器去截取主值带 $\left[-\frac{\omega_s}{2}, \frac{\omega_s}{2}\right]$）：

- 原信号的正负频率 $\pm\omega_0$ 因为绝对值大于 $\frac{\omega_s}{2}$，**全被挡在了低通门外滤掉了**！
- 但是！右侧 $k = 1$ 号副本把原负频率 $-\omega_0$ 向右搬移到了 **$\omega_s - \omega_0$**；左侧 $k = -1$ 号副本把原正频率 $+\omega_0$ 向左搬移到了 **$-(\omega_s - \omega_0)$**！由于 $\omega_0 < \omega_s < 2\omega_0 \implies 0 < \omega_s - \omega_0 < \frac{\omega_s}{2}$，这对异频入侵者钻进了低通通带 $\left[-\frac{\omega_s}{2}, \frac{\omega_s}{2}\right]$ 里！
- 经过增益为 $T_s$ 的理想低通滤波器后，输出频谱变成 $\pi[\delta(\omega - (\omega_s - \omega_0)) + \delta(\omega + (\omega_s - \omega_0))]$，重建出来的连续波形变成了低频假信号：

$$
x_r(t) = \cos\big[(\omega_s - \omega_0)t\big] \neq \cos(\omega_0 t)
$$

你再去检查所有采样瞬间 $t = n T_s$（利用 $\omega_s T_s = 2\pi$）：

$$
x_r(n T_s) = \cos\big[(\omega_s - \omega_0)n T_s\big] = \cos(2\pi n - \omega_0 n T_s) = \cos(\omega_0 n T_s) = x(n T_s)
$$

**假低频信号 $x_r(t)$ 在每一个采样点上的数值，跟真高频信号 $x(t)$ 分毫不差**！这意味着一旦采样前没有加模拟**抗混叠低通滤波器**先把超过 $\frac{\omega_s}{2}$ 的高频切掉，采样之后的数字芯片无论算力多强，都再也不可能区分这个样本序列到底是来自 $\omega_0$ 还是来自 $\omega_s - \omega_0$（就像电影每秒拍 24 帧时，高速正转的直升机螺旋桨在银幕上看起来像在缓慢倒转一样）。

**思考与小练**：
**题 1（复合信号带宽与最大采样间隔——融合 2024 春 A 卷填空与未标卷真题）**：已知连续带限信号 $f(t)$ 的最高角频率为 $\omega_m$。分别求出下列三个信号的最高角频率 $\omega_{\max}$ 以及不发生频谱混叠的最大采样间隔 $T_{\max}$：
（1）$y_1(t) = f\!\left(\frac{t}{2}\right) + f\!\left(\frac{t}{3}\right)$；
（2）$y_2(t) = f(2t) \cdot f\!\left(\frac{t}{2}\right)$；
（3）$y_3(t) = f(t) * f(2t + 1)$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先算每个尺度子项 $\lvert a \rvert\omega_m$：记住相加取 $\max$、相乘取和 $+$、卷积取 $\min$，最后代入 $T_{\max} = \frac{\pi}{\omega_{\max}}$（注意角频率对应分子是 $\pi$ 而不是 $2\pi$：$T_{\max} = \frac{2\pi}{2\omega_{\max}} = \frac{\pi}{\omega_{\max}}$！）。

**完整解答**：

先算各基本因子的最高角频率：$f(t/2)$ 为 $\frac{1}{2}\omega_m$，$f(t/3)$ 为 $\frac{1}{3}\omega_m$，$f(2t)$ 和 $f(2t + 1)$ 均为 $2\omega_m$。

**（1）相加取大**：$\omega_{\max,1} = \max\!\left(\frac{\omega_m}{2}, \frac{\omega_m}{3}\right) = \frac{\omega_m}{2}$，故最大采样间隔 $T_{\max,1} = \frac{\pi}{\omega_m / 2} = \frac{2\pi}{\omega_m}$。

**（2）相乘求和（频域卷积）**：$\omega_{\max,2} = 2\omega_m + \frac{\omega_m}{2} = \frac{5}{2}\omega_m$，故最大采样间隔 $T_{\max,2} = \frac{\pi}{\frac{5}{2}\omega_m} = \frac{2\pi}{5\omega_m}$。

**（3）卷积取小（频域相乘）**：$f(t)$ 频带为 $[-\omega_m, \omega_m]$，$f(2t + 1)$ 频带为 $[-2\omega_m, 2\omega_m]$，相乘后非零公共区间缩为较窄者，$\omega_{\max,3} = \min(\omega_m, 2\omega_m) = \omega_m$（对应奈奎斯特采样角频率 $2\omega_m$），最大采样间隔 $T_{\max,3} = \frac{\pi}{\omega_m}$。

**易错提醒**：考场上不少人栽在最后一步单位换算：$\omega_s \ge 2\omega_{\max} \implies \frac{2\pi}{T} \ge 2\omega_{\max} \implies T \le \frac{\pi}{\omega_{\max}}$（分子的 $2$ 被约掉了！千万别写成 $\frac{2\pi}{\omega_{\max}}$，除非分母写的是 $2\omega_{\max}$）。

</details>

**题 2（冲激采样串的拉氏变换与频谱周期性证明——2024 春 A 卷第 5 大题原题）**：设连续时间冲激串信号为 $x(t) = \sum_{n=0}^{\infty} e^{-n T}\delta(t - n T)$，其中常数 $T > 0$。
（1）求 $x(t)$ 的拉普拉斯变换 $X(s)$，并严格求出其收敛域 ROC；
（2）说明 $x(t)$ 的连续傅里叶变换 $X(\omega)$ 是否存在，若存在请写出 $X(\omega)$ 并证明它是关于 $\omega$ 的周期函数，给出最小正周期。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：（1）逐项使用 $\mathcal{L}[\delta(t - nT)] = e^{-nsT}$，配成公比为 $q = e^{-(s+1)T}$ 的无穷等比级数，由 $\lvert q \rvert < 1$ 解出 $\operatorname{Re}(s)$；（2）检验虚轴 $\operatorname{Re}(s) = 0$ 是否落在 ROC 内，令 $s = j\omega$ 验证周期！

**完整解答**：

**（1）求 $X(s)$ 与 ROC**：利用线性与延时冲激拉氏变换 $\mathcal{L}[\delta(t - nT)] = e^{-nsT}$，有：

$$
X(s) = \sum_{n=0}^{\infty} e^{-nT} e^{-nsT} = \sum_{n=0}^{\infty} \left[ e^{-(s + 1)T} \right]^n
$$

设 $s = \sigma + j\omega$，公比模长为 $\left\lvert e^{-(\sigma + 1 + j\omega)T} \right\rvert = e^{-(\sigma + 1)T}$。无穷等比级数收敛当且仅当：

$$
e^{-(\sigma + 1)T} < 1 \xlongequal{T > 0} -(\sigma + 1)T < 0 \iff \sigma = \operatorname{Re}(s) > -1
$$

求和得：

$$
X(s) = \frac{1}{1 - e^{-(s + 1)T}}, \qquad \text{ROC: } \operatorname{Re}(s) > -1
$$

**（2）证明 $X(\omega)$ 存在且周期**：因为虚轴 $\operatorname{Re}(s) = 0 > -1$ **严格包含在收敛域内部**，故 $x(t)$ 的傅里叶变换存在，直接将 $s = j\omega$ 代入 $X(s)$ 即得：

$$
X(\omega) = \frac{1}{1 - e^{-T} e^{-j\omega T}}
$$

检验周期性：因复指数 $e^{-j\omega T}$ 关于 $\omega$ 的最小正周期为 $\omega_s = \frac{2\pi}{T}$，对任意 $\omega$ 有：

$$
X\!\left(\omega + \frac{2\pi}{T}\right) = \frac{1}{1 - e^{-T} e^{-j(\omega + \frac{2\pi}{T})T}} = \frac{1}{1 - e^{-T} e^{-j\omega T} e^{-j2\pi}} = X(\omega)
$$

故 $X(\omega)$ 是以 **$\frac{2\pi}{T}$** 为最小正周期的周期函数！（本质原因：$x(t)$ 正是对 $e^{-t}u(t)$ 以间隔 $T$ 进行理想冲激采样得到的离散化信号，时域离散采样必然导致频域以 $\frac{2\pi}{T}$ 周期化。）

**易错提醒**：看清楚题目里的公比是 $e^{-T(s + 1)}$ 而不是 $e^{-Ts - 1}$！解不等式 $-(\sigma + 1)T < 0$ 时因为 $T > 0$ 直接约掉 $T$，收敛域是 $\operatorname{Re}(s) > -1$，与 $T$ 的大小无关。

</details>

**题 3（过采样滤波器设计边界与欠采样假频计算——融合第 8 次作业 Q1 & Q3）**：
（1）对最高频率 $f_m = 800\text{ Hz}$ 的带限语音信号 $f(t)$ 进行理想冲激采样，若采样间隔选为 $T_s = 0.5\text{ ms}$，为通过理想低通滤波器无失真恢复 $f(t)$，该低通滤波器的截止频率 $f_c$ 允许在什么区间内取值？若改以 $T_s = 2\text{ ms}$ 采样，还能无失真恢复吗？
（2）现对单频余弦 $x(t) = \cos(2\pi \times 900 t)$ 以采样频率 $f_s = 1000\text{ Hz}$ 采样，再送入截止频率 $f_c = 500\text{ Hz}$、通带增益为 $T_s$ 的理想低通滤波器，直接写出输出重建信号 $x_r(t)$ 的解析式。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：（1）先算奈奎斯特间隔 $T_N = \frac{1}{2 f_m}$，采样率 $f_s = \frac{1}{T_s}$，通带边缘必须卡在 $(f_m, f_s - f_m)$ 之间！（2）$f_0 = 900\text{ Hz} > \frac{f_s}{2} = 500\text{ Hz}$，发生混叠，折叠进 $[-500, 500]\text{ Hz}$ 的假频正是 $\lvert f_s - f_0 \rvert$！

**完整解答**：

**（1）** 最高频率 $f_m = 800\text{ Hz}$，奈奎斯特频率 $f_N = 2 f_m = 1600\text{ Hz}$，最大允许采样间隔 $T_{\max} = \frac{1}{1600}\text{ s} = 0.625\text{ ms}$。

- 当 $T_s = 0.5\text{ ms} < 0.625\text{ ms}$ 时，实际采样频率 $f_s = \frac{1}{0.5 \times 10^{-3}} = 2000\text{ Hz} > 1600\text{ Hz}$，不发生混叠！中央频谱右边界为 $f_m = 800\text{ Hz}$，第一复制谱左边界为 $f_s - f_m = 2000 - 800 = 1200\text{ Hz}$，故理想低通截止频率 $f_c$ 应满足：

$$
800\text{ Hz} < f_c < 1200\text{ Hz}
$$

- 当 $T_s = 2\text{ ms}$ 时，$f_s = 500\text{ Hz} < 1600\text{ Hz}$，严重违反采样定理，频谱副本重叠混叠，**无法通过任何线性时不变低通滤波器无失真恢复原信号**。

**（2）** 原信号频率 $f_0 = 900\text{ Hz}$，采样率 $f_s = 1000\text{ Hz}$，折叠频率（奈奎斯特半频）为 $\frac{f_s}{2} = 500\text{ Hz}$。采样后频谱在 $k f_s \pm f_0$ 处产生冲激对；落在低通通带 $[-500, 500]\text{ Hz}$ 内的唯一一对频率来自 $k = \pm 1$ 阶副本：

$$
f_{\text{alias}} = f_s - f_0 = 1000 - 900 = 100\text{ Hz}
$$

增益 $T_s$ 恰好抵消采样因子 $\frac{1}{T_s}$，因此滤波器输出的连续信号变成了一个 $100\text{ Hz}$ 的低音余弦波：

$$
x_r(t) = \cos(2\pi \times 100 t)
$$

**易错提醒**：如果输入的不是偶函数 $\cos$ 而是奇函数 $\sin(2\pi \times 900 t)$，要注意混叠进正半轴 $+100\text{ Hz}$ 的那根谱线其实来自原**负频率** $-900\text{ Hz} + 1000\text{ Hz} = +100\text{ Hz}$，相位符号会翻转，输出会变成 **$-\sin(2\pi \times 100 t)$**（代 $n = 1, t = 0.001\text{ s}$ 秒验：$\sin(1.8\pi) = -\sin(0.2\pi)$，加负号才相等）！

</details>
