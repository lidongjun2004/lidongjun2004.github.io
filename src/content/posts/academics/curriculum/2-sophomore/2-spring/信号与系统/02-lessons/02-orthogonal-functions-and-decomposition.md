---
title: "第 2 讲：正交函数集与信号分解"
description: "从三维几何向量投影推导出无限维函数空间的内积、最小均方误差系数、Parseval 能量定理与 Gram-Schmidt 正交化。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

很多同学学到傅里叶级数时，一上来就被 $a_n = \frac{2}{T}\int f(t)\cos(n\omega_0 t)\,\mathrm{d}t$ 里的一堆积分系数绕晕，只能硬背。其实，只要退一步回到高中和线性代数里最熟悉的三维几何向量，所有傅里叶公式都会变成不用背的常识。

先看一个第 1 次作业里的真实问题：我们想在区间 $(-1, 1)$ 上用二次多项式 $\hat{g}(t) = c_0 \cdot 1 + c_1 t + c_2 t^2$ 近似逼近信号 $g(t) = te^t$，使得整个区间上的均方误差最小。有同学灵机一动，直接把 $\{1, t, t^2\}$ 当作三个坐标轴，套用“内积除以模方”单独算出 $c_0, c_1, c_2$。这样做为什么是错的？如果换成三角函数集 $\{1, \cos t, \sin t, \dots\}$，为什么又可以单独算每一个系数、而且多加一项更高频的谐波时前面算好的系数完全不用重算？

解开这个疑问的钥匙，就是**函数空间的正交性**。

## 一、从三维几何向量到函数内积

### 1. 正交坐标轴为什么省事

在三维欧氏空间中，选定三个两两垂直（点积为零）的单位基向量 $\boldsymbol{e}_1, \boldsymbol{e}_2, \boldsymbol{e}_3$。任意向量 $\boldsymbol{v}$ 想分解成 $c_1 \boldsymbol{e}_1 + c_2 \boldsymbol{e}_2 + c_3 \boldsymbol{e}_3$，怎么求系数 $c_1$？只需用 $\boldsymbol{e}_1$ 对等式两边做点积：

$$
\boldsymbol{v} \cdot \boldsymbol{e}_1 = c_1 (\boldsymbol{e}_1 \cdot \boldsymbol{e}_1) + c_2 \underbrace{(\boldsymbol{e}_2 \cdot \boldsymbol{e}_1)}_{0} + c_3 \underbrace{(\boldsymbol{e}_3 \cdot \boldsymbol{e}_1)}_{0} \implies c_1 = \frac{\boldsymbol{v} \cdot \boldsymbol{e}_1}{\boldsymbol{e}_1 \cdot \boldsymbol{e}_1}
$$

注意看如果基底**不垂直**（比如 $\boldsymbol{e}_3 \cdot \boldsymbol{e}_1 \neq 0$）会发生什么：点积后 $c_3$ 消不掉！你求 $c_1$ 时会混进 $c_3$，必须把所有未知系数联立成一个线性方程组才能解出来；更麻烦的是，一旦你想从二维近似升级到三维近似，原来的 $c_1, c_2$ 全得推倒重算。

现在把有限维向量一步步“加密”成连续函数：

- $N$ 维实向量 $\boldsymbol{f} = (f_1, f_2, \dots, f_N)$ 与 $\boldsymbol{g} = (g_1, g_2, \dots, g_N)$ 的内积是对应分量相乘再求和：$\sum_{k=1}^{N} f_k g_k$；
- 当离散采样点在区间 $[t_1, t_2]$ 上无限加密，求和号 $\sum$ 加上微元步长 $\Delta t$ 就自然过渡为定积分 $\int_{t_1}^{t_2} f(t)g(t)\,\mathrm{d}t$。

### 2. 实函数与复函数的内积与正交定义

在**指定区间 $(t_1, t_2)$** 上，两个函数 $f_1(t)$ 与 $f_2(t)$ 的**内积**定义为：

