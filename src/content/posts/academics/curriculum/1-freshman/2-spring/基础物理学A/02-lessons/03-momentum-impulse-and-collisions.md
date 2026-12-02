---
title: "第 3 讲：动量、冲量、变质量运动与碰撞"
description: "从时间累积效应建立质点与质点系动量定理，掌握单向守恒判据、火箭推进与柔绳落地的变质量微元建模，以及恢复系数与质心系碰撞速算。"
date: 2026-08-27
updated: 2026-12-02
---

挥舞球拍击打网球，接触时间只有短短几毫秒，球拍变形产生的弹力先从零猛增到几百牛顿再迅速归零。没人能写出这几毫秒内精确的函数 $F(t)$，上一讲的动力学微分方程瞬间失去了抓手。但我们并不关心每一微秒球是怎么变形的，我们只关心接触前后球的速度从多少变成了多少。

只要把牛顿第二定律对**时间**积分，把瞬间剧烈起伏的力打包成“总冲量”，中间一团乱麻的过程细节就被直接绕过去了。如果再把两个碰撞物体装进同一个系统，连它们之间那对看不清摸不着的内力冲量也会因为牛顿第三定律成对抵消——这就是动量定理与动量守恒威力巨大的根源。

## 冲量与质点（系）动量定理

把牛顿第二定律 $\boldsymbol{F} = \mathrm{d}\boldsymbol{p}/\mathrm{d}t$ 两边同乘 $\mathrm{d}t$，从初时刻 $t_1$ 积分到末时刻 $t_2$，立即得到**质点动量定理**：

$$
\boldsymbol{I} = \int_{t_1}^{t_2} \boldsymbol{F}(t)\,\mathrm{d}t = \boldsymbol{p}_2 - \boldsymbol{p}_1 = m\boldsymbol{v}_2 - m\boldsymbol{v}_1
$$

左边的积分 $\boldsymbol{I}$ 定义为这段时间内合力的**冲量**，单位是 $\mathrm{N\cdot s}$（与动量单位 $\mathrm{kg\cdot m/s}$ 完全等价）。计算冲量时死守两条规矩：

1. **冲量和动量都是矢量**！一维反弹要规定正方向（质量 $0.1\,\mathrm{kg}$ 的小球以 $10\,\mathrm{m/s}$ 垂直撞墙后以 $10\,\mathrm{m/s}$ 弹回，动量改变量大小是 $2\,\mathrm{kg\cdot m/s}$ 而不是 $0$）；二维转弯（如圆锥摆转过半圈）绝不能把初末速率相减，必须按平行四边形法则画矢量差 $\Delta\boldsymbol{p} = \boldsymbol{p}_2 - \boldsymbol{p}_1$。
2. 当未知变力与已知恒力（如重力 $m\boldsymbol{g}$）同时作用时，注意题目问的是**合外力的冲量**还是**某一个力（如绳拉力、地面支持力）的冲量**——两者相差一个重力的冲量 $m\boldsymbol{g}\Delta t$！

现在把视野放大到由 $N$ 个质点组成的**质点系**。第 $i$ 个质点既受系统外部物体的外力 $\boldsymbol{F}_i^{\text{外}}$，又受系统内其他质点 $j$ 施加的内力 $\boldsymbol{f}_{ij}$。把所有质点的动量定理全部加起来：

$$
\frac{\mathrm{d}}{\mathrm{d}t}\left(\sum_{i=1}^N \boldsymbol{p}_i\right) = \sum_{i=1}^N \boldsymbol{F}_i^{\text{外}} + \sum_{i=1}^N \sum_{j\neq i} \boldsymbol{f}_{ij}
$$

根据牛顿第三定律，每一对内力满足 $\boldsymbol{f}_{ij} + \boldsymbol{f}_{ji} = \boldsymbol{0}$，且作用时间完全同步，因此**所有内力之和（以及内力冲量之和）恒等于零**！定义系统总动量 $\boldsymbol{P} = \sum_i m_i\boldsymbol{v}_i$，就得到**质点系动量定理**：

