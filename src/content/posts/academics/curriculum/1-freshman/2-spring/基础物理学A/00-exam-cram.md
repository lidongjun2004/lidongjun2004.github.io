---
title: "速成 · 基础物理学 A"
description: "北航《基础物理学A1》期末统考全局冲刺总纲：横跨力学、狭义相对论与电磁学的守恒律判据表、场源对称公式对照表、六大必考计算大题标准模板与压轴自测题。"
date: 2026-08-27
updated: 2026-12-02
tags: ["速成"]
---

《基础物理学A1》横跨**经典力学（第 1–7 讲）**、**狭义相对论（第 8–9 讲）**和**电磁学（第 10–17 讲）**三大板块，平时作业占 15%、课堂与小论文占 20%、**期末全校统考占 65%**（无期中考试）。期末试卷题型常年高度稳定：**10 道选择题（30 分）+ 10 道填空题（30 分）+ 4 道计算大题（40 分）**。

很多同学复习到最后觉得公式多如牛毛，其实整门课只反复做着**三件事**：

1. **微元建模与消参积分**：把弯曲路径、非均匀杆盘或连续电荷电流切成无穷小微元 $\mathrm{d}t, \mathrm{d}\boldsymbol{r}, \mathrm{d}m, \mathrm{d}q, I\mathrm{d}\boldsymbol{l}$，先判对称性砍掉抵消分量，再统一成单一角度或半径变量积分；
2. **认准守恒律的真实边界**：绕开复杂中间过程，用动量（时间累积）、机械能（空间累积）和角动量（定点力矩累积）直接锁死初末状态；
3. **用通量与环流抓矢量场的全局结构**：把库仑场和磁场的“有源 / 无源、无旋 / 有旋”对称并排对照，球、柱、面三大对称性一招通吃高斯面与安培环路。

下面按考场实战顺序，把跨章易混判据、必背公式对照表和六大计算大题固定步骤浓缩在一张作战图里。

## 考场阅卷防扣分三条硬红线

在背公式之前，先盯紧北航统考官方参考答案里的评分细则：

- **填空题看清字母头上有没有矢量箭头**：若题干写的是 $\boldsymbol{L} =$、$\boldsymbol{M} =$、$\boldsymbol{F} =$、$\boldsymbol{E} =$，答案**必须带上单位基矢 $\boldsymbol{i}, \boldsymbol{j}, \boldsymbol{k}$ 或 $\boldsymbol{e}_r$ 并指明方向**，只写标量大小直接扣一半分！
- **单位与数量级**：填空题题干未预先印出单位时，漏写或写错国际单位（注意**力矩单位写 $\mathrm{N\cdot m}$ 不写 $\mathrm{J}$**，角动量写 $\mathrm{kg\cdot m^2\cdot s^{-1}}$，磁矩写 $\mathrm{A\cdot m^2}$）按卷面规则扣分；厘米、克、$\mathrm{MeV}$ 动笔前先核对量纲。
- **计算题按步给分**：高斯定理、安培环路定理、动量/角动量/机械能守恒大题，**必须先写出原始定理公式、标出所选高斯面/环路或势能零点**，再代入几何参数化简；跳步直接默写结论一旦算错结果就是零分。

## 第一部分：力学核心架构与三大守恒判据总表

### 1. 三大坐标系运动学与变力消参速查

| 坐标系 / 场景 | 位置与速度表达式 | 加速度表达式 | 考场杀手锏与易错警示 |
| --- | --- | --- | --- |
| **直角坐标系** | $\boldsymbol{v} = \dot{x}\boldsymbol{i} + \dot{y}\boldsymbol{j} + \dot{z}\boldsymbol{k}$ | $\boldsymbol{a} = \ddot{x}\boldsymbol{i} + \ddot{y}\boldsymbol{j} + \ddot{z}\boldsymbol{k}$ | 警惕 $\lvert\mathrm{d}\boldsymbol{r}/\mathrm{d}t\rvert = v \neq \mathrm{d}\lvert\boldsymbol{r}\rvert/\mathrm{d}t = \dot{r}$；$\lvert\mathrm{d}\boldsymbol{v}/\mathrm{d}t\rvert = a \neq \mathrm{d}v/\mathrm{d}t = a_\tau$ |
| **自然坐标系** | $\boldsymbol{v} = v\boldsymbol{e}_\tau = \dfrac{\mathrm{d}s}{\mathrm{d}t}\boldsymbol{e}_\tau$ | $\boldsymbol{a} = \dfrac{\mathrm{d}v}{\mathrm{d}t}\boldsymbol{e}_\tau + \dfrac{v^2}{\rho}\boldsymbol{e}_n$ | 求任意轨迹曲率半径妙招：$\rho = \dfrac{v^2}{a_n}$（斜抛某点 $a_n = g\cos\theta$） |
| **平面极坐标系** | $\boldsymbol{v} = \dot{r}\boldsymbol{e}_r + r\dot{\theta}\boldsymbol{e}_\theta$ | $\boldsymbol{a} = (\ddot{r} - r\dot{\theta}^2)\boldsymbol{e}_r + (r\ddot{\theta} + 2\dot{r}\dot{\theta})\boldsymbol{e}_\theta$ | 拉船靠岸注意收绳时 $\dot{r} = -v_0 < 0$，且径向有向心项 $-r\dot{\theta}^2$ |
| **一维变力消时** | $F = F(x)$ 或 $F = F(v)$ 问位移 | **$a = \dfrac{\mathrm{d}v}{\mathrm{d}t} = v\dfrac{\mathrm{d}v}{\mathrm{d}x}$** | 分离变量：$mv\,\mathrm{d}v = F(x)\,\mathrm{d}x$ 或 $\dfrac{mv\,\mathrm{d}v}{F(v)} = \mathrm{d}x$ |
| **非惯性参考系** | 平动加速系 $\boldsymbol{a}_0$；匀速转动系 $\boldsymbol{\omega}$ | 平动惯性力 $-m\boldsymbol{a}_0$ | 转动系离心力 $m\omega^2\boldsymbol{r}_\perp$ + **科里奥利力 $-2m\boldsymbol{\omega}\times\boldsymbol{v}'$**（落体偏东、北半球右偏） |

