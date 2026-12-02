---
title: "期末速成：自动控制基础"
description: "北航《自动控制基础》考前速成总纲：四条主线全局鸟瞰、经典与现代跨章概念咬合表、全书高频公式判据速查手册与必考七大题型标准化操作清单"
date: 2026-08-24
updated: 2026-12-03
tags: ["速成"]
---

考前最后一天翻开这篇速成时，先把脑子里零散的公式拧成一根主心骨：整门《自动控制基础》无论经典控制（占卷面约 $70\%$）还是现代控制（占卷面约 $30\%$），来回都在干同一件事——**建立动态模型 $\longrightarrow$ 定位系统极点（特征值） $\longrightarrow$ 定量裁决“稳、准、快” $\longrightarrow$ 引入反馈或校正重塑极点与频段**。

这篇速成不重复各章的漫长铺垫，专供考前高强度扫盲与默写核对：第一部分把跨章节等价概念全部咬合对齐；第二部分列出考场必背公式与判据速查表；第三部分给出期末卷 **7 道固定大题**的标准化手算步骤与防丢分红线；最后配 **4 道跨章串联自测题**检验手熟程度。

## 一、经典控制 vs 现代控制：跨章概念全局咬合表

很多简答题和综合证明题考的就是同一个物理现象在不同章节里的“马甲切换”：

| 核心问题 | 时域与复频域（第 2–4 章） | 频率域（第 5–6 章） | 状态空间现代控制（第 7–10 章） |
| --- | --- | --- | --- |
| **系统怎么描述** | 微分方程、传递函数 $G(s) = \dfrac{C(s)}{R(s)}$（要求零初态） | 频率特性 $G(j\omega) = A(\omega)\mathrm{e}^{j\varphi(\omega)}$、Bode 图、Nyquist 图 | $\dot{x}=Ax+Bu,\ y=Cx+Du$；传函 $G(s)=C(sI-A)^{-1}B+D$ |
| **自由运动模态** | 闭环特征方程 $D(s)=0$ 的根 $s_i$（对应 $\mathrm{e}^{s_i t}$） | 辅助函数 $F(s)=1+G(s)H(s)$ 的零点 | 系统矩阵 $A$ 的特征值 $\lambda_i$（状态转移阵 $\mathrm{e}^{At}=\mathcal{L}^{-1}[(sI-A)^{-1}]$） |
| **绝对稳定性** | 全部闭环极点 $\operatorname{Re}(s_i)<0 \iff$ **劳斯表第一列全正** | **Nyquist 判据** $Z = P - 2(N_+ - N_-) = 0$ | **渐近稳定** $\iff \forall i,\ \operatorname{Re}\lambda_i(A)<0$；**BIBO 稳定**只看约分后 $G(s)$ 极点 |
| **相对稳定性与平稳性** | 主导极点阻尼比 $\zeta = \cos\beta$（最佳 $\zeta=0.707,\ \sigma\%\approx 4.3\%$） | 相稳定裕度 $\gamma = 180^\circ + \varphi(\omega_c)$，模稳定裕度 $h = \dfrac{1}{\lvert GH(j\omega_g)\rvert}$，中频段 $-20\text{ dB/dec}$ | 闭环极点 $\sigma(A-BK)$ 配置在左半平面适当阻尼扇区内 |
| **快速性** | 衰减率 $\zeta\omega_n$（$t_s \approx \dfrac{4}{\zeta\omega_n}$ 或 $\dfrac{3.5}{\zeta\omega_n}$），峰值时间 $t_p = \dfrac{\pi}{\omega_d}$ | 截止频率 $\omega_c$ 与闭环带宽 $\omega_b$（越大响应越快） | 特征值实部负得越深（如观测器极点取控制器极点的 $2\sim 5$ 倍） |
| **稳态精度（准）** | 系统型别 $\nu$（积分器个数）与开环增益 $K$（$K_p, K_v, K_a$） | Bode 图**低频段**斜率 $-20\nu\text{ dB/dec}$ 与高度 $20\lg K$ | 前馈补偿或引入输出积分器内模扩张状态 |
| **隐藏盲区与对消** | 偶极子（零极点靠得很近，留数极小可忽略） | 非最小相位（含右半平面零极点或延迟，同幅频但滞后更大） | **零极点对消 $\iff$ 不完全可控或不完全可观**（导致 BIBO 稳定 $\not\Rightarrow$ 渐近稳定） |
| **性能改造手段** | PD 控制 $(1+T_d s)$ 或测速反馈（根轨迹左弯增阻尼）、前馈消误差 | 串联**超前校正**（补正相移、扩带宽）、串联**滞后校正**（压低 $\omega_c$ 换裕度） | **状态反馈** $u=v-kx$（保可控不保可观）+ **状态观测器** $\dot{\hat{x}}=(A-Hc)\hat{x}+bu+Hy$ |

## 二、全书核心公式与判据速查手册

### 1. 梅森公式与传递函数两种标准型

