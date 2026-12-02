---
title: "速成 · 信号与系统"
description: "一张知识网串起连续与离散信号、LTI 系统、卷积与五大变换，提炼北航期末选择填空易错禁区、六大计算简答母题固定套路与串联自测题。"
date: 2026-08-27
updated: 2026-12-02
tags: ["速成"]
---

整门《信号与系统》看似公式繁杂，其实从头到尾只围绕一个核心问题打转：**已知输入信号 $e(t)$（或 $x[n]$）和系统模型，怎么最省力地算出输出响应 $r(t)$（或 $y[n]$），并看透系统的稳定性与滤波特性？**

复习时不要孤立地背单章公式，先把整门课挂回两条正交的主干线上：

- **第一条线（时域脉冲分解 $\to$ 卷积）**：把任意输入切成无数个移位冲激 $\delta(t - \tau)$ 或单位样值 $\delta[n - k]$，利用线性时不变（LTI）性质把单次冲激响应 $h$ 叠加起来，得到时域卷积 $y = x * h$。
- **第二条线（频域/复频域正交分解 $\to$ 代数乘积）**：因为复指数信号 $e^{st}$ 和 $z^n$ 是 LTI 系统的**特征函数**（过系统不产生新频率，只乘系统函数 $H(s)$ 或 $H(z)$），把输入投影到复指数正交基上，就能把棘手的微积分方程和时域卷积统统变成简单的代数乘除法 $Y = H \cdot X$！

## 一、跨章概念咬合总表（秒杀选择与填空）

### 1. 四大傅里叶分析与 DFT 的“此离彼周”黄金对偶表

北航期末选择题（第 5、6 题）每年必考各类变换的时频特征。牢记四字铁律——**“此离彼周”**（一个域的离散化必然对应另一个域的周期化；一个域的连续非周期对应另一个域的连续非周期）：

| 分析工具 | 适用时域信号 | 频域频谱特征 | 核心关联与工程定位 |
| --- | --- | --- | --- |
| **CTFS（连续傅里叶级数）** | 连续、**周期**（周期 $T_1$） | **离散**（谱线间距 $\omega_1 = \frac{2\pi}{T_1}$）、非周期 | 实偶信号仅含直流与余弦；奇谐信号 $f(t \pm T_1/2) = -f(t)$ **仅含奇次谐波** |
| **CTFT（连续傅里叶变换）** | 连续、非周期 | 连续、非周期 | $T_1 \to \infty$ 的谱密度极限；周期信号广义 FT 为冲激串 $2\pi\sum F_n\delta(\omega - n\omega_1)$ |
| **DTFT（离散时间傅里叶变换）** | **离散**、非周期 | 连续、**周期**（周期 $2\pi$） | 当 $z$ 变换 ROC 包含单位圆 $\lvert z \rvert = 1$ 时，$X(e^{j\Omega}) = X(z)\big\rvert_{z=e^{j\Omega}}$ |
| **DFS（离散傅里叶级数）** | **离散**、**周期**（周期 $N$） | **离散**、**周期**（周期 $N$） | 离散复指数每 $N$ 次谐波重复一次，仅含 $N$ 个独立正交基 |
| **DFT（离散傅里叶变换）** | 有限长 $N$ 点离散序列 | 有限长 $N$ 点离散频谱 | 对有限序列 DTFT 在 $[0, 2\pi)$ 等距采 $N$ 点；底层隐含周期 $N$ 延拓，用 **FFT** 加速至 $O(N\log_2 N)$ |

### 2. 连续 vs 离散 LTI 系统全维度对照与考场禁区

通过采样映射 **$z = e^{s T_s} = e^{(\sigma + j\omega)T_s} = r e^{j\Omega}$**，连续系统（$s$ 域）与离散系统（$z$ 域）严丝合缝一一对应：

