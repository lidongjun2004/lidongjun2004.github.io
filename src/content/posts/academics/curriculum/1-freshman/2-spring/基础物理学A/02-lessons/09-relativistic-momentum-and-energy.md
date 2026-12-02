---
title: "第 9 讲：相对论动量、质能方程与粒子碰撞反应"
description: "重构洛伦兹协变的相对论动量与总能量，打通质能关系、能动量金三角恒等式、光子动量及高能粒子衰变对撞守恒计算。"
date: 2026-08-27
updated: 2026-12-02
---

既然时间与空间在高速下都已经改写了洛伦兹变换，经典力学里的动量 $\boldsymbol{p} = m_0\boldsymbol{v}$ 和动能 $E_k = \frac{1}{2}m_0 v^2$ 还能保住吗？

试想两颗完全相同的弹性小球在质心系发生斜碰，动量守恒；如果我们换到一艘高速飞过的飞船系里，用第 8 讲的洛伦兹速度变换把碰撞前后的速度变过去，你会震惊地发现：**$\sum m_0\boldsymbol{v}$ 在新惯性系里不再守恒了！** 更明显的是，如果我们一直给电子施加恒定电场力 $F$，按经典公式 $F\Delta t = m_0\Delta v$，只要时间够长，电子速度迟早会冲破光速 $c$，直接撞碎狭义相对论的根基。

要想让“动量守恒定律在一切惯性系中都取相同形式”（狭义相对性原理），并且保证越接近光速越难继续加速，我们必须把洛伦兹因子 $\gamma$ 引进动力学定义里。

## 相对论动量与牛顿第二定律的协变形式

设粒子在自身静止系测得的质量为**静质量 $m_0$**（$m_0$ 是粒子的内禀不变量，不随运动速度改变）。当粒子在某惯性系中以速度 $\boldsymbol{v}$ 运动时，定义其**相对论动量**为：

$$
\boldsymbol{p} = \gamma m_0\boldsymbol{v} = \frac{m_0\boldsymbol{v}}{\sqrt{1 - v^2/c^2}}
$$

（部分早期教材把 $\gamma m_0$ 记作“运动质量 $m(v) = \gamma m_0$”，写成 $\boldsymbol{p} = m\boldsymbol{v}$；在现代物理与北航考题中，认准静质量 $m_0$ 与因子 $\gamma$ 分开写最清晰不易混。）

看看这个定义如何完美化解超光速危机：当 $v \ll c$ 时，$\gamma \to 1$，$\boldsymbol{p}$ 退化为经典动量 $m_0\boldsymbol{v}$；而当 $v \to c$ 时，分母趋于零，$\gamma \to \infty$，粒子的动量趋向无穷大！此时相对论形式的牛顿第二定律**只能写动量导数形式**（绝不能再写 $\boldsymbol{F} = m\boldsymbol{a}$！因为 $\gamma(v)$ 随时间也在变，力与加速度甚至可以不共线）：

$$
\boldsymbol{F} = \frac{\mathrm{d}\boldsymbol{p}}{\mathrm{d}t} = \frac{\mathrm{d}}{\mathrm{d}t}\left(\frac{m_0\boldsymbol{v}}{\sqrt{1 - v^2/c^2}}\right)
$$

即使恒力持续作用无穷久，冲量 $\boldsymbol{F}t \to \infty$ 也只是把动量 $\boldsymbol{p}$ 推向无穷大，而速度 $v$ 永远只能无限逼近光速 $c$ 却跨不过去。

## 相对论动能、静能与爱因斯坦质能关系

给初态静止的粒子做功，它的动能会变成多少？千万别想当然写成 $\frac{1}{2}\gamma m_0 v^2$（那是错的！）！我们必须老老实实用第 4 讲的动能微元定义 $\mathrm{d}E_k = \boldsymbol{F}\cdot\mathrm{d}\boldsymbol{r} = \dfrac{\mathrm{d}\boldsymbol{p}}{\mathrm{d}t}\cdot\mathrm{d}\boldsymbol{r} = \boldsymbol{v}\cdot\mathrm{d}\boldsymbol{p}$ 从头积分一次。

