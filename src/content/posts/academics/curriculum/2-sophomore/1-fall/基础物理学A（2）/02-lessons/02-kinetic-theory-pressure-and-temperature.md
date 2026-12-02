---
title: "第 2 讲：气体动理论、压强与温度"
description: "从统计假设和分子碰壁动量交换一步步导出理想气体微观压强公式，揭示温度的统计本质，彻底分清单个分子平均平动动能与气体总内能。"
date: 2026-08-27
updated: 2026-12-02
---

第 1 讲写下了实验总结出的宏观方程 $p = nkT$，但两个根本疑问还悬在半空：器壁上测到的持续而稳定的压强 $p$，底层究竟是怎么来的？温度 $T$ 在分子层面到底对应哪一个力学量？

这一讲我们走进容器内部，用牛顿第二定律追踪单个分子对器壁的碰撞冲量，再靠统计平均把 $10^{23}$ 个分子的杂乱撞击汇总起来。你会亲眼看到宏观压强 $p$ 和温度 $T$ 是怎样从分子质量 $m$ 与速度平方平均值 $\overline{v^2}$ 中自然生长出来的。

## 理想气体的微观模型与统计假设

要在不解 $10^{23}$ 个耦合方程的前提下算出宏观压强，我们需要先明确理想气体的**分子模型**与平衡态下的**统计假设**：

1. **分子模型（质点弹性球）**：分子本身线度远小于分子平均间距，自身体积可忽略；除碰撞瞬间外，分子间互无作用力，也忽略重力影响；分子与分子、分子与器壁的碰撞均为完全弹性碰撞，不损失机械能。
2. **分子运动混沌性（等概率）假设**：处于平衡态的大量分子，沿空间各个方向运动的概率完全均等，不同速度大小的分子在容器内各处均匀分布，分子数密度 $n = N/V$ 处处相同。

用直角坐标系 $(x, y, z)$ 把“各方向运动等价”翻译成数学等式。任一分子的速度矢量 $\boldsymbol{v}$ 满足 $v^2 = v_x^2 + v_y^2 + v_z^2$。对容器内所有分子取统计平均：

$$
\overline{v_x} = \overline{v_y} = \overline{v_z} = 0
$$

速度分量的一次平均为零，是因为向左和向右跑的分子一样多，正负抵消；但平方项恒非负，三个正交方向地位完全对称，因此速度分量平方的统计平均值彼此相等：

$$
\overline{v_x^2} = \overline{v_y^2} = \overline{v_z^2} = \frac{1}{3}\overline{v^2}
$$

这个 $\frac{1}{3}$ 正是三维空间各向同性的印记，也是马上要登场的压强公式里系数 $\frac{1}{3}$ 的唯一来源。

## 压强微观公式的四步推导

在器壁上取一小块面积为 $\Delta A$、法线沿 $+x$ 方向的平面壁面。我们分四步把无数分子对 $\Delta A$ 的断续敲击换算成宏观压强 $p$：

**第 1 步：算单个分子撞壁一次给器壁的冲量**。设质量为 $m$ 的某分子以速度 $(v_x, v_y, v_z)$（其中 $v_x > 0$）撞向平滑刚性壁面 $\Delta A$。完全弹性碰撞后，$y, z$ 分量不变，$x$ 分量反向变为 $-v_x$。分子动量改变量为 $(-mv_x) - mv_x = -2mv_x$；由牛顿第三定律，该分子在这次碰撞中给壁面沿 $+x$ 方向的冲量为：

$$
i_1 = 2mv_x
$$

**第 2 步：数出 $\Delta t$ 时间内能撞到 $\Delta A$ 上的同类分子个数**。由于分子中存在各种不同的 $x$ 方向分速度，我们先挑出速度分量固定为 $v_{xi}$（$v_{xi} > 0$）、单位体积内有 $n_i$ 个的这一群分子。在极短时间 $\Delta t$ 内，凡是离壁面距离不超过 $v_{xi}\Delta t$ 的分子都能抵达壁面。以 $\Delta A$ 为底、以 $v_{xi}\Delta t$ 为高画一个斜柱体（体积 $\Delta V_i = v_{xi}\Delta t \Delta A$），柱体内的这群分子全都是朝 $+x$ 飞向壁面的，个数为：

$$
\Delta N_i = n_i v_{xi} \Delta t \Delta A
$$

**第 3 步：对所有朝向壁面的速度群求和并转化成全分子统计平均**。在 $\Delta t$ 内，所有朝向壁面（$v_{xi} > 0$）的分子群给 $\Delta A$ 的总冲量 $\Delta I$ 为各群冲量之和：

$$
\Delta I = \sum_{v_{xi} > 0} \Delta N_i \cdot (2 m v_{xi}) = 2m \Delta t \Delta A \sum_{v_{xi} > 0} n_i v_{xi}^2
$$