- **实函数内积**：$\langle f_1, f_2 \rangle = \int_{t_1}^{t_2} f_1(t)f_2(t)\,\mathrm{d}t$（离散实序列为 $\sum_{n=n_1}^{n_2} f_1[n]f_2[n]$）；
- **复函数内积**：$\langle f_1, f_2 \rangle = \int_{t_1}^{t_2} f_1(t)f_2^*(t)\,\mathrm{d}t$（离散复序列为 $\sum_{n=n_1}^{n_2} f_1[n]f_2^*[n]$）。

为什么要给第二个复函数加上复共轭星号 $*$？我们拿同一个复指数函数 $f(t) = e^{j\omega_0 t}$ 试着算它和自己的内积（即向量长度的平方“能量”）：如果不加共轭，$\int_0^{T_0} e^{j\omega_0 t} e^{j\omega_0 t}\,\mathrm{d}t = \int_0^{T_0} e^{j2\omega_0 t}\,\mathrm{d}t = 0$，一个明明处处模长为 $1$ 的非零信号，算出来的“长度平方”居然是 $0$！而加上共轭之后：

$$
\langle f, f \rangle = \int_{t_1}^{t_2} f(t)f^*(t)\,\mathrm{d}t = \int_{t_1}^{t_2} \lvert f(t) \rvert^2 \,\mathrm{d}t = \lVert f \rVert^2 \ge 0
$$

被积函数变成了恒非负的模平方 $\lvert f(t) \rvert^2$，严格保证了非零信号的范数（能量）大于零。

若在区间 $(t_1, t_2)$ 上 $\langle f_1, f_2 \rangle = 0$，就称 $f_1(t)$ 与 $f_2(t)$ **在该区间上正交**。推广到由 $n$ 个（或无穷多个）非零函数组成的函数集 $\{\varphi_1(t), \varphi_2(t), \dots\}$，若在区间 $(t_1, t_2)$ 上任意两个不同函数都正交：

$$
\int_{t_1}^{t_2} \varphi_i(t)\varphi_k^*(t)\,\mathrm{d}t = \begin{cases} 0, & i \neq k \\ K_i > 0, & i = k \end{cases}
$$

则称其为区间 $(t_1, t_2)$ 上的**正交函数集**；若进一步把每个基函数除以自身范数 $\sqrt{K_i}$ 归一化，使得所有 $K_i = 1$，则称为**标准正交函数集**。

### 3. 期末高频铁律：脱离区间谈正交毫无意义

判断两个函数或一组函数是否正交，**积分上下限 $(t_1, t_2)$ 是定义的命门**。北航 2023 春 B 卷、2024 春 A 卷与 B 卷连续三年都在选择和填空题里直接考了下面两道原题：

- **例 1（2024 春 A/B 卷填空）**：$\{\sin(t), \sin(2t)\}$ 在区间 $(0, 1)$ 上正交吗？
  很多人背熟了“不同频率正弦正交”就直接填“正交”，当场丢分！用积化和差公式 $\sin A \sin B = \frac{1}{2}[\cos(A-B) - \cos(A+B)]$ 实算：

$$
\int_{0}^{1} \sin(t)\sin(2t)\,\mathrm{d}t = \frac{1}{2}\int_{0}^{1} (\cos t - \cos 3t)\,\mathrm{d}t = \left[\frac{\sin t}{2} - \frac{\sin 3t}{6}\right]_{0}^{1} = \frac{\sin 1}{2} - \frac{\sin 3}{6} \approx 0.397 \neq 0
$$

  所以它们在 $(0, 1)$ 上**非正交**！它们之所以在 $(-\pi, \pi)$、$(0, 2\pi)$ 乃至半周期 $(0, \pi)$ 上正交，是因为在整周期或对称半周期端点处 $\sin(k\pi) = 0$。

- **例 2（2024 春 A/B 卷选择）**：$\{\cos(t), \cos(2t)\}$ 在区间 $\left(0, \frac{\pi}{2}\right)$ 上正交吗？
  用积化和差 $\cos A \cos B = \frac{1}{2}[\cos(A-B) + \cos(A+B)]$ 实算：

