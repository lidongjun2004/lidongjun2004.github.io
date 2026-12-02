---
title: "第 3 讲 · 命题语义、等值演算与对偶原理"
description: "掌握指派函数递归求值、永真/永假/可满足分类判据、等值演算核心公式族、代换定理与替换定理证明，吃透对偶式与对偶定理的精确边界"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

第二讲我们规定了哪些符号串算合法的命题合式公式。现在切换回语义铁轨：给定一串合法拼装的公式 $Q$，怎么算出它的真值？什么样的两个公式算“骨子里说的是同一件事”？怎样不用画 $2^n$ 行真值表，像初等代数化简多项式一样把一长串公式直接化简成 $1$？

## 真值指派函数与公式语义求值

命题公式本身只是一串语法符号，只有先告诉它每个原子命题变元取 $0$ 还是取 $1$，整串公式才能算出真假。

北航课件用**指派函数（Assignment / 真值赋值）** $\sigma$（有时也记作 $v$）来刻画这一过程。给定命题变元集 $V$，指派 $\sigma$ 首先给每个命题变元 $p \in V$ 指定一个确定的真值 $p^\sigma \in \{0, 1\}$，随后顺着合式公式的递归构造，把 $\sigma$ 唯一扩展为从全体合式公式集合到逻辑域 $\{0, 1\}$ 的求值函数：

1. **常元指派**：$\sigma(0) = 0$，$\sigma(1) = 1$；
2. **原子变元指派**：若 $Q$ 是命题变元 $p$，则 $\sigma(p) = p^\sigma \in \{0, 1\}$；
3. **复合公式递归求值**：设 $Q, R$ 是合式公式，把语法联结词解释为逻辑域 $\{0, 1\}$ 上对应的真值运算：

$$
\begin{aligned}
\sigma(\neg Q) &= \neg \sigma(Q), & \sigma(Q \land R) &= \sigma(Q) \land \sigma(R), \\
\sigma(Q \lor R) &= \sigma(Q) \lor \sigma(R), & \sigma(Q \to R) &= \sigma(Q) \to \sigma(R), \\
\sigma(Q \leftrightarrow R) &= \sigma(Q) \leftrightarrow \sigma(R), & \sigma(Q \oplus R) &= \sigma(Q) \oplus \sigma(R).
\end{aligned}
$$

注意等号两边的微妙区别：在 $\sigma(Q \to R) = \sigma(Q) \to \sigma(R)$ 中，左边的 $\to$ 是公式内部的**语法字符**，右边的 $\to$ 则是作用在两个具体数字 $\sigma(Q), \sigma(R) \in \{0, 1\}$ 上的**二元真值函数**（比如 $1 \to 0 = 0$）。另外，由结构归纳法立即可知：**一个公式 $Q$ 在 $\sigma$ 下的真值，只取决于 $Q$ 中实际出现的有限个命题变元的赋值**，与没出现的变元毫无关系。

### 反向破案求值法（免画大真值表利器）

当公式含有 $3$ 个甚至 $4$ 个变元（真值表有 $8$ 行或 $16$ 行），题目问你“它是永真式还是可满足式”时，最省力的方法往往不是埋头填满整张表，而是**假设整个公式取 $0$（或取 $1$），顺着最外层联结词往回倒推变元取值**！

**最小算例**：判断公式 $A = (p \to (q \to r)) \to ((p \land q) \to r)$ 是否为永真式（2024 春期末计算第 1 题原题）。

- **第 1 步（设假反推）**：最外层是蕴涵 $\to$。想让 $\sigma(A) = 0$，唯一可能是**左前件取 $1$ 且右后件取 $0$**：

$$
\sigma\bigl(p \to (q \to r)\bigr) = 1 \quad \text{且} \quad \sigma\bigl((p \land q) \to r\bigr) = 0
$$