| 对比维度 | 连续时间 LTI 系统（$t,\; s = \sigma + j\omega$） | 离散时间 LTI 系统（$n,\; z = r e^{j\Omega}$） | 考场高频失分禁区 |
| --- | --- | --- | --- |
| **系统方程** | $\sum_{k=0}^N a_k r^{(k)}(t) = \sum_{m=0}^M b_m e^{(m)}(t)$ | $\sum_{k=0}^N a_k y[n - k] = \sum_{m=0}^M b_m x[n - m]$ | 连续右端含 $e^\prime(t)$ 遇阶跃必有 $0^- \to 0^+$ 跳变；离散可直接递推无跳变 |
| **零状态卷积** | $\int_{-\infty}^{+\infty} x(\tau)h(t - \tau)\,\mathrm{d}\tau$ | $\sum_{k=-\infty}^{+\infty} x[k]h[n - k]$ | 两个长度 $L_1, L_2$ 序列线性卷积长 **$L_1 + L_2 - 1$**；起点为 $n_1 + n_2$ |
| **因果性判据** | 时域：$t < 0$ 时 $h(t) = 0$；$s$ 域：ROC 为最右极点右半平面 | 时域：$n < 0$ 时 $h[n] = 0$；$z$ 域：ROC 为最外极点圆外（含 $\infty$） | 双边逆变换不看 ROC 全写成 $u(t)$ 或 $u[n]$ 会把左边信号算反！ |
| **BIBO 稳定判据** | 时域：$\int_{-\infty}^{\infty} \lvert h(t) \rvert\,\mathrm{d}t < \infty$；$s$ 域：ROC 含虚轴 $\operatorname{Re}(s)=0$ | 时域：$\sum_{n=-\infty}^{\infty} \lvert h[n] \rvert < \infty$；$z$ 域：ROC 含单位圆 $\lvert z \rvert = 1$ | **因果 + 有理 + 稳定** $\iff$ 连续极点全在**左开半平面** / 离散极点全在**单位圆内** |
| **临界稳定** | 虚轴上仅有一阶单极点（其余在左半平面） | 单位圆上仅有一阶单极点（其余在单位圆内） | 工程 BIBO 意义下属不稳定，答题写明“临界稳定（虚轴/单位圆单极点）”最稳妥 |
| **单边初值带入** | $\mathcal{L}_+\{f^\prime(t)\} = sF(s) - f(0^-)$ | $\mathcal{Z}_+\{y[n - 1]\} = z^{-1}Y^+(z) + y[-1]$ | 拉氏微分是**减** $f(0^-)$，单边 $z$ 右移是**加** $y[-1]$，正负号切勿背反！ |
| **初值定理** | $f(0^+) = \lim_{s \to \infty} sF(s)$（**限真分式 $m < n$**） | $x[0] = \lim_{z \to \infty} X(z)$（**限因果序列**） | $F(s)$ 若分子次数 $\ge$ 分母次数（假分式），含冲激，必须先长除剥离多项式！ |
| **终值定理** | $f(\infty) = \lim_{s \to 0} sF(s)$ | $x[\infty] = \lim_{z \to 1} (1 - z^{-1})X(z)$ | **铁门槛**：只有当 $sF(s)$ 极点全在左开半平面 / $(z-1)X(z)$ 极点全在单位圆内时才可用！ |

### 3. 核心必背变换对与高频运算性质速查卡

**（1）连续傅里叶变换（CTFT）必背母对与性质**：

- **基础对**：$\delta(t) \leftrightarrow 1$；$1 \leftrightarrow 2\pi\delta(\omega)$；$e^{j\omega_0 t} \leftrightarrow 2\pi\delta(\omega - \omega_0)$；$\operatorname{sgn}(t) \leftrightarrow \dfrac{2}{j\omega}$；**$u(t) \leftrightarrow \pi\delta(\omega) + \dfrac{1}{j\omega}$**（严禁漏 $\pi\delta(\omega)$！）；
- **能量对**：$e^{-at}u(t)\;(a>0) \leftrightarrow \dfrac{1}{a + j\omega}$；$e^{-a\lvert t \rvert}\;(a>0) \leftrightarrow \dfrac{2a}{a^2 + \omega^2}$；门宽 $\tau$ 幅值 $E$ 的矩形门 $G_\tau(t) \leftrightarrow E\tau\operatorname{Sa}\!\left(\dfrac{\omega\tau}{2}\right)$；理想低通 $\dfrac{\omega_c}{\pi}\operatorname{Sa}(\omega_c t) \leftrightarrow u(\omega + \omega_c) - u(\omega - \omega_c)$；
- **五大高频性质**：
  - 对偶性：$F(t) \leftrightarrow 2\pi f(-\omega)$（若 $f$ 为偶函数则 $F(t) \leftrightarrow 2\pi f(\omega)$）；
  - 尺度与时移：$f(at) \leftrightarrow \dfrac{1}{\lvert a \rvert}F\!\left(\dfrac{\omega}{a}\right)$；$f(t - t_0) \leftrightarrow F(\omega)e^{-j\omega t_0}$；
  - **正余弦调制**（必考选择！）：$f(t)\cos(\omega_0 t) \leftrightarrow \dfrac{1}{2}[F(\omega - \omega_0) + F(\omega + \omega_0)]$；**$f(t)\sin(\omega_0 t) \leftrightarrow \dfrac{j}{2}[F(\omega + \omega_0) - F(\omega - \omega_0)]$**；
  - 时频微分：$f^{(n)}(t) \leftrightarrow (j\omega)^n F(\omega)$；**$t f(t) \leftrightarrow j\dfrac{\mathrm{d}F(\omega)}{\mathrm{d}\omega}$**（遇 $F(-\omega/3)$ 求导必乘内层导数 $-1/3$！）；
  - 卷积与相乘：$f_1 * f_2 \leftrightarrow F_1 F_2$；$f_1 \cdot f_2 \leftrightarrow \dfrac{1}{2\pi} F_1 * F_2$。

**（2）拉普拉斯变换与 $z$ 变换核心成对公式**：

