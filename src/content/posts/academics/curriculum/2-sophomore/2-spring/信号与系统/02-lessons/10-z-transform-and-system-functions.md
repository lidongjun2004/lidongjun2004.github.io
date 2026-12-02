---
title: "第 10 讲：z 变换、收敛域与系统函数"
description: "打通 s 域到 z 域的指数映射，掌握环形 ROC、部分分式逆 z 变换、零极点反推差分方程与带初值全响应，覆盖模拟与数字滤波器核心考点。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

连续时间系统靠拉普拉斯变换把微分方程变成了关于 $s$ 的代数方程；到了离散时间系统，能把差分方程和离散卷积变成代数乘除的对应武器，就是 **$z$ 变换（Z-Transform）**。

这一讲不仅串联了北航期末必考的**“由零极点和 $H(\infty)$ 求系统函数、差分方程、冲激响应及带初值全响应”**（2023 春 A/B 卷、2024 春 A/B 卷连续四年大题第 3 题！）和**“简述 $s$ 域与 $z$ 域的关系”**（2024 春 A/B 卷简答压轴题！），还直接支撑起了课程后半段**模拟滤波器指标与 IIR / FIR 数字滤波器**的全部工程概念。我们把这条主线一气呵成跑通。

## 一、$z$ 变换的物理来历与 $s \mapsto z$ 平面映射（简答必考）

### 1. $z = e^{sT}$ 是怎么从采样信号拉氏变换里长出来的

设连续信号以周期 $T$ 理想冲激采样得到 $x_s(t) = \sum_{n=-\infty}^{+\infty} x[n]\delta(t - nT)$。对它求双边拉普拉斯变换，利用延时冲激 $\mathcal{L}[\delta(t - nT)] = e^{-nsT}$：

$$
X_s(s) = \sum_{n=-\infty}^{+\infty} x[n] e^{-nsT} = \sum_{n=-\infty}^{+\infty} x[n] \big(e^{sT}\big)^{-n}
$$

为了免去每次都拖着指数符号 $e^{sT}$，引入复变量代换 **$z = e^{sT}$**，便直接得到离散序列 $x[n]$ 的**双边 $z$ 变换**：

$$
X(z) = \mathcal{Z}\big\{x[n]\big\} = \sum_{n=-\infty}^{+\infty} x[n] z^{-n}
$$

若求和只从 $n = 0$ 开始，则称为**单边 $z$ 变换**：$X^+(z) = \sum_{n=0}^{+\infty} x[n]z^{-n}$。把复变量 $z$ 写成极坐标形式 **$z = r e^{j\Omega}$**，则 $z^{-n} = r^{-n} e^{-j\Omega n}$：**模长半径 $r = \lvert z \rvert$ 扮演了拉氏变换里衰减因子 $e^{\sigma T}$ 的角色，用来压住发散序列使其收敛；幅角 $\Omega$ 则正是第 8 讲的数字角频率！**

### 2. $s$ 平面与 $z$ 平面的几何映射关系（2024 春 A/B 卷压轴简答题）

将 $s = \sigma + j\omega$ 代入映射公式：

$$
z = e^{sT} = e^{(\sigma + j\omega)T} = \underbrace{e^{\sigma T}}_{r = \lvert z \rvert} \cdot \underbrace{e^{j\omega T}}_{e^{j\Omega}} \implies \begin{cases} r = \lvert z \rvert = e^{\sigma T} \\ \Omega = \angle z = \omega T \end{cases}
$$

抓紧 $r = e^{\sigma T}$ 与 $\Omega = \omega T$ 这两条标尺，$s$ 平面上的每一块几何版图在 $z$ 平面上的落点一目了然：

