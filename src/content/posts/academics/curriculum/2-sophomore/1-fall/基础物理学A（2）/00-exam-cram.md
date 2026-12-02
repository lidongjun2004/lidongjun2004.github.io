---
title: "速成 · 基础物理学 A（2）"
description: "一文贯通北航《基础物理学A2》四大模块（热学、振动与机械波、波动光学、量子物理）：跨章咬合主线、必背公式与半波损失/缺级判据总表、压轴大题标准步骤与综合自测。"
date: 2026-08-27
updated: 2026-12-02
tags: ["速成"]
---

北航《基础物理学A2》一学期横跨**热学、机械振动与机械波、波动光学、近代量子物理**四大板块（期末统考占比 $65\% \sim 70\%$，标准题型为 10 道选择 30 分 + 10 道填空 30 分 + 4 道计算大题 40 分）。东西看似庞杂，其实从头到尾只反复干了三件事：

1. **大量粒子的统计平均与状态记账**（第 1～7 讲）：微观分子碰壁与自由度均分定出状态量（$p, T, U$），宏观路径积分算过程量（$A, Q$），可逆路径积分算态函数熵变（$\Delta S$）；
2. **相量与光程差的线性叠加**（第 8～15 讲）：不管是两列声波、薄膜上下表面反射光、单缝半波带还是万条光栅刻痕，全都是把几何路程、折射率光程 $nr$ 与反射半波损失 $\frac{\lambda}{2}$ 折算成**总相位差 $\Delta\varphi$**，再看是 $2k\pi$ 相长还是 $(2k+1)\pi$ 相消；
3. **驻波边界条件筛选离散量子态**（第 16～20 讲）：正如两端栓死的琴弦只允许 $L = n\frac{\lambda}{2}$ 的驻波，圆轨道闭合驻波 $2\pi r = n\lambda$ 和无限深势阱连续性边界 $\psi(0)=\psi(a)=0$ 自然筛选出了离散的原子能级与四个量子数。

考前冲刺按下面四大模块的“**核心公式矩阵 + 易错判据生死关 + 大题四步套路**”逐块过筛，最后亲手做完末尾 4 道跨章节真题级压轴自测，整张试卷就没有盲区了。

---

## 模块一：热学（气体动理论 + 热力学定律）

### 1. 微观动理论核心公式与高频陷阱对照表

状态方程双形式：**$pV = \nu RT = \frac{M}{M_{\mathrm{mol}}}RT$**（注意 $M_{\mathrm{mol}}$ 化为 $\mathrm{kg/mol}$，$T$ 必用开尔文 $\mathrm{K}$！）与 **$p = nkT$**（$R = N_{\mathrm{A}} k \approx 8.314\,\mathrm{J/(mol\cdot K)}$，$k \approx 1.38\times 10^{-23}\,\mathrm{J/K}$）。微观压强公式：**$p = \frac{1}{3}nm\overline{v^2} = \frac{1}{3}\rho\overline{v^2} = \frac{2}{3}n\overline{\varepsilon_t}$**。

| 极易混淆的物理量 | 精确公式 | 等价宏观形式 ($p, V$) | 核心陷阱提示（2022/2024 真题考点） |
| --- | --- | --- | --- |
| **单分子平均平动动能** $\overline{\varepsilon_t}$ | $\frac{3}{2}kT$ | $\frac{3m}{2M}pV = \frac{3pV}{2N}$ | **与自由度 $i$、分子种类完全无关**！只看 $T$ |
| **平动动能最概然值** $\varepsilon_p$ | $\frac{1}{2}kT$ | $\frac{m}{2M}pV$ | 由 $f(\varepsilon)\,\mathrm{d}\varepsilon = \frac{2}{\sqrt{\pi}}(kT)^{-3/2}\sqrt{\varepsilon}e^{-\varepsilon/kT}\mathrm{d}\varepsilon$ 导出，**$\varepsilon_p \neq \frac{1}{2}mv_p^2$**！ |
| **单分子平均总热运动能量** $\overline{\varepsilon}$ | $\frac{i}{2}kT$ | $\frac{i m}{2M}pV$ | $i = t + r + 2s$：刚性单原子 **$3$**、双原子 **$5$**、非线性多原子 **$6$** |
| **$\nu\,\mathrm{mol}$ 理想气体总内能** $U$ | $\nu\frac{i}{2}RT = \nu C_{V,m}T$ | $\frac{i}{2}pV$ | 态函数！**任何过程**只要温差为 $\Delta T$，恒有 $\Delta U = \nu C_{V,m}\Delta T$ |

- **麦克斯韦速率分布与三种特征速率**：$f(v) = 4\pi\left(\frac{m}{2\pi kT}\right)^{3/2} e^{-\frac{mv^2}{2kT}} v^2$，归一化 $\int_0^\infty f(v)\,\mathrm{d}v = 1$（升温或分子量减小，曲线**峰右移、变矮胖**，曲线下总面积恒为 $1$）：

$$
v_p = \sqrt{\frac{2RT}{M_{\mathrm{mol}}}} < \bar{v} = \sqrt{\frac{8RT}{\pi M_{\mathrm{mol}}}} < v_{\mathrm{rms}} = \sqrt{\frac{3RT}{M_{\mathrm{mol}}}} \qquad (\text{系数比 } 1.41 : 1.60 : 1.73)
$$