- **拉氏变换**：$\dfrac{t^{n-1}}{(n-1)!}e^{-at}u(t) \leftrightarrow \dfrac{1}{(s + a)^n}$（$\operatorname{Re}(s) > -a$）；$-e^{-at}u(-t) \leftrightarrow \dfrac{1}{s + a}$（$\operatorname{Re}(s) < -a$）；$e^{-\alpha t}\cos(\omega_0 t)u(t) \leftrightarrow \dfrac{s + \alpha}{(s + \alpha)^2 + \omega_0^2}$；$e^{-\alpha t}\sin(\omega_0 t)u(t) \leftrightarrow \dfrac{\omega_0}{(s + \alpha)^2 + \omega_0^2}$；单边延时 $f(t - t_0)u(t - t_0) \leftrightarrow e^{-st_0}F(s)$。
- **$z$ 变换**：$a^n u[n] \leftrightarrow \dfrac{z}{z - a}$（$\lvert z \rvert > \lvert a \rvert$）；$-a^n u[-n - 1] \leftrightarrow \dfrac{z}{z - a}$（$\lvert z \rvert < \lvert a \rvert$）；**$n a^n u[n] \leftrightarrow \dfrac{a z}{(z - a)^2} = \dfrac{a z^{-1}}{(1 - a z^{-1})^2}$**（$\lvert z \rvert > \lvert a \rvert$）。

**（3）奈奎斯特采样与复合信号带宽速算表**：
设带限信号 $f(t)$ 最高角频率为 $\omega_m$，无混叠采样要求 $\omega_s \ge 2\omega_{\max}$ 即**最大采样间隔 $T_{\max} = \dfrac{\pi}{\omega_{\max}}$**：

- 尺度 $f(at + b)$：$\omega_{\max} = \lvert a \rvert \omega_m$；
- 相加 $f_1 + f_2$：$\omega_{\max} = \max(\omega_1, \omega_2)$；
- **时域相乘 $f_1 \cdot f_2$（频域卷积）**：$\omega_{\max} = \omega_1 + \omega_2$（平方 $f^2(t)$ 带宽翻倍为 $2\omega_m$！）；
- **时域卷积 $f_1 * f_2$（频域相乘）**：$\omega_{\max} = \min(\omega_1, \omega_2)$。

## 二、北航期末六大必考母题固定套路清单

北航《信号与系统》期末卷面固定为 **10 道选择（20 分）+ 10 道填空（20 分）+ 6 道简答计算大题（60 分）**。考场上遇到对应题型，按以下SOP步骤流水线作业：

### 套路 1：信号自变量变换、冲激运算与系统性质秒判（选择填空前 4 题）

1. **画 $f(at + b)$ 顺序**：永远只替换单独的字母 $t$！推荐**先平移 $b$（左加右减）得 $f(t + b)$，再将横坐标压缩为 $\frac{1}{\lvert a \rvert}$（若 $a < 0$ 绕纵轴翻转）**；若先缩放，第二步必须提取系数写成 $f[a(t + b/a)]$ 平移 $b/a$！
2. **冲激与冲激偶积分**：先看冲激点 $t_0$ 是否在积分上下限内（不在直接写 $0$！）；遇到 $\delta(at + b)$ 先提 $\frac{1}{\lvert a \rvert}\delta(t + b/a)$；乘积 $f(t)\delta(t - t_0) = f(t_0)\delta(t - t_0)$ 必带 $\delta$，积分 $\int f(t)\delta(t - t_0)\,\mathrm{d}t = f(t_0)$ 才是常数；冲激偶积分 $\int_{-\infty}^\infty f(t)\delta^\prime(t - t_0)\,\mathrm{d}t = -f^\prime(t_0)$ 必带负号！
3. **系统性质三大刺客**：① 含额外常数（如 $y = 2x + 1$）非线性；② 含显式时间因子 $t x(t)$、时间展缩 $x(3t)$ 或**固定常数积分限 $\int_1^t x(\tau)\,\mathrm{d}\tau$** 必为**时变系统**；③ $x(3t)$、$x(t + 1)$ 用到未来输入必**非因果**。
4. **三角函数正交区间陷阱**：$\{\sin t, \sin 2t\}$ 在 $(0, 1)$ 上**非正交**；$\{\cos t, \cos 2t\}$ 在 $(0, \pi/2)$ 上积分为 $1/3 \neq 0$ **非正交**！

### 套路 2：高阶连续与离散系统稳定性判据（计算第 1 题，10 分）

- **连续系统 $D(s) = 0$**：① 先看所有系数是否全同号且不缺项（缺项或异号直接判**不稳定**！）；② 三阶多项式 $a_3 s^3 + a_2 s^2 + a_1 s + a_0$（$a_k > 0$）算内外积：若 $a_2 a_1 > a_3 a_0$ **稳定**；若 $a_2 a_1 = a_3 a_0$ 可分组提公因式拆出 $(s^2 + \omega_0^2)$，虚轴单极点，写**临界稳定（BIBO 不稳定）**；若 $a_2 a_1 < a_3 a_0$ 或试根拆出正实根，**不稳定**。
- **离散系统 $D(z) = 0$**：因式分解求出所有极点 $p_i$，算模长 $\lvert p_i \rvert$——全部严格满足 $\lvert p_i \rvert < 1$ 则**稳定**；只要有一个 $\lvert p_i \rvert > 1$ 则**不稳定**；单极点 $\lvert p_i \rvert = 1$ 且其余 $< 1$ 则**临界稳定**。

