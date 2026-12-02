---
title: "第 1 讲：集合、映射与实数基础"
description: "从集合德摩根律、映射可逆条件与反三角主值陷阱，到可数集对角线枚举、确界存在定理、常用分析不等式与极坐标系。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

刚翻开《工科数学分析》，很多同学会觉得第一章像中学数学的复习提纲：集合、函数、不等式、极坐标似乎全都见过。但真做起后面几章的证明题，卡壳的地方往往都在第一章埋下了伏笔：写极限否定命题时量词和交并翻反了，化简 $\arcsin(\sin 2)$ 时顺手写成了 $2$，或者在证明“单调有界数列必有极限”时，想不通为什么有理数密密麻麻却依然漏掉了 $\sqrt{2}$。

这一讲我们把后面九章反复调用的底层语言一次性立稳：先理清集合运算与去心邻域，再解决反函数的主值限制与无穷集合的“点数”方法，最后吃透实数完备性的源头——确界存在定理，以及分析学里出镜率最高的几把不等式尺子。

## 集合运算与去心邻域

集合就是把满足某种明确条件的对象归拢在一起。若对象 $a$ 属于集合 $A$，记作 $a \in A$；若 $A$ 中的每一个元素都在 $B$ 里，就称 $A$ 是 $B$ 的子集，记作 $A \subseteq B$。

在作业和考试里，只要让我证明两个集合相等 $A = B$，标准动作永远是**双向包含法**：

1. 任取 $x \in A$，顺着定义推导出 $x \in B$，得 $A \subseteq B$；
2. 任取 $x \in B$，反向推导出 $x \in A$，得 $B \subseteq A$。

集合的基本运算有并集、交集与差集：

$$
A \cup B = \{x : x \in A \text{ 或 } x \in B\}, \qquad A \cap B = \{x : x \in A \text{ 且 } x \in B\},
$$

$$
A \setminus B = \{x : x \in A \text{ 且 } x \notin B\}.
$$

当讨论的问题都落在某个固定全集 $X$ 中时，$A$ 在 $X$ 中的补集记为 $A^c = X \setminus A$。处理补集甚至无穷多个集合的交并时，最核心的法则是 **De Morgan（德摩根）律**。对任意指标集 $I$（可以是有限集，也可以是正整数集 $\mathbb{N}^*$ 甚至实数集 $\mathbb{R}$），都有：

$$
\left(\bigcup_{\alpha \in I} A_\alpha\right)^c = \bigcap_{\alpha \in I} A_\alpha^c, \qquad \left(\bigcap_{\alpha \in I} A_\alpha\right)^c = \bigcup_{\alpha \in I} A_\alpha^c.
$$

理解这组公式不用死背符号：并集 $\bigcup$ 对应逻辑上的“存在某一个成立（$\exists$）”，它的否定自然是“对每一个都不成立（$\forall$）”，也就是补集的交集 $\bigcap$；反过来，交集对应“全都成立”，否定后只要“至少有一个不成立”即可。后面写极限、连续和一致连续的否定命题时，量词 $\forall$ 与 $\exists$ 互换的底层逻辑和它是同一回事。

### 邻域为什么要挖掉中心点

在实数轴 $\mathbb{R}$ 上，点 $x_0$ 的 $\delta$ 邻域（$\delta > 0$）是以 $x_0$ 为中心、半径为 $\delta$ 的开区间：

$$
U(x_0, \delta) = \{x \in \mathbb{R} : |x - x_0| < \delta\} = (x_0 - \delta, x_0 + \delta).
$$

而把正中心那一点 $x_0$ 挖掉，就得到**去心邻域**：

$$
\mathring{U}(x_0, \delta) = \{x \in \mathbb{R} : 0 < |x - x_0| < \delta\} = (x_0 - \delta, x_0) \cup (x_0, x_0 + \delta).
$$

不等式左边多出来的严格正号条件 $0 < |x - x_0|$ 绝不能省。比如函数 $f(x) = \frac{\sin x}{x}$ 在 $x = 0$ 处根本没有定义，但我们照样需要考察 $x$ 从两侧逼近 $0$ 时它的走向。去心邻域把“逼近 $x_0$ 的周围表现”和“$x_0$ 这一点的取值”彻底解耦——极限只看 $\mathring{U}(x_0, \delta)$，连续才把 $x_0$ 补回来。

## 映射、反函数与三角变形工具箱

