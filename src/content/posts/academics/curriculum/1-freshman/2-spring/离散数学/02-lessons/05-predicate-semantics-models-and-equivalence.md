---
title: "第 6 讲 · 一阶语义、有限模型反例与量词等值律"
description: "用论域、解释与变元赋值拆解塔斯基真值定义，厘清谓词重言式与永真式的真包含关系，熟练运用二元有限论域构造反例模型，彻底掌握量词否定、交换与分配律的方向边界"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

第五讲我们搭起了一阶公式的语法骨架。但和命题逻辑不同，给你一串一阶公式 $\forall x (P(x) \to Q(f(x), c))$，你没法直接画一张 $2^n$ 行的真值表——因为常元 $c$ 指谁、函词 $f$ 怎么算、谓词 $P, Q$ 代表什么关系、量词 $\forall x$ 到底要在多大的集合里遍历，全都是未知的！

这一讲我们把一阶逻辑的语义精确化。除了学会在给定模型（如自然数集、整数集、三元有限表格）中手算公式真值外，你将拿到整门课做证明与判断题最锋利的一把手术刀：**二元有限论域 $D = \{a, b\}$ 展开法**——凡是错误的量词分配或伪推论，$30$ 秒内就能捏出一个两元素的微型世界把它一击毙命。

## 从解释、结构到模型：塔斯基（Tarski）真值定义

要让一阶语言 $\mathcal{L}$ 的任意合式公式算出确定的真值 $0$ 或 $1$，我们需要分两步把“空的符号外壳”填满真实血肉：

### 第一步：给出结构 $\mathcal{S} = \langle D, I \rangle$（解释非逻辑符号）

1. 指定一个**非空个体论域 $D$**（**硬性约定：$D \neq \varnothing$！** 论域绝不允许为空集，否则“所有对象都满足 $P$ 蕴涵存在对象满足 $P$”都会失效）；
2. 给出**解释映射 $I$**，把语言中的三类非逻辑符号一一落地到 $D$ 上：
   - 每个个体常元 $c$ $\longmapsto$ 指派 $D$ 中的一个固定元素 $c^I \in D$；
   - 每个 $n$ 元函词 $f$ $\longmapsto$ 指派 $D$ 上的一个 $n$ 元函数 $f^I: D^n \to D$；
   - 每个 $n$ 元谓词 $P$ $\longmapsto$ 指派 $D$ 上的一个 $n$ 元关系 $P^I \subseteq D^n$（也可等价看作特征函数 $P^I: D^n \to \{0, 1\}$，元组属于该关系时取 $1$，否则取 $0$）。

### 第二步：给出变元赋值 $\sigma$，组成模型 $\mathcal{M} = \langle \mathcal{S}, \sigma \rangle$

结构 $\mathcal{S}$ 已经足以决定所有**闭公式（语句）**的真假；但如果公式里还有自由变元（如 $x < y$），还需给定一个**变元指派（赋值）** $\sigma: V \to D$，为每个个体变元 $x$ 临时指定论域中的一个元素 $\sigma(x) \in D$。北航课件将结构与赋值合称为**模型 $\mathcal{M} = \langle D, I, \sigma \rangle$**。

为了定义量词 $\forall x$ 和 $\exists x$ 的语义，我们引入一个极其好用的记号——**局部改值指派 $\sigma[x \mapsto d]$**（课件亦记作 $Q[x/d]$）：它表示保持除 $x$ 以外所有其他变元的赋值与 $\sigma$ 完全一致，**唯独把变元 $x$ 的值强行改成元素 $d \in D$**！

现在，项的值（个体 $\in D$）与公式的真值（$\in \{0, 1\}$）按结构递归水落石出：

1. **项的语义求值 $\sigma(t) \in D$**：
   - $\sigma(c) = c^I$；$\quad \sigma(x) = x^\sigma$；
   - $\sigma\bigl(f(t_1, \dots, t_n)\bigr) = f^I\bigl(\sigma(t_1), \dots, \sigma(t_n)\bigr)$。