| $s$ 平面（连续复频域 $s = \sigma + j\omega$） | 映射法则 $z = e^{\sigma T}e^{j\omega T}$ | $z$ 平面（离散复频域 $z = r e^{j\Omega}$） | 物理与系统意义对应 |
| --- | --- | --- | --- |
| **虚轴** $\sigma = 0$（原点 $s = 0$） | $r = e^0 = 1$（$\Omega = 0 \implies z = 1$） | **单位圆周 $\lvert z \rvert = 1$**（正实轴交点 $z = 1$） | 连续傅里叶变换虚轴 $\leftrightarrow$ 离散 DTFT 单位圆 |
| **左开半平面** $\sigma < 0$ | $0 < r = e^{\sigma T} < 1$ | **单位圆内部** $0 < \lvert z \rvert < 1$（$\sigma \to -\infty \mapsto z = 0$） | 因果连续稳定极点区 $\leftrightarrow$ 因果离散稳定极点区 |
| **右开半平面** $\sigma > 0$ | $r = e^{\sigma T} > 1$ | **单位圆外部** $\lvert z \rvert > 1$ | 指数增长不稳定极点区 |
| **平行虚轴的竖直条带** $\sigma_1 < \sigma < \sigma_2$ | $e^{\sigma_1 T} < r < e^{\sigma_2 T}$ | **以原点为圆心的同心圆环** $r_1 < \lvert z \rvert < r_2$ | 双边拉氏变换条带 ROC $\leftrightarrow$ 双边 $z$ 变换圆环 ROC |
| 实轴 $\omega = 0$（及 $\omega = \pm\frac{\pi}{T}$） | $\Omega = 0$（及 $\Omega = \pm\pi$） | 正实轴射线 $\Omega = 0$（及负实轴 $\Omega = \pi$） | 直流零频在 $z = 1$，折叠最高频在 $z = -1$ |

还要补上一句关键总结：**从 $s$ 到 $z$ 是“多对一”的周期折叠映射**——因为 $\omega$ 每增加采样角频率 $\omega_s = \frac{2\pi}{T}$ 的整数倍，幅角 $\Omega = \omega T$ 就多转 $2\pi$ 整圈回到 $z$ 平面的同一个点！这从复频域几何上直接解释了为什么采样会导致频谱周期延拓与混叠。

## 二、典型序列的 $z$ 变换与环形收敛域（ROC）

使幂级数 $\sum_{n=-\infty}^{+\infty} \lvert x[n] \rvert r^{-n} < \infty$ 绝对收敛的 $z$ 点集合称为 $z$ 变换的**收敛域（ROC）**。因为收敛条件只与模长 $r = \lvert z \rvert$ 有关、与角度 $\Omega$ 无关，所以 **$z$ 变换的 ROC 在复平面上必然是以原点为圆心的圆外、圆内或同心圆环，且内部绝不包含任何极点**！

对比记忆最核心的一对正反指数序列：

- **右边（因果）指数序列** $x_1[n] = a^n u[n]$：无穷等比级数 $\sum_{n=0}^{+\infty} (a z^{-1})^n$ 收敛当且仅当公比模长 $\lvert a z^{-1} \rvert < 1 \iff \lvert z \rvert > \lvert a \rvert$：

$$
a^n u[n] \longleftrightarrow \frac{1}{1 - a z^{-1}} = \frac{z}{z - a}, \qquad \text{ROC: } \lvert z \rvert > \lvert a \rvert
$$

- **左边（反因果）指数序列** $x_2[n] = -a^n u[-n - 1]$：注意从 $n = -1$ 往 $-\infty$ 求和，令 $m = -n \ge 1$，则 $-\sum_{m=1}^{+\infty} (a^{-1}z)^m$ 收敛当且仅当公比 $\lvert a^{-1}z \rvert < 1 \iff \lvert z \rvert < \lvert a \rvert$，求和结果为 $-\frac{a^{-1}z}{1 - a^{-1}z} = \frac{1}{1 - a z^{-1}}$：

$$
-a^n u[-n - 1] \longleftrightarrow \frac{1}{1 - a z^{-1}} = \frac{z}{z - a}, \qquad \text{ROC: } \lvert z \rvert < \lvert a \rvert
$$

又是同一个有理代数式 $\frac{z}{z - a}$！ROC 在圆外 $\lvert z \rvert > \lvert a \rvert$ 对应右边序列（含 $z = \infty$），ROC 在圆内 $\lvert z \rvert < \lvert a \rvert$ 对应左边序列（含 $z = 0$）。若把一个右边序列（$\lvert z \rvert > r_1$）和一个左边序列（$\lvert z \rvert < r_2$）加起来构成双边序列：

