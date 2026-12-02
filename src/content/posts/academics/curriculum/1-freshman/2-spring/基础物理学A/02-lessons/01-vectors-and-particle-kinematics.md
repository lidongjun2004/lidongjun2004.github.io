---
title: "第 1 讲：矢量与质点运动学"
description: "厘清参考系与坐标系的边界，从位矢求导与速度积分出发，打通直角坐标、自然坐标与平面极坐标下的速度加速度推导及伽利略相对运动变换。"
date: 2026-08-27
updated: 2026-12-02
---

高中物理处理的大多是匀变速直线运动或匀速圆周运动，套几个代数公式就能算出结果。到了大学物理，物体可能沿着任意弯曲的轨道做变加速运动，力与速度随时在变。如果还靠死记硬背特殊公式，只要题目把轨迹换成抛物线或螺线就会立刻卡壳。

解决这个困境的办法只有一条：用**矢量**锁定空间方向，用**微积分**把任意复杂的变速曲线运动切分成无穷小的时间段 $\mathrm{d}t$，在每一小段里还原成最简单的线性关系。这一讲我们先把描述运动的几何底座搭稳。

## 质点、参考系与坐标系

在动笔写任何运动方程之前，必须先分清三个经常被混为一谈的概念：

1. **质点**：当物体的形状和大小对所研究的问题影响可以忽略时，把它浓缩成一个有质量、无大小几何点。地球绕太阳公转时直径约 $1.27\times 10^7\,\mathrm{m}$，但日地距离约 $1.5\times 10^{11}\,\mathrm{m}$，地球可以看作质点；可要是研究地球自转引起的昼夜交替或科里奥利力，地球就不能再当成质点。
2. **参考系**：选作运动参考标准的物体（参照物）向三维空间无限延展构成的参照空间，再加上一把测量时间的时钟。从纯运动学角度看，参考系和计时零点都可以任意选取，但**同一物体在不同参考系中的运动轨迹可能截然不同**——从匀速行驶的火车窗口自由释放一颗石子，车内乘客看到它竖直下落，地面观察者看到它做平抛运动。
3. **坐标系**：选定参考系后，为了定量计算，在参照空间里任选一个参考点（原点 $O$）并架设的一套带刻度的轴线或角度网格（如直角坐标系、自然坐标系、平面极坐标系）。**同一物体在同一参考系下的运动是客观唯一的，换用不同坐标系只是换了数学语言，选对坐标系能让方程简化十倍。**

## 矢量代数与矢量求导规则

力学和电磁学里到处都是点乘与叉乘，先把最核心的运算规则与物理出口对齐：

- **标量积（点乘）**：$\boldsymbol{A}\cdot\boldsymbol{B} = AB\cos\theta = A_x B_x + A_y B_y + A_z B_z$。结果是标量，满足交换律 $\boldsymbol{A}\cdot\boldsymbol{B} = \boldsymbol{B}\cdot\boldsymbol{A}$，专门用来算“沿某方向的有效投影”，比如元功 $\mathrm{d}W = \boldsymbol{F}\cdot\mathrm{d}\boldsymbol{r}$ 和电通量 $\mathrm{d}\Phi_e = \boldsymbol{E}\cdot\mathrm{d}\boldsymbol{S}$。
- **矢量积（叉乘）**：$\boldsymbol{A}\times\boldsymbol{B} = AB\sin\theta\,\boldsymbol{e}_n$，其中法向单位矢量 $\boldsymbol{e}_n$ 由右手螺旋定则确定（右手四指从 $\boldsymbol{A}$ 经小于 $\pi$ 的角弯向 $\boldsymbol{B}$，大拇指指向 $\boldsymbol{e}_n$）。叉乘**反交换**：$\boldsymbol{A}\times\boldsymbol{B} = -\boldsymbol{B}\times\boldsymbol{A}$，专门描述转动与偏转效应，如力矩 $\boldsymbol{M} = \boldsymbol{r}\times\boldsymbol{F}$、角动量 $\boldsymbol{L} = \boldsymbol{r}\times\boldsymbol{p}$ 和洛伦兹磁力 $q\boldsymbol{v}\times\boldsymbol{B}$。在直角坐标系下可用三阶行列式展开：

