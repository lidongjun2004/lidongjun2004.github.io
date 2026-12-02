---
title: "第 7 讲 · 前束范式、Skolem 标准形与形式化应用"
description: "掌握约束变元换名规则与前束范式化归算法（攻克蕴涵前件量词外提变号陷阱），透彻理解 Skolem 化消存在量词为何只保可满足性不保永真性，贯通数学分析极限定义与数据库约束表达"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

在一阶公式里，量词 $\forall x$ 和 $\exists y$ 可以埋在任意深度的否定、析取和蕴涵括号里，比如 $\forall x A(x) \to (\exists y B(y) \to \forall z C(x, z))$。这种嵌套结构不仅让人一眼看不出谁依赖谁，更让第十一讲的机器自动推理无从下手。

为此，我们需要分两步对任意一阶公式做“外科整形手术”：

1. **前束范式（Prenex Normal Form, PNF）**：保持**严格的逻辑等值（$\Leftrightarrow$）**，把所有深埋在内部的量词统统拔到公式最左端排成一排，让右边剩下一块干干净净的无量词母式；
2. **Skolem 标准形（Skolem Normal Form）**：放弃逻辑等值，改抓**可满足性等价（Equisatisfiability）**，用新常元和新函数把讨厌的存在量词 $\exists$ 彻底消灭掉！

这两步手术是期末语义计算大题（如 2024 春第四大题第 4 题）与一阶归结反演的必经之路。

## 换名规则与前束范式化归算法

### 什么是前束范式

如果一个一阶公式具有如下标准形状：

$$
Q_1 x_1 Q_2 x_2 \dots Q_n x_n \, M(x_1, x_2, \dots, x_n, y_1, \dots, y_k)
$$

其中每个 $Q_i \in \{\forall, \exists\}$（$n \ge 0$），指导变元 $x_1, \dots, x_n$ 互不相同，而后面的**母式（Matrix / 基式）$M$ 中不含任何量词**，就称该公式处于**前束范式**。（特别地，本来就不含量词的公式自身就是 $n = 0$ 的前束范式。）

### 准备动作：约束变元换名规则（$\alpha$-转换）

在把量词往外拔之前，如果两个不同量词绑了同一个字母（如 $\forall x P(x) \lor \exists x Q(x)$），或者约束变元跟旁边的自由变元撞了名（如 $\forall x P(x) \lor R(x)$），直接把 $\forall x$ 拔到最前面就会把无辜的右半支非法吞并！

**换名规则**：设 $(\forall x A)$（或 $(\exists x A)$）是公式 $F$ 的子公式，$z$ 是在 $A$ 中**完全没有出现过**的新鲜变元，将 $(\forall x A)$ 替换为 $(\forall z\, A[x/z])$（即将该量词及其辖域 $A$ 内受它约束的所有 $x$ 同步改为 $z$），所得新公式与原公式严格逻辑等值。

### 辖域扩张公式（北航串讲“八项注意”与蕴涵前件变号铁律！）

设变元 **$x$ 不在公式 $R$ 中自由出现**（即 $x \notin \mathrm{Var}(R)$，这是下面全部八条公式生效的生命线！）。

前四条（跨 $\land$ 和 $\lor$）完全顺应直觉，量词原样往外提：

$$
\begin{aligned}
(\forall x Q(x)) \land R &\Leftrightarrow \forall x \bigl(Q(x) \land R\bigr), & (\forall x Q(x)) \lor R &\Leftrightarrow \forall x \bigl(Q(x) \lor R\bigr), \\
(\exists x Q(x)) \land R &\Leftrightarrow \exists x \bigl(Q(x) \land R\bigr), & (\exists x Q(x)) \lor R &\Leftrightarrow \exists x \bigl(Q(x) \lor R\bigr).
\end{aligned}
$$

后四条（跨蕴涵箭头 $\to$）藏着考场上**十个人有八个栽跟头的头号大坑**！请盯紧量词是在 $\to$ 的**右边（后件）**还是**左边（前件）**：

- **量词在蕴涵后件（右边）——量词不变号**：

$$
R \to \forall x Q(x) \Leftrightarrow \forall x \bigl(R \to Q(x)\bigr), \qquad R \to \exists x Q(x) \Leftrightarrow \exists x \bigl(R \to Q(x)\bigr)
$$

- **量词在蕴涵前件（左边）——拔出来必须翻转量词（$\forall \leftrightarrow \exists$）！**