### 2. 力学三大守恒定律适用条件与失效反例同框表

遇到综合题不知道该列哪个方程时，直接按这张表逐行筛查：

| 守恒定律 | 基本定理（普遍成立） | 严格守恒充要条件 | 考场高频应用信号 | 典型失效反例（选择题必考陷阱！） |
| --- | --- | --- | --- | --- |
| **动量守恒** | $\displaystyle\int_{t_1}^{t_2}\boldsymbol{F}_{\text{合外}}\,\mathrm{d}t = \Delta\boldsymbol{P}$ | **合外力矢量和为零** $\boldsymbol{F}_{\text{合外}} = \boldsymbol{0}$（或某分量 $F_{\text{外}x} = 0$） | 碰撞、爆炸、人船位移、光滑水平面斜劈滑块（仅水平方向守恒！） | 1. 悬挂细棒被子弹击中（**固定转轴有巨大水平冲力**，线动量不守恒！）；2. 圆锥摆走半周（绳拉力与重力冲量不可略） |
| **机械能守恒** | $W_{\text{外}} + W_{\text{非保内}} = \Delta(E_k + E_p)$ | **外力与非保守内力均不做功**（或代数和时刻为零） | 求某位置速率、非线性弹簧压缩极值、纯滚动斜坡下滑（静摩擦力不做功！） | 1. **合外力为零 $\nRightarrow$ 机械能守恒**（炸弹爆炸、泥球粘连碰撞、传送带摩擦）；2. 软绳一段段拍到地面（微元触地完全非弹性耗散！） |
| **角动量守恒** | $\displaystyle\int_{t_1}^{t_2}\boldsymbol{M}_{O,\text{外}}\,\mathrm{d}t = \Delta\boldsymbol{L}_O$ | **对同一固定点 $O$（或质心 $C$）的合外力矩为零** $\boldsymbol{M}_{O,\text{外}} = \boldsymbol{0}$ | 天体椭圆拱点/引力散射（对力心）、收缩旋转半径、**子弹打悬挂细棒（对转轴 $O$ 守恒！）** | 外力不为零时换到不穿过外力作用线的其他点 $O'$ 则不守恒 |

补充三条秒杀公式：

- **齐奥尔科夫斯基火箭公式**（无外力相对喷速 $u$）：$v - v_0 = u\ln\dfrac{M_0}{M}$（竖直发射受重力再减 $gt$）；
- **两体碰撞质心速算**（$v_C = \dfrac{m_1v_{10}+m_2v_{20}}{m_1+m_2}$）：恢复系数 $e = \dfrac{v_2 - v_1}{v_{10} - v_{20}}$；完全弹性碰撞（$e=1$）满足 **$v_1 = 2v_C - v_{10},\; v_2 = 2v_C - v_{20}$**；
- **柯尼希定理与折合质量**（$\mu = \dfrac{m_1 m_2}{m_1 + m_2}$）：$E_k = \dfrac{1}{2}Mv_C^2 + \dfrac{1}{2}\mu v_{12}^2$，双物块自由弹簧振子周期 **$T = 2\pi\sqrt{\dfrac{\mu}{k}}$**。

### 3. 刚体转动惯量必背表与纯滚动三方程

- **七大基础转动惯量**（总质量均为 $m$）：细圆环/薄圆筒绕中心轴 **$mR^2$**；实心圆盘/圆柱绕中心轴 **$\dfrac{1}{2}mR^2$**（薄圆盘绕**直径**由垂直轴定理减半为 **$\dfrac{1}{4}mR^2$**！）；空心厚壁筒 **$\dfrac{1}{2}m(R_1^2+R_2^2)$**；细杆绕中心垂直轴 **$\dfrac{1}{12}ml^2$**；细杆绕端点垂直轴 **$\dfrac{1}{3}ml^2$**；薄球壳绕直径 **$\dfrac{2}{3}mR^2$**；实心球绕直径 **$\dfrac{2}{5}mR^2$**。
- **平行轴定理**：**$J = J_C + md^2$**（右端第一项必须是过**质心 $C$** 的平行轴！）。
- **平面纯滚动三联立**：平动 $F_{\text{合外}} = ma_C$，绕质心转动 $M_C = J_C\alpha$，不打滑约束 **$v_C = R\omega,\; a_C = R\alpha$**（注意：纯滚静摩擦力 $f_s$ 由方程解出，**一般不等于 $\mu_s N$**，且对固定地面不做功；若正在打滑，则改用 $f_k = \mu_k N$ 且 $a_C \neq R\alpha$，直到 $v_C(t_1) = R\omega(t_1)$ 进入纯滚！）。