$$
\boldsymbol{A}\times\boldsymbol{B} = \begin{vmatrix} \boldsymbol{i} & \boldsymbol{j} & \boldsymbol{k} \\ A_x & A_y & A_z \\ B_x & B_y & B_z \end{vmatrix} = (A_y B_z - A_z B_y)\boldsymbol{i} + (A_z B_x - A_x B_z)\boldsymbol{j} + (A_x B_y - A_y B_x)\boldsymbol{k}
$$

对随时间变化的矢量求导，完全遵守莱布尼茨乘积法则，但叉乘求导绝不能打乱前后顺序：

$$
\frac{\mathrm{d}}{\mathrm{d}t}(\boldsymbol{A}\times\boldsymbol{B}) = \frac{\mathrm{d}\boldsymbol{A}}{\mathrm{d}t}\times\boldsymbol{B} + \boldsymbol{A}\times\frac{\mathrm{d}\boldsymbol{B}}{\mathrm{d}t}
$$

这里藏着运动学最重要的一条几何结论：**模长恒定的旋转单位矢量 $\boldsymbol{e}(t)$，其时间导数必定垂直于它自身。** 证明只需两行：因为 $\boldsymbol{e}\cdot\boldsymbol{e} = 1$，两边对 $t$ 求导得 $2\boldsymbol{e}\cdot(\mathrm{d}\boldsymbol{e}/\mathrm{d}t) = 0$，即 $\mathrm{d}\boldsymbol{e}/\mathrm{d}t \perp \boldsymbol{e}$。后面自然坐标系和极坐标系的向心加速度，全都是从这句话里长出来的。

## 位矢、位移、速度与四个必考符号陷阱

选定原点 $O$ 后，由 $O$ 指向质点 $P$ 的有向线段称为**位置矢量（位矢）** $\boldsymbol{r}(t)$。随时间变化的函数 $\boldsymbol{r} = \boldsymbol{r}(t)$ 就是质点的**运动学方程**；消去时间参数 $t$ 得到的坐标关系式（如 $y = f(x)$）则是**轨道方程**。

当时间从 $t$ 走到 $t + \Delta t$，质点从 $A$ 运动到 $B$：

- **位移**：$\Delta\boldsymbol{r} = \boldsymbol{r}(t+\Delta t) - \boldsymbol{r}(t)$，是从初位置指向末位置的弦矢量。注意：**位矢 $\boldsymbol{r}$ 依赖于原点 $O$ 的选取，但位移 $\Delta\boldsymbol{r}$ 与原点选取无关**（把原点平移到 $O'$，初末位矢同时加上常矢量 $\overrightarrow{O'O}$，相减后恰好抵消），因此由位移导出的**速度与加速度也与同一参考系内原点的选取无关**。
- **路程**：$\Delta s$，是质点沿弯曲轨迹实际走过的弧长标量。宏观时间间隔内弦长小于弧长，即 $\lvert\Delta\boldsymbol{r}\rvert \le \Delta s$；但当 $\Delta t \to 0$ 时，无穷小弦长与无穷小弧长等价，即 $\lvert\mathrm{d}\boldsymbol{r}\rvert = \mathrm{d}s$。
- **瞬时速度与速率**：速度矢量 $\boldsymbol{v} = \dfrac{\mathrm{d}\boldsymbol{r}}{\mathrm{d}t}$，方向沿轨迹切线指向前进一侧；速度的模称为**速率** $v = \lvert\boldsymbol{v}\rvert = \left\lvert\dfrac{\mathrm{d}\boldsymbol{r}}{\mathrm{d}t}\right\rvert = \dfrac{\mathrm{d}s}{\mathrm{d}t}$。
- **瞬时加速度**：$\boldsymbol{a} = \dfrac{\mathrm{d}\boldsymbol{v}}{\mathrm{d}t} = \dfrac{\mathrm{d}^2\boldsymbol{r}}{\mathrm{d}t^2}$，指向曲线凹侧。

期末选择题和填空题最喜欢考“先取模再求导”与“先求导再取模”的区别。请直接对照匀速圆周运动（半径 $R=2\,\mathrm{m}$，角速度 $\omega = 3\,\mathrm{rad/s}$，速率 $v = 6\,\mathrm{m/s}$）走满半圈这一个最小反例，把下面四组符号彻底钉死：