$$
(\forall x Q(x)) \to R \Leftrightarrow \exists x \bigl(Q(x) \to R\bigr), \qquad (\exists x Q(x)) \to R \Leftrightarrow \forall x \bigl(Q(x) \to R\bigr)
$$

**为什么前件里的量词拔出来非要变号不可？** 千万别死背，花 $5$ 秒钟把 $\to$ 展开成 $\neg \dots \lor R$ 就水落石出了！

$$
(\forall x Q(x)) \to R \;\Leftrightarrow\; \neg(\forall x Q(x)) \lor R \;\Leftrightarrow\; (\exists x \neg Q(x)) \lor R \;\Leftrightarrow\; \exists x (\neg Q(x) \lor R) \;\Leftrightarrow\; \exists x (Q(x) \to R)
$$

原来蕴涵前件自带一层隐藏的否定号 $\neg$！量词冲破前件外壳时，本质上穿过了一次否定号，由量词否定律自然要从 $\forall$ 翻成 $\exists$、从 $\exists$ 翻成 $\forall$！

### 零失误求前束范式的固定四步流水线

既然留着 $\to$ 和 $\leftrightarrow$ 极易在变号上翻车，最稳妥的考场标准做法是**干脆第一步就把 $\to, \leftrightarrow, \oplus$ 全部拆成 $\neg, \land, \lor$**，从根源上消灭前件变号陷阱！

1. **第 1 步（消去 $\to, \leftrightarrow, \oplus$）**：用 $A \to B \Leftrightarrow \neg A \lor B$ 以及 $A \leftrightarrow B \Leftrightarrow (\neg A \lor B) \land (\neg B \lor A)$。（**切忌对双条件 $\leftrightarrow$ 直接提量词！** $\forall x Q(x) \leftrightarrow R$ 拆开后，左边 $Q(x)$ 一正一反，需要提成**两个**不同变元的量词！）
2. **第 2 步（否定内移至原子公式前）**：反复用德摩根律、双重否定律及 $\neg\forall x A \Leftrightarrow \exists x \neg A$、$\neg\exists x A \Leftrightarrow \forall x \neg A$，得到否定范式（NNF）。
3. **第 3 步（标准化变元换名）**：检查每一个量词，保证不同量词指导变元互不重名，且与全式所有自由变元均不重名。
4. **第 4 步（逐层外提量词并整理母式）**：此时式子里只剩 $\land, \lor$ 且变元全不冲突，所有量词无需变号直接往最左端外提！若题目还要求“母式化为合取范式（CNF）”，最后对无量词母式用分配律化成 CNF 即可。

注意：**同一个公式的前束范式通常不唯一！** 例如 $(\forall x P(x)) \lor (\exists y Q(y))$ 外提时先提 $x$ 得 $\forall x \exists y (P(x) \lor Q(y))$，先提 $y$ 则得 $\exists y \forall x (P(x) \lor Q(y))$，二者都完全正确且彼此等值（但稍后做 Skolem 化时，把 $\exists$ 尽量往左提能减少 Skolem 函数的元数！）。

**思考与小练 1**（2024 春北航期末计算第 4(1) 题原题）：设公式 $F_2 = \exists z \bigl(P(z) \land \forall y (\forall x Q(x, y) \leftrightarrow R(z, y))\bigr)$。请严格按四步流水线将 $F_2$ 转化为**母式为合取范式的前束范式** $F_3$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：难点在内层的双条件 $\forall x Q(x, y) \leftrightarrow R(z, y)$！千万不能只用一个 $x$ 外提，必须先拆成 $(\forall x Q(x, y) \to R(z, y)) \land (R(z, y) \to \forall x Q(x, y))$——拆开后你会发现前一个 $\forall x$ 在前件会翻成 $\exists x$，后一个 $\forall x$ 在后件保留为 $\forall u$（必须换名区分）！

**完整解答**：

1. **拆解双条件与蕴涵**：

   $$
   \begin{aligned}
   \forall x Q(x, y) \leftrightarrow R(z, y) &\Leftrightarrow \bigl(\forall x Q(x, y) \to R(z, y)\bigr) \land \bigl(R(z, y) \to \forall x Q(x, y)\bigr) \\
   &\Leftrightarrow \bigl(\neg \forall x Q(x, y) \lor R(z, y)\bigr) \land \bigl(\neg R(z, y) \lor \forall x Q(x, y)\bigr)
   \end{aligned}
   $$

