---
title: "第 3 讲：Maxwell–Boltzmann 分布与能量均分"
description: "读懂速率分布函数的面积物理意义，掌握三种特征速率排序、玻尔兹曼重力场气压公式与能量按自由度均分定理，打通从速率分布到动能分布的变量代换。"
date: 2026-08-27
updated: 2026-12-02
---

上一讲我们算出了分子平动动能的平均值 $\overline{\varepsilon_t} = \frac{3}{2}kT$ 和方均根速率 $v_{\mathrm{rms}}$，但这只是一个“平均身高”。容器里每秒钟发生上百亿次碰撞，有的分子碰完几乎停在原地，有的分子被追尾加速到几千米每秒。如果我们想知道：室温下究竟有多少比例的分子速率超过逃逸速度？或者高层大气的稀薄程度遵循什么定量规律？只靠一个平均值就无能为力了，我们必须拿到整个分子群体的**统计分布函数**。

![麦克斯韦速率分布与三个特征速率](/images/academics/basic-physics-a2/maxwell-speeds.svg)

## 统计规律与速率分布函数的物理意义

课件开头用**伽耳顿板实验**演示了统计规律的本质：单个小球撞上钉子往左还是往右完全随机，落入哪个槽不可预测；但投下成千上万个小球后，槽内小球的包络线每次都稳定地呈现出中间高、两边低的钟形分布。

对总数 $N$ 极大的气体分子，不能问“速率恰好等于 $500\,\mathrm{m/s}$ 的分子有几个”——连续变量取单一精确值的概率严格为零，必须考察一个小速率区间 $[v, v + \mathrm{d}v]$。设速率落在该区间内的分子数为 $\mathrm{d}N_v$，定义**速率分布函数**（即速率的概率密度函数）：

$$
f(v) = \frac{1}{N}\frac{\mathrm{d}N_v}{\mathrm{d}v}
$$

王文玲老师课件里专门列了六组式子考物理意义辨析，做选择和填空题时把这四层含义拆清：

- $f(v)$ 本身（单位 $\mathrm{s/m}$）：速率在 $v$ 附近**单位速率间隔**内的分子数占总分子数的比率（注意它不是概率，数值上可以大于 $1$，也不是分子个数）；
- $f(v)\,\mathrm{d}v = \frac{\mathrm{d}N_v}{N}$（无量纲）：速率落在 $v \sim v+\mathrm{d}v$ 区间内的分子数占总数的百分比，或单个分子速率落在该区间的**概率**，几何上是分布曲线下窄条的面积；
- $N f(v)\,\mathrm{d}v = \mathrm{d}N_v$：速率落在 $v \sim v+\mathrm{d}v$ 区间内的**分子个数**；
- 有限区间 $[v_1, v_2]$ 内的分子数与局部平均值：区间内的分子总数为 $\Delta N = \int_{v_1}^{v_2} N f(v)\,\mathrm{d}v$；任一微观量 $g(v)$ 在**全体分子**中的统计平均值为 $\overline{g} = \int_0^\infty g(v)f(v)\,\mathrm{d}v$，但若题目只问“**速率在 $[v_1, v_2]$ 区间内的那部分分子**的平均速率”，分母必须除以该区间的分子数占比（而非 $1$）：

$$
\overline{v}_{[v_1, v_2]} = \frac{\int_{v_1}^{v_2} v N f(v)\,\mathrm{d}v}{\int_{v_1}^{v_2} N f(v)\,\mathrm{d}v} = \frac{\int_{v_1}^{v_2} v f(v)\,\mathrm{d}v}{\int_{v_1}^{v_2} f(v)\,\mathrm{d}v}
$$

因为任何一个分子的速率总在 $0$ 到 $\infty$ 之间，全区间概率之和必为 $1$，这就是**归一化条件**：

$$
\int_0^\infty f(v)\,\mathrm{d}v = 1
$$

## 麦克斯韦速度与速率分布律

处于热动平衡态（无整体宏观流动、温度为 $T$）的理想气体，分子速度矢量 $\boldsymbol{v} = (v_x, v_y, v_z)$ 在三维速度空间服从各向同性的高斯分布——**麦克斯韦速度分布律**：

