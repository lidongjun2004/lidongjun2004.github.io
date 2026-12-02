---
title: "频率响应、Bode 图与 Nyquist 判据"
description: "从正弦稳态响应出发，讲透典型环节 Bode 折线绘制与看图反推传函、Nyquist 围数判据 Z=P-2N 与对数判据、稳定裕度及串联超前滞后校正"
date: 2026-08-23
updated: 2026-12-03
---

学完时域法和根轨迹法，你可能会纳闷：既然闭环极点都已经能画出来了，为什么控制工程师还要费劲学一套把 $s$ 换成 $j\omega$ 的**频率域方法**？

答案非常实在，有三个根轨迹干不了的硬活（也是 2025 秋北航期末简答第 3 题的原题采分点）：

1. **不用先知道微分方程就能实验建模**：拿到一台封装死的伺服电机或化工厂反应釜，内部参数一概不知，怎么建模型？拿信号发生器往里打不同角频率 $\omega$ 的正弦波 $A\sin(\omega t)$，拿示波器量稳态输出的振幅比和相位差，描出频率曲线就能直接反推出传递函数！
2. **线性定常系统的“正弦保频性”与傅里叶分解**：给稳定的 LTI 系统输入正弦波，过渡过程衰减完之后，稳态输出**依然是严格同频率的正弦波**，波形绝不畸变，唯独振幅缩放了 $A(\omega)$ 倍、相位平移了 $\varphi(\omega)$；再借傅里叶分析，任何复杂输入和外部高频噪声都能拆成不同频率正弦分量的叠加。
3. **只画开环曲线就能判闭环稳定、看清“离失稳还差几度几分贝”，还能直接处理纯延迟 $\mathrm{e}^{-\tau s}$**：代数劳斯判据和常规根轨迹遇到超越函数 $\mathrm{e}^{-\tau s}$ 直接束手无策，而在频域里 $\mathrm{e}^{-j\omega\tau}$ 只是模长为 $1$、相角减去 $\omega\tau$ 弧度而已，画图毫不费力！

在北航期末卷里，频域部分独占两道大题加一道简答题（第四题 Bode 图与稳定裕度 15 分 + 第五题 Nyquist 判据求稳定范围 10 分 + 简答 3～6 分，合计近 30 分！）。我们把正弦响应、Bode 图、Nyquist 判据和串联超前/滞后校正一气呵成全部打通。

## 1. 频率特性的物理含义与代数计算

设稳定的线性定常系统传递函数为 $G(s)$，输入正弦信号 $r(t) = X_m \sin(\omega t)$。其拉氏变换为 $R(s) = \dfrac{X_m \omega}{s^2 + \omega^2} = \dfrac{X_m \omega}{(s - j\omega)(s + j\omega)}$。由于系统稳定，$G(s)$ 自身所有极点都在左半开平面，它们对应的部分分式项随 $t \to \infty$ 全部指数衰减到 $0$；活到最后的**稳态响应 $c_{ss}(t)$** 只剩下虚轴极点 $\pm j\omega$ 的两项留数：

$$
c_{ss}(t) = K_1 \mathrm{e}^{j\omega t} + K_2 \mathrm{e}^{-j\omega t}, \qquad \text{其中 } K_1 = \left.(s - j\omega)G(s)\frac{X_m\omega}{s^2+\omega^2}\right|_{s=j\omega} = \frac{X_m}{2j}G(j\omega)
$$

把复数 $G(j\omega)$ 写成极坐标形式 $G(j\omega) = \lvert G(j\omega) \rvert \mathrm{e}^{j\angle G(j\omega)} = A(\omega)\mathrm{e}^{j\varphi(\omega)}$，同时利用 $G(-j\omega) = A(\omega)\mathrm{e}^{-j\varphi(\omega)}$ 及欧拉公式 $\dfrac{\mathrm{e}^{j\theta} - \mathrm{e}^{-j\theta}}{2j} = \sin\theta$，立刻合并出极为清爽的物理公式：

$$
c_{ss}(t) = X_m \lvert G(j\omega) \rvert \sin\bigl(\omega t + \angle G(j\omega)\bigr) = X_m A(\omega) \sin\bigl(\omega t + \varphi(\omega)\bigr)
$$

这就是**频率特性 $G(j\omega) = G(s)\big|_{s=j\omega}$** 的全部家底：

- **幅频特性 $A(\omega) = \lvert G(j\omega) \rvert$**：稳态输出正弦振幅与输入正弦振幅之比；
- **相频特性 $\varphi(\omega) = \angle G(j\omega)$**：稳态输出正弦相对输入正弦的相位超前（$\varphi > 0$）或相位滞后（$\varphi < 0$）；
- 写成直角坐标则是 $G(j\omega) = P(\omega) + jQ(\omega)$，实频特性 $P(\omega) = \operatorname{Re}[G(j\omega)]$，虚频特性 $Q(\omega) = \operatorname{Im}[G(j\omega)]$。

怎么把整条频率特性画在纸上？控制里用两张王牌图：

1. **幅相频率特性曲线（Nyquist 图 / 极坐标图）**：在复平面 $GH$ 上，以实部 $P(\omega)$ 为横轴、虚部 $Q(\omega)$ 为纵轴，让角频率 $\omega$ 从 $0^+$ 变到 $+\infty$，描出矢量 $G(j\omega)$ 端点的轨迹；
2. **对数频率特性曲线（Bode 图 / 伯德图）**：拆成上下对齐的两张图，横轴统一用**对数频率刻度 $\lg\omega$**（标出真实的 $\omega = 0.1, 1, 10, 100\text{ rad/s}$，每翻 $10$ 倍占相等的一格，叫**一个十倍频程（dec）**！）；上图纵轴画**对数幅值（分贝值）**：

$$
L(\omega) = 20\lg A(\omega) = 20\lg \lvert G(j\omega) \rvert \quad (\text{单位：dB})
$$

下图纵轴线性画相角 $\varphi(\omega)$（单位：度或弧度）。

为什么要取对数 $20\lg A(\omega)$？因为当多个典型环节串联 $G(s) = G_1(s)G_2(s)\cdots$ 时，**模长相乘直接变成了分贝值相加**（$L(\omega) = \sum L_i(\omega)$），而且每个一阶、二阶环节在对数坐标下都能近似成**两段直折线**，不用计算器就能徒手画出整条幅频曲线！

