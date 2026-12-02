---
title: "第 2 讲：牛顿定律、变力微分方程与非惯性参考系"
description: "把牛顿第二定律从常力代数式升级为变力动力学微分方程求解器，掌握滑轮约束建模、平动惯性力及匀速转动系中的离心力与科里奥利力。"
date: 2026-08-27
updated: 2026-12-02
---

在高中，牛顿第二定律几乎总是写成 $F = ma$，已知恒力算恒定加速度，再套匀变速公式完事。但在真实世界里，空气阻力跟速度 $v$ 有关，弹簧弹力跟位置 $x$ 有关，交变电磁力跟时间 $t$ 有关——加速度每时每刻都在变。更麻烦的是，如果我们站在加速上升的电梯里或者自转的地球表面做实验，$\boldsymbol{F} = m\boldsymbol{a}$ 甚至连成立都不成立了。

这一讲我们解决两件事：第一，在惯性系里怎么列受力约束方程、怎么用分离变量法解三类变力微分方程；第二，一旦跳进平动或转动的非惯性系，怎样用虚构但极其好用的**惯性力**（包括离心惯性力和科里奥利力）把动力学方程救回来。

## 牛顿三定律与隔离体建模铁律

牛顿三定律构成了经典力学的完整逻辑框架：

1. **牛顿第一定律（惯性定律）**：孤立质点保持静止或匀速直线运动状态。它并不是第二定律在 $\boldsymbol{F}=\boldsymbol{0}$ 时的特例，而是**定义了惯性参考系的存在**——凡是第一定律成立的参考系都叫惯性系，一切相对于惯性系做匀速直线运动的参考系也都是惯性系（**伽利略相对性原理**：一切力学规律在所有惯性系中形式完全相同，无法通过任何内部力学实验区分静止与匀速直线运动）。
2. **牛顿第二定律**：在惯性系中，质点动量的时间变化率等于所受合外力：

   $$
   \boldsymbol{F} = \frac{\mathrm{d}\boldsymbol{p}}{\mathrm{d}t} = \frac{\mathrm{d}(m\boldsymbol{v})}{\mathrm{d}t}
   $$

   在低速且质量 $m$ 恒定时化为 $\boldsymbol{F} = m\boldsymbol{a}$。它具有**瞬时性、矢量性和独立性**。
3. **牛顿第三定律**：两个物体间的作用力与反作用力 $\boldsymbol{F}_{12} = -\boldsymbol{F}_{21}$，等大、反向、共线、**同性质**（弹力的反作用力必是弹力，摩擦力的反作用力必是摩擦力），且分别作用在两个不同物体上，绝不能在同一物体的受力图里抵消。

列动力学方程最容易翻车的环节是**约束关联加速度**与**静摩擦力误判**：

- 画隔离体受力图时，只画研究对象真实受到的重力、弹力（法向支持力 $N$、绳张力 $T$）和摩擦力，**绝对不能画“向心力”或“下滑力”**——向心力只是真实合力在法向的投影效果 $\sum F_n = mv^2/\rho$；
- 滑动摩擦力大小固定为 $f_k = \mu_k N$，而**静摩擦力 $0 \le f_s \le \mu_s N$ 是被动力**，除非题目明确处于“临界即将滑动”状态，否则绝不能直接写 $f_s = \mu_s N$，必须当作未知量由动力学方程解出；
- 遇到轻滑轮与不可伸长轻绳，轻滑轮质量为零意味着两侧绳张力必相等（$2T - T_{\text{轴}} = 0\cdot a$，同一根轻绳跨过光滑轻滑轮张力处处相等），而各物块的加速度必须对同一个地面惯性系写出关联式。

**思考与小练 1**（2024 春期末选择题第 1 题真题）：一条不可伸长的轻绳跨过轻滑轮（滑轮与轴间摩擦忽略），左端挂质量为 $m_1$ 的重物，右侧有一质量为 $m_2$ 的圆环套在绳上。当圆环**相对于绳子**以恒定加速度 $a_2$ 沿绳向下滑动时，求圆环与绳之间的滑动摩擦力 $f$ 大小。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：由于绳和滑轮质量均为零，绳子本身不能承受净合力——左端拉绳的张力 $T$ 与右端圆环给绳向下的摩擦力 $f$ 必须时刻相等（$T = f$）！接着只需用相对运动把圆环对地的真实向下加速度用绳子运动加速度表示出来即可。

**完整解答**：

