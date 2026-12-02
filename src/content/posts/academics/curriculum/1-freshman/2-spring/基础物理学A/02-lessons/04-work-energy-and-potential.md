---
title: "第 4 讲：功、保守力、势能与机械能守恒"
description: "从变力曲线积分做功出发，讲透一对内力做功为何只与相对位移有关、保守力与势能梯度的等价关系、质点系机械能守恒判据及势能曲线稳定性。"
date: 2026-08-27
updated: 2026-12-02
---

第 3 讲把牛顿第二定律对**时间**积分，拿到了冲量与动量；这一讲我们换一个维度，把牛顿第二定律对**空间路径**做点乘积分。只要你不关心物体走了多少秒，只关心它“从位置 $A$ 走到位置 $B$ 时速率变成了多少”，功与机械能就是全场最省事的武器——因为复杂的三维矢量方程在这里全部退化成了加减标量。

但越是简单的标量加减，期末考题挖的概念坑就越深：一对作用力与反作用力做功之和到底是不是零？摩擦力做功和参考系有没有关系？“合外力为零”能不能推出机械能守恒？我们把每一个坑底层的数学账算清楚。

## 变力做功与质点动能定理

当质点在变力 $\boldsymbol{F}$ 作用下沿空间曲线 $C$ 走过无穷小位移 $\mathrm{d}\boldsymbol{r}$ 时，力做的元功定义为标量积 $\mathrm{d}W = \boldsymbol{F}\cdot\mathrm{d}\boldsymbol{r} = F\cos\theta\,\mathrm{d}s$。从起点 $A$ 到终点 $B$ 的总功就是沿实际轨迹的第二型曲线积分：

$$
W_{AB} = \int_A^B \boldsymbol{F}\cdot\mathrm{d}\boldsymbol{r} = \int_A^B (F_x\,\mathrm{d}x + F_y\,\mathrm{d}y + F_z\,\mathrm{d}z)
$$

瞬时功率则是单位时间内做的功：$P = \dfrac{\mathrm{d}W}{\mathrm{d}t} = \boldsymbol{F}\cdot\dfrac{\mathrm{d}\boldsymbol{r}}{\mathrm{d}t} = \boldsymbol{F}\cdot\boldsymbol{v}$。

注意功的两个关键本性：**功是过程量**（一般与所走路径有关），也是**相对量**（换一个运动参考系，位移 $\mathrm{d}\boldsymbol{r}$ 变了，同一个力做的功就会变！比如人提着行李箱站在匀速前进的自动扶梯上，地面系看支持力不做功但牵引静摩擦力做功，扶梯系看位移为零什么力都不做功）。

把合外力 $\boldsymbol{F} = m\dfrac{\mathrm{d}\boldsymbol{v}}{\mathrm{d}t}$ 代入功的积分，利用恒等式 $\dfrac{\mathrm{d}\boldsymbol{v}}{\mathrm{d}t}\cdot\mathrm{d}\boldsymbol{r} = \mathrm{d}\boldsymbol{v}\cdot\dfrac{\mathrm{d}\boldsymbol{r}}{\mathrm{d}t} = \boldsymbol{v}\cdot\mathrm{d}\boldsymbol{v} = \dfrac{1}{2}\mathrm{d}(\boldsymbol{v}\cdot\boldsymbol{v}) = \dfrac{1}{2}\mathrm{d}(v^2)$：

$$
W_{AB} = \int_A^B m\frac{\mathrm{d}\boldsymbol{v}}{\mathrm{d}t}\cdot\mathrm{d}\boldsymbol{r} = \int_{v_A}^{v_B} mv\,\mathrm{d}v = \frac{1}{2}mv_B^2 - \frac{1}{2}mv_A^2 = E_{kB} - E_{kA}
$$

这就是**质点动能定理**：合外力对质点做的功等于质点动能 $E_k = \dfrac{1}{2}mv^2$ 的增量。它对恒力、变力、保守力、摩擦力统统成立，唯一要求是在惯性系中使用（若在非惯性系中使用，必须把惯性力做的功也算进合力总功里）。

## 一对内力做功之和：为什么与参考系无关且未必为零

质点系里成对出现的内力满足 $\boldsymbol{f}_{12} = -\boldsymbol{f}_{21}$，它们在动量定理里冲量相加恒等于零。那它们做的功相加也等于零吗？**绝对不是！** 我们把微元位移写出来一算便知：