## 第二部分：狭义相对论速查表

记 $\beta = u/c$，洛伦兹因子 $\gamma = \dfrac{1}{\sqrt{1 - u^2/c^2}} \ge 1$（常用勾股数：$u = 0.6c \implies \gamma = 1.25$；$u = 0.8c \implies \gamma = \dfrac{5}{3}$）。

| 核心模块 | 标准公式 | 防写反铁律与考场秒杀技巧 |
| --- | --- | --- |
| **洛伦兹时空变换** | $\Delta x' = \gamma(\Delta x - u\Delta t),\; \Delta t' = \gamma\left(\Delta t - \dfrac{u}{c^2}\Delta x\right)$ | 逆变换只需把 $u$ 换成 $-u$；时空间隔 $c^2\Delta t^2 - \Delta r^2$ 是不变量 |
| **洛伦兹速度变换** | $v_x = \dfrac{v'_x + u}{1 + u v'_x / c^2},\quad v'_x = \dfrac{v_x - u}{1 - u v_x / c^2}$ | 垂直分量别漏分母 $\gamma$：$v'_y = \dfrac{v_y}{\gamma(1 - u v_x/c^2)}$；区分“地面看两船间距缩短率”与“甲船看乙船相对速度” |
| **同时性 / 钟慢 / 尺缩** | **钟慢** $\Delta t = \gamma\tau_0 \ge \tau_0$；**尺缩** $l = \dfrac{l_0}{\gamma} \le l_0$ | **固有时 $\tau_0$** 是同地单钟测得（如粒子自身静止寿命），永远**最短**；**固有长度 $l_0$** 是尺静止系测得，永远**最长** |
| **能动量金三角** | $\boldsymbol{p} = \gamma m_0\boldsymbol{v},\; E = \gamma m_0 c^2 = m_0 c^2 + E_k$ | **直通求速**：$\dfrac{\boldsymbol{v}}{c} = \dfrac{\boldsymbol{p}c}{E}$；**金三角**：**$E^2 = (pc)^2 + (m_0 c^2)^2$**（光子 $m_0=0 \implies E=pc$；算 $\gamma = E/E_0$ 看清题给的是总能量 $E$ 还是动能 $E_k$！） |

## 第三部分：静电场 vs 恒定磁场全景对称速查大表

电磁学千万别拆开背！左右对照看一眼，所有系数、分母有没有 $\pi$、介质乘还是除全清清楚楚：