- **梅森增益公式**：$G(s) = \dfrac{1}{\Delta}\sum_{k=1}^{m} P_k \Delta_k$，其中 $\Delta = 1 - \sum L_i + \sum_{i,j\text{ 不接触}} L_i L_j - \sum_{i,j,r\text{ 两两不接触}} L_i L_j L_r + \cdots$，$\Delta_k$ 为 $\Delta$ 中抹去所有与第 $k$ 条前向通路 $P_k$ 接触的回路后剩余的部分。
- **根轨迹增益 $K^*$（首一型）vs 开环增益 $K$（尾一型）**：

$$
G(s)H(s) = \frac{K^* \prod_{j=1}^m (s - z_j)}{s^\nu \prod_{i=1}^{n-\nu} (s - p_i)} = \frac{K \prod_{j=1}^m (\tau_j s + 1)}{s^\nu \prod_{i=1}^{n-\nu} (T_i s + 1)}, \qquad K = K^* \frac{\prod \lvert z_j \rvert}{\prod \lvert p_i \rvert} \quad (z_j, p_i \ne 0)
$$

### 2. 一阶与二阶欠阻尼系统动态指标（单位阶跃输入）

- **一阶系统** $\Phi(s) = \dfrac{1}{Ts+1}$：$h(t) = 1 - \mathrm{e}^{-t/T}$，$h(T)=0.632$，$t_s(5\%) \approx 3T$，$t_s(2\%) \approx 4T$，无超调。
- **标准二阶系统** $\Phi(s) = \dfrac{\omega_n^2}{s^2 + 2\zeta\omega_n s + \omega_n^2}$（欠阻尼 $0 < \zeta < 1$，极点 $-\zeta\omega_n \pm j\omega_d$，$\omega_d = \omega_n\sqrt{1-\zeta^2}$，$\cos\beta = \zeta$）：

$$
t_r = \frac{\pi - \beta}{\omega_d}, \qquad t_p = \frac{\pi}{\omega_d}, \qquad \sigma\% = \mathrm{e}^{-\pi\zeta / \sqrt{1 - \zeta^2}} \times 100\%, \qquad t_s \approx \begin{cases} \dfrac{3.5}{\zeta\omega_n}\ (\text{或 } \dfrac{3}{\zeta\omega_n}), & \Delta = 5\% \\[8pt] \dfrac{4}{\zeta\omega_n}\ (\text{或 } \dfrac{4.5}{\zeta\omega_n}), & \Delta = 2\% \end{cases}
$$

  （牢记两组黄金常数：$\zeta = 0.5 \implies \beta = 60^\circ,\ \sigma\% \approx 16.3\%$；**最佳阻尼比 $\zeta = 0.707 \implies \beta = 45^\circ,\ \sigma\% \approx 4.3\%$**。）

### 3. Routh 劳斯判据与稳态误差

- **三阶速判口诀**：$a_0 s^3 + a_1 s^2 + a_2 s + a_3 = 0\ (a_0 > 0)$ 稳定 $\iff a_1, a_2, a_3 > 0$ 且 **$a_1 a_2 > a_0 a_3$**。
- **劳斯两类退化**：
  1. 首元为 $0$ 但同行非全零 $\implies$ 用无穷小正数 $\varepsilon \to 0^+$ 代入继续算，数第一列变号次数（等于右半平面根数）；
  2. **全零行** $\implies$ 用**上一行**构造偶次辅助多项式 $F(s)$，以导数 $\dfrac{\mathrm{d}F(s)}{\mathrm{d}s}$ 的系数替换全零行继续算；对称根（含纯虚根 $\pm j\omega$）直接由 $F(s) = 0$ 解出。
- **极点实部小于 $-\sigma$ 检验**：令 $s = \hat{s} - \sigma$ 代入特征方程展开，对 $\hat{s}$ 列劳斯表。
- **稳态误差终值定理（必先判闭环稳定！）**：$e_{ss} = \lim_{s\to 0} sE(s)$。单位反馈参考输入下：
  - $K_p = \lim_{s\to 0} G(s),\ K_v = \lim_{s\to 0} sG(s),\ K_a = \lim_{s\to 0} s^2 G(s)$；
  - 阶跃 $A \cdot 1(t) \to \dfrac{A}{1+K_p}$；斜坡 $Vt \to \dfrac{V}{K_v}$；抛物线 $\dfrac{1}{2}a_0 t^2 \to \dfrac{a_0}{K_a}$（0/I/II 型对角线为有限值 $\dfrac{A}{1+K}, \dfrac{V}{K}, \dfrac{a_0}{K}$，左下为 $0$，右上为 $\infty$）。

### 4. $180^\circ$ 与 $0^\circ$ 根轨迹核心公式对照

