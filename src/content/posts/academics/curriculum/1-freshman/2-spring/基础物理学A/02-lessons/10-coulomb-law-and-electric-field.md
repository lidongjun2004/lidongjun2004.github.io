---
title: "第 10 讲：库仑定律、电场强度与连续电荷微元叠加"
description: "从电荷的四大基本性质与库仑定律出发，建立静电场概念，完整推导带电直棒、圆环、圆盘与无限大平面的场强微元积分，并掌握电偶极子力学规律。"
date: 2026-08-27
updated: 2026-12-02
---

从这一讲开始我们正式跨入电磁学。如果两个电荷隔着真空相距一米，根本没有绳子或弹簧相连，它们凭什么能互相推拉？早期物理学曾以为这是一种不需要媒介、瞬间跨越空间的“超距作用”；直到法拉第和麦克斯韦彻底扭转了物理图像：**电荷在周围空间激发了一种真实存在的客观物质——电场（具有能量、动量，并以有限光速 $c$ 传播），另一颗电荷感受到的力，是它所在位置的局部电场直接施加给它的。**

在学高斯定理的“走捷径”之前，我们必须先把静电学最保底、对任何形状都管用的硬功夫——**库仑定律 + 场强微元矢量积分**练熟。只要电荷分布不够对称（比如一根有限长的带电细棒或半个圆环），微元积分就是考场上唯一的解法。

## 电荷的四条基本性质与库仑定律

先钉死自然界中电荷的四条实验定律（常在选择题第一道概念辨析出现）：

1. **正负两类电荷**：同号相斥，异号相吸。
2. **电荷量子化**：任何宏观带电体的电量都是元电荷 $e \approx 1.602\times 10^{-19}\,\mathrm{C}$ 的整数倍，即 $q = \pm Ne$（微观强子内部的夸克虽带有 $\pm\frac{1}{3}e, \pm\frac{2}{3}e$ 分数电荷，但受色禁闭限制无法单独自由存在；宏观带电体因 $N$ 极大，计算时可视作连续分布）。
3. **电荷守恒定律**：在与外界无电荷交换的孤立系统中，正负电荷的**代数和**在任何物理、化学或高能核反应过程中永远保持不变（例如正负电子对湮灭 $e^+ + e^- \to 2\gamma$，净电荷从 $+e + (-e) = 0$ 变成 $0$，电荷可以成对产生或湮灭，但净代数和绝不改变）。
4. **电荷的相对论不变性**：与相对论中随速度增长的动量和总能量完全不同，**一个粒子的电荷量 $q$ 是严格的洛伦兹不变量，与它的运动速度有多快毫无关系！** 最铁的证据就在身边：氢分子 $\mathrm{H_2}$ 和氦原子 $\mathrm{He}$ 里都含 2 个质子和 2 个电子，氦原子核内质子的热运动与核运动速度远高于氢分子中的质子，而整块物质却保持着精度高达 $10^{-20}$ 以上的严格电中性！

在真空中，两个**静止点电荷** $q_1, q_2$ 相距 $r$ 时，$q_1$ 施于 $q_2$ 的静电力服从**库仑定律**：

$$
\boldsymbol{F}_{12} = \frac{1}{4\pi\varepsilon_0}\frac{q_1 q_2}{r^2}\boldsymbol{e}_{12} = \frac{1}{4\pi\varepsilon_0}\frac{q_1 q_2}{r^3}\boldsymbol{r}_{12}
$$

其中 $\boldsymbol{r}_{12}$ 是从施力电荷 $q_1$ 指向受力电荷 $q_2$ 的位矢（把 $q_1, q_2$ 连同正负号一起代入：同号积为正，力沿 $\boldsymbol{e}_{12}$ 排斥；异号积为负，力反向吸引，自动包揽方向！）。比例系数 $k = \dfrac{1}{4\pi\varepsilon_0} \approx 8.99\times 10^9\,\mathrm{N\cdot m^2/C^2}$，其中真空介电常量（电容率）$\varepsilon_0 \approx 8.85\times 10^{-12}\,\mathrm{C^2/(N\cdot m^2)}$（或记更常用的单位 $\mathrm{F/m}$）。注意库仑定律只对**点电荷**（带电体线度远小于间距 $r$）直接成立；两个靠得很近的带电金属球，表面电荷会因同性相斥或异性相吸重新移位分布，间距 $r$ 取球心距时实际库仑力不再严格等于 $kq_1q_2/r^2$！