- **第 2 步（锁死确定分支）**：先挑条件最苛刻的右边下手！$(p \land q) \to r$ 取 $0$，迫使 $\sigma(p \land q) = 1$ 且 $\sigma(r) = 0$；而 $\sigma(p \land q) = 1$ 又迫使 $\sigma(p) = 1$ 且 $\sigma(q) = 1$。至此，三个变元的取值已经被唯一钉死为 $(p^\sigma, q^\sigma, r^\sigma) = (1, 1, 0)$！
- **第 3 步（代回检验冲突）**：把 $(1, 1, 0)$ 代入左前件 $p \to (q \to r)$，算出 $1 \to (1 \to 0) = 1 \to 0 = 0$，这与第 1 步要求的“左前件取 $1$”正面矛盾！
- **结论**：不存在任何指派能让 $\sigma(A) = 0$，故对一切指派都有 $\sigma(A) = 1$，$A$ 是永真式。原本要算 $8 \times 5 = 40$ 个格子的真值表，$3$ 行推理就彻底结案。

## 公式的语义三分类：千万别画成三个互斥格子

设 $Q$ 是命题合式公式，若指派 $\sigma$ 使得 $\sigma(Q) = 1$，称 **$\sigma$ 满足 $Q$**（$\sigma$ 是 $Q$ 的成真赋值）；若 $\sigma(Q) = 0$，称 $\sigma$ 弄假 $Q$（成假赋值）。按成真赋值的多寡，全体命题公式分为以下几类：

1. **永真式 / 重言式 / 有效式（Tautology）**：**每一个**指派 $\sigma$ 都满足 $Q$（记为 $\models Q$），例如 $p \lor \neg p$、$p \to p$；
2. **永假式 / 矛盾式 / 不可满足式（Contradiction / Unsatisfiable）**：**没有任何**指派满足 $Q$（对一切 $\sigma$ 均有 $\sigma(Q) = 0$），例如 $p \land \neg p$；
3. **可满足式（Satisfiable）**：**至少存在一个**指派 $\sigma$ 满足 $Q$。

这里藏着历年判断题与选择题反复挖的经典概念坑（2018 春判断第 1 题、2024 春第 13 次作业判断第 3 题）：

- **重言式也是可满足式！** 既然每个指派都满足重言式，当然“至少有一个指派满足它”。真正把全体公式一刀切成两半的互斥划分是**“可满足式”与“矛盾式（不可满足式）”**；而在“可满足式”内部，又细分为“永真式”和“**非永真的可满足式**（既有成真赋值又有成假赋值，如单个变元 $p$）”。
- **$\not\models Q$ 不等于 $Q$ 永假！** $\models Q$ 说“$Q$ 恒为 $1$”，它的否定 $\not\models Q$ 只是说“**存在至少一个指派**使 $\sigma(Q) = 0$”（即 $Q$ 不是永真式），$Q$ 完全可能是像 $p$ 这样有真有假的可满足式；只有 $\models \neg Q$ 才表示 $Q$ 永假！

| 语义类别 | 成真赋值个数（设含 $n$ 个变元，共 $2^n$ 行） | 与其他类别的包含/对偶关系 | 元语言简洁记法 |
| --- | --- | --- | --- |
| **永真式（重言式）** | 全部 $2^n$ 行均为 $1$ | 是**可满足式**的子集；其否定 $\neg Q$ 必为永假式 | $\models Q$ |
| **非永真可满足式** | 至少 $1$ 行取 $1$，且至少 $1$ 行取 $0$ | 与 $\neg Q$ 同属非永真可满足式 | $\not\models Q$ 且 $\not\models \neg Q$ |
| **永假式（矛盾式）** | $0$ 行取 $1$（全部 $2^n$ 行均为 $0$） | 与可满足式**严格互斥互补**；其否定 $\neg Q$ 必为永真式 | $\models \neg Q$（或 $Q \Leftrightarrow 0$） |

## 逻辑等值与等值演算：把逻辑变成代数化简

### 等值关系的定义与性质

设 $Q, R$ 是两个合式公式。如果对**任意**指派 $\sigma$，都有 $\sigma(Q) = \sigma(R)$，就称 $Q$ 与 $R$ **逻辑等值（Logically Equivalent）**，北航课件记作 $Q \Leftrightarrow R$（亦常记作 $Q \equiv R$）。

