---
title: "第 8 讲：体与域、特征、扩域次数与单代数扩张"
description: "对齐北航先域后环脉络，厘清体与域、特征 0 或素数 p 与素域、分式域及次数塔公式，并熟练掌握单代数扩域 F(alpha) 中高次幂降次与求逆的两大算法。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

从这一讲开始，我们从只有一种运算的“群”，迈入同时拥有**加法和乘法两种运算**的世界。石生明《近世代数初步》与王宝山课件采用了一条非常符合直觉的特色路线：**先讲大家最熟悉的“加减乘除四则俱全”的域与域扩张，再去研究剥掉除法或交换律之后的一般环与理想**。

为什么要研究一般的“域”与“扩域”？回想十六世纪数学家解三次方程碰到 $\sqrt{-1}$ 时的尴尬：如果随便套正实数的根号法则，就会写出 $-1 = (\sqrt{-1})^2 = \sqrt{(-1)(-1)} = \sqrt{1} = 1$ 这种荒唐悖论。直到 Gauss 和 Hamilton 直接在有序实数对 $\mathbb{R}^2 = \{(a,b) : a,b \in \mathbb{R}\}$ 上用公理硬性定义 $(a,b)+(c,d)=(a+c,b+d)$、$(a,b)(c,d)=(ac-bd,ad+bc)$，人们才恍然大悟：所谓“往实数域 $\mathbb{R}$ 里添一个虚数根 $i$ 造出复数域 $\mathbb{C}$”，在代数上不过是造一个包含 $\mathbb{R}$ 的二维线性空间，再用不可约方程 $x^2 + 1 = 0$ 把二次项 $i^2$ 压回 $-1$！一旦把这套扩域手艺提炼出来，无论是有理数添 $\sqrt[3]{2}$ 还是后面的二元域 $\mathbb{F}_2$ 添根造密码有限域 $\mathbb{F}_{2^8}$，全是一模一样的流水线。

## 体（除环）与域：四则运算的精确边界

设 $F$ 是一个**至少含两个元素**的集合，其上定义了加法 $+$ 和乘法 $\cdot$ 两个代数运算。我们把公理拆成三组：

1. **加法成交换群**：$(F, +)$ 是交换群（其唯一单位元称为**零元 $0$**，元素 $a$ 的加法逆元称为**负元 $-a$**，减法定义为 $a - b := a + (-b)$）；
2. **非零元乘法成群**：记挖去零元后的非零元集为 $F^* = F \setminus \{0\}$（因 $\lvert F \rvert \ge 2$，$F^*$ 非空）。若乘法在 $F$ 上满足结合律，存在乘法单位元 $1 \neq 0$，且每个非零元 $a \in F^*$ 都有乘法逆元 $a^{-1}$（即 $(F^*, \cdot)$ 构成群）；
3. **双侧分配律咬合**：对任意 $a,b,c \in F$，有 $a(b+c) = ab + ac$ 且 $(a+b)c = ac + bc$。

同时满足以上三条公理的代数系统 $(F, +, \cdot)$ 称为一个**体**（或**除环**，Division Ring / Skew Field）。如果在此基础上**乘法还满足交换律**（即 $(F^*, \cdot)$ 也是交换群），就称 $(F, +, \cdot)$ 为一个**域**（Field）！

- **最著名的“是体但不是域”的例子**：Hamilton **四元数体** $\mathbb{H} = \{a + bi + cj + dk : a,b,c,d \in \mathbb{R}\}$，其中 $i^2 = j^2 = k^2 = ijk = -1$，从而 $ij = k$ 而 $ji = -k \neq ij$（乘法不交换！），但每个非零四元数 $q$ 都有逆元 $q^{-1} = \frac{a - bi - cj - dk}{a^2+b^2+c^2+d^2}$。
- **域的立即推论**：在体和域中，恒有 $a \cdot 0 = 0 \cdot a = 0$（由 $a \cdot 0 = a(0+0) = a\cdot 0 + a\cdot 0$ 在加法群中消去即得），且**绝无零因子**：若 $ab = 0$ 而 $a \neq 0$，在左边乘上 $a^{-1}$ 立刻推出 $b = a^{-1} \cdot 0 = 0$！正如王宝山课件引论最后一条定理所强调的：**我们在高等代数里学过的行列式、线性方程组、矩阵秩、线性空间维数与基、多项式带余除法与唯一因式分解，在任意域 $F$ 上原封不动全部成立！**（唯独需要注意二次型配方要除以 $2$，在特征为 $2$ 的域如 $\mathbb{F}_2$ 里 $1+1=0$ 不能除 $2$。）

## 域的特征 $\operatorname{char} F$ 与素域