- 当 $r_1 < r_2$ 时（例如 $x[n] = \left(\frac{1}{6}\right)^{\lvert n \rvert} = \left(\frac{1}{6}\right)^n u[n] + 6^n u[-n - 1]$，右边要求 $\lvert z \rvert > \frac{1}{6}$，左边要求 $\lvert z \rvert < 6$），交集就是夹在两层极点圆之间的**同心圆环 $\frac{1}{6} < \lvert z \rvert < 6$**（如下图所示）；
- 当 $r_1 \ge r_2$ 时（例如 2020 春 A 卷选择题：$n \ge 0$ 为 $2^n$ 要求 $\lvert z \rvert > 2$，$n < 0$ 为 $1^n$ 要求 $\lvert z \rvert < 1$），交集为空集，**该双边序列的 $z$ 变换不存在**！
- 对**有限长序列** $\sum_{n=N_1}^{N_2} x[n]z^{-n}$：有限项相加只要每一项不除以零就不发散！因此若全在 $n \ge 0$（因果有限长，含 $z^{-1}$ 正幂），仅在 $z = 0$ 发散，ROC 为 $0 < \lvert z \rvert \le \infty$（整个 $z$ 平面挖去原点，唯独 $\delta[n] \leftrightarrow 1$ 连原点也包含）；若含 $n < 0$ 项（含 $z$ 正幂），则排除 $z = \infty$。

![双边序列在 z 平面中的环形收敛域](/images/academics/signals-and-systems/lessons/z-roc.png)

## 三、$z$ 变换核心性质、初终值与逆变换 $\frac{X(z)}{z}$ 法

### 1. 核心运算性质与单边移位公式

设双边变换 $x[n] \longleftrightarrow X(z)$（ROC：$r_1 < \lvert z \rvert < r_2$）：

**性质 1（双边时移与单边右移公式）**：双边时移直接乘 $z^{-n_0}$：$x[n - n_0] \longleftrightarrow z^{-n_0} X(z)$。而解带初值差分方程必须使用**单边右移公式**（对 $X^+(z) = \sum_{n=0}^\infty x[n]z^{-n}$，右移会把负时刻的历史值推进 $n \ge 0$ 求和区间！）：

$$
\mathcal{Z}_+\big\{x[n - 1]\big\} = z^{-1}X^+(z) + x[-1]
$$

$$
\mathcal{Z}_+\big\{x[n - 2]\big\} = z^{-2}X^+(z) + z^{-1}x[-1] + x[-2]
$$

千万注意这里初值项前面是**加号 $+$**（跟单边拉氏微分公式里的减号相反！忘掉时写出 $n = 0, 1$ 两项一秒就能推出来）。

**性质 2（指数加权、反转与 $z$ 域微分）**：

- 指数加权：$a^n x[n] \longleftrightarrow X\!\left(\frac{z}{a}\right)$（ROC 缩放为 $\lvert a \rvert r_1 < \lvert z \rvert < \lvert a \rvert r_2$）；
- 时间反转：$x[-n] \longleftrightarrow X(z^{-1})$（ROC 倒置为 $\frac{1}{r_2} < \lvert z \rvert < \frac{1}{r_1}$）；
- $z$ 域微分：$n x[n] \longleftrightarrow -z \frac{\mathrm{d}X(z)}{\mathrm{d}z}$，由此推出高频母对 **$n a^n u[n] \longleftrightarrow \frac{a z}{(z - a)^2} = \frac{a z^{-1}}{(1 - a z^{-1})^2}$**（令 $a = 1$ 得 $n u[n] \leftrightarrow \frac{z}{(z - 1)^2}$）；
- 时域卷积：$x[n] * h[n] \longleftrightarrow X(z)H(z)$。

### 2. 因果序列的初值定理与终值定理

对因果序列 $x[n] = x[n]u[n]$（展开为 $X(z) = x[0] + x[1]z^{-1} + x[2]z^{-2} + \dots$，写成 $z$ 的正幂分式时**分子最高次数 $\le$ 分母最高次数**）：

- **初值定理**：直接令 $z \to \infty$（所有 $z^{-k} \to 0$），不用乘 $z$，直接得 **$x[0] = \lim_{z \to \infty} X(z)$**！若追问下一步 $x[1]$（如第 6 次作业题），扣掉 $x[0]$ 再乘 $z$ 取极限即可：**$x[1] = \lim_{z \to \infty} z\big[X(z) - x[0]\big]$**！
- **终值定理**：当且仅当 **$(1 - z^{-1})X(z)$（等价于 $(z - 1)X(z)$）的全部极点严格位于单位圆内部（$\lvert p_i \rvert < 1$）**时，稳态终值存在且等于：