2. **原子公式的真值**：

   $$
   \sigma\bigl(P(t_1, \dots, t_n)\bigr) = 1 \quad \Longleftrightarrow \quad \bigl(\sigma(t_1), \dots, \sigma(t_n)\bigr) \in P^I
   $$

3. **联结词的真值**：与命题逻辑完全一致（如 $\sigma(A \to B) = \sigma(A) \to \sigma(B)$）。
4. **全称量词与存在量词的真值（塔斯基定义的核心！）**：

$$
\sigma(\forall x A) = 1 \quad \Longleftrightarrow \quad \text{对论域 } D \text{ 中的每一个元素 } d \in D,\ \text{都有 } \sigma[x \mapsto d](A) = 1
$$

$$
\sigma(\exists x A) = 1 \quad \Longleftrightarrow \quad \text{在论域 } D \text{ 中至少存在一个元素 } d \in D,\ \text{使得 } \sigma[x \mapsto d](A) = 1
$$

特别地，当论域是有限集 $D = \{d_1, d_2, \dots, d_k\}$ 时，$\forall x$ 在语义上直接退化为**有限连合取**，$\exists x$ 直接退化为**有限连析取**：

$$
\forall x A(x) \;\text{在 } D \text{ 上同真假于}\; A(d_1) \land A(d_2) \land \dots \land A(d_k)
$$

$$
\exists x A(x) \;\text{在 } D \text{ 上同真假于}\; A(d_1) \lor A(d_2) \lor \dots \lor A(d_k)
$$

**真题最小算例**（2022 春北航期末论述第 3(b) 题原题）：求公式 $\forall x (P \to Q(x)) \lor R(a)$ 的真值，其中论域 $D = \{-2, 3, 6\}$，$P: 2 > 1$，$Q(x): x \le 3$，$R(x): x > 5$，常元 $a^I = 3$。

- 先算右支 $R(a)$：$\sigma(a) = 3$，代入 $R^I$ 检验“$3 > 5$”，为假，故 $\sigma(R(a)) = 0$。
- 再算左支 $\forall x (P \to Q(x))$：已知无变元命题 $P$（$2 > 1$）真值为 $1$。把论域三个元素逐一代入 $x$：
  - $d = -2$：$1 \to (-2 \le 3) \iff 1 \to 1 = 1$；
  - $d = 3$：$1 \to (3 \le 3) \iff 1 \to 1 = 1$；
  - $d = 6$：$1 \to (6 \le 3) \iff 1 \to 0 = 0$！（抓到一个反例 $d=6$，全称式当场判 $0$！）
- 汇总整式：$\sigma\bigl(\forall x (P \to Q(x)) \lor R(a)\bigr) = 0 \lor 0 = 0$。

**思考与小练 1**（2020 春北航期末论述第 2(b) 题原题——极其容易算反的陷阱题！）：在自然数论域 $\mathbb{N} = \{0, 1, 2, \dots\}$ 中令 $Q(x)$ 表示“$x$ 是自然数”，求下面这个语句的真值：

$$
\forall x \Bigl(Q(x) \to \exists y \bigl(Q(y) \to y < x\bigr)\Bigr)
$$

（提示：千万擦亮眼睛看内层括号！内层写的是 $Q(y) \to y < x$ 还是 $Q(y) \land y < x$？当 $x = 0$ 时再仔细算一遍！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第一讲我们见过 $\forall x (Q(x) \to \exists y (Q(y) \land y < x))$ 在 $\mathbb{N}$ 上因 $x=0$ 无更小自然数而为假；但这道 2020 春真题故意把内层的 $\land$ 改成了 $\to$！在自然数论域 $\mathbb{N}$ 上，对论域里每个元素 $d$，$Q(d)$ 都是真（$1$），仔细检验 $x = 0$！

**完整解答**：