## 2. 典型环节与开环 Bode 图折线手绘及反推

画 Bode 图前，**第一步永远是把传递函数整理成“尾一标准型”（常数项化为 $1$）**，千万不能拿首一标准型直接读增益和转折频率！

### 2.1 六大典型环节的 Bode 折线参数表

| 典型环节 | 尾一标准传递函数 | 转折（交接）频率 | 对数幅频渐近折线 $L(\omega)$ | 相频特性 $\varphi(\omega)$ 范围与特征点 |
| --- | --- | --- | --- | --- |
| 比例环节 | $K\ (K>0)$ | 无 | 水平直线 $20\lg K\text{ dB}$ | 恒为 $0^\circ$ |
| 积分 / 微分环节 | $\dfrac{1}{s^\nu}$ 或 $s^\nu$ | 无（过 $(1, 0\text{ dB})$ 点） | 斜率恒为 $\mp 20\nu\text{ dB/dec}$，必过 $\omega=1, L=0\text{ dB}$ | 恒为 $\mp \nu \times 90^\circ$ |
| **惯性环节** | $\dfrac{1}{Ts + 1}$ | $\omega_T = \dfrac{1}{T}$ | $\omega < \omega_T$ 为 $0\text{ dB}$；$\omega > \omega_T$ 斜率 **$-20\text{ dB/dec}$**（转折处精确值低 $3\text{ dB}$） | $0^\circ \to -90^\circ$，在 $\omega_T$ 处恰为 **$-45^\circ$** |
| **一阶微分环节** | $\tau s + 1$ | $\omega_\tau = \dfrac{1}{\tau}$ | $\omega < \omega_\tau$ 为 $0\text{ dB}$；$\omega > \omega_\tau$ 斜率 **$+20\text{ dB/dec}$**（转折处精确值高 $3\text{ dB}$） | $0^\circ \to +90^\circ$，在 $\omega_\tau$ 处恰为 **$+45^\circ$** |
| **二阶振荡环节** | $\dfrac{1}{\left(\frac{s}{\omega_n}\right)^2 + 2\zeta\frac{s}{\omega_n} + 1}$ | $\omega_n$ | $\omega < \omega_n$ 为 $0\text{ dB}$；$\omega > \omega_n$ 斜率 **$-40\text{ dB/dec}$**（$\omega_n$ 处精确值修正 $-20\lg(2\zeta)\text{ dB}$） | $0^\circ \to -180^\circ$，在 $\omega_n$ 处恒为 **$-90^\circ$** |
| **非最小相位一阶零点** | $1 - \tau s\ (\tau>0)$ | $\omega_\tau = \dfrac{1}{\tau}$ | 幅频与 $(1+\tau s)$ **完全相同**（$+20\text{ dB/dec}$）！ | 相角却反向滞后：$0^\circ \to -90^\circ$（$-\arctan(\tau\omega)$）！ |

顺便把表里最后一行引出的概念钉牢：在右半开平面（$\operatorname{Re}(s) > 0$）**既没有极点也没有零点、且不含纯延迟 $\mathrm{e}^{-\tau s}$** 的传递函数，称为**最小相位系统**；只要含右半平面零点（如 $1 - \tau s$）、右半平面极点或纯延迟，就叫**非最小相位系统**。为什么叫“最小相位”？因为在幅频特性曲线 $L(\omega)$ 完全一样的所有系统里，零极点全在左半平面的那个系统从 $\omega=0$ 到 $\infty$ 累积的净相角变化量最小，而且**只有最小相位系统，才能单凭幅频折线的斜率唯一反推出它的传递函数和相频曲线**！

### 2.2 开环 Bode 折线四步作图法（正向画图）

我们拿 2022 秋北航期末真题第四题 $G(s) = \dfrac{20(s+1)}{s(0.2s+1)}$ 手把手走一遍标准四步：

1. **化尾一型、标转折频率**：$G(s)$ 已经是尾一型！读出开环增益 $K = 20$，积分个数 $\nu = 1$；一阶微分 $(s+1)$ 转折频率 $\omega_1 = 1\text{ rad/s}$（斜率变 $+20\text{ dB/dec}$）；惯性 $\dfrac{1}{0.2s+1}$ 转折频率 $\omega_2 = \dfrac{1}{0.2} = 5\text{ rad/s}$（斜率变 $-20\text{ dB/dec}$）。
2. **定低频段（$\omega < \omega_1$）起点直线**：小于最小转折频率 $\omega_1 = 1$ 时，所有一阶/二阶环节渐近线都是 $0\text{ dB}$，只剩 $\dfrac{K}{s^\nu} = \dfrac{20}{s}$！故低频渐近线方程为 $L(\omega) = 20\lg 20 - 20\lg\omega$：
   - 斜率为 $-20\nu = -20\text{ dB/dec}$；
   - 随便找两个整点定直线：$\omega = 0.1$ 时 $L = 20\lg 200 \approx 46.02\text{ dB}$；**$\omega = 1$（刚好也是第一个转折点！）时 $L(1) = 20\lg 20 \approx 26.02\text{ dB}$**（低频延长线过 $(K, 0\text{ dB}) = (20, 0\text{ dB})$）。
3. **逢转折点改斜率，逐段算节点高度**：
   - 在 $\omega \in [1, 5]$ 段：经过 $\omega_1 = 1$（一阶零点），斜率从 $-20$ 加 $+20$ 变成 **$0\text{ dB/dec}$（水平直线！）**，故从 $\omega=1$ 到 $\omega=5$ 高度保持恒定：$L(5) = L(1) = 20\lg 20 \approx 26.02\text{ dB}$；
   - 在 $\omega \in [5, +\infty)$ 段：经过 $\omega_2 = 5$（一阶极点），斜率从 $0$ 减 $20$ 变回 **$-20\text{ dB/dec}$**！从点 $(5,\ 20\lg 20)$ 按每十倍频下降 $20\text{ dB}$ 往下画，什么时候穿过 $0\text{ dB}$ 线（求渐近截止频率 $\omega_c$）？列十倍频比例方程秒解：

   $$
   L(\omega_c) = 20\lg 20 - 20\lg\frac{\omega_c}{5} = 0 \quad \Longrightarrow \quad \frac{\omega_c}{5} = 20 \quad \Longrightarrow \quad \omega_c = 100\text{ rad/s}
   $$