### 套路 3：已知全响应 $y(0^+), y^\prime(0^+)$ 求 $y_{\mathrm{zs}}(t)$ 与 $y_{\mathrm{zi}}(t)$（计算第 4 题，12 分）

切忌把全响应的 $0^+$ 当作 $0^-$ 直接塞给零输入！严格按四步走：

- **第 1 步**：零状态下求 $Y_{\mathrm{zs}}(s) = H(s)X(s)$，部分分式遮盖法求出 $y_{\mathrm{zs}}(t)$；
- **第 2 步**：在 $t > 0$ 上求出零状态占用的初值 $y_{\mathrm{zs}}(0^+)$ 和导数初值 $y^\prime_{\mathrm{zs}}(0^+)$；
- **第 3 步**：相减剥离纯零输入初值 **$y_{\mathrm{zi}}(0^+) = y(0^+) - y_{\mathrm{zs}}(0^+)$，$y^\prime_{\mathrm{zi}}(0^+) = y^\prime(0^+) - y^\prime_{\mathrm{zs}}(0^+)$**；
- **第 4 步**：设齐次解 $y_{\mathrm{zi}}(t) = (C_1 e^{\lambda_1 t} + C_2 e^{\lambda_2 t})u(t)$，代入第 3 步初值解出 $C_1, C_2$。（若单独考选择题求 $r(0^+)$，将微分方程两边在 $[0^-, 0^+]$ 上积分匹配 $\delta(t)$ 系数即得跳变量！）

### 套路 4：离散系统由零极点与 $H(\infty)$ 全套求解（计算第 3 题，12 分）

- **第 1 步**：写 $H(z) = k\frac{(z - z_1)(z - z_2)}{(z - p_1)(z - p_2)}$，由 $\lim_{z \to \infty} H(z) = k = H(\infty)$ 定 $k$；
- **第 2 步**：展开并分子分母同除 $z^2$ 化为 $z^{-1}$ 分式，交叉相乘直接写出差分方程；
- **第 3 步**：展开 **$\frac{H(z)}{z}$** 为部分分式，乘回 $z$ 后按因果右边序列写出 $h[n]$；
- **第 4 步**：若带初值 $y[-1], y[-2]$，对差分方程取单边 $z$ 变换（代入 $z^{-1}Y^+ + y[-1]$ 与 $z^{-2}Y^+ + z^{-1}y[-1] + y[-2]$），解出 $Y^+(z)$ 逆变换，最后代 $n = 0$ 与原差分方程递推值对账验算！

### 套路 5：连续分段波形卷积与离散竖式卷积（计算第 5 题，10 分）

- **连续双矩形卷积**：支撑集 $[a, b] * [c, d] = [a + c, b + d]$；等宽出三角形，不等宽（宽 $W_1 \neq W_2$，高 $A_1, A_2$）必出**底宽 $W_1 + W_2$、平顶宽 $\lvert W_1 - W_2 \rvert$、平顶高 $A_1 A_2 \min(W_1, W_2)$ 的等腰梯形**！用 $\max(a, t - d) \le \tau \le \min(b, t - c)$ 写出三段直线并验证拐点连续性。
- **离散短序列卷积**：补齐缺省的 $0$，列竖式错位相加，标准起点 $n_1 + n_2$ 从而对准 $n = 0$ 箭头 $\underset{\uparrow}{}$，最后必用**长度 $L_1 + L_2 - 1$** 与**总和 $(\sum x)(\sum h) = \sum y$** 双重验算！（若求 $N$ 点循环卷积，先把线性卷积下标 $\ge N$ 的尾巴折回开头相加；若用 FFT 算无混叠线性卷积，补零至 **$N \ge L_1 + L_2 - 1$**。）

### 套路 6：三大简答压轴母题满分背诵卡 & 滤波器/图像填空锦囊（6～10 分）

1. **简答母题 A（2023B）：傅里叶变换（FT）与拉普拉斯变换（LT）的物理意义及关系**
   - **FT 物理意义**：将时域非周期信号分解为不同频率连续正弦/复指数振荡 $e^{j\omega t}$ 的叠加，通过幅度谱和相位谱揭示信号各频率成分的强弱与初相分布；但要求信号满足绝对可积（或广义收敛），无法处理指数增长信号及不稳定系统。
   - **LT 物理意义与关系**：LT 先给原信号乘上实指数衰减因子 $e^{-\sigma t}$ 使发散信号收敛，再做傅里叶变换，从而将基函数推广为复指数 $e^{(\sigma + j\omega)t}$，可统一分析稳定与不稳定系统并自然引入初始状态。**FT 是双边 LT 在收敛域包含虚轴（$\sigma = 0$，即 $s = j\omega$）时的特例**。