2. **内推否定号**：將第一项的 $\neg \forall x Q(x, y)$ 化为 $\exists x \neg Q(x, y)$：

   $$
   \bigl(\exists x \neg Q(x, y) \lor R(z, y)\bigr) \land \bigl(\neg R(z, y) \lor \forall x Q(x, y)\bigr)
   $$

3. **标准化变元换名**：两个关于 $x$ 的量词同处一式，将第二个 $\forall x Q(x, y)$ 改名为 $\forall u Q(u, y)$，代回原大公式 $F_2$：

   $$
   F_2 \Leftrightarrow \exists z \Bigl(P(z) \land \forall y \bigl((\exists x \neg Q(x, y) \lor R(z, y)) \land (\neg R(z, y) \lor \forall u Q(u, y))\bigr)\Bigr)
   $$

4. **逐层外提量词并检查母式 CNF**：因 $z, y, x, u$ 互不重名且无其他自由冲突，先将 $\exists x, \forall u$ 提到 $\forall y$ 内，再连同 $\forall y$ 一并提到 $P(z) \land \dots$ 前（因为 $y, x, u \notin \mathrm{Var}(P(z))$）：

   $$
   F_3 = \exists z \forall y \exists x \forall u \Bigl(P(z) \land \bigl(\neg Q(x, y) \lor R(z, y)\bigr) \land \bigl(\neg R(z, y) \lor Q(u, y)\bigr)\Bigr)
   $$

   检查母式：恰好由三个简单析取子句 $P(z)$、$(\neg Q(x, y) \lor R(z, y))$、$(\neg R(z, y) \lor Q(u, y))$ 合取而成，已经是标准的合取范式！

**易错提醒**：这道 2024 春真题是检验基本功的试金石。如果看到 $\forall x Q(x,y) \leftrightarrow R(z,y)$ 偷懒没拆 $\leftrightarrow$ 就直接把 $\forall x$ 提到外面，就会漏掉一整条 $\exists x$ 链，后面第二小问求 Skolem 范式也会全盘皆错！

</details>

## Skolem 标准形：消去存在量词与“只保可满足性”之谜

拿到前束范式后，量词串里还混杂着 $\forall$ 和 $\exists$。全称量词 $\forall x$ 很讨喜，因为“对任意 $x$ 都成立”意味着我们可以随便拿任何项代入 $x$；而存在量词 $\exists y$ 很麻烦，它只说“存在某个未知的见证 $y$”，却没给这个见证起名字！

挪威逻辑学家 Skolem 提出了一个绝妙的主意：**既然存在某个见证对象使公式成真，那我们干脆直接在语言里发明一个新符号（常元或函数），专门用来指代这个见证对象，不就能把 $\exists y$ 彻底抹掉了吗？**

### 消去存在量词的左向右扫描算法

设闭公式 $A$ 已化为前束范式 $Q_1 x_1 Q_2 x_2 \dots Q_n x_n \, M$（且母式 $M$ 已化为合取范式 CNF）。我们**从左往右**依次扫描每一个存在量词 $\exists y$：

1. **情形一（$\exists y$ 左边没有任何全称量词 $\forall$）**：
   例如 $\exists y \forall x P(x, y)$。这里的见证 $y$ 是先于所有 $x$ 挑出来的固定个体，不依赖任何变量。我们直接引入一个**在原公式中从未出现过的新常元 $c$**（Skolem 常元），删去 $\exists y$ 并将母式中所有的 $y$ 替换为 $c$，得到 $\forall x P(x, c)$。（若开头连续有多个存在量词 $\exists y_1 \exists y_2 \forall x \dots$，则分别换成**互不相同**的新常元 $c_1, c_2$！）

2. **情形二（$\exists y$ 左边已经排着全称量词 $\forall x_1 \forall x_2 \dots \forall x_k$，$k \ge 1$）**：
   例如 $\forall x \exists y (x < y)$。这时见证 $y$ 的选取**依赖于前面 $x$ 取了什么值**（不同的 $x$ 要配不同的 $y$，不能硬塞同一个常元 $c$！）。于是我们引入一个**在原公式中从未出现过的新 $k$ 元函词 $f(x_1, \dots, x_k)$**（Skolem 函数，精准把左边现存的所有全称变元全部收作自变量！），删去 $\exists y$ 并将母式中所有的 $y$ 替换为 $f(x_1, \dots, x_k)$！