| 微分或积分写法 | 物理含义 | 匀速圆周运动半周算例（$R=2\,\mathrm{m}, v=6\,\mathrm{m/s}$） | 核心警示 |
| --- | --- | --- | --- |
| $\left\lvert\dfrac{\mathrm{d}\boldsymbol{r}}{\mathrm{d}t}\right\rvert$ vs $\dfrac{\mathrm{d}\lvert\boldsymbol{r}\rvert}{\mathrm{d}t}$ | 瞬时速率 $v$ vs 质点离原点距离 $r$ 的变化率 $\dot{r}$ | $\left\lvert\mathrm{d}\boldsymbol{r}/\mathrm{d}t\right\rvert = 6\,\mathrm{m/s}$，而 $r=2\,\mathrm{m}$ 恒定故 $\mathrm{d}r/\mathrm{d}t = 0$ | 只有质点沿径向直线单向远离原点时二者才相等 |
| $\left\lvert\dfrac{\mathrm{d}\boldsymbol{v}}{\mathrm{d}t}\right\rvert$ vs $\dfrac{\mathrm{d}\lvert\boldsymbol{v}\rvert}{\mathrm{d}t}$ | 总加速度大小 $a = \sqrt{a_\tau^2 + a_n^2}$ vs 切向加速度 $a_\tau = \mathrm{d}v/\mathrm{d}t$ | $\left\lvert\mathrm{d}\boldsymbol{v}/\mathrm{d}t\right\rvert = v^2/R = 18\,\mathrm{m/s^2}$，而速率不变故 $\mathrm{d}v/\mathrm{d}t = 0$ | $\mathrm{d}\lvert\boldsymbol{v}\rvert/\mathrm{d}t = 0$ 只说明匀速率，不说明加速度为零 |
| $\displaystyle\int_A^B \mathrm{d}\boldsymbol{r}$ vs $\displaystyle\int_A^B \lvert\mathrm{d}\boldsymbol{r}\rvert$ | 总位移矢量 $\Delta\boldsymbol{r} = \boldsymbol{r}_B - \boldsymbol{r}_A$ vs 总路程 $s$ | 位移模长 $\lvert\Delta\boldsymbol{r}\rvert = 2R = 4\,\mathrm{m}$，路程 $\int\lvert\mathrm{d}\boldsymbol{r}\rvert = \pi R = 2\pi\,\mathrm{m}$ | 矢量积分首尾相连，模的积分沿弧长累加 |
| $\displaystyle\int_A^B \mathrm{d}r$ | 末态与初态到原点距离之差 $r_B - r_A$ | $r_B - r_A = 2 - 2 = 0\,\mathrm{m}$ | 这里的 $r = \lvert\boldsymbol{r}\rvert$，不是路程元 $\mathrm{d}s = \lvert\mathrm{d}\boldsymbol{r}\rvert$ |

## 三大坐标系的运动学方程与推导

### 直角坐标系：基矢恒定，分量独立

直角坐标系的三个单位基矢 $\boldsymbol{i}, \boldsymbol{j}, \boldsymbol{k}$ 方向与大小永远不变，求导时直接视作常数：

$$
\boldsymbol{r} = x\boldsymbol{i} + y\boldsymbol{j} + z\boldsymbol{k}, \qquad \boldsymbol{v} = \dot{x}\boldsymbol{i} + \dot{y}\boldsymbol{j} + \dot{z}\boldsymbol{k}, \qquad \boldsymbol{a} = \ddot{x}\boldsymbol{i} + \ddot{y}\boldsymbol{j} + \ddot{z}\boldsymbol{k}
$$

直角坐标最适合正交方向受力彼此独立的运动（例如抛体运动 $a_x = 0, a_y = -g$）。

运动学的两类基本问题在这里一目了然：**正问题**已知 $\boldsymbol{r}(t)$ 连续求导得 $\boldsymbol{v}(t)$ 和 $\boldsymbol{a}(t)$；**逆问题**已知 $\boldsymbol{a}(t)$ 及初值 $\boldsymbol{r}_0, \boldsymbol{v}_0$，对每个分量做定积分：

$$
\boldsymbol{v}(t) = \boldsymbol{v}_0 + \int_{t_0}^t \boldsymbol{a}(t)\,\mathrm{d}t, \qquad \boldsymbol{r}(t) = \boldsymbol{r}_0 + \int_{t_0}^t \boldsymbol{v}(t)\,\mathrm{d}t
$$