| 要素 | $180^\circ$ 根轨迹（负反馈 $GH = -1$） | $0^\circ$ 根轨迹（正反馈或反号因子 $GH = +1$） |
| --- | --- | --- |
| 相角与模值条件 | $\sum\angle(s-z_j) - \sum\angle(s-p_i) = (2k+1)\pi$，$K^* = \dfrac{\prod\lvert s-p_i\rvert}{\prod\lvert s-z_j\rvert}$ | 相角右侧改为 **$2k\pi$**，模值条件相同 |
| 实轴根轨迹段 | 右侧开环实零极点个数总和为 **奇数** | 右侧开环实零极点个数总和为 **偶数** |
| 渐近线（$n-m$ 条） | 重心 $\sigma_a = \dfrac{\sum p_i - \sum z_j}{n - m}$，倾角 $\varphi_a = \dfrac{(2k+1)\pi}{n - m}$ | 重心 $\sigma_a$ 相同，倾角改为 $\varphi_a = \dfrac{2k\pi}{n - m}$ |
| 分离/会合点 $d$ | $\sum_{i=1}^n \dfrac{1}{d - p_i} = \sum_{j=1}^m \dfrac{1}{d - z_j}$ 或 $\dfrac{\mathrm{d}K^*}{\mathrm{d}s} = 0$（**必验 $K^*>0$！**） | 求导方程相同（同样验 $K^* > 0$） |
| 单复极点出射角 | $\theta_{p_i} = (2k+1)\pi + \sum\angle(p_i - z_j) - \sum_{r\ne i}\angle(p_i - p_r)$ | 首项 $(2k+1)\pi$ 改为 **$2k\pi$** |
| 根之和守恒 | 当 $n - m \ge 2$ 时，$\sum_{i=1}^n s_i = \sum_{i=1}^n p_i = \text{常数}$ | 同样成立 |

### 5. 频域 Bode 图、Nyquist 判据与串联校正

- **半支 Nyquist 判据（$\omega: 0^+ \to +\infty$）**：**$Z = P - 2N = P - 2(N_+ - N_-)$**，闭环稳定 $\iff Z = 0 \iff N = \dfrac{P}{2}$。
  - $P$：开环右半平面极点数；
  - 含 $\nu$ 个积分环节 $1/s^\nu$：从正实轴 $+\infty\angle 0^\circ$ **顺时针**补画 $\nu \times 90^\circ$ 无穷大圆弧连至 $\omega = 0^+$；
  - 在 $(-\infty, -1)$ 负实轴段：Nyquist 图**由上向下穿为 $N_+$、由下向上穿为 $N_-$**；Bode 相频图（在 $L(\omega)>0\text{ dB}$ 区间）**由下向上穿 $-180^\circ$ 线为 $N_+$、由上向下穿为 $N_-$**（从线上出发计 $0.5$ 次）。
- **稳定裕度**（最小相位系统）：
  - 截止频率 $L(\omega_c) = 0\text{ dB} \implies$ 相稳定裕度 **$\gamma = 180^\circ + \varphi(\omega_c)$**；
  - 相位穿越频率 $\varphi(\omega_g) = -180^\circ \implies$ 模稳定裕度 **$h = \dfrac{1}{\lvert GH(j\omega_g)\rvert}$**（即 $20\lg h = -L(\omega_g)$；若相频永不穿 $-180^\circ$，则 **$h = +\infty$**）。
- **串联超前校正** $G_c(s) = \dfrac{1+aTs}{1+Ts}\ (a>1)$：中心频率 $\omega_m = \dfrac{1}{T\sqrt{a}}$，最大超前角 $\varphi_m = \arcsin\dfrac{a-1}{a+1}$，中心幅值 $+10\lg a\text{ dB}$，取 $L_0(\omega_m) = -10\lg a$。
- **串联滞后校正** $G_c(s) = \dfrac{1+Ts}{1+\beta Ts}\ (\beta>1)$：利用高频 $-20\lg\beta\text{ dB}$ 衰减把截止频率 $\omega_c$ **左移至低频区**，借助原最小相位对象在低频处更小的相位滞后来提高 $\gamma$。

### 6. 现代控制状态空间核心公式汇总

- **状态转移矩阵与全解**：
  - $\mathrm{e}^{At} = \mathcal{L}^{-1}[(sI - A)^{-1}]$；二阶互异特征值 $\lambda_1 \ne \lambda_2$ 插值式：$\mathrm{e}^{At} = \dfrac{1}{\lambda_1 - \lambda_2}\bigl[(A - \lambda_2 I)\mathrm{e}^{\lambda_1 t} - (A - \lambda_1 I)\mathrm{e}^{\lambda_2 t}\bigr]$；
  - 全响应：$x(t) = \mathrm{e}^{At}x(0) + \int_0^t \mathrm{e}^{A(t-\tau)}Bu(\tau)\,\mathrm{d}\tau$（当 $A$ 可逆且 $u=1(t)$ 时积分项为 $A^{-1}(\mathrm{e}^{At} - I)b$）。