$$
\mathrm{d}W_{12} + \mathrm{d}W_{21} = \boldsymbol{f}_{12}\cdot\mathrm{d}\boldsymbol{r}_1 + \boldsymbol{f}_{21}\cdot\mathrm{d}\boldsymbol{r}_2 = \boldsymbol{f}_{12}\cdot(\mathrm{d}\boldsymbol{r}_1 - \mathrm{d}\boldsymbol{r}_2) = \boldsymbol{f}_{12}\cdot\mathrm{d}\boldsymbol{r}_{12}
$$

其中 $\mathrm{d}\boldsymbol{r}_{12} = \mathrm{d}\boldsymbol{r}_1 - \mathrm{d}\boldsymbol{r}_2$ 是质点 $1$ **相对于质点 $2$** 的微元位移！盯着这个极简结果，期末选择题最爱考的四条铁律一次性全通了：

1. **一对内力做功之和只取决于两质点的相对运动路径，与参考系的选择完全无关！**（因为换任何平动参考系，$\mathrm{d}\boldsymbol{r}_1$ 和 $\mathrm{d}\boldsymbol{r}_2$ 叠加上同一个牵连位移 $\mathrm{d}\boldsymbol{r}_0$，一相减全消掉了——2022 春期末选择题第 3 题原题考点！）
2. **刚体内部所有内力做功之和恒等于零**：刚体任意两质点距离不变，沿连线方向相对位移为零，故刚体内力无论多大都不消耗或产生总动能。
3. **一对滑动摩擦力做功之和必为负值**（耗散机械能）：木块滑上粗糙小车，接触面相对滑动路程为 $s_{\text{相}}$，单个摩擦力对小车可能做正功（带着小车加速），对木块做负功，但**两者做功代数和恒为 $W_f = -f_k s_{\text{相}} < 0$**，亏损的机械能恰好变成了摩擦热。
4. **一对静摩擦力做功之和必为零**：没有相对滑动，$\mathrm{d}\boldsymbol{r}_{12} = \boldsymbol{0}$，单个静摩擦力可以对其中一个物体做正功、对另一个做负功，但加起来正好一正一负抵消，不损耗系统机械能；特殊地，纯滚动轮子与固定地面接触点瞬时速度为零，地面对轮子的静摩擦力本身做功就是零。

## 保守力、势能与负梯度关系

有些力做功非常“守规矩”——无论你绕多大的弯路，只要起点 $A$ 和终点 $B$ 固定，它做的功就分毫不差。满足下列三个完全等价条件之一的力称为**保守力**：

$$
W_{AB}\text{ 与路径无关} \iff \oint_L \boldsymbol{F}\cdot\mathrm{d}\boldsymbol{r} = 0\;(\text{环流为零}) \iff \text{存在单值势能函数 } E_p(\boldsymbol{r})
$$

力学三大保守力及其做功与势能标准式（选定势能零点 $\boldsymbol{r}_0$ 后，定义某位置 $\boldsymbol{r}$ 的势能为**保守力把系统从 $\boldsymbol{r}$ 移回零点 $\boldsymbol{r}_0$ 所做的功**：$E_p(\boldsymbol{r}) = \displaystyle\int_{\boldsymbol{r}}^{\boldsymbol{r}_0} \boldsymbol{F}_{\text{保}}\cdot\mathrm{d}\boldsymbol{r}$，从而保守力做功恒等于**势能增量的负值** $W_{\text{保}} = E_{pA} - E_{pB} = -\Delta E_p$）：

| 保守力名称 | 力的表达式 | 保守力从 $A$ 到 $B$ 做的功 $W_{\text{保}}$ | 约定势能零点与势能函数 $E_p$ |
| --- | --- | --- | --- |
| **近地重力** | $\boldsymbol{F} = -mg\boldsymbol{k}$ | $mg(z_A - z_B)$ | 取 $z=0$ 为零点：$E_p(z) = mgz$ |
| **弹簧弹性力** | $\boldsymbol{F} = -kx\boldsymbol{i}$（$x$ 为形变量） | $\dfrac{1}{2}kx_A^2 - \dfrac{1}{2}kx_B^2$ | 取**弹簧原长 $x=0$** 为零点：$E_p(x) = \dfrac{1}{2}kx^2$ |
| **万有引力** | $\boldsymbol{F} = -G\dfrac{Mm}{r^2}\boldsymbol{e}_r$ | $GMm\left(\dfrac{1}{r_B} - \dfrac{1}{r_A}\right)$ | 取**无穷远 $r=\infty$** 为零点：$E_p(r) = -G\dfrac{Mm}{r} < 0$ |