$$
\int_{0}^{\pi/2} \cos(t)\cos(2t)\,\mathrm{d}t = \frac{1}{2}\int_{0}^{\pi/2} (\cos t + \cos 3t)\,\mathrm{d}t = \left[\frac{\sin t}{2} + \frac{\sin 3t}{6}\right]_{0}^{\pi/2} = \frac{1}{2} - \frac{1}{6} = \frac{1}{3} \neq 0
$$

  在四分之一周期 $\left(0, \frac{\pi}{2}\right)$ 上它们**不是正交函数集**！但在半周期 $(0, \pi)$ 上积分就是 $0$。

设基频 $\omega_0 = \frac{2\pi}{T_0}$，在**任意长度为 $T_0$ 的完整周期区间 $(t_0, t_0 + T_0)$** 上，必须牢记两套经典完备正交函数集及其模方 $K_i$：

1. **三角函数集** $\{1, \cos(\omega_0 t), \cos(2\omega_0 t), \dots, \sin(\omega_0 t), \sin(2\omega_0 t), \dots\}$：直流基 $1$ 的模方为 $K_0 = \int_{T_0} 1^2\,\mathrm{d}t = T_0$；其余所有正余弦基（$k \ge 1$）的模方均为 $K_k = \int_{T_0} \cos^2(k\omega_0 t)\,\mathrm{d}t = \frac{T_0}{2}$。
2. **复指数函数集** $\{e^{jk\omega_0 t}\}_{k=-\infty}^{+\infty}$：对任意整数 $k \neq m$，$\int_{t_0}^{t_0+T_0} e^{jk\omega_0 t}(e^{jm\omega_0 t})^*\,\mathrm{d}t = \int_{t_0}^{t_0+T_0} e^{j(k-m)\omega_0 t}\,\mathrm{d}t = 0$；当 $k = m$ 时，所有基函数的模方整齐划一全等于 $K_k = T_0$。

**思考与小练**：判断下列三组函数在给定区间上是否构成正交函数集，并简要计算验证：
（1）$\{1, t, t^2\}$ 在对称区间 $(-1, 1)$ 上；
（2）$\{1, \cos t, \sin t\}$ 在半周期区间 $(0, \pi)$ 上；
（3）沃尔什（Walsh）方波对 $\varphi_1(t) = 1$ 与 $\varphi_2(t) = \operatorname{sgn}(\sin(2\pi t))$ 在区间 $(0, 1)$ 上。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：正交函数集要求集合内**任意两两不同**的函数内积均为 $0$，只要找到一对内积非零即判定为非正交。

**完整解答**：

**（1）非正交**。虽然奇偶配对的 $\langle 1, t \rangle = \int_{-1}^1 t\,\mathrm{d}t = 0$ 且 $\langle t, t^2 \rangle = \int_{-1}^1 t^3\,\mathrm{d}t = 0$，但两个偶函数之间内积非零：

$$
\langle 1, t^2 \rangle = \int_{-1}^{1} 1 \cdot t^2 \,\mathrm{d}t = \frac{2}{3} \neq 0
$$

这也就解释了开篇的问题：在 $(-1, 1)$ 上不能直接把 $\{1, t, t^2\}$ 当正交基套投影公式！

**（2）非正交**。注意区间 $(0, \pi)$ 只是 $\omega_0 = 1$（周期 $2\pi$）的半个周期！检查 $\langle 1, \sin t \rangle$：

$$
\int_{0}^{\pi} 1 \cdot \sin t \,\mathrm{d}t = \big[-\cos t\big]_{0}^{\pi} = 1 - (-1) = 2 \neq 0
$$

在 $(0, \pi)$ 上，$\{1, \cos t, \cos 2t, \dots\}$ 内部两两正交，$\{\sin t, \sin 2t, \dots\}$ 内部也两两正交，但**跨余弦与正弦混合**时（如 $1$ 和 $\sin t$）在半周期上不再正交！

**（3）正交**。在 $(0, 1)$ 上，$\sin(2\pi t)$ 在前半段 $(0, 0.5)$ 为正、后半段 $(0.5, 1)$ 为负，因此 $\varphi_2(t)$ 前半段取 $+1$、后半段取 $-1$：