根据双条件联结词 $\leftrightarrow$“同值取 $1$、异值取 $0$”的真值表，立刻得到连接元语言等值与对象语言永真式的充要条件：

$$
Q \Leftrightarrow R \quad \text{当且仅当} \quad \models (Q \leftrightarrow R)
$$

等值关系满足自反性（$Q \Leftrightarrow Q$）、对称性（$Q \Leftrightarrow R \implies R \Leftrightarrow Q$）和传递性（$P \Leftrightarrow Q$ 且 $Q \Leftrightarrow R \implies P \Leftrightarrow R$），因此我们可以一行接一行地做链式等值变形。

### 必须烂熟于心的核心等值公式族

不用死记硬背二十几个孤立名字，按**功能用途**分成五组，每组都有清晰的代数直觉：

1. **消去复杂联结词（破壳三式——所有范式化归与等值演算的第 1 步！）**：
   - 蕴涵等值式：$Q \to R \Leftrightarrow \neg Q \lor R$
   - 双条件拆合取：$Q \leftrightarrow R \Leftrightarrow (Q \to R) \land (R \to Q) \Leftrightarrow (Q \land R) \lor (\neg Q \land \neg R)$
   - 异或拆析取：$Q \oplus R \Leftrightarrow \neg(Q \leftrightarrow R) \Leftrightarrow (Q \land \neg R) \lor (\neg Q \land R)$
2. **否定内推与对合（剥离外层负号）**：
   - 双重否定律：$\neg\neg Q \Leftrightarrow Q$
   - 德摩根律（De Morgan）：$\neg(Q \land R) \Leftrightarrow \neg Q \lor \neg R$，$\quad \neg(Q \lor R) \Leftrightarrow \neg Q \land \neg R$
3. **重排与展开（同普通加法乘法，外加对称的双向分配律！）**：
   - 交换律、结合律、幂等律（$Q \land Q \Leftrightarrow Q$，$Q \lor Q \Leftrightarrow Q$）
   - 分配律（**注意普通实数只有乘法对加法分配，而逻辑里 $\land$ 对 $\lor$、$\lor$ 对 $\land$ 双向都能分配！**）：

   $$
   P \land (Q \lor R) \Leftrightarrow (P \land Q) \lor (P \land R), \qquad P \lor (Q \land R) \Leftrightarrow (P \lor Q) \land (P \lor R)
   $$

4. **常数消去与互补抵消（化简收尾利器）**：
   - 同一律：$Q \land 1 \Leftrightarrow Q$，$\quad Q \lor 0 \Leftrightarrow Q$
   - 零律：$Q \land 0 \Leftrightarrow 0$，$\quad Q \lor 1 \Leftrightarrow 1$
   - 排中律与矛盾律：$Q \lor \neg Q \Leftrightarrow 1$，$\quad Q \land \neg Q \Leftrightarrow 0$
5. **吸收律与导出高频捷径（一眼削掉整块冗余项！）**：
   - **吸收律**：$Q \lor (Q \land R) \Leftrightarrow Q$，$\quad Q \land (Q \lor R) \Leftrightarrow Q$
   - **带否吸收捷径**（由分配律 $+$ 排中律秒推，考场超高频！）：

   $$
   Q \lor (\neg Q \land R) \Leftrightarrow (Q \lor \neg Q) \land (Q \lor R) \Leftrightarrow 1 \land (Q \lor R) \Leftrightarrow Q \lor R
   $$

   $$
   Q \land (\neg Q \lor R) \Leftrightarrow (Q \land \neg Q) \lor (Q \land R) \Leftrightarrow 0 \lor (Q \land R) \Leftrightarrow Q \land R
   $$

   - **假言易位（逆否律）与输出输入律（柯里化）**：

$$
Q \to R \Leftrightarrow \neg R \to \neg Q, \qquad (P \land Q) \to R \Leftrightarrow P \to (Q \to R)
$$

### 为什么允许“局部替换”？代换定理与替换定理