4. **写相频表达式，列表描 5～6 个特征点连光滑曲线**：

   $$
   \varphi(\omega) = -90^\circ + \arctan(\omega) - \arctan(0.2\omega)
   $$

   - $\omega \to 0^+$：$-90^\circ$；
   - $\omega = 1$：$-90^\circ + 45^\circ - \arctan(0.2) \approx -56.3^\circ$；
   - 极值点 $\omega_m = \sqrt{1 \times 5} \approx 2.236$：$-90^\circ + 65.9^\circ - 24.1^\circ \approx -48.2^\circ$（最高抬升点）；
   - $\omega = 5$：$-90^\circ + \arctan(5) - 45^\circ \approx -56.3^\circ$；
   - $\omega_c = 100$：$-90^\circ + \arctan(100) - \arctan(20) \approx -90^\circ + 89.43^\circ - 87.14^\circ = -87.71^\circ$；
   - $\omega \to +\infty$：趋回 $-90^\circ + 90^\circ - 90^\circ = -90^\circ$。
   顺手就算出了相稳定裕度：$\gamma = 180^\circ + \varphi(\omega_c) = 180^\circ - 87.71^\circ = 92.29^\circ$！

### 2.3 看 Bode 折线图反推传递函数（反向破译）

2025 秋北航期末第四大题反过来考：给你画好折线图（标有各段斜率和转折频率、穿越频率），让你求最小相位开环传递函数 $G(s)$！破译口诀三步走：

1. **看最左端初始斜率定积分个数 $\nu$**：初始斜率是 $-20\nu\text{ dB/dec}$，若为 $0$ 则 $\nu=0$，若为 $-20$ 则含 $\dfrac{1}{s}$，若为 $-40$ 则含 $\dfrac{1}{s^2}$；
2. **看每个折点处的“斜率突变值 $\Delta k$”定零极点**：
   - 斜率突增 $+20\text{ dB/dec} \implies$ 分子乘 $\left(\dfrac{s}{\omega_i} + 1\right)$；突增 $+40 \implies$ 分子乘 $\left(\dfrac{s}{\omega_i} + 1\right)^2$；
   - 斜率突降 $-20\text{ dB/dec} \implies$ 分母乘 $\left(\dfrac{s}{\omega_i} + 1\right)$；突降 $-40$（若图上无谐振尖峰标注默认两重实极点，若有谐振峰值修正标注则用二阶振荡环节）；
3. **代图上任意一个已知坐标点（如截止频率 $\omega_c$ 处 $L(\omega_c)=0$，或某低频点读数）锁死开环增益 $K$**！

## 3. Nyquist 稳定判据与对数频率稳定判据

### 3.1 幅角原理与辅助函数 $F(s) = 1 + G(s)H(s)$ 的搭桥逻辑

怎么用开环曲线 $G(j\omega)H(j\omega)$ 抓出闭环右半平面的不稳定极点个数 $Z$？靠的是复变函数的**幅角原理**。

构造辅助函数：

$$
F(s) = 1 + G(s)H(s) = \frac{D_{\text{open}}(s) + N_{\text{open}}(s)}{D_{\text{open}}(s)} = \frac{\text{闭环特征多项式}}{\text{开环特征多项式}}
$$

盯紧分子分母：

- **$F(s)$ 的零点就是闭环极点**！设它在右半开平面有 **$Z$** 个（我们的终极目标是判 **$Z = 0$** 是否成立）；
- **$F(s)$ 的极点就是开环极点**！设它在右半开平面有 **$P$** 个（开环式子已知，直接看分母或列个简单劳斯表就能数出 $P$！注意：**右半平面的开环零点绝对不计入 $P$**！）。

我们在 $s$ 平面取一条顺时针包围整个右半平面的闭合 **Nyquist 围线 $\Gamma_s$**（沿虚轴从 $-j\infty$ 向上走到 $+j\infty$，再沿半径 $r\to\infty$ 的右大半圆顺时针绕回 $-j\infty$）。根据幅角原理，当 $s$ 沿 $\Gamma_s$ **顺时针**跑一圈时：

- 包在里面的每一个右半平面零点，使映射曲线 $\Gamma_F$ 绕原点顺时针转 $1$ 圈；
- 包在里面的每一个右半平面极点，因为分母相角带负号，使 $\Gamma_F$ 绕原点**逆时针**转 $1$ 圈！

记 $\Gamma_F$ **逆时针**包围原点的净圈数为 $R$，则必有 $R = P - Z$。

最后做一步平移：$F(s) = 1 + G(s)H(s)$ 绕原点 $(0, j0)$ 转几圈，完全等价于**开环曲线 $G(s)H(s)$ 绕临界点 $(-1, j0)$ 转几圈**！而且物理系统分母阶次 $n \ge m$，在无穷大半圆 $r\to\infty$ 上 $G(s)H(s)$ 缩成实轴上一个固定点（当 $n>m$ 时缩在原点 $0$），所以闭合轨迹完全由虚轴 $s = j\omega\ (\omega: -\infty \to +\infty)$ 决定：

$$
Z = P - R \qquad (\text{闭环稳定充要条件：} Z = 0 \iff R = P)
$$

### 3.2 半支正负穿越公式 $Z = P - 2N$ 与含积分环节补画规则（北航必考！）

实际做题时，因为 $G(-j\omega) = \overline{G(j\omega)}$ 关于实轴上下对称，我们只画 **$\omega: 0^+ \to +\infty$ 的半支 Nyquist 曲线**！半支曲线转过的逆时针圈数记为 $N$（显然全曲线圈数 $R = 2N$），这就是北航教材与标准答案统一使用的核心判据公式：

$$
Z = P - 2N, \qquad N = N_+ - N_-
$$