$$
f(v_x, v_y, v_z)\,\mathrm{d}v_x\,\mathrm{d}v_y\,\mathrm{d}v_z = \left(\frac{m}{2\pi kT}\right)^{3/2} e^{-\frac{m(v_x^2 + v_y^2 + v_z^2)}{2kT}}\,\mathrm{d}v_x\,\mathrm{d}v_y\,\mathrm{d}v_z
$$

如果我们不关心分子飞向哪个方向，只关心速率大小 $v = \sqrt{v_x^2 + v_y^2 + v_z^2}$ 落在 $[v, v+\mathrm{d}v]$ 内，在三维速度空间里，这对应于内半径为 $v$、厚度为 $\mathrm{d}v$ 的**球壳**，球壳体积元为 $4\pi v^2\,\mathrm{d}v$。把速度空间内球壳上的所有方向加起来，就得到必背的**麦克斯韦速率分布函数**：

$$
f(v) = 4\pi \left(\frac{m}{2\pi kT}\right)^{3/2} e^{-\frac{mv^2}{2kT}} v^2
$$

看清函数形态是由两个相互拉扯的因子决定的：低速区（$v \to 0$）由球壳体积因子 $v^2$ 主导，曲线呈抛物线从原点抬升，所以 $f(0) = 0$（静止不动的分子占比为零）；高速区（$v \to \infty$）由指数衰减因子 $e^{-mv^2/(2kT)}$ 主导，急速压向零。一升一降，必然在中间某处形成唯一的单峰。

## 三种特征速率及其应用场景

围绕这条非对称的单峰曲线，有三个物理含义各不相同的特征速率，考试必考它们的公式、系数大小排序以及分别用在哪类计算中：

| 特征速率 | 定义与求法 | 微观形式 ($k, m$) | 宏观形式 ($R, M_{\mathrm{mol}}$) | 根号系数近似值 | 专属物理场景 |
| --- | --- | --- | --- | --- | --- |
| 最概然速率 $v_p$ | 使 $f(v)$ 取极大值：$\frac{\mathrm{d}f(v)}{\mathrm{d}v}=0$ | $\sqrt{\frac{2kT}{m}}$ | $\sqrt{\frac{2RT}{M_{\mathrm{mol}}}}$ | $\sqrt{2} \approx 1.414$ | 比较分布曲线峰值位置、高矮胖瘦 |
| 算术平均速率 $\bar{v}$ | 全区间速率均值：$\int_0^\infty v f(v)\,\mathrm{d}v$ | $\sqrt{\frac{8kT}{\pi m}}$ | $\sqrt{\frac{8RT}{\pi M_{\mathrm{mol}}}}$ | $\sqrt{8/\pi} \approx 1.596$ | 计算分子平均碰撞频率 $\bar{Z}$ 与输运过程 |
| 方均根速率 $v_{\mathrm{rms}}$ | 速度平方均值的平方根：$\sqrt{\int_0^\infty v^2 f(v)\,\mathrm{d}v}$ | $\sqrt{\frac{3kT}{m}}$ | $\sqrt{\frac{3RT}{M_{\mathrm{mol}}}}$ | $\sqrt{3} \approx 1.732$ | 计算单分子平均平动动能与气体压强 |

严格的大小顺序是：**$v_p < \bar{v} < v_{\mathrm{rms}}$**，三者比值恒为 $\sqrt{2} : \sqrt{8/\pi} : \sqrt{3} \approx 1.41 : 1.60 : 1.73$，与气体种类和温度均无关。

**曲线随温度 $T$ 和摩尔质量 $M_{\mathrm{mol}}$ 的形变口诀**：因为曲线与横轴围成的总面积恒为 $1$（归一化条件），当**温度 $T$ 升高**或**分子质量 $m$ 减小**时，最概然速率 $v_p = \sqrt{2kT/m}$ 变大，**峰值向右平移**；为了保持总面积仍等于 $1$，曲线变宽的同时峰值高度 $f(v_p) = \frac{4}{\sqrt{\pi}e}\frac{1}{v_p}$ 必然降低——简记为**“温高质小，峰右移、变矮胖”**。