1. 因为论域本身就是全体自然数集 $\mathbb{N}$，所以对论域中的**任意**个体 $d \in \mathbb{N}$，都有 $Q(d) = 1$。
2. 取 $x = 0 \in \mathbb{N}$：外层前件 $Q(0) = 1$。现在检验外层后件 $\exists y (Q(y) \to y < 0)$ 在 $\mathbb{N}$ 上是否为真：
   - 任取 $y = d \in \mathbb{N}$：由于 $d$ 是自然数，必有 $Q(d) = 1$，而 $d < 0$ 在自然数集上恒为 $0$！
   - 于是对**每一个** $d \in \mathbb{N}$，内层蕴涵式的值都是 $Q(d) \to (d < 0) = 1 \to 0 = 0$！
   - 既然没有任何 $d \in \mathbb{N}$ 能使内层取 $1$，当 $x=0$ 时 $\exists y (Q(y) \to y < 0) = 0$，导致 $Q(0) \to 0 = 1 \to 0 = 0$！
3. 因此，该公式在自然数论域 $\mathbb{N}$ 中的真值为 **$0$（假）**！（而在整数论域 $\mathbb{Z}$ 中，对任意整数 $x$，取 $y = x - 1 \in \mathbb{Z}$ 即可使 $1 \to 1 = 1$，故在 $\mathbb{Z}$ 中真值为 **$1$**。）

**易错提醒**：顺便思考一下——如果论域扩大成全体实数 $\mathbb{R}$，而 $Q(x)$ 仍然只表示“$x$ 是自然数”，刚才在 $x = 0$ 处还会为假吗？在 $\mathbb{R}$ 里只要挑一个非自然数 $y = 0.5$，就有 $Q(0.5) = 0$，内层 $0 \to (0.5 < 0) = 1$ 瞬间变真！这再次印证了第五讲的铁律：存在受限量化若误用 $\to$，一旦论域里有圈外元素就会失真。

</details>

## 一阶公式的语义分类：区分“永真式”与“重言式”

在命题逻辑里，“永真式”“有效式”和“重言式”三个词完全同义；但到了**一阶谓词逻辑**，北航尹宝林教材与期末试卷（2024 春判断第 8 题、第 7 次作业单选第 2 题）对**永真式**和**重言式**做了严格区分！

设 $Q$ 是一阶合式公式：

1. **在模型 $\mathcal{M}$ 中为真**：当前特定模型与赋值满足 $Q$（$\mathcal{M} \models Q$）；
2. **可满足式（Satisfiable）**：**至少存在一个**论域 $D$、解释 $I$ 和赋值 $\sigma$ 构成的模型的使 $\sigma(Q) = 1$；
3. **永真式 / 普遍有效式（Valid Formula）**：对**任意非空论域 $D$、任意解释 $I$ 和任意赋值 $\sigma$**，恒有 $\sigma(Q) = 1$（记作 $\models Q$）；
4. **永假式 / 矛盾式 / 不可满足式（Unsatisfiable）**：在一切模型与赋值下恒取 $0$；
5. **谓词重言式（Tautology Instance）**：由某个**命题逻辑重言式** $A(p_1, \dots, p_n)$，将其中每个命题变元 $p_i$ 同步代换为一阶公式 $B_i$ 所得的公式！

**必考结论：在一阶谓词逻辑中，重言式集合是永真式集合的真子集！**

- **为什么重言式必永真？** 比如命题重言式 $p \land q \leftrightarrow q \land p$，把 $p$ 换成 $\forall x R(x)$、$q$ 换成 $\exists x Q(x)$，得到 $\forall x R(x) \land \exists x Q(x) \leftrightarrow \exists x Q(x) \land \forall x R(x)$。无论模型怎么取，两边那两块各自算出同一个真值，由命题联结词交换律保证整式恒为 $1$。
- **为什么存在不是重言式的永真式？** 看最经典的反例：