$$
\frac{\mathrm{d}\boldsymbol{P}}{\mathrm{d}t} = \boldsymbol{F}_{\text{合外}}, \qquad \int_{t_1}^{t_2} \boldsymbol{F}_{\text{合外}}\,\mathrm{d}t = \boldsymbol{P}_2 - \boldsymbol{P}_1
$$

内力可以让炸弹碎片四散飞溅，却改变不了系统总动量分毫。由此顺理成章导出**动量守恒定律**的三种实战场景：

- **严格总守恒**：$\boldsymbol{F}_{\text{合外}} = \boldsymbol{0}$，系统总动量矢量 $\boldsymbol{P}$ 保持常矢量；
- **单方向分量守恒（考场最高频！）**：总合外力不为零，但某一个坐标轴方向外力投影为零（例如光滑水平面上的斜劈与滑块系统，竖直方向滑块加速下滑导致系统竖直失重，$N_{\text{地}} < (M+m)g$，总动量不守恒；但**水平方向不受任何外力**，故 $P_x = Mv_x + mv_{bx} = \text{常量}$！）；
- **瞬时近似守恒**：碰撞、爆炸、打击等极短时间 $\Delta t \to 0$ 内，剧烈内力 $f_{\text{内}} \gg F_{\text{外}}$（如重力、普通地面摩擦），有限外力的冲量 $F_{\text{外}}\Delta t \approx 0$ 可忽略，碰撞前后瞬间动量守恒。（警惕例外：若斜向撞击粗糙地面或铰链固定轴，法向巨大冲力 $N$ 会同步诱发巨大的切向滑动摩擦冲量 $\mu N\Delta t$ 或轴向反冲，此时该方向不可随便当外冲量为零！）

同时记住适用前提：**动量守恒定律只在惯性参考系中成立**（在微观高速相对论领域，修正动量定义后依然严格成立，它是自然界最底层的空间平移对称性体现）。

**思考与小练 1**（2022 春期末选择题第 2 题真题）：圆锥摆的摆球质量为 $m$，在水平面内做半径为 $R$、速率恒为 $v$ 的匀速圆周运动。当摆球在轨道上运动**半周**时，求这段时间内摆球所受**摆绳拉力的冲量**大小。（重力加速度为 $g$。）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：摆绳拉力 $\boldsymbol{T}$ 的方向随摆球旋转时刻在变，直接积分 $\int \boldsymbol{T}\,\mathrm{d}t$ 很麻烦；但摆球只受绳拉力 $\boldsymbol{T}$ 和恒定的重力 $m\boldsymbol{g}$！用质点动量定理写出 $\boldsymbol{I}_T + \boldsymbol{I}_G = \Delta\boldsymbol{p}$，把未知变力冲量反解出来即可。

**完整解答**：

摆球走过半周历时 $\Delta t = \dfrac{\pi R}{v}$。设初时刻速度为 $+v\boldsymbol{i}$，半周后末时刻速度反向变为 $-v\boldsymbol{i}$，故水平方向的总动量改变量为：

$$
\Delta\boldsymbol{p} = m(-v\boldsymbol{i}) - m(v\boldsymbol{i}) = -2mv\boldsymbol{i}
$$

这段时间内重力的冲量竖直向下，为 $\boldsymbol{I}_G = -mg\Delta t\,\boldsymbol{k} = -\dfrac{mg\pi R}{v}\boldsymbol{k}$。
根据质点动量定理 $\boldsymbol{I}_T + \boldsymbol{I}_G = \Delta\boldsymbol{p}$，解得摆绳拉力的冲量矢量：

$$
\boldsymbol{I}_T = \Delta\boldsymbol{p} - \boldsymbol{I}_G = -2mv\boldsymbol{i} + \frac{mg\pi R}{v}\boldsymbol{k}
$$