在数域 $\mathbb{Q}, \mathbb{R}, \mathbb{C}$ 里，把乘法单位元 $1$ 不停地跟自己相加：$1,\ 1+1,\ 1+1+1,\ \dots$，加一万辈子也不会等于 $0$。但在模素数域 $\mathbb{F}_p = \mathbb{Z}_p$ 里，把 $p$ 个 $[1]$ 加起来恰好归零：$p \cdot [1] = [p] = [0]$！这个差异把全天下的域干净利落地劈成了两大阵营。

对任意正整数 $n$ 和域元 $a \in F$，记倍数 $n \cdot a = \underbrace{a + a + \cdots + a}_{n \text{ 个}}$（注意这里的整数 $n$ 是加法的重复次数，不是域里的元素！）。

**定义与定理（域的特征）**：若存在正整数 $m$ 使得 $m \cdot 1 = 0$，则满足 $p \cdot 1 = 0$ 的**最小正整数 $p$** 称为域 $F$ 的**特征**，记作 $\operatorname{char} F = p$；若对一切正整数 $m$ 都有 $m \cdot 1 \neq 0$，则规定域 $F$ 的特征为 $0$，记作 $\operatorname{char} F = 0$。**任何域的特征只能是 $0$ 或素数 $p$，绝不可能是合数！**

**三行反证为什么不能是合数**：设 $\operatorname{char} F = n > 0$。显然 $n \neq 1$（因域中 $1 \neq 0$）。若 $n$ 是合数，可分解为 $n =rs$，其中 $1 < r, s < n$。由分配律知 $(r \cdot 1)(s \cdot 1) = (rs) \cdot 1 = n \cdot 1 = 0$！但域中没有零因子，必有 $r \cdot 1 = 0$ 或 $s \cdot 1 = 0$，这与 $n$ 是使倍数为 $0$ 的**最小正整数**直接矛盾！故 $n$ 必为素数 $p$。

而且当 $\operatorname{char} F = p$ 时，对域中**任意元素** $a \in F$，都有 $p \cdot a = p \cdot (1 \cdot a) = (p \cdot 1) \cdot a = 0 \cdot a = 0$！同时这立刻送给我们 2022 春期末第六大题考到的特征 $p$ 头号神器——**“新生之梦”（Freshman's Dream）**：

$$
(a + b)^p = a^p + b^p, \qquad (a - b)^p = a^p - b^p \qquad (\operatorname{char} F = p).
$$

**为什么中间项全消失了**？按二项式定理展开 $(a+b)^p = a^p + \sum_{k=1}^{p-1} \binom{p}{k} a^{p-k} b^k + b^p$。对所有 $1 \le k \le p-1$，组合数 $\binom{p}{k} = \frac{p!}{k!(p-k)!}$ 是整数，分子含有素数 $p$，而分母的阶乘全由严格小于 $p$ 的正整数相乘，一个都约不掉分子里的素因子 $p$！所以 **$p \mid \binom{p}{k}$**，在特征 $p$ 的域中 $\binom{p}{k} \cdot x = 0$，中间 $p-1$ 项灰飞烟灭！（当 $p = 2$ 时，在 $\mathbb{F}_2$ 及其扩域里甚至有 $-b = b$，加减法完全合一！）由此映射 $\varphi(a) = a^p$ 保持加法、乘法且保 $1$，是特征 $p$ 域上的单自同态（Frobenius 同态）。

### 素域与分式域：特征为素数 $p$ 的域未必有限

如果子集 $K \subseteq F$ 对原域的加减乘除（非零元求逆）都封闭（判据：$K$ 至少含两个元，且 $\forall a,b \in K,\ a-b \in K$；$\forall a \in K, b \in K^*,\ ab^{-1} \in K$），则称 $K$ 为 $F$ 的**子域**。把域 $F$ 里所有的子域取交集，得到的最小子域（内部不含任何真子域）称为 $F$ 的**素域**（Prime Field）：

- 若 $\operatorname{char} F = 0$，整数倍 $m \cdot 1$ 两两互异，再做比值 $(m \cdot 1)(n \cdot 1)^{-1}$，素域同构于**有理数域 $\mathbb{Q}$**；
- 若 $\operatorname{char} F = p$，整数倍 $\{0 \cdot 1, 1 \cdot 1, \dots, (p-1) \cdot 1\}$ 自己就已经对加减乘除全封闭了，素域同构于 **$p$ 元有限域 $\mathbb{F}_p = \mathbb{Z}_p$**！