闭环稳定的充要条件是 **$Z = 0 \iff N = \dfrac{P}{2}$**（特别地，若开环本身无右半平面极点 **$P = 0$**，闭环稳定当且仅当 **$N = 0$**，即 Nyquist 曲线不包围 $(-1, j0)$ 点！）。

怎么做到数圈数 $N = N_+ - N_-$ 永不数反、永不漏半圈？背死这两条物理规则：

#### 规则一：正穿越 $N_+$ 与负穿越 $N_-$ 的判定（只盯 $(-1, j0)$ 左侧负实轴 $(-\infty, -1)$）

想象一根钉子钉在临界点 $(-1, j0)$ 上，顺着频率 $\omega$ 从 $0$ 增大的箭头方向看相角变化：

- **正穿越 $N_+$**（相角增大，逆时针绕 $(-1, j0)$）：曲线沿 $\omega$ 增大方向**由上向下**穿过负实轴的 **$(-\infty, -1)$ 区间**（每穿一次计 $+1$；若恰好从 $(-\infty, -1)$ 段上某点出发向下离开，计半次 $+0.5$）；
- **负穿越 $N_-$**（相角减小，顺时针绕 $(-1, j0)$）：曲线沿 $\omega$ 增大方向**由下向上**穿过负实轴的 **$(-\infty, -1)$ 区间**（每穿一次计 $1$；若恰好从 $(-\infty, -1)$ 段上某点出发向上离开，计半次 $0.5$）。
- 凡是在 $(-1, 0)$ 之间或正实轴上的交点，根本没跨过 $(-1, j0)$ 左侧射线，一律不算穿越！

#### 规则二：开环含 $\nu$ 个积分环节 $1/s^\nu$ 时的“顺时针无穷大圆弧补线”

如果开环分母带 $s^\nu$（在原点有极点），幅角原理严禁围线踩极点！我们必须在 $s$ 平面原点右侧挖一个半径 $\varepsilon \to 0^+$ 的无穷小半圆绕开它：

- 对半支曲线（$\omega: 0 \to 0^+$），小圆弧上 $s = \varepsilon \mathrm{e}^{j\theta}$ 的相角 $\theta$ 从 $0^\circ$ **逆时针**变到 $+90^\circ$；
- 代入 $G(s)H(s) \approx \dfrac{K}{s^\nu} = \dfrac{K}{\varepsilon^\nu} \mathrm{e}^{-j\nu\theta}$，模长变成 $+\infty$，而相角从 $0^\circ$ **顺时针转过 $\nu \times 90^\circ$** 接到 $\omega = 0^+$ 的起点上！

一句话口诀：**分母有 $\nu$ 个积分环节 $1/s^\nu$，就在 $GH$ 平面从正实轴 $+\infty\angle 0^\circ$ 出发，沿无穷大圆弧顺时针画 $\nu$ 个象限（$\nu \times 90^\circ$）连到 $\omega = 0^+$ 处**！只要把这段虚线大圆弧补上，它要是扫过了负实轴 $(-\infty, -1)$，照样按“上往下为正穿越、下往上为负穿越”一并算进 $N_+ , N_-$ 里，一分不差！

### 3.3 对数频率稳定判据（在 Bode 图上直接数 $N_+ - N_-$）

把刚才的 $(-\infty, -1)$ 负实轴搬到 Bode 图上是什么？

- 模长大于 $1$ $\iff$ 对数幅频 **$L(\omega) > 0\text{ dB}$ 的频段**；
- 位于负实轴上 $\iff$ 相频曲线等于 **$-180^\circ$（或 $-180^\circ \pm k\cdot 360^\circ$）线**！
- 相角逆时针增大（正穿越 $N_+$）$\iff$ 在 **$L(\omega) > 0\text{ dB}$ 区间内**，相频曲线 $\varphi(\omega)$ 随 $\omega$ 增大**由下向上**穿过 $-180^\circ$ 线！
- 相角顺时针减小（负穿越 $N_-$）$\iff$ 在 **$L(\omega) > 0\text{ dB}$ 区间内**，相频曲线 $\varphi(\omega)$ 随 $\omega$ 增大**由上向下**穿过 $-180^\circ$ 线！
- 若含 $\nu$ 个积分环节，在相频图最左端 $\omega = 0^+$ 处**从 $0^\circ$（或原零频相角）沿虚线向下补画 $\nu \times 90^\circ$ 连到 $\varphi(0^+)$**。最后同样套 **$Z = P - 2(N_+ - N_-)$**，要求 $N_+ - N_- = P/2$。

## 4. 稳定裕度、三频段理论与串联超前/滞后校正

### 4.1 相稳定裕度 $\gamma$ 与模稳定裕度 $h$（最小相位系统）

对于开环无右半平面极点（$P=0$）且只穿一次的最小相位系统，Nyquist 曲线离 $(-1, j0)$ 越远，系统抗参数波动的安全垫就越厚。工程上用两个定量指标刻画这份“相对稳定性”：

1. **相稳定裕度（相角裕度）$\gamma$**：先找幅值等于 $1$（即 $L(\omega_c) = 0\text{ dB}$）的**截止频率（幅值穿越频率）$\omega_c$**，看此处的相角 $\varphi(\omega_c)$ 离临界反相 $-180^\circ$ 还剩多少度：

   $$
   \gamma = 180^\circ + \varphi(\omega_c)
   $$

2. **模稳定裕度（幅值裕度 / 增益裕度）$h$**：先找相角恰好等于 $-180^\circ$（即穿过负实轴）的**相位穿越频率 $\omega_g$（或记 $\omega_p$）**，看此处模长的倒数（即开环增益再放大几倍才会撞上 $-1$ 点）：

$$
h = \frac{1}{\lvert G(j\omega_g)H(j\omega_g) \rvert}, \qquad \text{分贝表示：} h(\text{dB}) = 20\lg h = -L(\omega_g)
$$

**判定准则与特殊边界**：

- 对最小相位单次穿越系统，闭环稳定的充要条件是 **$\gamma > 0^\circ$ 且 $h > 1$（即 $20\lg h > 0\text{ dB}$）**；工程上一般要求 $\gamma \in [30^\circ, 60^\circ]$，$20\lg h \ge 6\text{ dB}$。
- **高频考点边界**：如果像一阶、I 型二阶系统或 2025 秋北航期末第四题那样，相频曲线在整个 $0 < \omega < +\infty$ 上始终在 $-180^\circ$ 上方、**永不穿越 $-180^\circ$ 线**（不存在有限的 $\omega_g$），那么增益放大多少倍都不会失稳，此时模稳定裕度直接写 **$h = +\infty$（或 $+\infty\text{ dB}$）**！