**思考与小练 1**（改编自 2020 春与 2024 春期末填空题）：质点在 $Oxy$ 平面内运动，运动学方程为 $\boldsymbol{r}(t) = \left(3t - \dfrac{1}{6}t^3\right)\boldsymbol{i} + \left(4 - 3t + \dfrac{1}{2}t^2\right)\boldsymbol{j}\;(\mathrm{SI})$。求：（1）$t = 2\,\mathrm{s}$ 时质点的速率 $v$ 以及切向加速度 $\mathrm{d}v/\mathrm{d}t$；（2）$t = 2\,\mathrm{s}$ 时总加速度 $\boldsymbol{a}$ 与 $+x$ 轴正向的夹角。（提示：先算分量导数，切向加速度既可以对 $v(t)$ 求导，也可以用投影 $\boldsymbol{a}\cdot\boldsymbol{v}/v$ 速算。）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：直角坐标基矢固定，直接对 $x(t)$ 和 $y(t)$ 逐项求一阶、二阶导数，代入 $t=2\,\mathrm{s}$ 算出速度矢量和总加速度矢量，再用点积投影求切向分量。

**完整解答**：

1. 对位矢求一阶和二阶时间导数：

   $$
   \boldsymbol{v}(t) = \frac{\mathrm{d}\boldsymbol{r}}{\mathrm{d}t} = \left(3 - \frac{1}{2}t^2\right)\boldsymbol{i} + (-3 + t)\boldsymbol{j}
   $$

   $$
   \boldsymbol{a}(t) = \frac{\mathrm{d}\boldsymbol{v}}{\mathrm{d}t} = -t\boldsymbol{i} + \boldsymbol{j}
   $$

   代入 $t = 2\,\mathrm{s}$，得 $\boldsymbol{v}(2) = 1\boldsymbol{i} - 1\boldsymbol{j}\;(\mathrm{m/s})$，$\boldsymbol{a}(2) = -2\boldsymbol{i} + 1\boldsymbol{j}\;(\mathrm{m/s^2})$。因此速率为：

   $$
   v(2) = \sqrt{1^2 + (-1)^2} = \sqrt{2}\,\mathrm{m/s}
   $$

   切向加速度等于总加速度在速度方向上的投影：

   $$
   a_\tau = \frac{\mathrm{d}v}{\mathrm{d}t} = \frac{\boldsymbol{a}\cdot\boldsymbol{v}}{v} = \frac{(-2)\times 1 + 1\times(-1)}{\sqrt{2}} = -\frac{3\sqrt{2}}{2}\,\mathrm{m/s^2}
   $$

2. 在 $t=2\,\mathrm{s}$ 时，$a_x = -2\,\mathrm{m/s^2} < 0$，$a_y = 1\,\mathrm{m/s^2} > 0$，$\boldsymbol{a}$ 位于第二象限，与 $+x$ 轴夹角为 $\theta = \pi - \arctan\left(\dfrac{1}{2}\right)$（或写为 $\arccos\left(-\dfrac{2}{\sqrt{5}}\right)$）。

**易错提醒**：千万别把 $\mathrm{d}v/\mathrm{d}t$ 算成 $\lvert\boldsymbol{a}\rvert = \sqrt{(-2)^2 + 1^2} = \sqrt{5}\,\mathrm{m/s^2}$！两者之差的平方恰为法向加速度平方 $a_n^2 = a^2 - a_\tau^2 = 5 - 9/2 = 1/2$，由此还能顺手算出此时轨迹的曲率半径 $\rho = v^2/a_n = 2 / (1/\sqrt{2}) = 2\sqrt{2}\,\mathrm{m}$。

</details>

### 自然坐标系：把加速度拆成“快慢变化”与“拐弯急缓”

如果事先已经知道质点的轨道形状（比如过山车铁轨、圆环滑道或斜抛抛物线），我们把坐标系直接架在质点自己身上：沿运动前进切向取单位矢量 $\boldsymbol{e}_\tau$，垂直切线指向轨迹凹侧（曲率中心）取主法向单位矢量 $\boldsymbol{e}_n$。

速度天然只有切向分量：$\boldsymbol{v} = v\boldsymbol{e}_\tau$。但求加速度时要小心，**质点一边走，切向基矢 $\boldsymbol{e}_\tau$ 的方向也在跟着拐弯**！用乘积法则对 $t$ 求导：

$$
\boldsymbol{a} = \frac{\mathrm{d}(v\boldsymbol{e}_\tau)}{\mathrm{d}t} = \frac{\mathrm{d}v}{\mathrm{d}t}\boldsymbol{e}_\tau + v\frac{\mathrm{d}\boldsymbol{e}_\tau}{\mathrm{d}t}
$$