顺带讲清从整环造**分式域** $\operatorname{Frac}(R)$ 的通用配方：就像从整数环 $\mathbb{Z}$ 通过交叉相乘等价关系 $(a,b) \sim (c,d) \iff ad = bc$（$b,d \neq 0$）造出有理数域 $\mathbb{Q}$ 一样，任何一个无零因子的交换含幺环（整环）$R$ 都能原样补齐分母嵌进它的分式域 $\operatorname{Frac}(R) = \{\frac{a}{b} : a,b \in R,\ b \neq 0\}$。特别是拿一元多项式环 $\mathbb{F}_p[t]$ 做分式域，得到的**有理分式域 $\mathbb{F}_p(t) = \left\{\frac{f(t)}{g(t)} : f,g \in \mathbb{F}_p[t],\ g \neq 0\right\}$**——请瞪大眼睛看它（2022 秋期末选择第 3 题专门设坑！）：它的特征是素数 $p$（因为 $p \cdot 1 = 0$），但它里面有 $1, t, t^2, t^3, \dots$ 无穷多个元素，是货真价实的**特征为正素数 $p$ 的无限域**！

## 域扩张、次数塔公式与尺规作图判据

当 $F$ 是 $E$ 的子域时，反过来站在下往上看，称 $E$ 是 $F$ 的一个**扩域**，把包含对 $F \subseteq E$ 称为一个**域扩张**，常记作 $E / F$（**千万注意**：域扩张记号 $E / F$ 只表示“$E$ 是 $F$ 的扩域”，**绝不是商环**！域没有非平凡商环！）。

研究域扩张最聪明的一招，就是直接搬出线性代数：**把大域 $E$ 看作小域 $F$ 上的线性空间**（向量加法就是 $E$ 的加法，标量 $c \in F$ 乘向量 $v \in E$ 就是 $E$ 里的乘法 $cv$，线性空间的八条公理自动满足！）。这个线性空间的维数 $\dim_F E$ 就定义为域扩张 $E / F$ 的**扩张次数**，记作 **$[E : F]$**。若 $[E : F] < \infty$，称为有限次扩张。例如 $\mathbb{C}$ 以 $\{1, i\}$ 为 $\mathbb{R}$-基，故 $[\mathbb{C} : \mathbb{R}] = 2$；而 $[\mathbb{R} : \mathbb{Q}] = \infty$（有理数可数，有限维 $\mathbb{Q}$-空间必可数，造不出不可数的 $\mathbb{R}$）。

**定理（扩域次数乘法塔公式）**：设三层域塔 $F \subseteq E \subseteq K$。则 $K / F$ 为有限扩张当且仅当 $K / E$ 与 $E / F$ 均为有限扩张，且此时：

$$
[K : F] = [K : E] \cdot [E : F].
$$

**基相乘一步到位证明**：设 $\{u_1, \dots, u_m\}$ 是 $E$ 在 $F$ 上的一组基（$[E:F]=m$），$\{v_1, \dots, v_n\}$ 是 $K$ 在 $E$ 上的一组基（$[K:E]=n$）。我们来证两两乘积组成的 $mn$ 个元素 $\{u_i v_j : 1 \le i \le m,\ 1 \le j \le n\}$ 恰好是 $K$ 在 $F$ 上的一组基！

1. **张成整个 $K$**：任取 $x \in K$，先在 $E$ 上按基展开 $x = \sum_{j=1}^n b_j v_j$（$b_j \in E$）；再把每个系数 $b_j \in E$ 在 $F$ 上按基展开 $b_j = \sum_{i=1}^m a_{ij} u_i$（$a_{ij} \in F$）。代回即得 $x = \sum_{i,j} a_{ij} (u_i v_j)$！
2. **在 $F$ 上线性无关**：设 $\sum_{i=1}^m \sum_{j=1}^n a_{ij} u_i v_j = 0$（$a_{ij} \in F$）。按 $v_j$ 合并同类项写成 $\sum_{j=1}^n \left(\sum_{i=1}^m a_{ij} u_i\right) v_j = 0$。因为括号里的系数属于 $E$，由 $\{v_j\}$ 在 $E$ 上线性无关，每个括号必全为 $0$：$\sum_{i=1}^m a_{ij} u_i = 0$（$\forall j$）；再由 $\{u_i\}$ 在 $F$ 上线性无关，立得全体 $a_{ij} = 0$！

这条塔公式像筛子一样厉害：

