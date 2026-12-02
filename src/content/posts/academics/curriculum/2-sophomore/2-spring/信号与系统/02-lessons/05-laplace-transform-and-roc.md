---
title: "第 5 讲：拉普拉斯变换、收敛域与逆变换"
description: "理解指数衰减因子如何突破傅里叶变换瓶颈，掌握单双边拉氏变换、收敛域 ROC 判据、初终值定理禁区与部分分式逆变换。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

傅里叶变换物理图景非常清晰，但在分析真实控制系统和电路时，它很快就撞上了两堵墙（这也是北航 2023 春 B 卷简答压轴题的原题考点）：

第一，许多极常见的工程信号根本不满足绝对可积，连广义傅里叶变换都不存在——比如自激振荡放大器输出的指数发散信号 $e^{2t}u(t)$、斜坡测试信号 $t u(t)$，积分 $\int_0^{+\infty} e^{2t}e^{-j\omega t}\,\mathrm{d}t$ 在上限处剧烈发散。难道不稳定系统的响应就没法在频域算了吗？

第二，傅里叶变换的积分从 $-\infty$ 积到 $+\infty$，没办法自然地把开关动作瞬间电容上的初始电压 $y(0^-)$、电感上的初始电流 $y'(0^-)$ 塞进微分定理里。

怎么把发散信号“按住”让它收敛？办法朴素得惊人：既然 $f(t)$ 自己不衰减，我们就人工给它乘上一个足够强的实指数衰减因子 $e^{-\sigma t}$，只要实数 $\sigma$ 选得足够大（比如对 $e^{2t}u(t)$ 取 $\sigma > 2$），乘积 $f(t)e^{-\sigma t} = e^{-( \sigma - 2 )t}u(t)$ 立刻乖乖指数衰减，就能做傅里叶变换了！

## 一、双边拉普拉斯变换与收敛域（ROC）铁律

### 1. 从傅里叶变换到复频域 $s = \sigma + j\omega$

对加了衰减权重的信号 $f(t)e^{-\sigma t}$ 求傅里叶变换：

$$
\mathcal{F}\big[f(t)e^{-\sigma t}\big] = \int_{-\infty}^{+\infty} \big[f(t)e^{-\sigma t}\big] e^{-j\omega t}\,\mathrm{d}t = \int_{-\infty}^{+\infty} f(t)e^{-(\sigma + j\omega)t}\,\mathrm{d}t
$$

令复频率变量 **$s = \sigma + j\omega$**（其中 $\sigma = \operatorname{Re}(s)$ 控制衰减或增长包络，$\omega = \operatorname{Im}(s)$ 控制振荡角频率），我们就得到了**双边拉普拉斯变换（Bilateral Laplace Transform）**及其复围道逆变换：

$$
F_b(s) = \int_{-\infty}^{+\infty} f(t)e^{-st}\,\mathrm{d}t, \qquad f(t) = \frac{1}{2\pi j} \int_{\sigma - j\infty}^{\sigma + j\infty} F_b(s)e^{st}\,\mathrm{d}s
$$

一句话概括**傅里叶变换与拉普拉斯变换的关系**：拉普拉斯变换是把纯振荡基 $e^{j\omega t}$ 推广为复指数基 $e^{(\sigma + j\omega)t}$ 后的广义频域变换；**当且仅当拉普拉斯变换的收敛域包含虚轴（$\sigma = 0$，即 $s = j\omega$）时**，将 $F_b(s)$ 中的 $s$ 直接替换为 $j\omega$ 就是该信号的傅里叶变换 $F(j\omega)$（若极点恰好落在虚轴上如 $u(t)$，傅里叶变换需额外补上虚轴极点对应的 $\pi\delta$ 冲激项，不能简单代 $s = j\omega$）。

### 2. 为什么不写收敛域（ROC）答案就不唯一