把所有 $\exists$ 全部消光后，剩下的**母式为合取范式的无 $\exists$ 前束范式** $\forall x_1 \dots \forall x_m \, M_{\mathrm{CNF}}$，就称为原公式的 **Skolem 标准形（斯科伦范式）**。

**紧接刚才 2024 春真题第 4(2) 问**：写出 $F_3 = \exists z \forall y \exists x \forall u \bigl(P(z) \land (\neg Q(x, y) \lor R(z, y)) \land (\neg R(z, y) \lor Q(u, y))\bigr)$ 的 Skolem 范式 $F_4$！

- 从左往右看第一个存在量词 **$\exists z$**：它左边**没有**任何全称量词，用新常元 $c$ 替换 $z$，式子变为：

  $$
  \forall y \exists x \forall u \bigl(P(c) \land (\neg Q(x, y) \lor R(c, y)) \land (\neg R(c, y) \lor Q(u, y))\bigr)
  $$

- 继续往右看第二个存在量词 **$\exists x$**：此时它左边排着**一个**全称量词 $\forall y$（注意 $\forall u$ 在它右边，不能算进去！$z$ 已经消成常元了，也不用算！），因此引入新的一元函词 $f(y)$ 替换 $x$，一步到位写出最终 Skolem 范式：

$$
F_4 = \forall y \forall u \Bigl(P(c) \land \bigl(\neg Q(f(y), y) \lor R(c, y)\bigr) \land \bigl(\neg R(c, y) \lor Q(u, y)\bigr)\Bigr)
$$

### 核心灵魂拷问：为什么 Skolem 化只保可满足性，不保逻辑等价与永真性

2024 春期末判断第 7 题考道：“任何谓词逻辑合式公式都有与之等值的无 $\exists$ 前束范式（$\times$）。”北航归结法课件第 39 页专门用了一个极简例子把这件事彻底讲穿了——请你务必亲手算一遍这个例子：

取永真式 $A = (\forall x P(x)) \to P(a)$（其中 $a$ 是原语言里已有的常元）。

1. **显然 $A$ 是永真式（$\models A$）**：在任何模型里，若所有元素都满足 $P$，$a$ 当然满足 $P$。
2. **求 $A$ 的前束范式**：由于 $\forall x$ 在蕴涵前件里，拔出来变号为 $\exists x (P(x) \to P(a)) \Leftrightarrow \exists x (\neg P(x) \lor P(a))$（至此仍是逻辑等值的，依然永真）。
3. **做 Skolem 化消去 $\exists x$**：$\exists x$ 左边无 $\forall$，引入一个**不同于 $a$ 的新常元 $b$**，得到 Skolem 范式：

   $$
   A_{\mathrm{Skolem}} = \neg P(b) \lor P(a) \quad \text{（即 } P(b) \to P(a) \text{）}
   $$

4. **震惊的对比出现了**：请问 $P(b) \to P(a)$ 还是永真式吗？！**根本不是！** 取二元论域 $D = \{1, 2\}$，令 $b^I = 1, a^I = 2$，规定 $P^I(1) = 1, P^I(2) = 0$，立刻算出 $P(b) \to P(a) = 1 \to 0 = 0$！

**底层机制彻底拆解**：

- **为什么 $A_{\mathrm{Skolem}} \models A$ 成立，但 $A \not\models A_{\mathrm{Skolem}}$？**
  假设某模型 $\mathcal{M}$ 满足 $A_{\mathrm{Skolem}}$（比如 $P(b) \to P(a)$ 为真），那么 $b^I$ 就是活生生的见证，当然能推出 $\exists x (P(x) \to P(a))$ 在 $\mathcal{M}$ 中也为真（所以 **$A_{\mathrm{Skolem}}$ 可满足 $\implies$ $A$ 可满足**，且 $A_{\mathrm{Skolem}} \models A$）。
  反过来，如果某模型 $\mathcal{M}_0$ 满足 $\exists x (P(x) \to P(a))$，它只保证论域里**有某个元素 $d_0$** 能当见证；但假如有人故意恶作剧，把新常元 $b$ 偏偏指派给了另一个**不当见证的元素 $d_1$**（比如上面把 $b$ 指给了 $1$ 而不是指给 $2$），在这个恶作剧模型下 $A$ 为真而 $A_{\mathrm{Skolem}}$ 却为假！所以两者**绝不逻辑等值**，永真性也被破坏了！