| 对比维度 | 静电场（有源、无旋保守场） | 恒定磁场（无源、有旋非保守场） |
| --- | --- | --- |
| **点源 / 微元定律** | 库仑定律：$\mathrm{d}\boldsymbol{E} = \dfrac{\mathrm{d}q}{4\pi\varepsilon_0 r^2}\boldsymbol{e}_r$ | 毕奥-萨伐尔定律：$\mathrm{d}\boldsymbol{B} = \dfrac{\mu_0}{4\pi}\dfrac{I\mathrm{d}\boldsymbol{l}\times\boldsymbol{e}_r}{r^2}$（点电荷 $I\mathrm{d}\boldsymbol{l}\to q\boldsymbol{v}$） |
| **有限长直棒 / 直导线** | $E_\perp = \dfrac{\lambda}{4\pi\varepsilon_0 a}(\sin\beta_2 - \sin\beta_1)$ | $B = \dfrac{\mu_0 I}{4\pi a}(\cos\theta_1 - \cos\theta_2) = \dfrac{\mu_0 I}{4\pi a}(\sin\beta_2 - \sin\beta_1)$（延长线上 $B=0$） |
| **无限长直线外** | $E = \dfrac{\lambda}{2\pi\varepsilon_0 r}$ | $B = \dfrac{\mu_0 I}{2\pi r}$（半无限长端点侧方减半为 $\dfrac{\mu_0 I}{4\pi r}$） |
| **圆弧圆心 / 圆环轴线** | 圆弧心 $\dfrac{\lambda\sin(\theta_0/2)}{2\pi\varepsilon_0 R}$；轴线 $\dfrac{qx}{4\pi\varepsilon_0(R^2+x^2)^{3/2}}$ | 圆弧心 $\dfrac{\mu_0 I\varphi}{4\pi R}$（整圈 $\dfrac{\mu_0 I}{2R}$ **分母无 $\pi$！**）；轴线 $\dfrac{\mu_0 I R^2}{2(R^2+x^2)^{3/2}}$ |
| **无限大薄平面** | 两侧匀强场 $E = \dfrac{\sigma}{2\varepsilon_0}$（导体外表面紧邻为 $\dfrac{\sigma}{\varepsilon_0}$！） | 两侧反向匀强场 $B = \dfrac{1}{2}\mu_0 i$（密绕长直螺线管内 $B = \mu_0 nI$，外 $0$） |
| **均匀实心球内 / 圆柱内** | 球内矢量式 **$\boldsymbol{E} = \dfrac{\rho}{3\varepsilon_0}\boldsymbol{r}$** $\implies$ 偏心球腔匀强场 **$\dfrac{\rho\boldsymbol{a}}{3\varepsilon_0}$** | 圆柱内矢量式 **$\boldsymbol{B} = \dfrac{1}{2}\mu_0\boldsymbol{J}\times\boldsymbol{r}$** $\implies$ 偏心挖孔柱腔匀强场 **$B = \dfrac{\mu_0 I a}{2\pi(R^2-r^2)}$**（注意净面积！） |
| **真空通量与环流定理** | $\oiint_S \boldsymbol{E}\cdot\mathrm{d}\boldsymbol{S} = \dfrac{q_{\text{in}}}{\varepsilon_0}$，$\oint_L \boldsymbol{E}\cdot\mathrm{d}\boldsymbol{l} = 0$（可定义电势 $U$） | $\oiint_S \boldsymbol{B}\cdot\mathrm{d}\boldsymbol{S} = 0$（无磁单极子），$\oint_L \boldsymbol{B}\cdot\mathrm{d}\boldsymbol{l} = \mu_0\sum I_{\text{穿}}$ |
| **介质辅助量与定理** | $\boldsymbol{D} = \varepsilon_0\boldsymbol{E} + \boldsymbol{P} = \varepsilon_0\varepsilon_r\boldsymbol{E}$，$\oiint_S \boldsymbol{D}\cdot\mathrm{d}\boldsymbol{S} = q_{0,\text{in}}$ | $\boldsymbol{H} = \dfrac{\boldsymbol{B}}{\mu_0} - \boldsymbol{M} = \dfrac{\boldsymbol{B}}{\mu_0\mu_r}$，$\oint_L \boldsymbol{H}\cdot\mathrm{d}\boldsymbol{l} = \sum I_{0,\text{穿}}$ |
| **偶极矩力矩与势能** | $\boldsymbol{p}_e = q\boldsymbol{l}$，$\boldsymbol{M} = \boldsymbol{p}_e\times\boldsymbol{E}$，$W = -\boldsymbol{p}_e\cdot\boldsymbol{E}$ | $\boldsymbol{p}_m = NIS\boldsymbol{e}_n$，$\boldsymbol{M} = \boldsymbol{p}_m\times\boldsymbol{B}$，$W_m = -\boldsymbol{p}_m\cdot\boldsymbol{B}$ |
| **场能量密度与器件储能** | $w_e = \dfrac{1}{2}\boldsymbol{D}\cdot\boldsymbol{E} = \dfrac{1}{2}\varepsilon E^2$；电容储能 $\dfrac{Q^2}{2C} = \dfrac{1}{2}CU^2$ | $w_m = \dfrac{1}{2}\boldsymbol{B}\cdot\boldsymbol{H} = \dfrac{B^2}{2\mu}$；自感储能 $\dfrac{1}{2}LI^2$ |

补充两条静电电容黄金提醒：

1. **三大标准电容**：平行板 $\dfrac{\varepsilon S}{d}$，圆柱形 $\dfrac{2\pi\varepsilon l}{\ln(R_2/R_1)}$，球形 $\dfrac{4\pi\varepsilon R_1 R_2}{R_2 - R_1}$；平行板两极板间相互吸引力 **$F = \dfrac{Q^2}{2\varepsilon_0 S}$**（切勿漏掉分母 $2$！）；
2. **双介质平行板**：上下叠放（串联）**$D$ 相等**；左右并排接电源（并联，2024 春选择第 7 题）**$E = U/d$ 相等**，$D_1 = \varepsilon_1 U/d,\; D_2 = \varepsilon_2 U/d$！断电插介质 $Q$ 不变（$E, U, W_e$ 均除以 $\varepsilon_r$）；接电源插介质 $U$ 不变（$Q, D, W_e$ 均乘以 $\varepsilon_r$，$E$ 不变）。

## 第四部分：电磁感应、麦克斯韦方程组与六大计算大题模板

### 1. 动生电动势 vs 感生涡旋电场 vs 位移电流速查

- **法拉第定律**：$\mathcal{E}_i = -\dfrac{\mathrm{d}\Psi}{\mathrm{d}t} = -N\dfrac{\mathrm{d}\Phi_m}{\mathrm{d}t}$（与圆环是铜还是木无关！流过总感应电量 $q = \dfrac{\lvert\Delta\Psi\rvert}{R}$）。
- **动生电动势**（洛伦茲力为非静电力）：$\mathcal{E}_{ab} = \displaystyle\int_a^b (\boldsymbol{v}\times\boldsymbol{B})\cdot\mathrm{d}\boldsymbol{l}$。单棒绕一端转动 $\mathcal{E} = \dfrac{1}{2}B\omega R^2 = \pi n B R^2$（多根辐条并联电动势不翻倍！）。
- **感生涡旋电场 $\boldsymbol{E}_k$**（变化磁场激发，闭合电力线，**不能引入电势**！）：$\displaystyle\oint_L \boldsymbol{E}_k\cdot\mathrm{d}\boldsymbol{l} = -\iint_S \frac{\partial\boldsymbol{B}}{\partial t}\cdot\mathrm{d}\boldsymbol{S}$。
  - 半径 $R$ 圆柱匀强变磁场：**柱内 $E_k = \dfrac{r}{2}\left\lvert\dfrac{\mathrm{d}B}{\mathrm{d}t}\right\rvert$**，**柱外 $E_k = \dfrac{R^2}{2r}\left\lvert\dfrac{\mathrm{d}B}{\mathrm{d}t}\right\rvert$**；柱内弦棒 $AB$（长 $L$，距圆心 $h$）感生电动势直接等于辅助三角形面积乘变化率：**$\lvert\mathcal{E}_{AB}\rvert = S_{\triangle OAB}\left\lvert\dfrac{\mathrm{d}B}{\mathrm{d}t}\right\rvert = \dfrac{1}{2}hL\left\lvert\dfrac{\mathrm{d}B}{\mathrm{d}t}\right\rvert$**（过圆心直径棒为 $0$！）。