在中学做代数变形时，若 $a = b$，我们可以放心地把大式子里的 $a$ 换成 $b$；在逻辑等值演算里，凭什么保证把公式内部深处的某个子公式 $R_1$ 换成与它等值的 $R_2$，最外层的整串大公式真值也一定不变？这靠的是两条基本元定理。

**定理 1（代换定理）**：设 $Q(p_1, \dots, p_n)$ 是命题变元 $p_1, \dots, p_n$ 构成的公式，$R_1, \dots, R_n$ 是任意公式。

1. 对任意指派 $\sigma$，先代换再求值，等于先算出各 $R_i$ 的真值常元 $\sigma(R_i) \in \{0, 1\}$ 再代换求值：

   $$
   \sigma\bigl(Q[p_1/R_1, \dots, p_n/R_n]\bigr) = \sigma\bigl(Q[p_1/\sigma(R_1), \dots, p_n/\sigma(R_n)]\bigr)
   $$

2. **推论**：若 $Q$ 是永真式（$\models Q$），则对任意公式 $R_1, \dots, R_n$，同时代换实例 $Q[p_1/R_1, \dots, p_n/R_n]$ **必然仍是永真式**；若 $Q_1 \Leftrightarrow Q_2$，则同时做相同的变元代换后仍有 $Q_1[p_i/R_i] \Leftrightarrow Q_2[p_i/R_i]$。

直觉非常清晰：既然永真式 $p \lor \neg p$ 在 $p$ 取 $0$ 和取 $1$ 时结果都是 $1$，那么不管塞进来多复杂的公式 $R$，在任意给定指派 $\sigma$ 下，$\sigma(R)$ 算出来无非就是 $0$ 或者 $1$ 中的某一个，代进去算出来自然还是 $1$！这也是为什么公理系统敢直接写“公理模式” $R \to (Q \to R)$。

**定理 2（替换定理 / 等值替换原理）**：设 $R_1$ 是公式 $Q$ 的子公式。若 $R_1 \Leftrightarrow R_2$，将 $Q$ 中子公式 $R_1$ 的一处或多处出现替换为 $R_2$ 得到公式 $Q_1$，则必有 **$Q \Leftrightarrow Q_1$**。

**结构归纳证明（抓核心桥接）**：对母公式 $Q$ 的复杂度 $FC(Q)$ 做归纳。

- 若被替换的 $R_1$ 恰好就是整个 $Q$，则 $Q_1 = R_2$，由已知 $R_1 \Leftrightarrow R_2$ 直接得 $Q \Leftrightarrow Q_1$；若 $Q$ 中未发生替换，则 $Q_1 = Q$，显然等值。
- 设 $FC(Q) > 0$ 且替换发生在真子公式内部：
  - 若 $Q = \neg B$，则 $Q_1 = \neg B_1$，其中 $B_1$ 是将 $B$ 中对应处的 $R_1$ 替换为 $R_2$ 所得。因 $FC(B) < FC(Q)$，由归纳假设知 $B \Leftrightarrow B_1$，即对任意指派 $\sigma$ 有 $\sigma(B) = \sigma(B_1)$，两边同取逻辑非得 $\sigma(\neg B) = \neg\sigma(B) = \neg\sigma(B_1) = \sigma(\neg B_1)$，故 $Q \Leftrightarrow Q_1$。
  - 若 $Q = B_1 \circ B_2$（$\circ$ 为二元联结词），设替换后两部分变为 $C_1 \circ C_2$。因 $FC(B_1), FC(B_2) < FC(Q)$，由归纳假设知 $\sigma(B_1) = \sigma(C_1)$ 且 $\sigma(B_2) = \sigma(C_2)$，于是 $\sigma(B_1 \circ B_2) = \sigma(B_1) \circ \sigma(B_2) = \sigma(C_1) \circ \sigma(C_2) = \sigma(C_1 \circ C_2)$，故 $Q \Leftrightarrow Q_1$！证毕。

### 真题实战：等值演算的标准书写范式