- 若 $[K : F] = p$ 是素数，则 $F$ 与 $K$ 之间**不存在任何真中间域**（因 $p = [K:E][E:F]$ 必有一项为 $1$）；
- **古希腊三大尺规作图难题的终结（课件第二章 §3 & 第 5 次作业）**：圆规直尺每一步交点坐标只在已有域上解一次或二次方程，所以实数 $\alpha$ 能用尺规从单位长度 $1$ 作出的充要条件是存在二次扩张塔 $\mathbb{Q} = E_0 \subset E_1 \subset \cdots \subset E_s$ 使 $\alpha \in E_s$ 且每步 $[E_k : E_{k-1}] = 2$，由塔公式知**必要条件是 $[\mathbb{Q}(\alpha) : \mathbb{Q}]$ 必须是 $2$ 的方幂 $2^r$**（因 $\mathbb{Q}(\alpha) \subseteq E_s \implies [\mathbb{Q}(\alpha):\mathbb{Q}] \mid 2^s$）！
  - **倍立方**：要作棱长 $\alpha = \sqrt[3]{2}$，满足不可约三次方程 $x^3 - 2 = 0$，$[\mathbb{Q}(\sqrt[3]{2}) : \mathbb{Q}] = 3$ 不是 $2$ 的幂，尺规绝不可作！
  - **三等分 $60^\circ$ 角**：令 $\alpha = 2\cos 20^\circ$，由三倍角公式 $2\cos 60^\circ = 1 = (2\cos 20^\circ)^3 - 3(2\cos 20^\circ)$ 知 $\alpha$ 满足有理根判别法下不可约的三次方程 $x^3 - 3x - 1 = 0$，$[\mathbb{Q}(\alpha) : \mathbb{Q}] = 3$ 不是 $2$ 的幂，尺规绝不可作！

## 代数元、极小多项式与单代数扩域 $F(\alpha)$

给定域扩张 $E / F$ 和元素 $\alpha \in E$，把包含 $F$ 和单个元素 $\alpha$ 的最小子域记作 **$F(\alpha)$**，称为在 $F$ 上添加 $\alpha$ 得到的**单扩域**。按定义，$F(\alpha)$ 里本来应该装满各种带分母的分式 $\frac{f(\alpha)}{g(\alpha)}$（$g(\alpha)\neq 0$）；可当 $\alpha$ 是**代数元**时，奇迹出现了：**所有分母都能干干净净消掉，只用低次多项式就全装下了！**

- **代数元与超越元**：若存在非零多项式 $f(x) \in F[x]$ 使得 $f(\alpha) = 0$，称 $\alpha$ 为 $F$ 上的**代数元**（如 $\sqrt{2}, \sqrt[3]{5}, i$ 在 $\mathbb{Q}$ 上都是代数元）；否则称为**超越元**（如 $e, \pi$ 在 $\mathbb{Q}$ 上超越）。
- **有限次扩张必为代数扩张（第 4 次作业第 5 题一行秒证）**：若 $[E : F] = n < \infty$，对任意 $\alpha \in E$，抓出 $n+1$ 个元素 $1, \alpha, \alpha^2, \dots, \alpha^n$。在 $n$ 维线性空间里，$n+1$ 个向量**必然线性相关**！即存在不全为零的 $c_0, c_1, \dots, c_n \in F$ 使 $c_0 + c_1 \alpha + \cdots + c_n \alpha^n = 0$，这就是以 $\alpha$ 为根的非零多项式！
- **极小多项式 $p(x)$（或 $m_\alpha(x)$）**：设 $\alpha$ 是 $F$ 上的代数元。在 $F[x]$ 所有以 $\alpha$ 为根的非零多项式中，挑出一个**次数最低的首一（最高次项系数为 $1$）多项式 $p(x)$**，称为 $\alpha$ 在 $F$ 上的**极小多项式**。它有三条铁打的性质：
  1. **整除一切零化多项式**：对任意 $f(x) \in F[x]$，**$f(\alpha) = 0 \iff p(x) \mid f(x)$**！（证明：做带余除法 $f(x) = q(x)p(x) + r(x)$，$\deg r < \deg p$，代入 $\alpha$ 得 $r(\alpha) = 0$，由 $p$ 次数最低迫使余式 $r(x) = 0$！）这也保证了极小多项式的唯一性。
  2. **在 $F[x]$ 上必为不可约多项式**！若 $p(x) = g(x)h(x)$ 且次数都严格小于 $\deg p$，代入 $\alpha$ 得 $g(\alpha)h(\alpha) = 0$；域无零因子，必有 $g(\alpha)=0$ 或 $h(\alpha)=0$，与次数最低矛盾！反之，**若你在 $F[x]$ 里找到了一个首一不可约多项式 $q(x)$ 满足 $q(\alpha) = 0$，它就百分百是 $\alpha$ 的极小多项式**！

**定理（单代数扩域结构主定理）**：设 $\alpha$ 是 $F$ 上的代数元，其在 $F$ 上的极小多项式 $p(x)$ 次数为 $\deg p(x) = n$。则单扩域同构于多项式商环，扩张次数恰为 $n$，且 $\{1, \alpha, \alpha^2, \dots, \alpha^{n-1}\}$ 构成 $F(\alpha)$ 在 $F$ 上的一组基：

