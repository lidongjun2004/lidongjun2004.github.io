---
title: "第 6 讲：不定积分"
description: "厘清原函数存在边界与分段函数积分衔接，汇总必背积分公式表，精讲第一二类换元、分部积分“反对幂三指”与循环移项、有理分式裂项及三角有理式提速技巧。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

求导是一套机械化的顺水船：不管多复杂的初等函数，只要顺着四则和复合链式法则一层层往下剥，哪怕闭着眼也能算出导函数。可一旦掉转船头玩逆向工程——给你导函数 $f(x)$，让你把原来的函数 $F(x)$ 找回来（求不定积分），顺水船就变成了逆水行舟：$e^{-x^2}$ 和 $\frac{\sin x}{x}$ 长得如此简单，它们的原函数虽然客观存在，却根本写不出有限初等函数表达式！

所以在考场上做不定积分，靠的不是蛮力，而是**结构识别**：看一眼被积函数的骨架，判断它是该凑微分、该去根号、该分部降次，还是该裂项拆解。这一讲把概念禁区和五套标准积分技法全部摆到明面上。

## 原函数存在性与两个高频概念陷阱

设函数 $f(x)$ 定义在区间 $I$ 上。如果存在可导函数 $F(x)$，对一切 $x \in I$ 都有

$$
F'(x) = f(x) \quad (\text{或 } \mathrm{d}F(x) = f(x)\,\mathrm{d}x),
$$

就称 $F(x)$ 是 $f(x)$ 在区间 $I$ 上的一个**原函数**。由于在同一个连通区间 $I$ 上导数恒为零的函数必为常数（Lagrange 中值定理推论），一旦找到一个原函数 $F(x)$，$f(x)$ 在 $I$ 上的**全体原函数**就构成一族上下平移的曲线：

$$
\int f(x)\,\mathrm{d}x = F(x) + C \quad (C \text{ 为任意常数}).
$$

这里藏着三个在选择题和大题里反复收割分数的概念细节：

- **先导后积多常数 $C$，先积后导（或取微分）原样吐出**（2023 秋期末选 1 真题考点）：

$$
\left(\int f(x)\,\mathrm{d}x\right)' = f(x), \qquad \mathrm{d}\left(\int f(x)\,\mathrm{d}x\right) = f(x)\,\mathrm{d}x,
$$

$$
\int F'(x)\,\mathrm{d}x = F(x) + C, \qquad \int \mathrm{d}F(x) = F(x) + C.
$$

只要最外层最后一步动作是积分号 $\int$，尾巴上**必须带 $+ C$**！若已知 $f'(x) = g'(x)$，只能推出 $\int f'(x)\,\mathrm{d}x$ 与 $\int g'(x)\,\mathrm{d}x$ 代表同一族函数，而 $\mathrm{d}\int f'(x)\,\mathrm{d}x = f'(x)\,\mathrm{d}x = g'(x)\,\mathrm{d}x$ 才是精确无常数的等式。

- **什么函数有原函数？什么函数绝对没有原函数？**
  - **原函数存在定理**：闭区间/区间上的**连续函数必有原函数**（下一讲第 7 章会用变上限积分 $F(x) = \int_a^x f(t)\,\mathrm{d}t$ 直接把它造出来！）。
  - **不连续函数有原函数吗？看间断点类型！** 回想第 4 讲的 Darboux 定理：任何可导函数的导函数 $F'(x)$ **绝不可能有第一类间断点**！因此用反证法立得铁律：**凡是含有第一类间断点（可去间断点或跳跃间断点，如符号函数 $\operatorname{sgn} x$、取整函数 $[x]$）的函数，在包含该间断点的区间上一定不存在原函数**！（反过来，含第二类振荡间断点的函数却可能有原函数，比如第 4 讲算过的 $F(x) = x^2\sin\frac{1}{x}$ 在全轴可导，它的导函数 $f(x) = 2x\sin\frac{1}{x} - \cos\frac{1}{x}\ (x\neq 0),\ f(0)=0$ 在 $0$ 处虽振荡不连续，但明摆着有原函数 $F(x)$！）

