---
title: "第 3 讲：一阶线性、Bernoulli 与 Riccati 方程"
description: "用常数变易法与积分因子打通一阶线性方程，掌握 x 与 y 互换、Bernoulli 幂代换以及已知一特解的 Riccati 方程线性化。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

在上一讲的盐水混合池改造题里，我们遇到了方程 $x'(t) + \frac{1}{50 + t}x(t) = 0.8$。它既不能直接分离变量（因为右端一旦非零，$x$ 和 $t$ 就拆不开乘积），也不是齐次型方程。这类未知函数及其一阶导数都只以一次幂登场的方程，就是应用最广的**一阶线性微分方程**。

对付它，我从不死背那串长长的双层积分通解公式，而是掌握**积分因子凑导数**与**常数变易法**这两把钥匙——不仅现场推公式只需十秒，而且后面学高阶线性方程、线性方程组乃至 Bernoulli 与 Riccati 非线性方程，底层全都是同一套动作。

## 一阶线性微分方程的双重视角

一阶线性方程的标准形式写为

$$
\frac{\mathrm{d}y}{\mathrm{d}x} + p(x)y = q(x)
$$

（注意北航教材也常写成 $y' = P(x)y + Q(x)$，套公式前务必看清 $p(x)y$ 在等号左边还是右边，差一个正负号全盘皆输！以下统一按左端 $+p(x)y$ 推导。）假设 $p(x), q(x)$ 在区间 $I$ 上连续。

### 视角一：积分因子法（逆向拼装乘积导数）

观察左端 $y' + p(x)y$：它长得非常像乘积求导公式 $(\mu y)' = \mu y' + \mu' y$！唯一的障碍是 $y'$ 前面系数是 $1$，$y$ 前面是 $p(x)$，两者还对不上。

那我们就主动给方程两边同乘一个待定的正函数 $\mu(x) > 0$：

$$
\mu(x)y' + \mu(x)p(x)y = \mu(x)q(x)
$$

要想让左端严丝合缝变成 $(\mu(x)y)' = \mu(x)y' + \mu'(x)y$，只需挑一个满足 $\mu'(x) = \mu(x)p(x)$ 的乘子即可！这是最简单的可分离变量方程，我们只需要挑**一个**最简洁的非零特解（不用加任意常数）：