来看 2024 春期末计算题原题：**使用等值演算把 $P \to P \land (Q \to R) \lor (\neg R \land P)$ 等价转化到 $1$**。

固定解题四步套路：**① 先标隐藏括号看清主干 $\to$ ② 消去 $\to, \leftrightarrow$ $\to$ ③ 提取公因式（逆用分配律）或用带否吸收律削减项数 $\to$ ④ 用排中律/零律收尾，每一步右侧注明所用等值律**。

按优先级 $\neg > \land > \lor > \to$，原式主干是 $P \to \bigl((P \land (Q \to R)) \lor (\neg R \land P)\bigr)$。完整演算如下：

$$
\begin{aligned}
& P \to \bigl((P \land (Q \to R)) \lor (\neg R \land P)\bigr) \\
\Leftrightarrow\ & P \to \bigl((P \land (\neg Q \lor R)) \lor (P \land \neg R)\bigr) && \text{（蕴涵等值式、合取交换律）} \\
\Leftrightarrow\ & P \to \bigl(P \land ((\neg Q \lor R) \lor \neg R)\bigr) && \text{（逆用合取对析取分配律提取 } P \text{）} \\
\Leftrightarrow\ & P \to \bigl(P \land (\neg Q \lor (R \lor \neg R))\bigr) && \text{（析取结合律）} \\
\Leftrightarrow\ & P \to \bigl(P \land (\neg Q \lor 1)\bigr) && \text{（排中律）} \\
\Leftrightarrow\ & P \to (P \land 1) && \text{（零律）} \\
\Leftrightarrow\ & P \to P && \text{（同一律）} \\
\Leftrightarrow\ & \neg P \lor P \Leftrightarrow 1 && \text{（蕴涵等值式、排中律）}
\end{aligned}
$$

你看第 $2$ 步逆用分配律把 $P$ 提出来之后，$(\neg Q \lor R) \lor \neg R$ 瞬间撞出 $R \lor \neg R \Leftrightarrow 1$，完全避免了暴力展开后的项数爆炸！

**思考与小练 1**（改编自 2022 春北航期末论述第 1 题“超算组队选派问题”）：学校从甲（$A$）、乙（$B$）、丙（$C$）三人中选人参赛，须同时满足三条规则：(1) 若甲去，则乙也去；(2) 乙、丙两人中去且仅去一人；(3) 若丙不去，则甲去。请把这三条规则合取成一个命题公式，并用**等值演算**求出所有合法的选派方案。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先逐条符号化为 (1) $A \to B$、(2) $B \oplus C$、(3) $\neg C \to A$，合取后全部化成 $\neg, \land, \lor$，利用分配律与矛盾律 $X \land \neg X \Leftrightarrow 0$ 消掉死胡同分支，剩下的简单合取项就是全部合法方案！

**完整解答**：

1. **符号化**：设 $A, B, C$ 分别表示甲、乙、丙参赛。约束总公式为：

   $$
   F = (A \to B) \land (B \oplus C) \land (\neg C \to A)
   $$

2. **等值演算化简**：
   - 将 $\to$ 与 $\oplus$ 展开（注意 $\neg C \to A \Leftrightarrow \neg\neg C \lor A \Leftrightarrow C \lor A$）：

   $$
   F \Leftrightarrow (\neg A \lor B) \land \bigl((B \land \neg C) \lor (\neg B \land C)\bigr) \land (C \lor A)
   $$

   - 先将中间两项与 $(C \lor A)$ 相乘消元：
     - 分支一：$(B \land \neg C) \land (C \lor A) \Leftrightarrow (B \land \neg C \land C) \lor (B \land \neg C \land A) \Leftrightarrow 0 \lor (A \land B \land \neg C) \Leftrightarrow A \land B \land \neg C$；
     - 分支二：$(\neg B \land C) \land (C \lor A) \Leftrightarrow (\neg B \land C \land C) \lor (\neg B \land C \land A) \Leftrightarrow \neg B \land C \land (1 \lor A) \Leftrightarrow \neg B \land C$（吸收律）。
   - 代回与第一项 $(\neg A \lor B)$ 相乘：

   $$
   \begin{aligned}
   F &\Leftrightarrow (\neg A \lor B) \land \bigl((A \land B \land \neg C) \lor (\neg B \land C)\bigr) \\
   &\Leftrightarrow \bigl((\neg A \lor B) \land A \land B \land \neg C\bigr) \lor \bigl((\neg A \lor B) \land \neg B \land C\bigr) \\
   &\Leftrightarrow (A \land B \land \neg C) \lor (\neg A \land \neg B \land C)
   \end{aligned}
   $$

   （最后一步：左项中 $(\neg A \lor B) \land B \Leftrightarrow B$ 吸收；右项中 $(\neg A \lor B) \land \neg B \Leftrightarrow \neg A \land \neg B$ 带否吸收。）