观察 $\gamma = (1 - v^2/c^2)^{-1/2}$，两边求微分有一个极巧的恒等式：$\mathrm{d}\gamma = -\dfrac{1}{2}(1 - v^2/c^2)^{-3/2}\left(-\dfrac{2v\,\mathrm{d}v}{c^2}\right) = \gamma^3 \dfrac{v\,\mathrm{d}v}{c^2}$。而计算 $\boldsymbol{v}\cdot\mathrm{d}(\gamma m_0\boldsymbol{v})$：

$$
\mathrm{d}E_k = m_0\boldsymbol{v}\cdot(v\text{ 对应的 }\gamma\,\mathrm{d}\boldsymbol{v} + \boldsymbol{v}\,\mathrm{d}\gamma) = m_0(\gamma v\,\mathrm{d}v + v^2\,\mathrm{d}\gamma) = m_0 c^2\left[\gamma\frac{v\,\mathrm{d}v}{c^2} + \frac{v^2}{c^2}\left(\gamma^3\frac{v\,\mathrm{d}v}{c^2}\right)\right]
$$

通分提取 $\gamma^3 \dfrac{v\,\mathrm{d}v}{c^2}$，括号里是 $(1 - v^2/c^2) + v^2/c^2 \equiv 1$！也就是说，**$\mathrm{d}E_k$ 竟然就等于 $m_0 c^2\,\mathrm{d}\gamma$**！从静止（$v = 0,\; \gamma = 1$）积分到任意速度 $v$（对应 $\gamma$），一步积出**相对论动能公式**：

$$
E_k = \int_1^\gamma m_0 c^2\,\mathrm{d}\gamma = (\gamma - 1)m_0 c^2 = \frac{m_0 c^2}{\sqrt{1 - v^2/c^2}} - m_0 c^2
$$

立刻用二项式展开 $(1 - x)^{-1/2} \approx 1 + \frac{1}{2}x + \frac{3}{8}x^2$ 做低速极限（$v \ll c$）检验：

$$
E_k = \left(1 + \frac{1}{2}\frac{v^2}{c^2} + \cdots - 1\right)m_0 c^2 \approx \frac{1}{2}m_0 v^2
$$

牛顿动能公式只是相对论动能在低速下截断的一阶近似！（例如 2020 春选择题第 5 题：把电子从静止加速到 $0.7c$，需做功 $W = E_k = (\gamma - 1)m_e c^2 = \left(\frac{1}{\sqrt{1 - 0.49}} - 1\right)m_e c^2 \approx (1.40 - 1)m_e c^2 = 0.40 m_e c^2$，如果误用 $\frac{1}{2}m_e(0.7c)^2 = 0.245 m_e c^2$ 就会直接选进干扰项 A！）

再看相对论动能表达式 $E_k = \gamma m_0 c^2 - m_0 c^2$，它是两项之差：

- 减号后面与运动无关的常数项 **$E_0 = m_0 c^2$**，表明哪怕静止不动的物体内部也蕴藏着巨大的固有能量，称为**静能（静止能量）**；
- 减号前面随速度增长的 **$E = \gamma m_0 c^2 = E_0 + E_k$**，称为粒子的**相对论总能量**。

这就是爱因斯坦最著名的**质能方程**。当重核裂变、轻核聚变或正反粒子湮灭时，如果反应前后系统总静质量减少了亏损量 $\Delta m_0$（注意**总能量始终严格守恒**！），那部分静能就会转化为反应产物的巨大动能或光子辐射能释放出来：$\Delta E_{\text{释放}} = \lvert\Delta m_0\rvert c^2$。

## 相对论能动量“金三角”与自然单位速算

考场上十道相对论计算题有八道不需要先绕弯求速度 $v$！把总能量 $E = \gamma m_0 c^2$ 和动量模 $p = \gamma m_0 v$ 放在一起，做两步代数变形，就能拿到全场最好用的两个黄金公式：

1. **速度-动量-总能量直通式**（直接把两式相除消去 $\gamma m_0$！）：

   $$
   \frac{\boldsymbol{p}c^2}{E} = \frac{\gamma m_0\boldsymbol{v} c^2}{\gamma m_0 c^2} = \boldsymbol{v} \implies \frac{\boldsymbol{v}}{c} = \frac{\boldsymbol{p}c}{E}
   $$

   只要题目给了动量和总能量问速度，连平方根都不用开，一行相除秒出！