- **那为什么“$A$ 可满足 $\implies A_{\mathrm{Skolem}}$ 可满足”依然成立？**
  因为“可满足”只要求**存在至少一个模型**！既然新常元 $b$（或新函词 $f$）在原公式 $A$ 里**从未出现过**，我们手里握着对 $b$（或 $f$）的自由解释权——只要把原模型 $\mathcal{M}_0$ 里的其他解释原封不动留着，专门把新符号 $b^I$ 精准绑定到那个真正的见证元素 $d_0$ 上（对函词则是利用选择公理，对每个输入 $(d_1, \dots, d_k)$ 把 $f^I(d_1, \dots, d_k)$ 绑定到对应的见证元素上），改造出来的新模型就稳稳满足 $A_{\mathrm{Skolem}}$！

总结成考场保命口诀：

$$
A_{\mathrm{Skolem}} \models A,\qquad A \not\Leftrightarrow A_{\mathrm{Skolem}},\qquad \operatorname{Sat}(A) \iff \operatorname{Sat}(A_{\mathrm{Skolem}})
$$

（顺带呼应 2024 春压轴第 5 题：如果我们想用于直接证永真性，可以对偶地定义消去 $\forall$、只留前置 $\exists$ 的“$\exists$-前束范式”——它恰恰是先把 $\neg A$ 做标准 Skolem 化消去 $\exists$，再整体取反回来，因而保持原式的**永真性**！而在第十一讲归结法里，因为我们总是先对结论取否定变成证“不可满足性”，标准消 $\exists$ 的 Skolem 范式保持可满足性就天衣无缝够用了！）

**思考与小练 2**：求公式 $A = \forall x \exists y P(x, y) \to \exists u \forall v Q(u, v)$ 的前束范式与 Skolem 标准形，并特别注意：前件里的 $\forall x \exists y$ 拔到整个蕴涵式外面时变成了什么量词！

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：老老实实先把 $\to$ 化成 $\neg (\forall x \exists y P(x, y)) \lor \exists u \forall v Q(u, v)$，把 $\neg$ 推进去让 $\forall x \exists y$ 翻转成 $\exists x \forall y$！如果你想省减少 Skolem 函数元数，外提时可以先提 $\exists x, \exists u$ 再提 $\forall y, \forall v$！

**完整解答**：

1. **消蕴涵并内移否定**：

   $$
   \begin{aligned}
   A &\Leftrightarrow \neg\bigl(\forall x \exists y P(x, y)\bigr) \lor \exists u \forall v Q(u, v) \\
   &\Leftrightarrow \exists x \forall y \neg P(x, y) \lor \exists u \forall v Q(u, v)
   \end{aligned}
   $$

2. **外提量词得前束范式**（变元 $x, y, u, v$ 已互不相同）：
   - **写法一（按原左右顺序外提）**：$\exists x \forall y \exists u \forall v \bigl(\neg P(x, y) \lor Q(u, v)\bigr)$。此时 Skolem 化：$\exists x$ 换新常元 $a$，$\exists u$ 左边有 $\forall y$ 故换一元新函词 $f(y)$，得 $\forall y \forall v (\neg P(a, y) \lor Q(f(y), v))$。
   - **写法二（优化策略：把两个独立的 $\exists$ 都先提到最左边！）**：由于 $\exists u \forall v Q(u, v)$ 不含 $x, y$，完全可以先提 $\exists x$ 和 $\exists u$，再提 $\forall y$ 和 $\forall v$：

   $$
   A \Leftrightarrow \exists x \exists u \forall y \forall v \bigl(\neg P(x, y) \lor Q(u, v)\bigr)
   $$

     此时两个存在量词左边**都没有全称量词**，只需引入两个新常元 $a, b$ 即可得到更简洁的 Skolem 标准形：

$$
A_{\mathrm{Skolem}} = \forall y \forall v \bigl(\neg P(a, y) \lor Q(b, v)\bigr)
$$

**易错提醒**：两种写法都是完全正确的 Skolem 标准形（再次印证前束范式与 Skolem 范式都不唯一），但在第十一讲手算归结时，**外提量词优先把 $\exists$ 往左排**能把函数降维成常元，大幅减少合一运算量！另外，两个不同的 $\exists x, \exists u$ 必须换**两个不同的新常元 $a, b$**，绝不能共用同一个常元 $a$！

</details>