设左端重物 $m_1$ 对地向上的加速度为 $a_1$（若实际向下则算出负值，不影响方程）。因为轻绳不可伸长，右侧绳子对地**向下**的加速度也是 $a_1$。
圆环相对右侧绳子向下的加速度为 $a_2$，由伽利略加速度变换（取竖直向下为右侧正方向），圆环**对地向下**的绝对加速度为：

$$
a_{2,\text{地}} = a_{\text{绳}} + a_{\text{环对绳}} = a_1 + a_2
$$

对重物 $m_1$（向上为正）和圆环 $m_2$（向下为正）分别列牛顿第二定律，并注意轻绳上张力 $T$ 等于环与绳间的摩擦力 $f$：

$$
f - m_1 g = m_1 a_1, \qquad m_2 g - f = m_2(a_1 + a_2)
$$

由第一式解出 $a_1 = \dfrac{f}{m_1} - g$，代入第二式：

$$
m_2 g - f = m_2\left(\frac{f}{m_1} - g + a_2\right) \implies f\left(1 + \frac{m_2}{m_1}\right) = m_2(2g - a_2)
$$

整理即得摩擦力大小：

$$
f = \frac{(2g - a_2)m_1 m_2}{m_1 + m_2}
$$

顺手做极限检验：若圆环死死抓紧绳子不滑（$a_2 = 0$），上式退化为熟悉的阿特伍德机张力公式 $f = \dfrac{2m_1 m_2 g}{m_1 + m_2}$；若圆环与绳完全光滑（$a_2$ 使分子为零？实际上光滑时 $m_1$ 自由下落 $a_1 = -g$，环也自由下落 $a_{2,\text{地}} = g$，故环相对向上加速的绳向下相对加速度 $a_2 = g - (-g) = 2g$，代入上式恰好得 $f = 0$），完美自洽！

**易错提醒**：最常见的错误是把题干里的“相对绳加速度 $a_2$”直接当成对地加速度代入 $m_2 g - f = m_2 a_2$。牛顿第二定律在地面系下只认对地绝对加速度！

</details>

## 三类变力动力学微分方程的固定套路

在一维直线运动中，如果力不是常数，千万不要慌——把 $a$ 写成导数，利用**分离变量法**把含同一变量的项全部移到等号同一侧积分即可。按力的自变量不同，一共只有三种标准套路：

1. **力只显含时间 $F = F(t)$**：写 $m\dfrac{\mathrm{d}v}{\mathrm{d}t} = F(t)$，移项积分 $\displaystyle\int_{v_0}^v \mathrm{d}v = \frac{1}{m}\int_{t_0}^t F(t)\,\mathrm{d}t$ 先算出 $v(t)$，再对时间积分一次得 $x(t)$。
2. **力只显含速度 $F = F(v)$**（典型如流体粘滞阻力 $-kv$ 或高速空气阻力 $-kv^2$）：
   - 若题目问 **$v$ 与时间 $t$ 的关系**，写 $m\dfrac{\mathrm{d}v}{\mathrm{d}t} = F(v)$，分离变量得：

     $$
     \int_{v_0}^v \frac{m\,\mathrm{d}v}{F(v)} = \int_{t_0}^t \mathrm{d}t = t - t_0
     $$

   - 若题目问 **$v$ 与位移 $x$ 的关系**（例如“滑行多远后速度减半”），**千万别先求 $v(t)$ 再积分，直接用链式消时神技 $a = \dfrac{\mathrm{d}v}{\mathrm{d}t} = \dfrac{\mathrm{d}v}{\mathrm{d}x}\dfrac{\mathrm{d}x}{\mathrm{d}t} = v\dfrac{\mathrm{d}v}{\mathrm{d}x}$**：

     $$
     mv\frac{\mathrm{d}v}{\mathrm{d}x} = F(v) \implies \int_{v_0}^v \frac{mv\,\mathrm{d}v}{F(v)} = \int_{x_0}^x \mathrm{d}x = x - x_0
     $$

3. **力只显含位置 $F = F(x)$**（如非线性弹簧 $-kx^2$、万有引力 $-GMm/r^2$）：同样直接上 $mv\dfrac{\mathrm{d}v}{\mathrm{d}x} = F(x)$，两边同时乘 $\mathrm{d}x$ 积分：

   $$
   \int_{v_0}^v mv\,\mathrm{d}v = \int_{x_0}^x F(x)\,\mathrm{d}x \implies \frac{1}{2}mv^2 - \frac{1}{2}mv_0^2 = \int_{x_0}^x F(x)\,\mathrm{d}x
   $$

   你看，这不就是第 4 讲要学的动能定理吗！