$$
\forall x P(x) \to \exists x P(x)
$$

  在任何**非空论域** $D \neq \varnothing$ 中，若所有元素都满足 $P$，随便从非空的 $D$ 里摸出一个元素 $d_0$，它当然满足 $P$，所以该式是货真价实的**永真式**！但如果我们遮住量词内部结构，把 $\forall x P(x)$ 看成命题变元 $p$、把 $\exists x P(x)$ 看成另一个命题变元 $q$，它的命题骨架只是 $p \to q$——**$p \to q$ 显然不是命题重言式**！它的永真性依赖了量词语义与“论域非空”，因此它**是永真式，但不是重言式**！

## 量词核心等值律、顺序律与分配律全图谱

一阶逻辑的等值（$A \Leftrightarrow B$）与逻辑推论（$\Gamma \models B$）定义与命题逻辑完全平行：在**一切模型 $\mathcal{M} = \langle D, I, \sigma \rangle$** 下同真同假即为 $A \Leftrightarrow B$；满足 $\Gamma$ 的一切模型均满足 $B$ 即为 $\Gamma \models B$。

北航期末串讲把量词规律总结为三大模块，最关键的是**分清哪些是双向等值 $\Leftrightarrow$，哪些只是单向推论 $\models$（反向必错！）**：

### 模块一：量词否定律（德摩根律的无限推广，双向等值）

$$
\neg \forall x A(x) \Leftrightarrow \exists x \neg A(x), \qquad \neg \exists x A(x) \Leftrightarrow \forall x \neg A(x)
$$

直觉：“并非人人都及格”等于“存在至少一人不及格”；“不存在人及格”等于“所有人都不及格”。量词穿过否定号，**$\forall$ 与 $\exists$ 必定翻转**！

### 模块二：同名与异名双量词交换律（一双向、一单向！）

- **同种量词无条件自由交换（双向等值）**：

$$
\forall x \forall y R(x, y) \Leftrightarrow \forall y \forall x R(x, y), \qquad \exists x \exists y R(x, y) \Leftrightarrow \exists y \exists x R(x, y)
$$

- **异种量词只能从“存在全称”推向“全称存在”（严格单向！）**：

$$
\exists x \forall y R(x, y) \models \forall y \exists x R(x, y), \qquad \text{但反向 } \forall y \exists x R(x, y) \not\models \exists x \forall y R(x, y) \text{ ！}
$$

用一句生活大白话永远记牢：令 $R(x, y)$ 表示“钥匙 $x$ 能打开锁 $y$”。

- 左边 $\exists x \forall y R(x, y)$ 说的是“**有一把万能钥匙 $x$**，能打开大楼里所有的锁 $y$”；
- 右边 $\forall y \exists x R(x, y)$ 说的是“大楼里**每把锁 $y$ 都配有某把能开它的钥匙 $x$**（一锁一钥即可）”。

显然有万能钥匙当然每把锁都能开（左 $\models$ 右）；但每把锁各有自己的钥匙，绝推不出世上存在一把通开全楼的万能钥匙（右 $\not\models$ 左）！

### 模块三：量词对 $\land, \lor, \to$ 的分配律（两双向、两单向！）