- **玻尔兹曼分布与等温气压公式**：$n(z) = n_0 e^{-\frac{\varepsilon_p}{kT}}$，重力场中 $p(z) = p_0 e^{-\frac{mgz}{kT}} = p_0 e^{-\frac{M_{\mathrm{mol}} g z}{RT}}$。
- **平均碰撞频率与平均自由程**：$\bar{Z} = \sqrt{2}\pi d^2 \bar{v} n$，**$\bar{\lambda} = \frac{\bar{v}}{\bar{Z}} = \frac{1}{\sqrt{2}\pi d^2 n} = \frac{kT}{\sqrt{2}\pi d^2 p}$**。
  - 判变化铁律：定量封闭气体**等体升温**时 $n = N/V$ 不变，故 **$\bar{\lambda}$ 不变**、$\bar{Z} \propto \sqrt{T}$ 增大；**等温加压**一倍时 $n$ 翻倍，$\bar{\lambda}$ 减半、$\bar{Z}$ 翻倍！常压下黏度 $\eta$、热导率 $\kappa$ 与压强 $p$ 无关，扩散系数 $D \propto 1/p$。

### 2. 热力学第一定律、多方过程、循环与熵变总表

统一记账符号：**$Q = \Delta U + A$**（$Q>0$ 系统吸热，$A = \int_{V_1}^{V_2} p\,\mathrm{d}V > 0$ 系统膨胀对外做正功）；迈耶公式 $C_{p,m} - C_{V,m} = R$，比热容比 $\gamma = \frac{C_{p,m}}{C_{V,m}} = 1 + \frac{2}{i}$（反解 $C_{V,m} = \frac{R}{\gamma - 1}$）。

| 准静态过程 | 过程方程 | 对外做功 $A$ | 吸收热量 $Q = \Delta U + A$ | 摩尔热容 $C_m$ |
| --- | --- | --- | --- | --- |
| **等体过程** | $p / T = C$ | $0$ | $\nu C_{V,m}(T_2 - T_1) = \frac{i}{2}V\Delta p$ | $C_{V,m} = \frac{i}{2}R$ |
| **等压过程** | $V / T = C$ | $p(V_2 - V_1) = \nu R\Delta T$ | $\nu C_{p,m}(T_2 - T_1) = \Delta H$ | $C_{p,m} = \frac{i+2}{2}R$ |
| **等温过程** | $pV = C$ | $\nu RT\ln\frac{V_2}{V_1} = \nu RT\ln\frac{p_1}{p_2}$ | $A$（因 $\Delta U = 0$） | $\infty$ |
| **可逆绝热** | $pV^\gamma = C_1,\ TV^{\gamma-1} = C_2$ | $-\Delta U = \frac{p_1 V_1 - p_2 V_2}{\gamma - 1}$ | $0$（等熵 $\Delta S = 0$） | $0$ |
| **多方过程** | $pV^n = C$（$n\neq 1$） | $\frac{p_1 V_1 - p_2 V_2}{n - 1} = \frac{\nu R(T_1 - T_2)}{n - 1}$ | $\nu C_n (T_2 - T_1)$ | **$C_n = C_{V,m} + \frac{R}{1 - n}$** |

- **循环大题四步套路**：循环一周 $\Delta U = 0$，顺时针热机净功 $A_{\text{净}} = Q_{\text{吸}} - \lvert Q_{\text{放}}\rvert > 0$（环路围成面积），效率 **$\eta = \frac{A_{\text{净}}}{Q_{\text{吸}}} = 1 - \frac{\lvert Q_{\text{放}}\rvert}{Q_{\text{吸}}}$**（**严查只把 $Q>0$ 的段加进分母 $Q_{\text{吸}}$，遇右下方斜直线检查 $\delta Q = 0$ 中途变号点！**）；逆时针制冷机致冷系数 **$e = \frac{Q_2}{\lvert A_{\text{净}}\rvert} = \frac{Q_2}{Q_1 - Q_2}$**（可大于 $1$）；**卡诺极限**：$\eta_C = 1 - \frac{T_2}{T_1}$，$e_C = \frac{T_2}{T_1 - T_2}$。
- **热力学第二定律与理想气体熵变三公式**：熵 $S$ 是**态函数**！即使遇到不可逆过程（如向真空绝热自由膨胀、有限温差传热），**严禁代真实不可逆 $\delta Q$，直接由初末平衡态套可逆路径导出的万能熵变公式**：

$$
\Delta S = \nu C_{V,m}\ln\frac{T_2}{T_1} + \nu R\ln\frac{V_2}{V_1} = \nu C_{p,m}\ln\frac{T_2}{T_1} - \nu R\ln\frac{p_2}{p_1} = \nu C_{V,m}\ln\frac{p_2}{p_1} + \nu C_{p,m}\ln\frac{V_2}{V_1}
$$

孤立系统熵增原理 $\Delta S_{\text{孤立}} \ge 0$；玻尔兹曼微观统计熵 $S = k\ln\Omega$（自由膨胀至 $2V_0$ 时 $\Omega_2/\Omega_1 = 2^N \implies \Delta S = \nu R\ln 2 > 0$）。

---

## 模块二：机械振动与机械波

### 1. 简谐振动与旋转矢量秒读盘

- **动力学判据与求周期模板**：列牛二或转动定律化为标准式 **$\ddot{q} + \omega^2 q = 0$**，读出 $\omega$ 得 $T = \frac{2\pi}{\omega}$（弹簧振子 $\sqrt{k/m}$、单摆 $\sqrt{g/l}$、扭摆 $\sqrt{D/J_0}$、复摆 $\sqrt{mgd/J}$）。
- **运动学与旋转矢量法**：$x = A\cos(\omega t + \varphi_0)$，$v = -\omega A\sin(\omega t + \varphi_0)$（最大速率 $v_m = \omega A$），$a = -\omega^2 x$（最大加速度 $a_m = \omega^2 A$）。已知初值 $(x_0, v_0)$ 时 $A = \sqrt{x_0^2 + (v_0/\omega)^2}$；画**逆时针旋转矢量圆**秒判象限与时间 $\Delta t = \frac{\Delta\varphi}{\omega}$：
  - **上半圆（一、二象限，$\varphi \in (0, \pi)$）$\iff v < 0$**（特别地，$x=0, v=-v_m \implies \varphi = +\frac{\pi}{2}$）；
  - **下半圆（三、四象限，$\varphi \in (-\pi, 0)$）$\iff v > 0$**（特别地，$x=0, v=+v_m \implies \varphi = -\frac{\pi}{2}$）。