## 电场强度与试探电荷条件

为了剥离受力电荷自身的干扰，我们在空间场点 $P$ 放入一颗**试探电荷 $q_0$**，定义该点的**电场强度 $\boldsymbol{E}$** 为：

$$
\boldsymbol{E} = \lim_{q_0 \to 0}\frac{\boldsymbol{F}}{q_0}
$$

单位是 $\mathrm{N/C}$ 或等价的 $\mathrm{V/m}$。为什么定义里必须带极限 $q_0 \to 0$（且体积足够小）？看北航第 17 讲课件的经典思考题：用丝线悬挂一颗带正电的金属球，想测它水平面内某点 $P$ 的原场强 $E$，如果在 $P$ 点放入一个有限大的正电荷 $q$ 并测出比值 $F/q$，由于 $q$ 会把丝线悬挂的正电球**往远处推偏**（且使球上正电荷挤向远端），距离变大导致实测比值 **$F/q < E$**；反之若放入有限大的负电荷把球吸过来，实测 $F/q > E$！只有要求 $q_0 \to 0$，才不会扰动原有场源电荷的分布。一旦测出 $\boldsymbol{E}$，任何点电荷 $q$ 放在此处受到的电场力就是 $\boldsymbol{F} = q\boldsymbol{E}$（正电荷受力与 $\boldsymbol{E}$ 同向，负电荷反向）。

单个静止点电荷 $q$ 在距其 $r$ 处激发的电场强度为：

$$
\boldsymbol{E} = \frac{1}{4\pi\varepsilon_0}\frac{q}{r^2}\boldsymbol{e}_r
$$

## 连续带电体场强微元积分：四大必背标准模型

当电荷连续分布在一条线（线密度 $\lambda = \mathrm{d}q/\mathrm{d}l$）、一个面（面密度 $\sigma = \mathrm{d}q/\mathrm{d}S$）或一个体（体密度 $\rho = \mathrm{d}q/\mathrm{d}V$）上时，切记：**$\mathrm{d}\boldsymbol{E} = \dfrac{\mathrm{d}q}{4\pi\varepsilon_0 r^2}\boldsymbol{e}_r$ 是矢量，不同电荷元到场点 $P$ 的方向各不相同，绝对不能直接把标量大小 $\int \mathrm{d}E$ 加起来！** 必须严格执行五步套路：

1. 选坐标，切电荷微元 $\mathrm{d}q$，写出微元场强大小 $\mathrm{d}E$ 并画在图上；
2. **先看对称性**：能成对抵消的分量直接判零，不能抵消的分量逐一投影成 $\mathrm{d}E_x = \mathrm{d}E\cos\theta$、$\mathrm{d}E_y = \mathrm{d}E\sin\theta$；
3. **统一积分变量**（把 $r, x, \theta$ 全部换算成同一个最顺手的角度或长度变量！）；
4. 定上下限积分；
5. 做远场（$r \to \infty$ 退化为点电荷）或无穷大极限验算！

下面四个标准模型既是推导母题，它们的最终结论又是后面做叠加题必须脱口而出的积木：

### 模型一：有限长均匀带电直导线（角度变量代换神技）

长为 $L$ 的直细棒均匀带电，线密度为 $+\lambda$。求距棒垂直距离为 $a$ 的场点 $P$ 处的电场强度（设从场点 $P$ 向直棒作垂线，垂足为 $O$，棒两端对 $P$ 点的张角——这里采用和第 14 讲有限长载流导线完全一致的极简夹角约定：设微元到垂足 $O$ 的坐标为 $y$，$P$ 与微元连线和垂线 $OP$ 的有向夹角为 $\beta \in [\beta_1, \beta_2]$，若两端在垂足两侧则 $\beta_1 < 0 < \beta_2$；或者用连线与棒正向夹角 $\theta \in [\theta_1, \theta_2]$）。

我们用垂线夹角 $\beta$ 算一次，你会发现连根号都不用积！在坐标 $y$ 处取微元 $\mathrm{d}q = \lambda\,\mathrm{d}y$，利用直角三角形三组极简代换：

$$
y = a\tan\beta \implies \mathrm{d}y = a\sec^2\beta\,\mathrm{d}\beta, \qquad r = \sqrt{a^2 + y^2} = a\sec\beta
$$