$$
\int_{0}^{1} \varphi_1(t)\varphi_2(t)\,\mathrm{d}t = \int_{0}^{0.5} 1\,\mathrm{d}t + \int_{0.5}^{1} (-1)\,\mathrm{d}t = 0.5 - 0.5 = 0
$$

两个函数并不需要处处乘积为零，只要正负面积在区间上恰好抵消，就是正交。

**易错提醒**：三角函数正余弦混合集必须在**整数倍完整周期 $m T_0$** 上才保证全部两两正交；半周期 $(0, T_0/2)$ 只支持纯余弦集或纯正弦集单独展开。

</details>

## 二、最小均方误差逼近与 Parseval 定理

### 1. 为什么正交投影系数恰好使均方误差最小

假设我们手头有一组在 $(t_1, t_2)$ 上两两正交的实函数 $\{\varphi_1(t), \varphi_2(t), \dots, \varphi_n(t)\}$，模方分别为 $K_i = \int_{t_1}^{t_2} \varphi_i^2(t)\,\mathrm{d}t$。现在要用它们的线性组合 $\hat{f}(t) = \sum_{i=1}^{n} c_i \varphi_i(t)$ 去近似真实信号 $f(t)$。怎么评判近似得好不好？

如果要求某一个单点的误差为零，其他地方可能会偏得离谱；工程上最合理的标尺是让整个区间上的**均方误差（Mean Square Error, MSE）$\overline{\varepsilon^2}$** 最小：

$$
\overline{\varepsilon^2} = \frac{1}{t_2 - t_1} \int_{t_1}^{t_2} \left[ f(t) - \sum_{i=1}^{n} c_i \varphi_i(t) \right]^2 \mathrm{d}t
$$

我们把平方项拆开，同时利用正交性（所有 $i \neq k$ 的交叉项 $\int_{t_1}^{t_2} \varphi_i(t)\varphi_k(t)\,\mathrm{d}t = 0$ 全部自动归零！）：

$$
(t_2 - t_1)\overline{\varepsilon^2} = \int_{t_1}^{t_2} f^2(t)\,\mathrm{d}t - 2\sum_{i=1}^{n} c_i \int_{t_1}^{t_2} f(t)\varphi_i(t)\,\mathrm{d}t + \sum_{i=1}^{n} c_i^2 K_i
$$

为了让上式关于每个待定系数 $c_i$ 达到极小值，我们可以对 $c_i$ 求偏导令其为零，或者更直观地直接对每一项做**二次配方**（记内积 $I_i = \int_{t_1}^{t_2} f(t)\varphi_i(t)\,\mathrm{d}t$）：

$$
(t_2 - t_1)\overline{\varepsilon^2} = \int_{t_1}^{t_2} f^2(t)\,\mathrm{d}t + \sum_{i=1}^{n} K_i \left( c_i - \frac{I_i}{K_i} \right)^2 - \sum_{i=1}^{n} \frac{I_i^2}{K_i}
$$

由于 $K_i > 0$ 且平方项恒非负，要使误差最小，当且仅当每个括号里的平方项都取 $0$！这就一锤定音地推出了**最佳均方逼近系数公式**（复函数情形同理）：

$$
c_i = \frac{\langle f, \varphi_i \rangle}{\langle \varphi_i, \varphi_i \rangle} = \frac{\displaystyle\int_{t_1}^{t_2} f(t)\varphi_i^*(t)\,\mathrm{d}t}{\displaystyle\int_{t_1}^{t_2} \lvert \varphi_i(t) \rvert^2\,\mathrm{d}t}
$$

而且把最优系数 $c_i$ 代回配方后的式子，立刻白捡一条无需把近似波形代回重算积分的**均方误差速算公式**：

$$
\overline{\varepsilon^2} = \frac{1}{t_2 - t_1} \left( \int_{t_1}^{t_2} \lvert f(t) \rvert^2\,\mathrm{d}t - \sum_{i=1}^{n} \lvert c_i \rvert^2 K_i \right)
$$