$$
F(\alpha) = F[\alpha] = \left\{c_0 + c_1 \alpha + c_2 \alpha^2 + \cdots + c_{n-1} \alpha^{n-1} : c_i \in F\right\} \cong F[x] / (p(x)), \qquad [F(\alpha) : F] = n.
$$

### 为什么分母上的 $g(\alpha) \neq 0$ 一定能消掉（两大求逆实战模板！）

为什么多项式集合 $F[\alpha] = \{c_0 + c_1 \alpha + \cdots + c_{n-1}\alpha^{n-1}\}$ 自己就已经是一个**域**（即任意非零元 $g(\alpha) \neq 0$ 的逆元依然是次数 $< n$ 的多项式）？这个证明本身就是期末必考计算大题的**算法一**：

- **算法一：扩展 Euclid（裴蜀等式）求逆法**。因为 $g(\alpha) \neq 0$，极小多项式 $p(x) \nmid g(x)$；又 $p(x)$ 是不可约多项式，它在 $F[x]$ 中的因式只有常数和它自身的常数倍，所以 **$\gcd(g(x), p(x)) = 1$（互素）**！对 $g(x)$ 和 $p(x)$ 做多项式辗转相除回代，必存在 $u(x), v(x) \in F[x]$ 满足裴蜀等式：
  $$
  u(x) g(x) + v(x) p(x) = 1.
  $$
  往这个恒等式里令 $x = \alpha$，因为 $p(\alpha) = 0$，第二项瞬间蒸发：
  $$
  u(\alpha) g(\alpha) + v(\alpha) \cdot 0 = 1 \implies \big(g(\alpha)\big)^{-1} = u(\alpha) !
  $$
  最后把 $u(\alpha)$ 用 $p(\alpha)=0$ 降到 $n-1$ 次以内就大功告成！
- **算法二：待定系数线性方程组法（当 $n = 2, 3$ 时手算极稳）**。既然已经知道逆元必然能唯一写成 $a_0 + a_1 \alpha + \cdots + a_{n-1}\alpha^{n-1}$，直接设它等于这个式子，与 $g(\alpha)$ 相乘，用降次关系把 $\alpha^n, \alpha^{n+1}, \dots$ 全部压回 $1, \alpha, \dots, \alpha^{n-1}$，由基的线性无关性令常数项系数 $= 1$、其余幂次系数 $= 0$，解一个 $n$ 元一次方程组即可！（如果撞上立方差、平方差特殊因式，比如 2020 春第五大题 $\alpha = 1 + \sqrt[3]{2} + \sqrt[3]{4}$，一眼看出 $(\sqrt[3]{2}-1)(1+\sqrt[3]{2}+\sqrt[3]{4}) = (\sqrt[3]{2})^3 - 1 = 2 - 1 = 1$，更是三秒钟口算写答案 $\alpha^{-1} = \sqrt[3]{2} - 1$！）

### 真题全流程手算示范（2022 秋期末第二大题原题）

**例题**：设 $u$ 是多项式 $f(x) = x^3 - 6x^2 + 9x + 3$ 的一个根。求 $[\mathbb{Q}(u) : \mathbb{Q}]$，并将 $u^4$ 和 $(u + 1)^{-1}$ 表为 $1, u, u^2$ 的有理系数线性组合。

- **第 1 步（判不可约以定极小多项式）**：$f(x)$ 是整系数首一 $3$ 次多项式。$3$ 次多项式在 $\mathbb{Q}$ 上可约当且仅当它有有理根！由有理根判别法，首一多项式的有理根只能整除常数项 $3$，即候选值只有 $\pm 1, \pm 3$。逐一代入：$f(1) = 7 \neq 0,\ f(-1) = -13 \neq 0,\ f(3) = 3 \neq 0,\ f(-3) = -105 \neq 0$。全部不为零，故 $f(x)$ 在 $\mathbb{Q}$ 上不可约，即为 $u$ 的极小多项式！立得 **$[\mathbb{Q}(u) : \mathbb{Q}] = 3$**，且降次核心规则为：
  $$
  u^3 = 6u^2 - 9u - 3.
  $$
- **第 2 步（逐阶降次算 $u^4$）**：
  $$
  u^4 = u \cdot u^3 = u(6u^2 - 9u - 3) = 6u^3 - 9u^2 - 3u = 6(6u^2 - 9u - 3) - 9u^2 - 3u = -18 - 57u + 27u^2.
  $$