$$
x[\infty] = \lim_{n \to \infty} x[n] = \lim_{z \to 1} (1 - z^{-1}) X(z) = \lim_{z \to 1} \frac{z - 1}{z} X(z)
$$

一旦 $(z - 1)X(z)$ 有单位圆外极点（如 $p = 2$ 发散）或单位圆上其他极点（如 $p = -1$ 对应 $(-1)^n$ 交替振荡），终值**不存在**，严禁强代 $z = 1$！

### 3. 部分分式求逆 $z$ 变换：为什么要先除以 $z$ 展开

由于标准指数变换对 $\frac{z}{z - p_i} \longleftrightarrow p_i^n u[n]$ 的分子天生带着一个 **$z$**，考场上最零失误的操作是**“先展开 $\frac{X(z)}{z}$，最后再把 $z$ 乘回每一项分子”**：

- **第 1 步**：把所有 $z^{-1}$ 乘上 $z^N$ 化成关于 $z$ 正幂的有理分式 $X(z) = \frac{B(z)}{A(z)}$；
- **第 2 步**：构造 $\frac{X(z)}{z} = \frac{B(z)}{z A(z)}$（若它已是假分式，先长除；若分子本来就有因子 $z$，正好直接约掉！）；
- **第 3 步**：用遮盖法把 $\frac{X(z)}{z}$ 展开为 $\frac{K_0}{z} + \sum_{i=1}^N \frac{K_i}{z - p_i}$，再把 $z$ 乘回两边得：

$$
X(z) = K_0 + \sum_{i=1}^{N} K_i \frac{z}{z - p_i}
$$

- **第 4 步**：对照总 ROC 定左右：$K_0$ 变成 $K_0 \delta[n]$；若总 ROC 在圆 $\lvert z \rvert = \lvert p_i \rvert$ **外侧**，写成 $+K_i p_i^n u[n]$；若在圆 $\lvert z \rvert = \lvert p_i \rvert$ **内侧**（如 2023 春 B 卷填空 $\lvert z \rvert < 0.5$），写成 **$-K_i p_i^n u[-n - 1]$**！

## 四、系统函数 $H(z)$ 必考大题套路与滤波器设计基础

### 1. 期末连续四年必考大题：由零极点与 $H(\infty)$ 全套求解

翻开 2023A、2023B、2024A、2024B 四套期末真题，第 3 大题长相如出一辙：“已知某离散因果 LTI 系统有两个零点 $z_1, z_2$、两个极点 $p_1, p_2$，且 $H(\infty) = K$，求（1）系统函数 $H(z)$；（2）差分方程；（3）单位样值响应 $h[n]$；（4）给定 $y[-1], y[-2]$ 时的全响应。”按以下固定四步模板作答即可拿满全部分数：

- **第 1 步**：设 $H(z) = k \frac{(z - z_1)(z - z_2)}{(z - p_1)(z - p_2)}$，代入 $\lim_{z \to \infty} H(z) = k = H(\infty)$ 定出增益系数 $k$；
- **第 2 步**：展开分子分母多项式，**分子分母同除以最高次幂 $z^2$** 化为延迟算子 $z^{-1}$ 形式 $H(z) = \frac{Y(z)}{X(z)} = \frac{b_0 + b_1 z^{-1} + b_2 z^{-2}}{1 + a_1 z^{-1} + a_2 z^{-2}}$，交叉相乘把 $z^{-k}Y(z)$ 还原为 $y[n - k]$，写出差分方程 $y[n] + a_1 y[n - 1] + a_2 y[n - 2] = b_0 x[n] + b_1 x[n - 1] + b_2 x[n - 2]$；
- **第 3 步**：展开 $\frac{H(z)}{z}$，因已知系统**因果**（ROC 在最外极点圆外 $\lvert z \rvert > \max \lvert p_i \rvert$），各项全部逆变换为右边序列 $p_i^n u[n]$ 得到 $h[n]$；
- **第 4 步**：若有非零初值 $y[-1], y[-2]$，对第 2 步写出的差分方程两边取**单边 $z$ 变换**，套用移位初值公式解出 $Y^+(z)$ 再逆变换。

### 2. 离散系统因果性与稳定性的 $z$ 域判据

对有理离散 LTI 系统 $H(z)$：