使积分 $\int_{-\infty}^{+\infty} \lvert f(t) \rvert e^{-\sigma t}\,\mathrm{d}t < \infty$ 成立的复数 $s$ 的集合，称为**收敛域（Region of Convergence, ROC）**。因为 $\lvert e^{-(\sigma + j\omega)t} \rvert = e^{-\sigma t}$ 完全与虚部 $\omega$ 无关，所以拉普拉斯变换能否收敛**只取决于实部 $\sigma = \operatorname{Re}(s)$**——这决定了任何信号的 ROC 在 $s$ 平面上必定是由竖直直线围成的半平面、平行于虚轴的竖直条带或全平面！

看一对最经典的对比算例，彻底明白为什么双边拉氏变换“不标 ROC 等于没做完”：

- **右边因果信号** $f_1(t) = e^{-at}u(t)$：

$$
F_1(s) = \int_{0}^{+\infty} e^{-(s + a)t}\,\mathrm{d}t = \left[ \frac{e^{-(s+a)t}}{-(s+a)} \right]_{0}^{+\infty}
$$

  要让 $t \to +\infty$ 时指数项趋于 $0$，必须要求实部 $\operatorname{Re}(s + a) > 0 \implies \sigma > -a$，此时积分为：

$$
e^{-at}u(t) \longleftrightarrow \frac{1}{s + a}, \qquad \text{ROC: } \operatorname{Re}(s) > -a
$$

- **左边反因果信号** $f_2(t) = -e^{-at}u(-t)$：

$$
F_2(s) = -\int_{-\infty}^{0} e^{-(s + a)t}\,\mathrm{d}t = -\left[ \frac{e^{-(s+a)t}}{-(s+a)} \right]_{-\infty}^{0}
$$

  注意现在时间走向负无穷 $t \to -\infty$！要让 $e^{-(\sigma + a)t}$ 在 $t \to -\infty$ 时趋于 $0$，指数系数 $-(\sigma + a)$ 必须为正，即必须要求 $\sigma < -a$！此时上下限相减得：

$$
-e^{-at}u(-t) \longleftrightarrow \frac{1}{s + a}, \qquad \text{ROC: } \operatorname{Re}(s) < -a
$$

两个截然相反的时域信号（一个活在 $t > 0$，一个活在 $t < 0$），算出来的代数分式竟然一模一样都是 $\frac{1}{s + a}$！唯一能把它们区分开的身份证就是 **ROC 在极点 $s = -a$ 的右侧还是左侧**。

对有理分式 $F(s)$，四类信号的 ROC 几何铁律一目了然（注意 **ROC 内部绝不可能包含任何极点**，因为极点处 $F(s) \to \infty$ 发散）：

1. **有限持续时间信号**（如矩形门 $u(t) - u(t - 2)$）：积分上下限都是有限常数，对任意有限实部 $\sigma$ 积分永不发散，**ROC 为整个有限 $s$ 平面** $(-\infty < \operatorname{Re}(s) < +\infty)$；
2. **右边信号**（$t < T_0$ 时为零）：ROC 位于**最右侧极点的右半平面** $\operatorname{Re}(s) > \sigma_{\max}$（如下图所示，收敛轴 $\sigma = \sigma_0$ 右侧阴影区全收敛，虚轴是否落入阴影直接决定普通 FT 是否存在）；
3. **左边信号**（$t > T_0$ 时为零）：ROC 位于**最左侧极点的左半平面** $\operatorname{Re}(s) < \sigma_{\min}$；
4. **双边信号**（左右两侧均无限延伸）：拆成右边部分（$\sigma > \sigma_1$）加左边部分（$\sigma < \sigma_2$），只有当 $\sigma_1 < \sigma_2$ 时交集非空，ROC 为**平行于虚轴的竖直带状区域** $\sigma_1 < \operatorname{Re}(s) < \sigma_2$；若 $\sigma_1 \ge \sigma_2$（如 $e^{2t}u(t) + e^{t}u(-t)$ 要求 $\sigma > 2$ 且 $\sigma < 1$），交集为空，该双边信号不存在拉氏变换！

![单边拉普拉斯变换的收敛轴与右侧收敛域](/images/academics/signals-and-systems/lessons/laplace-roc.png)

## 二、单边拉普拉斯变换与核心运算性质

在实际解微分方程时，激励信号往往在 $t = 0$ 接入，且系统在 $t = 0^-$ 带有历史储能。为此专门定义积分下限从 $0^-$（明确把原点处的冲激 $\delta(t)$ 包进积分区间！）开始的**单边拉普拉斯变换**：