2. **简答母题 B（2024A & 2024B）：拉氏变换与 $z$ 变换的含义及 $s$ 域与 $z$ 域的关系**
   - **含义**：LT 将连续信号映射至复频域 $s$ 平面，把微分方程化为代数方程；ZT 将离散序列映射至复平面 $z$ 域，把差分方程化为代数方程。
   - **映射关系**：对连续信号以周期 $T$ 采样导出指数映射 **$z = e^{sT} = e^{\sigma T}e^{j\omega T}$**（模长 $r = e^{\sigma T}$，相角 $\Omega = \omega T$）。$s$ 平面**虚轴 $\sigma = 0$ 映射为 $z$ 平面单位圆 $\lvert z \rvert = 1$**；**左半平面 $\sigma < 0$ 映射为单位圆内部 $\lvert z \rvert < 1$**（稳定极点区对应）；**右半平面 $\sigma > 0$ 映射为单位圆外部 $\lvert z \rvert > 1$**；且因 $e^{j(\omega + k\omega_s)T} = e^{j\omega T}$，该映射是**多对一的周期折叠映射**。
3. **简答母题 C（2023A）：DTFT、DFT 与 FFT 的关系与区别**
   - **DTFT** 处理离散非周期序列，频谱**连续且以 $2\pi$ 为周期**，不便计算机直接存储；**DFT** 对有限长 $N$ 点序列的 DTFT 在 $[0, 2\pi)$ 内等距抽取 $N$ 个离散样本（时域隐含周期 $N$ 延拓），使时频均离散有限可供计算机计算，直接算复杂度为 $O(N^2)$；**FFT** 不是新变换，而是利用旋转因子 $W_N$ 的周期性、对称性与可约性进行奇偶分治蝶形计算的 DFT 快速算法，将复杂度降至 **$O(N\log_2 N)$**。
4. **滤波器与图像压缩填空必背四句话**：
   - **滤波器性能指标**（任写两个）：通带截止频率 $\omega_p$、阻带截止频率 $\omega_s$、通带最大衰减 $A_p$（或通带波纹峰值 $\delta_p$）、阻带最小衰减 $A_s$（或阻带波纹峰值 $\delta_s$）。
   - **典型模拟低通滤波器**：巴特沃斯（Butterworth，通带最平坦单调下降）、切比雪夫（Chebyshev，等波纹陡过渡带）、椭圆滤波器；数字滤波器分有反馈需判稳的 **IIR** 与无反馈极点在原点恒稳定、易实现严格线性相位的 **FIR**。
   - **二维图像频谱**：直流分量表示**平均灰度**；低频分量表示**大面积背景区域和缓慢变化轮廓**；高频分量表示**边缘、细节、跳跃部分及噪声**（锐化边缘需增强高频，去噪用低通但理想硬截断会产生振铃效应）；**相位谱决定图像结构的位置信息**。
   - **人眼视觉与 JPEG**：人类视觉系统对亮度比色度更敏感，**对高频信号的敏感程度更低**；JPEG 采用 $8 \times 8$ 分块 **DCT**（实偶镜像延拓消除块边界跳变、集中低频能量），通过**量化器取整**（全流程唯一有损环节）大幅滤除高频心理视觉冗余。

## 三、考前跨章节全真串联自测题

**自测题 1（时域变换、冲激偶、傅里叶性质与采样带宽快准狠连击）**：
（1）计算积分 $I = \int_{-\infty}^{+\infty} (e^{-2t} + 3t)\delta(2t - 4)\,\mathrm{d}t$；
（2）已知 $\mathcal{F}[f(t)] = F(\omega)$，写出 $g(t) = t f(2 - t)\sin(\omega_0 t)$ 的傅里叶变换（分步化简）；
（3）已知 $f(t)$ 的频谱在 $\lvert \omega \rvert > 100\pi\text{ rad/s}$ 时为零，求信号 $w(t) = \big[f(3t) + f(t)\big] \cdot \frac{\sin(200\pi t)}{\pi t}$ 不发生混叠的最小采样频率 $f_{s,\min}$（单位：Hz）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：（1）先提尺度因子 $\frac{1}{\lvert 2 \rvert}$ 定抽样点 $t_0 = 2$；（2）按“内层反转时移 $\to$ 乘 $t$ 频域求导 $\to$ 外层乘 $\sin(\omega_0 t)$ 频移相减”三步稳推；（3）认出 $\frac{\sin(200\pi t)}{\pi t}$ 是截止角频率 $200\pi$ 的理想低通门信号，相加取大、相乘求和！

**完整解答**：

**（1）** 化简冲激尺度：$\delta(2t - 4) = \delta[2(t - 2)] = \frac{1}{2}\delta(t - 2)$，抽样点在 $t = 2 \in (-\infty, +\infty)$。代入得：

$$
I = \frac{1}{2}\big(e^{-2\times 2} + 3\times 2\big) = \frac{1}{2}e^{-4} + 3
$$

**（2）** 分三步构造中间变换：