设 $A, B$ 是两个非空集合。如果存在一个对应法则 $f$，使得对**每一个** $x \in A$，都对应着 $B$ 中**唯一确定**的元素 $f(x)$，就称 $f: A \to B$ 是一个映射。这里 $A$ 叫定义域，$B$ 叫到达域（陪域），而真正被取到的输出集合 $f(A) = \{f(x) : x \in A\}$ 叫值域。注意值域 $f(A)$ 只是 $B$ 的子集，未必铺满整个 $B$。

判断一个映射能不能“倒着走”（求逆映射），必须拆成两个独立维度检查：

- **单射（一一映射）**：不同输入绝不撞车，即 $x_1 \neq x_2 \Rightarrow f(x_1) \neq f(x_2)$（证明题里常写逆否形式：由 $f(x_1) = f(x_2)$ 推出 $x_1 = x_2$）；
- **满射（映上）**：到达域没有闲置元素，即 $f(A) = B$，每个 $y \in B$ 都至少有一个原像 $x \in A$ 满足 $f(x) = y$；
- **双射（一一对应）**：既是单射又是满射。

**只有双射才存在逆映射 $f^{-1}: B \to A$**。如果不是单射，同一个 $y$ 对应好几个 $x$，倒回去时就不满足“唯一确定”；如果不是满射，$B$ 里有些元素根本找不到来路。复合映射 $(g \circ f)(x) = g(f(x))$ 也一样，能拼起来的前提是内层的值域落在外层的定义域之内，即 $f(A) \subseteq D_g$。

### 反三角函数的主值区间陷阱

正弦函数 $y = \sin x$ 在整个实数轴 $\mathbb{R}$ 上周期摆动，一个高度对应无穷多个角，显然不是单射。要想定义反正弦函数，只能截取一段既单调又能取遍 $[-1, 1]$ 的“主值区间”。四个反三角函数的截取规则和性质在积分换元里天天用，一旦搞混符号就会全盘算错：

| 函数 | 定义域 | 主值区间（值域） | 单调性与奇偶性 | 关键恒等式 |
| --- | --- | --- | --- | --- |
| $y = \arcsin x$ | $[-1, 1]$ | $[-\frac{\pi}{2}, \frac{\pi}{2}]$ | 严格递增，奇函数 | $\arcsin(-x) = -\arcsin x$ |
| $y = \arccos x$ | $[-1, 1]$ | $[0, \pi]$ | 严格递减，非奇非偶 | $\arcsin x + \arccos x = \frac{\pi}{2}$ |
| $y = \arctan x$ | $(-\infty, +\infty)$ | $(-\frac{\pi}{2}, \frac{\pi}{2})$ | 严格递增，奇函数 | $\arctan(-x) = -\arctan x$ |
| $y = \operatorname{arccot} x$ | $(-\infty, +\infty)$ | $(0, \pi)$ | 严格递减，非奇非偶 | $\arctan x + \operatorname{arccot} x = \frac{\pi}{2}$ |

看一个具体数字算例：$\arcsin\left(\sin \frac{5\pi}{6}\right)$ 等于多少？如果直接抵消写成 $\frac{5\pi}{6}$，立刻掉进陷阱——因为 $\arcsin$ 的输出被死死锁在 $[-\frac{\pi}{2}, \frac{\pi}{2}]$ 内，而 $\frac{5\pi}{6} > \frac{\pi}{2}$ 越界了！正确做法是利用诱导公式把角折回主值区间：$\sin \frac{5\pi}{6} = \sin\left(\pi - \frac{5\pi}{6}\right) = \sin \frac{\pi}{6}$，而 $\frac{\pi}{6} \in [-\frac{\pi}{2}, \frac{\pi}{2}]$，因此 $\arcsin\left(\sin \frac{5\pi}{6}\right) = \frac{\pi}{6}$。

### 必背三角和差化积与积化和差

在求数列极限、三角有理式积分和反常积分判敛时，把三角函数的“乘积”拆成“加减”（积化和差），或者把“加减”收拢成“乘积”（和差化积），是绕不开的基本功。其实它们全都来自两角和差公式 $\sin(\alpha \pm \beta) = \sin\alpha\cos\beta \pm \cos\alpha\sin\beta$ 与 $\cos(\alpha \pm \beta) = \cos\alpha\cos\beta \mp \sin\alpha\sin\beta$ 的相加相减：

- **积化和差**（积分拆项最常用）：