奇迹出现了：分母里的 $r^2 = a^2\sec^2\beta$ 和分子里的 $\mathrm{d}y = a\sec^2\beta\,\mathrm{d}\beta$ 直接把讨厌的 $\sec^2\beta$ **约得干干净净**！

$$
\mathrm{d}E = \frac{\lambda\,\mathrm{d}y}{4\pi\varepsilon_0 r^2} = \frac{\lambda a\sec^2\beta\,\mathrm{d}\beta}{4\pi\varepsilon_0 a^2\sec^2\beta} = \frac{\lambda}{4\pi\varepsilon_0 a}\,\mathrm{d}\beta
$$

投影到垂直于棒方向（$x$ 轴背离棒）和平行于棒方向（$y$ 轴正向，微元在 $+y$ 时向 $-y$ 推 $P$ 点）：

$$
E_\perp = \int_{\beta_1}^{\beta_2} \mathrm{d}E\cos\beta = \frac{\lambda}{4\pi\varepsilon_0 a}(\sin\beta_2 - \sin\beta_1), \qquad E_\parallel = \int_{\beta_1}^{\beta_2} (-\mathrm{d}E\sin\beta) = \frac{\lambda}{4\pi\varepsilon_0 a}(\cos\beta_2 - \cos\beta_1)
$$

立刻取两个高频特例：

- **$P$ 在中垂线上**（$\beta_1 = -\beta_0,\; \beta_2 = +\beta_0$）：平行分量 $E_\parallel = 0$，垂直分量 $E_\perp = \dfrac{\lambda\sin\beta_0}{2\pi\varepsilon_0 a} = \dfrac{Q}{4\pi\varepsilon_0 a\sqrt{a^2 + (L/2)^2}}$；
- **无限长均匀带电直线**（$\beta_1 = -\pi/2,\; \beta_2 = +\pi/2$）：$E_\parallel = 0$，径向场强直接化为必背公式：

  $$
  E = \frac{\lambda}{2\pi\varepsilon_0 a}
  $$

  （半无限长直导线端点正上方一侧则是 $\beta_1 = 0, \beta_2 = \pi/2$，注意此时 $E_\perp = E_\parallel = \dfrac{\lambda}{4\pi\varepsilon_0 a}$，两个分量相等，合场强与棒成 $45^\circ$ 角！）

### 模型二：均匀带电细圆环轴线上的电场（极值点必记！）

半径为 $R$、总带电量为 $q$ 的均匀细圆环，求过环心垂直于环面的轴线上距环心 $x$ 处 $P$ 点的场强。
在环上任取微元 $\mathrm{d}q$，它到 $P$ 点的距离恒为 $r = \sqrt{R^2 + x^2}$！由圆对称性，垂直于轴线的径向分量成对抵消，只剩沿轴线投影 $\mathrm{d}E_x = \mathrm{d}E\cos\alpha = \dfrac{\mathrm{d}q}{4\pi\varepsilon_0(R^2+x^2)}\cdot\dfrac{x}{\sqrt{R^2+x^2}}$。由于 $R$ 和 $x$ 对整圈积分都是常数，$\oint \mathrm{d}q = q$，一步写出：

$$
E(x) = \frac{qx}{4\pi\varepsilon_0(R^2 + x^2)^{3/2}}
$$

盯紧这个函数的三个特征：① **环心处 $x = 0$ 时 $E(0) = 0$**；② **远场 $x \gg R$ 时**，$R^2$ 可略，退化为点电荷场强 $\dfrac{q}{4\pi\varepsilon_0 x^2}$；③ 既然 $x=0$ 和 $x\to\infty$ 场强都是零，中间必有极大值！对 $x$ 求导令 $\mathrm{d}E/\mathrm{d}x = 0$，得 $(R^2+x^2) - 3x^2 = 0 \implies$ **在 $x = \pm\dfrac{\sqrt{2}}{2}R$ 处轴向场强取得最大值**！

### 模型三与四：均匀带电圆盘轴线 $\to$ 无限大均匀带电平面

半径为 $R$、电荷面密度为 $\sigma$ 的均匀薄圆盘，求轴线上 $x > 0$ 处的场强。千万别用二重积分，直接把圆盘切成无数个半径为 $r$、宽为 $\mathrm{d}r$ 的**同心细圆环**（微环电量 $\mathrm{d}q = \sigma\cdot 2\pi r\,\mathrm{d}r$），直接套上面模型二的结论累加：