切记两条物理底线：第一，**势能属于以保守力相互作用的整个物体系（如重物与地球共有），不属于单个质点**；第二，势能的绝对数值取决于零点人为规定（相对性），但两点间的**势能差 $\Delta E_p$ 与零点选取无关**，且势能只取决于质点间相对位置，与惯性参考系选取无关。

如果反过来已经知道了空间势能分布函数 $E_p(x, y, z)$，怎么求保守力 $\boldsymbol{F}$？考察微元关系 $\mathrm{d}W_{\text{保}} = F_x\,\mathrm{d}x + F_y\,\mathrm{d}y + F_z\,\mathrm{d}z = -\mathrm{d}E_p = -\left(\dfrac{\partial E_p}{\partial x}\mathrm{d}x + \dfrac{\partial E_p}{\partial y}\mathrm{d}y + \dfrac{\partial E_p}{\partial z}\mathrm{d}z\right)$，逐项对比系数，得到贯穿力学与电磁学的**保守力负梯度公式**：

$$
\boldsymbol{F} = -\nabla E_p = -\left(\frac{\partial E_p}{\partial x}\boldsymbol{i} + \frac{\partial E_p}{\partial y}\boldsymbol{j} + \frac{\partial E_p}{\partial z}\boldsymbol{k}\right)
$$

负号的几何意义极其鲜明：**梯度 $\nabla E_p$ 指向势能增加最快的方向，而保守力永远推着物体往势能下降最快的方向走！**

顺着这个几何图像看一维**势能曲线 $E_p(x)$**，平衡位置与稳定性一眼即判：

- **平衡位置**：受力 $F_x = -\dfrac{\mathrm{d}E_p}{\mathrm{d}x} = 0$，对应势能曲线上切线水平的驻点；
- **稳定平衡（势阱谷底）**：$\dfrac{\mathrm{d}E_p}{\mathrm{d}x} = 0$ 且 $\dfrac{\mathrm{d}^2 E_p}{\mathrm{d}x^2} > 0$。稍微往右偏（$\Delta x > 0$），斜率变正，力 $F_x = -\mathrm{d}E_p/\mathrm{d}x < 0$ 把质点拉回谷底，并在谷底附近做微幅简谐振动（等效劲度系数恰为二阶导数 $k_{\text{eff}} = E_p''(x_0)$！）；
- **不稳定平衡（势垒峰顶）**：$\dfrac{\mathrm{d}E_p}{\mathrm{d}x} = 0$ 且 $\dfrac{\mathrm{d}^2 E_p}{\mathrm{d}x^2} < 0$。轻轻一碰，力就顺着下坡把质点推走，一去不复返。

**思考与小练 1**（2009 春期末选择题第 3 题改编，弹簧非原长区间做功陷阱）：劲度系数为 $k$、自然原长为 $l_0$ 的轻弹簧竖直悬挂，下端挂一空托盘平衡时弹簧总长为 $l_1$；现往托盘中轻放一重物，弹簧继续拉长到总长 $l_2$。求弹簧长度由 $l_1$ 变为 $l_2$ 的过程中，**弹簧弹性力**所做的功。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：胡克定律 $F = -kx$ 中的 $x$ 永远是**相对于弹簧自然原长 $l_0$ 的伸长量**，而不是弹簧总长度 $l$，更不是相对于挂托盘后新平衡位置 $l_1$ 的位移！

**完整解答**：

当弹簧总长度为 $l$ 时，相对于原长 $l_0$ 的伸长量为 $\xi = l - l_0$，弹簧向上拉托盘的弹力为 $F(l) = -k(l - l_0)$（取向下伸长方向为坐标正向 $+l$）。
因此弹簧从总长 $l_1$ 伸长到 $l_2$ 时，弹性力做的功为：

$$
W_{\text{弹}} = \int_{l_1}^{l_2} -k(l - l_0)\,\mathrm{d}l = \frac{1}{2}k(l_1 - l_0)^2 - \frac{1}{2}k(l_2 - l_0)^2 < 0
$$