第二项里的 $\mathrm{d}\boldsymbol{e}_\tau / \mathrm{d}t$ 怎么算？假设在 $\mathrm{d}t$ 时间内质点走过弧长 $\mathrm{d}s = v\,\mathrm{d}t$，切线方向转过了微元角 $\mathrm{d}\theta = \mathrm{d}s / \rho$（$\rho$ 为该点轨迹的曲率半径）。因为 $\lvert\boldsymbol{e}_\tau\rvert = 1$，把始末两个单位矢量的尾部平移到一起构成等腰三角形，底边长 $\lvert\mathrm{d}\boldsymbol{e}_\tau\rvert = 1\cdot\mathrm{d}\theta = \mathrm{d}s/\rho$，且方向垂直于 $\boldsymbol{e}_\tau$ 指向凹侧，即沿 $\boldsymbol{e}_n$ 方向。于是：

$$
\frac{\mathrm{d}\boldsymbol{e}_\tau}{\mathrm{d}t} = \frac{\mathrm{d}\theta}{\mathrm{d}t}\boldsymbol{e}_n = \frac{1}{\rho}\frac{\mathrm{d}s}{\mathrm{d}t}\boldsymbol{e}_n = \frac{v}{\rho}\boldsymbol{e}_n
$$

代回上式，立刻得到自然坐标系的核心公式：

$$
\boldsymbol{a} = a_\tau\boldsymbol{e}_\tau + a_n\boldsymbol{e}_n = \frac{\mathrm{d}v}{\mathrm{d}t}\boldsymbol{e}_\tau + \frac{v^2}{\rho}\boldsymbol{e}_n
$$

- **切向加速度 $a_\tau = \dfrac{\mathrm{d}v}{\mathrm{d}t} = \dfrac{\mathrm{d}^2 s}{\mathrm{d}t^2} = v\dfrac{\mathrm{d}v}{\mathrm{d}s}$**：只管速率变快还是变慢；
- **法向加速度 $a_n = \dfrac{v^2}{\rho}$**：只管速度方向转弯有多急，永远非负并指向凹侧。在半径为 $R$ 的圆周运动中，$\rho = R$，引入角速度 $\omega = \mathrm{d}\theta/\mathrm{d}t$ 和角加速度 $\alpha = \mathrm{d}\omega/\mathrm{d}t$（课件中也常记作 $\beta$），就有 $v = R\omega$、$a_\tau = R\alpha$、$a_n = \dfrac{v^2}{R} = R\omega^2$。

这一结果还送给我们一个求任意曲线**曲率半径 $\rho$** 的物理妙招：只要知道某时刻质点的速率 $v$ 和法向加速度 $a_n$，无需背诵高等数学曲率公式，直接算 $\rho = v^2 / a_n$ 即可！例如斜抛物体在某点速率为 $v$，速度与水平夹角为 $\theta$，此时全空间只受重力，总加速度竖直向下为 $g$，将其分解到垂直于速度的法线方向得 $a_n = g\cos\theta$，于是该点曲率半径一行写出：$\rho = \dfrac{v^2}{g\cos\theta}$。

### 平面极坐标系：对付中心力与转杆滑套的利器

如果质点绕某个固定中心运动（如行星绕太阳，或滑环套在旋转细杆上滑动），到原点的距离 $r$ 在变，方位角 $\theta$ 也在变，用平面极坐标 $(r, \theta)$ 最顺手。我们在质点所在位置定义两个正交活动标架：**径向基矢** $\boldsymbol{e}_r$（沿位矢向外）和**横向基矢** $\boldsymbol{e}_\theta$（垂直于 $\boldsymbol{e}_r$ 指向 $\theta$ 增加的逆时针方向）。

在直角坐标系中写出这两个活动基矢：

$$
\boldsymbol{e}_r = \cos\theta\,\boldsymbol{i} + \sin\theta\,\boldsymbol{j}, \qquad \boldsymbol{e}_\theta = -\sin\theta\,\boldsymbol{i} + \cos\theta\,\boldsymbol{j}
$$

两边对时间 $t$ 求导（链式法则乘上 $\dot{\theta} = \mathrm{d}\theta/\mathrm{d}t$），立刻看到基矢之间的旋转耦合：