- **第 3 步（求 $(u+1)^{-1}$，演示更爽快的“多项式带余除法一枪毙命”）**：用 $x + 1$ 去除极小多项式 $x^3 - 6x^2 + 9x + 3$！做一次中学综合除法：
  $$
  x^3 - 6x^2 + 9x + 3 = (x + 1)(x^2 - 7x + 16) - 13.
  $$
  移项并代入 $x = u$（注意左边 $f(u) = 0$！）：
  $$
  (u + 1)(u^2 - 7u + 16) = 13 \implies (u + 1)^{-1} = \frac{16}{13} - \frac{7}{13}u + \frac{1}{13}u^2 !
  $$
  你看！求一次因式 $(u - c)^{-1}$ 时，根本连三元方程组都不用解，拿 $x - c$ 除一下 $p(x)$ 算出常数余数 $f(c)$，商式除以 $-f(c)$ 当场出答案！

**思考与小练 1**：证明两个二次扩域 **$\mathbb{Q}(\sqrt{2})$ 与 $\mathbb{Q}(\sqrt{3})$ 不同构**（对比 2022 春期末第 3 题：为什么在实数域上 $\mathbb{R}[x]/(x^2+1)$ 与 $\mathbb{R}[x]/(x^2+x+1)$ 却同构于同一个 $\mathbb{C}$？）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：假设存在域同构 $\varphi : \mathbb{Q}(\sqrt{2}) \to \mathbb{Q}(\sqrt{3})$。域同构必须保 $1$（$\varphi(1)=1$），从而把所有整数、有理数都原封不动映成它自己（**域同构必逐点固定素域 $\mathbb{Q}$**）！那么满足 $x^2 = 2$ 的元素 $\sqrt{2}$ 映过去后，必须在 $\mathbb{Q}(\sqrt{3})$ 里找到一个平方等于 $2$ 的数——可能吗？

**完整解答**：

1. **反证 $\mathbb{Q}(\sqrt{2}) \not\cong \mathbb{Q}(\sqrt{3})$**：假设存在域同构 $\varphi : \mathbb{Q}(\sqrt{2}) \to \mathbb{Q}(\sqrt{3})$。因 $\varphi(1) = 1$，对任意正整数 $m$ 有 $\varphi(m) = m$，进而对一切有理数 $q \in \mathbb{Q}$ 有 $\varphi(q) = q$。
   记 $\beta = \varphi(\sqrt{2}) \in \mathbb{Q}(\sqrt{3})$。对等式 $(\sqrt{2})^2 = 2$ 两边作用同构 $\varphi$：
   $$
   \beta^2 = \big(\varphi(\sqrt{2})\big)^2 = \varphi\big((\sqrt{2})^2\big) = \varphi(2) = 2.
   $$
   设 $\beta = a + b\sqrt{3}$（$a, b \in \mathbb{Q}$），平方展开得 $(a^2 + 3b^2) + 2ab\sqrt{3} = 2$。因为 $\{1, \sqrt{3}\}$ 在 $\mathbb{Q}$ 上线性无关，必有 $2ab = 0$ 且 $a^2 + 3b^2 = 2$：
   - 若 $b = 0$，则 $a^2 = 2$，有理数平方不可能等于 $2$，矛盾；
   - 若 $a = 0$，则 $3b^2 = 2 \implies b^2 = \frac{2}{3}$，同样无有理数解，矛盾！
   故不存在这样的同构，$\mathbb{Q}(\sqrt{2}) \not\cong \mathbb{Q}(\sqrt{3})$。
2. **为什么 $\mathbb{R}[x]/(x^2+1) \cong \mathbb{R}[x]/(x^2+x+1) \cong \mathbb{C}$**？因为在实数域 $\mathbb{R}$ 上我们可以对正实数开平方配方！$x^2 + x + 1 = \left(x + \frac{1}{2}\right)^2 + \frac{3}{4} = 0 \iff \left(\frac{2x+1}{\sqrt{3}}\right)^2 = -1$，在 $\mathbb{C}$ 里本身就已经躺着 $x^2+x+1$ 的根 $\omega = \frac{-1 + \sqrt{3}i}{2}$（因为 $\sqrt{3} \in \mathbb{R}$ 早就已经在底域 $\mathbb{R}$ 里了！），所以 $\mathbb{R}(\omega) = \mathbb{C} = \mathbb{R}(i)$！

**易错提醒**：千万记住“扩张次数相等 **不等于** 扩域同构”！$[\mathbb{Q}(\sqrt{2}):\mathbb{Q}] = [\mathbb{Q}(\sqrt{3}):\mathbb{Q}] = [\mathbb{Q}(i):\mathbb{Q}] = 2$，它们作为 $\mathbb{Q}$-线性空间都是二维同构的，但乘法结构截然不同，互不同构。唯独到了第 12 讲的**有限域**里，同阶有限域才会奇迹般全部同构！