- **分段连续函数求不定积分：分界点必须缝合连续！**
  例如 $f(x) = \begin{cases} 2x, & x \ge 1, \\ 2, & x < 1 \end{cases}$ 在 $x = 1$ 处连续，故在 $\mathbb{R}$ 上有原函数。但如果你写成 $F(x) = \begin{cases} x^2 + C_1, & x \ge 1, \\ 2x + C_2, & x < 1 \end{cases}$ 就撒手不管，错了！原函数在 $x = 1$ 处必须可导（首先必须连续），由左极限 $2 + C_2$ 等于右函数值 $1 + C_1$ 知 $C_1 = C_2 + 1$，只能留**一个自由常数** $C$：$F(x) = \begin{cases} x^2 + C, & x \ge 1, \\ 2x - 1 + C, & x < 1. \end{cases}$

## 全套扩展基本积分公式表（考前必背）

除了求导表直接倒过来的幂函数 $\int x^\alpha\,\mathrm{d}x = \frac{x^{\alpha+1}}{\alpha+1} + C\ (\alpha \neq -1)$（若指数带参数 $p$，务必分 $p = -1$ 出 $\ln|x|+C$ 与 $p \neq -1$ 讨论！）、指数和基本正余弦外，下面这 **10 个高频扩展公式**在考场上必须脱口而出：

- **四个正余切与正余割积分**：

$$
\int \tan x\,\mathrm{d}x = -\ln|\cos x| + C, \qquad \int \cot x\,\mathrm{d}x = \ln|\sin x| + C,
$$

$$
\int \sec x\,\mathrm{d}x = \ln|\sec x + \tan x| + C, \qquad \int \csc x\,\mathrm{d}x = \ln|\csc x - \cot x| + C = \ln\left|\tan\frac{x}{2}\right| + C.
$$

（万一考场上忘了 $\int \sec x\,\mathrm{d}x$ 怎么背？分子分母同乘 $\cos x$ 写成 $\int \frac{\cos x\,\mathrm{d}x}{\cos^2 x} = \int \frac{\mathrm{d}(\sin x)}{1 - \sin^2 x}$，套下面的平方差公式三秒复原：$\frac{1}{2}\ln\frac{1 + \sin x}{1 - \sin x} = \ln\frac{1 + \sin x}{|\cos x|} = \ln|\sec x + \tan x|$！）

- **六个二次分母与二次根式核心公式**（$a > 0$）：

$$
\int \frac{\mathrm{d}x}{a^2 + x^2} = \frac{1}{a}\arctan\frac{x}{a} + C, \qquad \int \frac{\mathrm{d}x}{x^2 - a^2} = \frac{1}{2a}\ln\left|\frac{x - a}{x + a}\right| + C,
$$

$$
\int \frac{\mathrm{d}x}{\sqrt{a^2 - x^2}} = \arcsin\frac{x}{a} + C, \qquad \int \frac{\mathrm{d}x}{\sqrt{x^2 \pm a^2}} = \ln\left|x + \sqrt{x^2 \pm a^2}\right| + C,
$$

$$
\int \sqrt{a^2 - x^2}\,\mathrm{d}x = \frac{x}{2}\sqrt{a^2 - x^2} + \frac{a^2}{2}\arcsin\frac{x}{a} + C.
$$

## 第一类换元（凑微分）与第二类换元（主动参数化）

### 第一类换元：盯住“内层函数与它导数的乘积”

凭借一阶微分形式不变性，只要被积式能整理成 $f(\varphi(x))\varphi'(x)\,\mathrm{d}x$，就把 $\varphi'(x)\,\mathrm{d}x$ 收进微分号里变成 $f(\varphi(x))\,\mathrm{d}\varphi(x)$，把 $\varphi(x)$ 整体看成一个新字母套基本公式！平时做题培养对下面这几组“凑微分信号灯”的肌肉记忆：

- 见到 $\frac{1}{x}\,\mathrm{d}x \implies \mathrm{d}(\ln|x|)$；见到 $\frac{1}{\sqrt{x}}\,\mathrm{d}x \implies 2\,\mathrm{d}(\sqrt{x})$；
- 见到 $x\,\mathrm{d}x$ 配 $x^2 \pm a^2$ 或 $e^{x^2} \implies \frac{1}{2}\,\mathrm{d}(x^2 \pm a^2)$；
- 见到 $\frac{1}{1 + x^2}\,\mathrm{d}x \implies \mathrm{d}(\arctan x)$；见到 $\frac{1}{\sqrt{1 - x^2}}\,\mathrm{d}x \implies \mathrm{d}(\arcsin x)$；
- 见到 $\sec^2 x\,\mathrm{d}x \implies \mathrm{d}(\tan x)$；见到 $\sin x\,\mathrm{d}x \implies -\mathrm{d}(\cos x)$。