- **自感与互感**：长直螺线管 $L = \mu n^2 V$；互感互易 $M_{12} = M_{21} = M$（无铁磁质时与电流大小或是否断路无关！）。
- **位移电流与平面电磁波**：$I_d = \displaystyle\iint_S \frac{\partial\boldsymbol{D}}{\partial t}\cdot\mathrm{d}\boldsymbol{S}$（平行板总位移电流恒等于充放电传导电流 $I_d = i(t)$；充电与 $\boldsymbol{E}$ 同向，放电与 $\boldsymbol{E}$ 反向；无焦耳热！）。平面电磁波满足 $(\boldsymbol{E}, \boldsymbol{H}, \boldsymbol{u})$ 右手正交、**同相位**、$\sqrt{\varepsilon}E = \sqrt{\mu}H$（真空 $E = cB$）、波速 $u = 1/\sqrt{\varepsilon\mu}$、坡印廷能流密度矢量 **$\boldsymbol{S} = \boldsymbol{E}\times\boldsymbol{H}$**。

### 2. 期末 4 道计算大题（40 分）六类高频母题标准步骤

1. **力学变力冲量/做功或刚体定轴摆动/碰撞模板**：
   - 变力 $F(t)$ 先写冲量 $\int F(t)\,\mathrm{d}t = mv(t) - mv_0$ 拿到 $v(t)$，再用**动能定理 $W = \frac{1}{2}mv_2^2 - \frac{1}{2}mv_1^2$** 求功（千万别傻算 $\int F(t)v(t)\,\mathrm{d}t$！）；
   - 刚体小角微幅摆动周期题：转过小角 $\theta$ 列定轴转动定律 $M_z(\theta) = J_O\ddot{\theta}$，利用 $\sin\theta \approx \theta$ 化为标准简谐形式 $\ddot{\theta} + \omega_0^2\theta = 0$，直接读出周期 $T = 2\pi / \omega_0$！