我们可以用 2024 秋期末选择第 3 题直接实战：同一温度 $T$ 下，画出了氧气（$M_{\mathrm{mol}}=32\,\mathrm{g/mol}$）和氢气（$M_{\mathrm{mol}}=2\,\mathrm{g/mol}$）的两条麦克斯韦速率分布曲线。因为 $v_p \propto 1/\sqrt{M_{\mathrm{mol}}}$，所以 $(v_p)_{\mathrm{O_2}} / (v_p)_{\mathrm{H_2}} = \sqrt{2/32} = 1/4$；氧气分子重 16 倍，最概然速率只有氢气的 $1/4$，峰值靠左且又高又瘦的那条曲线必为氧气，靠右且又矮又胖的那条必为氢气。

**思考与小练 1（2022 秋期末填空第 1 题原题）**：已知平衡态理想气体的麦克斯韦速率分布函数 $f(v) = 4\pi\left(\frac{m}{2\pi kT}\right)^{3/2} e^{-\frac{mv^2}{2kT}} v^2$。令分子平动动能为 $\varepsilon = \frac{1}{2}mv^2$，（1）试导出分子平动动能在 $\varepsilon$ 到 $\varepsilon + \mathrm{d}\varepsilon$ 区间内的概率 $f(\varepsilon)\,\mathrm{d}\varepsilon$；（2）求出分子平动动能的最概然值 $\varepsilon_p$，并判断 $\varepsilon_p$ 是否等于 $\frac{1}{2}m v_p^2$？（提示：概率守恒要求同一批分子满足 $f(\varepsilon)\,\mathrm{d}\varepsilon = f(v)\,\mathrm{d}v$，千万别漏换微分元 $\mathrm{d}v$！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：概率密度函数作非线性变量代换时，不能只把自变量 $v$ 换成 $\sqrt{2\varepsilon/m}$，必须连同区间宽度 $\mathrm{d}v$ 一起代换，因为等宽的速率间隔 $\mathrm{d}v$ 映射到能量轴上宽度并不均匀。

**完整解答**：（1）由 $\varepsilon = \frac{1}{2}mv^2$ 解出 $v = \sqrt{\frac{2\varepsilon}{m}}$，两边微分求出 $\mathrm{d}v$ 与 $\mathrm{d}\varepsilon$ 的换算关系：

$$
\mathrm{d}\varepsilon = m v\,\mathrm{d}v \implies v\,\mathrm{d}v = \frac{\mathrm{d}\varepsilon}{m}
$$

速率落在 $[v, v+\mathrm{d}v]$ 的那批分子，正是平动动能落在 $[\varepsilon, \varepsilon+\mathrm{d}\varepsilon]$ 的同一批分子，故概率相等：

$$
f(\varepsilon)\,\mathrm{d}\varepsilon = f(v)\,\mathrm{d}v = 4\pi \left(\frac{m}{2\pi kT}\right)^{3/2} e^{-\frac{\varepsilon}{kT}} \cdot v \cdot (v\,\mathrm{d}v)
$$

将 $v = \sqrt{\frac{2\varepsilon}{m}}$ 和 $v\,\mathrm{d}v = \frac{\mathrm{d}\varepsilon}{m}$ 代入化简，分子质量 $m$ 恰好全部消去：

$$
f(\varepsilon)\,\mathrm{d}\varepsilon = 4\pi \frac{m^{3/2}}{(2\pi)^{3/2}(kT)^{3/2}} e^{-\frac{\varepsilon}{kT}} \sqrt{\frac{2\varepsilon}{m}} \frac{\mathrm{d}\varepsilon}{m} = \frac{2}{\sqrt{\pi}} \left(\frac{1}{kT}\right)^{3/2} \sqrt{\varepsilon}\, e^{-\frac{\varepsilon}{kT}}\,\mathrm{d}\varepsilon
$$

（2）求平动动能的最概然值 $\varepsilon_p$，需对能量分布密度 $f(\varepsilon)$ 求导并令其为零：