$$
E(x) = \int_0^R \frac{x(\sigma\cdot 2\pi r\,\mathrm{d}r)}{4\pi\varepsilon_0(r^2 + x^2)^{3/2}} = \frac{\sigma x}{4\varepsilon_0}\int_0^R \frac{\mathrm{d}(r^2 + x^2)}{(r^2 + x^2)^{3/2}} = \frac{\sigma}{2\varepsilon_0}\left(1 - \frac{x}{\sqrt{R^2 + x^2}}\right)
$$

（若 $x$ 可正可负，把分子 $x$ 写成 $x/\lvert x\rvert$ 即可。）现在令圆盘半径推向无穷大 $R \to \infty$（或者场点贴近盘面 $x \ll R$），括号里的第二项 $x/\sqrt{R^2+x^2} \to 0$，瞬间导出电磁学出镜率第一名的公式——**无限大均匀带电平面两侧的匀强电场**：

$$
E = \frac{\sigma}{2\varepsilon_0}
$$

方向垂直于平面（+$\sigma$ 向两侧对称穿出，-$\sigma$ 向两侧穿入），大小**与离平面的距离完全无关**！遇到两块平行无限大带电平面（如面密度 $+\sigma$ 与 $-\sigma$，或 2020 春填空第 6 题 $-2\sigma_0$ 与 $+\sigma_0$），只需把空间划成左、中、右三个区，每块板单独贡献 $\sigma_i/(2\varepsilon_0)$ 按方向做标量代数加减，十秒出答案！

**思考与小练 1**（均匀带电圆弧圆心场强通式推导）：一段半径为 $R$、圆心角为 $\theta_0$（$0 < \theta_0 \le 2\pi$）、电荷线密度为 $+\lambda$ 的均匀带电细圆弧，求圆心 $O$ 处的电场强度大小 $E_O$。验证半圆弧（$\theta_0 = \pi$）、四分之一圆弧（$\theta_0 = \pi/2$）与完整圆环（$\theta_0 = 2\pi$）的结果。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：以圆弧的角平分线为对称轴建立 $x$ 轴！在偏离对称轴角度 $\varphi \in [-\theta_0/2, +\theta_0/2]$ 处取弧长微元 $\mathrm{d}l = R\,\mathrm{d}\varphi$，电量 $\mathrm{d}q = \lambda R\,\mathrm{d}\varphi$，垂直于角平分线的分量成对抵消，只需积分 $\cos\varphi$！

**完整解答**：

每个微元在圆心产生的场强大小为 $\mathrm{d}E = \dfrac{\lambda R\,\mathrm{d}\varphi}{4\pi\varepsilon_0 R^2} = \dfrac{\lambda}{4\pi\varepsilon_0 R}\,\mathrm{d}\varphi$，沿角平分线背离圆弧方向的投影积分得：

$$
E_O = \int_{-\theta_0/2}^{\theta_0/2} \frac{\lambda}{4\pi\varepsilon_0 R}\cos\varphi\,\mathrm{d}\varphi = \frac{\lambda\sin(\theta_0/2)}{2\pi\varepsilon_0 R}
$$

代入验证三个高频特例：

- **半圆弧**（$\theta_0 = \pi$）：$\sin(\pi/2) = 1 \implies E_O = \dfrac{\lambda}{2\pi\varepsilon_0 R}$（恰好等于同线密度无限长直导线在距离 $R$ 处的场强数值！但若题目给的是半圆弧**总电量 $Q$**，注意 $\lambda = Q/(\pi R)$，代入得 $E_O = \dfrac{Q}{2\pi^2\varepsilon_0 R^2}$，分母有两个 $\pi$！）；
- **四分之一圆弧**（$\theta_0 = \pi/2$）：$\sin(\pi/4) = \sqrt{2}/2 \implies E_O = \dfrac{\sqrt{2}\lambda}{4\pi\varepsilon_0 R}$；
- **完整圆环**（$\theta_0 = 2\pi$）：$\sin\pi = 0 \implies E_O = 0$，完美自洽！

**易错提醒**：看清题干给的是线密度 $\lambda$ 还是总电量 $Q$！给总电量 $Q$ 时必须代换 $\lambda = Q / (R\theta_0)$，别把半圆弧周长错当成 $2\pi R$。

</details>

## 电偶极子的电场、外场力矩与电势能