## 形式化威力展示：数学分析极限与关系数据库约束

北航课件在第 3 章末尾与期末真题（如 2024 春判断第 9 题）中特别强调了用一阶量词精准刻画高等数学与计算机核心概念。

### 微积分极限与连续的量词博弈（2024 春真题陷阱拆解）

在实数域 $\mathbb{R}$（配合自然数谓词或子域）中，数列 $\{a_n\}$ 收敛于极限 $L$ 的 $\varepsilon$-$N$ 定义是三层交替量词的教科书典范：

$$
\forall \varepsilon \Bigl(\varepsilon > 0 \to \exists N \bigl(N \in \mathbb{N}^+ \land \forall n (n > N \to \lvert a_n - L \rvert < \varepsilon)\bigr)\Bigr)
$$

每一层联结词与量词顺序都卡得死死的：

1. 外层 $\forall \varepsilon (\varepsilon > 0 \to \dots)$：任意给定精度门槛 $\varepsilon > 0$（全称受限必配 $\to$！）；
2. 中层 $\exists N (N \in \mathbb{N}^+ \land \dots)$：能找到依赖 $\varepsilon$ 的正整数下标阈值 $N = f(\varepsilon)$（存在受限必配 $\land$！）；
3. 内层 $\forall n (n > N \to \lvert a_n - L \rvert < \varepsilon)$：在 $N$ 之后的所有项误差均小于 $\varepsilon$。

现在看 **2024 春期末判断第 9 题原题**：

> “在整数论域 $\mathbb{Z}$ 中，整数数列 $\{a_n\}$ 收敛到 $0$，当且仅当下式为真：$\exists N \forall n \bigl((N > 0 \land n > N) \to a_n = 0\bigr)$。（判断对错）”

初看之下很唬人：既然每一项 $a_n$ 都是整数，收敛到 $0$（当 $\varepsilon = 0.5$ 时 $\lvert a_n - 0 \rvert < 0.5$）确实等价于“从某项 $N > 0$ 往后所有 $a_n$ 恒等于 $0$”啊！那为什么标准答案判它是 **$\times$（错）**？！

再盯一眼存在量词 $\exists N$ 后面的联结词！出题人把原本该写合取的 $\exists N \bigl(N > 0 \land \forall n (n > N \to a_n = 0)\bigr)$ 偷换成了蕴涵前件 **$\exists N \forall n \bigl((N > 0 \land n > N) \to a_n = 0\bigr)$**！
一旦写成这样，在整数论域 $\mathbb{Z}$ 里，我只要取 **$N = -1$（或 $N = 0$）**，前件里的 $N > 0$ 直接等于 $0$！于是对一切整数 $n$，$(0 \land n > N) \to (a_n = 0)$ 恒等于 $0 \to (a_n = 0) = 1$！也就是说，哪怕数列是发散到天上去的 $a_n = n$，只要拿 $N = 0$ 当见证，题干那个式子在整数论域里竟然**永远恒为真**！这就是第五讲“$\exists$ 误配 $\to$ 必翻车”在压轴判断题里的惊艳绝杀！

### 关系数据库中的函数依赖与外键约束

在关系数据库理论（大三《数据库系统原理》的核心基础）中，一张二维表 $R$ 就是一个有限多元关系，每一行元组 $t$ 是论域个体：

- **函数依赖 $X \to Y$**（如“学号决定姓名”）：注意这里的箭头不是命题蕴涵，它的一阶逻辑精确定义是全称双元组约束：

$$
\forall t_1 \forall t_2 \bigl(R(t_1) \land R(t_2) \land t_1[X] = t_2[X] \to t_1[Y] = t_2[Y]\bigr)
$$

- **参照完整性（外键约束）**（如选课表 $SC$ 中的每个课程号 $cno$ 都必须在课程表 $Course$ 中存在）：

$$
\forall x \forall c \bigl(SC(x, c) \to \exists name\, Course(c, name)\bigr)
$$

SQL 里的 `WHERE NOT EXISTS` 查询，底层恰恰是在一阶有限模型上执行量词否定律 $\forall c (A \to B) \Leftrightarrow \neg \exists c (A \land \neg B)$ 的求值运算！

**思考与小练 3**：设实函数 $f: \mathbb{R} \to \mathbb{R}$。已知“$f$ 在 $\mathbb{R}$ 上**一致连续**”的公式是：