$$
F(s) = \mathcal{L}[f(t)] = \int_{0^-}^{+\infty} f(t)e^{-st}\,\mathrm{d}t
$$

单边拉氏变换相当于人为忽略 $t < 0^-$ 的历史波形、默认给所有信号乘上 $u(t)$ 变成右边信号，因此**单边变换的 ROC 永远是某条收敛轴右侧的右半平面**，在已知讨论单边变换或因果信号时常可简省不写，但若题目明确要求“求拉氏变换并给出收敛域”（如第 3 次作业与 2024 春 A 卷第 5 大题），务必老老实实标出 $\operatorname{Re}(s) > \sigma_0$！

### 1. 必背常用单边变换对

所有复杂有理式最后都要拆回下面这几对基础积木（默认乘有 $u(t)$）：

- $\delta(t) \longleftrightarrow 1$（ROC：全平面）；$\delta^{(n)}(t) \longleftrightarrow s^n$；
- $u(t) \longleftrightarrow \dfrac{1}{s}$（$\operatorname{Re}(s) > 0$）；$t^n u(t) \longleftrightarrow \dfrac{n!}{s^{n+1}}$（$\operatorname{Re}(s) > 0$，特例 $t u(t) \leftrightarrow \dfrac{1}{s^2}$）；
- $e^{-at}u(t) \longleftrightarrow \dfrac{1}{s + a}$，$\dfrac{t^{n-1}}{(n-1)!}e^{-at}u(t) \longleftrightarrow \dfrac{1}{(s + a)^n}$（$\operatorname{Re}(s) > -\operatorname{Re}(a)$）；
- $\cos(\omega_0 t)u(t) \longleftrightarrow \dfrac{s}{s^2 + \omega_0^2}$，$\sin(\omega_0 t)u(t) \longleftrightarrow \dfrac{\omega_0}{s^2 + \omega_0^2}$（$\operatorname{Re}(s) > 0$）；
- 阻尼正余弦（由复频移 $s \to s + \alpha$ 秒推）：$e^{-\alpha t}\cos(\omega_0 t)u(t) \longleftrightarrow \dfrac{s + \alpha}{(s + \alpha)^2 + \omega_0^2}$，$e^{-\alpha t}\sin(\omega_0 t)u(t) \longleftrightarrow \dfrac{\omega_0}{(s + \alpha)^2 + \omega_0^2}$（$\operatorname{Re}(s) > -\alpha$）。

### 2. 三条最容易踩坑的单边性质

**坑点 1：单边延时性质必须配齐 $u(t - t_0)$**。对 $t_0 > 0$，单边延时公式为：

$$
\mathcal{L}\big[f(t - t_0)u(t - t_0)\big] = e^{-st_0} F(s)
$$

看清楚了！只有当函数自变量和阶跃自变量**同步右移了同一个 $t_0$** 时才能直接乘 $e^{-st_0}$。遇到下面三种变形（2023 春 A 卷真题 & 2026 春作业题），必须先做代数配凑：

- 求 $\mathcal{L}[\cos(t - \pi)]$（没乘 $u(t - \pi)$！）：单边变换默认从 $0^-$ 开始积分，即实际变换的是 $\cos(t - \pi)u(t) = -\cos(t)u(t) \longleftrightarrow -\frac{s}{s^2 + 1}$，根本没有 $e^{-\pi s}$！
- 求 $\mathcal{L}[\cos(t)u(t - \pi)]$（阶跃移了，余弦没移！）：凑成关于 $(t - \pi)$ 的函数 $\cos[(t - \pi) + \pi]u(t - \pi) = -\cos(t - \pi)u(t - \pi) \longleftrightarrow -\frac{s}{s^2 + 1}e^{-\pi s}$。
- 求 $\mathcal{L}[(t + 2)u(t - 1)]$（2023 春 A 卷计算题原题！）：把 $t + 2$ 强行拆成 $(t - 1) + 3$，即 $[(t - 1) + 3]u(t - 1)$！先写出未平移的 $(t + 3)u(t) \longleftrightarrow \frac{1}{s^2} + \frac{3}{s} = \frac{1 + 3s}{s^2}$，再整体乘延时因子得 $\frac{1 + 3s}{s^2}e^{-s}$！