</details>

**思考与小练 2（第 4 次作业第 2 题经典双根合并）**：考察有理数域上的扩域 $\mathbb{Q}(\sqrt{2}, \sqrt{3})$ 与单扩域 $\mathbb{Q}(\sqrt{2} + \sqrt{3})$。

1. 利用次数塔公式求 $[\mathbb{Q}(\sqrt{2}, \sqrt{3}) : \mathbb{Q}]$；
2. 证明 **$\mathbb{Q}(\sqrt{2}, \sqrt{3}) = \mathbb{Q}(\sqrt{2} + \sqrt{3})$**，并求出 $\alpha = \sqrt{2} + \sqrt{3}$ 在 $\mathbb{Q}$ 上的极小多项式。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第 1 问搭双层塔 $\mathbb{Q} \subset \mathbb{Q}(\sqrt{2}) \subset \mathbb{Q}(\sqrt{2}, \sqrt{3})$，利用小练 1 同理验证 $\sqrt{3} \notin \mathbb{Q}(\sqrt{2})$ 锁死两层次数都是 $2$；第 2 问证两个域相等用双向包含——$\mathbb{Q}(\sqrt{2}+\sqrt{3}) \subseteq \mathbb{Q}(\sqrt{2}, \sqrt{3})$ 显然成立，反向只需用 $\alpha = \sqrt{2}+\sqrt{3}$ 的立方或求逆 $( \sqrt{3}+\sqrt{2} )^{-1} = \sqrt{3} - \sqrt{2}$ 把 $\sqrt{2}$ 和 $\sqrt{3}$ 单独解出来！

**完整解答**：

1. **计算扩张次数**：搭域塔 $\mathbb{Q} \subseteq \mathbb{Q}(\sqrt{2}) \subseteq \mathbb{Q}(\sqrt{2})(\sqrt{3}) = \mathbb{Q}(\sqrt{2}, \sqrt{3})$。
   - 第一层：$x^2 - 2$ 在 $\mathbb{Q}$ 上不可约，故 $[\mathbb{Q}(\sqrt{2}) : \mathbb{Q}] = 2$；
   - 第二层：$\sqrt{3}$ 满足 $\mathbb{Q}(\sqrt{2})$ 系数二次多项式 $x^2 - 3 = 0$，故 $[\mathbb{Q}(\sqrt{2}, \sqrt{3}) : \mathbb{Q}(\sqrt{2})] \le 2$。若等于 $1$，则 $\sqrt{3} = a + b\sqrt{2}$（$a,b \in \mathbb{Q}$），平方得 $3 = a^2 + 2b^2 + 2ab\sqrt{2}$，由 $2ab=0$ 推出 $a^2=3$ 或 $2b^2=3$，均无有理数解，矛盾！故 $[\mathbb{Q}(\sqrt{2}, \sqrt{3}) : \mathbb{Q}(\sqrt{2})] = 2$。
   由次数塔公式：
   $$
   [\mathbb{Q}(\sqrt{2}, \sqrt{3}) : \mathbb{Q}] = 2 \times 2 = 4,
   $$
   且一组 $\mathbb{Q}$-基为 $\{1, \sqrt{2}, \sqrt{3}, \sqrt{6}\}$。