- **振动合成、拍与共振**：同向同频合振幅 $A = \sqrt{A_1^2 + A_2^2 + 2A_1 A_2\cos(\varphi_2 - \varphi_1)}$（先将 $\sin$ 统一化为 $\cos$：$\sin\alpha = \cos(\alpha - \frac{\pi}{2})$！）；同向近频**拍频 $\nu_{\text{拍}} = \lvert\nu_2 - \nu_1\rvert$**；正交李萨如图形频率比 $\frac{\nu_y}{\nu_x} = \frac{N_{\text{水平边切点}}}{N_{\text{竖直边切点}}}$；受迫稳态频率等于策动力频率 $\omega$，位移共振 $\omega_r = \sqrt{\omega_0^2 - 2\beta^2}$，速度（能量）共振 $\omega = \omega_0$。

### 2. 行波、干涉、驻波半波损失与多普勒效应

- **平面简谐行波方程**（已知参考点 $x = x_0$ 处振动为 $y(x_0, t) = A\cos(\omega t + \phi)$，波速 $u = \lambda\nu = \omega/k$）：

$$
y(x, t) = A\cos\left[\omega\left(t \mp \frac{x - x_0}{u}\right) + \phi\right] \qquad (\text{沿 } +x \text{ 传播取 } -,\ \text{沿 } -x \text{ 传播取 } +)
$$

已知 $t = t_0$ 波形图求初相：顺波速微平移波形（或用 $v_y = \mp u\frac{\partial y}{\partial x}$）定出 $v_y$ 正负，用旋转矢量读出 $\omega t_0 + \varphi_0$ 再减掉 $\omega t_0$！

- **行波 vs 驻波 vs 孤立振子能量对比**：
  - **孤立弹簧振子**：$E_k$ 与 $E_p$ 异相互补，总机械能 $E = \frac{1}{2}kA^2$ 守恒；
  - **平面行波微元**：**$\mathrm{d}E_k = \mathrm{d}E_p$ 时刻同相相等**！在平衡位置 $y=0$ 处两者同时最大，在波峰波谷处同时为零！平均能量密度 $\bar{w} = \frac{1}{2}\rho\omega^2 A^2$，波强 **$I = \bar{w} u$**，一个波长管段内总能量 $W = \bar{w} S\lambda = \frac{SI}{\nu}$；
  - **驻波 $y = 2A\cos(kx)\cos(\omega t)$**：相邻两波节（或两波腹）间距 **$\frac{\lambda}{2}$**，波节到相邻波腹间距 **$\frac{\lambda}{4}$**；同一波节段内各点同相，波节两侧反相；无净能流传播。
- **两相干波源总相位差**：$\Delta\varphi = (\varphi_{20} - \varphi_{10}) - \frac{2\pi}{\lambda}(r_2 - r_1)$（切记带波源初相差！）。
- **反射波方程三步折叠模板**（入射波在 $x = x_R$ 处反射）：① 代 $x = x_R$ 得 $y_{\text{入}}(x_R, t)$；② 若波疏到波密（固定端）**有半波损失**，加 $\pi$ 相位（或添负号）得反射面源振动 $y_{\text{反}}(x_R, t) = -y_{\text{入}}(x_R, t)$（波密到波疏无半波损失不反号）；③ 相位减去离开反射面的延迟 $k\lvert x - x_R\rvert$，最后验算 $x = x_R$ 处 $y_{\text{入}} + y_{\text{反}} = 0$（波节）！
- **多普勒效应**：**$\nu' = \nu_0 \frac{u \pm v_O}{u \mp v_S}$**（观察者 $v_O$ 在上、波源 $v_S$ 在下；靠近让 $\nu'$ 变大取上 $+$ 下 $-$，远离让 $\nu'$ 变小取上 $-$ 下 $+$；反射回波拆成“发”和“收”两步连乘！）。

---

## 模块三：波动光学（干涉 + 衍射 + 偏振）

### 1. 干涉与衍射核心公式及判据总表

光程 $L = nr$（插厚 $e$、折射率 $n$ 薄片单次穿过光程增 $(n-1)e$，迈克耳孙往返穿过两次增 $2(n-1)e$），相位差 $\Delta\varphi = \frac{2\pi}{\lambda_0}\delta$；相干长度 $L_c = \frac{\lambda^2}{\Delta\lambda}$。