- **坐标变换** $\hat{x} = Px$：$\hat{A} = PAP^{-1},\ \hat{B} = PB,\ \hat{C} = CP^{-1},\ \hat{D} = D$（特征值、传递函数、可控性、可观测性全部不变：$\hat{S} = PS,\ \hat{V} = VP^{-1}$）。
- **可控与可观判据及标准型变换阵 $P$**：
  - 可控：$\operatorname{rank} S = \operatorname{rank}[B,\ AB,\ \dots,\ A^{n-1}B] = n \iff \forall \lambda_i,\ \operatorname{rank}[\lambda_i I - A,\ B] = n$；取 $S^{-1}$ **最后一行**为 $h$，则 **$P = [h^T,\ (hA)^T,\ \dots,\ (hA^{n-1})^T]^T$** 化为底行伴随可控标准型 $A_c, b_c=[0,\dots,0,1]^T$。
  - 可观：$\operatorname{rank} V = \operatorname{rank}[C^T,\ (CA)^T,\ \dots,\ (CA^{n-1})^T]^T = n \iff \forall \lambda_i,\ \operatorname{rank}\begin{bmatrix}\lambda_i I - A \\ C\end{bmatrix} = n$。
  - **对偶原理**：$(A, B, C)$ 可控（可观）$\iff (A^T, C^T, B^T)$ 可观（可控）。
  - **最小实现与零极点对消**：$n$ 维 SISO 系统既可控又可观 $\iff G(s) = c(sI-A)^{-1}b$ 无零极点对消（分子分母互质，此时为最小实现，所有最小实现代数等价）。
- **状态反馈、全维观测器与分离原理**：
  - 状态反馈 $u = v - kx \implies \dot{x} = (A - bk)x + bv$（保可控、可能改变可观性；任意配置极点 $\iff$ 完全可控；可镇定 $\iff$ 不可控特征值全在左半平面）；可控标准型下 $\bar{k} = [\beta_0 - a_0,\ \dots,\ \beta_{n-1} - a_{n-1}],\ k = \bar{k}P$；Ackermann 公式 $k = [0,\dots,0,1]S^{-1}\alpha^*(A)$。
  - 全维状态观测器：$\dot{\hat{x}} = (A - Hc)\hat{x} + bu + Hy$，误差 $\dot{\tilde{x}} = (A - Hc)\tilde{x}$（任意配极点 $\iff (A,c)$ 完全可观）。
  - 组合闭环 $u = v - k\hat{x}$：特征多项式 **$\det(sI - A + bk)\det(sI - A + Hc)$**（分离原理），传递函数仍为 $c(sI - A + bk)^{-1}b$，但 **$2n$ 维组合系统对 $v$ 必然不可控**！

## 三、期末必考七大题型考场固定步骤清单

1. **题一（结构图求传递函数，15 分）**：标清所有比较点正负号 $\to$ 数全前向通路 $P_k$ $\to$ 数全单独回路 $L_i$（带正负号！）$\to$ 逐对描粗线条检查是否有完全无公共点/线段的互不接触回路对写 $\Delta$ $\to$ 检查是否有绕过局部小环的通路写 $\Delta_k$ $\to$ 局部串并联合并心算核对分母项数。
2. **题二（劳斯稳定范围与稳态误差，15 分）**：写闭环特征方程清分母化整系数 $\to$ 列劳斯表令第一列全正锁死 $K$ 范围（若问 $\operatorname{Re}(s) < -\sigma$ 令 $s = \hat{s} - \sigma$）$\to$ 求稳态误差前**先写“在该参数下闭环稳定”** $\to$ 按题给误差定义写 $E(s)$ 套 $\lim_{s\to 0} sE(s)$。
3. **题三（根轨迹绘制与阻尼比指标，15 分）**：若参数嵌在内环先化等效开环 $1 + K G_{\text{eq}}(s) = 0$ $\to$ 依次写明：①开环零极点与分支数 ②实轴区间 ③渐近线 $\sigma_a, \varphi_a$ ④分离点（必验 $K^*>0$ 舍假根！）⑤复极点出射角 ⑥虚轴交点 $\to$ 画草图标箭头 $\to$ 按阻尼比设 $s = -x + j\tan\beta \cdot x$ 代特征方程，虚部为零求 $x$，实部为零求 $K$，套 $t_s, \sigma\%$。
4. **题四（Bode 图绘制/反推与稳定裕度，15 分）**：先化**尾一标准型** $\to$ 排转折频率，低频按 $20\lg(K/\omega^\nu)$ 定基准点，过一阶零/极点改斜率 $\pm 20$、二阶改 $\pm 40$ $\to$ 在穿过 $0\text{ dB}$ 所在分段用分段渐近式解出 $\omega_c$ $\to$ 写 $\varphi(\omega)$ 算 $\gamma = 180^\circ + \varphi(\omega_c)$，解 $\varphi(\omega_g) = -180^\circ$ 算 $h$（无解写 $h = +\infty$）。
5. **题五（Nyquist 判据求稳定范围，10 分）**：先看开环分母数清右半平面极点数 **$P$** $\to$ 代 $s = j\omega$ 分离实部虚部 $\to$ 算 $\omega \to 0^+$、虚部为零穿实轴交点 $\omega_g$、$\omega \to +\infty$ 三锚点 $\to$ 含 $1/s^\nu$ 顺时针补画 $\nu \times 90^\circ$ 大圆弧 $\to$ 令 $N_+ - N_- = P/2$ 解出负实轴交点与 $-1$ 的不等式得 $K$ 范围 $\to$ **顺手列一行劳斯表暗中复核答案**！
6. **题六（状态响应、稳定性、标准型与极点配置，20 分）**：求 $\mathrm{e}^{At}$ 后立刻代 **$t=0$ 验 $I$** $\to$ 算全响应后代 **$t=0$ 验 $x(0)$** $\to$ 渐近稳定看 $\det(sI-A)=0$，BIBO 稳定看约分后的 $c(sI-A)^{-1}b$ $\to$ 算 $S, V$ 行列式判可控可观 $\to$ 取 $S^{-1}$ 末行 $h$ 叠 $P = [h^T, (hA)^T, \dots]^T$ 化可控标准型 $\to$ 展开 $\det(sI - A + bk) = \alpha^*(s)$ 求 $k$ 并**验矩阵的迹**！
7. **题七（现代控制证明题，10 分）**：高频四母题背熟桥接链——①可逆变换不改可控/可观（$\hat{S}=PS,\ \hat{V}=VP^{-1}$）；②状态反馈不改可控（$S_{\text{cl}} = S T$ 上三角满秩）；③可观系统观测器极点 $A-Hc$ 可任意配（对偶原理转 $(A^T, c^T)$ 可控）；④观测器加状态反馈 $2n$ 维闭环系统不可控且分离原理成立（作 $P=\begin{bmatrix}I&0\\I&-I\end{bmatrix}$ 化误差方程 $\dot{\tilde{x}}=(A-Hc)\tilde{x} + 0\cdot v$）。