看 2023 秋期末真题二(3)：求 $\int \frac{\arcsin\sqrt{x}}{\sqrt{x(1 - x)}}\,\mathrm{d}x$。一看到分母里有 $\sqrt{x}$，立刻把 $\frac{\mathrm{d}x}{\sqrt{x}} = 2\,\mathrm{d}(\sqrt{x})$ 凑出来（令 $t = \sqrt{x}$）：原式变成 $2\int \frac{\arcsin t}{\sqrt{1 - t^2}}\,\mathrm{d}t = 2\int \arcsin t\,\mathrm{d}(\arcsin t) = (\arcsin\sqrt{x})^2 + C$，两步收工！

### 第二类换元：去根号的三大配方与回代纪律

当凑不出内层导数、尤其是分母或分子被二次根式、高次根式卡住时，我们反过来主动设 $x = \varphi(t)$（要求 $\varphi(t)$ 单调可导且 $\varphi'(t) \neq 0$，以便积分算完后能用反函数 $t = \varphi^{-1}(x)$ **唯一回代**！）：

- **简单根式整体换元**：见到 $\sqrt[n]{ax + b}$、$\sqrt{\frac{ax+b}{cx+d}}$ 或 $e^{\sqrt{x}}$，直接**令整个根式等于 $t$**，反解出 $x = \varphi(t)$ 再求 $\mathrm{d}x = \varphi'(t)\,\mathrm{d}t$！如果同时出现 $\sqrt{x}$ 和 $\sqrt[3]{x}$，取根指数最小公倍数令 $x = t^6$，所有分数次幂瞬间全变整数次幂。
- **二次根式的三大三角代换**（利用 $\cos^2 t = 1 - \sin^2 t$、$\sec^2 t = 1 + \tan^2 t$、$\tan^2 t = \sec^2 t - 1$ 脱掉根号）：
  - 含 $\sqrt{a^2 - x^2}$：令 **$x = a\sin t,\ t \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$**，此时 $\cos t > 0$，根式直接脱为 $a\cos t$，$\mathrm{d}x = a\cos t\,\mathrm{d}t$；
  - 含 $\sqrt{a^2 + x^2}$：令 **$x = a\tan t,\ t \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$**，此时 $\sec t > 0$，根式脱为 $a\sec t$，$\mathrm{d}x = a\sec^2 t\,\mathrm{d}t$；
  - 含 $\sqrt{x^2 - a^2}$：当 $x > a$ 时令 **$x = a\sec t,\ t \in \left(0, \frac{\pi}{2}\right)$**，根式脱为 $a\tan t$（若 $x < -a$，不要在钝角区间纠结正负号，直接先令 $x = -u\ (u > a)$ 套正半轴结果即可！）。
- **倒代换 $x = \frac{1}{t}$**：当分母里有高次 $x^m$ 乘根式，如 $\int \frac{\mathrm{d}x}{x^2\sqrt{x^2 + a^2}}$，令 $x = \frac{1}{t}$（注意 $\sqrt{\frac{1}{t^2} + a^2} = \frac{\sqrt{1 + a^2 t^2}}{|t|} = \operatorname{sgn}(x)\frac{\sqrt{1 + a^2 t^2}}{t}$ 带符号函数！），一步变成基本凑微分。

**回代原变量 $x$ 的辅助直角三角形法**：三角代换算出含 $\sin t, \cos t, \tan t$ 的结果后，画一个锐角为 $t$ 的直角三角形——例如由 $\sin t = \frac{x}{a}$ 标出对边 $x$、斜边 $a$，由勾股定理标出邻边 $\sqrt{a^2 - x^2}$，看着图一秒就能写出 $\cos t = \frac{\sqrt{a^2 - x^2}}{a}$、$\tan t = \frac{x}{\sqrt{a^2 - x^2}}$，永不出错！

## 分部积分法：“反对幂三指”与循环移项