| 光学装置 | 核心光程差 / 位置判据公式 | 条纹间距 / 移动 / 极易丢分边界 |
| --- | --- | --- |
| **杨氏双缝** | $\delta = d\sin\theta \approx d\frac{x}{D}$；明 $k\lambda$，暗 $(2k-1)\frac{\lambda}{2}$ | 间距 $\Delta x = \frac{D}{d}\lambda$；一缝盖薄片条纹**向加片侧移** $N = \frac{(n-1)e}{\lambda}$ 条 |
| **洛埃镜反射** | 空气掠射玻璃反射有 $\frac{\lambda}{2}$ 半波损失 | 镜面接触边缘（几何程差 $0$）为**暗纹**；双缝改中垂镜原明变暗 |
| **均匀薄膜反射** | $\delta = 2n_2 e\cos r_2 + \left(\frac{\lambda}{2}\text{ 或 }0\right)$ | **$n_1 < n_2 < n_3$ 或 $n_1 > n_2 > n_3$（阶梯）不加 $\frac{\lambda}{2}$**；**夹心必加 $\frac{\lambda}{2}$**！增透膜 $e_{\min} = \frac{\lambda}{4n_2}$ |
| **空气劈尖** | $\delta = 2n_2 e + \frac{\lambda}{2}$（棱边 $e=0$ 为暗纹） | 相邻明（暗）纹厚度差恒为 **$\Delta e = \frac{\lambda}{2n_2}$**，间距 $l = \frac{\lambda}{2n_2\theta}$；条纹向棱边弯说明工件**凹** |
| **牛顿环** | $e = \frac{r^2}{2R}$；暗环 **$r_k = \sqrt{kR\lambda}$**（$k=1,2,\dots$） | 中心为暗斑（$k=0$），内疏外密；上提透镜空气增厚，同级圆环**向圆心内缩**！ |
| **迈克耳孙干涉仪** | 等倾 $\delta = 2d\cos i$（**无半波损失**！） | 中心级次最高（向外每圈级次**减 $1$**！）；吞吐 $N$ 环对应动镜移 **$\Delta d = N\frac{\lambda}{2}$**（$d\downarrow$ 缩入，$d\uparrow$ 冒出） |
| **夫琅禾费单缝** | **暗纹** $a\sin\theta = \pm k\lambda$（$k=1,2,\dots$） | **中央明纹宽 $\Delta x_0 = \frac{2f\lambda}{a}$ 是其他明纹的 $2$ 倍**！单缝上下平移条纹不动 |
| **圆孔瑞利判据** | 最小分辨角 **$\theta_R = 1.22\frac{\lambda}{D}$** | 分辨本领 $R = \frac{1}{\theta_R} = \frac{D}{1.22\lambda}$（$D$ 为圆孔直径，勿漏系数 **$1.22$**！） |
| **衍射光栅** | $(a+b)(\sin\theta \pm \sin\phi) = k\lambda$（正入射 $\phi=0$） | **缺级条件 $k = \frac{a+b}{a}k'$**（$a=b$ 偶级全缺！）；算可见条数：$\lvert\sin\theta\rvert < 1$ 取整 $\to$ 删缺级 $\to$ 含 $k=0$ |
| **X 射线布拉格** | **$2d\sin\vartheta = k\lambda$**（$k=1,2,\dots$） | **$\vartheta$ 是入射线与晶面的掠射角**（不是与法线的入射角）！ |

### 2. 偏振与双折射波片速查

- **马吕斯定律**：自然光（或圆偏振光）过首块偏振片光强恒减半 **$I_1 = \frac{1}{2}I_0$**；线偏振光过夹角 $\alpha$ 检偏器 **$I_2 = I_1 \cos^2\alpha$**；两正交偏振片中间插转角 $\theta$ 偏振片，自然光透射光强为 $\frac{1}{8}I_0\sin^2(2\theta)$。
- **布儒斯特定律**：**$\tan i_0 = \frac{n_2}{n_1} \iff i_0 + \gamma_0 = 90^\circ$**（反射光线与折射光线垂直！）。此时反射光为**振动严格垂直于入射面（圆点“·”）的完全线偏振光**，折射光为部分偏振光；平行平板玻璃上表面满足布儒斯特角时下表面自动也满足布儒斯特角。
- **单轴晶体双折射与波片**：o 光子波为**球面**（振动垂直主平面画**圆点“·”**），e 光子波为**旋转椭球面**（振动平行主平面画**短线“—”**，与圆在**光轴两端相切**；**方解石是负晶体 $n_e < n_o \implies v_e > v_o$，椭圆在圆外面**！）。晶片光程差 $\delta = \lvert n_o - n_e\rvert d$：**$\lambda/4$ 波片**（最小厚 $\frac{\lambda_0}{4\lvert n_o - n_e\rvert}$，相差 $\pm\frac{\pi}{2}$，线偏振成 $45^\circ$ 变圆偏振）；**$\lambda/2$ 波片**（相差 $\pi$，线偏振与光轴夹 $\alpha$ 出射仍为线偏振但**转过 $2\alpha$ 角**）。

---

## 模块四：量子物理（早期量子论 + 量子力学初步）

### 1. 考场速算常数与前期量子论四模型

速算锚点：**$hc \approx 1240\,\mathrm{eV\cdot nm}$**，$1\,\mathrm{eV} = 1.602\times 10^{-19}\,\mathrm{J}$，电子静能 $m_e c^2 \approx 0.511\,\mathrm{MeV}$，电子康普顿波长 **$\lambda_C = \frac{h}{m_e c} \approx 0.00243\,\mathrm{nm}$**，低速加速电子波长 **$\lambda \approx \frac{1.226}{\sqrt{U(\mathrm{V})}}\,\mathrm{nm}$**。