## 四、考前跨章节串联自测题

**思考与小练 1**（时域劳斯退化 + 纯虚根提取速测）：设某负反馈闭环系统的特征方程为 $s^5 + 2s^4 + 2s^3 + 4s^2 + s + 2 = 0$。请列劳斯表判断该系统的稳定性，并准确指出它在左半开平面、虚轴、右半开平面各有几个特征根。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第 3 行（$s^3$ 行）一算就会同时撞见全零行！别慌，拿上一行 $s^4$ 行写偶次辅助多项式求导顶上去，最后别忘了辅助方程自己的根要单独拆开看重数！

**完整解答**：

列劳斯表前两行：

- $s^5$ 行：$1,\ 2,\ 1$
- $s^4$ 行：$2,\ 4,\ 2$（提取公因子除以 $2$ 可简化为 $1,\ 2,\ 1$）
- $s^3$ 行：$\dfrac{2\times 2 - 1\times 4}{2} = 0$，$\dfrac{2\times 1 - 1\times 2}{2} = 0$ —— **出现全零行！**

取上一行（$s^4$ 行：$2,\ 4,\ 2$）构造偶次辅助多项式：

$$
F(s) = 2s^4 + 4s^2 + 2 = 2(s^2 + 1)^2
$$

对 $s$ 求导得 $\dfrac{\mathrm{d}F(s)}{\mathrm{d}s} = 8s^3 + 8s$，用系数 $8,\ 8$（同除以 $8$ 即 $1,\ 1$）替换 $s^3$ 行继续往下算：

- $s^3$ 行：$1,\ 1,\ 0$
- $s^2$ 行：$\dfrac{1\times 4 - 2\times 1}{1} = 2$，$2$
- $s^1$ 行：$\dfrac{2\times 1 - 1\times 2}{2} = 0 \to \varepsilon\ (\varepsilon > 0)$！**又撞见首元为零退化！**
- $s^0$ 行：$2$

看清为什么又出了一次 $0$？因为辅助方程 $F(s) = 2(s^2 + 1)^2 = 0$ 解出来的是 **$s_{1,2} = +j$（二重纯虚根）和 $s_{3,4} = -j$（二重纯虚根）**！原多项式做因式分解恰为 $(s + 2)(s^2 + 1)^2 = 0$！

- 虚轴上有 **$4$ 个根**（$\pm j$ 各为二重根！注意：因为**虚轴上有二重根**，响应含 $t\sin t$ 无界发散项，该系统不仅不渐近稳定，连临界稳定都不是，属于**发散不稳定**！）；
- 左半开平面有 **$1$ 个根**（$s_5 = -2$）；
- 右半开平面有 **$0$ 个根**（验证 $\varepsilon$ 法：$s^4$ 到 $s^0$ 第一列在辅助方程导数之后的变号来自虚轴重根扰动，直接从 $F(s)=0$ 已拿到了全部 $4$ 个对称根，剩余 $5 - 4 = 1$ 个根由最高/常数项韦达积或除式 $\dfrac{D(s)}{(s^2+1)^2} = s + 2$ 一秒定出为 $-2$！）。