- 第一步：求 $f_1(t) = f(2 - t) = f[-(t - 2)]$。先反转 $f(-t) \leftrightarrow F(-\omega)$，再右移 $2$ 乘 $e^{-j2\omega}$，得 $F_1(\omega) = F(-\omega)e^{-j2\omega}$；
- 第二步：求 $f_2(t) = t f_1(t) \leftrightarrow F_2(\omega) = j\frac{\mathrm{d}}{\mathrm{d}\omega}\big[F(-\omega)e^{-j2\omega}\big] = j\big[-F^\prime(-\omega)e^{-j2\omega} - j2 F(-\omega)e^{-j2\omega}\big] = \big[2F(-\omega) - j F^\prime(-\omega)\big]e^{-j2\omega}$；
- 第三步：乘 $\sin(\omega_0 t)$ 套用 $\frac{j}{2}[F_2(\omega + \omega_0) - F_2(\omega - \omega_0)]$：

$$
G(\omega) = \frac{j}{2}\Big\{ \big[2F(-\omega - \omega_0) - j F^\prime(-\omega - \omega_0)\big]e^{-j2(\omega + \omega_0)} - \big[2F(-\omega + \omega_0) - j F^\prime(-\omega + \omega_0)\big]e^{-j2(\omega - \omega_0)} \Big\}
$$

**（3）** 原最高角频率 $\omega_m = 100\pi$。括号内 $f(3t)$ 最高角频率为 $300\pi$，$f(t)$ 为 $100\pi$，相加取较大者 $\max(300\pi, 100\pi) = 300\pi$；右侧因子 $\frac{\sin(200\pi t)}{\pi t}$ 的频谱是通带 $[-200\pi, 200\pi]$ 的矩形门，最高角频率为 $200\pi$。两者时域相乘对应频域卷积，总最高角频率相加：

$$
\omega_{\max} = 300\pi + 200\pi = 500\pi\text{ rad/s} \implies f_{\max} = \frac{500\pi}{2\pi} = 250\text{ Hz}
$$

由奈奎斯特定理，最小采样频率为 $f_{s,\min} = 2 f_{\max} = 500\text{ Hz}$。

**易错提醒**：第（1）问漏乘尺度系数 $\frac{1}{2}$ 是考场头号冤案；第（2）问对 $F(-\omega)e^{-j2\omega}$ 求导既是乘积求导又含内层 $-\omega$ 链式负号，慢写一步保拿满分！

</details>

**自测题 2（连续系统稳定性、$0^- \to 0^+$ 跳变与零输入/零状态拆解综合真题）**：
（1）判断三阶连续系统 $r^{(3)}(t) + 4r^{\prime\prime}(t) + 3r^\prime(t) + 12r(t) = e(t)$ 的稳定性并说明依据；
（2）已知因果连续 LTI 系统微分方程为 $y^{\prime\prime}(t) + 4y^\prime(t) + 3y(t) = 2x^\prime(t) + 8x(t)$。当输入 $x(t) = u(t)$，且已知跳变**前**的起始状态为 $y(0^-) = 1,\; y^\prime(0^-) = 0$ 时，求系统的零输入响应 $y_{\mathrm{zi}}(t)$、零状态响应 $y_{\mathrm{zs}}(t)$，并验证跳变**后**的全响应初值 $y(0^+)$ 与 $y^\prime(0^+)$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：（1）一眼看到三阶内外积 $4 \times 3 = 1 \times 12$ 相等，立刻分组因式分解！（2）注意这题直接给了珍贵的 **$0^-$ 历史初值**！直接对微分方程两边取带 $0^-$ 的单边拉氏变换，就能天然把 $Y_{\mathrm{zi}}(s)$ 和 $Y_{\mathrm{zs}}(s)$ 分成左右两块同时解出！

**完整解答**：

**（1）** 特征多项式 $D(s) = s^3 + 4s^2 + 3s + 12 = s^2(s + 4) + 3(s + 4) = (s + 4)(s^2 + 3)$。三个极点分别为左半平面的 $s_1 = -4$ 与虚轴上的一对单阶共轭极点 $s_{2,3} = \pm j\sqrt{3}$。因为虚轴上仅有一阶单极点且无右半平面极点，该系统**临界稳定（BIBO 意义下不稳定）**。

**（2）** 对微分方程两边取单边拉普拉斯变换（注意输入 $x(t) = u(t)$ 满足 $x(0^-) = 0$，$X(s) = \frac{1}{s}$）：

$$
\big[s^2 Y(s) - s y(0^-) - y^\prime(0^-)\big] + 4\big[s Y(s) - y(0^-)\big] + 3Y(s) = \big(2s + 8\big)X(s)
$$

代入 $y(0^-) = 1, y^\prime(0^-) = 0$ 并移项整理，天然分裂为零输入项与零状态项：

$$
(s^2 + 4s + 3)Y(s) = \underbrace{(s + 4)}_{\text{由 } 0^- \text{ 初值产生}} + \underbrace{\frac{2s + 8}{s}}_{\text{由输入 } X(s) \text{ 产生}}
$$

- **求零输入响应**：$Y_{\mathrm{zi}}(s) = \frac{s + 4}{(s + 1)(s + 3)} = \frac{3/2}{s + 1} - \frac{1/2}{s + 3}$，逆变换得：

$$
y_{\mathrm{zi}}(t) = \left( \frac{3}{2}e^{-t} - \frac{1}{2}e^{-3t} \right) u(t)
$$