$$
\frac{\mathrm{d}\boldsymbol{e}_r}{\mathrm{d}t} = (-\sin\theta\,\boldsymbol{i} + \cos\theta\,\boldsymbol{j})\dot{\theta} = \dot{\theta}\boldsymbol{e}_\theta, \qquad \frac{\mathrm{d}\boldsymbol{e}_\theta}{\mathrm{d}t} = (-\cos\theta\,\boldsymbol{i} - \sin\theta\,\boldsymbol{j})\dot{\theta} = -\dot{\theta}\boldsymbol{e}_r
$$

有了这两把钥匙，由于位矢在极坐标下写得极简：**$\boldsymbol{r} = r\boldsymbol{e}_r$**（注意位矢没有 $\boldsymbol{e}_\theta$ 分量！），求一次导就得到**极坐标速度公式**：

$$
\boldsymbol{v} = \frac{\mathrm{d}(r\boldsymbol{e}_r)}{\mathrm{d}t} = \dot{r}\boldsymbol{e}_r + r\frac{\mathrm{d}\boldsymbol{e}_r}{\mathrm{d}t} = \dot{r}\boldsymbol{e}_r + r\dot{\theta}\boldsymbol{e}_\theta = v_r\boldsymbol{e}_r + v_\theta\boldsymbol{e}_\theta
$$

其中 $v_r = \dot{r}$ 是沿径向伸缩的**径向速度**，$v_\theta = r\dot{\theta}$ 是随极轴扫掠的**横向速度**。再对 $\boldsymbol{v}$ 求一次时间导数，合并 $\boldsymbol{e}_r$ 与 $\boldsymbol{e}_\theta$ 同类项，就推导出**极坐标加速度公式**：

$$
\boldsymbol{a} = \frac{\mathrm{d}}{\mathrm{d}t}(\dot{r}\boldsymbol{e}_r + r\dot{\theta}\boldsymbol{e}_\theta) = \ddot{r}\boldsymbol{e}_r + \dot{r}\dot{\theta}\boldsymbol{e}_\theta + \dot{r}\dot{\theta}\boldsymbol{e}_\theta + r\ddot{\theta}\boldsymbol{e}_\theta - r\dot{\theta}^2\boldsymbol{e}_r = (\ddot{r} - r\dot{\theta}^2)\boldsymbol{e}_r + (r\ddot{\theta} + 2\dot{r}\dot{\theta})\boldsymbol{e}_\theta
$$

别死记这四个字母项，把每一项的物理来历看穿就再也不会写错符号：

- 径向加速度 $a_r = \ddot{r} - r\dot{\theta}^2$：$\ddot{r}$ 是纯径向变速项，$-r\dot{\theta}^2$ 是横向运动拐弯带来的向心项（指向原点故为负）；
- 横向加速度 $a_\theta = r\ddot{\theta} + 2\dot{r}\dot{\theta}$：$r\ddot{\theta}$ 是角速度变化带来的切向项，而 **$2\dot{r}\dot{\theta}$** 则是径向伸缩与旋转互相耦合产生的交叉项（一部分来自径向速度 $\dot{r}\boldsymbol{e}_r$ 随极轴转向产生的 $\dot{r}\dot{\theta}\boldsymbol{e}_\theta$，另一部分来自半径增大使横向速度 $r\dot{\theta}$ 增大的 $\dot{r}\dot{\theta}\boldsymbol{e}_\theta$，正是第 2 讲科里奥利加速度的运动学真身）。顺便留意，横向项还可以紧凑地改写成 $\dfrac{1}{r}\dfrac{\mathrm{d}}{\mathrm{d}t}(r^2\dot{\theta})$，第 5 讲证明有心力角动量守恒时一眼就能认出它。

**思考与小练 2**（北航课件第 4 讲经典拉船靠岸双解对比）：岸高出水面 $h$，人站在岸上通过定滑轮拉绳使小船靠岸。某时刻绳与水面夹角为 $\theta$，岸上收绳速率恒为 $v_0$（即绳长缩短率 $-\dot{l} = v_0$，收绳加速度为零）。试求此刻小船水平靠岸的速率 $v$ 和加速度 $a$。（提示：既可以用直角坐标几何约束 $x^2 + h^2 = l^2$ 连求两次导数，也可以以滑轮为极点用极坐标分解，特别留心 $\dot{l} = -v_0 < 0$ 的正负号！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：小船真实的运动方向严格水平指向河岸，而不是沿绳方向！绳子的不可伸长性给出了沿绳方向速度分量等于收绳速率 $v_0$，但绳子在缩短的同时还在绕滑轮转动，所以沿绳方向的加速度绝不等于零。

**完整解答**：