相距为 $l$ 的两个等量异号点电荷 $-q$ 和 $+q$，当场点距离 $r \gg l$ 时组成的系统称为**电偶极子**（所有极性水分子、电介质微观极化单元的原型）。定义**电偶极矩矢量**为：

$$
\boldsymbol{p}_e = q\boldsymbol{l}
$$

**铁律方向：位矢 $\boldsymbol{l}$ 规定由负电荷 $-q$ 指向正电荷 $+q$**！（后面第 15 讲磁偶极矩和分子偶极子全靠这个方向定正负。）

1. **电偶极子自身在远场（$r \gg l$）激发的电场**（用 $+q$ 和 $-q$ 两点电荷场叠加并作二项式一阶泰勒展开 $(1 \mp \frac{l}{2r})^{-2} \approx 1 \pm \frac{l}{r}$ 即得）：
   - **连线延长线上**（距中心 $r$）：$\boldsymbol{E}_{\parallel} = \dfrac{1}{4\pi\varepsilon_0}\dfrac{2\boldsymbol{p}_e}{r^3}$（与 $\boldsymbol{p}_e$ **同向**，系数为 $2$）；
   - **中垂面上**（距中心 $r$）：$\boldsymbol{E}_{\perp} = -\dfrac{1}{4\pi\varepsilon_0}\dfrac{\boldsymbol{p}_e}{r^3}$（与 $\boldsymbol{p}_e$ **反向**，大小为延长线同距离处的一半）。注意电偶极子的场强按 **$1/r^3$** 衰减，比单个点电荷的 $1/r^2$ 快一阶，因为正负电荷的主项在远处互相抵消了！
2. **电偶极子置于外加匀强电场 $\boldsymbol{E}$ 中的受力与能量**：
   - **合力为零**：$\boldsymbol{F} = +q\boldsymbol{E} + (-q\boldsymbol{E}) = \boldsymbol{0}$（所以在匀强外场中质心不发生加速平动；若在非匀强外场中，两端场强不等，合力不为零，偶极子会被拉向强场区！）；
   - **力偶矩使 $\boldsymbol{p}_e$ 转向 $\boldsymbol{E}$**：一对等大反向不共线的力对中心的力矩为（设 $\boldsymbol{p}_e$ 与 $\boldsymbol{E}$ 夹角为 $\theta$）：

     $$
     \boldsymbol{M} = \boldsymbol{p}_e\times\boldsymbol{E}, \qquad M = p_e E\sin\theta
     $$

   - **在外场中的相互作用电势能**（约定 $\theta = \pi/2$ 即 $\boldsymbol{p}_e \perp \boldsymbol{E}$ 时势能为零）：

     $$
     W = -\boldsymbol{p}_e\cdot\boldsymbol{E} = -p_e E\cos\theta
     $$

     一眼看出第 4 讲势能稳定性的呼应：当 $\theta = 0$（$\boldsymbol{p}_e$ 与 $\boldsymbol{E}$ 同向）时，$M = 0$ 且 $W = -p_e E$ 最低，处于**稳定平衡**；当 $\theta = \pi$（反向）时，$M = 0$ 但 $W = +p_e E$ 最高，处于**不稳定平衡**！

**思考与小练 2**（2024 春期末填空题第 6 题真题：线电荷与球电荷的矢量场叠加）：一条电荷线密度为 $\lambda$ 的无限长均匀带电直线垂直穿过纸面上的 $A$ 点；一个总带电量为 $Q$ 的均匀带电球体（半径小于 $a$），其球心位于纸面上的 $O$ 点。已知 $\triangle AOP$ 是边长为 $a$ 的等边三角形。若要使 $P$ 点处的合电场强度方向**严格垂直于连线 $OP$**，试求 $\lambda$ 与 $Q$ 的大小关系，并判断 $\lambda$ 与 $Q$ 是同号还是异号电荷。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：均匀带电球体在球外 $P$ 点（距球心 $a$）激发的场强 $\boldsymbol{E}_Q$ 等效于集中在球心的点电荷，方向严格沿着连线 $OP$！既然合场强 $\boldsymbol{E} = \boldsymbol{E}_Q + \boldsymbol{E}_\lambda$ 要垂直于 $OP$，意味着**两者在 $OP$ 方向上的分量必须等大反向恰好抵消**！

**完整解答**：