来看一个具体算例：质量 $m = 2\,\mathrm{kg}$ 的快艇熄火后初速度 $v_0 = 10\,\mathrm{m/s}$，受水阻力 $F = -4v^2\;(\mathrm{N})$。求快艇速度减到 $2\,\mathrm{m/s}$ 所用的时间 $t$ 与滑行的距离 $x$。

- 求时间：$2\dfrac{\mathrm{d}v}{\mathrm{d}t} = -4v^2 \implies \displaystyle\int_{10}^2 -\frac{\mathrm{d}v}{2v^2} = \int_0^t \mathrm{d}t \implies \left[\frac{1}{2v}\right]_{10}^2 = \frac{1}{4} - \frac{1}{20} = 0.2\,\mathrm{s}$；
- 求距离：$2v\dfrac{\mathrm{d}v}{\mathrm{d}x} = -4v^2 \implies \dfrac{\mathrm{d}v}{\mathrm{d}x} = -2 \implies x = \dfrac{10 - 2}{2} = 4\,\mathrm{m}$。实际上若继续算 $t \to \infty$，$v(t) = \dfrac{1}{2t + 0.1} \to 0$，但 $\int_{10}^0 \frac{-\mathrm{d}v}{2v} = \infty$，在平方阻力下快艇理论上能滑行无穷远而永不完全静止（直到低速时线性粘滞阻力 $-kv$ 接管为止）。

## 非惯性参考系与惯性力

### 平动加速参考系：平动惯性力 $-m\boldsymbol{a}_0$

设车厢参考系 $S'$ 相对于地面惯性系 $S$ 以加速度 $\boldsymbol{a}_0$ 做平动（无旋转）。质量为 $m$ 的物体真实受到的合外力为 $\boldsymbol{F}$。在地面系 $S$ 中有 $\boldsymbol{F} = m\boldsymbol{a}_{\text{绝}}$；根据伽利略加速度变换 $\boldsymbol{a}_{\text{绝}} = \boldsymbol{a}' + \boldsymbol{a}_0$（$\boldsymbol{a}'$ 是车厢内观察者看到的相对加速度），代入并把 $m\boldsymbol{a}_0$ 移到左边：

$$
\boldsymbol{F} + (-m\boldsymbol{a}_0) = m\boldsymbol{a}'
$$

这说明：只要在真实合外力 $\boldsymbol{F}$ 之外，人为给质量为 $m$ 的物体补加一个方向与参考系加速度 $\boldsymbol{a}_0$ **相反**的**平动惯性力**：

$$
\boldsymbol{F}_i = -m\boldsymbol{a}_0
$$

非惯性系 $S'$ 中的动力学方程在形式上就跟牛顿第二定律一模一样！特别当物体相对于车厢静止（$\boldsymbol{a}' = \boldsymbol{0}$）时，直接变成静力平衡方程 $\boldsymbol{F} + \boldsymbol{F}_i = \boldsymbol{0}$。对于连续体，这个虚拟力全部等效作用在物体的**质心**上。务必记住惯性力的本质：**它只是参考系自身加速造成的表观效应，没有施力物体，因此也绝对没有反作用力！**

### 匀速转动参考系：离心惯性力与科里奥利力

如果参考系 $S'$（例如角速度恒为 $\boldsymbol{\omega}$ 的旋转圆盘或自转的地球）相对惯性系 $S$ 匀速转动，情况会比平动多出一份惊喜。

回忆第 1 讲推导过的平面极坐标加速度公式：若一个质点在圆盘上沿径向槽滑动（相对转盘的径向速度为 $v'_r = \dot{r}$，相对角速度为 $0$，即随盘一起以 $\dot{\theta} = \omega$ 旋转），它在地面惯性系中的总加速度为 $\boldsymbol{a}_{\text{绝}} = (\ddot{r} - \omega^2 r)\boldsymbol{e}_r + 2\omega\dot{r}\boldsymbol{e}_\theta$。而在转盘上的观察者看来，质点只是沿着固定在盘上的径向槽直线运动，相对加速度只有 $\boldsymbol{a}' = \ddot{r}\boldsymbol{e}_r$！把 $\boldsymbol{F} = m\boldsymbol{a}_{\text{绝}}$ 改写成转盘系形式 $\boldsymbol{F} + \boldsymbol{F}_{\text{惯}} = m\boldsymbol{a}'$，移到左边的项立刻分成截然不同的两块：