**易错提醒**：但凡出现全零行，最干净无错的做法是：直接把原多项式 $D(s)$ **除以辅助多项式（或最大对称因式）**！像这道题算出 $F(s) = 2(s^2+1)^2$ 后，心算多项式除法 $D(s) = (s+2)(s^2+1)^2$，五个根 $+j, +j, -j, -j, -2$ 明明白白摆在桌面上，根本不用在后面二次退化的 $\varepsilon$ 正负号里绕晕，而且一眼抓出“虚轴二重根 $\implies$ 发散不稳定”！

</details>

**思考与小练 2**（根轨迹 + 频域裕度 + 稳态误差三合一快算）：某单位负反馈系统开环传递函数为 $G(s) = \dfrac{K}{s(0.1s + 1)}$。(1) 若要求斜坡输入 $r(t) = 2t$ 下的稳态误差 $e_{ss} \le 0.1$，且阶跃响应超调量 $\sigma\% \le 5\%$，求 $K$ 的允许取值范围；(2) 取 $K = 10$ 时，求系统的截止频率 $\omega_c$、相稳定裕度 $\gamma$ 与模稳定裕度 $h$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：精度给 $K$ 卡了下界，超调量（阻尼比 $\zeta \ge 0.707$ 或精确解不等式）给 $K$ 卡了上界，生动展示第一章讲的“准与稳相互制约”！

**完整解答**：

1. **由稳态误差与超调量双重约束求 $K$ 范围**：
   闭环传递函数为 $\Phi(s) = \dfrac{K}{0.1s^2 + s + K} = \dfrac{10K}{s^2 + 10s + 10K}$。对一切 $K > 0$ 二阶系统均稳定。

   - **稳态精度下界**：I 型系统静态速度误差系数 $K_v = K$，斜坡速度 $V = 2$，故 $e_{ss} = \dfrac{2}{K} \le 0.1 \implies$ **$K \ge 20$**！
   - **超调量上界**：对照标准二阶式，$\omega_n = \sqrt{10K}$，$2\zeta\omega_n = 10 \implies \zeta = \dfrac{5}{\sqrt{10K}}$。
     由 $\sigma\% = \mathrm{e}^{-\pi\zeta / \sqrt{1 - \zeta^2}} \le 0.05$，两边取对数得 $\dfrac{\pi\zeta}{\sqrt{1-\zeta^2}} \ge \ln 20 \approx 2.9957 \implies \zeta \ge 0.6901$。
     代入 $\dfrac{5}{\sqrt{10K}} \ge 0.6901 \implies 10K \le \left(\dfrac{5}{0.6901}\right)^2 \approx 52.49 \implies$ **$K \le 5.25$**！

   - **结论冲击**：要求 $K \ge 20$ 与 $K \le 5.25$ **交集为空集（无解）**！单靠调节比例增益 $K$ 根本不可能同时满足 $e_{ss} \le 0.1$ 和 $\sigma\% \le 5\%$，必须引入串联超前/滞后校正或前馈复合控制！（若将斜坡输入改为 $r(t) = 0.2t$，则 $K \ge 2$，允许区间为 $2 \le K \le 5.25$。）

2. **当 $K = 10$ 时的频域裕度**：
   $G(j\omega) = \dfrac{10}{j\omega(j0.1\omega + 1)}$。令精确模长 $\dfrac{10}{\omega_c\sqrt{0.01\omega_c^2 + 1}} = 1 \implies 0.01\omega_c^4 + \omega_c^2 - 100 = 0$，解得 $\omega_c^2 = \dfrac{-1 + \sqrt{5}}{0.02} \approx 61.80 \implies \omega_c \approx 7.86\text{ rad/s}$（若按渐近折线则在转折频率 $10$ 处恰有 $L(10) = 20\lg(10/10) = 0\text{ dB} \implies \omega_{c,\text{asym}} = 10\text{ rad/s}$）。

   - 精确相稳定裕度：$\gamma = 180^\circ - 90^\circ - \arctan(0.786) \approx 90^\circ - 38.17^\circ = 51.83^\circ$（渐近近似为 $90^\circ - \arctan 1 = 45^\circ$）；
   - 模稳定裕度：因 $\varphi(\omega) = -90^\circ - \arctan(0.1\omega) > -180^\circ$ 永不穿 $-180^\circ$ 线，故 **$h = +\infty$**。

**易错提醒**：在考场上如果题目没写“用渐近曲线求 $\omega_c$”，像这种一阶加积分的简单二次方程 $\omega_c^2$，最好把精确解 $\omega_c \approx 7.86\text{ rad/s}$ 算出来，或者精确值与渐近值同时写上，万无一失！

</details>