当被积函数是**两类不同血统的函数相乘**（如 $x e^x, x^2 \cos x, x \ln x, e^x \sin x$），换元法无计可施，就轮到乘积求导公式的逆运算——**分部积分法**出场：

$$
\int u\,\mathrm{d}v = uv - \int v\,\mathrm{d}u.
$$

成败全在第一步：**谁留下来当 $u$（待会儿求导 $\mathrm{d}u$），谁塞进微分号凑成 $\mathrm{d}v$（先积出 $v$）？** 死记口诀不如懂它的底层道理——我们的唯一目标是让右边新积分 $\int v\,\mathrm{d}u$ 比原来好算：

> **选 $u$ 优先级口诀：“反、对、幂、三、指”**（排在前面的留作 $u$ 求导，排在后面的凑进 $\mathrm{d}v$ 积分！）

为什么是这个顺序？

- **反**（反三角函数 $\arcsin x, \arctan x$）与 **对**（对数函数 $\ln x$）：它们没法直接积分，但**一旦求导立刻褪去超越函数外壳，变成纯粹的代数分式** $\frac{1}{\sqrt{1-x^2}}, \frac{1}{1+x^2}, \frac{1}{x}$！所以它们只要出现，雷打不动留作 $u$！（哪怕只有孤零零一个 $\int \ln x\,\mathrm{d}x$ 或 $\int \arctan x\,\mathrm{d}x$，也是“无中生有”把 $1 \cdot \mathrm{d}x$ 当成 $\mathrm{d}v$ 积出 $x$，把 $\ln x$ 或 $\arctan x$ 当成 $u$ 求导！）
- **幂**（多项式 $x^n$）：每求一次导次数就降一阶，分部 $n$ 次彻底化为常数 $1$；
- **三**（$\sin x, \cos x$）与 **指**（$e^{ax}$）：无论积分还是求导都只是原地打转，最适合塞进 $\mathrm{d}v$ 当苦力。

如果是末尾两家“**三 $\times$ 指**”狭路相逢（如 $\int e^{ax}\cos bx\,\mathrm{d}x$）怎么办？随便选谁当 $u$ 都行（但**第二次分部必须坚持选同一类函数当 $u$**，否则会把第一步原路退回去变成 $0 = 0$！），连做两次分部积分后，右边会重新冒出原积分 $I$ 的倍数，把含 $I$ 的项移到等号左边解一元一次方程（最后补 $+C$）即可！

还有一类北航期末极爱考的**分式乘指数对消型**（如 2022 秋期末真题一(1)：求 $\int \frac{x e^x}{(x + 1)^2}\,\mathrm{d}x$）：看到分母是 $(x + 1)^2$，千万别把 $e^x\,\mathrm{d}x$ 凑进去（那样分母越求导越高阶！），反向思维把 **$\frac{1}{(x + 1)^2}\,\mathrm{d}x = -\mathrm{d}\left(\frac{1}{x + 1}\right)$** 凑进 $\mathrm{d}v$，留 $u = x e^x$！看奇迹发生：

$$
\int \frac{x e^x}{(x + 1)^2}\,\mathrm{d}x = -\int x e^x\,\mathrm{d}\left(\frac{1}{x + 1}\right) = -\frac{x e^x}{x + 1} + \int \frac{(x + 1)e^x}{x + 1}\,\mathrm{d}x = -\frac{x e^x}{x + 1} + e^x + C = \frac{e^x}{x + 1} + C.
$$

## 有理分式裂项与三角有理式提速路线

### 有理函数 $\frac{P(x)}{Q(x)}$ 四步标准拆解