3. **读取方案**：成真赋值共有 **$2$ 种方案**：
   - 方案一（$A=1, B=1, C=0$）：选派**甲、乙**去，丙不去；
   - 方案二（$A=0, B=0, C=1$）：选派**丙**去，甲、乙均不去。

**易错提醒**：应用题若题目明确写了“在符号表达基础上，用等值演算的方式进行分析”，千万不能只用大白话分情况枚举，必须把每一步逻辑展开写出来，最后从化简出的析取项里直接读出每个变元的 $0/1$ 取值。

</details>

## 对偶式与对偶原理：成双成对的免费定理

仔细观察前面的基本等值式表，你会发现公式几乎全是成双结对出现的：$Q \land 1 \Leftrightarrow Q$ 旁边跟着 $Q \lor 0 \Leftrightarrow Q$；$\neg(Q \land R) \Leftrightarrow \neg Q \lor \neg R$ 旁边跟着 $\neg(Q \lor R) \Leftrightarrow \neg Q \land \neg R$。把一边的 $\land$ 换成 $\lor$、$1$ 换成 $0$，立刻变成另一边。这就是**对偶性（Duality）**。

### 命题对偶式 $A^*$ 的定义（注意适用联结词范围！）

设命题公式 $A$ **仅由联结词集合 $\{0, 1, \neg, \land, \lor\}$ 生成**（若原式含有 $\to, \leftrightarrow, \oplus$，必须先等值改写成只含 $\neg, \land, \lor$ 的公式才能谈对偶式！）。将 $A$ 中的：

- $\land$ 与 $\lor$ 全部互换；
- 常元 $0$ 与 $1$ 全部互换；
- **命题变元和否定号 $\neg$ 保持原封不动**；

所得的新公式称为 $A$ 的**对偶式**，记作 $A^*$。例如：

$$
A = (p \lor \neg q \lor 0) \land (r \lor 1) \quad \Longrightarrow \quad A^* = (p \land \neg q \land 1) \lor (r \land 0)
$$

显然对偶变换满足对合性：$(A^*)^* = A$。

### 必考辟谣：$A^*$ 的真值并不总是与 $A$ 相反

这是期末考试命中率极高的易错雷区（2024 春期末判断第 6 题、2024 春第 13 次作业单选第 1 题连续考查）！

很多同学凭感觉以为“把与换成或、$0$ 换成 $1$，$A^*$ 不就是 $\neg A$ 吗？所以 $\sigma(A^*)$ 跟 $\sigma(A)$ 真值相反，且 $A \lor A^*$ 一定是永真式！”——**完全错误**！拿最简单的单个命题变元 $A = p$ 一试便知：

- 按定义，$p$ 里既没有 $\land, \lor$ 也没有 $0, 1$，所以 **$p^* = p$**！
- 当 $p^\sigma = 0$ 时，$\sigma(A) = 0$ 且 $\sigma(A^*) = 0$，二者相同而非相反；且 $A \lor A^* = p \lor p \Leftrightarrow p$，根本不是永真式！