$$
\sin x \cos y = \frac{1}{2}[\sin(x + y) + \sin(x - y)],
$$

$$
\cos x \cos y = \frac{1}{2}[\cos(x + y) + \cos(x - y)], \qquad \sin x \sin y = \frac{1}{2}[\cos(x - y) - \cos(x + y)].
$$

- **和差化积**（极限提公因式与抵消最常用，令 $\alpha = \frac{x+y}{2}, \beta = \frac{x-y}{2}$ 即得）：

$$
\sin x + \sin y = 2\sin\frac{x + y}{2}\cos\frac{x - y}{2}, \qquad \sin x - \sin y = 2\sin\frac{x - y}{2}\cos\frac{x + y}{2},
$$

$$
\cos x + \cos y = 2\cos\frac{x + y}{2}\cos\frac{x - y}{2}, \qquad \cos x - \cos y = -2\sin\frac{x + y}{2}\sin\frac{x - y}{2}.
$$

特别留意最后一条 $\cos x - \cos y$ 前面自带一个**负号**，考场上因为漏这个负号把极限正负算反的情况屡见不鲜。

**思考与小练 1**：不查表，先算 $\arcsin\left(\cos \frac{7\pi}{5}\right)$ 的精确值；再想一想，当 $x > 0$ 时，$\arctan x + \arctan \frac{1}{x}$ 等于什么常数？如果 $x < 0$ 呢？（提示：先把 $\cos$ 用诱导公式转成 $\sin$，再把角折进 $[-\frac{\pi}{2}, \frac{\pi}{2}]$。）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：$\arcsin$ 只认 $[-\frac{\pi}{2}, \frac{\pi}{2}]$ 内的正弦角，因此第一步用 $\cos\theta = \sin(\frac{\pi}{2} - \theta)$ 换名，第二步用周期 $2\pi$ 或 $\sin(\pi - \alpha)$ 调整范围；第二问利用直角三角形余角或奇偶性符号讨论。

**完整解答**：第一问中，先用余角关系转换：

$$
\cos \frac{7\pi}{5} = \sin\left(\frac{\pi}{2} - \frac{7\pi}{5}\right) = \sin\left(-\frac{9\pi}{10}\right).
$$

注意 $-\frac{9\pi}{10} < -\frac{\pi}{2}$，仍落在主值区间外。利用 $\sin(-\pi - \alpha) = \sin \alpha$（即 $\sin(-\frac{9\pi}{10}) = -\sin\frac{9\pi}{10} = -\sin\frac{\pi}{10} = \sin(-\frac{\pi}{10})$），而 $-\frac{\pi}{10} \in [-\frac{\pi}{2}, \frac{\pi}{2}]$，故

$$
\arcsin\left(\cos \frac{7\pi}{5}\right) = -\frac{\pi}{10}.
$$

第二问中，当 $x > 0$ 时，设 $\theta = \arctan x \in (0, \frac{\pi}{2})$，则 $\tan\theta = x$，于是 $\cot\theta = \frac{1}{x} = \tan(\frac{\pi}{2} - \theta)$。因为 $\frac{\pi}{2} - \theta \in (0, \frac{\pi}{2})$，所以 $\arctan \frac{1}{x} = \frac{\pi}{2} - \theta$，相加得 $\arctan x + \arctan \frac{1}{x} = \frac{\pi}{2}$。

当 $x < 0$ 时，令 $t = -x > 0$，由奇函数性质得

$$
\arctan x + \arctan \frac{1}{x} = -\left(\arctan t + \arctan \frac{1}{t}\right) = -\frac{\pi}{2}.
$$

**易错提醒**：很多同学记住 $\arctan x + \arctan \frac{1}{x} = \frac{\pi}{2}$ 后不看正负号直接全实数乱套。其实 $x < 0$ 时两个反正切都是负数，加起来绝不可能是正的 $\frac{\pi}{2}$！第四章学完导数后，你还可以求导发现它在 $(0,+\infty)$ 和 $(-\infty,0)$ 两段不连通区间上导数虽都为 $0$，但常数值分别是 $\frac{\pi}{2}$ 和 $-\frac{\pi}{2}$。

</details>

## 集合的势：无穷大也有高低之分