1. **黑体辐射与普朗克量子**：斯特藩-玻尔兹曼总辐出度 **$M_B(T) = \sigma T^4$**（平行黑体隔热板稳态净流相等 $T_1^4 - T_2^4 = T_2^4 - T_3^4 = \dots$）；维恩峰值位移 **$\lambda_m T = b \approx 2.898\times 10^{-3}\,\mathrm{m\cdot K}$**；普朗克能量子 $\varepsilon_n = nh\nu$。
2. **爱因斯坦光电效应**：**$h\nu = \frac{hc}{\lambda} = A + \frac{1}{2}m_e v_m^2 = A + e U_a$**。红限 $\nu_0 = \frac{A}{h}$；$U_a = \frac{h}{e}\nu - \frac{A}{e}$ 斜率恒为普适常量 **$\frac{h}{e}$**；同光强不同频率比饱和电流时，记得数光子颗数 $N_{\text{光子}} = \frac{I\lambda}{hc}$！
3. **康普顿散射**：**$\Delta\lambda = \lambda - \lambda_0 = \frac{h}{m_0 c}(1 - \cos\vartheta) = 2\lambda_C \sin^2\frac{\vartheta}{2}$**，反冲电子动能 $E_k = h\nu_0 - h\nu = \frac{hc\,\Delta\lambda}{\lambda_0(\lambda_0 + \Delta\lambda)}$（内层紧束缚电子散射给出 $\lambda_0$ 不变成分）。
4. **玻尔氢原子**：角动量 $L = n\hbar$，轨道半径 $r_n = n^2 r_1$（$r_1 \approx 0.0529\,\mathrm{nm}$），能级 **$E_n = -\frac{13.6\,\mathrm{eV}}{n^2}$**（基态电离能 $13.6\,\mathrm{eV}$ 对应极限波长 $91.2\,\mathrm{nm}$；第一激发态是 **$n=2$**，$E_2 = -3.40\,\mathrm{eV}$，第一激发能 $10.2\,\mathrm{eV}$；一群处于 $n$ 态的氢原子最多发 $\mathrm{C}_n^2 = \frac{n(n-1)}{2}$ 条谱线；光子激发要求严格等于能级差，电子碰撞激发只需动能 $\ge$ 能级差）。

### 2. 波动力学核心：德布罗意波、不确定关系、势阱与四个量子数

- **德布罗意波长**：$\lambda = \frac{h}{p}$（低速 $p = \sqrt{2m_0 E_k}$；高速相对论 $p = \frac{m_0 v}{\sqrt{1 - v^2/c^2}} = \frac{1}{c}\sqrt{E_k(E_k + 2m_0 c^2)}$）。
- **海森堡不确定关系**：**$\Delta x \cdot \Delta p_x \ge \frac{\hbar}{2}$**，**$\Delta E \cdot \Delta t \ge \frac{\hbar}{2}$**（能级自然宽度与寿命 $\Delta E = \frac{hc\,\Delta\lambda}{\lambda^2} \approx \frac{\hbar}{\tau}$ 或 $\frac{h}{\tau}$）。
- **波函数与定态薛定谔方程**：标准条件（单值、有限、连续），归一化 **$\int_{-\infty}^{+\infty}\lvert\psi(x)\rvert^2\,\mathrm{d}x = 1$**，区间概率 $P = \int_{x_1}^{x_2}\lvert\psi(x)\rvert^2\,\mathrm{d}x$（**务必先平方再积分**！）；一维定态方程 $\frac{\mathrm{d}^2\psi}{\mathrm{d}x^2} + \frac{2m}{\hbar^2}[E - U(x)]\psi = 0$。
- **一维无限深方势阱（$0 < x < a$）**：

$$
E_n = \frac{n^2 h^2}{8 m a^2} = n^2 E_1, \qquad \psi_n(x) = \sqrt{\frac{2}{a}}\sin\left(\frac{n\pi x}{a}\right) \qquad (n = 1, 2, 3, \dots)
$$

第 $n$ 定态有 **$n$ 个概率最大点** $x = \frac{(2k-1)a}{2n}$ 和 **$n - 1$ 个内部零概率节点** $x = \frac{k}{n}a$！（若题给对称区间 $[-a, a]$，全宽为 $2a$，注意换分母与奇偶正余弦！）势垒隧穿概率 $T \propto \exp\left[-\frac{2}{\hbar}\sqrt{2m(U_0 - E)}\,a\right]$。

- **原子中电子的四个量子数与泡利排布**：
  - $n = 1, 2, 3, \dots$；
  - $l = 0, 1, \dots, n - 1$（共 $n$ 个值），轨道角动量大小 **$L = \sqrt{l(l+1)}\,\hbar$**；
  - $m_l = 0, \pm 1, \dots, \pm l$（共 $2l+1$ 个值），外磁场投影 **$L_z = m_l \hbar$**；
  - $m_s = \pm\frac{1}{2}$（共 $2$ 个值），自旋投影 **$S_z = \pm\frac{1}{2}\hbar$**（自旋大小 $S = \frac{\sqrt{3}}{2}\hbar$）。
  - 泡利不相容原理：亚层 $(n, l)$ 最多容 **$2(2l+1)$** 个电子，主壳层 $n$ 最多容 **$2n^2$** 个电子。

---

## 考前压轴串联实战自测（4 道综合母题）

**综合自测 1（热学全链路：多方过程 + 循环热机效率 + 熵变）**：$1\,\mathrm{mol}$ 刚性双原子理想气体经历顺时针循环 $1 \to 2 \to 3 \to 1$：初态 $1(p_0, V_0, T_0)$ 经**等体升压**到状态 $2(4p_0, V_0)$；再经满足 $\frac{\delta A}{\delta Q} = -2$ 的准静态膨胀过程到达状态 $3(p_0, V_3)$；最后经**等压压缩**回到初态 $1(p_0, V_0)$。求：（1）$2 \to 3$ 过程的多方过程方程及体积 $V_3$；（2）该循环的热机效率 $\eta$；（3）从状态 $2$ 到状态 $3$ 气体的熵变 $\Delta S_{23}$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：刚性双原子 $i = 5$，$C_{V,m} = \frac{5}{2}R$，$C_{p,m} = \frac{7}{2}R$。第（1）问由 $\delta Q = -\frac{1}{2}\delta A$ 代入第一定律秒解多方指数 $n$；第（2）问看清膨胀段 $2 \to 3$ 中 $\delta A > 0$ 而 $\frac{\delta A}{\delta Q} = -2 < 0$，说明 **$2 \to 3$ 竟然全程都在放热（$\delta Q < 0$）**，分母 $Q_{\text{吸}}$ 只有 $1 \to 2$ 一段！