这个推导告诉我们三件极其深刻的事：

1. **系数终局性（独立性）**：第 $i$ 个系数 $c_i$ 只取决于 $f(t)$ 与第 $i$ 个基函数 $\varphi_i(t)$，跟其他基函数毫无牵连。当你把逼近项数从 $n = 2$ 增加到 $n = 3$ 时，已经算好的 $c_1, c_2$ 原封不动，只需补算一个 $c_3$！
2. **与泰勒展开的本质区别**（第 1 次作业思辨题）：泰勒展开在 $t = 0$ 一点处匹配各阶导数，追求**单点局部无穷精确**，离展开点越远误差往往急剧发散；正交分解基于最小均方误差，追求**整个区间 $(t_1, t_2)$ 上的全局能量误差最小**，哪怕信号有跳变间断点（不可导，根本无法泰勒展开）照样能稳健逼近。
3. **贝塞尔不等式与完备性（Parseval 定理）**：因为误差能量 $(t_2 - t_1)\overline{\varepsilon^2} \ge 0$，必有**贝塞尔不等式** $\sum_{i=1}^{n} \lvert c_i \rvert^2 K_i \le \int_{t_1}^{t_2} \lvert f(t) \rvert^2\,\mathrm{d}t$（各正交分量的能量之和永远不超过原信号总能量）。当 $n \to \infty$ 时，如果对任意平方可积信号都有均方误差 $\lim_{n\to\infty} \overline{\varepsilon^2} = 0$（等价于函数空间里再也找不到任何非零信号与所有 $\varphi_i$ 同时正交），就称该正交集是**完备正交函数集**。此时不等号变成等号，得到**帕斯瓦尔（Parseval）能量守恒定理**：

$$
\int_{t_1}^{t_2} \lvert f(t) \rvert^2\,\mathrm{d}t = \sum_{i=1}^{\infty} \lvert c_i \rvert^2 K_i
$$

如果故意从完备集中抽掉某一项（比如把三角函数集里的直流项 $1$ 删掉），剩下的集合依然正交，但**不再完备**——你拿纯交流正余弦无论叠多少项，也凑不出一个净面积非零的常数 $f(t) = 5$。

## 三、Gram-Schmidt 正交化：把歪斜基底掰直

现在彻底解决文章开头的遗留问题：如果题目偏偏给了线性无关但不正交的多项式基 $\{f_1(t)=1, f_2(t)=t, f_3(t)=t^2\}$，要在区间 $(-1, 1)$ 上做最小均方逼近，该怎么办？

两条路：第一条是老老实实对二次误差求偏导列三元一次方程组；第二条更优雅——用线性代数的 **Gram-Schmidt（施密特）正交化**先把基底掰成两两正交的**勒让德（Legendre）正交多项式**，再直接套投影公式！每一步只需从新向量里扣掉它在前面所有已正交化方向上的投影：

1. 取第一个正交基：$\varphi_1(t) = f_1(t) = 1$，其模方 $K_1 = \int_{-1}^{1} 1^2\,\mathrm{d}t = 2$；
2. 构造第二个正交基：$\varphi_2(t) = t - \frac{\langle t, \varphi_1 \rangle}{K_1}\varphi_1(t) = t - 0 = t$，其模方 $K_2 = \int_{-1}^{1} t^2\,\mathrm{d}t = \frac{2}{3}$；
3. 构造第三个正交基：扣掉 $t^2$ 在 $\varphi_1$ 和 $\varphi_2$ 上的投影（其中 $\langle t^2, 1 \rangle = \frac{2}{3}$，$\langle t^2, t \rangle = 0$）：

$$
\varphi_3(t) = t^2 - \frac{\langle t^2, \varphi_1 \rangle}{K_1}\varphi_1(t) - \frac{\langle t^2, \varphi_2 \rangle}{K_2}\varphi_2(t) = t^2 - \frac{2/3}{2}\cdot 1 - 0 = t^2 - \frac{1}{3}
$$