注意求和下标写着 $v_{xi} > 0$（只算飞向器壁的那一半，背离器壁的 $v_{xi} < 0$ 撞不到这面墙）。根据对称性，对 $v_{xi} > 0$ 求和只是对全部正负 $v_{xi}$ 求和的一半：

$$
\sum_{v_{xi} > 0} n_i v_{xi}^2 = \frac{1}{2} \sum_{\text{全部 } i} n_i v_{xi}^2 = \frac{1}{2} n \overline{v_x^2}
$$

最后一个等号用了统计平均值的定义 $\overline{v_x^2} = \frac{1}{n}\sum n_i v_{xi}^2$（其中 $n = \sum n_i$ 为总分子数密度）。代回总冲量，消去因子 $2$，得到 $\Delta I = n m \overline{v_x^2} \Delta t \Delta A$。

**第 4 步：求平均作用力与压强，引入分子平均平动动能**。大量分子在 $\Delta t$ 内密集撞击，器壁感受到的平均正压力为 $\overline{F} = \Delta I / \Delta t = n m \overline{v_x^2} \Delta A$。除以面积 $\Delta A$，再代入各向同性关系 $\overline{v_x^2} = \frac{1}{3}\overline{v^2}$，就得到了**理想气体压强微观公式**：

$$
p = \frac{1}{3} n m \overline{v^2} = \frac{2}{3} n \overline{\varepsilon_t}
$$

拆开看公式里的每一项：

- $\overline{\varepsilon_t} = \frac{1}{2}m\overline{v^2}$ 是单个气体分子的**平均平动动能**；
- $nm = \frac{Nm}{V} = \frac{M}{V} = \rho$ 恰好是气体的宏观质量密度，所以压强公式也能直接写成 $p = \frac{1}{3}\rho \overline{v^2}$，已知压强和密度就能立刻算出 $\sqrt{\overline{v^2}}$；
- 压强 $p$ 正比于单位体积内的分子数 $n$（撞击频率因素），也正比于单分子平均平动动能 $\overline{\varepsilon_t}$（单次撞击力度与往返快慢的双重因素）。

需要特别提醒：压强 $p$ 是一个纯粹的**统计量**。对单个分子谈“它的压强是多少”毫无意义，就像不能谈一个人的出生率一样。

## 温度的微观统计本质与高频辨析

把刚导出的微观压强公式 $p = \frac{2}{3}n\overline{\varepsilon_t}$ 与第 1 讲的宏观状态方程 $p = nkT$ 左右对比，分子数密度 $n$ 直接消去，立即得到连接微观力学量与宏观热学量的核心桥梁：

$$
\overline{\varepsilon_t} = \frac{1}{2} m \overline{v^2} = \frac{3}{2} k T
$$

这个式子挑明了温度的微观本质：

1. **温度是大量分子无规则热运动剧烈程度的度量**，更精确地说，热力学温度 $T$ 唯一地决定了分子的平均**平动**动能 $\overline{\varepsilon_t}$（与气体种类、分子质量 $m$、分子是单原子还是多原子统统无关！在 $300\,\mathrm{K}$ 的同一房间里，笨重的二氧化碳分子与轻巧的氢气分子具有完全相同的平均平动动能 $\frac{3}{2}kT \approx 6.21\times 10^{-21}\,\mathrm{J}$）。
2. **温度同样是统计概念**：只能对处于热平衡的大量分子集体定义温度，说“某一个高速分子的温度很高”在物理上是错误的。
3. **热运动与宏观定向运动严格区分**：把一罐密封气体装在高速飞行的火箭上，每个分子对地速度都叠加了火箭速度 $\boldsymbol{u}$，气体整体的宏观机械动能增大了，但分子相对于气罐质心的无规则热运动速度并未加快，罐内气体的温度和压强丝毫不会因为火箭加速而升高。

由此顺手解出分子的**方均根速率**（速度平方平均值的算术平方根）：

$$
v_{\mathrm{rms}} = \sqrt{\overline{v^2}} = \sqrt{\frac{3kT}{m}} = \sqrt{\frac{3RT}{M_{\mathrm{mol}}}}
$$

这里用到了分子质量与摩尔质量的换算 $N_{\mathrm{A}} m = M_{\mathrm{mol}}$、$N_{\mathrm{A}} k = R$。同一温度下，氢气（$M_{\mathrm{mol}} = 2\times 10^{-3}\,\mathrm{kg/mol}$）与氧气（$M_{\mathrm{mol}} = 32\times 10^{-3}\,\mathrm{kg/mol}$）的平均平动动能相等，但氢分子的方均根速率是氧分子的 $\sqrt{32/2} = 4$ 倍。