2. **能动量直角金三角恒等式**（消去速度 $v$ 和 $\gamma$，因为 $\gamma^2(1 - v^2/c^2) \equiv 1$）：

   $$
   E^2 - p^2 c^2 = \gamma^2 m_0^2 c^4\left(1 - \frac{v^2}{c^2}\right) = m_0^2 c^4 \implies E^2 = (pc)^2 + (m_0 c^2)^2
   $$

你可以画一个直角三角形完美记住它：**斜边是总能量 $E = E_0 + E_k$，一条直角边是静能 $E_0 = m_0 c^2$，另一条直角边是 $pc$**！而且因为静质量 $m_0$ 与参考系无关，$E^2 - p^2 c^2 = m_0^2 c^4$ 是所有惯性系算出来都完全相同的**四维能量-动量洛伦兹不变量**！

看两个特例与高能物理最省力的单位制：

- **无静质量粒子（光子、胶子，$m_0 = 0$）**：金三角退化为一条直线，静能 $E_0 = 0$，总能量全部是运动能量，恒以光速 $c$ 运动（$pc/E = v/c = 1$），动量与能量满足 **$E = pc$**（结合普朗克公式 $E = h\nu = hc/\lambda$ 即得光子动量 $p = h/\lambda$）！
- **高能物理常用单位（$\mathrm{MeV}$、$\mathrm{MeV}/c$、$\mathrm{MeV}/c^2$）**：电子静能约为 $0.511\,\mathrm{MeV}$（$1\,\mathrm{MeV} = 10^6 \times 1.60\times 10^{-19}\,\mathrm{J} = 1.60\times 10^{-13}\,\mathrm{J}$）。当题目给出能量用 $\mathrm{MeV}$、动量用 $\mathrm{MeV}/c$ 时，**千万不要傻傻全乘 $1.6\times 10^{-19}$ 和 $3\times 10^8$ 化成焦耳和千克米每秒**！你看：若 $p = 8\,\mathrm{MeV}/c$，乘上 $c$ 之后 **$pc = 8\,\mathrm{MeV}$**，单位直接跟 $E$ 对齐，口算 $E^2 = (pc)^2 + E_0^2$ 三秒搞定！

**思考与小练 1**（2022 春期末选择题第 5 题真题：3 秒秒杀能动量求速度）：在惯性系 $S$ 中，测得一粒子的动量分量为 $(p_x, p_y, p_z) = (4,\; 2\sqrt{3},\; 6)\,\mathrm{MeV}/c$，总能量为 $E = 10\,\mathrm{MeV}$。求在 $S$ 系中测得该粒子的速率 $v$ 以及该粒子的静止能量 $E_0$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：千万别化成国际单位制！先用勾股定理算出总动量大小 $p$（得到 $pc$ 的 $\mathrm{MeV}$ 数值），然后直接用直通公式 $v/c = pc / E$ 和金三角 $E_0 = \sqrt{E^2 - (pc)^2}$ 口算！

**完整解答**：

计算动量模乘光速 $pc$：

$$
pc = \sqrt{4^2 + (2\sqrt{3})^2 + 6^2}\,\mathrm{MeV} = \sqrt{16 + 12 + 36}\,\mathrm{MeV} = \sqrt{64}\,\mathrm{MeV} = 8\,\mathrm{MeV}
$$

1. 由直通公式 $\dfrac{v}{c} = \dfrac{pc}{E}$ 立得粒子速率：

   $$
   v = \frac{8\,\mathrm{MeV}}{10\,\mathrm{MeV}}\,c = \frac{4}{5}c = 0.8c
   $$

2. 由金三角 $E^2 = (pc)^2 + E_0^2$（勾三股四弦五：$6, 8, 10$！）立得粒子静止能量：

   $$
   E_0 = m_0 c^2 = \sqrt{10^2 - 8^2}\,\mathrm{MeV} = 6\,\mathrm{MeV}
   $$

**易错提醒**：如果在考场上把 $1.6\times 10^{-19}$ 和 $3\times 10^8$ 代进去按计算器，至少浪费 4 分钟且极易按错十的幂次；保持 $\mathrm{MeV}$ 体系，最后一步自动消光量纲直接出几分之几 $c$！

</details>