1. **假分式先长除**：只要分子次数 $\deg P \ge \deg Q$，必须先做多项式带余除法（或添项减项）拆成“多项式 + 真分式”；
2. **分母实因式分解**：在实数域内任何多项式都能分解为一次因式 $(x - a)^k$ 与判别式 $\Delta < 0$ 的不可约二次因式 $(x^2 + px + q)^m$ 的乘积；
3. **设部分分式待定系数**：$(x - a)^k$ 对应 $k$ 项之和 $\frac{A_1}{x - a} + \cdots + \frac{A_k}{(x - a)^k}$；$(x^2 + px + q)^m$ 对应 $m$ 项之和 $\frac{B_1 x + C_1}{x^2 + px + q} + \cdots + \frac{B_m x + C_m}{(x^2 + px + q)^m}$。（**考场提速秘籍——遮盖留数法**：对于单重一次因子 $\frac{A}{x - a}$，直接在原真分式里用手遮住因子 $(x - a)$，把 $x = a$ 代入剩下的部分，一秒心算出 $A$！）
4. **不可约二次项的积分拆法**：对于 $\int \frac{Bx + C}{x^2 + px + q}\,\mathrm{d}x$，先把分子强行配成**分母导数 $(2x + p)$ 的倍数加常数**：$Bx + C = \frac{B}{2}(2x + p) + \left(C - \frac{Bp}{2}\right)$。前半部分 $\int \frac{\mathrm{d}(x^2+px+q)}{x^2+px+q}$ 直接出 $\ln(x^2 + px + q)$；后半部分把分母配方成 $(x + \frac{p}{2})^2 + a^2$ 直接套 $\frac{1}{a}\arctan$！

### 三角有理式 $R(\sin x, \cos x)$：先看对称性，保底再用万能公式

虽然**万能代换 $t = \tan\frac{x}{2}$**（此时 $\sin x = \frac{2t}{1 + t^2},\ \cos x = \frac{1 - t^2}{1 + t^2},\ \mathrm{d}x = \frac{2\,\mathrm{d}t}{1 + t^2}$）理论上能把任何三角有理式变成 $t$ 的有理分式，但往往会把次数翻倍。落笔前先按下面三条捷径筛一遍，十题有八题能省去大半计算量：

- **对 $\sin x$ 呈奇性**（即 $R(-\sin x, \cos x) = -R(\sin x, \cos x)$，例如含 $\sin^3 x$）：抽出一个 $\sin x\,\mathrm{d}x = -\mathrm{d}(\cos x)$，其余偶次 $\sin^2 x$ 全换成 $1 - \cos^2 x$，令 **$u = \cos x$**；
- **对 $\cos x$ 呈奇性**（即 $R(\sin x, -\cos x) = -R(\sin x, \cos x)$）：抽出一个 $\cos x\,\mathrm{d}x = \mathrm{d}(\sin x)$，令 **$u = \sin x$**；
- **对 $(\sin x, \cos x)$ 同时取负不变**（即 $R(-\sin x, -\cos x) = R(\sin x, \cos x)$，最典型如 2022 秋期末真题 $\int \frac{\mathrm{d}x}{\sin^2 x + 3\cos^2 x}$）：分子分母同除以 $\cos^2 x$，利用 $\frac{\mathrm{d}x}{\cos^2 x} = \sec^2 x\,\mathrm{d}x = \mathrm{d}(\tan x)$ 及 $\sec^2 x = 1 + \tan^2 x$，直接令 **$t = \tan x$**！上面那题一秒变成 $\int \frac{\mathrm{d}(\tan x)}{\tan^2 x + 3} = \frac{1}{\sqrt{3}}\arctan\left(\frac{\tan x}{\sqrt{3}}\right) + C$！

**思考与小练 1**（2021 秋期末选 2 & 2024 秋期末二(2) 真题组合）：

1. 设 $f'(\sin x) = \cot^2 x$，求 $f(x)$；
2. 计算不定积分 $\int \frac{\sqrt{x + 1}}{x}\,\mathrm{d}x$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第 1 题注意题目给的是 **$f'(\cdot)$** 而不是 $f(\cdot)$！先用变量替换 $t = \sin x$ 把 $\cot^2 x = \frac{1 - \sin^2 x}{\sin^2 x}$ 改写成 $f'(t)$，再对 $t$ 求一次不定积分才得到 $f(t)$！第 2 题是标准的单根式换元：令 $t = \sqrt{x + 1}$，无理式立刻变成纯有理分式。

**完整解答**：

**（1）** 将 $\cot^2 x$ 用 $\sin x$ 表示：$\cot^2 x = \frac{1 - \sin^2 x}{\sin^2 x} = \frac{1}{\sin^2 x} - 1$。令 $t = \sin x\ (0 < |t| \le 1)$，得导函数

$$
f'(t) = \frac{1}{t^2} - 1.
$$