有限集合比大小只要数元素个数：与 $\{1, 2, \dots, n\}$ 能一一对应的就是含 $n$ 个元素的有限集。但到了无穷集合，“部分真包含于整体”不再意味着元素更少——正整数集 $\mathbb{N}^* = \{1, 2, 3, \dots\}$ 与正偶数集 $\{2, 4, 6, \dots\}$ 之间有现成的双射 $n \mapsto 2n$，每个正整数都有唯一的偶数搭档，两边谁也不剩。

我们把存在双射 $f: A \to B$ 的两个集合称为**等势**（势相等），记作 $A \sim B$。凡是与正整数集 $\mathbb{N}^*$ 等势的集合称为**可数集**（无穷可列集），它的本质特征是：**所有元素能不重不漏地排成一列 $a_1, a_2, a_3, \dots$**。有限集与可数集合称**至多可数集**。

### 对角线蛇形枚举与有理数可数

整数集 $\mathbb{Z}$ 很容易按 $0, 1, -1, 2, -2, \dots$ 排成一列，所以可数。让人意外的是，在数轴上稠密分布的有理数集 $\mathbb{Q}$ 居然也是可数集！如果我们按“分子固定是 $1$，分母 $1, 2, 3, \dots$ 排完再排分子是 $2$”的顺序去数，永远也走不到第二行。破局的办法是把所有正分数排成二维方阵，沿着 $p + q = 2, 3, 4, \dots$ 的斜对角线一层层扫过去，遇到约分重复的（如 $\frac{2}{2} = \frac{1}{1}$）直接跳过：

$$
\frac{1}{1} \to \frac{1}{2} \to \frac{2}{1} \to \frac{1}{3} \to \left(\text{跳过 } \frac{2}{2}\right) \to \frac{3}{1} \to \frac{1}{4} \to \frac{2}{3} \to \cdots
$$

每条斜线上只有有限个元素，因此任何一个正有理数 $\frac{p}{q}$ 都会在有限步内被点到名！把这套对角线排表法推广一步，就得到一个核心结论：**可数个可数集的并集仍然是可数集**。

那实数集 $\mathbb{R}$ 也能这样排成一列吗？Cantor 用另一种“对角线反证法”给出了否定回答：假设 $(0, 1)$ 内的全体实数能排成一列无穷小数（约定不用无穷串 $0$ 结尾以保证表示唯一），我们构造一个新小数 $x = 0.b_1 b_2 b_3 \dots$，让它的第 $n$ 位小数 $b_n$ 故意与列表里第 $n$ 个数的第 $n$ 位不同（比如对方是 $5$ 我就取 $6$，对方不是 $5$ 我就取 $5$）。这样造出来的 $x \in (0,1)$ 在第 $n$ 位上与第 $n$ 个数对不上，于是它不在整个列表里，矛盾！这说明 $(0, 1)$ 是**不可数集**（具有连续统的势 $\mathfrak{c}$）。再借助正切双射 $f(x) = \tan\left[\pi\left(x - \frac{1}{2}\right)\right]$，立刻看出开区间 $(0, 1)$ 与整条实数轴 $\mathbb{R}$ 等势。

### Cantor-Bernstein 定理：省去硬凑双射的利器

如果题目要我证明闭区间 $[0, 1]$ 与开区间 $(0, 1)$ 等势，直接构造双射相当别扭：多出来的两个端点 $0$ 和 $1$ 没地方放，只能造一个无穷序列 $\frac{1}{2}, \frac{1}{3}, \frac{1}{4}, \dots$ 依次往后挪位腾坑。**Cantor-Bernstein（康托尔-伯恩斯坦）定理**彻底省掉了这种手工挪位的麻烦：

> 若存在从 $A$ 到 $B$ 的单射 $f: A \to B$，同时存在从 $B$ 到 $A$ 的单射 $g: B \to A$，则 $A$ 与 $B$ 必等势（$A \sim B$）。

我们拿它重做 $[0, 1] \sim (0, 1)$，两行就能收工：

1. 构造 $f: [0, 1] \to (0, 1)$，取线性压缩 $f(x) = \frac{x + 1}{3}$。当 $x \in [0, 1]$ 时 $f(x) \in [\frac{1}{3}, \frac{2}{3}] \subset (0, 1)$，且严格递增，显然是单射；
2. 构造 $g: (0, 1) \to [0, 1]$，直接取恒等映射 $g(x) = x$，天然是单射。

双向单射齐备，由 Cantor-Bernstein 定理立得 $[0, 1] \sim (0, 1)$。