$$
\frac{\mathrm{d}}{\mathrm{d}\varepsilon}\left(\varepsilon^{1/2} e^{-\frac{\varepsilon}{kT}}\right) = e^{-\frac{\varepsilon}{kT}} \left(\frac{1}{2}\varepsilon^{-1/2} - \frac{1}{kT}\varepsilon^{1/2}\right) = 0
$$

解得平动动能的最概然值为：

$$
\varepsilon_p = \frac{1}{2} kT
$$

对比最概然速率对应的动能 $\frac{1}{2}mv_p^2 = \frac{1}{2}m\left(\frac{2kT}{m}\right) = kT$，可见 **$\varepsilon_p = \frac{1}{2}kT \neq \frac{1}{2}mv_p^2$**！

**易错提醒**：绝大部分初学者看到第二问会直接把 $v_p = \sqrt{2kT/m}$ 塞进 $\frac{1}{2}mv^2$ 填出错误的 $kT$。记住底层原因：非线性变换下 $\mathrm{d}\varepsilon = mv\,\mathrm{d}v$ 额外引入了 $1/v$ 权重，把能量分布的峰值往低能端拉了一半（$\varepsilon_p = \frac{1}{2}kT$，而平均平动动能 $\overline{\varepsilon_t} = \frac{3}{2}kT$）。

</details>

## 玻尔兹曼分布与重力场等温气压公式

麦克斯韦分布假设无外力场，容器各处分子数密度 $n$ 均匀。如果把系统放进保守外力场（设分子在位置 $(x,y,z)$ 处的势能为 $\varepsilon_p(x,y,z)$），平衡态下温度 $T$ 处处相等，速度分布依然服从麦克斯韦分布，但空间分子数密度不再均匀，而是服从**玻尔兹曼分布律**：

$$
n(x, y, z) = n_0 e^{-\frac{\varepsilon_p(x, y, z)}{kT}}
$$

其中 $n_0$ 是势能零点（$\varepsilon_p = 0$）处的分子数密度。核心因子 $e^{-\varepsilon_p / (kT)}$ 称为**玻尔兹曼因子**：它表明微观粒子总是优先占据势能更低的状态；而热运动 $kT$ 则试图把粒子往上搅匀——温度越高，高低势能处的粒子数差异就越平缓。

最经典的工程应用是**重力场中的等温大气**。取地面高度 $z=0$ 为势能零点，质量为 $m$ 的分子在高度 $z$ 处的重力势能为 $\varepsilon_p = mgz$，故高度 $z$ 处的分子数密度为：

$$
n(z) = n_0 e^{-\frac{mgz}{kT}}
$$

等温条件下两边同乘 $kT$，利用 $p = nkT$ 与 $\frac{m}{k} = \frac{N_{\mathrm{A}}m}{N_{\mathrm{A}}k} = \frac{M_{\mathrm{mol}}}{R}$，立刻得到**等温气压公式**：

$$
p(z) = p_0 e^{-\frac{mgz}{kT}} = p_0 e^{-\frac{M_{\mathrm{mol}} g z}{RT}}
$$

这解释了为什么高海拔地区不但气压降低，而且空气中较重的分子（如氧气 $M_{\mathrm{mol}}=32\,\mathrm{g/mol}$）随高度衰减得比轻分子（如氮气 $M_{\mathrm{mol}}=28\,\mathrm{g/mol}$、氢气 $2\,\mathrm{g/mol}$）更快。

## 能量按自由度均分定理与理想气体内能

前面我们只算了分子质心的平动动能，但双原子分子（如 $\mathrm{O_2}, \mathrm{N_2}$）像一根小哑铃，碰撞时不仅质心会飞，还会绕两个垂直于连线的轴翻滚转动；温度极高时，两原子还会在平衡间距附近像弹簧振子一样来回伸缩振动。