**易错提醒**：最常误选的两个干扰项是 $-\int_{l_1}^{l_2} kl\,\mathrm{d}l$（把总长当伸长量）和 $-\dfrac{1}{2}k(l_2 - l_1)^2$（把平方差 $\xi_1^2 - \xi_2^2$ 错当成差平方 $-(\xi_2 - \xi_1)^2$，漏掉了原有预拉力 $k(l_1 - l_0)$ 走过 $(l_2 - l_1)$ 所做的负功！）。

</details>

## 质点系功能原理与机械能守恒判据

对整个质点系把所有质点的动能定理求和，把内力功拆成“保守内力功 $W_{\text{保内}}$”和“非保守内力功 $W_{\text{非保内}}$”两部分：

$$
W_{\text{外}} + W_{\text{保内}} + W_{\text{非保内}} = E_{k2} - E_{k1}
$$

把保守内力功改写成势能减量 $W_{\text{保内}} = E_{p1} - E_{p2}$ 并移到等号右边，定义系统总机械能 $E = E_k + E_p$，立刻得到**质点系功能原理**：

$$
W_{\text{外}} + W_{\text{非保内}} = (E_{k2} + E_{p2}) - (E_{k1} + E_{p1}) = E_2 - E_1
$$

由此一眼锁定期末必考概念题——**机械能守恒的充要条件**（2024 春期末选择题第 2 题、2020 春选择题第 3 题连续原题考查！）：

- 当在研究的全部过程中每一小段都有 **$W_{\text{外}} + W_{\text{非保内}} = 0$**（通常是**外力不做功，且系统内非保守内力也不做功**）时，系统总机械能 $E = E_k + E_p$ 保持恒定！
- 切勿把**动量守恒条件**和**机械能守恒条件**混为一谈，用下面两道反例一锤定音：
  1. **合外力为零 $\nRightarrow$ 机械能守恒**：光滑水平面上一颗炸弹爆炸（或两泥球粘连碰撞），合外力为零，动量严格守恒；但炸药化学能释放（或塑性形变内摩擦力做负功），$W_{\text{非保内}} \neq 0$，机械能暴增（或骤减）！
  2. **机械能守恒 $\nRightarrow$ 合外力为零（动量守恒）**：单摆在光滑固定悬点下摆动（取摆球与地球为系统），悬点细绳拉力对球不做功（球速垂直于绳），机械能守恒；但地球和悬点支架受外力，摆球动量时刻改变，合外力并不为零！

用机械能守恒列式严格执行三步走：**① 明确圈定系统**（把地球、弹簧包进系统，重力和弹力才算保守内力写进 $E_p$，千万别一边写重力势能 $mgh$ 一边又在左端重复算重力做功！）；**② 明确标出每个保守势能的零势能参考面**；**③ 写初末状态等式 $E_{k1} + E_{p1} = E_{k2} + E_{p2}$**。

**思考与小练 2**（双原子分子 Lennard-Jones 类势能曲线分析）：双原子分子间相互作用势能可近似表示为 $E_p(r) = \dfrac{a}{r^{12}} - \dfrac{b}{r^6}$，其中 $r$ 为两原子核间距，$a, b > 0$ 为常数，无穷远处势能为零。求：（1）两原子间相互作用力 $F_r(r)$；（2）稳定平衡间距 $r_0$ 与将处于平衡态的分子拆散到无穷远所需的最小解离能 $D_e$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：径向保守力直接由负导数 $F_r = -\mathrm{d}E_p/\mathrm{d}r$ 给出（$F_r > 0$ 表示沿径向向外排斥，$F_r < 0$ 表示向内吸引）；令 $F_r = 0$ 找到势阱最低点 $r_0$，阱深 $0 - E_p(r_0)$ 即为解离能。

**完整解答**：

1. 对 $E_p(r)$ 求径向负梯度：

   $$
   F_r(r) = -\frac{\mathrm{d}E_p}{\mathrm{d}r} = \frac{12a}{r^{13}} - \frac{6b}{r^7}
   $$

   近距时第一项正排斥占优，远距时第二项负吸引占优。