**思考与小练 3**（现代控制 Ackermann 公式 + 对偶观测器双杀演练）：已知非标准型二阶系统 $\dot{x} = \begin{bmatrix} 1 & 2 \\ 0 & -1 \end{bmatrix}x + \begin{bmatrix} 1 \\ 1 \end{bmatrix}u,\ y = \begin{bmatrix} 1 & 0 \end{bmatrix}x$。(1) 分别用直接待定系数法和 Ackermann 公式求状态反馈增益 $k$，使闭环极点配置在 $\{-2,\ -3\}$；(2) 求全维观测器增益 $H$，使观测器极点配置在 $\{-6,\ -6\}$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：这个 $A$ 是上三角阵，$b = [1, 1]^T$ 不是标准 $[0, 1]^T$，正好拿来练熟直接待定法与 Ackermann 公式的交叉互验！

**完整解答**：

1. **状态反馈极点配置到 $\{-2,\ -3\}$（期望多项式 $\alpha^*(s) = (s+2)(s+3) = s^2 + 5s + 6$）**：
   - **方法一（直接待定系数法）**：设 $k = [k_1,\ k_2]$，则

     $$
     A - bk = \begin{bmatrix} 1 - k_1 & 2 - k_2 \\ -k_1 & -1 - k_2 \end{bmatrix}
     $$

     展开特征多项式：

     $$
     \begin{aligned}
     \det(sI - A + bk) &= \begin{vmatrix} s - 1 + k_1 & k_2 - 2 \\ k_1 & s + 1 + k_2 \end{vmatrix} \\
     &= (s - 1 + k_1)(s + 1 + k_2) - k_1(k_2 - 2) \\
     &= s^2 + (k_1 + k_2)s + (k_1 k_2 + k_1 - k_2 - 1 - k_1 k_2 + 2k_1) \\
     &= s^2 + (k_1 + k_2)s + (3k_1 - k_2 - 1)
     \end{aligned}
     $$

     （看到了吗？非线性交叉项 $k_1 k_2$ 永远必然完美抵消！如果算出来没抵消，说明你行列式乘错了！）比对 $s^2 + 5s + 6$：

     $$
     \begin{cases}
     k_1 + k_2 = 5 \\
     3k_1 - k_2 - 1 = 6 \implies 3k_1 - k_2 = 7
     \end{cases}
     \quad \Longrightarrow \quad k_1 = 3,\ k_2 = 2, \qquad k = \begin{bmatrix} 3 & 2 \end{bmatrix}
     $$

   - **方法二（Ackermann 公式核对）**：
     $S = [b,\ Ab] = \begin{bmatrix} 1 & 3 \\ 1 & -1 \end{bmatrix},\ \det S = -4$，故 $S^{-1} = -\dfrac{1}{4}\begin{bmatrix} -1 & -3 \\ -1 & 1 \end{bmatrix} = \begin{bmatrix} 0.25 & 0.75 \\ 0.25 & -0.25 \end{bmatrix}$，末行 $[0,\ 1]S^{-1} = [0.25,\ -0.25]$。
     又 $A^2 = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} = I$！故 $\alpha^*(A) = A^2 + 5A + 6I = 7I + 5A = \begin{bmatrix} 12 & 10 \\ 0 & 2 \end{bmatrix}$。
     相乘得 $k = [0.25,\ -0.25]\begin{bmatrix} 12 & 10 \\ 0 & 2 \end{bmatrix} = [3,\ 2.5 - 0.5] = \begin{bmatrix} 3 & 2 \end{bmatrix}$！分毫不差！

2. **全维状态观测器极点配置到 $\{-6,\ -6\}$（期望多项式 $s^2 + 12s + 36$）**：
   $V = \begin{bmatrix} c \\ cA \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 1 & 2 \end{bmatrix},\ \det V = 2 \ne 0$，完全可观。设 $H = \begin{bmatrix} h_1 \\ h_2 \end{bmatrix}$，因 $c = [1,\ 0]$，$Hc = \begin{bmatrix} h_1 & 0 \\ h_2 & 0 \end{bmatrix}$ 只有第 1 列非零：

   $$
   A - Hc = \begin{bmatrix} 1 - h_1 & 2 \\ -h_2 & -1 \end{bmatrix} \implies \det(sI - A + Hc) = \begin{vmatrix} s - 1 + h_1 & -2 \\ h_2 & s + 1 \end{vmatrix} = s^2 + h_1 s + (h_1 + 2h_2 - 1)
   $$

   比对 $s^2 + 12s + 36$：

   $$
   h_1 = 12, \qquad 12 + 2h_2 - 1 = 36 \implies 2h_2 = 25 \implies h_2 = 12.5, \qquad H = \begin{bmatrix} 12 \\ 12.5 \end{bmatrix}
   $$

**易错提醒**：算 $\det(sI - A + bk)$ 时记住一个铁律发现场防错奇效：**状态反馈特征多项式的系数关于 $k_1, \dots, k_n$ 永远是严格一次线性的，任何二次乘积项 $k_i k_j$ 展开后必定一正一负全部消光**！要是没消光，当场回头查正负号！

</details>