- **因果性** $\iff$ ROC 位于最外层极点圆的外部（$\lvert z \rvert > r_{\max}$），且包含无穷远点 $z = \infty$（即正幂分式分子阶次 $\le$ 分母阶次）；
- **BIBO 稳定性** $\iff \sum \lvert h[n] \rvert < \infty \iff$ **ROC 包含单位圆 $\lvert z \rvert = 1$**（此时将 $z = e^{j\Omega}$ 代入 $H(z)$ 即得离散频率响应 $H(e^{j\Omega})$）；
- **因果且 BIBO 稳定** $\iff$ **$H(z)$ 的全部极点严格位于 $z$ 平面单位圆内部（$\lvert p_i \rvert < 1$）**！（例如 2023 春 B 卷选择题：因果离散反馈系统 $H(z) = \frac{z}{z - 3(2 - k)}$ 要稳定，只需唯一极点满足 $\lvert 3(2 - k) \rvert < 1 \iff \frac{5}{3} < k < \frac{7}{3}$。）

### 3. 模拟与数字滤波器核心概念（期末填空与串讲必背）

为什么工程上造不出通带增益恒为 $1$、阻带瞬间突变为 $0$ 的理想低通滤波器？因为它的冲激响应 $h(t) = \frac{\omega_c}{\pi}\operatorname{Sa}[\omega_c(t - \tau)]$ 向负无穷时间无限延伸，违反物理可实现的**佩利-维纳（Paley-Wiener）准则**，属于非因果不可实现系统。实际滤波器必须留出过渡带并允许波纹误差，期末填空题常考以下核心概念：

**（1）实际滤波器的六大性能指标（2024 春 A/B 卷填空压轴原题，任写两个即满分）**：

- **通带（上限）截止频率 $\omega_p$** 与 **阻带（下限）截止频率 $\omega_s$**（$\omega_p < \omega < \omega_s$ 为过渡带）；
- **通带波纹峰值 $\delta_p$**（通带幅度在 $1 - \delta_p$ 到 $1$ 波动）与 **阻带波纹峰值 $\delta_s$**（阻带幅度不超过 $\delta_s$）；
- **通带最大衰减** $A_p = -20\lg(1 - \delta_p)\text{ (dB)}$ 与 **阻带最小衰减** $A_s = -20\lg \delta_s\text{ (dB)}$。

**（2）常用的典型模拟低通滤波器原型（2023 春 A 卷填空压轴原题）**：

- **巴特沃斯（Butterworth）滤波器**：幅度平方函数为 $\lvert H(j\omega) \rvert^2 = \frac{1}{1 + (\omega/\omega_c)^{2N}}$，特点是**通带最平坦、全频段单调平滑下降**，在 $\omega = \omega_c$ 处恒有 $-3\text{ dB}$ 衰减；
- **切比雪夫（Chebyshev）滤波器**：允许通带等波纹波动（I 型）或阻带等波纹波动（II 型），同阶数下过渡带比巴特沃斯更陡峭；
- **椭圆（Elliptic）滤波器**：通带和阻带均等波纹波动，同阶数下过渡带最窄。

**（3）数字滤波器的两大阵营：IIR 与 FIR 的本质对比**：
一般离散滤波器的系统函数为 $H(z) = \frac{\sum_{m=0}^M b_m z^{-m}}{1 + \sum_{k=1}^N a_k z^{-k}}$：

| 对比维度 | IIR（无限长冲激响应滤波器） | FIR（有限长冲激响应滤波器） |
| --- | --- | --- |
| **差分方程结构** | 至少有一个反馈系数 $a_k \neq 0$（输出递归反馈） | 所有 $a_k = 0$（无反馈，$y[n] = \sum_{m=0}^M b_m x[n - m]$） |
| **$h[n]$ 长度与极点** | $h[n]$ 无限延续；有非零极点，**必须检验极点是否在单位圆内判稳** | $h[n] = \sum_{m=0}^M b_m \delta[n - m]$ 长度为 $M+1$ 有限；极点全在原点 $z = 0$，**永远稳定**！ |
| **相位特性** | 相位通常非线性（不同频率延时不同，易引起波形相位失真） | 只要实序列满足**偶对称 $h[n] = h[N - 1 - n]$ 或奇对称 $h[n] = -h[N - 1 - n]$**，即可实现**严格线性相位** $\varphi(\Omega) = -\frac{N - 1}{2}\Omega$！ |
| **设计方法与代价** | 可借用模拟滤波器原型（冲激响应不变法、双线性变换法），**低阶即可获得陡峭过渡带**，计算量小 | 无模拟原型可借，常用**窗函数法**或频率采样法设计，达到同等陡峭度需更高阶数，但可用 FFT 快速卷积实现 |