$$
\forall \varepsilon \Bigl(\varepsilon > 0 \to \exists \delta \bigl(\delta > 0 \land \forall x \forall y (\lvert x - y \rvert < \delta \to \lvert f(x) - f(y) \rvert < \varepsilon)\bigr)\Bigr)
$$

(1) 若把其中的 $\exists \delta$ 和 $\forall x$ 交换顺序（把 $\forall x$ 提到 $\forall \varepsilon$ 前面），新公式表达的是微积分里的什么性质？哪个更强？
(2) 请利用量词否定律与德摩根律，一步步推导出“**$f$ 在 $\mathbb{R}$ 上不一致连续**”的正面否定公式（要求所有 $\neg$ 全部消进不等号内部，变成 $\ge$）！

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第 (1) 问看 Skolem 函数依赖谁：一致连续中 $\delta = \delta(\varepsilon)$ 只依赖 $\varepsilon$；把 $\forall x$ 提到最前，变成对每个点 $x$ 先固定点，再对 $\varepsilon$ 找 $\delta = \delta(x, \varepsilon)$！第 (2) 问谨记两条核心口诀：$\neg \forall u (C \to D) \Leftrightarrow \exists u (C \land \neg D)$，$\neg \exists v (C \land D) \Leftrightarrow \forall v (C \to \neg D)$！

**完整解答**：

1. **量词顺序与强弱对比**：
   - 将 $\forall x$ 提到最前面得到：$\forall x \forall \varepsilon \bigl(\varepsilon > 0 \to \exists \delta (\delta > 0 \land \forall y (\lvert x - y \rvert < \delta \to \lvert f(x) - f(y) \rvert < \varepsilon))\bigr)$，这正是“**$f$ 在 $\mathbb{R}$ 上逐点连续（每一点 $x$ 处连续）**”！
   - Skolem 化对比一目了然：一致连续里 $\delta = g(\varepsilon)$ 对全直线所有 $x$ 通用；逐点连续里 $\delta = h(x, \varepsilon)$ 允许随位置 $x$ 越缩越小（如 $f(x) = x^2$ 在 $\mathbb{R}$ 上逐点连续但非一致连续）。故**一致连续严格强于逐点连续**。
2. **推导“不一致连续”公式**：在原式最左端加上 $\neg$，逐层向内穿透（注意受限全称否定变受限存在合取，受限存在否定变受限全称蕴涵！）：

   $$
   \begin{aligned}
   & \neg \forall \varepsilon \Bigl(\varepsilon > 0 \to \exists \delta \bigl(\delta > 0 \land \forall x \forall y (\lvert x - y \rvert < \delta \to \lvert f(x) - f(y) \rvert < \varepsilon)\bigr)\Bigr) \\
   \Leftrightarrow\ & \exists \varepsilon \Bigl(\varepsilon > 0 \land \neg \exists \delta \bigl(\delta > 0 \land \forall x \forall y (\lvert x - y \rvert < \delta \to \lvert f(x) - f(y) \rvert < \varepsilon)\bigr)\Bigr) \\
   \Leftrightarrow\ & \exists \varepsilon \Bigl(\varepsilon > 0 \land \forall \delta \bigl(\delta > 0 \to \neg \forall x \forall y (\lvert x - y \rvert < \delta \to \lvert f(x) - f(y) \rvert < \varepsilon)\bigr)\Bigr) \\
   \Leftrightarrow\ & \exists \varepsilon \Bigl(\varepsilon > 0 \land \forall \delta \bigl(\delta > 0 \to \exists x \exists y (\lvert x - y \rvert < \delta \land \lvert f(x) - f(y) \rvert \ge \varepsilon)\bigr)\Bigr)
   \end{aligned}
   $$

   读出来就是《工科数学分析》里证不一致连续的标准模板：找到一个固定的坏精度 $\varepsilon_0 > 0$，使得无论 $\delta > 0$ 取多小，总能挑出一对距离小于 $\delta$ 的点 $x, y$，其函数值之差仍然 $\ge \varepsilon_0$！

**易错提醒**：对受限量化取否定时，**千万别把前提条件 $\varepsilon > 0$ 和 $\delta > 0$ 也跟着取反成 $\varepsilon \le 0$**！因为 $\neg(C \to D) \Leftrightarrow C \land \neg D$，且 $\neg(C \land D) \Leftrightarrow C \to \neg D$，限定范围 $C$ 永远保持正身不变！

</details>