**思考与小练 4**（压轴证明自测：可镇定与 PBH 判据 + 传递函数矩阵不变性）：已知单输入线性定常系统 $\dot{x} = Ax + bu$ 不完全可控，可控性矩阵秩为 $\operatorname{rank} S = n_1 < n$。试利用可控性结构分解严格证明：存在状态反馈 $u = -kx$ 使闭环系统 $\dot{x} = (A - bk)x$ 渐近稳定的充分必要条件是，对 $A$ 的所有实部非负的特征值 $\lambda_i$（$\operatorname{Re}\lambda_i \ge 0$），均有 $\operatorname{rank}[\lambda_i I - A \;\; b] = n$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：把 2025 秋简答第 5 题的结论升级成严谨证明！用非奇异变换 $\hat{x} = Px$ 做可控性分解，一边连闭环特征多项式 $\det(sI - A_c + b_c k_c)\det(sI - A_{\bar{c}})$，另一边连 PBH 矩阵乘可逆阵秩不变，两头一碰直接贯通！

**完整解答**：

**证明**：

1. **作可控性结构分解**：
   因为 $\operatorname{rank} S = n_1 < n$，存在 $n \times n$ 可逆矩阵 $P$，令 $\hat{x} = Px$，将系统化为可控分解标准型：

   $$
   \hat{A} = P A P^{-1} = \begin{bmatrix} A_c & A_{12} \\ 0 & A_{\bar{c}} \end{bmatrix}, \qquad \hat{b} = P b = \begin{bmatrix} b_c \\ 0 \end{bmatrix}
   $$

   其中 $n_1$ 维子系统 $(A_c, b_c)$ 完全可控。记变换后的反馈增益为 $\hat{k} = k P^{-1} = \begin{bmatrix} k_c & k_{\bar{c}} \end{bmatrix}$，则闭环特征多项式为：

   $$
   \det(sI - A + bk) = \det(sI - \hat{A} + \hat{b}\hat{k}) = \det\begin{bmatrix} sI_{n_1} - (A_c - b_c k_c) & -A_{12} + b_c k_{\bar{c}} \\ 0 & sI_{n - n_1} - A_{\bar{c}} \end{bmatrix} = \det(sI_{n_1} - A_c + b_c k_c)\det(sI_{n-n_1} - A_{\bar{c}})
   $$

   由于 $(A_c, b_c)$ 完全可控，$\sigma(A_c - b_c k_c)$ 可任意配置到左半开平面；而 $\sigma(A_{\bar{c}})$ 与 $k$ 无关。因此，存在 $k$ 使闭环系统渐近稳定 **$\iff A_{\bar{c}}$ 的全部特征值实部均严格小于 $0$（即 $A_{\bar{c}}$ 不含任何 $\operatorname{Re}\lambda \ge 0$ 的特征值）**。

2. **与 PBH 秩条件建立等价桥接**：
   对任意复数 $\lambda$，利用分块乘积保持矩阵秩不变：

   $$
   \operatorname{rank}\begin{bmatrix} \lambda I - A & b \end{bmatrix} = \operatorname{rank}\left( P \begin{bmatrix} \lambda I - A & b \end{bmatrix} \begin{bmatrix} P^{-1} & 0 \\ 0 & 1 \end{bmatrix} \right) = \operatorname{rank}\begin{bmatrix} \lambda I_{n_1} - A_c & -A_{12} & b_c \\ 0 & \lambda I_{n-n_1} - A_{\bar{c}} & 0 \end{bmatrix}
   $$

   重排列顺序为 $\begin{bmatrix} \lambda I_{n_1} - A_c & b_c & -A_{12} \\ 0 & 0 & \lambda I_{n-n_1} - A_{\bar{c}} \end{bmatrix}$。因为 $(A_c, b_c)$ 完全可控，由可控系统的 PBH 判据，左上角 $n_1 \times (n_1 + 1)$ 块 $[\lambda I_{n_1} - A_c \;\; b_c]$ 对一切 $\lambda \in \mathbb{C}$ 均**行满秩（秩恒为 $n_1$）**！
   因此，整个 $n \times (n+1)$ 矩阵行满秩（等于 $n$）**当且仅当右下角块 $(\lambda I_{n-n_1} - A_{\bar{c}})$ 满秩 $n - n_1$，即 $\lambda \notin \sigma(A_{\bar{c}})$**！
   从而：“$A_{\bar{c}}$ 不含任何 $\operatorname{Re}\lambda \ge 0$ 的特征值” $\iff$ “对所有满足 $\operatorname{Re}\lambda_i \ge 0$ 的特征值 $\lambda_i \in \sigma(A)$，均有 $\lambda_i \notin \sigma(A_{\bar{c}})$，即 $\operatorname{rank}[\lambda_i I - A \;\; b] = n$”。证毕！

**易错提醒**：注意证明第 2 步里把 $b_c$ 和 $-A_{12}$ 两列交换位置凑成块上三角、利用 $[\lambda I - A_c,\ b_c]$ 行满秩消去右上角耦合块 $-A_{12}$ 的技巧，是现代控制所有分解证明的万能钥匙！

</details>