**思考与小练**：
**题 1（零极点 + $H(\infty)$ + 带初值全响应一条龙——2024 春 A 卷第 3 大题原题）**：已知某离散因果 LTI 系统的系统函数满足：① 两个零点为 $0$ 和 $\frac{5}{18}$；② 两个极点为 $\frac{1}{3}$ 和 $\frac{1}{4}$；③ $H(\infty) = 3$。
（1）求系统函数 $H(z)$、系统差分方程及单位样值响应 $h[n]$，并判断该系统是否稳定；
（2）若已知起始状态 $y[-1] = 1, y[-2] = 0$，当输入激励为 $x[n] = \delta[n]$ 时，求 $n \ge 0$ 时的全响应 $y[n]$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：严格套用“四步模板”！第（1）问展开 $\frac{H(z)}{z}$ 时分子 $z$ 正好约掉，直接遮盖求留数；第（2）问对差分方程两边取单边 $z$ 变换，注意 $\mathcal{Z}_+\{\delta[n]\} = 1$ 且 $\mathcal{Z}_+\{\delta[n - 1]\} = z^{-1}$（因 $\delta[-1] = 0$）！

**完整解答**：

**（1）求 $H(z)$、差分方程与 $h[n]$**：由零极点设 $H(z) = k \frac{z\left(z - \frac{5}{18}\right)}{\left(z - \frac{1}{3}\right)\left(z - \frac{1}{4}\right)}$。由 $\lim_{z \to \infty} H(z) = k = 3$ 得：

$$
H(z) = \frac{3z\left(z - \frac{5}{18}\right)}{\left(z - \frac{1}{3}\right)\left(z - \frac{1}{4}\right)} = \frac{3z^2 - \frac{5}{6}z}{z^2 - \frac{7}{12}z + \frac{1}{12}} = \frac{3 - \frac{5}{6}z^{-1}}{1 - \frac{7}{12}z^{-1} + \frac{1}{12}z^{-2}}
$$

交叉相乘写出差分方程：

$$
y[n] - \frac{7}{12}y[n - 1] + \frac{1}{12}y[n - 2] = 3x[n] - \frac{5}{6}x[n - 1]
$$

将 $\frac{H(z)}{z}$ 部分分式展开：

$$
\frac{H(z)}{z} = \frac{3z - \frac{5}{6}}{\left(z - \frac{1}{3}\right)\left(z - \frac{1}{4}\right)} = \frac{K_1}{z - \frac{1}{3}} + \frac{K_2}{z - \frac{1}{4}}
$$

遮盖法算留数：$K_1 = \frac{3(1/3) - 5/6}{1/3 - 1/4} = \frac{1/6}{1/12} = 2$；$K_2 = \frac{3(1/4) - 5/6}{1/4 - 1/3} = \frac{-1/12}{-1/12} = 1$（验算：$K_1 + K_2 = 3 = H(\infty)$！）。乘回 $z$ 并由因果性取右边序列得：

$$
H(z) = \frac{2z}{z - \frac{1}{3}} + \frac{z}{z - \frac{1}{4}} \implies h[n] = \left[ 2\left(\frac{1}{3}\right)^n + \left(\frac{1}{4}\right)^n \right] u[n]
$$

由于系统因果且两个极点 $\frac{1}{3}, \frac{1}{4}$ 模长均小于 $1$（严格在单位圆内），系统 **BIBO 稳定**。

**（2）求带初值的全响应 $y[n]$**：对差分方程取单边 $z$ 变换（代入 $X^+(z) = 1, x[-1] = 0, y[-1] = 1, y[-2] = 0$）：

$$
Y^+(z) - \frac{7}{12}\big[z^{-1}Y^+(z) + 1\big] + \frac{1}{12}\big[z^{-2}Y^+(z) + z^{-1}\cdot 1 + 0\big] = 3 - \frac{5}{6}z^{-1}
$$