**方法一（直角坐标约束求导法，最不易错）**：
设滑轮正下方到船的水平距离为 $x$，水面上绳长为 $l$，由勾股定理有 $x^2 + h^2 = l^2$。因为人在匀速收绳，且 $x, l$ 都在减小，故 $\dfrac{\mathrm{d}l}{\mathrm{d}t} = -v_0$，$\dfrac{\mathrm{d}^2 l}{\mathrm{d}t^2} = 0$，船靠岸速率 $v = -\dfrac{\mathrm{d}x}{\mathrm{d}t}$，$a = -\dfrac{\mathrm{d}^2 x}{\mathrm{d}t^2}$。
对 $x^2 + h^2 = l^2$ 两边对 $t$ 求一阶导数：

$$
2x\frac{\mathrm{d}x}{\mathrm{d}t} = 2l\frac{\mathrm{d}l}{\mathrm{d}t} \implies x(-v) = l(-v_0) \implies v = \frac{l}{x}v_0 = \frac{v_0}{\cos\theta}
$$

对 $x\dot{x} = l\dot{l}$ 两边再对 $t$ 求导（注意 $\ddot{l} = 0$）：

$$
(\dot{x})^2 + x\ddot{x} = (\dot{l})^2 + l\ddot{l} \implies v^2 + x(-a) = v_0^2 + 0
$$

解出船靠岸的水平加速度 $a$（结合 $x = h/\tan\theta$）：

$$
a = \frac{v^2 - v_0^2}{x} = \frac{v_0^2(\sec^2\theta - 1)}{h/\tan\theta} = \frac{v_0^2\tan^3\theta}{h}
$$

**方法二（极坐标分解法）**：
以定滑轮 $O$ 为极点，位矢长 $r = l$。极坐标径向向外，故 $v_r = \dot{r} = -v_0$。船的真实速度 $\boldsymbol{v}$ 水平向左，分解到径向和横向：$-v\cos\theta = v_r = -v_0 \implies v = v_0/\cos\theta$，同时横向速度大小 $\lvert v_\theta\rvert = r\lvert\dot{\theta}\rvert = v\sin\theta = v_0\tan\theta$。
再看径向加速度 $a_r = \ddot{r} - r\dot{\theta}^2$：因为收绳匀速，$\ddot{r} = 0$，所以 $a_r = -r\dot{\theta}^2 = -\dfrac{v_\theta^2}{l} = -\dfrac{v_0^2\tan^2\theta}{h/\sin\theta}$（负号表示指向滑轮 $O$）。而船只做水平运动（竖直加速度为零），其水平向左的加速度 $\boldsymbol{a}$ 在沿绳指向滑轮方向的分量恰为 $a\cos\theta = \lvert a_r\rvert$，由此同样立得：

$$
a = \frac{\lvert a_r\rvert}{\cos\theta} = \frac{v_0^2\tan^2\theta\sin\theta}{h\cos\theta} = \frac{v_0^2\tan^3\theta}{h}
$$

**易错提醒**：初学者十有八九会对 $v = v_0 / \cos\theta$ 错误地认为“$v_0$ 恒定所以 $a = 0$”，或者漏掉极坐标里绕滑轮旋转产生的向心项 $-r\dot{\theta}^2$！只要 $\theta$ 在变，$v$ 就在增大，求加速度必须连同 $\theta(t)$ 一起对时间求导。

</details>

## 相对运动与伽利略速度加速度变换

当同一个质点 $P$ 同时被地面参考系 $S$ 和平动运动参考系 $S'$（例如匀速或变速行驶的车厢，注意 $S'$ 的坐标轴方向始终与 $S$ 保持平行，不发生自身旋转）观察时，设 $S'$ 的原点 $O'$ 相对 $S$ 原点 $O$ 的位矢为 $\boldsymbol{r}_{O'}(t)$，由矢量三角形闭合关系立得：

$$
\boldsymbol{r}_P = \boldsymbol{r}'_P + \boldsymbol{r}_{O'}
$$

在经典牛顿绝对时空观下，两个参考系的时间流逝完全一致（$t = t'$），且因为 $S'$ 不转动，两边在同一个基底下对 $t$ 连续求导两次，即得**伽利略速度与加速度变换**：

$$
\boldsymbol{v}_{\text{绝}} = \boldsymbol{v}_{\text{相}} + \boldsymbol{v}_{\text{牵}}, \qquad \boldsymbol{a}_{\text{绝}} = \boldsymbol{a}_{\text{相}} + \boldsymbol{a}_{\text{牵}}
$$