**思考与小练 2**：试用 Cantor-Bernstein 定理证明半开半闭区间 $[0, 1)$ 与闭区间 $[-2, 2]$ 等势；如果不允许用该定理，你能手工写出一个从 $[0, 1)$ 到 $(0, 1)$ 的显式双射吗？（提示：手工构造时，只需挑出一列像 $\frac{1}{n}$ 这样的点往后顺延一位，其余点保持不动。）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第一部分找两个简单的线性单射即可；第二部分只需要消化掉多出来的左端点 $0$，在 $(0,1)$ 内部借一列可数点 $\{\frac{1}{2}, \frac{1}{3}, \frac{1}{4}, \dots\}$ 做“希尔伯特旅馆”式平移。

**完整解答**：先用 Cantor-Bernstein 定理证 $[0, 1) \sim [-2, 2]$：

1. 取 $f: [0, 1) \to [-2, 2],\ f(x) = x$。因为 $[0, 1) \subset [-2, 2]$，恒等嵌入显然是单射；
2. 取 $g: [-2, 2] \to [0, 1),\ g(y) = \frac{y + 3}{8}$。当 $y \in [-2, 2]$ 时，$g(y) \in [\frac{1}{8}, \frac{5}{8}] \subset [0, 1)$，且线性函数斜率非零，也是单射。

由 Cantor-Bernstein 定理知 $[0, 1) \sim [-2, 2]$。

若不用定理，手工构造双射 $h: [0, 1) \to (0, 1)$ 如下：挑出序列 $0, \frac{1}{2}, \frac{1}{3}, \frac{1}{4}, \dots$，令每个人住进下一个人的房间，其余元素原地不动：

$$
h(x) = \begin{cases}
\dfrac{1}{2}, & x = 0, \\
\dfrac{1}{n + 1}, & x = \dfrac{1}{n}\ (n \in \mathbb{N}^*, n \ge 2), \\
x, & \text{其他 } x \in (0, 1).
\end{cases}
$$

在序列内部，$\{0, \frac{1}{2}, \frac{1}{3}, \dots\}$ 一一对应到了 $\{\frac{1}{2}, \frac{1}{3}, \frac{1}{4}, \dots\}$；序列之外的点各自映射到自身，不重不漏，故 $h$ 是严格双射。

**易错提醒**：构造单射 $g: [-2, 2] \to [0, 1)$ 时，千万别写成 $g(y) = \frac{y + 2}{4}$！因为当 $y = 2$ 时 $g(2) = 1 \notin [0, 1)$，超出了到达域，映射本身就不合法了。稍微把分母放大一点留出余量最安全。

</details>

## 确界存在定理：把实数轴的缝隙彻底堵死

考察开区间 $S = (0, 1)$，或者数列构成的集合 $T = \left\{1 - \frac{1}{n} : n \in \mathbb{N}^*\right\}$。如果问“它们的最大值是多少”，答案是**不存在**——无论你在集合里挑出多靠近 $1$ 的数（比如 $0.999$），总能找到比它更大的 $0.9999$ 还在集合里，谁也坐不上头把交椅。

但没有最大值，不代表集合上方没有“紧贴着它的天花板”。对 $S = (0, 1)$ 而言，$1, 2, 100$ 都是它的上界；在这些无穷多个上界里，**最小的那一个上界**就是 $1$。一旦比 $1$ 稍微往下压一点点到 $1 - \varepsilon$，集合里立马会有元素冒出头来超过它。这就是**上确界**与**下确界**的核心直觉。

### 上下确界的 $\varepsilon$ 等价刻画（必考定义证明）

设 $S \subset \mathbb{R}$ 是非空数集。实数 $\beta$ 称为 $S$ 的**上确界**，记作 $\beta = \sup S$，当且仅当同时满足两条：

1. **它是上界**：$\forall x \in S$，恒有 $x \le \beta$；
2. **它是最小的上界**（再压低一点就压不住了）：$\forall \varepsilon > 0$，$\exists x_\varepsilon \in S$，使得 $x_\varepsilon > \beta - \varepsilon$。

对称地，实数 $\alpha$ 称为 $S$ 的**下确界**，记作 $\alpha = \inf S$，当且仅当同时满足：

1. **它是下界**：$\forall x \in S$，恒有 $x \ge \alpha$；
2. **它是最大的下界**（再抬高一点就托不住了）：$\forall \varepsilon > 0$，$\exists x_\varepsilon \in S$，使得 $x_\varepsilon < \alpha + \varepsilon$。