$$
\boldsymbol{F} + m\omega^2 r\boldsymbol{e}_r - 2m\omega v'_r\boldsymbol{e}_\theta = m\boldsymbol{a}'
$$

推广到三维空间中任意方向的相对速度 $\boldsymbol{v}'$（设 $\boldsymbol{r}_\perp$ 为质点从转轴垂直引向质点的径向矢），匀速转动非惯性系中必须同时引入两个惯性力：

1. **惯性离心力**：

   $$
   \boldsymbol{F}_{\text{cf}} = -m\boldsymbol{\omega}\times(\boldsymbol{\omega}\times\boldsymbol{r}) = m\omega^2 \boldsymbol{r}_\perp
   $$

   只与质点离转轴的距离 $r_\perp$ 有关，与质点在转盘上动不动无关，方向永远**垂直于转轴背离轴心向外**。地球自转使得地面重力加速度 $\boldsymbol{g}$ 实际上是地心万有引力与微小离心惯性力的矢量和（在赤道处离心力最大，使赤道表观 $g$ 比两极略小约 $0.034\,\mathrm{m/s^2}$）。
2. **科里奥利力（Coriolis force）**：

   $$
   \boldsymbol{F}_{\text{cor}} = -2m\boldsymbol{\omega}\times\boldsymbol{v}'
   $$

   **只有当质点在转动系中有相对速度 $\boldsymbol{v}' \neq \boldsymbol{0}$（且不平行于转轴 $\boldsymbol{\omega}$）时才会出现！** 注意最前面的负号，判断方向时先用右手四指从转轴角速度 $\boldsymbol{\omega}$（地球自转 $\boldsymbol{\omega}$ 沿地轴指向**北极星**方向！）弯向相对速度 $\boldsymbol{v}'$，大拇指的反方向就是 $\boldsymbol{F}_{\text{cor}}$。由于 $\boldsymbol{F}_{\text{cor}} \perp \boldsymbol{v}'$，科里奥利力在转动系中**永远对质点不做功**，只负责让运动轨迹侧向偏转！

用它一秒就能看透三个著名地球自转现象：

- **北半球水平运动向右偏**：北半球地轴 $\boldsymbol{\omega}$ 有竖直向上的分量 $\omega\sin\varphi\,\boldsymbol{e}_{\text{上}}$（$\varphi$ 为北纬纬度）。当河水或气流在水平面内以 $\boldsymbol{v}'$ 流动时，$-2m(\omega\sin\varphi\,\boldsymbol{e}_{\text{上}})\times\boldsymbol{v}'$ 恰好指向前进方向的**右侧**！所以北半球河流右岸冲刷更陡，气旋呈逆时针旋转；南半球则恰好向左偏。
- **高塔自由落体偏东**：在北纬 $\varphi$ 处自由释放重物，下落初段 $\boldsymbol{v}'$ 竖直向下（指向地心），而地球自转 $\boldsymbol{\omega}$ 指向正北斜向上（水平向北分量为 $\omega\cos\varphi$）。算 $-\boldsymbol{\omega}\times\boldsymbol{v}'$：$\boldsymbol{\omega}_{\text{北}}\times\boldsymbol{v}'_{\text{下}}$ 指向正西，添上负号后**科里奥利力严格指向正东**！直觉上更好懂：塔顶离地轴更远，原本随地球向东转的线速度比塔底地面稍大，落下来自然超前落在塔底东侧。
- **傅科摆（Foucault pendulum）**：单摆摆球水平往复摆动时不断受到向右（北半球）的科里奥利力，使摆动平面相对于地面缓慢顺时针旋转（旋转角速度大小为 $\omega\sin\varphi$），1851 年傅科在巴黎先贤祠正是用这根大摆直接“看见”了地球自转，彻底证明地球是一个非惯性系。

**思考与小练 2**（改编自 2013 春期末选择题第 4 题，平动非惯性系速算）：在以加速度 $a_0 = g/2$ 竖直加速上升的电梯内，有一固定水平光滑桌面。质量为 $m$ 的滑块 $A$ 放在桌面上，通过跨过桌边光滑轻定滑轮的细绳与悬挂在桌边外质量同为 $m$ 的重物 $B$ 相连。释放后求细绳中的张力 $T$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：如果选地面系，$A$ 既有水平加速度又有竖直牵连加速度 $g/2$，列式容易乱；直接选**电梯非惯性系**，只需给每个质量为 $m$ 的物体附加一个竖直向下的平动惯性力 $F_i = ma_0 = mg/2$，相当于整间电梯里的“等效重力加速度”变成了 $g_{\text{eff}} = g + a_0 = \dfrac{3}{2}g$！