**思考与小练 2**（2022 春计算题第 2 题与 2020 春计算题第 2 题融合真题：高能介子寿命与平均飞行距离）：已知某种不稳定粒子的静止能量为 $E_0 = 100\,\mathrm{MeV}$，固有平均寿命为 $\tau_0 = 2.0\times 10^{-6}\,\mathrm{s}$。若在实验室中测得它的**动能**为 $E_k = 1900\,\mathrm{MeV}$（即总能量 $E = 2000\,\mathrm{MeV}$），求在实验室参考系中测得该粒子的：（1）运动速率 $v$；（2）平均寿命 $\tau$；（3）从产生到衰变的平均飞行距离 $L$。（真空光速 $c = 3.0\times 10^8\,\mathrm{m/s}$。）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：连接第 8 讲运动学与第 9 讲动力学的唯一桥梁就是**洛伦兹因子 $\gamma$**！由能量定义一眼看出 $\gamma = \dfrac{E}{E_0} = \dfrac{E_0 + E_k}{E_0}$！拿到 $\gamma$ 之后，速度 $v = c\sqrt{1 - 1/\gamma^2}$、实验室寿命 $\tau = \gamma\tau_0$、飞行距离 $L = v\tau$ 顺藤摸瓜一行一个！

**完整解答**：

1. 先算总能量与洛伦兹因子 $\gamma$（注意区分题干给的是总能量 $E$ 还是动能 $E_k$！）：

   $$
   E = E_0 + E_k = 100 + 1900 = 2000\,\mathrm{MeV}, \qquad \gamma = \frac{E}{E_0} = \frac{2000}{100} = 20
   $$

   由 $\gamma = \dfrac{1}{\sqrt{1 - v^2/c^2}} = 20$ 反解速率：

   $$
   v = c\sqrt{1 - \frac{1}{\gamma^2}} = c\sqrt{1 - \frac{1}{400}} = \frac{\sqrt{399}}{20}c \approx 0.9987c \approx 2.996\times 10^8\,\mathrm{m/s}
   $$

2. 固有寿命 $\tau_0$ 是在粒子自身静止系单钟测得的最短时间，实验室系存在时间延缓（钟慢效应）：

   $$
   \tau = \gamma\tau_0 = 20 \times 2.0\times 10^{-6}\,\mathrm{s} = 4.0\times 10^{-5}\,\mathrm{s}
   $$

3. 在实验室系中，平均飞行距离等于实验室速率乘以**延缓后的实验室平均寿命** $\tau$：

   $$
   L = v\tau = \frac{\sqrt{399}}{20} \times 3.0\times 10^8 \times 4.0\times 10^{-5}\,\mathrm{m} = 600\sqrt{399}\,\mathrm{m} \approx 1.198\times 10^4\,\mathrm{m} \approx 12.0\,\mathrm{km}
   $$

**易错提醒**：2022 春真题给的是“静能 $105.7\,\mathrm{MeV}$，**动能** $150\,\mathrm{MeV}$”，很多同学没看清“动能”二字，直接算成 $\gamma = 150 / 105.7$（正确应为 $\gamma = (105.7 + 150)/105.7 \approx 2.419$）！算 $\gamma$ 前务必确认分子是总能量 $E = E_0 + E_k$！

</details>

## 高能粒子碰撞与衰变：总能量守恒 + 总动量守恒

在孤立的相对论粒子碰撞、湮灭或自发衰变过程中，虽然**静质量之和不守恒**、**动能之和一般也不守恒**，但下面两条铁律永远联立成立：

$$
\sum_i \boldsymbol{p}_{i,\text{初}} = \sum_f \boldsymbol{p}_{f,\text{末}}, \qquad \sum_i E_{i,\text{初}} = \sum_f E_{f,\text{末}}
$$

并且系统总能量与总动量构成的**系统不变质量平方**：

$$
\left(\sum E\right)^2 - \left(\sum \boldsymbol{p}c\right)^2 = \text{参考系不变量}
$$

利用这个不变量，连最难的粒子反应题都能三行拿下！