检验一下：$\int_{-1}^{1} 1 \cdot \left(t^2 - \frac{1}{3}\right)\mathrm{d}t = \frac{2}{3} - \frac{2}{3} = 0$！经过这一步减 $\frac{1}{3}$ 的修正，$\left\{1, t, t^2 - \frac{1}{3}\right\}$ 就成了区间 $(-1, 1)$ 上真正两两正交的基底（其中 $K_3 = \int_{-1}^{1} \left(t^2 - \frac{1}{3}\right)^2 \mathrm{d}t = \frac{8}{45}$）。此时再逼近任意函数 $g(t)$，就能安心逐项套用 $c_i = \frac{\langle g, \varphi_i \rangle}{K_i}$ 了。

**思考与小练**：
**题 1（Gram-Schmidt 实战）**：利用上面构造出的 $(-1, 1)$ 正交基 $\left\{1, t, t^2 - \frac{1}{3}\right\}$，求奇信号 $g(t) = te^t$ 在 $(-1, 1)$ 上的最佳二次多项式均方逼近 $\hat{g}(t) = a_2 t^2 + a_1 t + a_0$（注：请特别留心 $te^t$ 的奇偶性能省掉多少计算！）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先检查被逼近信号 $g(t) = te^t$ 的奇偶性？不对，$e^t$ 既非奇也非偶，所以 $te^t$ **不是奇函数**！不能盲目把偶次项系数当零，必须用分部积分实算 $\langle te^t, 1 \rangle$、$\langle te^t, t \rangle$ 和 $\langle te^t, t^2 - \frac{1}{3} \rangle$。

**完整解答**：

先算三个基本积分（分部积分法）：

- $J_1 = \int_{-1}^{1} te^t\,\mathrm{d}t = \big[(t - 1)e^t\big]_{-1}^{1} = 0 - (-2e^{-1}) = \frac{2}{e}$；
- $J_2 = \int_{-1}^{1} t^2 e^t\,\mathrm{d}t = \big[(t^2 - 2t + 2)e^t\big]_{-1}^{1} = e - 5e^{-1}$；
- $J_3 = \int_{-1}^{1} t^3 e^t\,\mathrm{d}t = \big[(t^3 - 3t^2 + 6t - 6)e^t\big]_{-1}^{1} = -2e + 16e^{-1}$。

代入正交基投影公式 $c_i = \frac{\langle g, \varphi_i \rangle}{K_i}$（已知 $K_1 = 2, K_2 = \frac{2}{3}, K_3 = \frac{8}{45}$）：

- $c_1 = \frac{J_1}{2} = \frac{1}{e}$；
- $c_2 = \frac{J_2}{2/3} = \frac{3}{2}\left(e - \frac{5}{e}\right)$；
- $c_3 = \frac{J_3 - \frac{1}{3}J_1}{8/45} = \frac{45}{8}\left(-2e + \frac{16}{e} - \frac{2}{3e}\right) = \frac{15}{4}\left(-3e + \frac{23}{e}\right)$。

合成最终二次多项式：

$$
\hat{g}(t) = c_1 \cdot 1 + c_2 t + c_3\!\left(t^2 - \frac{1}{3}\right) = \frac{15}{4}\left(\frac{23}{e} - 3e\right)t^2 + \frac{3}{2}\left(e - \frac{5}{e}\right)t + \frac{3}{4}\left(5e - \frac{37}{e}\right)
$$

对比一下：如果当初错误地没减 $\frac{1}{3}$ 直接把 $1$ 当独立正交基，算出的常数项会是 $\frac{1}{e} \approx 0.368$，而真实最优常数项是 $\frac{3}{4}(5e - \frac{37}{e}) \approx -0.015$，差了整整一个量级！

**易错提醒**：看到 $te^t$ 很容易和第 1 讲做过的 $te^{-t^2}$ 串台误以为是奇函数；$e^{-t}$ 换符号后不等于 $e^t$，动笔前花两秒代个 $g(-t) = -te^{-t}$ 就能避坑。

</details>