### 考场头号陷阱：单分子平动动能 vs 摩尔平动动能 vs 气体总内能

历年期末选择题第一题最喜欢在“谁的能量”上做文章。做题时必须盯紧题干问的究竟是下面三者中的哪一个：

| 物理量名称 | 精确符号与表达式 | 等价 $p,V$ 形式 | 是否与分子自由度 $i$ 有关 |
| --- | --- | --- | --- |
| 单个分子的平均平动动能 | $\overline{\varepsilon_t} = \frac{3}{2}kT$ | $\frac{3}{2}\frac{pV}{N} = \frac{3m}{2M}pV$ | 无关（恒为 $\frac{3}{2}kT$） |
| $1\,\mathrm{mol}$ 气体的平动动能总和 | $E_{t,\mathrm{mol}} = N_{\mathrm{A}}\overline{\varepsilon_t} = \frac{3}{2}RT$ | $\frac{3}{2}\frac{pV}{\nu} = \frac{3M_{\mathrm{mol}}}{2M}pV$ | 无关（恒为 $\frac{3}{2}RT$） |
| 质量 $M$ 理想气体的总内能 | $U = \nu \frac{i}{2}RT = N\frac{i}{2}kT$ | $\frac{i}{2}pV$ | 有关（单原子 $i=3$，刚性双原子 $i=5$） |

**思考与小练 1（2022 秋期末选择第 1 题改编）**：设某封闭容器内盛有总质量为 $M$、体积为 $V$、压强为 $p$ 的氧气（分子质量为 $m$，摩尔质量为 $M_{\mathrm{mol}}$，分子总数为 $N$，分子数密度为 $n$，阿伏加德罗常量为 $N_{\mathrm{A}}$）。试写出：（1）单个氧气分子的平均平动动能 $\overline{\varepsilon_t}$（仅用 $m, M, p, V$ 表示）；（2）整瓶氧气的分子平动动能总和 $E_t$ 与总内能 $U$（用 $p, V$ 表示，室温下氧气视为刚性双原子分子）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先由 $pV = NkT$ 写出 $\overline{\varepsilon_t} = \frac{3}{2}kT = \frac{3pV}{2N}$，再用粒子总数关系 $N = M/m = \nu N_{\mathrm{A}}$ 代换；总平动动能是 $N\overline{\varepsilon_t}$，而双原子分子总内能还要计入转动动能（$i=5$）。

**完整解答**：（1）由状态方程 $pV = NkT$ 得 $kT = \frac{pV}{N}$。单个分子的平均平动动能为：

$$
\overline{\varepsilon_t} = \frac{3}{2}kT = \frac{3}{2}\frac{pV}{N}
$$

因为气体总质量等于分子总数乘以单个分子质量，即 $M = Nm$，故 $\frac{1}{N} = \frac{m}{M}$，代入得：

$$
\overline{\varepsilon_t} = \frac{3m}{2M}pV
$$

（若改用 $M_{\mathrm{mol}}$ 和 $N_{\mathrm{A}}$ 表示，由于 $m = M_{\mathrm{mol}}/N_{\mathrm{A}}$，则写为 $\frac{3M_{\mathrm{mol}}}{2 M N_{\mathrm{A}}}pV$，2022 秋真题干扰项故意把 $N_{\mathrm{A}}$ 放到了分子上骗人。）

（2）整瓶氧气的总平动动能为全部 $N$ 个分子平动动能之和：

$$
E_t = N \overline{\varepsilon_t} = \frac{3}{2}pV
$$

室温下氧气为刚性双原子分子，共有 $3$ 个平动自由度和 $2$ 个转动自由度（$i = 5$），故整瓶氧气的总内能为：

$$
U = \frac{5}{2}pV
$$

**易错提醒**：量纲检查能在一秒内排错：$pV$ 的量纲就是能量（$\mathrm{Pa\cdot m^3} = \mathrm{N/m^2 \cdot m^3} = \mathrm{N\cdot m} = \mathrm{J}$），单分子能量必定是 $pV$ 乘上一个极小的无量纲粒子数倒数 $m/M = 1/N$。如果选项里出现了 $n p V$ 或分子上乘了 $N_{\mathrm{A}}$，量纲或数量级直接爆炸，立刻排除。

</details>