### 4.2 开环 Bode 图“三频段”黄金设计准则

为什么老练的控制工程师扫一眼开环幅频折线 $L(\omega)$ 就知道闭环阶跃响应好不好？因为 $L(\omega)$ 的低、中、高三段各自掌管了“稳、准、快、抗噪”：

- **低频段（第一个转折频率之前）$\longrightarrow$ 决定稳态精度“准”**：陡度（$-20\nu\text{ dB/dec}$）反映积分环节个数 $\nu$，位置高低反映开环增益 $K$。低频段越陡、越高，稳态误差越小！
- **中频段（截止频率 $\omega_c$ 附近）$\longrightarrow$ 决定动态平稳性与快速性“稳、快”**：
  - $\omega_c$ 越大，闭环带宽 $\omega_b$ 越宽，调节时间 $t_s$ 越短（响应越快，近似有 $t_s \propto 1/\omega_c$）；
  - 为了保证足够的相稳定裕度 $\gamma$，**中频段穿过 $0\text{ dB}$ 线时的斜率必须设计成 $-20\text{ dB/dec}$，并且保持一定的十倍频宽度**！如果以 $-40\text{ dB/dec}$ 穿过 $0\text{ dB}$ 线，相角往往逼近 $-180^\circ$，阻尼极小甚至失稳；若以 $-60\text{ dB/dec}$ 穿过，几乎必失稳。
- **高频段（远大于 $\omega_c$ 之后）$\longrightarrow$ 决定抗高频测量噪声能力**：在高频处 $\lvert G(j\omega) \rvert \ll 1$，闭环传递函数 $\Phi(j\omega) \approx G(j\omega)$，所以**高频段衰减得越快、分贝值越低，滤除传感器高频毛刺噪声的能力就越强**！

### 4.3 串联超前校正 vs 串联滞后校正（第 6 章核心考点融通）

如果原系统的三频段不达标，我们在前向通道串入一个无源或有源校正装置 $G_c(s)$ 来重塑 Bode 图：

1. **串联超前校正**：$G_c(s) = \dfrac{1 + aTs}{1 + Ts}\ (a > 1)$（零点 $-\dfrac{1}{aT}$ 在极点 $-\dfrac{1}{T}$ 右侧，先 $+20$ 后 $-20$）。
   - **核心机理**：在两个转折频率的几何中心 **$\omega_m = \dfrac{1}{T\sqrt{a}}$** 处提供**最大正相角超前 $\varphi_m = \arcsin\dfrac{a - 1}{a + 1} > 0$**，同时该点对数幅值抬高 **$10\lg a\text{ dB}$**。设计时令校正后的新截止频率恰好落在 $\omega_c'' = \omega_m$（即找原曲线满足 $L_0(\omega_m) = -10\lg a$ 的频率点作为 $\omega_m$），用 $\varphi_m$ 直接补足相稳定裕度 $\gamma$，同时推高了截止频率 $\omega_c$、加快了响应速度！

2. **串联滞后校正**（2025 秋北航期末简答第 4 题原题！）：$G_c(s) = \dfrac{1 + Ts}{1 + \beta Ts}\ (\beta > 1)$（极点 $-\dfrac{1}{\beta T}$ 在零点 $-\dfrac{1}{T}$ 右侧，低频先 $-20$ 后恢复 $0$，本质是个低通滤波器，高频段总计压低 $-20\lg\beta\text{ dB}$）。
   - **它自己明明产生负相移，凭什么反而能提高系统的相稳定裕度 $\gamma$？**
     听好这三句因果链：它并不是靠提供正相角救场的，而是靠**高频段 $-20\lg\beta\text{ dB}$ 的幅值衰减，把开环幅频曲线整体往下压，迫使新的截止频率 $\omega_c''$ 大幅向左（低频方向）回退**！对于最小相位系统，频率越低，原对象自身的相位滞后越小（$\varphi(\omega)$ 离 $-180^\circ$ 越远）；只要我们把滞后网络自己的两个转折频率选得比 $\omega_c''$ 低得多（如取 $\dfrac{1}{T} \approx 0.1\omega_c''$），让它自身的负相移在 $\omega_c''$ 处已经衰减到只剩 $-5^\circ$ 左右，就能白赚原系统在低频处的巨大相位余量，从而大幅提高 $\gamma$！

   - **工程优势与代价**：保持低频开环增益 $K$ 不变（稳态精度不损失，或者提高 $K$ 后靠滞后网络压回 $\omega_c$），高频抗噪能力更强；代价是 $\omega_c$ 降低导致带宽变窄、响应速度变慢。

**思考与小练 1**（2025 秋北航期末真题第四大题）：已知某最小相位单位负反馈系统的开环对数渐近幅频特性折线满足：$\omega < 0.2\text{ rad/s}$ 时斜率为 $-40\text{ dB/dec}$；$0.2 < \omega < 1\text{ rad/s}$ 时斜率为 $-20\text{ dB/dec}$；$\omega > 1\text{ rad/s}$ 时斜率恢复为 $-40\text{ dB/dec}$，且折线在 $\omega_c = 5\text{ rad/s}$ 处穿过 $0\text{ dB}$ 线。(1) 求开环传递函数 $G(s)$；(2) 写出相频特性表达式，用对数频率稳定判据判断闭环稳定性；(3) 计算相稳定裕度 $\gamma$ 和模稳定裕度 $h$（渐近近似）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：初始斜率 $-40$ 锁死两个积分器 $1/s^2$；$\omega=0.2$ 斜率加 $20$ 是零点 $(5s+1)$，$\omega=1$ 斜率减 $20$ 是极点 $1/(s+1)$；用折线从 $\omega_c=5$ 往回推算或列分段方程求 $K$；最后特别留心它的相角会不会穿 $-180^\circ$！

**完整解答**：