| 量词与联结词组合 | 精确逻辑关系 | 核心直觉与见证分析 |
| --- | --- | --- |
| $\forall$ 对合取 $\land$ | **双向等值**：$\forall x \bigl(P(x) \land Q(x)\bigr) \Leftrightarrow \forall x P(x) \land \forall x Q(x)$ | “人人既高又帅” $\iff$ “人人都高”且“人人都帅” |
| $\exists$ 对析取 $\lor$ | **双向等值**：$\exists x \bigl(P(x) \lor Q(x)\bigr) \Leftrightarrow \exists x P(x) \lor \exists x Q(x)$ | “有人会唱歌或跳舞” $\iff$ “有人会唱歌”或“有人会跳舞” |
| $\exists$ 对合取 $\land$ | **仅左向右单向**：$\exists x \bigl(P(x) \land Q(x)\bigr) \models \exists x P(x) \land \exists x Q(x)$（**反向不成立！**） | 左边要求**同一个人**既会唱又会跳；右边只说班里有人会唱、有人会跳（完全可以是两个人！） |
| $\forall$ 对析取 $\lor$ | **仅左向右单向**：$\forall x P(x) \lor \forall x Q(x) \models \forall x \bigl(P(x) \lor Q(x)\bigr)$（**反向不成立！**） | 右边说“每个人要么是男生要么是女生”（真）；左边却说“全班清一色全是男生，或者全班清一色全是女生”（男女混班立刻假！） |
| $\forall$ 对蕴涵 $\to$ | **仅左向右单向**：$\forall x \bigl(P(x) \to Q(x)\bigr) \models \forall x P(x) \to \forall x Q(x)$，且 $\forall x \bigl(P(x) \to Q(x)\bigr) \models \exists x P(x) \to \exists x Q(x)$（反向均不成立！） | 特别警惕更狠的伪分配：$\exists x P(x) \to \forall x Q(x) \models \forall x(P(x) \to Q(x))$ 成立，但其反向不成立！ |

## 必杀技：二元有限论域 $D = \{a, b\}$ 构造反例模型

在考场上遇到“判断下列谓词等值式 / 推论式是否成立，不成立请给出反例”（2016、2018、2020、2022、2024 春**每年必考**！），千万不要用自然语言空谈“男生女生”或“钥匙和锁”——阅卷标准答案要求写出**规范的数学解释模型 $\mathcal{M} = \langle D, I \rangle$**！

我给你总结一套百试百灵的**四步标准反例构造法**：

1. **固定取最小二元论域 $D = \{a, b\}$**（其中 $a, b$ 为两个不同元素；只有涉及单元素无法区分的两个见证时才需要 $2$ 个元素，基本覆盖 $99\%$ 的考题！）；
2. **把公式里的 $\forall x$ 改写成 $X(a) \land X(b)$，把 $\exists x$ 改写成 $X(a) \lor X(b)$**，瞬间把神秘的一阶公式扒皮成只含 $P(a), P(b), Q(a), Q(b)$ 的普通命题逻辑公式！
3. **按“前提（或等值一边）取 $1$，结论（或另一边）取 $0$”给 $P(a), P(b), Q(a), Q(b)$ 填 $0$ 和 $1$**；
4. **把填好的 $0/1$ 表规范抄上答卷，一步步写出两边的求值结果**！

**真题完整示范 1**：证明 $\forall x (Q(x) \lor R(x)) \not\models \forall x Q(x) \lor \forall x R(x)$（2018、2020 春判断压轴原题）。

- **答卷标准写法**：取非空论域 $D = \{a, b\}$，定义解释 $I$ 如下：

$$
Q^I(a) = 1,\quad Q^I(b) = 0; \qquad R^I(a) = 0,\quad R^I(b) = 1.
$$

  （即 $Q^I = \{a\},\ R^I = \{b\}$，让 $a, b$ 一人占一头！）

- **求值验证**：
  - 在该解释下，对 $x = a$ 有 $Q^I(a) \lor R^I(a) = 1 \lor 0 = 1$；对 $x = b$ 有 $Q^I(b) \lor R^I(b) = 0 \lor 1 = 1$。故对一切 $d \in D$ 均有 $Q^I(d) \lor R^I(d) = 1$，左边前提真值为 **$\sigma\bigl(\forall x(Q(x) \lor R(x))\bigr) = 1$**。
  - 另一方面，因 $Q^I(b) = 0$，故 $\sigma(\forall x Q(x)) = 0$；因 $R^I(a) = 0$，故 $\sigma(\forall x R(x)) = 0$。于是右边结论真值为 **$\sigma(\forall x Q(x) \lor \forall x R(x)) = 0 \lor 0 = 0$**。
- **结论**：存在解释使前提为 $1$ 而结论为 $0$，故推论不成立！