**思考与小练 2**：一容积为 $V = 2.0\,\mathrm{L}$ 的烧瓶中装有压强 $p = 1.2\times 10^5\,\mathrm{Pa}$ 的氮气（$M_{\mathrm{mol}} = 28\times 10^{-3}\,\mathrm{kg/mol}$），测得瓶内气体密度为 $\rho = 1.4\,\mathrm{kg/m^3}$。求：（1）氮气分子的方均根速率 $v_{\mathrm{rms}}$；（2）瓶内氮气的热力学温度 $T$ 以及每秒钟撞击在 $1\,\mathrm{cm^2}$ 瓶壁上的分子总动量大小（即器壁该面积在 $1\,\mathrm{s}$ 内受到的总冲量）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：已知压强 $p$ 和密度 $\rho$，直接用 $p = \frac{1}{3}\rho \overline{v^2}$ 一步求方均根速率，无需绕道算摩尔数；第二问“单位时间撞击在面积 $\Delta A$ 上的分子给壁面的总冲量”由冲量与压强的定义 $\Delta I = p \Delta A \Delta t$ 直接得出，千万别误把分子动量改变当成 $mv$ 而不乘 $2$。

**完整解答**：（1）由 $p = \frac{1}{3}nm\overline{v^2} = \frac{1}{3}\rho v_{\mathrm{rms}}^2$，得：

$$
v_{\mathrm{rms}} = \sqrt{\frac{3p}{\rho}} = \sqrt{\frac{3 \times 1.2\times 10^5}{1.4}} \approx 507\,\mathrm{m/s}
$$

（2）由 $v_{\mathrm{rms}} = \sqrt{3RT / M_{\mathrm{mol}}}$（或 $p = \frac{\rho}{M_{\mathrm{mol}}}RT$），解出温度：

$$
T = \frac{p M_{\mathrm{mol}}}{\rho R} = \frac{1.2\times 10^5 \times 28\times 10^{-3}}{1.4 \times 8.314} \approx 289\,\mathrm{K}
$$

面积 $\Delta A = 1\,\mathrm{cm^2} = 1.0\times 10^{-4}\,\mathrm{m^2}$ 的瓶壁在 $\Delta t = 1\,\mathrm{s}$ 内受到分子碰撞的总冲量为：

$$
\Delta I = \overline{F}\Delta t = p \Delta A \Delta t = 1.2\times 10^5 \times 1.0\times 10^{-4} \times 1 = 12\,\mathrm{N\cdot s}
$$

**易错提醒**：压强的物理定义本来就是“单位时间、单位面积器壁受到的分子碰撞冲量”，所以求冲量直接用 $p\Delta A\Delta t$ 最稳妥。

</details>

**思考与小练 3**：两只完全相同的容器，A 瓶装有 $1\,\mathrm{mol}$ 氦气（$\mathrm{He}$，单原子），B 瓶装有 $1\,\mathrm{mol}$ 氢气（$\mathrm{H_2}$，双原子，摩尔质量约为氦气的一半）。若两瓶气体的压强相等，试比较两瓶气体的：（1）温度 $T_{\mathrm{A}}$ 与 $T_{\mathrm{B}}$；（2）单分子平均平动动能 $\overline{\varepsilon_{t,\mathrm{A}}}$ 与 $\overline{\varepsilon_{t,\mathrm{B}}}$；（3）方均根速率 $v_{\mathrm{rms,A}}$ 与 $v_{\mathrm{rms,B}}$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：抓住同容积 $V$、同摩尔数 $\nu$、同压强 $p$ 这三个宏观相等条件，先锁定温度关系，再依次推平动动能和速率。

**完整解答**：（1）由 $pV = \nu RT$，因 $p, V, \nu$ 均相同，故热力学温度相等：$T_{\mathrm{A}} = T_{\mathrm{B}}$。

（2）单分子平均平动动能 $\overline{\varepsilon_t} = \frac{3}{2}kT$ 仅取决于温度，与分子种类和自由度无关，故 $\overline{\varepsilon_{t,\mathrm{A}}} = \overline{\varepsilon_{t,\mathrm{B}}}$。

（3）方均根速率 $v_{\mathrm{rms}} = \sqrt{3RT / M_{\mathrm{mol}}}$。因 $T_{\mathrm{A}} = T_{\mathrm{B}}$，且 $M_{\mathrm{mol}}(\mathrm{He}) = 4\,\mathrm{g/mol}$，$M_{\mathrm{mol}}(\mathrm{H_2}) = 2\,\mathrm{g/mol}$，故：

$$
\frac{v_{\mathrm{rms,A}}}{v_{\mathrm{rms,B}}} = \sqrt{\frac{M_{\mathrm{mol}}(\mathrm{H_2})}{M_{\mathrm{mol}}(\mathrm{He})}} = \sqrt{\frac{2}{4}} = \frac{\sqrt{2}}{2}
$$

即氦分子的方均根速率小于氢分子。

**易错提醒**：如果加问“两瓶气体的总内能之比”，此时自由度才登场：$U_{\mathrm{A}} / U_{\mathrm{B}} = i_{\mathrm{A}} / i_{\mathrm{B}} = 3 / 5$。平动动能不看 $i$，总内能必须看 $i$。

</details>