这里有两个做题必须拎清的细节：

- **最大值必须属于集合（$\max S \in S$），而上确界不一定属于集合**。若最大值存在，它一定就是上确界；若上确界恰好落在 $S$ 内，那它也就是最大值。
- 在用定义证明第 2 条时，由 $\varepsilon$ 的任意性，把不等式右边写成 $\beta - c\varepsilon$（其中 $c > 0$ 是固定正常数，例如 $2\varepsilon$）完全等价。只要对任意给定的精度都能从 $S$ 里抓出一个见证元素 $x_\varepsilon$ 即可。

### 为什么有理数不够用：确界存在定理

有理数集 $\mathbb{Q}$ 具有**稠密性**（任意两个不同实数之间都有无穷多个有理数），但它并不连续（完备）。取有理数子集

$$
E = \{q \in \mathbb{Q} : q > 0 \text{ 且 } q^2 < 2\}.
$$

$E$ 非空（$1 \in E$）且在 $\mathbb{Q}$ 内有上界（如 $2$），但它在有理数世界里**没有上确界**！因为那个恰如其分的最小上界是 $\sqrt{2} \notin \mathbb{Q}$：任何比 $\sqrt{2}$ 大的有理数都能再往小缩一点仍是上界，任何比 $\sqrt{2}$ 小的有理数都能再往大扩一点仍落在 $E$ 里，$\mathbb{Q}$ 在 $\sqrt{2}$ 这个位置破了一个针眼大的洞。

把所有这类无理数缝隙全部填满后，实数集 $\mathbb{R}$ 满足**确界存在定理**（Dedekind-Weierstrass 完备性公理）：

> **非空有上界的实数集在 $\mathbb{R}$ 中必有唯一的上确界；非空有下界的实数集在 $\mathbb{R}$ 中必有唯一的下确界。**

这句话是整门数学分析的地基。下一讲的单调有界定理、闭区间套定理、Cauchy 收敛准则，追根溯源全是从这条公理长出来的。

**思考与小练 3**（2023 秋期中真题）：求数集 $A = \left\{a_n : a_n = (-1)^n + \frac{1}{n},\ n = 1, 2, 3, \dots\right\}$ 的上确界与下确界，并用确界的 $\varepsilon$ 定义严格证明下确界的结论。（提示：分 $n$ 为奇数和偶数两列写出前几项看看走向，找见证元素时重点盯住奇数下标 $n = 2k + 1$。）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先列举前几项定位目标：当 $n = 1, 3, 5, \dots$（奇数）时，$a_n = -1 + 1 = 0,\ -1 + \frac{1}{3} = -\frac{2}{3},\ -1 + \frac{1}{5} = -\frac{4}{5}, \dots$，单调递减逼近 $-1$ 但始终大于 $-1$；当 $n = 2, 4, 6, \dots$（偶数）时，$a_n = 1 + \frac{1}{2} = \frac{3}{2},\ 1 + \frac{1}{4} = \frac{5}{4}, \dots$，第一项偶数项 $a_2 = \frac{3}{2}$ 就是全集最大项！因此 $\sup A = \frac{3}{2}$（甚至就是最大值），而 $\inf A = -1$（取不到，必须用 $\varepsilon$ 定义证）。

**完整解答**：集合 $A$ 的上确界为 $\sup A = \frac{3}{2}$（在 $n = 2$ 时取到最大值 $a_2 = 1 + \frac{1}{2} = \frac{3}{2}$），下确界为 $\inf A = -1$。下面用下确界定义严格证明 $\inf A = -1$：

- **验证 $-1$ 是下界**：对任意 $n \in \mathbb{N}^*$，由于 $(-1)^n \ge -1$ 且 $\frac{1}{n} > 0$，恒有

$$
a_n = (-1)^n + \frac{1}{n} \ge -1 + \frac{1}{n} > -1.
$$

故对一切 $x \in A$ 都有 $x \ge -1$。

- **验证 $-1$ 是最大下界**：任给 $\varepsilon > 0$，我们要在 $A$ 中找一个元素小于 $-1 + \varepsilon$。考虑奇数下标 $n = 2k + 1\ (k \in \mathbb{N}^*)$，此时 $a_{2k+1} = -1 + \frac{1}{2k+1}$。要使

$$
-1 + \frac{1}{2k + 1} < -1 + \varepsilon \iff 2k + 1 > \frac{1}{\varepsilon},
$$