2. 令平衡条件 $F_r(r_0) = 0$：

   $$
   \frac{12a}{r_0^{13}} = \frac{6b}{r_0^7} \implies r_0^6 = \frac{2a}{b} \implies r_0 = \left(\frac{2a}{b}\right)^{1/6}
   $$

   检验二阶导数 $E_p''(r_0) = \dfrac{156a}{r_0^{14}} - \dfrac{42b}{r_0^8} = \dfrac{36b}{r_0^8} > 0$，确为稳定平衡势阱谷底。
   将 $r_0^6 = 2a/b$ 代回势能函数，求得谷底最低势能：

   $$
   E_p(r_0) = \frac{a}{(2a/b)^2} - \frac{b}{2a/b} = \frac{b^2}{4a} - \frac{b^2}{2a} = -\frac{b^2}{4a}
   $$

   将分子从静止平衡态拆散到 $r \to \infty$（末态动能为零、势能为零），至少需外界补充的解离能为：

   $$
   D_e = E_p(\infty) - E_p(r_0) = 0 - \left(-\frac{b^2}{4a}\right) = \frac{b^2}{4a}
   $$

**易错提醒**：很多同学直接令 $E_p(r) = 0$ 解出 $r = (a/b)^{1/6}$ 当作平衡位置！记住：**势能为零点绝不等于受力为零的平衡点**（$E_p = 0$ 时斜率陡峭得很，排斥力巨大），平衡点看的是导数 $E_p'(r) = 0$。

</details>

**思考与小练 3**（改编自 2015 春期末选择题第 2 题与 2013 春计算题第 1 题）：质量为 $m$ 的质点在 $Oxy$ 平面内沿椭圆轨道运动，运动学方程为 $\boldsymbol{r}(t) = A\cos\omega t\,\boldsymbol{i} + B\sin\omega t\,\boldsymbol{j}$（其中 $A > B > 0$，$\omega > 0$ 为常数）。求：（1）质点所受合力 $\boldsymbol{F}$ 关于位矢 $\boldsymbol{r}$ 的表达式，并判断该力是否为保守有心力；（2）从 $t = 0$ 到 $t = \dfrac{\pi}{2\omega}$ 时间内，合力对质点做的功 $W$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第一问连求两次导数得 $\boldsymbol{a}(t)$，一眼就能发现它与 $\boldsymbol{r}(t)$ 成反比共线；第二问千万别去硬算椭圆弧长曲线积分 $\int \boldsymbol{F}\cdot\mathrm{d}\boldsymbol{r}$，直接用**质点动能定理 $W = E_{k2} - E_{k1}$** 两行秒杀！

**完整解答**：

1. 对 $\boldsymbol{r}(t)$ 求一阶、二阶导数：

   $$
   \boldsymbol{v}(t) = -A\omega\sin\omega t\,\boldsymbol{i} + B\omega\cos\omega t\,\boldsymbol{j}
   $$

   $$
   \boldsymbol{a}(t) = -A\omega^2\cos\omega t\,\boldsymbol{i} - B\omega^2\sin\omega t\,\boldsymbol{j} = -\omega^2\boldsymbol{r}(t)
   $$

   故质点所受合力为 $\boldsymbol{F}(\boldsymbol{r}) = m\boldsymbol{a} = -m\omega^2\boldsymbol{r} = -m\omega^2(x\boldsymbol{i} + y\boldsymbol{j})$。该力始终指向原点 $O$，且大小只与离原点的距离 $r$ 有关（可由势能 $E_p = \dfrac{1}{2}m\omega^2(x^2 + y^2) = \dfrac{1}{2}m\omega^2 r^2$ 负梯度导出），因此是严格的有心保守力（二维各向同性谐振子力）。

2. 在 $t_1 = 0$ 时，质点过长轴端点 $(A, 0)$，$\boldsymbol{v}(0) = B\omega\boldsymbol{j}$，初动能 $E_{k1} = \dfrac{1}{2}m B^2\omega^2$；
   在 $t_2 = \dfrac{\pi}{2\omega}$ 时，质点过短轴端点 $(0, B)$，$\boldsymbol{v}(t_2) = -A\omega\boldsymbol{i}$，末动能 $E_{k2} = \dfrac{1}{2}m A^2\omega^2$。
   由动能定理立得外力做的功：

   $$
   W = E_{k2} - E_{k1} = \frac{1}{2}m\omega^2(A^2 - B^2) > 0
   $$

**易错提醒**：看清椭圆长轴端点 $(A, 0)$ 处速度其实是**最小**的 $B\omega$，而短轴端点 $(0, B)$ 处速度是**最大**的 $A\omega$！很多同学直觉上把坐标 $A$ 配给了 $t=0$ 时的速度，把正负号写反成 $\frac{1}{2}m\omega^2(B^2 - A^2)$。

</details>