**思考与小练 3**（经典静止粒子衰变与对撞双模型）：（1）一静止的不稳定粒子 $A$（静质量为 $M$）自发衰变为一个静质量为 $m$（$m < M$）的粒子 $B$ 和一个无静质量的光子 $\gamma$，求光子带走的能量 $E_\gamma$ 与粒子 $B$ 获得的动能 $E_{kB}$；（2）若改为在加速器中用一束高能质子（静质量 $m_p$）轰击**静止在靶上**的另一颗质子，产生一对正负质子新粒子：$p + p \to p + p + p + \bar{p}$，求入射质子所需的最小阈值动能 $E_{k,\min}$（提示：在质心系中末态 4 个粒子全部相对静止时所需能量最小，利用系统不变量直接联立实验室系与质心系！）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第（1）问在母粒子静止系中初动量为零，故粒子 $B$ 与光子动量等大反向 $p_B = p_\gamma = E_\gamma / c$，代入 $B$ 的金三角消去 $E_B$ 即出；第（2）问如果硬列实验室动量守恒极繁琐，直接利用“实验室系 $(\sum E)^2 - (\sum \boldsymbol{p}c)^2 =$ 质心系 $(\sum E^*)^2 - 0$”一行秒杀！

**完整解答**：

1. **静止粒子衰变 $A \to B + \gamma$**：
   初态静止：$E_{\text{初}} = Mc^2$，$\boldsymbol{p}_{\text{初}} = \boldsymbol{0}$。
   末态动量守恒给出 $p_B = p_\gamma$，而对光子有 $E_\gamma = p_\gamma c \implies p_B c = E_\gamma$。
   末态总能量守恒给出 $E_B + E_\gamma = Mc^2 \implies E_B = Mc^2 - E_\gamma$。
   对粒子 $B$ 应用能动量金三角 $E_B^2 = (p_B c)^2 + (mc^2)^2$：

   $$
   (Mc^2 - E_\gamma)^2 = E_\gamma^2 + m^2 c^4 \implies M^2 c^4 - 2Mc^2 E_\gamma + E_\gamma^2 = E_\gamma^2 + m^2 c^4
   $$

   二次项 $E_\gamma^2$ 自动消去！直接解得光子能量与粒子 $B$ 的动能：

   $$
   E_\gamma = \frac{M^2 - m^2}{2M}c^2, \qquad E_{kB} = E_B - mc^2 = \left(Mc^2 - \frac{M^2 - m^2}{2M}c^2\right) - mc^2 = \frac{(M - m)^2}{2M}c^2
   $$

2. **打固定靶阈值动能 $p + p \to 3p + \bar{p}$**：
   - 在**实验室系**中：入射质子总能量为 $E_1 = m_p c^2 + E_k$，动量满足 $(p_1 c)^2 = E_1^2 - m_p^2 c^4$；靶质子静止，$E_2 = m_p c^2,\; p_2 = 0$。故初态系统不变量为：

     $$
     (E_1 + m_p c^2)^2 - (p_1 c)^2 = E_1^2 + 2E_1 m_p c^2 + m_p^2 c^4 - (E_1^2 - m_p^2 c^4) = 2m_p c^2(E_1 + m_p c^2)
     $$

   - 在**质心系**中：总动量恒为零（$\sum\boldsymbol{p}^* = \boldsymbol{0}$）。处于产生阈值时，末态 4 个粒子（3 个质子 + 1 个反质子，静质量均为 $m_p$）在质心系中恰好全部静止（内动能为零，对应实验室系中 4 个粒子以相同速度共速飞出），故质心系最小末态总能量为 $E^*_{\min} = 4m_p c^2$，不变量为 $(4m_p c^2)^2 - 0 = 16 m_p^2 c^4$。
   由参考系不变量相等：

   $$
   2m_p c^2(E_1 + m_p c^2) = 16 m_p^2 c^4 \implies E_1 = 7m_p c^2 \implies E_{k,\min} = E_1 - m_p c^2 = 6m_p c^2
   $$

**易错提醒**：第（2）问千万别以为新造出一对正反质子（静能 $2m_p c^2$）只需入射动能 $2m_p c^2$！因为打固定靶时初态总动量不为零，末态 4 颗粒子绝不可能在实验室同时停下来，巨大的质心平动动能硬生生吞掉了另外 $4m_p c^2$，总门槛高达 **$6m_p c^2$**（这也是为什么现代高能物理都要造正负粒子对撞机——对撞时实验室本身就是总动量为零的质心系，每束粒子只需提供 $1m_p c^2$ 动能就能造出新粒子！）。

</details>