只需取正整数 $k > \frac{1}{2\varepsilon}$（例如取 $k = \left[\frac{1}{2\varepsilon}\right] + 1$），令 $n_0 = 2k + 1 \in \mathbb{N}^*$，则 $a_{n_0} \in A$ 且满足

$$
a_{n_0} = -1 + \frac{1}{2k + 1} < -1 + \varepsilon.
$$

综合 1、2 两步，由下确界定义知 $\inf A = -1$。

**易错提醒**：很多同学看 $n=1$ 时最小似乎是 $0$，或者忘了 $n=2$ 有个 $1 + \frac{1}{2} = \frac{3}{2}$ 而误以为 $\sup A = 1$！遇到带 $(-1)^n$ 的集合，第一件事永远是把前 4 项 $a_1 = 0, a_2 = \frac{3}{2}, a_3 = -\frac{2}{3}, a_4 = \frac{5}{4}$ 亲手写出来。

</details>

**思考与小练 4**（2024 秋期中真题改编）：设 $A$ 为非空有界实数集，常数 $c \neq 0$，定义数集 $cA = \{cx : x \in A\}$。

**（1）当 $c > 0$ 时**：用确界定义证明 $\sup(cA) = c\sup A$；
**（2）当 $c < 0$ 时**：$\sup(cA)$ 等于 $c\sup A$ 还是 $c\inf A$？请给出简要理由。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：记 $\beta = \sup A$。要证 $c\beta$ 是 $cA$ 的上确界，严格对照定义的两步走——先证所有 $cx \le c\beta$，再对任意给定的 $\varepsilon > 0$，利用 $\frac{\varepsilon}{c} > 0$ 回到集合 $A$ 里借出见证元素 $x_0$。当 $c < 0$ 时乘以负数不等号反向，原来的下界会翻转成上界。

**完整解答**：

**（1）当 $c > 0$ 时**：因为 $A$ 非空有上界，由确界存在定理知 $\beta = \sup A$ 存在。

- **第一步（上界性）**：对任意 $y \in cA$，存在 $x \in A$ 使 $y = cx$。由 $x \le \beta$ 及 $c > 0$，得 $y = cx \le c\beta$，故 $c\beta$ 是 $cA$ 的一个上界。
- **第二步（最小上界性）**：任给 $\varepsilon > 0$，由于 $c > 0$，有 $\frac{\varepsilon}{c} > 0$。因为 $\beta = \sup A$，对正数 $\frac{\varepsilon}{c}$ 必存在 $x_0 \in A$，使得

$$
x_0 > \beta - \frac{\varepsilon}{c}.
$$

两边同乘正数 $c$，令 $y_0 = cx_0 \in cA$，即得

$$
y_0 = cx_0 > c\beta - \varepsilon.
$$

由上确界定义知 $\sup(cA) = c\beta = c\sup A$。

**（2）当 $c < 0$ 时**：**结论变为 $\sup(cA) = c\inf A$**（同理 $\inf(cA) = c\sup A$）。记 $\alpha = \inf A$，对任意 $x \in A$ 有 $x \ge \alpha$，乘负数 $c < 0$ 后不等号反转得 $cx \le c\alpha$；且对任意 $\varepsilon > 0$，由于 $-\frac{\varepsilon}{c} > 0$，存在 $x_0 \in A$ 使 $x_0 < \alpha + \left(-\frac{\varepsilon}{c}\right)$，同乘 $c < 0$ 得 $cx_0 > c\alpha - \varepsilon$，故 $\sup(cA) = c\inf A$。

**易错提醒**：特例 $c = -1$ 就是考场上最常用的**负集翻转公式** $\sup(-A) = -\inf A$。做题时拿具体区间 $A = [1, 3]$、$c = -2$ 心算验一下：$-2A = [-6, -2]$，它的上确界 $-2$ 显然等于 $(-2) \times 1 = c\inf A$，一秒就能防错。

</details>

## 常用重要不等式与平面极坐标系

### 四把高频放缩标尺

后面做极限夹逼、导数估值和积分不等式时，以下四组不等式随叫随到：

- **绝对值三角不等式**（处理 $|a_n - A|$ 拆项必用）：对任意 $a, b \in \mathbb{R}$，

$$
\bigl||a| - |b|\bigr| \le |a \pm b| \le |a| + |b|.
$$