**完整解答**：

以电梯为参考系，滑块 $A$ 相对桌面水平向右加速，重物 $B$ 相对电梯竖直向下加速，且相对加速度大小相等，设为 $a'$。

- 对桌面滑块 $A$：竖直方向重力 $mg$ 与向下的惯性力 $ma_0$ 被支持力平衡；水平方向不受惯性力（因为 $\boldsymbol{a}_0$ 纯竖直），故：

  $$
  T = ma'
  $$

- 对悬挂重物 $B$：受向下重力 $mg$、向下平动惯性力 $ma_0 = \dfrac{1}{2}mg$ 和向上张力 $T$：

  $$
  mg + \frac{1}{2}mg - T = ma'
  $$

两式相加得 $\dfrac{3}{2}mg = 2ma' \implies a' = \dfrac{3}{4}g$，代回第一式立得绳张力：

$$
T = \frac{3}{4}mg
$$

**易错提醒**：平动惯性力 $-m\boldsymbol{a}_0$ 是矢量，只加在与 $\boldsymbol{a}_0$ 反平行的方向上！桌面上的滑块 $A$ 在水平方向千万不能凭空也加上 $ma_0$。

</details>

**思考与小练 3**（赤道落体偏东定量计算）：在地球赤道（纬度 $\varphi = 0$，自转角速度为 $\omega$）处，从高为 $h$（$h \ll R_{\text{地}}$）的铁塔顶端相对地面静止释放一小球。忽略空气阻力及 $\omega^2$ 二阶微量，求小球落地时偏离铅垂线的方向与偏东距离 $\Delta x$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：建立局部地面直角坐标系：$x$ 轴向正东，$y$ 轴向正北，$z$ 轴竖直向上。赤道处地球自转角速度 $\boldsymbol{\omega} = \omega\boldsymbol{j}$。由于 $\omega \approx 7.27\times 10^{-5}\,\mathrm{rad/s}$ 极小，竖直下落速度近似为自由落体 $v'_z \approx -gt$，代入科里奥利力算水平加速度积分两次即可。

**完整解答**：

在赤道局部坐标系下，$\boldsymbol{\omega} = \omega\boldsymbol{j}$。下落过程中一阶近似下 $\boldsymbol{v}' \approx -gt\boldsymbol{k}$（向东偏移速度 $v'_x \sim O(\omega)$，再次叉乘 $\boldsymbol{\omega}$ 产生的竖直分量属 $O(\omega^2)$ 高阶小量，按题意忽略）。
计算小球受到的科里奥利力：

$$
\boldsymbol{F}_{\text{cor}} = -2m\boldsymbol{\omega}\times\boldsymbol{v}' = -2m(\omega\boldsymbol{j})\times(-gt\boldsymbol{k}) = 2m\omega gt(\boldsymbol{j}\times\boldsymbol{k}) = 2m\omega gt\,\boldsymbol{i}
$$

方向沿 $+x$（正东）！因此向东的运动微分方程为：

$$
m\frac{\mathrm{d}^2 x}{\mathrm{d}t^2} = 2m\omega gt \implies \frac{\mathrm{d}v_x}{\mathrm{d}t} = 2\omega gt
$$

结合初值 $v_x(0) = 0, x(0) = 0$ 连续对 $t$ 积分两次：

$$
v_x(t) = \omega g t^2, \qquad x(t) = \frac{1}{3}\omega g t^3
$$

代入下落总时间 $t = \sqrt{\dfrac{2h}{g}}$，得到落地时的偏东距离：

$$
\Delta x = \frac{1}{3}\omega g \left(\frac{2h}{g}\right)^{3/2} = \frac{2\sqrt{2}}{3}\omega\sqrt{\frac{h^3}{g}}
$$

例如塔高 $h = 100\,\mathrm{m}$，代入 $\omega = 7.29\times 10^{-5}\,\mathrm{rad/s}, g = 9.8\,\mathrm{m/s^2}$，可算出 $\Delta x \approx 2.2\,\mathrm{cm}$。

**易错提醒**：别把赤道上的 $\boldsymbol{\omega}$ 画成竖直向上！地轴是南北向的，在赤道地面上向北看，地轴 $\boldsymbol{\omega}$ 严格**水平向正北**；只有在北极点，$\boldsymbol{\omega}$ 才竖直向上（所以在北极点竖直下落时 $\boldsymbol{v}' \parallel \boldsymbol{\omega}$，落体反而不发生水平偏转）。

</details>