- **求零状态响应**：$Y_{\mathrm{zs}}(s) = \frac{2s + 8}{s(s + 1)(s + 3)} = \frac{8/3}{s} - \frac{3}{s + 1} + \frac{1/3}{s + 3}$，逆变换得：

$$
y_{\mathrm{zs}}(t) = \left( \frac{8}{3} - 3e^{-t} + \frac{1}{3}e^{-3t} \right) u(t)
$$

- **验证 $0^+$ 跳变初值**：全响应 $y(t) = \left(\frac{8}{3} - \frac{3}{2}e^{-t} - \frac{1}{6}e^{-3t}\right)u(t)$。代入 $t = 0^+$ 得 $y(0^+) = \frac{8}{3} - \frac{3}{2} - \frac{1}{6} = 1 = y(0^-)$（未跳变），而导数初值 $y^\prime(0^+) = \frac{3}{2} + \frac{1}{2} = 2 \neq y^\prime(0^-)$！这正好对应原方程右端 $2u^\prime(t) = 2\delta(t)$ 让 $y^\prime(t)$ 在原点向上跳变了 $2$，账目分毫不差！

**易错提醒**：看清题目给的是 $y(0^-)$ 还是 $y(0^+)$！给 $0^-$ 时直接代单边拉氏微分公式最爽快；给 $0^+$ 时则按套路 3 先求 $y_{\mathrm{zs}}(t)$ 再扣减初值！

</details>

**自测题 3（离散因果系统零极点、差分方程、冲激响应、稳定性与全响应大满贯）**：
已知某离散 LTI 因果系统满足：① 零点在 $z_1 = 0$ 和 $z_2 = -1$；② 极点在 $p_1 = \frac{1}{2}$ 和 $p_2 = -\frac{1}{2}$；③ $H(1) = 4$（注意这次给的是直流增益 $H(1)$ 而不是 $H(\infty)$！）。
（1）求系统函数 $H(z)$、标准差分方程与单位样值响应 $h[n]$，判断系统是否 BIBO 稳定；
（2）当输入为阶跃序列 $x[n] = u[n]$ 且系统初始静止时，求零状态响应 $y_{\mathrm{zs}}[n]$ 及其稳态终值 $y_{\mathrm{zs}}[\infty]$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：看清条件③给的是 $z = 1$ 处的取值 $H(1) = 4$，照样设含待定常数 $k$ 的零极点分式，把 $z = 1$ 代入求 $k$！第（2）问求完 $y_{\mathrm{zs}}[n]$ 后，终值必然等于直流增益 $H(1) \times 1 = 4$！

**完整解答**：

**（1）** 设 $H(z) = k\frac{z(z + 1)}{\left(z - \frac{1}{2}\right)\left(z + \frac{1}{2}\right)} = k\frac{z(z + 1)}{z^2 - \frac{1}{4}}$。代入 $z = 1$：

$$
H(1) = k \cdot \frac{1 \times 2}{1 - \frac{1}{4}} = \frac{8}{3}k = 4 \implies k = \frac{3}{2}
$$

故系统函数为：

$$
H(z) = \frac{\frac{3}{2}z(z + 1)}{z^2 - \frac{1}{4}} = \frac{\frac{3}{2} + \frac{3}{2}z^{-1}}{1 - \frac{1}{4}z^{-2}}
$$

交叉相乘得标准差分方程：$y[n] - \frac{1}{4}y[n - 2] = \frac{3}{2}x[n] + \frac{3}{2}x[n - 1]$。

展开 $\frac{H(z)}{z} = \frac{\frac{3}{2}(z + 1)}{\left(z - \frac{1}{2}\right)\left(z + \frac{1}{2}\right)} = \frac{9/4}{z - \frac{1}{2}} - \frac{3/4}{z + \frac{1}{2}}$，乘回 $z$ 并取右边序列得单位样值响应：

$$
h[n] = \left[ \frac{9}{4}\left(\frac{1}{2}\right)^n - \frac{3}{4}\left(-\frac{1}{2}\right)^n \right] u[n]
$$

因系统因果且两极点 $\pm\frac{1}{2}$ 均严格位于单位圆内，系统 **BIBO 稳定**。

**（2）** 输入 $X(z) = \frac{z}{z - 1}$，故 $\frac{Y_{\mathrm{zs}}(z)}{z} = \frac{\frac{3}{2}z(z + 1)}{(z - 1)\left(z - \frac{1}{2}\right)\left(z + \frac{1}{2}\right)}$。遮盖法求三个留数：

- 在 $z = 1$ 处：$A_1 = \frac{\frac{3}{2}(1)(2)}{1^2 - \frac{1}{4}} = \frac{3}{3/4} = 4$；
- 在 $z = \frac{1}{2}$ 处：$A_2 = \frac{\frac{3}{2}(1/2)(3/2)}{(-1/2)(1)} = -\frac{9}{4}$；
- 在 $z = -\frac{1}{2}$ 处：$A_3 = \frac{\frac{3}{2}(-1/2)(1/2)}{(-3/2)(-1)} = -\frac{1}{4}$。