那 $A^*$ 和 $\neg A$ 到底差在哪？我们拿德摩根律算一下 $\neg(p \land \neg q) \Leftrightarrow \neg p \lor \neg\neg q \Leftrightarrow \neg p \lor q$；而 $(p \land \neg q)^* = p \lor \neg q$。看出来了吗？**$\neg A$ 不仅互换了 $\land \leftrightarrow \lor$ 和 $0 \leftrightarrow 1$，还把每一个命题变元 $p_i$ 也翻转成了 $\neg p_i$**！

由此得到**对偶求值引理**：设 $A(p_1, \dots, p_n)$ 由 $\{0, 1, \neg, \land, \lor\}$ 生成，则：

$$
\neg A(p_1, \dots, p_n) \Leftrightarrow A^*(\neg p_1, \dots, \neg p_n)
$$

换句话说，对于任意指派 $\sigma$，记**相反指派** $\overline{\sigma}$ 为把每个变元的真值取反（$p^{\overline{\sigma}} = \neg p^\sigma$），则有：

$$
\sigma(A^*) = \neg \overline{\sigma}(A)
$$

（补充对比：在北航《复习纲要》的一阶谓词部分，课件还另外定义过一种针对否定范式的“谓词对偶式 $Q^\prime$”——除了互换 $\land \leftrightarrow \lor$、$\forall \leftrightarrow \exists$ 外，**规定把原子公式和它的否定式也一并互换**；在那种把文字正负号也翻转的定义下，才有 $Q^\prime \Leftrightarrow \neg Q$。但在**命题逻辑**中，标准对偶式 $A^*$ 绝不翻转命题变元，务必看清题目定义！）

### 对偶定理（买一送一的等值转换器）

虽然在同一个指派下 $\sigma(A^*)$ 未必等于 $\neg\sigma(A)$，但一旦两个公式在**所有**指派下都相等，全体指派集合与全体相反指派集合恰好一一对应：

**定理 3（对偶定理）**：设 $A, B$ 是由 $\{0, 1, \neg, \land, \lor\}$ 生成的公式。

1. 若 $A \Leftrightarrow B$，则 **$A^* \Leftrightarrow B^*$**；
2. 若 $A \to B$ 是永真式（即 $A \models B$），则 **$B^* \to A^*$ 也是永真式**（即 $B^* \models A^*$，注意蕴涵方向倒转！）。

**三行看懂证明**：因为 $A(p_1, \dots, p_n) \Leftrightarrow B(p_1, \dots, p_n)$，由代换定理，把每个变元 $p_i$ 同时代换为 $\neg p_i$ 依然等值，即 $A(\neg p_1, \dots, \neg p_n) \Leftrightarrow B(\neg p_1, \dots, \neg p_n)$；两边同加否定号得 $\neg A(\neg p_1, \dots, \neg p_n) \Leftrightarrow \neg B(\neg p_1, \dots, \neg p_n)$；再套用上面的对偶求值引理 $\neg A(\neg p_i) \Leftrightarrow A^*(p_i)$，立得 **$A^*(p_1, \dots, p_n) \Leftrightarrow B^*(p_1, \dots, p_n)$**！

有了对偶定理，当我们证完了分配律 $P \land (Q \lor R) \Leftrightarrow (P \land Q) \lor (P \land R)$，根本不用再证第二遍，两边同时取 $*$ 号，瞬间免费得到 $P \lor (Q \land R) \Leftrightarrow (P \lor Q) \land (P \lor R)$！特别地：

- 若 $A \Leftrightarrow 1$（$A$ 为永真式），两边取对偶得 $A^* \Leftrightarrow 1^* = 0$（**永真式的对偶式必为永假式**）；
- 若 $A \Leftrightarrow 0$（$A$ 为永假式），两边取对偶得 $A^* \Leftrightarrow 0^* = 1$（**永假式的对偶式必为永真式**）。