由于 $\boldsymbol{i}$ 与 $\boldsymbol{k}$ 互相垂直，勾股定理求模即得摆绳拉力冲量大小：

$$
I_T = \sqrt{(2mv)^2 + \left(\frac{mg\pi R}{v}\right)^2}
$$

**易错提醒**：选 $2mv$ 的同学都是把“摆绳拉力的冲量”偷换成了“合外力的冲量”！走半周并非极短碰撞，$\Delta t = \pi R/v$ 有限，重力的竖直冲量与拉力的竖直冲量恰好抵消，绝不能漏算。

</details>

## 变质量运动：用“微元固定质量系统”破除符号魔咒

火箭一边飞一边喷燃气、软绳一段段砸到桌面上、沙漏往运动小车里漏沙子——主体质量 $m(t)$ 在随时间变化。很多同学一上来就对 $p = mv$ 硬求导写 $F = m\dot{v} + \dot{m}v$，结果十次有八次搞错最后一项里的 $v$ 到底是谁的速度！

**永远不要死背含 $\mathrm{d}m/\mathrm{d}t$ 的现成公式，只要花 20 秒圈定“$t$ 到 $t + \mathrm{d}t$ 内质量固定的组合微元系统”，列一次动量定理，符号永远不会错！**

### 火箭推进与齐奥尔科夫斯基公式

设 $t$ 时刻火箭主体（含剩余燃料）质量为 $M$，对地速度为 $\boldsymbol{v}$。在微元时间 $\mathrm{d}t$ 内，火箭向后喷出质量大小为 $\delta m = -\mathrm{d}M > 0$（注意火箭总质量在减少，$\mathrm{d}M < 0$！）的燃气；喷出后火箭主体质量变为 $M + \mathrm{d}M$，速度变为 $\boldsymbol{v} + \mathrm{d}\boldsymbol{v}$。设喷出燃气**相对于火箭**的速度为 $\boldsymbol{u}$，则燃气对地的绝对速度为 $\boldsymbol{v} + \mathrm{d}\boldsymbol{v} + \boldsymbol{u}$（略去二阶小量即 $\boldsymbol{v} + \boldsymbol{u}$）。

把【剩余火箭 + 这团微元燃气 $\delta m$】圈成质量恒为 $M$ 的封闭研究对象，在 $\mathrm{d}t$ 内列质点系动量定理 $\boldsymbol{F}_{\text{外}}\,\mathrm{d}t = \boldsymbol{P}(t+\mathrm{d}t) - \boldsymbol{P}(t)$：

$$
\boldsymbol{F}_{\text{外}}\,\mathrm{d}t = \bigl[(M + \mathrm{d}M)(\boldsymbol{v} + \mathrm{d}\boldsymbol{v}) + (-\mathrm{d}M)(\boldsymbol{v} + \boldsymbol{u})\bigr] - M\boldsymbol{v}
$$

展开右边并略去二阶无穷小 $\mathrm{d}M\,\mathrm{d}\boldsymbol{v}$，$M\boldsymbol{v}$ 与 $-\mathrm{d}M\,\boldsymbol{v}$ 干净利落地全部消掉，只剩下：

$$
M\frac{\mathrm{d}\boldsymbol{v}}{\mathrm{d}t} = \boldsymbol{F}_{\text{外}} + \boldsymbol{u}\left(-\frac{\mathrm{d}M}{\mathrm{d}t}\right) = \boldsymbol{F}_{\text{外}} - \boldsymbol{u}\frac{\mathrm{d}M}{\mathrm{d}t}
$$

这就是**密歇尔斯基变质量动力学方程**。右端第二项 $\boldsymbol{F}_{\text{推}} = \boldsymbol{u}(-\mathrm{d}M/\mathrm{d}t)$ 就是喷气产生的**推力**：因为 $\mathrm{d}M/\mathrm{d}t < 0$，$-\mathrm{d}M/\mathrm{d}t > 0$ 是每秒喷气质量率，推力方向与相对喷气方向 $\boldsymbol{u}$ **严格相反**（向后喷气，向前推火箭）。