2. **证明双根合并为单扩域并求极小多项式**：记 $\alpha = \sqrt{2} + \sqrt{3}$。
   - 一方面，因 $\sqrt{2}, \sqrt{3} \in \mathbb{Q}(\sqrt{2}, \sqrt{3})$，其和 $\alpha \in \mathbb{Q}(\sqrt{2}, \sqrt{3})$，故 $\mathbb{Q}(\alpha) \subseteq \mathbb{Q}(\sqrt{2}, \sqrt{3})$。
   - 另一方面，$\alpha \neq 0$，域 $\mathbb{Q}(\alpha)$ 对求逆封闭，故 $\alpha^{-1} \in \mathbb{Q}(\alpha)$！有理化分母：
     $$
     \alpha^{-1} = \frac{1}{\sqrt{3} + \sqrt{2}} = \sqrt{3} - \sqrt{2} \in \mathbb{Q}(\alpha) !
     $$
     将 $\alpha = \sqrt{3} + \sqrt{2}$ 与 $\alpha^{-1} = \sqrt{3} - \sqrt{2}$ 相加减除以 $2$，立得：
     $$
     \sqrt{3} = \frac{\alpha + \alpha^{-1}}{2} \in \mathbb{Q}(\alpha), \qquad \sqrt{2} = \frac{\alpha - \alpha^{-1}}{2} \in \mathbb{Q}(\alpha) !
     $$
     因此 $\mathbb{Q}(\sqrt{2}, \sqrt{3}) \subseteq \mathbb{Q}(\alpha)$，双向合并证得 **$\mathbb{Q}(\sqrt{2}, \sqrt{3}) = \mathbb{Q}(\sqrt{2} + \sqrt{3})$**！
   - 求极小多项式：由 $\alpha = \sqrt{2} + \sqrt{3}$ 平方得 $\alpha^2 = 5 + 2\sqrt{6} \implies \alpha^2 - 5 = 2\sqrt{6}$，再平方消根号得：
     $$
     (\alpha^2 - 5)^2 = 24 \implies \alpha^4 - 10\alpha^2 + 1 = 0.
     $$
     因为我们已经算出 $[\mathbb{Q}(\alpha) : \mathbb{Q}] = [\mathbb{Q}(\sqrt{2}, \sqrt{3}) : \mathbb{Q}] = 4$，$\alpha$ 的极小多项式次数**必定等于 $4$**！而 $p(x) = x^4 - 10x^2 + 1$ 恰好是满足 $p(\alpha) = 0$ 的 $4$ 次首一有理多项式，连不可约性都不用额外再证，它必然就是极小多项式！

**易错提醒**：看最后一步有多省力！如果直接让你硬证 $x^4 - 10x^2 + 1$ 在 $\mathbb{Q}[x]$ 上不可约（它模任何素数 $p$ 居然全都可约！是代数里著名的“处处局部可约但全局不可约”怪物），直接分解待定系数要算半页纸；而一旦先用域塔算出 $[\mathbb{Q}(\alpha) : \mathbb{Q}] = 4$，次数直接锁死 $4$ 次首一零化多项式必不可约！

</details>

**思考与小练 3（第 4 次作业第 12 题核心结论）**：设 $E / F$ 是代数扩张，$R$ 是夹在 $F$ 与 $E$ 之间的任意一个**子环**（即 $F \subseteq R \subseteq E$，且 $R$ 对加减乘封闭，**并未假设 $R$ 对求逆封闭**！）。试证明 **$R$ 必然自动是一个域**！

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：任取一个非零元 $\alpha \in R \setminus \{0\}$，我们要证它在 $E$ 里的逆元 $\alpha^{-1}$ 其实没有跑出 $R$！因为 $\alpha$ 在 $F$ 上是代数元，单扩域主定理已经告诉我们 $\alpha^{-1}$ 长什么样了——它是 $\alpha$ 的 $F$ 系数多项式！

**完整解答**：

因为 $F \subseteq R \subseteq E$，且 $1 \in F \subseteq R,\ 0 \in F \subseteq R$，$R$ 是含单位元 $1 \neq 0$ 的交换环。只需证明任意非零元 $\alpha \in R \setminus \{0\}$ 的乘法逆元 $\alpha^{-1} \in R$。

由于 $E / F$ 是代数扩张，$\alpha \in E$ 是 $F$ 上的代数元。设 $\alpha$ 在 $F$ 上的极小多项式为：

$$
p(x) = x^n + c_{n-1} x^{n-1} + \cdots + c_1 x + c_0 \in F[x].
$$

因为 $p(x)$ 在 $F[x]$ 上不可约且 $\alpha \neq 0$（故 $p(x) \neq x$），常数项必满足 **$c_0 \neq 0$**（否则可提出公因式 $x$，与不可约矛盾）！把 $p(\alpha) = 0$ 中的常数项移到等号右边，两边同乘 $-c_0^{-1} \in F$：

$$
\alpha \left( -c_0^{-1} \alpha^{n-1} - c_0^{-1} c_{n-1} \alpha^{n-2} - \cdots - c_0^{-1} c_1 \right) = 1.
$$

观察括号里的表达式：所有系数 $-c_0^{-1} c_i$ 都属于 $F \subseteq R$，而元素 $\alpha \in R$。由于子环 $R$ 对加法和乘法封闭，$\alpha$ 的 $R$-系数多项式必然仍属于 $R$！即 $\alpha^{-1} \in R$。故 $R$ 是子域。

**易错提醒**：“代数扩张”条件半步都不能退！如果是超越扩张，比如 $\mathbb{Q} \subset \mathbb{Q}[t] \subset \mathbb{Q}(t)$，多项式环 $\mathbb{Q}[t]$ 夹在中间，但超越元 $t$ 的逆 $\frac{1}{t}$ 根本写不成 $t$ 的多项式，所以 $\mathbb{Q}[t]$ 只是环不是域。

</details>