1. **反推开环传递函数 $G(s)$**：
   - 低频斜率 $-40\text{ dB/dec} \implies$ 含二重积分环节 $\dfrac{1}{s^2}$；
   - $\omega_1 = 0.2$ 处斜率变化 $+20\text{ dB/dec} \implies$ 分子含一阶微分 $\left(\dfrac{s}{0.2} + 1\right) = (5s + 1)$；
   - $\omega_2 = 1$ 处斜率变化 $-20\text{ dB/dec} \implies$ 分母含惯性环节 $(s + 1)$。
   故设 $G(s) = \dfrac{K(5s + 1)}{s^2(s + 1)}$。在 $\omega > 1$ 段，所有转折环节均按高频渐近线展开：$L(\omega) \approx 20\lg\left(\dfrac{K \cdot 5\omega}{\omega^2 \cdot \omega}\right) = 20\lg\left(\dfrac{5K}{\omega^2}\right)$。代入 $\omega_c = 5$ 时 $L(5) = 0\text{ dB}$：

   $$
   \frac{5K}{5^2} = 1 \quad \Longrightarrow \quad K = 5, \qquad G(s) = \frac{5(5s + 1)}{s^2(s + 1)}
   $$

2. **相频特性与对数频率稳定判据**：
   相频表达式为：

   $$
   \varphi(\omega) = -180^\circ + \arctan(5\omega) - \arctan(\omega)
   $$

   因为对一切 $\omega > 0$，总有 $5\omega > \omega \implies \arctan(5\omega) > \arctan(\omega)$，所以 **$\varphi(\omega) > -180^\circ$ 对所有有限正频率恒成立**！曲线从 $\omega\to 0^+$ 的 $-180^\circ$ 先抬升（在 $\omega = 1/\sqrt{5} \approx 0.447$ 处达最高点 $-138.2^\circ$），随后回落渐近趋向 $-180^\circ$，全程位于 $-180^\circ$ 线上方。
   （补画原点二重极点对应虚线时，在 $\omega=0^+$ 处由 $0^\circ$ 降到 $-180^\circ$ 恰触及 $-180^\circ$ 边界旋即向上进入 $> -180^\circ$ 区域，并未穿过 $-180^\circ$ 线进入下方，故 $N_+ = N_- = 0$；又开环无右半平面极点 $P = 0$，由 $Z = P - 2N = 0$，**闭环系统稳定**！）

3. **求稳定裕度**：
   - **相稳定裕度**（取渐近截止频率 $\omega_c = 5\text{ rad/s}$）：

     $$
     \varphi(5) = -180^\circ + \arctan(25) - \arctan(5) \approx -180^\circ + 87.71^\circ - 78.69^\circ = -170.98^\circ
     $$

     $$
     \gamma = 180^\circ + \varphi(5) \approx 9.02^\circ \quad (\text{约 } 9^\circ)
     $$

   - **模稳定裕度**：由于 $\forall \omega \in (0, +\infty),\ \varphi(\omega) > -180^\circ$，相频曲线与 $-180^\circ$ 线无有限交点（不存在 $\omega_g$），故 **$h = +\infty$（即 $+\infty\text{ dB}$）**！（用劳斯表验算闭环特征方程 $s^3 + s^2 + 25s + 5 = 0$，甚至对任意正增益 $K>0$ 都有 $1 \times 5K > K$，对一切 $K>0$ 恒稳定，完美印证 $h = +\infty$！）

**易错提醒**：在 $\omega > 1$ 高频段求 $K$ 时，用“高频渐近式把每个 $(Ts+1)$ 直接省成 $T\omega$”——即 $\dfrac{K \cdot 5\omega}{\omega^2 \cdot \omega} = 1$——两秒钟就能口算出 $K=5$，比一段段算分贝加减快得多且绝不出错！

</details>

**思考与小练 2**（2025 秋北航期末真题第五大题 & 2022 秋第五题同类强化）：设单位负反馈系统的开环传递函数为 $G(s) = \dfrac{K}{s(s^2 + 6s + 9)}\ (K > 0)$。请绘制其半支 Nyquist 曲线（含积分补线说明），标明与负实轴交点坐标，并利用 Nyquist 判据确定闭环系统稳定时 $K$ 的取值范围。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：$s^2 + 6s + 9 = (s+3)^2$，把 $s = j\omega$ 代入化出实部 $\operatorname{Re}[G(j\omega)]$ 和虚部 $\operatorname{Im}[G(j\omega)]$，盯准三个锚点：$\omega \to 0^+$ 的渐近实部、虚部等于 $0$ 穿负实轴的频率与交点、$\omega \to +\infty$ 的趋向象限，最后套 $Z = P - 2N$！

**完整解答**：

1. **分离实频与虚频特性**：
   将 $s = j\omega$ 代入分母：$j\omega(j\omega + 3)^2 = j\omega(9 - \omega^2 + j6\omega) = -6\omega^2 + j\omega(9 - \omega^2)$。分子分母同乘共轭复数，记分母模平方 $D(\omega) = 36\omega^4 + \omega^2(9 - \omega^2)^2 = \omega^2(\omega^2 + 9)^2$：

   $$
   G(j\omega) = \frac{-6K\omega^2}{\omega^2(\omega^2 + 9)^2} + j\frac{-K\omega(9 - \omega^2)}{\omega^2(\omega^2 + 9)^2} = \frac{-6K}{(\omega^2 + 9)^2} + j\frac{K(\omega^2 - 9)}{\omega(\omega^2 + 9)^2}
   $$

2. **定出三个关键几何锚点绘制曲线**：
   - **起点（$\omega \to 0^+$）**：$\operatorname{Re}[G(j0^+)] = -\dfrac{6K}{81} = -\dfrac{2K}{27}$，$\operatorname{Im}[G(j0^+)] \to -\infty$（位于第三象限，贴着渐近竖直线 $x = -\dfrac{2K}{27}$ 从正下方 $-j\infty$ 出发）；由于含 $1$ 个积分环节 $1/s$，从 $\omega = 0$ 正实轴 $+\infty\angle 0^\circ$ 沿无穷大圆弧顺时针转 $90^\circ$ 连到第三象限 $-j\infty$ 处。
   - **与实轴交点**：令虚部为零 $\omega^2 - 9 = 0 \implies \omega_g = 3\text{ rad/s}$！代入实部得负实轴交点坐标：

     $$
     G(j3) = \frac{-6K}{(9 + 9)^2} = -\frac{6K}{324} = -\frac{K}{54}
     $$

   - **终点（$\omega \to +\infty$）**：实部 $\to 0^-$，虚部 $\to 0^+$，且相角趋于 $-90^\circ - 2 \times 90^\circ = -270^\circ$（即 $+90^\circ$ 方向），曲线进入第二象限后切于正虚轴趋向坐标原点 $(0, j0)$。