- **Bernoulli（伯努利）不等式与二项放缩**（处理指数幂与 $\sqrt[n]{a}$ 极限的杀手锏）：当 $x > -1$ 且 $n \in \mathbb{N}^*$ 时，用数学归纳法易证

$$
(1 + x)^n \ge 1 + nx.
$$

如果 $h > 0$ 且 $n \ge 2$，一次项放缩有时压不住分母里的 $n$（比如证 $\lim_{n\to\infty} \frac{n}{(1+h)^n} = 0$），这时直接保留二项式展开的前三项，丢掉后面的正项：

$$
(1 + h)^n = 1 + nh + \frac{n(n - 1)}{2}h^2 + \cdots > \frac{n(n - 1)}{2}h^2.
$$

- **均值不等式链**（证明递推数列有界与最值估计）：对任意正实数 $a_1, a_2, \dots, a_n > 0$，调和平均 $H_n$、几何平均 $G_n$、算术平均 $A_n$ 与平方平均 $Q_n$ 满足

$$
\frac{n}{\dfrac{1}{a_1} + \dfrac{1}{a_2} + \cdots + \dfrac{1}{a_n}} \le \sqrt[n]{a_1 a_2 \cdots a_n} \le \frac{a_1 + a_2 + \cdots + a_n}{n} \le \sqrt{\frac{a_1^2 + a_2^2 + \cdots + a_n^2}{n}},
$$

当且仅当 $a_1 = a_2 = \cdots = a_n$ 时各处等号成立。

- **Cauchy-Schwarz（柯西-施瓦茨）不等式**：对任意实数 $a_i, b_i\ (i = 1, \dots, n)$，

$$
\left(\sum_{i=1}^n a_i b_i\right)^2 \le \left(\sum_{i=1}^n a_i^2\right)\left(\sum_{i=1}^n b_i^2\right).
$$

它的证明极其漂亮：若所有 $a_i = 0$ 显然成立；否则构造非负二次函数 $P(t) = \sum_{i=1}^n (a_i t + b_i)^2 = \left(\sum a_i^2\right)t^2 + 2\left(\sum a_i b_i\right)t + \left(\sum b_i^2\right) \ge 0$ 对一切 $t \in \mathbb{R}$ 恒成立，故判别式 $\Delta = 4\left(\sum a_i b_i\right)^2 - 4\left(\sum a_i^2\right)\left(\sum b_i^2\right) \le 0$，移项即得（第 7 章定积分的 Cauchy-Schwarz 不等式也是完全一样的配方法！）。

### 平面极坐标系

除了横平竖直的直角坐标 $(x, y)$，许多围绕原点旋转或具有径向对称的几何曲线用极坐标 $(r, \theta)$ 描述要清爽得多：从原点（极点）$O$ 引一条水平向右的极轴 $Ox$，平面上任一点 $P$ 由极径 $r$（到原点的距离）和极角 $\theta$（极轴逆时针转到 $OP$ 的有向角）确定。两套坐标的互化公式为：

$$
x = r\cos\theta, \qquad y = r\sin\theta, \qquad r^2 = x^2 + y^2, \qquad \tan\theta = \frac{y}{x}\ (x \neq 0).
$$

若限定 $r > 0,\ \theta \in [0, 2\pi)$，除极点外每个点的极坐标表示唯一；但在画极坐标曲线 $r = r(\theta)$ 时，有时也允许 $r < 0$（代表往角 $\theta$ 的反向延长线走 $|r|$ 距离）。第 8 章求面积和弧长最常考的三类极坐标图形可以先留个印象：

- **过极点的圆**：$r = 2a\cos\theta$（圆心在 $(a, 0)$，半径 $a$，注意 $\theta$ 从 $-\frac{\pi}{2}$ 到 $\frac{\pi}{2}$ 就已经画完一整圈，不是 $2\pi$！）；
- **心形线**：$r = a(1 + \cos\theta)\ (a > 0)$，关于极轴上下对称，$\theta \in [0, 2\pi]$ 扫过一周；
- **伯努利双纽线**：$r^2 = a^2\cos 2\theta\ (a > 0)$，由于要求 $\cos 2\theta \ge 0$，只在 $\theta \in [-\frac{\pi}{4}, \frac{\pi}{4}]$ 与 $[\frac{3\pi}{4}, \frac{5\pi}{4}]$ 两瓣内有图像，呈横躺的“$\infty$”字形。