将常数与已知 $z^{-1}$ 项移到右边：$\left(1 - \frac{7}{12}z^{-1} + \frac{1}{12}z^{-2}\right)Y^+(z) = \left(3 + \frac{7}{12}\right) - \left(\frac{5}{6} + \frac{1}{12}\right)z^{-1} = \frac{43}{12} - \frac{11}{12}z^{-1}$。同乘 $z^2$ 并展开 $\frac{Y^+(z)}{z}$：

$$
\frac{Y^+(z)}{z} = \frac{\frac{43}{12}z - \frac{11}{12}}{\left(z - \frac{1}{3}\right)\left(z - \frac{1}{4}\right)} = \frac{A}{z - \frac{1}{3}} + \frac{B}{z - \frac{1}{4}}
$$

遮盖法求得：$A = \frac{43/36 - 33/36}{1/12} = \frac{10/36}{3/36} = \frac{10}{3}$；$B = \frac{43/48 - 44/48}{-1/12} = \frac{-1/48}{-4/48} = \frac{1}{4}$。乘回 $z$ 逆变换得：

$$
y[n] = \left[ \frac{10}{3}\left(\frac{1}{3}\right)^n + \frac{1}{4}\left(\frac{1}{4}\right)^n \right] u[n]
$$

（5 秒钟递推验算 $n = 0$：由差分方程 $y[0] = \frac{7}{12}(1) - 0 + 3(1) = \frac{43}{12}$，而答案 $n = 0$ 时 $\frac{10}{3} + \frac{1}{4} = \frac{43}{12}$，完全一致！）

**易错提醒**：单边移位两步公式里还有一项 $+z^{-1}y[-1]$（本题是 $+\frac{1}{12}z^{-1}\cdot 1$），最容易被漏写成只有 $+y[-2]$！做完后花 5 秒用原差分方程手算一下 $y[0]$ 核对 $A + B$，能 100% 兜底。

</details>

**题 2（不同 ROC 下的逆 $z$ 变换与初终值检验——融合 2023B 填空与作业 6）**：
（1）已知 $X(z) = \frac{-3z^{-1}}{2 - 5z^{-1} + 2z^{-2}}$，若收敛域分别为 ① $\lvert z \rvert < 0.5$、② $0.5 < \lvert z \rvert < 2$，判断各自对应什么类型的序列，并求出这两种 ROC 下的原序列 $x[n]$；
（2）已知因果序列 $W(z) = \frac{z^2 + 2z}{z^3 + 0.5z^2 - z + 7}$，求初值 $w[0]$ 与第一步样值 $w[1]$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：（1）分子分母同乘 $z^2$ 化成正幂因式分解定极点，展开 $\frac{X(z)}{z}$ 后按圆内/圆外定正负号与阶跃；（2）直接套 $w[0] = \lim_{z\to\infty} W(z)$ 与 $w[1] = \lim_{z\to\infty} z[W(z) - w[0]]$。

**完整解答**：

**（1）** 分子分母同乘 $z^2$ 并因式分解：

$$
X(z) = \frac{-3z}{2z^2 - 5z + 2} = \frac{-3z}{(2z - 1)(z - 2)} = \frac{-3z}{2(z - 0.5)(z - 2)}
$$

极点为 $p_1 = 0.5$ 与 $p_2 = 2$。展开 $\frac{X(z)}{z} = \frac{-1.5}{(z - 0.5)(z - 2)} = \frac{1}{z - 0.5} - \frac{1}{z - 2}$，即：

$$
X(z) = \frac{z}{z - 0.5} - \frac{z}{z - 2}
$$

- **当 ROC 为 $\lvert z \rvert < 0.5$ 时**：位于最内层极点圆内侧，对应**左边序列**！两项均在各自极点圆内侧，双双取左边公式 $\frac{z}{z - a} \leftrightarrow -a^n u[-n - 1]$：

$$
x_1[n] = \big[ -(0.5)^n + 2^n \big] u[-n - 1]
$$

- **当 ROC 为 $0.5 < \lvert z \rvert < 2$ 时**：夹在两极点圆之间，对应**双边序列**（且包含单位圆 $\lvert z \rvert = 1$，该序列绝对可和、存在 DTFT）！第一项在 $0.5$ 圆外取右边，第二项在 $2$ 圆内取左边：

$$
x_2[n] = (0.5)^n u[n] + 2^n u[-n - 1]
$$