1. **先判符号**：在等边三角形 $\triangle AOP$ 中，$\angle APO = 60^\circ$。
   假定 $Q > 0$，则球体在 $P$ 点的场强 $\boldsymbol{E}_Q$ 沿 $OP$ 向外（背离 $O$），大小为 $E_Q = \dfrac{\lvert Q\rvert}{4\pi\varepsilon_0 a^2}$。
   要抵消这个沿 $OP$ 向外的分量，无限长直线 $A$ 在 $P$ 点产生的场强 $\boldsymbol{E}_\lambda$（沿连线 $AP$ 方向）在 $OP$ 上的投影必须指向 $O$（即 $\boldsymbol{E}_\lambda$ 必须指向 $A$ 点！），因此直线必须带负电（$\lambda < 0$）。反之若 $Q < 0$ 则 $\lambda > 0$。故 $\lambda$ 与 $Q$ 必为**异号**电荷。

2. **再算大小关系**：无限长带电直线在距其 $a$ 的 $P$ 点产生的场强大小为 $E_\lambda = \dfrac{\lvert\lambda\rvert}{2\pi\varepsilon_0 a}$。由于 $\angle APO = 60^\circ$，它在 $OP$ 方向上的反投影分量为 $E_\lambda\cos 60^\circ$。令 $OP$ 方向合分量为零：

   $$
   E_\lambda\cos 60^\circ = E_Q \implies \frac{\lvert\lambda\rvert}{2\pi\varepsilon_0 a}\cdot\frac{1}{2} = \frac{\lvert Q\rvert}{4\pi\varepsilon_0 a^2}
   $$

   两边消去 $4\pi\varepsilon_0 a$，即得数量关系：

   $$
   \lvert\lambda\rvert = \frac{\lvert Q\rvert}{a}
   $$

**易错提醒**：看清无限长直导线的分母是 **$2\pi\varepsilon_0 a$**（一次方），而球外点电荷等效场的分母是 **$4\pi\varepsilon_0 a^2$**（二次方），乘上 $\cos 60^\circ = 1/2$ 后系数 $4\pi\varepsilon_0$ 刚好全约掉，连 $\pi$ 都不剩！

</details>

**思考与小练 3**（挖缺口对称环的“补全负电荷”秒杀法）：一个半径为 $R$ 的绝缘细圆环均匀带有线密度为 $+\lambda$ 的正电荷。现从环上截去极小的一段弧长 $\Delta l\;(\Delta l \ll R)$，其余部分电荷分布保持不变。求圆心 $O$ 处的电场强度大小和方向，以及若在圆心放一颗质量为 $m$、带电量为 $-q\;(q > 0)$ 的负电粒子，受到的静电力是多少？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：如果硬对缺口圆环从 $\Delta\theta/2$ 积分到 $2\pi - \Delta\theta/2$ 太慢了！直接用**场强叠加补偿法**：【缺口圆环】=【完整均匀带电圆环】+【缺口处补上一段线密度为 $-\lambda$ 的微小点电荷 $\Delta q' = -\lambda\Delta l$】！

**完整解答**：

完整均匀圆环在圆心 $O$ 产生的场强为零：$\boldsymbol{E}_{\text{整环}} = \boldsymbol{0}$。
由于 $\Delta l \ll R$，截去的小段可视为带电量 $\Delta q = +\lambda\Delta l$ 的点电荷。由 $\boldsymbol{E}_{\text{缺口环}} + \boldsymbol{E}_{\Delta q} = \boldsymbol{E}_{\text{整环}} = \boldsymbol{0}$，立得：

$$
\boldsymbol{E}_{\text{缺口环}} = -\boldsymbol{E}_{\Delta q}
$$

大小为：

$$
E_O = \frac{\lambda\Delta l}{4\pi\varepsilon_0 R^2}
$$

方向**由圆心 $O$ 指向缺口中心**（因为缺口对面那一段正电荷没人抵消它了，把正试探电荷往缺口方向推！）。
在圆心放入负电荷 $-q$，受力与 $\boldsymbol{E}_O$ 反向，大小为 $F = \dfrac{q\lambda\Delta l}{4\pi\varepsilon_0 R^2}$，方向背离缺口指向缺口正对侧。

**易错提醒**：但凡遇到“完整对称带电体挖掉一小块 / 挖去一个球腔”，永远优先想“完整体 + 反号填补块”，两行顶十行积分！

</details>