$$
\frac{\mu'(x)}{\mu(x)} = p(x) \implies \mu(x) = \mathrm{e}^{\int p(x)\,\mathrm{d}x}
$$

这个乘子 $\mu(x)$ 就叫**积分因子**。乘上它之后，原方程脱胎换骨为一步可积的全导数等式：

$$
\frac{\mathrm{d}}{\mathrm{d}x}\left(y\,\mathrm{e}^{\int p(x)\,\mathrm{d}x}\right) = q(x)\,\mathrm{e}^{\int p(x)\,\mathrm{d}x}
$$

两边对 $x$ 积分再把指数除过去，通解水到渠成：

$$
y(x) = \mathrm{e}^{-\int p(x)\,\mathrm{d}x}\left(C + \int q(x)\,\mathrm{e}^{\int p(x)\,\mathrm{d}x}\,\mathrm{d}x\right) \quad (C \in \mathbb{R})
$$

其中两个 $\int p(x)\,\mathrm{d}x$ 必须取**同一个**原函数。**注意**：积分因子 $\mathrm{e}^{\int p(x)\,\mathrm{d}x}$ 恒大于零，除法全程无零点，而且括号里的常数 $C$ 可以取遍全体实数 $\mathbb{R}$，因此**一阶线性方程的通解就是它在连续区间 $I$ 上的全部解，绝无漏解或奇解**！

### 视角二：常数变易法（Lagrange 方法）

另一条同样直觉极强的路线分两步走：

1. **先关掉外力解齐次方程**：令 $q(x) \equiv 0$，齐次方程 $y' + p(x)y = 0$ 分离变量立刻得出全部齐次解 $y_h = C \mathrm{e}^{-\int p(x)\,\mathrm{d}x}$。
2. **让常数“动起来”吸收外力**：加上外力 $q(x)$ 后，$C$ 保持不变肯定满足不了方程，我们干脆把常数 $C$ 升级为待定函数 $C(x)$，设非齐次解为

   $$
   y(x) = C(x)\mathrm{e}^{-\int p(x)\,\mathrm{d}x}
   $$

   求导代入原方程左端，奇迹发生了——含 $C(x)$ 未求导的两项天生一正一负自动抵消：

   $$
   \Bigl[C'(x)\mathrm{e}^{-\int p\,\mathrm{d}x} - C(x)p(x)\mathrm{e}^{-\int p\,\mathrm{d}x}\Bigr] + p(x)C(x)\mathrm{e}^{-\int p\,\mathrm{d}x} = q(x) \implies C'(x)\mathrm{e}^{-\int p(x)\,\mathrm{d}x} = q(x)
   $$

   积分得出 $C(x) = \int q(x)\mathrm{e}^{\int p(x)\,\mathrm{d}x}\,\mathrm{d}x + C$，代回就拿到一模一样的通解公式！记住“齐次部分必自动抵消”这个特征，计算时如果 $C(x)$ 没有消掉，100% 是前面的齐次解求错了！

### 定积分初值公式与解的解空间结构

如果题目给了初值条件 $y(x_0) = y_0$，或者原函数积不出初等表达式（比如含 $\mathrm{e}^{x^2}$ 或抽象多项式 $q(x)$），强烈建议改用**变上限积分形式**：

$$
y(x) = \mathrm{e}^{-\int_{x_0}^x p(s)\,\mathrm{d}s}\left(y_0 + \int_{x_0}^x q(t)\,\mathrm{e}^{\int_{x_0}^t p(s)\,\mathrm{d}s}\,\mathrm{d}t\right)
$$

同时观察通解结构 $y(x) = C\mathrm{e}^{-\int p\,\mathrm{d}x} + y_p(x)$：**非齐次通解 $=$ 对应齐次通解 $+$ 任意一个非齐次特解**。由此立刻推出一个北航小测考过的漂亮等价命题：线性非齐次初值问题 $y' + p(x)y = q(x),\ y(x_0) = y_0$ 解唯一，当且仅当对应齐次初值问题 $z' + p(x)z = 0,\ z(x_0) = 0$ 只有零解 $z(x) \equiv 0$（只需作两解之差 $z = y_1 - y_2$ 即可双向互推）。

我们看一道把通解结构与无穷极限结合的北航 2025 春小测 1 填空压轴题：设 $y = y(x)$ 是方程 $y' + y = q(x)$ 的任意解，其中 $q(x)$ 是 $n$ 次多项式，求极限

$$
\lim_{x \to -\infty} \mathrm{e}^{2x} y(x)
$$

很多同学一看到未知 $n$ 次多项式就慌了，其实根本不用把积分彻底算完！给方程乘积分因子 $\mathrm{e}^x$ 得 $(\mathrm{e}^x y)' = \mathrm{e}^x q(x)$。连续做 $n$ 次分部积分可知 $\int \mathrm{e}^x q(x)\,\mathrm{d}x = \mathrm{e}^x Q_n(x) + C$，其中 $Q_n(x) = q(x) - q'(x) + q''(x) - \cdots + (-1)^n q^{(n)}(x)$ 仍然是一个 $n$ 次多项式！于是任意解必形如

$$
y(x) = C \mathrm{e}^{-x} + Q_n(x)
$$

两边同乘 $\mathrm{e}^{2x}$：

$$
\mathrm{e}^{2x} y(x) = C \mathrm{e}^x + \mathrm{e}^{2x} Q_n(x)
$$

当 $x \to -\infty$ 时，$\mathrm{e}^x \to 0$，且指数衰减 $\mathrm{e}^{2x}$ 压倒任意次多项式 $Q_n(x)$，使 $\mathrm{e}^{2x} Q_n(x) \to 0$！不管初值常数 $C$ 是多少、多项式次数 $n$ 多高，极限恒等于 **$0$**！

### 别被惯性绑架：$x, y$ 角色互换变一阶线性

考场上有一类高频伪装题，比如 2007 期末真题：

$$
\frac{\mathrm{d}y}{\mathrm{d}x} = \frac{y^3}{x y^2 - 1}
$$

如果你死磕 $y(x)$，右端分母是 $x y^2 - 1$，既不分离、又不齐次、对 $y$ 更是三次非线性，寸步难行。但只要看一眼：**整个式子里 $x$ 只出现了一次，而且是一次幂！**

果断调转视角，先检查 $y = 0$（代入原式左边 $0$，右边 $0/(-1) = 0$，故 **$y \equiv 0$ 是解**）；当 $y \ne 0$ 时，把导数翻个身，将 $x$ 视为自变量 $y$ 的未知函数 $x(y)$：

$$
\frac{\mathrm{d}x}{\mathrm{d}y} = \frac{x y^2 - 1}{y^3} = \frac{1}{y}x - \frac{1}{y^3} \iff \frac{\mathrm{d}x}{\mathrm{d}y} - \frac{1}{y}x = -\frac{1}{y^3}
$$

这不就是关于 $x(y)$ 最标准的一阶线性方程吗！积分因子为 $\mu(y) = \mathrm{e}^{\int -\frac{1}{y}\,\mathrm{d}y} = \frac{1}{y}$，乘上去得

$$
\frac{\mathrm{d}}{\mathrm{d}y}\left(\frac{x}{y}\right) = -\frac{1}{y^4} \implies \frac{x}{y} = \frac{1}{3y^3} + C \implies x = C y + \frac{1}{3y^2}
$$

最后补上刚才分离出的常值解 $y \equiv 0$，一分钟干净利落搞定！记住这条实战经验：**一阶方程对 $y$ 解不动时，永远花三秒钟扫一眼 $x$ 是不是一次的**。

**思考与小练 1**：求方程 $(y^2 - 6x)\,\mathrm{d}y + 2y\,\mathrm{d}x = 0$ 满足初值条件 $y(1) = 2$ 的特解。（提示：写成 $\frac{\mathrm{d}x}{\mathrm{d}y}$ 标准一阶线性形式，先配积分因子再代初值。）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：方程含 $y^2$ 对 $y$ 非线性，但 $x$ 仅以一次幂出现。由于初值 $y(1) = 2 \ne 0$，我们在 $y > 0$ 邻域内把 $x$ 看作 $y$ 的函数求解。

**完整解答**：

1. **化为关于 $x(y)$ 的一阶线性标准形**：当 $y \ne 0$ 时，两边同除以 $2y\,\mathrm{d}y$ 并移项：

   $$
   \frac{\mathrm{d}x}{\mathrm{d}y} - \frac{3}{y}x = -\frac{1}{2}y
   $$

   （顺带一提，若求全部解，$y \equiv 0$ 代入微分形式得 $0 = 0$，也是一条水平解；本题求过 $(1, 2)$ 的特解，在 $y > 0$ 分支操作。）
2. **乘积分因子积分**：这里 $p(y) = -\frac{3}{y}$，取积分因子 $\mu(y) = \mathrm{e}^{\int -\frac{3}{y}\,\mathrm{d}y} = y^{-3}$。两边同乘 $y^{-3}$ 得

   $$
   \frac{\mathrm{d}}{\mathrm{d}y}\left(x y^{-3}\right) = -\frac{1}{2}y^{-2}
   $$

   对 $y$ 积分得

   $$
   x y^{-3} = \frac{1}{2}y^{-1} + C \implies x = \frac{1}{2}y^2 + C y^3
   $$

3. **代入初值**：将 $x = 1, y = 2$ 代入得 $1 = \frac{1}{2}\times 4 + 8C \implies 8C = -1 \implies C = -\frac{1}{8}$。故所求特解为

   $$
   x = \frac{1}{2}y^2 - \frac{1}{8}y^3 \quad (\text{或 } 8x = 4y^2 - y^3)
   $$

**易错提醒**：整理标准形 $\frac{\mathrm{d}x}{\mathrm{d}y} + p(y)x = q(y)$ 时，一定要把 $\frac{\mathrm{d}x}{\mathrm{d}y}$ 前的系数化为 $1$！若忘了除以 $2y$ 就直接拿 $-6$ 去算积分因子，求导就会彻底错位。

</details>

## Bernoulli 方程：幂次换元拉回线性轨道

如果一阶线性方程右端多了未知函数的幂因子 $y^n$：

$$
\frac{\mathrm{d}y}{\mathrm{d}x} + p(x)y = q(x)y^n \quad (n \ne 0, 1)
$$

就称为 **Bernoulli（伯努利）方程**（这里指数 $n$ 可以是任意不等于 $0, 1$ 的实数，包括负数和分数；当 $n = 0, 1$ 时它本身就是一阶线性方程）。

### 代换 $z = y^{1-n}$ 是怎么自然长出来的？

不用硬背 $1 - n$ 还是 $n - 1$！只要盯住右端讨厌的非线性因子 $y^n$：当 $y \ne 0$ 时，把方程两边直接除以 $y^n$，先把右端清成纯 $x$ 函数：

$$
y^{-n}\frac{\mathrm{d}y}{\mathrm{d}x} + p(x)y^{1-n} = q(x)
$$

现在低头看左边两项：第二项出现了幂函数 $y^{1-n}$，而第一项的 $y^{-n} y'$ 跟 $(y^{1-n})' = (1 - n)y^{-n}y'$ **只差一个常数倍 $(1 - n)$**！换元变量已经自己跳到纸面上了：令

$$
z(x) = y^{1-n}
$$

则 $\frac{\mathrm{d}z}{\mathrm{d}x} = (1 - n)y^{-n}\frac{\mathrm{d}y}{\mathrm{d}x}$，给上面等式两边同乘 $(1 - n)$，立刻化为关于 $z(x)$ 的标准一阶线性方程：

$$
\frac{\mathrm{d}z}{\mathrm{d}x} + (1 - n)p(x)z = (1 - n)q(x)
$$

同样别忘了除法前的零点检查：**当 $n > 0$ 时，$y \equiv 0$ 必是原方程的特解**（当 $n < 0$ 时，$y = 0$ 不在原方程定义域内，自然不是解）。

看北航 2018 秋期末真题：求解 $y' = x y + \frac{x}{y}\mathrm{e}^{x^2}$。这里 $n = -1 < 0$（定义域 $y \ne 0$），甚至不用记标准步骤，两边直接乘 $2y$：

$$
2y y' - 2x y^2 = 2x \mathrm{e}^{x^2}
$$

令 $z = y^2$，则 $z' = 2y y'$，方程变为 $z' - 2x z = 2x \mathrm{e}^{x^2}$。乘积分因子 $\mu(x) = \mathrm{e}^{\int -2x\,\mathrm{d}x} = \mathrm{e}^{-x^2}$：

$$
\bigl(z\,\mathrm{e}^{-x^2}\bigr)' = 2x \implies z\,\mathrm{e}^{-x^2} = x^2 + C \implies y^2 = \mathrm{e}^{x^2}(x^2 + C)
$$

全程行云流水，连公式都不用翻。

**思考与小练 2**：求北航 2018 九系期末填空题 $y' = y\tan x - y^2\cos x$ 的通解。（提示：移项识别 $n = 2$ 的 Bernoulli 方程，先记下 $y \equiv 0$，再除以 $y^2$ 令 $z = y^{-1}$。）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：将方程写为 $y' - (\tan x)y = -(\cos x)y^2$，这是 $n = 2$ 的 Bernoulli 方程，定义区间为 $\cos x \ne 0$ 的开区间。

**完整解答**：

1. **查零点解**：因为 $n = 2 > 0$，显然 **$y \equiv 0$** 是方程的一个解。
2. **除以 $-y^2$ 并换元**：当 $y \ne 0$ 时，两边同除以 $-y^2$ 得

   $$
   -y^{-2}y' + (\tan x)y^{-1} = \cos x
   $$

   令 $z = y^{1-2} = \frac{1}{y}$，则 $z' = -y^{-2}y'$，代入得一阶线性方程：

   $$
   z' + (\tan x)z = \cos x
   $$

3. **积分因子求解**：积分因子为

   $$
   \mu(x) = \mathrm{e}^{\int \tan x\,\mathrm{d}x} = \mathrm{e}^{-\ln\lvert\cos x\rvert} = \frac{1}{\lvert\cos x\rvert}
   $$

   在任意连通开区间 $(k\pi - \frac{\pi}{2}, k\pi + \frac{\pi}{2})$ 上去掉符号常数，取 $\mu(x) = \sec x = \frac{1}{\cos x}$。两边同乘 $\sec x$：

   $$
   (z\sec x)' = \sec x \cdot \cos x = 1 \implies z\sec x = x + C
   $$

   故 $z = (x + C)\cos x$，换回 $z = \frac{1}{y}$ 得

   $$
   y(x) = \frac{1}{(x + C)\cos x}
   $$

   以及特解 $y \equiv 0$（也可统一写为隐式或分式 $y = \frac{C_1}{(C_1 x + C_2)\cos x}$）。

**易错提醒**：计算 $\int \tan x\,\mathrm{d}x = \int \frac{\sin x}{\cos x}\,\mathrm{d}x = -\ln\lvert\cos x\rvert$ 时极易漏掉前面的**负号**，把积分因子错算成 $\cos x$！算完积分因子乘回方程时，一定要顺手验算 $(\frac{z}{\cos x})' = \frac{z'\cos x + z\sin x}{\cos^2 x} = \frac{z' + z\tan x}{\cos x}$，核对分子符号一致再往下积分。

</details>

## Riccati 方程：用已知特解削掉常数尾巴

再往前走一步：如果在 $n = 2$ 的 Bernoulli 方程右边还多加了一项纯 $x$ 函数 $R(x)$：

$$
\frac{\mathrm{d}y}{\mathrm{d}x} = P(x)y^2 + Q(x)y + R(x) \quad (P(x) \not\equiv 0,\ R(x) \not\equiv 0)
$$

这就是著名的 **Riccati（黎卡提）方程**（我们在第 1 讲算 Euler 折线和画方向场时见过的 $y' = x^2 - y^2$、$y' = x^2 + y^2$ 全都属于这一类）。

1841 年 Liouville 已经严格证明：**一般的 Riccati 方程无法通过初等积分法求出通解**！正因如此，考试只要出 Riccati 方程求通解，只有两种可能：要么系数有特殊比例可直接分离，要么题目明示或暗示**已经知道一个特解 $y_1(x)$**（可通过观察多项式、幂函数或指数函数猜出）。

一旦手里握有一条已知特解 $y = y_1(x)$（即满足 $y_1' = P y_1^2 + Q y_1 + R$），我们就能把烦人的 $R(x)$ 彻底抵消掉！有两种等价换元，第二种最快：

- **两步法（平移变 Bernoulli）**：令 $y = y_1(x) + u(x)$，代入原方程展开：

  $$
  y_1' + u' = P(y_1^2 + 2y_1 u + u^2) + Q(y_1 + u) + R
  $$

  利用 $y_1' = P y_1^2 + Q y_1 + R$ 把不含 $u$ 的项整块划掉，剩下

  $$
  u' = (2P y_1 + Q)u + P u^2
  $$

  这正是 $n = 2$ 的 Bernoulli 方程！接下来再令 $z = u^{-1}$ 就能化成线性方程。
- **一步到位法（倒数平移直接变线性）**：既然 $u$ 迟早要取倒数，我们直接一步设

  $$
  y(x) = y_1(x) + \frac{1}{z(x)}
  $$

  则 $y' = y_1' - \frac{z'}{z^2}$，代入化简两边同乘 $-z^2$，**一步跨过 Bernoulli，直接落到关于 $z(x)$ 的一阶线性方程**：

  $$
  \frac{\mathrm{d}z}{\mathrm{d}x} + \bigl(2P(x)y_1(x) + Q(x)\bigr)z = -P(x)
  $$

  解出 $z(x)$ 代回 $y = y_1 + \frac{1}{z}$，再把已知特解 $y = y_1(x)$ 本身（对应 $z = \infty$）补齐即可。

我们用一个具体例子走完全流程：求解 Riccati 方程

$$
\frac{\mathrm{d}y}{\mathrm{d}x} = y^2 - \frac{2}{x^2} \quad (x > 0)
$$

1. **观察猜出一个特解 $y_1(x)$**：右端第二项是 $-2x^{-2}$，为了让 $y'$ 与 $y^2$ 同阶匹配 $x^{-2}$，试探幂函数 $y_1 = \frac{k}{x}$。代入得 $-\frac{k}{x^2} = \frac{k^2 - 2}{x^2} \implies k^2 + k - 2 = 0$，解得 $k = 1$（或 $k = -2$）！随便挑最简单的 **$y_1(x) = \frac{1}{x}$**。
2. **倒数平移一步线性化**：令 $y = \frac{1}{x} + \frac{1}{z}$，代入原方程（不必背公式，直接现场展开更稳）：

   $$
   -\frac{1}{x^2} - \frac{z'}{z^2} = \left(\frac{1}{x} + \frac{1}{z}\right)^2 - \frac{2}{x^2} = \frac{1}{x^2} + \frac{2}{x z} + \frac{1}{z^2} - \frac{2}{x^2}
   $$

   两边的 $-\frac{1}{x^2}$ 完美消掉！再同乘 $-z^2$ 得一阶线性方程：

   $$
   z' + \frac{2}{x}z = -1
   $$

3. **求解线性方程并回代**：乘积分因子 $\mu(x) = x^2$ 得 $(x^2 z)' = -x^2$，积分得 $x^2 z = -\frac{1}{3}x^3 + C$，即 $z = \frac{C - x^3/3}{x^2} = \frac{3C_1 - x^3}{3x^2}$（记 $3C = 3C_1$，再重记任意常数 $k = 3C_1$）。代回得

   $$
   y(x) = \frac{1}{x} + \frac{3x^2}{k - x^3}
   $$

   以及特解 $y = \frac{1}{x}$（对应 $k = \infty$；注意当 $k = 0$ 时上式恰好给出另一个幂特解 $y = \frac{1}{x} - \frac{3}{x} = -\frac{2}{x}$，交叉验证百分百正确！）。

**思考与小练 3**：已知 Riccati 方程 $x y' - y^2 + (2x + 1)y = x^2 + 2x$（$x > 0$）有一个多项式特解，请先找出这个特解，再求出原方程的全部解。（提示：试探一次多项式 $y_1(x) = ax + b$，比较 $x^2, x, 1$ 的系数即可秒出 $y_1$。）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：右端是二次多项式 $x^2 + 2x$，左端有 $-y^2$ 和 $2xy$，试探一次函数 $y_1 = ax + b$ 最有希望配平二次项。

**完整解答**：

1. **待定系数找多项式特解**：先试最简单的 $y_1 = x$！代入原方程左端：

   $$
   x(1) - x^2 + (2x + 1)x = x - x^2 + 2x^2 + x = x^2 + 2x
   $$

   与右端完全相等！所以 **$y_1(x) = x$** 就是原方程的一个特解。
2. **化标准形并作换元 $y = x + \frac{1}{z}$**：在 $x > 0$ 上将原方程除以 $x$：

   $$
   y' = \frac{1}{x}y^2 - \left(2 + \frac{1}{x}\right)y + (x + 2)
   $$

   令 $y = x + \frac{1}{z}$，则 $y' = 1 - \frac{z'}{z^2}$，代入得

   $$
   1 - \frac{z'}{z^2} = \frac{1}{x}\left(x^2 + \frac{2x}{z} + \frac{1}{z^2}\right) - \left(2 + \frac{1}{x}\right)\left(x + \frac{1}{z}\right) + x + 2
   $$

   不含 $\frac{1}{z}$ 的项 $x - 2x - 1 + x + 2 = 1$ 与左端的 $1$ 完全抵消，整理得

   $$
   -\frac{z'}{z^2} = \frac{2}{z} + \frac{1}{x z^2} - \frac{2}{z} - \frac{1}{x z} = -\frac{1}{x z} + \frac{1}{x z^2}
   $$

   两边同乘 $-z^2$ 得一阶线性方程：

   $$
   z' - \frac{1}{x}z = -\frac{1}{x}
   $$

3. **求解并回代**：乘积分因子 $\mu(x) = \mathrm{e}^{\int -\frac{1}{x}\,\mathrm{d}x} = \frac{1}{x}$，得

   $$
   \left(\frac{z}{x}\right)' = -\frac{1}{x^2} \implies \frac{z}{x} = \frac{1}{x} + C \implies z = 1 + Cx
   $$

   代回 $y = x + \frac{1}{z}$，原方程的全部解为通解

   $$
   y(x) = x + \frac{1}{1 + Cx} \quad (C \in \mathbb{R})
   $$

   以及特解 $y(x) = x$。

**易错提醒**：用 $y = y_1 + \frac{1}{z}$ 展开时，检验自己算没算对的金标准是：**等式两边所有不含 $z$ 的纯 $x$ 项必须一个不剩地抵消**！如果发现剩下了纯 $x$ 项，要么是 $y_1$ 找错了，要么是括号展开漏了符号，立刻停笔复查，不要带着错误往下硬积。

</details>