3. **用 Nyquist 判据确定稳定范围**：
   开环极点为 $0, -3, -3$，右半开平面极点数 **$P = 0$**。闭环稳定充要条件为 $Z = P - 2N = 0 \iff N = N_+ - N_- = 0$。
   曲线在 $\omega_g = 3$ 处由第三象限（下）穿入第二象限（上）：

   - 若交点 $-\dfrac{K}{54}$ 落在 $(-1, 0)$ 之间，则 $(-\infty, -1)$ 段无任何穿越，$N_+ = N_- = 0 \implies Z = 0$，闭环稳定；
   - 若 $-\dfrac{K}{54} < -1$，则曲线在 $(-\infty, -1)$ 段发生 $1$ 次由下向上的负穿越（$N_- = 1, N_+ = 0 \implies N = -1$），此时 $Z = 0 - 2(-1) = 2$，闭环有 $2$ 个右半平面极点，失稳！
   因此闭环稳定的充要条件为：

   $$
   -\frac{K}{54} > -1 \quad (K > 0) \qquad \Longrightarrow \qquad 0 < K < 54
   $$

**易错提醒**：分母共轭化简时 $\omega^2$ 可以直接约掉，实部化简成 $\dfrac{-6K}{(\omega^2+9)^2}$ 后口算 $\omega=0^+$ 和 $\omega=3$ 极其清爽！算完顺手拿三阶劳斯口诀验算：$s^3 + 6s^2 + 9s + K = 0 \implies 6 \times 9 > K \implies K < 54$，两秒钟百分百确信自己没算错系数！

</details>

**思考与小练 3**（非最小相位 + 开环不稳定极点进阶题）：设单位负反馈系统的开环传递函数为 $G(s) = \dfrac{K(s + 2)}{s(s - 1)}\ (K > 0)$。注意该系统在右半平面有一个开环不稳定极点！请绘制其半支 Nyquist 曲线（含积分大圆弧补线），写出 $P$、$N_+$、$N_-$，并用 $Z = P - 2N$ 求闭环稳定的 $K$ 取值范围。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：这道题专门检验你是不是真懂了 $Z = P - 2N$！这里开环极点是 $0$ 和 $+1$，所以 **$P = 1$**！要让 $Z = 1 - 2N = 0$，半支曲线必须凑出 **$N = +0.5$（半次正穿越）**——那半次正穿越是从哪儿来的？正是原点积分环节补出来的那段无穷大圆弧！

**完整解答**：

1. **数清开环右半平面极点数 $P$**：
   开环极点为 $p_1 = 0,\ p_2 = +1$，位于右半开平面的极点数 **$P = 1$**！要使闭环稳定（$Z = 0$），必须满足 $N = N_+ - N_- = \dfrac{P}{2} = +0.5$。

2. **计算频率特性与实轴交点**：

   $$
   G(j\omega) = \frac{K(j\omega + 2)}{j\omega(j\omega - 1)} = \frac{K(2 + j\omega)}{-\omega^2 - j\omega} = \frac{K(2 + j\omega)(-\omega + j)}{\omega(\omega^2 + 1)} = \frac{-3K}{\omega^2 + 1} + j\frac{K(2 - \omega^2)}{\omega(\omega^2 + 1)}
   $$

   - **$\omega \to 0^+$ 时**：$\operatorname{Re} \to -3K$，$\operatorname{Im} \to +\infty$（位于**第二象限** $+j\infty$！因为 $1/s$ 提供 $-90^\circ$，而 $1/(j0^+ - 1) = -1$ 提供 $-180^\circ$，合起来起始相角是 $-270^\circ \equiv +90^\circ$！）；
   - **无穷大补弧（$\omega: 0 \to 0^+$）**：在 $s$ 平面原点右侧挖小半圆 $s = \varepsilon \mathrm{e}^{j\theta}\ (\theta: 0^\circ \to +90^\circ)$，此时 $G(s) \approx \dfrac{2K}{\varepsilon \mathrm{e}^{j\theta}(-1)} = \dfrac{2K}{\varepsilon}\mathrm{e}^{j(180^\circ - \theta)}$！当 $\theta$ 从 $0^\circ$ 变到 $+90^\circ$ 时，无穷大圆弧从**负实轴无穷远 $-\infty\angle 180^\circ$ 出发，顺时针向上转 $90^\circ$ 到达第二象限 $+j\infty$**！注意看起点：它恰恰从 $(-\infty, -1)$ 负实轴上出发**向上**走，产生了一次**半次负穿越 $N_- = 0.5$**！
   - **与负实轴交点**：令虚部 $2 - \omega^2 = 0 \implies \omega_g = \sqrt{2}\text{ rad/s}$！此时曲线从第二象限（上）**由上向下**穿过负实轴进入第三象限，交点坐标为：

     $$
     G(j\sqrt{2}) = \frac{-3K}{2 + 1} = -K
     $$

   - **$\omega \to +\infty$ 时**：实部 $\to 0^-$，虚部 $\to 0^-$，在第三象限沿负虚轴 $-90^\circ$ 趋向原点。

3. **按 $N = +0.5$ 锁死稳定区间**：
   刚才无穷大圆弧起点已经带来了 $N_- = 0.5$。要想总净穿越数 $N = N_+ - N_- = +0.5$，就必须有 **$N_+ = 1$**——也就是说，$\omega_g = \sqrt{2}$ 处由上向下的这次穿越，**必须落在 $(-\infty, -1)$ 区间内**！即：

   $$
   -K < -1 \qquad \Longrightarrow \qquad K > 1
   $$

   （劳斯验算：闭环特征方程 $s(s-1) + K(s+2) = s^2 + (K-1)s + 2K = 0$，二阶系统系数全正充要条件恰为 $K - 1 > 0$ 且 $2K > 0 \iff K > 1$！严丝合缝！）