决定一个分子在空间中完整位置所需的独立坐标个数，称为分子的**自由度**。设分子有 $t$ 个平动自由度、$r$ 个转动自由度和 $s$ 个振动自由度。平动和转动只有动能项（每项形如 $\frac{1}{2}mv_x^2$ 或 $\frac{1}{2}J\omega_x^2$，含一个平方项）；而**每一个振动自由度同时包含振动动能 $\frac{1}{2}\mu \dot{\xi}^2$ 和弹性势能 $\frac{1}{2}\kappa \xi^2$ 两个平方项**！

经典统计物理给出**能量按自由度均分定理**：在温度为 $T$ 的平衡态下，分子热运动能量表达式中每一个独立的平方项，平均分配到 $\frac{1}{2}kT$ 的能量。因此，每个平动或转动自由度平均贡献 $\frac{1}{2}kT$，每个振动自由度平均贡献 $2 \times \frac{1}{2}kT = kT$。令有效自由度总数为 $i = t + r + 2s$，常温下分子的振动能级间距远大于 $kT$（振动被“冻结”不激发，$s=0$），刚性分子的标准取值表必须烂熟于心：

| 分子类型 | 常见代表气体 | 平动 $t$ | 转动 $r$ | 常温振动 $s$ | 有效自由度数 $i = t+r+2s$ | 单分子平均总能量 $\overline{\varepsilon}$ | $1\,\mathrm{mol}$ 理想气体内能 $U_{\mathrm{mol}}$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 单原子分子 | $\mathrm{He}, \mathrm{Ne}, \mathrm{Ar}$ | $3$ | $0$ | $0$ | $3$ | $\frac{3}{2}kT$ | $\frac{3}{2}RT$ |
| 刚性双原子（或线性多原子） | $\mathrm{H_2}, \mathrm{O_2}, \mathrm{N_2}, \mathrm{CO}$ | $3$ | $2$ | $0$ | $5$ | $\frac{5}{2}kT$ | $\frac{5}{2}RT$ |
| 刚性非线性多原子分子 | $\mathrm{H_2O}$(汽), $\mathrm{CH_4}, \mathrm{NH_3}$ | $3$ | $3$ | $0$ | $6$ | $3kT$ | $3RT$ |

注：若题目明确声明“非刚性双原子分子”（计入 $s=1$ 个轴向伸缩振动），则 $i = 3 + 2 + 2\times 1 = 7$。为什么刚性双原子分子只有 $2$ 个转动自由度而不是 $3$ 个？因为绕两原子核连线（自身对称轴）的转动惯量极小，对应的量子化转动激发能极高，常温碰撞根本激发不起来。

因为理想气体忽略分子间相互作用势能，所以 $\nu\,\mathrm{mol}$ 理想气体的**内能 $U$** 就等于所有分子热运动能量的总和：

$$
U = N \cdot \frac{i}{2}kT = \nu \frac{i}{2}RT = \frac{i}{2}pV
$$

这证明了**一定量理想气体的内能只是温度 $T$ 的单值函数**，只要初末温差为 $\Delta T$，无论经历等容、等压还是任意弯曲过程，内能增量永远是 $\Delta U = \nu \frac{i}{2}R\Delta T$。对于多种理想气体的混合物（如 $\nu_1\,\mathrm{mol}$ 氦气混入 $\nu_2\,\mathrm{mol}$ 氧气），总内能直接相加：$U = \left(\nu_1 \frac{i_1}{2} + \nu_2 \frac{i_2}{2}\right)RT$。

**思考与小练 2**：设想一种简化的假想气体，总共有 $N = 1000$ 个分子，其速率分布函数在 $0 \le v \le v_0$ 上呈线性增长 $f(v) = C v$，在 $v > v_0$ 时 $f(v) = 0$。（1）利用归一化条件求常数 $C$（用 $v_0$ 表示）；（2）求速率落在 $[0.5v_0, v_0]$ 区间内的分子个数 $\Delta N$ 以及全体分子的平均速率 $\bar{v}$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：考场上遇到自定义的折线、矩形或抛物线分段分布函数 $f(v)$，第一步永远是列 $\int_0^\infty f(v)\,\mathrm{d}v = 1$（或者直接算直角三角形面积等于 $1$）定出待定系数 $C$，再用积分算区间概率和期望。