**思考与小练 2**：设公式 $A = (p \to q) \land \neg(p \lor 0)$。(1) 先将 $A$ 转化为仅含 $\{0, 1, \neg, \land, \lor\}$ 的等值公式 $A_1$，写出 $A_1$ 的对偶式 $A_1^*$；(2) 判断“对任意仅含 $\{\neg, \land, \lor\}$ 的公式 $B$，若 $B$ 是可满足式，则其对偶式 $B^*$ 必不是永真式”是否正确？若正确请证明，若错误请举反例。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第 (1) 问先用 $p \to q \Leftrightarrow \neg p \lor q$ 消去 $\to$，再严格只换 $\land \leftrightarrow \lor, 0 \leftrightarrow 1$（注意括号外的 $\neg$ 位置不动！）；第 (2) 问回忆“永真式的对偶式是什么”。

**完整解答**：

1. **求对偶式**：
   - 消去 $\to$ 得 $A_1 = (\neg p \lor q) \land \neg(p \lor 0)$。
   - 互换 $\land \leftrightarrow \lor$ 与 $0 \leftrightarrow 1$，保留变元与 $\neg$ 原位不动：

   $$
   A_1^* = (\neg p \land q) \lor \neg(p \land 1)
   $$

   （注意：$\neg(p \lor 0)$ 里的 $\neg$ 依然留在括号外面，变成 $\neg(p \land 1)$，不能用德摩根律推进去！）

2. **判断命题真假**：**该命题正确！**
   - **反证法证明**：假设 $B^*$ 是永真式，即 $B^* \Leftrightarrow 1$。
   - 对等值式两边同时取对偶，由对偶定理及对合性 $(B^*)^* = B$，得：

   $$
   B \Leftrightarrow (B^*)^* \Leftrightarrow 1^* = 0
   $$

   - 这说明 $B$ 是永假式（不可满足式），与题设“$B$ 是可满足式”矛盾！故 $B^*$ 绝不可能是永真式。

**易错提醒**：对偶式操作的对象是公式的**字面语法结构**，但不能直接对含 $\to$ 的式子操作；一旦先消去了 $\to$，求 $*$ 时切忌手滑把 $\neg$ 顺手消掉或挪位。

</details>

**思考与小练 3**：不列真值表，分别用“设假反推法”和“等值演算法”判断皮尔斯律（Peirce Law）$((p \to q) \to p) \to p$ 是否为永真式。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：设假反推时先令外层后件 $p=0$，再看左前件 $(p \to q) \to p$ 的取值；等值演算时把三处 $\to$ 从内向外逐个改写为 $\neg X \lor Y$。

**完整解答**：

1. **方法一（设假反推法）**：
   - 假设存在指派 $\sigma$ 使 $\sigma\bigl(((p \to q) \to p) \to p\bigr) = 0$。
   - 由蕴涵为假的条件，必有右后件 $\sigma(p) = 0$，且左前件 $\sigma((p \to q) \to p) = 1$。
   - 将 $\sigma(p) = 0$ 代入内层 $p \to q$：因前件为 $0$，无论 $\sigma(q)$ 取何值，都有 $\sigma(p \to q) = 0 \to \sigma(q) = 1$！
   - 再算左前件 $\sigma((p \to q) \to p) = 1 \to 0 = 0$，与要求的 $1$ 矛盾！故不存在弄假指派，原式为永真式。
2. **方法二（等值演算法）**：

$$
\begin{aligned}
((p \to q) \to p) \to p &\Leftrightarrow \bigl(\neg(\neg p \lor q) \lor p\bigr) \to p && \text{（内两层蕴涵等值式）} \\
&\Leftrightarrow \bigl((p \land \neg q) \lor p\bigr) \to p && \text{（德摩根律、双重否定律）} \\
&\Leftrightarrow p \to p && \text{（吸收律：}(p \land \neg q) \lor p \Leftrightarrow p\text{）} \\
&\Leftrightarrow \neg p \lor p \Leftrightarrow 1 && \text{（蕴涵等值式、排中律）}
\end{aligned}
$$

**易错提醒**：皮尔斯律虽然只含联结词 $\to$、连一个否定号 $\neg$ 都没出现，却是经典的永真式；这顺带说明了一个深刻的事实：**单靠 $\{\to\}$ 构成的公理若不含否定公理 A3，是证不出皮尔斯律的**（这也是直觉主义逻辑与经典二值逻辑的分水岭之一）。

</details>