**完整解答**：（1）在 $2 \to 3$ 过程中，由 $\delta Q = -\frac{1}{2}\delta A = -\frac{1}{2}p\,\mathrm{d}V$ 代入 $\mathrm{d}U = \delta Q - \delta A$：

$$
\frac{5}{2}R\,\mathrm{d}T = -\frac{3}{2}p\,\mathrm{d}V = -\frac{3}{2}\frac{RT}{V}\,\mathrm{d}V \implies \frac{\mathrm{d}T}{T} + \frac{3}{5}\frac{\mathrm{d}V}{V} = 0
$$

积分得 $T V^{3/5} = C'$，代入 $T = pV/R$ 得过程方程 **$p V^{8/5} = \text{常量}$（多方指数 $n = 1.6$）**。
由 $p_2 V_2^{8/5} = p_3 V_3^{8/5}$，代入 $p_2 = 4p_0, V_2 = V_0, p_3 = p_0$：

$$
4p_0 V_0^{8/5} = p_0 V_3^{8/5} \implies V_3 = 4^{5/8} V_0 = 2^{5/4} V_0 \approx 2.378 V_0
$$

（2）逐段算热量（记 $p_0 V_0 = R T_0$，$T_2 = 4T_0$，$T_3 = 2^{5/4}T_0$）：

- $1 \to 2$（等体升温）：$A_{12} = 0$，$Q_{12} = \frac{5}{2}R(4T_0 - T_0) = \frac{15}{2}p_0 V_0 > 0$（**吸热**）；
- $2 \to 3$（多方膨胀）：$A_{23} = \frac{p_2 V_2 - p_3 V_3}{n - 1} = \frac{4 - 2^{5/4}}{0.6}p_0 V_0 > 0$，而 $Q_{23} = -\frac{1}{2}A_{23} = -\frac{10 - 5\cdot 2^{1/4}}{6}p_0 V_0 < 0$（**放热**！因为 $n = 1.6 > \gamma = 1.4$，曲线比绝热线还陡！）；
- $3 \to 1$（等压压缩）：$Q_{31} = \frac{7}{2}p_0(V_0 - 2^{5/4}V_0) < 0$（**放热**）。

全循环只有 $1 \to 2$ 吸热，$Q_{\text{吸}} = Q_{12} = 7.5 p_0 V_0$；全循环净功 $A_{\text{净}} = A_{23} + p_0(V_0 - V_3) = \frac{4 - 2^{5/4}}{0.6}p_0 V_0 + (1 - 2^{5/4})p_0 V_0 = \frac{23 - 8\cdot 2^{5/4}}{3}\dots$ 仔细合并系数：$\frac{5}{3}(4 - 2^{5/4}) + (1 - 2^{5/4}) = \left(\frac{23}{3} - \frac{8}{3}\cdot 2^{5/4}\right)p_0 V_0 \approx (7.667 - 6.342)p_0 V_0 = 1.325 p_0 V_0$。
故热机效率为：

$$
\eta = \frac{A_{\text{净}}}{Q_{\text{吸}}} = \frac{23 - 8\cdot 2^{5/4}}{3 \times \frac{15}{2}} = \frac{46 - 16\cdot 2^{5/4}}{45} \approx 17.7\%
$$

（3）状态 $2(4p_0, V_0)$ 到状态 $3(p_0, 2^{5/4}V_0)$ 的熵变直接套 $(p, V)$ 公式：

$$
\Delta S_{23} = C_{V,m}\ln\frac{p_3}{p_2} + C_{p,m}\ln\frac{V_3}{V_2} = \frac{5}{2}R\ln\frac{1}{4} + \frac{7}{2}R\ln\left(2^{5/4}\right) = -5R\ln 2 + \frac{35}{8}R\ln 2 = -\frac{5}{8}R\ln 2 \approx -3.60\,\mathrm{J/K}
$$

（验算：$2 \to 3$ 放热 $\delta Q < 0$，可逆放热过程熵变必小于零，符号完全吻合！）

**易错提醒**：多方指数 $n > \gamma$ 时膨胀是放热的，千万不能想当然觉得“只要体积膨胀就一定吸热”！

</details>

**综合自测 2（波动与驻波全链路：波形读初相 + 固定端半波损失反射 + 多普勒）**：一列沿 $+x$ 轴传播的平面简谐声波，频率 $\nu_0 = 340\,\mathrm{Hz}$，波速 $u = 340\,\mathrm{m/s}$，振幅为 $A$。已知 $t = 0$ 时刻原点 $x = 0$ 处位移恰好为 $y = +\frac{A}{2}$ 且正朝着 $-y$ 方向运动。在 $x_R = +2.0\,\mathrm{m}$ 处有一刚性大墙壁，声波位移在此反射时发生半波损失。（1）写出入射波的波函数 $y_1(x, t)$；（2）写出经墙壁反射后沿 $-x$ 方向传播的反射波波函数 $y_2(x, t)$，并求区间 $[0, 2.0\,\mathrm{m}]$ 内距墙壁最近的驻波波腹坐标；（3）若有一接收器从原点开始以速率 $v_O = 10\,\mathrm{m/s}$ 朝墙壁方向运动，它同时接收到迎面而来的反射波与身后追来的入射波，求接收器听到的拍频。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：波长 $\lambda = u/\nu_0 = 1.0\,\mathrm{m}$，$k = 2\pi\,\mathrm{m^{-1}}$；$t=0$ 时 $y = +A/2$ 且 $v_y < 0$ 位于辅助圆**第一象限 $\varphi_0 = +\frac{\pi}{3}$**！反射波在 $x_R = 2.0\,\mathrm{m}$（恰为 $2\lambda$）半波损失反射，墙壁 $x_R = 2.0\,\mathrm{m}$ 本身就是波节，离波节最近的波腹直接往左退 $\frac{\lambda}{4}$ 一秒报出 $1.75\,\mathrm{m}$！