2. **刚体滑转滚过渡模板**：画滑动摩擦力 $f_k = \mu N$（反抗接触点相对滑动方向），分别积分 $v_C(t)$ 与 $\omega(t)$，令 $v_C(t_1) = R\omega(t_1)$ 解出过渡时刻 $t_1$（并可用过地面固定点角动量守恒秒验末速度！）。
3. **狭义相对论介子寿命飞行距离模板**：先算总能量 $E = E_0 + E_k \implies \gamma = E/E_0$，再算速率 $v = c\sqrt{1 - 1/\gamma^2}$、实验室延长寿命 $\tau = \gamma\tau_0$、平均飞行距离 $L = v\tau$。
4. **高斯定理与电势分布模板**：指明对称性画闭合高斯面 $\to$ 积分体内自由电荷 $q_{0,\text{in}} = \int_0^r \rho(r')4\pi r'^2\,\mathrm{d}r'$ 求 $\boldsymbol{D}(r)$ 和 $\boldsymbol{E}(r)$ $\to$ 按题干规定的电势零点 $r_0$ 用 $U(r) = \int_r^{r_0} \boldsymbol{E}\cdot\mathrm{d}\boldsymbol{l}$ 分段积分求电势。
5. **同心导体球壳连接/接地模板**：设未知层电量 $q_A$ $\to$ 由壳肉内高斯面通量为零及孤立导体电荷守恒写出各表面电量 $\to$ 用单球壳电势公式“内常 $\frac{q}{4\pi\varepsilon_0 R}$、外变 $\frac{q}{4\pi\varepsilon_0 r}$”叠加列 $U_{\text{接地}} = 0$ 或 $U_1 = U_2$ 求解。
6. **长直导线与共面矩形框（安培力 / 互感 / 动生与感生电动势）模板**：切平行于直导线的窄条面元 $\mathrm{d}S = l\,\mathrm{d}x$，积分磁通 $\Phi = \int_a^{a+b} \frac{\mu_0 I}{2\pi x}l\,\mathrm{d}x = \frac{\mu_0 I l}{2\pi}\ln\frac{a+b}{a}$；求互感除 $I$，求感生乘 $\lvert\mathrm{d}I/\mathrm{d}t\rvert$，求平移远离动生把 $a$ 换成 $a + vt$ 对 $t$ 求导（或左右两边 $Blv$ 相减），求安培合力算左右两边 $I_2 l B$ 之差！

## 考前跨章节综合压轴自测（真题实战）

**思考与小练 1**（2024 春期末计算题第 1 题真题：正弦变力的冲量、动量与动能定理巧用）：质量为 $m$ 的质点初始时刻静止于光滑直线上，在合外力 $F(t) = F_0\sin\left(\dfrac{2\pi t}{T}\right)$（方向与直线平行，$F_0, T > 0$ 为常量）作用下运动。求：（1）在 $0$ 到 $T$ 时间内，力 $\boldsymbol{F}$ 的冲量大小；（2）在 $t = \dfrac{1}{2}T$ 时刻质点动量的大小；（3）在 $0$ 到 $\dfrac{1}{2}T$ 时间内，力 $\boldsymbol{F}$ 所做的总功 $W$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第（1）（2）问直接对正弦力关于时间定积分求冲量；第（3）问千万别先积出 $v(t)$ 再去积分 $F(t)v(t)$——既然第（2）问已经拿到了 $t = T/2$ 时刻的动量 $p$，直接用**质点动能定理 $W = \dfrac{p^2}{2m} - 0$** 一行出答案！

**完整解答**：

1. 在 $0$ 到 $T$ 一个完整正弦周期内，正负半周面积对称抵消：

   $$
   I_{0\to T} = \int_0^T F_0\sin\left(\frac{2\pi t}{T}\right)\mathrm{d}t = F_0\left[-\frac{T}{2\pi}\cos\left(\frac{2\pi t}{T}\right)\right]_0^T = 0
   $$

   故冲量大小为 **$0$**。

2. 初态静止 $p(0) = 0$，由质点动量定理得 $t = \dfrac{1}{2}T$ 时刻的动量大小：

   $$
   p\left(\frac{T}{2}\right) = \int_0^{T/2} F_0\sin\left(\frac{2\pi t}{T}\right)\mathrm{d}t = -\frac{F_0 T}{2\pi}(\cos\pi - \cos 0) = \frac{F_0 T}{\pi}
   $$

3. 由质点动能定理，在 $0$ 到 $\dfrac{1}{2}T$ 内合力做的总功等于末动能减初动能（$E_{k0} = 0$）：

   $$
   W = \frac{p^2(T/2)}{2m} - 0 = \frac{F_0^2 T^2}{2\pi^2 m}
   $$

**易错提醒**：看清第（1）问是满周期 $0 \to T$（冲量为 $0$，并不是把正负半周取绝对值相加！冲量是矢量积分！），第（2）（3）问是半周期 $0 \to T/2$（此时速度达到最大，后半周期减速至 $t=T$ 时重新停下但已向前平移了一段距离）。

</details>

**思考与小练 2**（2024 春期末计算题第 2 题真题：双球轻杆复合摆微幅摆动周期）：一根质量可忽略不计的刚性细直棒，两端分别固定质量均为 $m$ 的小球 $A$ 和 $B$（可视为质点）。细棒可绕棒上某光滑固定水平轴 $O$ 在竖直面内自由转动（$O$ 在 $A, B$ 之间，设下端较长臂 $OB = l_2$，上端较短臂 $OA = l_1$，且 $l_2 > l_1$；若 $A, B$ 在轴 $O$ 同一侧则为 $l_1 + l_2$，按原卷配图 $O$ 位于杆中间偏上使 $A$ 在轴上方 $l_1$、$B$ 在轴下方 $l_2$）。求细棒在平衡位置附近做极小角度（$\theta \ll 1\,\mathrm{rad}$）摆动时的周期 $T$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先算整个双球系统绕固定轴 $O$ 的总转动惯量 $J_O$（**两颗球不管是上还是下，转动惯量都是正数直接相加 $m l_1^2 + m l_2^2$，绝不能相减！**）；再让棒从竖直稳定平衡位置（重端 $B$ 在下、轻短端 $A$ 在上）逆时针偏离微小角 $\theta$，小心：**下端 $B$ 的重力把棒往回拉（恢复力矩 $-mgl_2\sin\theta$），而上端 $A$ 偏开后重力反而想让棒继续倒下去（倾覆正力矩 $+mgl_1\sin\theta$）！**

**完整解答**：

1. **计算对水平轴 $O$ 的总转动惯量**：轻棒质量不计，两质点到轴距离分别为 $l_1, l_2$：

   $$
   J_O = m l_1^2 + m l_2^2 = m(l_1^2 + l_2^2)
   $$

2. **列小角定轴转动微分方程**：
   在稳定平衡位置，$B$ 球在 $O$ 正下方，$A$ 球在 $O$ 正上方（因 $l_2 > l_1$，系统质心在 $O$ 下方，确为稳定平衡）。设细棒逆时针偏转小角 $\theta$：
   - 下方 $B$ 球重力产生顺时针恢复力矩：$-mg l_2\sin\theta$；
   - 上方 $A$ 球重力产生逆时针助偏力矩：$+mg l_1\sin\theta$。

   由刚体定轴转动定律 $M_O = J_O\dfrac{\mathrm{d}^2\theta}{\mathrm{d}t^2}$：

   $$
   -mg(l_2 - l_1)\sin\theta = m(l_1^2 + l_2^2)\frac{\mathrm{d}^2\theta}{\mathrm{d}t^2}
   $$

   在小角度近似 $\sin\theta \approx \theta$ 下化为标准简谐振动微分方程：

   $$
   \frac{\mathrm{d}^2\theta}{\mathrm{d}t^2} + \frac{g(l_2 - l_1)}{l_1^2 + l_2^2}\theta = 0
   $$

   对比 $\ddot{\theta} + \omega_0^2\theta = 0$，读出固有角频率 $\omega_0 = \sqrt{\dfrac{g(l_2 - l_1)}{l_1^2 + l_2^2}}$，故微幅摆动周期为：

   $$
   T = \frac{2\pi}{\omega_0} = 2\pi\sqrt{\frac{l_1^2 + l_2^2}{g\lvert l_2 - l_1\rvert}}
   $$

   极限检验：当 $l_1 = 0$ 时退化为普通单摆周期 $2\pi\sqrt{l_2/g}$；当 $l_1 \to l_2$ 时两端随遇平衡无恢复力矩，$T \to \infty$，完全自洽！

**易错提醒**：全卷最高频翻车点就是把转动惯量写成了相减 $m(l_2^2 - l_1^2)$，或者把两个力矩写成了相加 $mg(l_2 + l_1)\theta$！记住：**转动惯量是标量算术和（永远相加），恢复力矩看跨轴两侧转向（跨轴两侧重力力矩一正一负相减）！**

</details>

**思考与小练 3**（静电与恒磁双空腔联动综合题）：设有一半径为 $R$ 的无限长直绝缘圆柱体，其内部偏心地挖去一个半径为 $r$ 的平行圆柱形空腔，大柱轴心 $O$ 指向空腔轴心 $O'$ 的垂直位矢为 $\boldsymbol{a}\;(a + r < R)$。（1）若剩余实体部分均匀分布着体密度为 $+\rho$ 的静止正电荷，求空腔内部任意点 $P$ 的电场强度矢量 $\boldsymbol{E}$；（2）若该剩余圆柱体改为以恒定速度 $\boldsymbol{v} = v_0\boldsymbol{k}$（沿柱轴 $+z$ 正方向，低速 $v_0 \ll c$）整体匀速运动形成对流电流，求空腔内部任意点 $P$ 的磁感应强度矢量 $\boldsymbol{B}$，以及一颗静止在空腔内点 $P$ 的试探电荷 $q_0$ 刚释放瞬间受到的总电磁力。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先用柱对称高斯定理确认完整实心带电圆柱内部的电场矢量式（小心：**球内是 $\dfrac{\rho}{3\varepsilon_0}\boldsymbol{r}$，无限长圆柱内则是 $\dfrac{\rho}{2\varepsilon_0}\boldsymbol{r}_\perp$，分母是 $2$ 不是 $3$！**），再用补偿叠加法消掉 $\boldsymbol{r}_1 - \boldsymbol{r}_2 = \boldsymbol{a}$；第（2）问对流电流密度就是 $\boldsymbol{J} = \rho v_0\boldsymbol{k}$，套柱内磁场矢量式即出！

**完整解答**：

1. 对半径 $R$、体密度 $+\rho$ 的完整无限长圆柱，在柱内距轴 $r_\perp$ 处作高为 $l$ 的同轴圆柱高斯面：$E\cdot 2\pi r_\perp l = \dfrac{\rho\pi r_\perp^2 l}{\varepsilon_0} \implies \boldsymbol{E}_{\text{柱内}}(\boldsymbol{r}_\perp) = \dfrac{\rho}{2\varepsilon_0}\boldsymbol{r}_\perp$。
   用 $+\rho$ 大柱叠加上 $-\rho$ 空腔小柱（空腔内任一点满足 $\boldsymbol{r}_{\perp 1} - \boldsymbol{r}_{\perp 2} = \boldsymbol{a}$）：

   $$
   \boldsymbol{E}(P) = \frac{\rho}{2\varepsilon_0}\boldsymbol{r}_{\perp 1} + \frac{-\rho}{2\varepsilon_0}\boldsymbol{r}_{\perp 2} = \frac{\rho\boldsymbol{a}}{2\varepsilon_0}
   $$

   空腔内为平行于 $\boldsymbol{a}$ 的匀强电场！

2. 整体以 $v_0\boldsymbol{k}$ 沿轴向匀速运动时，对流电流密度为 $\boldsymbol{J} = \rho v_0\boldsymbol{k}$。由第 14 讲偏心圆柱空腔公式：

   $$
   \boldsymbol{B}(P) = \frac{1}{2}\mu_0\boldsymbol{J}\times\boldsymbol{a} = \frac{1}{2}\mu_0\rho v_0(\boldsymbol{k}\times\boldsymbol{a})
   $$

   空腔内同时存在匀强电场 $\boldsymbol{E}$ 和垂直于 $\boldsymbol{E}$ 的匀强磁场 $\boldsymbol{B}$（且 $\boldsymbol{B} = \varepsilon_0\mu_0\boldsymbol{v}\times\boldsymbol{E} = \frac{1}{c^2}\boldsymbol{v}\times\boldsymbol{E}$）！
   对于在空腔内**初态静止**（$\boldsymbol{v}_{q_0} = \boldsymbol{0}$）的试探电荷 $q_0$，刚释放瞬间洛伦兹磁力 $q_0\boldsymbol{v}_{q_0}\times\boldsymbol{B} = \boldsymbol{0}$，故刚释放瞬间只受电场力：

   $$
   \boldsymbol{F}(0) = q_0\boldsymbol{E} = \frac{q_0\rho\boldsymbol{a}}{2\varepsilon_0}
   $$

**易错提醒**：牢记三维球内分母是 **$3\varepsilon_0$**、二维无限长柱内分母是 **$2\varepsilon_0$**、一维无限大厚板内分母是 **$1\varepsilon_0$**（正好对应空间维度 $3, 2, 1$！这样记一辈子都不会背串！）。

</details>

**思考与小练 4**（涡旋电场与回路电势表读数经典压轴辨析）：半径为 $R$ 的无限长螺线管内部有垂直纸面向里且均匀增强的磁场（$\dfrac{\mathrm{d}B}{\mathrm{d}t} = k > 0$，管外 $\boldsymbol{B} = \boldsymbol{0}$）。在垂直于管轴的横截面外，用总电阻为 $2R_0$ 的均匀电阻圆环同心套在螺线管外（设左半圆弧电阻 $R_1 = R_0$，右半圆弧换用另一段材质使电阻为 $R_2 = 3R_0$，两点连接处为上下顶点 $A, B$）。求：（1）圆环中的感应电流 $I$ 大小与方向；（2）若将一只内阻极大的理想电压表放在圆环左侧绕过螺线管外接在 $A, B$ 两点，与放在圆环右侧绕过螺线管外接在 $A, B$ 两点，两次电压表的读数居然**不相同**！试分别算出两次理想电压表的读数，彻底想通为什么在涡旋电场里连电压表读数都跟表笔走哪边有关！

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：整个圆环包住了螺线管面积 $\pi R^2$，总感生电动势 $\mathcal{E} = \pi R^2 k$（向里增强，由楞次定律知为**逆时针**）均匀分布在左右两个半圆上（每个半圆各自产生 $\mathcal{E}/2 = \frac{1}{2}\pi R^2 k$ 的感生电动势！）。而理想电压表内阻极大（流过电压表支路的电流 $I_V = 0$），**电压表的读数本质上是流过表头微弱电流对应的表笔支路总电动势与圆环半支路形成的闭合小回路（该小回路不包围螺线管，磁通变化为零！）**！

**完整解答**：

1. 整个圆环包围螺线管截面积 $\pi R^2$，总感生电动势大小为 $\mathcal{E} = \pi R^2 k$，方向**逆时针**（从上顶点 $A$ 经左半圆流向下顶点 $B$，再经右半圆流回 $A$）。圆环总电阻为 $R_1 + R_2 = 4R_0$，故逆时针感应电流为：

   $$
   I = \frac{\mathcal{E}}{R_1 + R_2} = \frac{\pi R^2 k}{4R_0}
   $$

2. **揭秘理想电压表的左、右不同读数**：
   - **当电压表表笔摆在左侧**（与左半圆弧 $R_1 = R_0$ 围成闭合月牙小回路，**该月牙回路没有包住中间的螺线管，穿过它的磁通变化率为 $0$！**）：
     沿这圈月牙回路列基尔霍夫回路方程（电压表支路电流为 $0$，其承受的电压即读数 $\lvert U_{V,\text{左}}\rvert$ 必等于左半圆弧上的电阻欧姆压降 $I R_1$！）：

     $$
     U_{V,\text{左}} = I R_1 = \frac{\pi R^2 k}{4R_0}\cdot R_0 = \frac{1}{4}\pi R^2 k \quad (B\text{ 端对左表为高电位})
     $$

   - **当电压表表笔改摆到右侧**（与右半圆弧 $R_2 = 3R_0$ 围成不包螺线管的右侧月牙小回路，磁通变化率同样为 $0$！）：
     同理，右侧电压表读数直接等于右半圆弧上的电阻欧姆压降 $I R_2$：

     $$
     U_{V,\text{右}} = I R_2 = \frac{\pi R^2 k}{4R_0}\cdot 3R_0 = \frac{3}{4}\pi R^2 k \quad (A\text{ 端对右表为高电位！})
     $$

   你看：不仅两次读数大小一个是 $\frac{1}{4}\mathcal{E}$、一个是 $\frac{3}{4}\mathcal{E}$（加起来正好等于整圈包住螺线管的总电动势 $\mathcal{E}$！），连正负偏转方向都是反的！为什么？因为左表线和右表线这两条测量导线合起来本身就围住了螺线管，测量引线自己里面也感应出了涡旋电动势！这就是“涡旋电场非保守、不能定义与路径无关的单值电势”在实验室示波器和电压表上最震撼的真实体现。

**易错提醒**：只要记住黄金判据——**看电压表引线与哪一段被测导体围成的闭合小回路“没有包住变化磁场”**，在那个无磁通变化的小回路里，电压表读数就直接等于那一段导体的欧姆压降 $IR_{\text{该段}}$！

</details>