**题 2（不完备子空间投影与均方误差——改编自 2026 春第 1 次作业压轴题）**：给定区间 $(-2\pi, 2\pi)$ 上的锯齿波信号：

$$
f(t) = \begin{cases} t + 2\pi, & -2\pi \le t < 0 \\ t, & 0 \le t < 2\pi \end{cases}
$$

现仅使用函数集 $\{1, \sin t, \sin 2t\}$ 在 $(-2\pi, 2\pi)$ 上基于最小均方误差准则近似 $f(t) \approx c_0 + c_1 \sin t + c_2 \sin 2t$。求系数 $c_0, c_1, c_2$ 以及此时的均方误差 $\overline{\varepsilon^2}$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：区间长度为 $T = 4\pi$，而 $\sin t, \sin 2t$ 的周期是 $2\pi$，在 $(-2\pi, 2\pi)$（整整两个周期）上，$\{1, \sin t, \sin 2t\}$ 严格两两正交！先算模方 $K_0 = 4\pi$，$K_1 = K_2 = 2\pi$，再注意 $f(t)$ 本身以 $2\pi$ 为周期重复两遍，积分可以合并成 $2\int_0^{2\pi}$ 省一半计算量。

**完整解答**：

**第一步：验证模方**。区间长度 $t_2 - t_1 = 4\pi$：

- $K_0 = \int_{-2\pi}^{2\pi} 1^2\,\mathrm{d}t = 4\pi$；
- $K_1 = \int_{-2\pi}^{2\pi} \sin^2 t\,\mathrm{d}t = 2\pi$，$K_2 = \int_{-2\pi}^{2\pi} \sin^2(2t)\,\mathrm{d}t = 2\pi$。

**第二步：利用重复性求系数**。观察定义式，令 $\tau = t + 2\pi$，则左半段 $[-2\pi, 0)$ 上的波形与右半段 $[0, 2\pi)$ 完全相同，且基函数 $1, \sin t, \sin 2t$ 也都以 $2\pi$ 为周期！因此 $(-2\pi, 2\pi)$ 上的内积恰好等于 $(0, 2\pi)$ 上内积的 $2$ 倍：

- $c_0 = \frac{1}{4\pi} \cdot 2\int_0^{2\pi} t\,\mathrm{d}t = \frac{1}{2\pi} \cdot \frac{(2\pi)^2}{2} = \pi$；
- 对正整数 $k \in \{1, 2\}$，分部积分 $\int_0^{2\pi} t\sin(kt)\,\mathrm{d}t = \left[-\frac{t\cos(kt)}{k} + \frac{\sin(kt)}{k^2}\right]_0^{2\pi} = -\frac{2\pi}{k}$，故：

$$
c_k = \frac{2 \times \left(-\frac{2\pi}{k}\right)}{2\pi} = -\frac{2}{k} \implies c_1 = -2, \quad c_2 = -1
$$

最佳近似式为 $\hat{f}(t) = \pi - 2\sin t - \sin(2t)$。

**第三步：求均方误差 $\overline{\varepsilon^2}$**：先算原信号总能量 $\int_{-2\pi}^{2\pi} f^2(t)\,\mathrm{d}t = 2\int_0^{2\pi} t^2\,\mathrm{d}t = 2 \times \frac{8\pi^3}{3} = \frac{16\pi^3}{3}$。代入均方误差速算公式：

$$
\overline{\varepsilon^2} = \frac{1}{4\pi} \left( \frac{16\pi^3}{3} - c_0^2 K_0 - c_1^2 K_1 - c_2^2 K_2 \right) = \frac{1}{4\pi} \left( \frac{16\pi^3}{3} - \pi^2 \cdot 4\pi - 4 \cdot 2\pi - 1 \cdot 2\pi \right) = \frac{\pi^2}{3} - \frac{5}{2}
$$

**易错提醒**：千万别把公式背死成“分母永远是 $\pi$”！这里的积分区间长 $4\pi$，所以 $K_0 = 4\pi$、$K_k = 2\pi$；每次动笔前花 5 秒钟算清当前区间的 $K_i$，永远不会错系数。

</details>