**易错提醒**：千万别形成“只要交点在 $-1$ 右边就稳定”的肌肉记忆！那个结论只在 $P = 0$ 且单次负穿时才成立；像这道题开环本来就不稳定（$P=1$），增益太小（$0 < K < 1$）根本拉不住它，反而必须让增益足够大（$K > 1$）使 Nyquist 曲线把 $(-1, j0)$ 包住逆时针绕半圈，闭环才能起死回生变稳定！

</details>

**思考与小练 4**（串联超前校正参数设计实战）：设单位负反馈系统原开环传递函数为 $G_0(s) = \dfrac{K}{s(0.5s + 1)}$。要求校正后静态速度误差系数 $K_v = 20\text{ s}^{-1}$，相稳定裕度 $\gamma \ge 45^\circ$。若采用串联超前校正装置 $G_c(s) = \dfrac{1 + aTs}{1 + Ts}\ (a > 1)$，请按标准频域设计步骤算出 $K$、原系统相稳定裕度，并给出满足要求的 $a$ 与 $T$（设计时可留约 $5^\circ$ 相角余量）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：这是董希旺老师第 6 章课件的镇章例题！按固定五步走：(1) 用 $K_v$ 定 $K$；(2) 算未校正截止频率 $\omega_{c0}$ 和原裕度 $\gamma_0$；(3) 由缺口角度加余量定 $\varphi_m$，反算 $a = \dfrac{1 + \sin\varphi_m}{1 - \sin\varphi_m}$；(4) 找原系统幅值为 $-10\lg a\text{ dB}$ 的频率点作为新截止频率 $\omega_c = \omega_m$；(5) 由 $\omega_m = \dfrac{1}{T\sqrt{a}}$ 定出 $T$ 并验算！

**完整解答**：

1. **由稳态精度要求确定开环增益 $K$**：
   超前网络低频增益为 $1$，故 $K_v = \lim_{s\to 0} s G_c(s)G_0(s) = K = 20 \implies G_0(s) = \dfrac{20}{s(0.5s + 1)}$。

2. **计算未校正系统的截止频率 $\omega_{c0}$ 与相稳定裕度 $\gamma_0$**：
   令 $\lvert G_0(j\omega_{c0}) \rvert = \dfrac{20}{\omega_{c0}\sqrt{0.25\omega_{c0}^2 + 1}} = 1$，解二次方程 $0.25\omega_{c0}^4 + \omega_{c0}^2 - 400 = 0$ 得 $\omega_{c0}^2 \approx 38.05 \implies \omega_{c0} \approx 6.17\text{ rad/s}$。
   原相稳定裕度为：

   $$
   \gamma_0 = 180^\circ - 90^\circ - \arctan(0.5 \times 6.17) = 90^\circ - 72.04^\circ \approx 18^\circ < 45^\circ
   $$

3. **确定所需最大超前角 $\varphi_m$ 与分度系数 $a$**：
   因为加入超前网络后截止频率 $\omega_c$ 会右移，导致原对象相位滞后进一步加大，故在差值 $45^\circ - 18^\circ = 27^\circ$ 基础上补留约 $6^\circ \sim 10^\circ$ 余量（取整算最工整的 **$\sin\varphi_m = 0.6$，即 $\varphi_m \approx 36.87^\circ$**）：

   $$
   \frac{a - 1}{a + 1} = \sin\varphi_m = 0.6 \quad \Longrightarrow \quad a = \frac{1 + 0.6}{1 - 0.6} = 4
   $$

4. **确定新截止频率 $\omega_c = \omega_m$ 与时间常数 $T$**：
   超前网络在几何中心 $\omega_m$ 处幅值抬升 $10\lg a = 10\lg 4 \approx 6.02\text{ dB}$（模长放大 $\sqrt{a} = 2$ 倍）。令未校正系统在 $\omega_m$ 处的模长恰为 $\dfrac{1}{\sqrt{a}} = 0.5$（即 $L_0(\omega_m) = -10\lg 4\text{ dB}$）：

   $$
   \lvert G_0(j\omega_m) \rvert = \frac{20}{\omega_m\sqrt{0.25\omega_m^2 + 1}} = \frac{1}{2} \quad \Longrightarrow \quad 0.25\omega_m^4 + \omega_m^2 - 1600 = 0
   $$

   解得 $\omega_m^2 \approx 78.02 \implies \omega_m \approx 8.83\text{ rad/s}$。由 $\omega_m = \dfrac{1}{T\sqrt{a}} = \dfrac{1}{2T}$，解得 **$T = \dfrac{1}{2 \times 8.83} \approx 0.0566\text{ s}$**，$aT \approx 0.2265\text{ s}$，即 $G_c(s) = \dfrac{1 + 0.2265s}{1 + 0.0566s}$。

5. **终局验算相稳定裕度**：
   在 $\omega_c = \omega_m = 8.83\text{ rad/s}$ 处：

   $$
   \gamma = 90^\circ - \arctan(0.5 \times 8.83) + \varphi_m = 90^\circ - 77.24^\circ + 36.87^\circ = 49.63^\circ \ge 45^\circ
   $$

   一次达标！（若用渐近折线近似算，$\omega > 2$ 段 $L_0(\omega) \approx 20\lg(40/\omega^2) = -10\lg 4 \implies 40/\omega_m^2 = 0.5 \implies \omega_m = \sqrt{80} \approx 8.94\text{ rad/s}$，结果几乎完全一致，手算更快！）

**易错提醒**：算 $\varphi_m$ 时如果不留 $5^\circ \sim 10^\circ$ 的补偿余量，直接拿 $45^\circ - 18^\circ = 27^\circ$ 去算 $a$，等 $\omega_c$ 从 $6.17$ 右移到 $8$ 以上后，原惯性环节多滞后了 $5^\circ$ 多，最终验算出来的 $\gamma$ 就会掉到 $42^\circ$ 不合格，还得返工重选 $a$！

</details>