**完整解答**：（1）波长 $\lambda = \frac{340}{340} = 1.0\,\mathrm{m}$，$\omega = 680\pi\,\mathrm{rad/s}$，$k = 2\pi\,\mathrm{m^{-1}}$。
$t = 0$ 时原点 $y(0,0) = \frac{A}{2}$ 且 $v_y(0,0) < 0$，旋转矢量在第一象限，初相 $\varphi_0 = +\frac{\pi}{3}$。沿 $+x$ 传播的入射波为：

$$
y_1(x, t) = A\cos\left(680\pi t - 2\pi x + \frac{\pi}{3}\right)
$$

（2）在墙壁 $x_R = 2.0\,\mathrm{m}$ 处，$2\pi x_R = 4\pi$，入射振动为 $y_1(2, t) = A\cos\left(680\pi t - 4\pi + \frac{\pi}{3}\right) = A\cos\left(680\pi t + \frac{\pi}{3}\right)$。
计入半波损失加 $\pi$，再向左（$x < 2.0\,\mathrm{m}$）传播距离 $(2 - x)$ 减去延迟相位 $2\pi(2 - x)$：

$$
y_2(x, t) = A\cos\left[680\pi t + \frac{\pi}{3} + \pi - 2\pi(2 - x)\right] = A\cos\left(680\pi t + 2\pi x + \frac{4\pi}{3}\right)
$$

（验算 $x = 2$ 时 $y_1 + y_2 = A\cos(680\pi t + \pi/3) + A\cos(680\pi t + 4\pi/3) = 0$，墙壁确为波节！）
因为墙壁 $x_R = 2.0\,\mathrm{m}$ 处是位移波节，驻波中波节到相邻波腹的距离恒为 $\frac{\lambda}{4} = 0.25\,\mathrm{m}$，故区间内距墙壁最近的波腹坐标为 **$x = 2.0 - 0.25 = 1.75\,\mathrm{m}$**。

（3）墙壁静止，反射波声源频率仍为 $\nu_0 = 340\,\mathrm{Hz}$。接收器以 $v_O = 10\,\mathrm{m/s}$ 向右运动：

- 对身后向右传播的入射波（观察者远离）：$\nu_{\text{入}}' = \nu_0 \frac{u - v_O}{u}$；
- 对迎面向左传播的反射波（观察者靠近）：$\nu_{\text{反}}' = \nu_0 \frac{u + v_O}{u}$。

两者叠加产生的拍频为：

$$
\nu_{\text{拍}} = \nu_{\text{反}}' - \nu_{\text{入}}' = \nu_0 \frac{2 v_O}{u} = \frac{2 v_O}{\lambda} = \frac{2 \times 10}{1.0} = 20\,\mathrm{Hz}
$$

**易错提醒**：看最后一步化简 $\nu_{\text{拍}} = \frac{2v_O}{\lambda} = \frac{v_O}{\lambda / 2}$ 的直观物理图像：驻波相邻两个静音波节相距 $\frac{\lambda}{2} = 0.5\,\mathrm{m}$，接收器每秒向右跑 $10\,\mathrm{m}$，每秒刚好穿过 $\frac{10}{0.5} = 20$ 个驻波波腹！多普勒拍频与驻波空间遍历得出同一个 $20\,\mathrm{Hz}$！

</details>

**综合自测 3（波动光学全链路：增透膜半波损失 + 光栅缺级 + 偏振波片）**：一束波长为 $\lambda_0 = 600\,\mathrm{nm}$、光强为 $I_0$ 的单色自然光，先穿过一块理想起偏器 $P_1$，再垂直穿过一块光轴与 $P_1$ 透振方向成 $45^\circ$ 角的石英四分之一波片，随后垂直射入一块表面镀有单层增透膜（折射率 $n_2 = 1.25$）的平面光学玻璃（折射率 $n_3 = 1.56$）并完全无反射进入后方光栅装置；该透射光栅每毫米有 $500$ 条刻痕，且透光缝宽 $a$ 是不透光宽 $b$ 的一半（$b = 2a$）。求：（1）穿过四分之一波片后的光是什么偏振态？光强是多少？（2）玻璃表面增透膜的最小厚度 $e_{\min}$ 是多少 $\mathrm{nm}$？（3）垂直穿过该光栅后，在观察屏上总共能看到几条主极大明纹？分别是哪几级？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：自然光过 $P_1$ 减半为 $\frac{1}{2}I_0$ 线偏振，再以 $45^\circ$ 过无吸收的 $\lambda/4$ 波片变圆偏振（光强不损失仍为 $\frac{1}{2}I_0$！）；增透膜 $1.00 < 1.25 < 1.56$ 阶梯分布无半波损失；光栅 $b = 2a \implies \frac{a+b}{a} = 3$，所有 $3$ 的倍数级缺级！

**完整解答**：（1）自然光过起偏器 $P_1$ 后变为光强 $\frac{1}{2}I_0$ 的线偏振光；以 $\alpha = 45^\circ$ 垂直穿过理想四分之一波片后，两正交分量等幅且相位差 $\pm\frac{\pi}{2}$，出射光为**圆偏振光**，晶片不吸收光能，故光强仍为 **$\frac{1}{2}I_0$**。