**（2）** 因分子 2 次、分母 3 次，当 $z \to \infty$ 时：

$$
w[0] = \lim_{z \to \infty} \frac{z^2 + 2z}{z^3 + 0.5z^2 - z + 7} = 0
$$

接着求 $w[1]$：

$$
w[1] = \lim_{z \to \infty} z\big[W(z) - 0\big] = \lim_{z \to \infty} \frac{z^3 + 2z^2}{z^3 + 0.5z^2 - z + 7} = 1
$$

**易错提醒**：因果序列只要正幂分子次数严格小于分母次数，$n = 0$ 处的初值 $w[0]$ 必为 $0$（物理上意味着输入到输出至少经过了 $m_{\text{分母}} - m_{\text{分子}}$ 拍纯延时）。

</details>

**题 3（FIR 线性相位与滤波器概念实战）**：给定两个离散滤波器的差分方程：
系统甲：$y[n] = 0.25x[n] + 0.5x[n - 1] + 0.25x[n - 2]$；
系统乙：$y[n] - 0.8y[n - 1] = 0.2x[n]$。
（1）分别指出甲、乙属于 FIR 还是 IIR 滤波器，写出各自的系统函数 $H(z)$ 与极点位置，并判断稳定性；
（2）验证系统甲是否具有严格线性相位，求出其频率响应 $H_{\text{甲}}(e^{j\Omega})$，并判断它是低通还是高通滤波器。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：看有无反馈项 $y[n - 1]$ 分辨 FIR / IIR；对甲提取中心相位因子 $e^{-j\Omega}$ 将首尾对称项配成余弦；代入零频 $\Omega = 0$ 和最高频 $\Omega = \pi$ 比对增益大小秒判低通/高通！

**完整解答**：

**（1）** 系统甲不含历史输出反馈项，单位样值响应为长度 $N = 3$ 的有限序列 $h_{\text{甲}}[n] = \{\underset{\uparrow}{0.25}, 0.5, 0.25\}$，属于 **FIR 滤波器**；$H_{\text{甲}}(z) = 0.25 + 0.5z^{-1} + 0.25z^{-2} = \frac{0.25(z + 1)^2}{z^2}$，二阶极点全在原点 $z = 0$，**无条件稳定**。

系统乙含反馈项 $-0.8y[n - 1]$，$h_{\text{乙}}[n] = 0.2(0.8)^n u[n]$ 无限延续，属于 **IIR 滤波器**；$H_{\text{乙}}(z) = \frac{0.2}{1 - 0.8z^{-1}} = \frac{0.2z}{z - 0.8}$，单极点 $z = 0.8$ 位于单位圆内，**因果稳定**。

**（2）** 检查系统甲：$h_{\text{甲}}[0] = 0.25 = h_{\text{甲}}[2]$，满足中心偶对称条件 $h[n] = h[2 - n]$，必有严格线性相位！将 $z = e^{j\Omega}$ 代入并提取中心因子 $e^{-j\Omega}$：

$$
H_{\text{甲}}(e^{j\Omega}) = e^{-j\Omega}\big(0.25e^{j\Omega} + 0.5 + 0.25e^{-j\Omega}\big) = \big(0.5 + 0.5\cos\Omega\big)e^{-j\Omega} = \cos^2\!\left(\frac{\Omega}{2}\right)e^{-j\Omega}
$$

由于振幅因子 $\cos^2(\Omega/2) \ge 0$ 在 $(-\pi, \pi)$ 上恒非负，相位谱严格为通过原点的直线 $\varphi(\Omega) = -\Omega$！再检查高低频增益：直流 $\Omega = 0$ 时 $\lvert H_{\text{甲}}(e^{j0}) \rvert = 1$，最高频 $\Omega = \pi$ 时 $\lvert H_{\text{甲}}(e^{j\pi}) \rvert = 0$，故它是一个**线性相位 FIR 低通（平滑）滤波器**。

**易错提醒**：以后考场判断任何离散 $H(z)$ 是低通还是高通，只需代两个点——**$z = 1$（对应直流 $\Omega = 0$）和 $z = -1$（对应离散最高频 $\Omega = \pi$）**：$\lvert H(1) \rvert$ 大、$\lvert H(-1) \rvert$ 小就是低通，反过来就是高通！

</details>