在连通区间上对 $t$ 求不定积分，并将字母换写为 $x$：

$$
f(x) = \int \left(\frac{1}{x^2} - 1\right)\mathrm{d}x = -\frac{1}{x} - x + C.
$$

**（2）** 令 $t = \sqrt{x + 1}\ (t \ge 0,\ t \neq 1)$，则 $x = t^2 - 1$，$\mathrm{d}x = 2t\,\mathrm{d}t$。代入原积分并做假分式拆项：

$$
\int \frac{\sqrt{x + 1}}{x}\,\mathrm{d}x = \int \frac{t}{t^2 - 1} \cdot 2t\,\mathrm{d}t = 2\int \frac{(t^2 - 1) + 1}{t^2 - 1}\,\mathrm{d}t = 2\int \left(1 + \frac{1}{t^2 - 1}\right)\mathrm{d}t.
$$

套基本公式 $\int \frac{\mathrm{d}t}{t^2 - 1} = \frac{1}{2}\ln\left|\frac{t - 1}{t + 1}\right| + C$，并将 $t = \sqrt{x + 1}$ 回代，得

$$
\int \frac{\sqrt{x + 1}}{x}\,\mathrm{d}x = 2t + \ln\left|\frac{t - 1}{t + 1}\right| + C = 2\sqrt{x + 1} + \ln\left|\frac{\sqrt{x + 1} - 1}{\sqrt{x + 1} + 1}\right| + C.
$$

**易错提醒**：做完任何一道不定积分大题，强烈建议花 15 秒钟把你的答案求一次导验算是否等于原被积函数！特别是第 2 题换元算完 $2t + \ln|\dots| + C$ 后，千万别忘了最后一步把 $t = \sqrt{x + 1}$ **换回原变量 $x$**！

</details>

**思考与小练 2**（有理分式 + 分部积分综合实战）：计算下列两个不定积分：

1. $\int \frac{x + 2}{(x - 1)(x^2 + x + 1)}\,\mathrm{d}x$；
2. $\int e^{\sqrt{x}}\,\mathrm{d}x$（2021 秋期末真题二(1)）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第 1 题分母由一次因子 $(x - 1)$ 和不可约二次因子 $(x^2 + x + 1)$（判别式 $\Delta = 1 - 4 = -3 < 0$）组成，先用遮盖法一秒算出 $\frac{A}{x - 1}$ 的系数 $A$，再通分比对二次项与常数项定出 $B, C$，最后把二次分式拆成“分母导数 $2x + 1$ 的倍数 + 常数”。第 2 题先令 $t = \sqrt{x}$ 脱掉指数上的根号，再用一次“幂 $\times$ 指”分部积分秒杀。

**完整解答**：

**（1）** 设部分分式分解为

$$
\frac{x + 2}{(x - 1)(x^2 + x + 1)} = \frac{A}{x - 1} + \frac{Bx + C}{x^2 + x + 1}.
$$

遮住左边 $(x - 1)$ 代入 $x = 1$，得 $A = \frac{1 + 2}{1 + 1 + 1} = 1$。去分母得 $x + 2 = (x^2 + x + 1) + (Bx + C)(x - 1)$：比较 $x^2$ 系数得 $1 + B = 0 \implies B = -1$；代 $x = 0$ 得 $2 = 1 - C \implies C = -1$。于是被积函数拆为

$$
\frac{1}{x - 1} - \frac{x + 1}{x^2 + x + 1} = \frac{1}{x - 1} - \frac{\frac{1}{2}(2x + 1) + \frac{1}{2}}{x^2 + x + 1}.
$$

注意到 $x^2 + x + 1 = \left(x + \frac{1}{2}\right)^2 + \left(\frac{\sqrt{3}}{2}\right)^2 > 0$，逐项积分得

$$
\text{原积分} = \ln|x - 1| - \frac{1}{2}\ln(x^2 + x + 1) - \frac{1}{2} \cdot \frac{2}{\sqrt{3}}\arctan\frac{x + \frac{1}{2}}{\frac{\sqrt{3}}{2}} + C = \ln\frac{|x - 1|}{\sqrt{x^2 + x + 1}} - \frac{1}{\sqrt{3}}\arctan\frac{2x + 1}{\sqrt{3}} + C.
$$