**坑点 2：单边时域微分带入 $0^-$ 初始状态**。用分部积分一算便知：

$$
\mathcal{L}\big[f'(t)\big] = \int_{0^-}^{+\infty} f'(t)e^{-st}\,\mathrm{d}t = \Big[f(t)e^{-st}\Big]_{0^-}^{+\infty} + s\int_{0^-}^{+\infty} f(t)e^{-st}\,\mathrm{d}t = sF(s) - f(0^-)
$$

同理二阶导数为：

$$
\mathcal{L}\big[f''(t)\big] = s^2 F(s) - s f(0^-) - f'(0^-)
$$

正是靠着自动冒出来的 $-s f(0^-) - f'(0^-)$，下一讲我们把微分方程两边取单边拉氏变换，就能把零输入响应和零状态响应一锅端算出来！而如果原信号满足 $f(0^-) = 0$，求导就简化为纯净的乘 $s$——比如 2024 春 A/B 卷考的 $f(t) = (2t - 2t^2)e^{-2t}u(t)$，既可以拆成 $2te^{-2t} - 2t^2 e^{-2t}$ 套公式得 $\frac{2}{(s+2)^2} - \frac{4}{(s+2)^3} = \frac{2s}{(s+2)^3}$，也可以一眼看出 $(2t - 2t^2)e^{-2t} = (t^2 e^{-2t})'$ 且初值为 $0$，直接由 $\frac{2}{(s+2)^3}$ 乘 $s$ 秒出 $\frac{2s}{(s+2)^3}$！

**坑点 3：$s$ 域微分与 $s$ 域积分**：

$$
t f(t) \longleftrightarrow -\frac{\mathrm{d}F(s)}{\mathrm{d}s}, \qquad \frac{f(t)}{t} \longleftrightarrow \int_{s}^{+\infty} F(\eta)\,\mathrm{d}\eta
$$

遇到时域除以 $t$ 的题目（如作业题求 $\mathcal{L}\!\left[\frac{e^{-t} - 1}{t}\right]$），因为分子 $e^{-t} - 1 \longleftrightarrow \frac{1}{s + 1} - \frac{1}{s}$，套用 $s$ 域积分从 $s$ 积到 $+\infty$：$\big[\ln(\eta + 1) - \ln \eta\big]_s^{+\infty} = 0 - \ln\frac{s + 1}{s} = \ln\frac{s}{s + 1}$（$\operatorname{Re}(s) > 0$）。

## 三、初值定理与终值定理（含考场高频禁区）

不想做繁琐的部分分式逆变换，怎么直接从 $F(s)$ 读出信号刚起步时的初值 $f(0^+)$ 和趋于稳态时的终值 $f(\infty)$？

### 1. 初值定理与“假分式陷阱”

若 $f(t)$ 在 $t = 0$ 处**不含冲激及其各阶导数**（对于有理分式 $F(s) = \frac{B(s)}{A(s)}$，等价于它是**真分式**，即分子阶次 $m <$ 分母阶次 $n$），由微分性质 $sF(s) - f(0^-) = \int_{0^-}^{+\infty} f'(t)e^{-st}\,\mathrm{d}t$，把右侧积分拆成 $\int_{0^-}^{0^+} [f(0^+) - f(0^-)]\delta(t)\,\mathrm{d}t + \int_{0^+}^{+\infty} f'(t)e^{-st}\,\mathrm{d}t$，令实部 $s \to +\infty$ 后第二项积分趋于 $0$，两边消去 $f(0^-)$ 即得**初值定理**：

$$
f(0^+) = \lim_{s \to \infty} s F(s)
$$

**2023 春 A 卷填空题致命陷阱**：求 $X(s) = \frac{s^3 + s^2 + 2s + 1}{(s+1)(s+2)(s+3)}$ 原信号的初值 $x(0^+)$！
如果你闭着眼算 $\lim_{s\to\infty} sX(s) = \infty$，或者填不存在，就得搞清原因：分子分母同为 $3$ 次，这是个**假分式**！展开分母为 $s^3 + 6s^2 + 11s + 6$，先做一步多项式长除分离出常数项 $1$（它在时域对应原点处的冲激 $\delta(t)$，冲激只存在于 $t = 0$ 瞬间，在 $t = 0^+$ 处早已结束为零！）：

$$
X(s) = 1 + \underbrace{\frac{-5s^2 - 9s - 5}{(s+1)(s+2)(s+3)}}_{X_1(s)}
$$

如果问的是包含冲激影响在内的广义极限 $\lim_{s\to\infty} sX(s)$，极限确实发散不存在；如果问的是冲激过后右侧连续波形的真实右极限 $x(0^+)$，则必须对去掉多项式后的真分式余项 $X_1(s)$ 用初值定理：$x(0^+) = \lim_{s\to\infty} s X_1(s) = -5$！（这也是当年参考答案给“不存在或 $-5$”双解的根源；平常做题记住：**真分式直接乘 $s$ 取极限，假分式必须先长除剥离冲激多项式再对真分式余项乘 $s$**。）

### 2. 终值定理与“极点稳定性铁门槛”

令微分性质中 $s \to 0$，似乎总有 $\lim_{s\to 0}[sF(s) - f(0^-)] = \int_{0^-}^{+\infty} f'(t)\,\mathrm{d}t = f(\infty) - f(0^-)$。但慢着！把极限 $\lim_{s\to 0}$ 搬进无穷积分号里面的前提是 $f(\infty)$ 真的存在且有限！由此定下**终值定理不可逾越的适用前提**：

当且仅当 $sF(s)$ 的全部极点严格位于 $s$ 左开半平面（$\operatorname{Re}(p_i) < 0$）时，终值定理成立：

$$
f(\infty) = \lim_{s \to 0} s F(s)
$$

换句话说，$F(s)$ 自己的极点除了允许在原点 $s = 0$ 处有**最多一个一阶极点**（乘上 $s$ 后被约掉，对应稳态直流常数）外，其余极点必须全在左半平面！一旦出现以下两种情况，**终值不存在，严禁代入 $\lim_{s\to 0} sF(s)$**：

- 存在右半平面极点，如 $F(s) = \frac{s + 1}{(s + 2)(s - 1)}$：极点 $s = 1 > 0$ 对应 $e^{t}$ 发散至 $\infty$，若盲目代 $\lim_{s\to 0} sF(s)$ 会算出荒谬的 $0$！
- 虚轴上有共轭极点，如 $F(s) = \frac{1}{s^2 + 1}$：对应 $\sin t$ 永无休止地在 $[-1, 1]$ 振荡，没有极限终值，盲目代公式也会算成错误的 $0$！

## 四、逆拉普拉斯变换：部分分式展开三板斧

把有理分式 $F(s) = \frac{B(s)}{A(s)}$ 变回时域信号 $f(t)$，标准流程固定为四步：

**第 1 步（化真分式）**：若分子次数 $m \ge$ 分母次数 $n$，务必先做多项式长除，拆成 $c_0 + c_1 s + \dots + \frac{R(s)}{A(s)}$，多项式部分直接逆变换为 $c_0 \delta(t) + c_1 \delta'(t) + \dots$。

**第 2 步（三种极点类型的部分分式展开）**：

- **单实根（遮盖留数法）**：若 $F_1(s) = \frac{R(s)}{(s - p_1)(s - p_2)\cdots(s - p_n)}$ 无重根，设为 $\sum_{i=1}^n \frac{K_i}{s - p_i}$。求 $K_i$ 时用手遮住分母中的因子 $(s - p_i)$，在剩余表达式中令 $s = p_i$ 即可：

$$
K_i = \big[(s - p_i)F_1(s)\big]\Big\rvert_{s = p_i}
$$

- **多重根（通分待定系数或求导公式）**：若含有 $r$ 重极点 $(s - p)^r$，展开中必须配齐从 $r$ 次方递减到 $1$ 次方的全部 $r$ 项：$\frac{A_1}{(s - p)^r} + \frac{A_2}{(s - p)^{r-1}} + \dots + \frac{A_r}{s - p}$。最高次系数 $A_1 = [(s - p)^r F_1(s)]\big\rvert_{s=p}$ 仍用遮盖法秒出；其余系数在考试中最不容易算错导数符号的方法是**两边乘公分母对比高次项系数（或代入 $s = 0$ 等简单特殊值）**，也可套公式 $A_{k+1} = \frac{1}{k!}\frac{\mathrm{d}^k}{\mathrm{d}s^k}[(s - p)^r F_1(s)]\big\rvert_{s=p}$。
- **共轭复根（配方法，比拆虚数留数快得多！）**：若分母含不可约二次式 $s^2 + 2\alpha s + (\alpha^2 + \omega_0^2)$，不要硬拆成一对复数根，直接配成完全平方 $(s + \alpha)^2 + \omega_0^2$，把分子凑成 $C_1(s + \alpha) + C_2 \omega_0$：

$$
\frac{C_1(s + \alpha) + C_2 \omega_0}{(s + \alpha)^2 + \omega_0^2} \longleftrightarrow e^{-\alpha t}\big[C_1 \cos(\omega_0 t) + C_2 \sin(\omega_0 t)\big]u(t)
$$

**第 3 步（结合 ROC 定左右方向）**：对单边逆变换，每一项统一乘 $u(t)$；对双边逆变换，看总 ROC 落在当前极点 $p_i$ 的哪一侧——若 $\text{ROC}$ 在 $\operatorname{Re}(p_i)$ 右侧，写 $+K_i e^{p_i t}u(t)$；若在 $\operatorname{Re}(p_i)$ 左侧，写 $-K_i e^{p_i t}u(-t)$！

**第 4 步（$t = 0^+$ 初值快速验算）**：把拆出来的各项系数加起来看看 $\sum K_i$ 是否等于初值定理算出的 $\lim_{s\to\infty} sF_1(s)$，但凡计算漏了负号，这一步验算百发百中！

**思考与小练**：
**题 1（延时与复频移真题实战）**：求下列两个信号的单边拉普拉斯变换并标明收敛域：
（1）$f_1(t) = (t - 1)e^{-at}u(t - 1)$（2020 春 A 卷第 3 大题）；
（2）若已知因果信号 $f(t) \longleftrightarrow F(s)$，求 $g(t) = e^{-at}f\!\left(\frac{t}{a}\right)$（$a > 0$）的拉普拉斯变换（2020 春 A 卷选择题）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：（1）注意指数里是 $e^{-at}$ 而不是 $e^{-a(t-1)}$！必须先提出一个常数因子 $e^{-a}$，把所有含 $t$ 的地方整齐统一成 $(t - 1)$；（2）先套尺度公式 $\mathcal{L}[f(t/a)] = aF(as)$，再把整个式子里的字母 $s$ 复频移替换为 $(s + a)$。

**完整解答**：

**（1）** 将指数项改写为 $e^{-at} = e^{-a} \cdot e^{-a(t - 1)}$，于是：

$$
f_1(t) = e^{-a} \big[(t - 1)e^{-a(t - 1)}u(t - 1)\big]
$$

已知母对 $t e^{-at}u(t) \longleftrightarrow \frac{1}{(s + a)^2}$（$\operatorname{Re}(s) > -\operatorname{Re}(a)$），整体右移 $1$ 个单位乘上 $e^{-s}$，再乘前面的常数 $e^{-a}$：

$$
F_1(s) = e^{-a} \cdot \frac{e^{-s}}{(s + a)^2} = \frac{e^{-(s + a)}}{(s + a)^2}, \qquad \text{ROC: } \operatorname{Re}(s) > -\operatorname{Re}(a)
$$

（注：有限时移 $e^{-s}$ 对所有有限 $s$ 均解析有界，不改变极点位置，故 ROC 仍为 $\operatorname{Re}(s) > -\operatorname{Re}(a)$。）

**（2）** 分两步（或直接代定义积分 $\int_0^\infty e^{-at}f(t/a)e^{-st}\,\mathrm{d}t$，令 $\tau = t/a$，$t = a\tau$，$\mathrm{d}t = a\,\mathrm{d}\tau$）：

$$
G(s) = \int_{0}^{+\infty} f(\tau) e^{-(s + a)a\tau} \cdot a\,\mathrm{d}\tau = a \int_{0}^{+\infty} f(\tau) e^{-(as + a^2)\tau}\,\mathrm{d}\tau = a F(as + a^2)
$$

**易错提醒**：第（2）问如果先用尺度得 $aF(as)$，第二步乘 $e^{-at}$ 时是把单独的 $s$ 换成 $(s + a)$，即 $aF[a(s + a)] = aF(as + a^2)$，千万别写成 $aF(as + a)$！不放心时花 15 秒设 $\tau = t/a$ 换元积分是最稳的保险栓。

</details>

**题 2（双边 ROC 决定不同原信号）**：已知双边拉普拉斯变换的代数表达式为 $F(s) = \frac{3s + 7}{(s + 1)(s - 2)}$。
（1）请指出该代数式可能对应几种不同的收敛域，分别写出每种收敛域下的时域信号 $f(t)$；
（2）这几种信号中，哪一种存在普通意义下的连续时间傅里叶变换？写出它的 $F(j\omega)$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先不管 ROC，用遮盖法把代数部分分式拆干净；两个实极点 $p_1 = -1$ 和 $p_2 = 2$ 把实轴切成了左、中、右三段，分别对应左边信号、双边信号和右边信号！再看哪一段包含了虚轴 $\operatorname{Re}(s) = 0$。

**完整解答**：

**（1）部分分式展开与三种 ROC**：由遮盖法求系数：

- $K_1 = \left.\frac{3s + 7}{s - 2}\right\rvert_{s = -1} = \frac{4}{-3} = -\frac{4}{3}$；
- $K_2 = \left.\frac{3s + 7}{s + 1}\right\rvert_{s = 2} = \frac{13}{3}$。

故 $F(s) = -\frac{4/3}{s + 1} + \frac{13/3}{s - 2}$（验算初值定理系数和：$-\frac{4}{3} + \frac{13}{3} = 3$，与 $\lim_{s\to\infty} sF(s) = 3$ 吻合！）。两条极点直线 $\sigma = -1$ 与 $\sigma = 2$ 划分出三种可能的合法 ROC：

- **情形 A（右边信号，ROC：$\operatorname{Re}(s) > 2$）**：在两个极点右侧，两项均取右边因果形式：

$$
f_{\mathrm{A}}(t) = \left( -\frac{4}{3}e^{-t} + \frac{13}{3}e^{2t} \right) u(t)
$$

- **情形 B（双边信号，ROC：$-1 < \operatorname{Re}(s) < 2$）**：在 $-1$ 右侧（第一项取 $u(t)$）、在 $2$ 左侧（第二项取 $-u(-t)$ 变负号！）：

$$
f_{\mathrm{B}}(t) = -\frac{4}{3}e^{-t}u(t) - \frac{13}{3}e^{2t}u(-t)
$$

- **情形 C（左边信号，ROC：$\operatorname{Re}(s) < -1$）**：在两个极点左侧，两项均取 $-u(-t)$ 变负号：

$$
f_{\mathrm{C}}(t) = \left( \frac{4}{3}e^{-t} - \frac{13}{3}e^{2t} \right) u(-t)
$$

**（2）傅里叶变换存在性**：虚轴对应 $\operatorname{Re}(s) = 0$，显然 $0 \in (-1, 2)$ 落在**情形 B（双边信号 $f_{\mathrm{B}}(t)$）**的收敛域内！（事实上观察时域波形：$f_{\mathrm{B}}(t)$ 在 $t > 0$ 按 $e^{-t}$ 衰减，在 $t < 0$ 按 $e^{2t}$ 向左衰减，双侧均绝对可积！）直接令 $s = j\omega$ 即得其傅里叶变换：

$$
F_{\mathrm{B}}(j\omega) = \frac{3j\omega + 7}{(j\omega + 1)(j\omega - 2)}
$$

**易错提醒**：写左边项 $-K e^{pt}u(-t)$ 时，前面那个**负号**千万不能漏！正是因为 $F_2(s) = \frac{1}{s - 2}$ 在 $\operatorname{Re}(s) < 2$ 时逆变换为 $-e^{2t}u(-t)$，才让 $+\frac{13}{3}$ 变成了 $-\frac{13}{3}e^{2t}u(-t)$。

</details>

**题 3（含重根与共轭复根逆变换及初终值判断）**：求下列单边拉氏变换的初值 $f(0^+)$、终值 $f(\infty)$（若不存在请说明理由），并求出第（2）式的时域逆变换 $f_2(t)$：
（1）$F_1(s) = \frac{s^3 + s^2 + 2s + 1}{s(s + 1)(s + 2)(s + 3)}$（2024 春 B 卷填空真题）；
（2）$F_2(s) = \frac{2s^2 + 6s + 6}{(s + 1)(s^2 + 2s + 5)}$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：（1）先数分子 3 次、分母 4 次（真分式！），再查 $sF_1(s)$ 的极点 $-1, -2, -3$ 全在左半平面，初终值定理双双畅通无阻；（2）分母二次式 $s^2 + 2s + 5 = (s + 1)^2 + 2^2$ 是共轭复根，设 $\frac{A}{s+1} + \frac{B(s+1) + 2C}{(s+1)^2 + 4}$ 秒解。

**完整解答**：

**（1）** $F_1(s)$ 分子 3 次、分母 4 次，为严格真分式，故初值：

$$
f_1(0^+) = \lim_{s \to \infty} s F_1(s) = \lim_{s \to \infty} \frac{s^4 + s^3 + 2s^2 + s}{s^4 + 6s^3 + 11s^2 + 6s} = 1
$$

检验 $sF_1(s) = \frac{s^3 + s^2 + 2s + 1}{(s+1)(s+2)(s+3)}$，极点为 $-1, -2, -3$ 全部严格位于左半平面，终值定理成立：

$$
f_1(\infty) = \lim_{s \to 0} s F_1(s) = \frac{0 + 0 + 0 + 1}{1 \times 2 \times 3} = \frac{1}{6}
$$

**（2）** 对 $F_2(s)$，分子 2 次、分母 3 次，$f_2(0^+) = \lim_{s\to\infty} sF_2(s) = 2$；$sF_2(s)$ 的极点为 $-1$ 与 $-1 \pm j2$，实部全为 $-1 < 0$，故终值 $f_2(\infty) = \lim_{s\to 0} sF_2(s) = 0$。

求逆变换：将二次因式配方为 $(s + 1)^2 + 2^2$，设部分分式为：

$$
F_2(s) = \frac{A}{s + 1} + \frac{B(s + 1) + 2C}{(s + 1)^2 + 4}
$$

- 用遮盖法先求单实根系数 $A$：$A = \left.\frac{2s^2 + 6s + 6}{(s+1)^2 + 4}\right\rvert_{s = -1} = \frac{2 - 6 + 6}{0 + 4} = \frac{1}{2}$；
- 利用初值定理（分子 $s^2$ 最高次系数和为 $2$）：$A + B = 2 \implies B = 2 - \frac{1}{2} = \frac{3}{2}$；
- 再令特殊值 $s = 0$ 定 $C$：左边 $F_2(0) = \frac{6}{1 \times 5} = \frac{6}{5}$，右边 $\frac{1/2}{1} + \frac{3/2 + 2C}{5} = \frac{1}{2} + \frac{3}{10} + \frac{2}{5}C = \frac{4}{5} + \frac{2}{5}C$，解得 $\frac{2}{5}C = \frac{2}{5} \implies C = 1$！

逐项查表逆变换得：

$$
f_2(t) = \left[ \frac{1}{2}e^{-t} + \frac{3}{2}e^{-t}\cos(2t) + e^{-t}\sin(2t) \right] u(t)
$$

**易错提醒**：看最后求 $B$ 和 $C$ 的技巧——遮盖算出实根 $A$ 后，直接用最高次项系数和 $A + B = 2$ 定 $B$、代 $s = 0$ 定 $C$，全程不动复数也不展开繁琐多项式，十秒钟稳准狠！

</details>