若火箭在太空中无外力（$\boldsymbol{F}_{\text{外}} = \boldsymbol{0}$）沿直线飞行，取前进方向为正，相对喷气速率为恒定标量 $u$（即 $\boldsymbol{u} = -u\boldsymbol{e}_x$），方程化为 $M\,\mathrm{d}v = -u\,\mathrm{d}M$。从初态 $(M_0, v_0)$ 积分到末态 $(M, v)$：

$$
\int_{v_0}^v \mathrm{d}v = -u\int_{M_0}^M \frac{\mathrm{d}M}{M} \implies v - v_0 = u\ln\frac{M_0}{M}
$$

这就是航天史上著名的**齐奥尔科夫斯基火箭公式**。决定火箭最终极速的只有两个参数：**喷气相对速率 $u$**（比冲）和**初末质量比 $M_0/M$**（为什么要造多级火箭抛弃空燃料壳？就是为了减小分母 $M$、拉高对数质量比！）。如果火箭在地面竖直向上发射且受恒定重力 $Mg$（忽略空气阻力），只需保留外力项 $-Mg\,\mathrm{d}t$，积分结果自然多减去一项 $-gt$：$v(t) = v_0 + u\ln\dfrac{M_0}{M(t)} - gt$。

**思考与小练 2**（北航课件第 7 讲经典母题：柔软链条落地压力）：一根质量为 $m$、总长为 $l$ 的均匀柔软不可伸长细绳，竖直拎起使其下端刚好接触水平地面，由静止释放。当绳子已有长度为 $s$（$0 < s < l$）的一段落在地面上时，求此刻地面受到绳子的压力大小 $N$。（提示：落地瞬间即将触地的微元 $\mathrm{d}m$ 速度从自由落体速率骤降为零，既有已落地段的自重，又有连续不断的冲击力！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：悬在空中的部分正在做自由落体运动，下端触地时的速率为 $v = \sqrt{2gs}$。我们圈定【已经躺在地上的绳段 $m'$ + 接下来 $\mathrm{d}t$ 内即将拍到地上的微元 $\mathrm{d}m$】作为固定质量系统，取竖直向上为正列动量定理。

**完整解答**：

绳子的质量线密度为 $\lambda = m/l$。当落下长度为 $s$ 时：

- 已静止在地面上的绳段质量为 $m' = \lambda s = \dfrac{ms}{l}$；
- 空中整段绳都在自由下落，即将触地的微元下落速率为 $v = \sqrt{2gs}$，故在 $\mathrm{d}t$ 时间内新落到地面的微元质量为 $\mathrm{d}m = \lambda v\,\mathrm{d}t = \dfrac{m}{l}\sqrt{2gs}\,\mathrm{d}t$。