（2）空气（$n_1 = 1.00$）—增透膜（$n_2 = 1.25$）—玻璃（$n_3 = 1.56$）满足 $n_1 < n_2 < n_3$ 单调阶梯分布，上下两表面反射均有半波损失、彼此抵消，反射光程差为 $\delta = 2n_2 e$。令其满足相消条件 $2n_2 e = (2k+1)\frac{\lambda_0}{2}$，取 $k = 0$ 得最小膜厚：

$$
e_{\min} = \frac{\lambda_0}{4 n_2} = \frac{600\,\mathrm{nm}}{4 \times 1.25} = 120\,\mathrm{nm}
$$

（3）光栅常数 $d = a + b = \frac{1\,\mathrm{mm}}{500} = 2.0\times 10^{-6}\,\mathrm{m} = 2000\,\mathrm{nm}$。
垂直入射由 $\lvert\sin\theta\rvert < 1$ 得候选级次范围：

$$
\lvert k\rvert < \frac{d}{\lambda_0} = \frac{2000}{600} \approx 3.33 \implies k \in \{-3, -2, -1, 0, +1, +2, +3\}
$$

由 $b = 2a$ 知缺级条件为 $k = \frac{a + 2a}{a} k' = 3 k'$（$k' = \pm 1, \pm 2, \dots$），故候选集中的 **$k = -3$ 和 $k = +3$ 发生缺级消失**！
最终屏上可见的主极大级次为 **$k = -2, -1, 0, +1, +2$**，总共能看到 **$5$ 条**明纹。

**易错提醒**：看清圆偏振光穿过波片时能量守恒不减半（只有自然光或圆偏振光穿过吸收型偏振片时才减半！）；同时看准 $b = 2a$ 是 $3$ 倍数缺级而非偶级缺级。

</details>

**综合自测 4（量子物理全链路：氢原子跃迁 + 光电效应 + 德布罗意波 + 无限深势阱）**：处于 $n = 4$ 激发态的一群氢原子向低能级跃迁，选取其中**波长最短**的那条紫外谱线照射逸出功为 $A = 3.35\,\mathrm{eV}$ 的金属锌板。（1）求打出的光电子的最大初动能 $E_{k,\max}$（单位 $\mathrm{eV}$）及对应的最短德布罗意波长 $\lambda_e$；（2）若存在一个一维无限深方势阱（$0 < x < a$），其内的电子从第二激发态（$n=3$）跃迁到基态（$n=1$）时放出的光子能量，恰好与上述那条氢原子最短紫外谱线的光子能量相等，求该一维无限深方势阱的宽度 $a$（结果保留三位有效数字）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：$n = 4$ 氢原子发出的波长最短谱线即能量差最大的 $4 \to 1$ 跃迁！算出光子能量减去逸出功即得 $E_{k,\max}$，再用 $\lambda_e \approx \frac{1.226}{\sqrt{U_{\mathrm{eq}}}}\,\mathrm{nm}$ 秒算电子波长；第二问列势阱能级差 $E_3^{\text{阱}} - E_1^{\text{阱}} = (3^2 - 1^2)E_1^{\text{阱}} = 8 \cdot \frac{h^2}{8 m_e a^2} = \frac{h^2}{m_e a^2}$——分母上的 $8$ 竟然直接跟 $3^2 - 1^2 = 8$ 完美约光了！

**完整解答**：（1）一群 $n = 4$ 氢原子跃迁时，能量最大（波长最短）的光子来自 $n = 4 \to 1$ 跃迁：

$$
\varepsilon_{\max} = E_4 - E_1 = -13.6\times\left(\frac{1}{16} - 1\right)\,\mathrm{eV} = 13.6 \times \frac{15}{16}\,\mathrm{eV} = 12.75\,\mathrm{eV}
$$

由爱因斯坦光电效应方程，光电子的最大初动能为：

$$
E_{k,\max} = \varepsilon_{\max} - A = 12.75 - 3.35 = 9.40\,\mathrm{eV}
$$

（远小于 $0.511\,\mathrm{MeV}$，适用非相对论公式，等效加速电压为 $9.40\,\mathrm{V}$），对应的光电子最短德布罗意波长为：

$$
\lambda_e = \frac{h}{\sqrt{2 m_e E_{k,\max}}} = \frac{6.626\times 10^{-34}}{\sqrt{2 \times 9.11\times 10^{-31} \times 9.40 \times 1.602\times 10^{-19}}} \approx 4.00\times 10^{-10}\,\mathrm{m} = 0.400\,\mathrm{nm}
$$

（口算核验：$\frac{1.226}{\sqrt{9.40}} \approx 0.400\,\mathrm{nm}$，分毫不差！）

（2）一维无限深方势阱中，第二激发态为 $n = 3$，基态为 $n = 1$，跃迁放出的光子能量为：

$$
\Delta E_{\text{阱}} = E_3^{\text{阱}} - E_1^{\text{阱}} = (3^2 - 1^2)\frac{h^2}{8 m_e a^2} = \frac{h^2}{m_e a^2}
$$

令 $\Delta E_{\text{阱}} = \varepsilon_{\max} = 12.75\,\mathrm{eV} = 12.75 \times 1.602\times 10^{-19}\,\mathrm{J} = 2.043\times 10^{-18}\,\mathrm{J}$，解出势阱宽度 $a$：

$$
a = \frac{h}{\sqrt{m_e \Delta E_{\text{阱}}}} = \frac{6.626\times 10^{-34}}{\sqrt{9.11\times 10^{-31} \times 2.043\times 10^{-18}}} \approx 4.86\times 10^{-10}\,\mathrm{m} = 0.486\,\mathrm{nm}
$$

**易错提醒**：看清氢原子能级是负倒数平方 **$E_n \propto -\frac{1}{n^2}$**（越往上越密），而一维无限深势阱能级是正平方 **$E_n \propto +n^2$**（越往上越疏），两套能级规律千万别记串！

</details>