**真题完整示范 2**：证明 $\forall y \exists x P(x, y) \not\models \exists x \forall y P(x, y)$（2022 春判断第 2 题原题）。

- **答卷标准写法**：取论域 $D = \{a, b\}$，将二元谓词 $P$ 解释为相等关系（主对角线为 $1$、副对角线为 $0$）：

$$
P^I(a, a) = 1,\quad P^I(b, b) = 1,\quad P^I(a, b) = 0,\quad P^I(b, a) = 0.
$$

- **求值验证**：
  - 看左边 $\forall y \exists x P(x, y)$：当 $y = a$ 时，存在 $x = a$ 使 $P^I(a, a) = 1$；当 $y = b$ 时，存在 $x = b$ 使 $P^I(b, b) = 1$。故对每个 $y \in D$ 均有 $\exists x P(x, y)$ 为真，左边真值为 **$1$**。
  - 看右边 $\exists x \forall y P(x, y)$：当 $x = a$ 时，因 $P^I(a, b) = 0$，故 $\forall y P(a, y)$ 为 $0$；当 $x = b$ 时，因 $P^I(b, a) = 0$，故 $\forall y P(b, y)$ 也为 $0$。没有任何 $x \in D$ 能使 $\forall y P(x, y)$ 为真，右边真值为 **$0$**！
- **结论**：左边为 $1$ 而右边为 $0$，故推论不成立！

**思考与小练 2**（2024 春第 7 次作业单选第 5 题——极隐蔽的“带负号单向推论”找错题！）：某同学试图证明 $\forall x (G(x) \lor H(x)) \models \forall x G(x) \lor \forall x H(x)$，写出了以下六步推导：

$$
\begin{aligned}
\forall x (G(x) \lor H(x)) &\models \neg\neg \forall x (G(x) \lor H(x)) && \text{(1)} \\
&\models \neg \exists x \neg (G(x) \lor H(x)) && \text{(2)} \\
&\models \neg \exists x (\neg G(x) \land \neg H(x)) && \text{(3)} \\
&\models \neg \bigl(\exists x \neg G(x) \land \exists x \neg H(x)\bigr) && \text{(4)} \\
&\models \neg \exists x \neg G(x) \lor \neg \exists x \neg H(x) && \text{(5)} \\
&\models \forall x G(x) \lor \forall x H(x) && \text{(6)}
\end{aligned}
$$

我们刚才已经用二元反例证过最终结论是错的！请揪出这六步里**究竟是从哪一步推哪一步时犯了致命逻辑错误**，并说明为什么会错！

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：(1)(2)(3)(5)(6) 用的都是双向等值式 $\Leftrightarrow$，唯独第 (3) 步到第 (4) 步在最外层套着一个否定号 $\neg$ 的情况下，对里面的 $\exists x (\neg G(x) \land \neg H(x))$ 用了单向推论！回忆逆否律：$A \models B$ 能推出 $\neg A \models \neg B$ 吗？！

**完整解答**：

- **错误发生在第 (3) 步推向第 (4) 步！**
- **病因拆解**：在不带外层否定号时，确实有单向推论：

$$
\exists x (\neg G(x) \land \neg H(x)) \models \exists x \neg G(x) \land \exists x \neg H(x)
$$

  但是，由 $A \models B$（即 $\models A \to B$），两边取逆否只能得到 **$\neg B \models \neg A$**（方向彻底反过来了！），而**绝不能**推出 $\neg A \models \neg B$！

- 因此，套上外层负号后，正确的蕴涵方向恰恰是第 (4) 式 $\models$ 第 (3) 式，而不是第 (3) 式 $\models$ 第 (4) 式！

**易错提醒**：等值替换定理之所以允许在任意深层子公式（哪怕套着奇数个 $\neg$ 或放在 $\to$ 的前件里）原地替换，是因为 $A \Leftrightarrow B$ 双向保值；而**单向蕴涵 $A \models B$ 一旦嵌进否定号 $\neg$ 或蕴涵前件 $\dots \to C$（反变位置），推论箭头方向必须翻转**！