**（2）** 令 $t = \sqrt{x}\ (t \ge 0)$，则 $x = t^2,\ \mathrm{d}x = 2t\,\mathrm{d}t$。代入并用分部积分法（选幂函数 $u = 2t$，指数 $\mathrm{d}v = e^t\,\mathrm{d}t = \mathrm{d}(e^t)$）：

$$
\int e^{\sqrt{x}}\,\mathrm{d}x = \int 2t e^t\,\mathrm{d}t = 2\int t\,\mathrm{d}(e^t) = 2t e^t - 2\int e^t\,\mathrm{d}t = 2(t - 1)e^t + C = 2(\sqrt{x} - 1)e^{\sqrt{x}} + C.
$$

**易错提醒**：在第 1 题算 $\int \frac{\mathrm{d}x}{(x + \frac{1}{2})^2 + (\frac{\sqrt{3}}{2})^2}$ 套 $\frac{1}{a}\arctan\frac{u}{a}$ 时，最容易漏掉前面的系数 **$\frac{1}{a} = \frac{2}{\sqrt{3}}$**！写完立刻对 $-\frac{1}{\sqrt{3}}\arctan\frac{2x+1}{\sqrt{3}}$ 口算求导检查分子的 $2$ 和 $\sqrt{3}$ 有没有刚好抵消回 $-\frac{1}{2}$。

</details>

**思考与小练 3**（2021 秋期末真题二(3) 导数逆推原函数巧题）：设二阶可导函数满足 $f''(x) = a f^2(x)g(x)$，$g''(x) = b g^2(x)f(x)$，其中常数 $a \neq b$。证明：

$$
\int f^2(x)g^2(x)\,\mathrm{d}x = \frac{f'(x)g(x) - f(x)g'(x)}{a - b} + C.
$$

（提示：要证明 $\int h(x)\,\mathrm{d}x = H(x) + C$，直接对右边的候选原函数 $H(x)$ 求导验证 $H'(x) = h(x)$ 就是最快的降维打击！顺便观察 $f'' g - f g''$ 的对称结构。）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：即使题目没直接把右边的答案拍在你脸上（比如让你自己求 $\int f^2 g^2\,\mathrm{d}x$），看到已知条件里一边是 $f'' = a f^2 g$（缺一个 $g$ 凑齐 $f^2 g^2$！），另一边是 $g'' = b g^2 f$（缺一个 $f$ 凑齐 $f^2 g^2$！），第一式乘 $g$ 减第二式乘 $f$，左边是 $f'' g - f g''$——这不正是二阶线性方程 Wronski 行列式 $[f' g - f g']'$ 的导数（中间的 $f' g' - f' g'$ 刚好对消）吗！

**完整解答**：考察函数 $H(x) = \frac{f'(x)g(x) - f(x)g'(x)}{a - b}$（因 $a \neq b$，分母非零）。在区间上对 $H(x)$ 求导：

$$
H'(x) = \frac{[f''(x)g(x) + f'(x)g'(x)] - [f'(x)g'(x) + f(x)g''(x)]}{a - b} = \frac{f''(x)g(x) - f(x)g''(x)}{a - b}.
$$

将题设 $f''(x) = a f^2(x)g(x)$ 与 $g''(x) = b g^2(x)f(x)$ 代入分子：

$$
H'(x) = \frac{a f^2(x)g^2(x) - b f^2(x)g^2(x)}{a - b} = \frac{(a - b)f^2(x)g^2(x)}{a - b} = f^2(x)g^2(x).
$$

由不定积分的定义知 $H(x)$ 是 $f^2(x)g^2(x)$ 的一个原函数，故

$$
\int f^2(x)g^2(x)\,\mathrm{d}x = \frac{f'(x)g(x) - f(x)g'(x)}{a - b} + C.
$$

**易错提醒**：记住配对恒等式 $(f' g - f g')' = f'' g - f g''$！期末考试的定积分分部积分题（比如 2024 秋期末选 1：计算 $\int_0^\pi [f(x) + f''(x)]\sin x\,\mathrm{d}x$，其中 $(\sin x)'' = -\sin x$，故 $[f'(x)\sin x - f(x)\cos x]' = f''(x)\sin x + f(x)\sin x$！）直接套这个恒等式五秒钟就能口算出来。

</details>