乘回 $z$ 逆变换得（验算初值：$4 - \frac{9}{4} - \frac{1}{4} = \frac{3}{2} = y_{\mathrm{zs}}[0]$，完全正确！）：

$$
y_{\mathrm{zs}}[n] = \left[ 4 - \frac{9}{4}\left(\frac{1}{2}\right)^n - \frac{1}{4}\left(-\frac{1}{2}\right)^n \right] u[n], \qquad y_{\mathrm{zs}}[\infty] = 4
$$

**易错提醒**：看清题目定增益 $k$ 给的是 $H(\infty)$ 还是 $H(1)$ 或 $h[0]$（其实因果系统的 $H(\infty)$ 就是 $h[0]$）！另外在算 $\frac{Y_{\mathrm{zs}}(z)}{z}$ 时，因为 $H(z)$ 分子本来有一个 $z$、$X(z)$ 分子也有一个 $z$，除以一个 $z$ 后分子还剩一个 $z$，遮盖求留数时千万别把这个剩下的 $z$ 漏代了！

</details>

**自测题 4（时域分段卷积与离散竖式/循环卷积双剑合璧）**：
（1）计算两个连续矩形信号 $f_1(t) = u(t + 1) - u(t - 2)$ 与 $f_2(t) = 3[u(t) - u(t - 1)]$ 的卷积 $y(t) = f_1(t) * f_2(t)$，写出完整分段解析式并指出图形平顶区间与高度；
（2）已知离散序列 $x[n] = \big\{1, \underset{\uparrow}{2}, -1, 3\big\}$ 与 $h[n] = \big\{\underset{\uparrow}{2}, 1, -2\big\}$，求两者的线性卷积 $x[n] * h[n]$；若将两序列从各自起点开始对齐为无偏移因果序列 $\tilde{x}[n] = \{1, 2, -1, 3\}$、$\tilde{h}[n] = \{2, 1, -2\}$，直接写出它们的 **5 点循环卷积** $\tilde{x}[n] \circledast_5 \tilde{h}[n]$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：（1）先用双矩形梯形口诀秒出总区间 $[-1, 3]$、平顶宽 $\lvert 3 - 1 \rvert = 2$、平顶高 $1 \times 3 \times \min(3, 1) = 3$，斜坡段直接连直线都不用硬积！（2）列竖式算 6 点线性卷积，标准起点 $-1 + 0 = -1$；5 点循环卷积只需把第 6 个点（下标 $5$）折回加到下标 $0$ 头上！

**完整解答**：

**（1）** $f_1(t)$ 支撑 $[-1, 2]$（宽 $3$，高 $1$），$f_2(t)$ 支撑 $[0, 1]$（宽 $1$，高 $3$）。总支撑为 $[-1 + 0, 2 + 1] = [-1, 3]$，四个拐点依次为 $-1, 0, 2, 3$，平顶区间为 $[0, 2]$、高度为 $3$，两侧线性升降斜率为 $\pm 3$（也可由 $\int_{\max(-1, t-1)}^{\min(2, t)} 3\,\mathrm{d}\tau$ 逐段验证）：

$$
y(t) = \begin{cases} 3t + 3, & -1 \le t < 0 \\ 3, & 0 \le t < 2 \\ -3t + 9, & 2 \le t < 3 \\ 0, & \text{其他} \end{cases}
$$

**（2）** $x[n]$ 起点 $n_1 = -1$（长 $4$），$h[n]$ 起点 $n_2 = 0$（长 $3$），线性卷积总长 $4 + 3 - 1 = 6$，起点为 $-1 + 0 = -1$（下标 $-1 \sim 4$）。竖式错位相加：

- 乘 $2$：$[2,\; 4,\; -2,\; 6]$
- 乘 $1$（右移 1）：$[0,\; 1,\; 2,\; -1,\; 3]$
- 乘 $-2$（右移 2）：$[0,\; 0,\; -2,\; -4,\; 2,\; -6]$

逐列相加得线性卷积（箭头对准第二个元素 $n = 0$）：

$$
x[n] * h[n] = \big\{ 2,\; \underset{\uparrow}{5},\; -2,\; 1,\; 5,\; -6 \big\}
$$

（总和秒验：$(1+2-1+3)\times(2+1-2) = 5 \times 1 = 5$；结果和 $2 + 5 - 2 + 1 + 5 - 6 = 5$，全对！）

当视作起点在 $0$ 的序列做 $N = 5$ 点循环卷积时，线性卷积下标为 $0, 1, 2, 3, 4, 5$，唯一超出 $[0, 4]$ 的是末尾下标 $5$ 处的 $-6$，将其折叠加到下标 $5 \bmod 5 = 0$ 的 $2$ 上（$2 + (-6) = -4$），即得 5 点循环卷积：

$$
\tilde{x}[n] \circledast_5 \tilde{h}[n] = \big\{ -4,\; 5,\; -2,\; 1,\; 5 \big\}
$$

**易错提醒**：矩形分段卷积写完后花 3 秒把四个临界值 $t = -1, 0, 2, 3$ 代进相邻两段检查是否连续相等，是保住全分的黄金习惯！

</details>