也就是人们常背的口诀：**绝对速度 = 相对速度 + 牵连速度**。使用它时务必盯紧下标首尾相接：$\boldsymbol{v}_{PA} = \boldsymbol{v}_{PB} + \boldsymbol{v}_{BA}$（中间过渡参考系字母 $B$ 首尾相接消去）；如果已知甲车速度 $\boldsymbol{v}_A$ 和乙车速度 $\boldsymbol{v}_B$，求“乙相对甲的速度”，则是移项相减：$\boldsymbol{v}_{BA} = \boldsymbol{v}_{BG} - \boldsymbol{v}_{AG}$。特别注意，当参考系 $S'$ 相对 $S$ 做**匀速直线运动**（$\boldsymbol{v}_{\text{牵}} = \text{常矢量}$）时，$\boldsymbol{a}_{\text{牵}} = \boldsymbol{0}$，从而 $\boldsymbol{a}_{\text{绝}} = \boldsymbol{a}_{\text{相}}$——两个参考系测得的加速度完全相同，这就直接为下一讲惯性系的等价性埋下了伏笔。

**思考与小练 3**（改编自 2022 春期末填空题，变量代换综合练）：飞轮绕固定轴加速转动，轮边缘上一点（半径 $R = 1.5\,\mathrm{m}$）沿圆弧走过的路程方程为 $s(t) = 0.1 t^3\;(\mathrm{SI})$。当该点的瞬时速率达到 $v = 30\,\mathrm{m/s}$ 时，求此刻它的切向加速度 $a_\tau$、法向加速度 $a_n$ 以及总加速度大小 $a$。如果题目改为给出“速率随路程变化规律 $v(s) = 1 + s^2\;(\mathrm{SI})$”，又该如何不经过时间 $t$ 直接写出 $a_\tau(s)$？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第一问已知 $s(t)$，求导得 $v(t)$，先反解出 $v = 30\,\mathrm{m/s}$ 对应的时刻 $t$，再分别代入 $a_\tau(t)$ 与 $a_n = v^2/R$；第二问没有显含 $t$，用链式法则 $a_\tau = \dfrac{\mathrm{d}v}{\mathrm{d}t} = \dfrac{\mathrm{d}v}{\mathrm{d}s}\dfrac{\mathrm{d}s}{\mathrm{d}t} = v\dfrac{\mathrm{d}v}{\mathrm{d}s}$ 一步消去时间。

**完整解答**：

1. 由 $s(t) = 0.1 t^3$ 对时间求导：

   $$
   v(t) = \frac{\mathrm{d}s}{\mathrm{d}t} = 0.3 t^2, \qquad a_\tau(t) = \frac{\mathrm{d}v}{\mathrm{d}t} = 0.6 t
   $$

   令 $v(t) = 0.3 t^2 = 30\,\mathrm{m/s}$，解得 $t^2 = 100 \implies t = 10\,\mathrm{s}$（取 $t > 0$）。代入得此刻切向加速度和法向加速度：

   $$
   a_\tau = 0.6 \times 10 = 6.0\,\mathrm{m/s^2}, \qquad a_n = \frac{v^2}{R} = \frac{30^2}{1.5} = 600\,\mathrm{m/s^2}
   $$

   总加速度大小 $a = \sqrt{a_\tau^2 + a_n^2} = \sqrt{6^2 + 600^2} = 6\sqrt{10001}\approx 600.03\,\mathrm{m/s^2}$。

2. 若已知 $v(s) = 1 + s^2$，利用消时间恒等式：

   $$
   a_\tau = \frac{\mathrm{d}v}{\mathrm{d}t} = \frac{\mathrm{d}v}{\mathrm{d}s}\cdot\frac{\mathrm{d}s}{\mathrm{d}t} = v\frac{\mathrm{d}v}{\mathrm{d}s} = (1 + s^2)\cdot 2s = 2s(1 + s^2)\;(\mathrm{m/s^2})
   $$

**易错提醒**：第二问千万不要把 $\mathrm{d}v/\mathrm{d}s = 2s$ 直接当成切向加速度！对空间路程求导还差一个乘速率 $v$ 的量纲因子（$[\mathrm{d}v/\mathrm{d}s] = \mathrm{s^{-1}}$，乘上 $[v]=\mathrm{m/s}$ 才是加速度 $\mathrm{m/s^2}$）。

</details>