对 $(m' + \mathrm{d}m)$ 系统，初时刻 $t$ 系统的竖直动量为 $p_y(t) = m'\cdot 0 + \mathrm{d}m\cdot(-v) = -v\,\mathrm{d}m$；末时刻 $t + \mathrm{d}t$ 全部静止在地面上，$p_y(t+\mathrm{d}t) = 0$。
系统受地面向上支持力 $N$ 和向下重力 $(m' + \mathrm{d}m)g$（空中上方绳段与微元之间柔软无张力），列竖直方向动量定理：

$$
\bigl[N - (m' + \mathrm{d}m)g\bigr]\,\mathrm{d}t = 0 - (-v\,\mathrm{d}m) = v\,\mathrm{d}m
$$

略去左端二阶无穷小 $\mathrm{d}m\,g\,\mathrm{d}t$，并将 $\mathrm{d}m = \dfrac{m}{l}v\,\mathrm{d}t$ 及 $v^2 = 2gs$ 代入，两边消去 $\mathrm{d}t$：

$$
N = m'g + \frac{m}{l}v^2 = \frac{mgs}{l} + \frac{m}{l}(2gs) = \frac{3mgs}{l}
$$

由牛顿第三定律，地面受到的压力大小等于 **已落地绳段自重的 3 倍**（1 倍自重 + 2 倍动量骤停冲击力）！当整根绳子最后一端刚落地的瞬间（$s \to l^-$），地面压力峰值高达 $3mg$，落地完毕瞬间立刻回落到 $mg$。

**易错提醒**：漏掉冲击项只写 $mgs/l$，或者误对整根绳用机械能守恒去求压力，都是必错死胡同（微元触地停下是完全非弹性碰撞，机械能每时每刻都在耗散成热和声！）。

</details>

## 两体碰撞、恢复系数与质心系速算

两颗小球对心正碰（速度沿球心连线），内力冲量远大于外力冲量，系统动量永远守恒：$m_1 v_{10} + m_2 v_{20} = m_1 v_1 + m_2 v_2$。但一个方程解不出两个末速度 $v_1, v_2$，还差一个反映材料回弹能力的条件。牛顿通过实验总结出**恢复系数 $e$** 的定义——碰撞后两物体的**分离相对速率**与碰撞前**接近相对速率**之比：

$$
e = \frac{v_2 - v_1}{v_{10} - v_{20}} \qquad (0 \le e \le 1)
$$

注意分子分母下标顺序相反（假定碰前 $v_{10} > v_{20}$ 从左追右，碰后 $v_2 \ge v_1$ 分离），这个一维线性关系比二次方的动能方程好解得多！联立动量守恒与恢复系数式，一劳永逸解出任意恢复系数下的碰撞末速度：

$$
v_1 = v_C - e(v_{10} - v_C), \qquad v_2 = v_C - e(v_{20} - v_C), \qquad \text{其中质心速度 } v_C = \frac{m_1 v_{10} + m_2 v_{20}}{m_1 + m_2}
$$

我强烈建议你记住上面这个**质心速度对称写法**，它把三类碰撞统一成了一幅极其直观的图像：

| 碰撞类型 | 恢复系数 $e$ | 质心系中的图像（初相对速度 $v'_{i0} = v_{i0} - v_C$） | 实验室系末速度特点与动能损失 $\Delta E_k$ |
| --- | --- | --- | --- |
| **完全弹性碰撞** | $e = 1$ | 两球以原速率反向弹回：$v'_i = -v'_{i0}$ | $v_1 = 2v_C - v_{10}$，$v_2 = 2v_C - v_{20}$；总动能严格守恒（$\Delta E_k = 0$）。特例 $m_1 = m_2$ 时**交换速度**！ |
| **一般非弹性碰撞** | $0 < e < 1$ | 反向弹回但速率打折：$v'_i = -e v'_{i0}$ | 动量守恒，部分内动能转化为形变热能：$\Delta E_k = -\dfrac{1}{2}\mu(1 - e^2)(v_{10} - v_{20})^2$（$\mu = \dfrac{m_1 m_2}{m_1 + m_2}$） |
| **完全非弹性（塑性）碰撞** | $e = 0$ | 在质心系中直接停死：$v'_1 = v'_2 = 0$ | 两物体碰后粘在一起以共同速度 $v = v_C$ 运动，**机械能损失达到同初态下的最大值** $\dfrac{1}{2}\mu(v_{10}-v_{20})^2$ |

你看，遇到弹性碰撞计算题，根本不用傻傻展开平方方程组！先花 5 秒算出 $v_C = \dfrac{m_1 v_{10} + m_2 v_{20}}{m_1 + m_2}$，再套口诀 **“初速加末速等于两倍质心速”**（$v_1 = 2v_C - v_{10}$，$v_2 = 2v_C - v_{20}$），十秒钟直接心算出答案且绝不出错！例如 $m_1 = 1\,\mathrm{kg}$（$v_{10} = 5\,\mathrm{m/s}$）正碰 $m_2 = 3\,\mathrm{kg}$（$v_{20} = 1\,\mathrm{m/s}$），算得 $v_C = (5 + 3)/4 = 2\,\mathrm{m/s}$，立刻报出弹开末速度 $v_1 = 2\times 2 - 5 = -1\,\mathrm{m/s}$，$v_2 = 2\times 2 - 1 = 3\,\mathrm{m/s}$，验算相对分离速率 $3 - (-1) = 4 = 5 - 1$，一步到位。

**思考与小练 3**（斜碰粗糙/光滑墙面与恢复系数综合）：一小球以速率 $v_0$ 与竖直光滑固定墙面的法线成 $\theta_0$ 角斜向撞击墙面，球与墙面间的恢复系数为 $e\;(0 < e < 1)$。求反弹速率 $v$、反弹角 $\theta$（与法线夹角）以及碰撞损失的动能。如果墙面不光滑，动摩擦因数为 $\mu$（碰撞全过程切向始终滑动未停），切向速度又会改变多少？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：把斜碰拆成**沿接触面切向**和**垂直墙面法向**两个正交方向！墙面固定不动（质量视为无穷大，速度恒为 $0$），恢复系数 $e$ 只管**法向速度分量**！切向速度变不变，全看有没有切向摩擦冲量。

**完整解答**：

建立坐标系：垂直墙面向外为法向 $+n$，沿墙面顺着来球切向分量为 $+\tau$。初速度分解为 $v_{n0} = -v_0\cos\theta_0$，$v_{\tau 0} = v_0\sin\theta_0$。

1. **墙面光滑时**：
   - 切向不受力，动量守恒：$v_\tau = v_{\tau 0} = v_0\sin\theta_0$；
   - 法向套恢复系数公式（墙速为 $0$）：$e = \dfrac{v_n - 0}{0 - (-v_0\cos\theta_0)} \implies v_n = e v_0\cos\theta_0$。
   故反弹速率与反弹角分别为：

   $$
   v = v_0\sqrt{\sin^2\theta_0 + e^2\cos^2\theta_0}, \qquad \tan\theta = \frac{v_\tau}{v_n} = \frac{\tan\theta_0}{e} > \tan\theta_0
   $$

   （因为法向速度缩水而切向不变，反弹角 $\theta$ 比入射角 $\theta_0$ 更贴近墙面！）动能损失只发生在法向：$\Delta E_k = \dfrac{1}{2}m(1 - e^2)v_0^2\cos^2\theta_0$。

2. **墙面粗糙且全过程保持切向滑动时**：
   法向正压力 $N(t)$ 的总冲量等于小球法向动量的增量：

   $$
   I_n = \int N(t)\,\mathrm{d}t = m v_n - m v_{n0} = m(1 + e)v_0\cos\theta_0
   $$

   在碰撞每一瞬间都有滑动摩擦力 $f_\tau(t) = -\mu N(t)$，故切向摩擦总冲量为 $I_\tau = -\mu I_n = -\mu m(1 + e)v_0\cos\theta_0$。由切向动量定理得碰撞后切向速度：

   $$
   v_\tau = v_0\sin\theta_0 - \mu(1 + e)v_0\cos\theta_0
   $$

   （成立前提为算出的 $v_\tau \ge 0$，即 $\tan\theta_0 \ge \mu(1+e)$；若小于零，说明碰撞中途切向滑动已提前刹停，此后静摩擦力为零，$v_\tau$ 直接锁定在 $0$。）

**易错提醒**：斜碰中千万不要对总速率写 $v = e v_0$！恢复系数 $e$ 永远只针对**碰撞接触点公法线方向**的相对速度分量。

</details>