**完整解答**：（1）由归一化条件（在 $v\text{-}f(v)$ 图上是底为 $v_0$、高为 $Cv_0$ 的直角三角形面积等于 $1$）：

$$
\int_0^{v_0} C v\,\mathrm{d}v = \frac{1}{2} C v_0^2 = 1 \implies C = \frac{2}{v_0^2}
$$

（2）速率落在 $[0.5v_0, v_0]$ 区间内的分子个数为：

$$
\Delta N = N \int_{0.5v_0}^{v_0} \frac{2}{v_0^2} v\,\mathrm{d}v = 1000 \times \left[\frac{v^2}{v_0^2}\right]_{0.5v_0}^{v_0} = 1000 \times (1 - 0.25) = 750
$$

全体分子的算术平均速率为：

$$
\bar{v} = \int_0^{v_0} v f(v)\,\mathrm{d}v = \int_0^{v_0} \frac{2}{v_0^2} v^2\,\mathrm{d}v = \frac{2}{3} v_0
$$

**易错提醒**：如果题目追问“速率在 $[0.5v_0, v_0]$ 内的那 750 个分子的平均速率”，则需用局部积分 $\int_{0.5v_0}^{v_0} v f(v)\,\mathrm{d}v = \frac{7}{12}v_0$ 除以该区间占比 $0.75$，得 $\frac{7}{9}v_0$，千万不能漏除 $0.75$。

</details>

**思考与小练 3**：绝热刚性容器内用隔板分成两部分，左侧装有 $2\,\mathrm{mol}$ 温度为 $T_1 = 300\,\mathrm{K}$ 的氦气（$\mathrm{He}$），右侧装有 $1\,\mathrm{mol}$ 温度为 $T_2 = 600\,\mathrm{K}$ 的刚性氧气分子（$\mathrm{O_2}$）。抽去隔板让两种气体混合并重新达到平衡态后，求混合气体的平衡温度 $T$ 以及此时容器内氧气分子的平均转动动能。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：刚性绝热容器是孤立系统，抽去隔板混合过程中 $Q = 0$、外界做功 $A = 0$，因此系统总内能守恒 $U_{\text{初}} = U_{\text{末}}$。分别写出单原子氦气（$i_1 = 3$）和双原子氧气（$i_2 = 5$）的内能相加即可。

**完整解答**：初态两部分气体的内能之和为：

$$
U_{\text{初}} = \nu_1 \frac{i_1}{2} R T_1 + \nu_2 \frac{i_2}{2} R T_2 = 2 \times \frac{3}{2} R \times 300 + 1 \times \frac{5}{2} R \times 600 = 900R + 1500R = 2400R
$$

达到共同平衡温度 $T$ 后，总内能为：

$$
U_{\text{末}} = \left(\nu_1 \frac{i_1}{2} + \nu_2 \frac{i_2}{2}\right) R T = \left(2 \times \frac{3}{2} + 1 \times \frac{5}{2}\right) R T = \frac{11}{2} R T
$$

由 $U_{\text{初}} = U_{\text{末}}$ 解出平衡温度：

$$
\frac{11}{2} R T = 2400 R \implies T = \frac{4800}{11}\,\mathrm{K} \approx 436.4\,\mathrm{K}
$$

平衡后单个氧气分子有 $r = 2$ 个转动自由度，每个转动自由度分配 $\frac{1}{2}kT$ 能量，故单个氧气分子的平均转动动能为：

$$
\overline{\varepsilon_r} = 2 \times \frac{1}{2} k T = k T = 1.38\times 10^{-23} \times \frac{4800}{11} \approx 6.02\times 10^{-21}\,\mathrm{J}
$$

**易错提醒**：千万别对两种不同自由度的气体按摩尔数直接加权平均温度（错写成 $\frac{2\times 300 + 1\times 600}{3} = 400\,\mathrm{K}$），权重必须是各自的热容 $\nu_k i_k / 2$！同时若问氦分子的平均转动动能，单原子分子 $r = 0$，答案直接是 $0$。

</details>