</details>

**思考与小练 3**（综合 2022 春期末证明第 3 题 & 2024 春第 13 次作业判断第 4 题）：判断下列两个推论是否成立；若成立请用语义定义证明，若不成立请在 $D = \{a, b\}$ 上构造反例模型：
(1) $\exists x (P(x) \to Q(x)),\ \exists x P(x) \models \exists x Q(x)$；
(2) $\exists x A(x) \to \forall x B(x) \models \forall x (A(x) \to B(x))$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第 (1) 题注意两个 $\exists x$ 可以挑不同的元素当见证！想让结论 $\exists x Q(x) = 0$，必须令 $Q(a)=Q(b)=0$，再看能不能让两个前提都取 $1$。第 (2) 题假设某模型满足前提，任取元素 $d \in D$ 验证 $A(d) \to B(d) = 1$（只需考虑 $A(d)=1$ 的情况！）。

**完整解答**：

1. **第 (1) 题：不成立！**
   - **构造二元反例模型**：取论域 $D = \{a, b\}$，定义解释 $I$ 为：

   $$
   P^I(a) = 1,\quad P^I(b) = 0; \qquad Q^I(a) = 0,\quad Q^I(b) = 0.
   $$

   - **验证**：
     - 前提一 $\exists x (P(x) \to Q(x))$：取见证 $x = b$，有 $P^I(b) \to Q^I(b) = 0 \to 0 = 1$，故前提一真值为 **$1$**！
     - 前提二 $\exists x P(x)$：取见证 $x = a$，有 $P^I(a) = 1$，故前提二真值为 **$1$**！
     - 结论 $\exists x Q(x)$：因 $Q^I(a) = Q^I(b) = 0$，故结论真值为 **$0$**！
   - 两个前提靠不同元素打配合各自混过了关，结论却全假，故推论不成立！（对比：若是 $\forall x(P(x)\to Q(x)), \exists x P(x) \models \exists x Q(x)$ 则必成立。）
2. **第 (2) 题：成立！**
   - **语义证明**：任取模型 $\mathcal{M} = \langle D, I, \sigma \rangle$ 使得前提 $\sigma(\exists x A(x) \to \forall x B(x)) = 1$。我们要证对任意 $d \in D$，均有 $\sigma[x \mapsto d](A(x) \to B(x)) = 1$。
   - 任取 $d \in D$，分两种情况讨论：
     - 若 $\sigma[x \mapsto d](A(x)) = 0$：由蕴涵定义，前件为 $0$ 时 $\sigma[x \mapsto d](A(x) \to B(x)) = 0 \to \sigma[x \mapsto d](B(x)) = 1$ 直接成立；
     - 若 $\sigma[x \mapsto d](A(x)) = 1$：因 $d \in D$ 见证了 $A(x)$，故必有 $\sigma(\exists x A(x)) = 1$！结合前提 $\sigma(\exists x A(x)) \to \sigma(\forall x B(x)) = 1$，推得 $\sigma(\forall x B(x)) = 1$；再由全称量词语义，对特定元素 $d$ 亦有 $\sigma[x \mapsto d](B(x)) = 1$，故 $1 \to 1 = 1$！
   - 综上，对一切 $d \in D$ 均有 $\sigma[x \mapsto d](A(x) \to B(x)) = 1$，即 $\sigma(\forall x(A(x) \to B(x))) = 1$。证毕！（顺带记住：在 2022 春真题中，根据一阶逻辑完备性定理，由语义推论成立可直接断定语法推演 $\exists x A(x) \to \forall x B(x) \vdash \forall x(A(x) \to B(x))$ 也成立！）

**易错提醒**：第 (1) 题是期末超高频坑题——看到 $P \to Q$ 和 $P$ 千万别条件反射用 MP！套上两个独立的 $\exists x$ 后，左边的 $x$ 和右边的 $x$ 根本不需要指向同一个对象！

</details>
