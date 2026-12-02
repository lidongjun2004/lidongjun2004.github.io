---
title: "第 9 讲 · 一阶公理系统、可靠完备性与可判定性边界"
description: "掌握一阶谓词公理系统 K（A1–A5 与 MP、UG）及存在量词缩写，死守谓词演绎定理的自由变元限制红线，打通可靠性、协调性、哥德尔完全性定理与紧致性定理，厘清一阶逻辑半可判定性与哥德尔不完全性定理"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

把第八讲的命题公理系统 $L$ 升级到一阶谓词逻辑，表面上只多加了两条量词公理（A4、A5）和一条全称概括规则（UG），但真正的凶险全藏在每条规则附带的**小字限制条件**里——漏看一句“$x$ 不在 $Q$ 中自由出现”或对带自由变元的临时前提乱用一次 UG + 演绎定理，就能当场“证明”出“如果某个人是大学生，那么全人类都是大学生”的荒唐结论！

这一讲的前半段，我们把一阶形式证明的机关与套路彻底摸熟；后半段，我们将登上整门数理逻辑课程的最高峰——用**可靠性定理**和**哥德尔完全性定理**把前八讲分开铺设的“语义真值铁轨（$\models$）”与“语法推演铁轨（$\vdash$）”严丝合缝地合龙，并看清计算机自动推理的能力天花板（丘奇不可判定定理与哥德尔不完全性定理）。

## 一阶谓词公理系统 $K$：五公理 + 两规则

与命题系统一样，一阶公理系统 $K$ 的底层原始运算符号只保留 **$\{\neg, \to, \forall\}$**。除了 $\lor, \land, \leftrightarrow$ 沿用第八讲的缩写外，**存在量词 $\exists$ 也被定义为全称量词的缩写**：

$$
\exists x Q(x) \;:=\; \neg \forall x \neg Q(x)
$$

（做一阶公理证明题时，只要题目结论或前提里出现了 $\exists x P(x)$，第一步/最后一步必然利用这条缩写定义与 $\neg \forall x \neg P(x)$ 互换！）

### 公理模式 A1–A5（背诵简答题时 A4、A5 的括号附加条件漏一字扣一半分！）

设 $P, Q, R$ 为任意一阶合式公式：

- **A1**：$Q \to (R \to Q)$
- **A2**：$\bigl(P \to (Q \to R)\bigr) \to \bigl((P \to Q) \to (P \to R)\bigr)$
- **A3**：$(\neg Q \to \neg R) \to (R \to Q)$
- **A4（全称特化公理 / 举例公理）**：

$$
\forall x Q(x) \to Q[x/t] \qquad \text{（附加硬条件：项 } t \text{ 对公式 } Q \text{ 中的自由变元 } x \text{ 是可代入的！）}
$$

  *为什么必须加可代入条件？* 第五讲我们刚演示过惨案：对 $Q(x) = \exists y (x \neq y)$，若违规把不可代入的 $t = y$ 塞进 A4，就会写出 $\forall x \exists y (x \neq y) \to \exists y (y \neq y)$——前件在整数集上为真，后件恒为假，整套公理系统的可靠性瞬间灰飞烟灭！（特例：取 $t = x$ 自身永远可代入，故 $\forall x Q(x) \to Q(x)$ 无条件是 A4 实例！）

- **A5（全称后件移入公理）**：

$$
\forall x \bigl(Q \to R(x)\bigr) \to \bigl(Q \to \forall x R(x)\bigr) \qquad \text{（附加硬条件：变元 } x \text{ 不在 } Q \text{ 中自由出现，即 } x \notin \mathrm{Var}(Q)\text{！）}
$$

  *为什么必须要求 $x \notin \mathrm{Var}(Q)$？* 假如允许 $Q$ 也是 $P(x)$，令 $R(x) := P(x)$，A5 就会变成 $\forall x (P(x) \to P(x)) \to (P(x) \to \forall x P(x))$。前件 $\forall x(P(x)\to P(x))$ 恒真，分离后竟然得出 $P(x) \to \forall x P(x)$（“只要张三及格，全班都及格”），再次崩盘！

### 两条变形（推理）规则：MP 与 UG

1. **分离规则（MP）**：由 $Q$ 和 $Q \to R$，推出 $R$；
2. **概括规则 / 推广规则（UG, Universal Generalization）**：由 $Q$，推出 $\forall x Q$。

### 一阶公理硬证的黄金四步流水线：“A4 脱壳 $\to$ 命题组装 $\to$ UG 加盖 $\to$ A5 抽前件”

不用演绎定理写一阶公理证明（每年期末必考 $10$ 分大题！），其实比命题公理证明**更有规律、更好写**！几乎所有题目都跑不出这四步标准模板：

1. **第 1 步（A4 脱去全称外壳）**：利用 $\forall x P(x) \to P(x)$ 把前提或目标前件里的量词剥开，拿到不带外层量词的内核公式；
2. **第 2 步（命题逻辑传递/换位组装）**：在无外层量词的层面，利用命题定理（传递律、假言易位、缩写展开）拼出形如 **`[不含自由 x 的大前件 Q] -> R(x)`** 的蕴涵式；
3. **第 3 步（UG 整体套上 $\forall x$）**：对整行 `Q -> R(x)` 实施一次 UG 规则，得到 $\forall x (Q \to R(x))$；
4. **第 4 步（A5 把大前件抽到 $\forall x$ 外面）**：检查确认 $x \notin \mathrm{Var}(Q)$ 后，写下 A5 实例 $\forall x(Q \to R(x)) \to (Q \to \forall x R(x))$，做一次 MP 立得 $Q \to \forall x R(x)$！

立刻拿 **2022 春北航期末压轴最后 1 题原题**验货：
不用演绎定理，证明 $\forall x(Q(x) \lor P(x)),\ \forall x(Q(x) \to \neg R(x)) \vdash \forall x R(x) \to \forall x P(x)$。
（给定定理：T1: $A \to B, B \to C \vdash A \to C$；T2: $\vdash (A \to \neg B) \to (B \to \neg A)$。）

你看四步模板怎么行云流水跑通：

| 步骤 | 推演公式 | 依据 |
| :---: | --- | --- |
| $A_1$ | $\forall x\bigl(Q(x) \to \neg R(x)\bigr)$ | 前提（$\in \Gamma$） |
| $A_2$ | $\forall x\bigl(Q(x) \to \neg R(x)\bigr) \to \bigl(Q(x) \to \neg R(x)\bigr)$ | A4（$x$ 对 $x$ 可代入） |
| $A_3$ | $Q(x) \to \neg R(x)$ | $A_1, A_2$ MP（**脱壳 1 完成**） |
| $A_4$ | $\bigl(Q(x) \to \neg R(x)\bigr) \to \bigl(R(x) \to \neg Q(x)\bigr)$ | 给定定理 T2 |
| $A_5$ | $R(x) \to \neg Q(x)$ | $A_3, A_4$ MP |
| $A_6$ | $\forall x R(x) \to R(x)$ | A4（**为最终大前件 $\forall x R(x)$ 提前架桥！**） |
| $A_7$ | $\forall x R(x) \to \neg Q(x)$ | $A_6, A_5$ 传递律 T1 |
| $A_8$ | $\forall x\bigl(Q(x) \lor P(x)\bigr)$ | 前提（$\in \Gamma$） |
| $A_9$ | $\forall x\bigl(Q(x) \lor P(x)\bigr) \to \bigl(Q(x) \lor P(x)\bigr)$ | A4 |
| $A_{10}$ | $Q(x) \lor P(x)$ | $A_8, A_9$ MP（**脱壳 2 完成**） |
| $A_{11}$ | $\neg Q(x) \to P(x)$ | 对 $A_{10}$ 用缩写定义 $Q \lor P := \neg Q \to P$ |
| $A_{12}$ | $\forall x R(x) \to P(x)$ | $A_7, A_{11}$ 传递律 T1（**组装完成！注意左前件 $\forall x R(x)$ 中 $x$ 已约束，不自由！**） |
| $A_{13}$ | $\forall x \bigl(\forall x R(x) \to P(x)\bigr)$ | 对 $A_{12}$ 使用 **UG 规则** |
| $A_{14}$ | $\forall x \bigl(\forall x R(x) \to P(x)\bigr) \to \bigl(\forall x R(x) \to \forall x P(x)\bigr)$ | **A5**（因 $x \notin \mathrm{Var}(\forall x R(x))$！） |
| $A_{15}$ | $\forall x R(x) \to \forall x P(x)$ | $A_{13}, A_{14}$ MP（**抽前件收官！**） |

注意看第 $A_{12} \sim A_{14}$ 步最精妙的细节：虽然左前件 $\forall x R(x)$ 里写了字母 $x$，但里面的 $x$ 已经被它自己的 $\forall x$ **死死约束住了**，所以 $\mathrm{Var}(\forall x R(x)) = \varnothing$，$x$ 根本**不是**它的自由变元，完全满足 A5 的合法使用条件！

## 谓词演绎定理的生死红线：为什么不能对临时前提乱用 UG

先看一场触目惊心的“伪证明车祸现场”：

1. 设前提集 $\Gamma = \{P(x)\}$。第 1 行写 $P(x)$（前提 $\in \Gamma$）；
2. 按北航系统 $K$ 的定义，对第 1 行直接用一次无限制 UG 规则，第 2 行合法得到 $\forall x P(x)$！也就是说，在北航公理系统的定义下，$\{P(x)\} \vdash \forall x P(x)$ 在字面上是成立的（因为前提里的自由变元若被看作隐式全称闭包时才能保真；但在对同一赋值 $\sigma$ 定义的语义 $\models$ 下，$P(x) \not\models \forall x P(x)$——稍后讲可靠性时也要特别留心这一点！）；
3. **致命一跃来了**：如果此时不加任何限制地照搬命题逻辑演绎定理，从 $\{P(x)\} \vdash \forall x P(x)$ 直接把 $P(x)$ 退回右边，就会得出：

   $$
   \vdash P(x) \to \forall x P(x) \quad \text{（荒谬！再做一次 UG 甚至得出 } \vdash \forall x(P(x) \to \forall x P(x)) \text{！）}
   $$

问题究竟出在归纳证明的哪一步？我们翻回第八讲演绎定理的四情形归纳证明，现在多了一个**第 5 种情形：推演中的某步 $A_i = \forall x A_j$ 是由前面的 $A_j$ 经 UG 规则得到的**！

- 由归纳假设，我们有 $\Gamma \vdash A \to A_j$；
- 对它使用一次 UG，得到 $\Gamma \vdash \forall x (A \to A_j)$；
- 接下来想把它变成 $\Gamma \vdash A \to \forall x A_j$，**唯一能过河的桥是公理 A5**！而公理 A5 铁面无私地要求：**变元 $x$ 绝不能在移入的前件 $A$ 中自由出现（$x \notin \mathrm{Var}(A)$）**！一旦 $x \in \mathrm{Var}(A)$（就像刚才 $A = P(x)$），A5 当场拒载，归纳链条彻底断裂！

由此得到期末论述必背的**谓词逻辑演绎定理（两个精确版本）**（2020 春论述第 1 题、2022 春简答第 4 题连续考查）：

1. **北航课件标准安全版（定理 4.3.3）**：若 **$A$ 是闭公式（语句，即 $\mathrm{Var}(A) = \varnothing$，不含任何自由变元）**，则无条件有：

   $$
   \Gamma \cup \{A\} \vdash B \quad \Longleftrightarrow \quad \Gamma \vdash A \to B
   $$

   因为闭公式 $A$ 里一个自由变元都没有，后面推演里无论对哪个字母用 UG，都百分之百满足 $x \notin \mathrm{Var}(A)$，安全过检！

2. **一般通用精细版（Hamilton《数理逻辑》及同系教材补充）**：即使 $A$ 含有自由变元，只要在 $\Gamma \cup \{A\} \vdash B$ 的具体推演序列中，**从未对 $A$ 中自由出现的任何变元（在依赖于假设 $A$ 的步骤上）使用过 UG 规则**，则依然有 $\Gamma \vdash A \to B$！（例如 2022 春简答第 4 题要证 $\Gamma \vdash ((A \to B) \to (A \to C)) \to (B \to (A \to C))$：哪怕 $A, B, C$ 含自由变元，我们把 $(A\to B)\to(A\to C)$、$B$、$A$ 移作临时前提后，只用 A1 $B \to (A \to B)$ 和两次 MP 就能推出 $C$，**全程一次 UG 都没用过**，因此照样可以合法连用三次精细版演绎定理！）

（**延伸提醒**：同理，在带非闭公式前提集 $\Gamma$ 做推演时，为了让可靠性定理 $\Gamma \vdash Q \implies \Gamma \models Q$ 对同一个自由变元赋值 $\sigma$ 严格保真，要么默认前提集 $\Gamma$ 仅由闭公式（语句）组成，要么规定在从 $\Gamma$ 推演时**不得对 $\Gamma$ 中自由出现的变元使用 UG 规则**——如 2024 春第 12 次作业综合第 1 题明确写明：“若 $\Gamma \vdash A \to B$ **且 $x_i$ 不是 $\Gamma$ 的自由变元**，则 $\Gamma \vdash \forall x_i A \to \forall x_i B$”！）

**思考与小练 1**（2018 春北航期末证明第 2 题 & 2020 春证明第 3 题合练）：只用一阶公理系统 $K$ 的公理、MP、UG 及命题基础定理（$\vdash (A \to B) \to (\neg B \to \neg A)$、$\vdash \neg\neg A \to A$、传递律），不用演绎定理，证明：

$$
\vdash \forall x P(x) \to \exists x P(x)
$$

（提示：先把结论右边的 $\exists x P(x)$ 按缩写定义还原成 $\neg \forall x \neg P(x)$！目标是 $\forall x P(x) \to \neg \forall x \neg P(x)$，只需先证出 $\forall x \neg P(x) \to \neg \forall x P(x)$ 再逆否一次？更直接：A4 有 $\forall x \neg P(x) \to \neg P(x)$ 和 $\forall x P(x) \to P(x)$！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：极其清爽的 6 步秒杀！我们有 $\forall x \neg P(x) \to \neg P(x)$（A4），用逆否律翻成 $P(x) \to \neg \forall x \neg P(x)$，再跟 $\forall x P(x) \to P(x)$（A4）一传递，连 UG 和 A5 都不用调就直接到终点了！

**完整解答**：

| 步骤 | 推演公式 | 依据 |
| :---: | --- | --- |
| $A_1$ | $\forall x P(x) \to P(x)$ | A4（$x$ 对 $x$ 可代入） |
| $A_2$ | $\forall x \neg P(x) \to \neg P(x)$ | A4（对公式 $\neg P(x)$ 应用 A4） |
| $A_3$ | $\bigl(\forall x \neg P(x) \to \neg P(x)\bigr) \to \bigl(\neg\neg P(x) \to \neg \forall x \neg P(x)\bigr)$ | 假言易位定理 $\vdash (A \to B) \to (\neg B \to \neg A)$ |
| $A_4$ | $\neg\neg P(x) \to \neg \forall x \neg P(x)$ | $A_2, A_3$ MP |
| $A_5$ | $P(x) \to \neg\neg P(x)$ | 双重否定引入定理 |
| $A_6$ | $\forall x P(x) \to \neg \forall x \neg P(x)$ | 对 $A_1, A_5, A_4$ 连续应用传递律 |
| $A_7$ | $\forall x P(x) \to \exists x P(x)$ | 缩写定义 $\exists x P(x) := \neg \forall x \neg P(x)$ |

**易错提醒**：惊不惊喜？证明 $\vdash \forall x P(x) \to \exists x P(x)$ 全程只用了两次 **A4**，一次 UG 都没用！同理，2020 春真题要证 $\vdash \forall x \neg P(x) \to \neg \exists x P(x)$ 更简单：因 $\neg \exists x P(x)$ 展开就是 $\neg\neg \forall x \neg P(x)$，直接套一行双重否定引入定理 $\vdash A \to \neg\neg A$（取 $A := \forall x \neg P(x)$）两行就证完了！所以遇到 $\exists$ 第一时间写缩写定义，千万别干瞪眼。

</details>

## 元定理大合龙：可靠性、协调性、完备性与紧致性

现在我们跳到元语言制高点，检阅公理系统 $L$（命题）与 $K$（一阶谓词，设前提集 $\Gamma$ 为语句集）的四大核心元定理（每年简答、判断、选择必占 $15\sim 20$ 分！）：

### 1. 可靠性定理（Soundness）：证出来的绝不会错

$$
\text{若 } \Gamma \vdash Q,\quad \text{则 } \Gamma \models Q \qquad \text{（特例：若 } \vdash Q,\text{ 则 } \models Q\text{）}
$$

- **证明脉络（对推演长度 $n$ 归纳）**：
  1. 验证五条公理 A1–A5 的所有合法实例全是永真式（语义有效）；
  2. 前提 $A_k \in \Gamma$ 在满足 $\Gamma$ 的任意模型中自然为真；
  3. 验证两条规则保真：若模型满足 $A$ 和 $A \to B$ 则必满足 $B$（MP 保真）；若所有满足语句集 $\Gamma$ 的模型与任意变元赋值都满足 $A(x)$，由于 $\Gamma$ 是语句集不含自由 $x$，在模型中任意改动 $x$ 的赋值 $d \in D$ 依然满足 $\Gamma$，故必满足 $A(d)$，从而满足 $\forall x A(x)$（UG 保真）！
- **实战用途**（2024 春选择第 5(D) 题）：如果一个系统已经**不可靠**（能证出假命题），往它里面**扩充更多公理**能让它恢复可靠吗？**绝不可能！** 原来那条能证出假话的推演序列在新系统里照样合法，公理越多定理只增不减，错误只会越来越大！此外，要证明某个公式 **不可证（$\Gamma \not\vdash Q$）**，不需要遍历无穷多条证明，只需在语义上造一个二元反例模型说明 **$\Gamma \not\models Q$**，由可靠性的逆否命题立刻断定 $\Gamma \not\vdash Q$！

### 2. 协调性 / 一致性（Consistency）：系统内部不自相矛盾

北航第 5 章课件给出了公式集 $\Gamma$（或公理系统自身）**协调（一致）**的等价刻画：

- **语法定义（北航必背定义 5.2.2）**：若对**任意**公式 $Q$ 都有 $\Gamma \vdash Q$，称 $\Gamma$ **不协调**；否则（即**至少存在一个公式 $Q$ 使得 $\Gamma \not\vdash Q$**）称 $\Gamma$ **协调**。
- **古典矛盾定义**：$\Gamma$ 不协调 $\iff$ 存在某个公式 $Q$ 使得 $\Gamma \vdash Q$ 且 $\Gamma \vdash \neg Q$（即 $\Gamma \vdash Q \land \neg Q$，亦等价于 $\Gamma \vdash 0$）。为什么古典定义和语法定义等价？就靠第八讲的爆炸原理 $\vdash \neg Q \to (Q \to R)$：只要推出一对矛盾，就能炸出所有公式 $R$！
- **公理系统自身的一致性**：取 $\Gamma = \varnothing$。因为我们的系统具有可靠性（每个定理都是永真式），而像永假式 $p \land \neg p$ 不是永真式，由可靠性知 $\not\vdash p \land \neg p$！既然存在证不出来的公式，**命题公理系统 $L$ 与一阶谓词公理系统 $K$ 本身都是协调（一致）的**！

**高频判断坑点排查**（2024 春第 12 次作业判断第 7、8 题）：

- 若对于某个永真式 $P$ 有 $\Gamma \vdash P$，能说明 $\Gamma$ 协调吗？**不能！** 因为不协调的 $\Gamma$ 能推出**所有**公式，当然也能推出 $P$！要证 $\Gamma$ 协调，必须找一个它**推不出来**的公式（或找一个满足 $\Gamma$ 的模型）！
- 若某个公式集 $\Gamma \vdash 0$，说明公理系统本身不可靠吗？**不说明！** 只能说明你塞进去的前提集 $\Gamma$ 自己内部自相矛盾（不可满足），公理系统本身完全无辜！

### 3. 哥德尔完全性定理（Completeness，1929）：凡必然真者皆可证

$$
\text{若 } \Gamma \models Q,\quad \text{则 } \Gamma \vdash Q \qquad \text{（特例：若 } \models Q,\text{ 则 } \vdash Q\text{）}
$$

- **核心等价桥接（Henkin 构造法核心引理）**：

$$
\Gamma \text{ 语法协调（}\Gamma \not\vdash 0\text{）} \quad \Longleftrightarrow \quad \Gamma \text{ 语义可满足（存在模型 } \mathcal{M} \models \Gamma\text{）}
$$

  （其逆否命题正是 **2024 春期末判断第 10 题原题**：**$\Gamma \models 0$（即 $\Gamma$ 不可满足）当且仅当 $\Gamma$ 不协调（$\Gamma \vdash 0$）——判定为 $\sqrt{}$！**）
  一旦承认“协调集必有模型”，证完全性定理只需四行（设 $Q$ 为闭公式）：
  若 $\Gamma \models Q$ $\implies$ $\Gamma \cup \{\neg Q\}$ 不可满足 $\implies$ $\Gamma \cup \{\neg Q\}$ 不协调 $\implies$ $\Gamma \cup \{\neg Q\} \vdash Q$ $\implies$ 由演绎定理得 $\Gamma \vdash \neg Q \to Q$ $\implies$ 配上定理 $\vdash (\neg Q \to Q) \to Q$ 立得 **$\Gamma \vdash Q$**！

至此，在一阶逻辑中，语法与语义两条铁轨实现了完美重合：**$\Gamma \vdash Q \iff \Gamma \models Q$**！

### 4. 紧致性定理（Compactness Theorem）：从无穷压缩到有穷

> **定理**：无穷语句集 $\Gamma$ 有模型（可满足），当且仅当 **$\Gamma$ 的每一个有穷子集 $\Gamma_0 \subseteq \Gamma$ 都有模型（可满足）**。等价表述：若 $\Gamma \models Q$，则必存在 $\Gamma$ 的某个有穷子集 $\Gamma_0$ 使得 $\Gamma_0 \models Q$。

**三句话看懂证明**：若 $\Gamma \models Q$，由完全性定理得 $\Gamma \vdash Q$。而任何一条形式推演序列 $A_1, \dots, A_n$ 长度都是**有穷的 $n$ 行**，最多只能引用 $\Gamma$ 中的有限个前提，记这有限个前提组成的子集为 $\Gamma_0$，则该序列本身就证明了 $\Gamma_0 \vdash Q$；再由可靠性定理回到语义，立得 **$\Gamma_0 \models Q$**！

## 一阶理论、可判定性边界与哥德尔不完全性区分

### 一阶理论（Theory）与等词公理

在一阶逻辑公理 A1–A5 之外，如果我们针对特定数学结构再添加一批刻画专属运算和关系的闭公式作为**非逻辑公理（专用公理）**，得到的语句集 $T$ 就叫一个**一阶理论**，满足 $T$ 全部公理的结构就叫 $T$ 的**模型**。例如：

- **带等词的一阶系统**：增加自反公理 $t = t$、函数保等公理 $t_1 = s_1 \land \dots \land t_n = s_n \to f(t_1, \dots, t_n) = f(s_1, \dots, s_n)$ 与谓词替换公理 $t_1 = s_1 \land \dots \land t_n = s_n \to (P(t_1, \dots, t_n) \to P(s_1, \dots, s_n))$（依然保持可靠与完备！）；
- **群论、环论、域论公理**，以及第五章重点展示的**皮亚诺算术理论 PA**（含 $0$、后继 $s$、加法 $+$、乘法 $\circ$ 及归纳公理模式）。

### 可判定、半可判定与不可判定（必考边界表！）

既然完全性定理保证了“凡有效式都有有限长证明”，那是不是随便给我一个一阶公式，计算机都能在有限时间内算出它是不是永真式？**1936 年丘奇（Church）和图灵（Turing）给出了否定回答！**

| 逻辑系统或公式片段 | 有效性判定复杂度状态 | 底层原因拆解 |
| --- | --- | --- |
| **命题逻辑** | **能行可判定（Decidable）** | $n$ 个变元只有有限的 $2^n$ 行真值表，穷举必在有限步停机回答“是”或“否” |
| **一元谓词演算**（只含一元谓词 $P(x), Q(x)$，无函词无多元谓词） | **能行可判定** | 具有有穷模型性质：含 $k$ 个一元谓词的公式若有效，只需检验大小不超过 $2^k$ 的有限论域即可！ |
| 前束范式前缀为 $\forall^* B$、$\exists^* B$ 或 $\exists^* \forall^* B$（无函词 Bernays–Schönfinkel 类） | **能行可判定** | Skolem 化后只产生有限个常元、不产生函词，Herbrand 域有穷！（第五章课件定理 5.3.1） |
| **一般一阶谓词逻辑**（只要至少含 $1$ 个二元谓词，2024 春第 12 次作业判断第 3 题！） | **不可判定，但半可判定（Semi-decidable / 递归可枚举）** | **若公式有效**：按长度字典序枚举所有合法证明序列，迟早会撞上它的证明并停机报 YES；**若公式无效**：反模型可能是无穷集合，枚举程序可能永远停不下来！ |
| 无乘法的自然数加法算术（Presburger 算术 $\langle \mathbb{N}, 0, s, + \rangle$） | **可靠、完全且可判定** | 第五章课件第 25 页结论 |
| 含加法**与乘法**的自然数算术（Peano 算术 PA $\langle \mathbb{N}, 0, s, +, \times \rangle$） | **不可判定且不完全！** | 哥德尔第一不完全性定理 |

### 终极概念辨析：为什么“哥德尔完全性定理”与“哥德尔不完全性定理”毫不矛盾

同一个哥德尔在 1929 年证了“完全性定理”，1931 年又证了“不完全性定理”，初看名字像在自己打自己脸，其实两个词说的根本不是同一个层面：

- **一阶逻辑的完全性定理（语义 $\to$ 语法完备）**：谈论的是**纯一阶逻辑系统 $K$**，说的是“如果在**所有可能的模型**里都为真的普遍逻辑规律（$\Gamma \models Q$），那么在语法上一定能从 $\Gamma$ 推出来（$\Gamma \vdash Q$）”。
- **算术理论的不完全性定理（理论否定完备性缺失）**：谈论的是像 **Peano 算术 $T_{\mathrm{PA}}$** 这样足够强、一致且公理可递归识别的特定数学理论。它说的是：在 $T_{\mathrm{PA}}$ 中存在一个闭语句 $G$，它在**标准自然数模型 $\mathbb{N}$** 中为真，但 **$T_{\mathrm{PA}} \not\vdash G$ 且 $T_{\mathrm{PA}} \not\vdash \neg G$**！
- **两者合在一起恰恰揭示了什么？** 既然 $T_{\mathrm{PA}} \not\vdash G$，由哥德尔**完全性**定理反推，必然有 $T_{\mathrm{PA}} \not\models G$——这意味着除了我们熟悉的普通自然数 $\mathbb{N}$ 之外，宇宙中还存在着满足全部皮亚诺公理 $T_{\mathrm{PA}}$、却让 $G$ 为假的**非标准算术模型**！一阶公理拦不住这些异构怪模型的混入（这也与 **Löwenheim–Skolem 定理**一脉相承）。两座定理非但不矛盾，反而共同勾勒出了形式化数学最深邃的边界。

**思考与小练 2**（2024 春北航期末公理证明第 1 题原题）：假设 $Q(x)$ 不含除 $x$ 以外的自由变元，$R(y)$ 不含除 $y$ 以外的自由变元。不用演绎定理，证明：

$$
\vdash \forall x \forall y \bigl(Q(x) \to R(y)\bigr) \to \bigl(\forall x Q(x) \to \forall y R(y)\bigr)
$$

（题干给定可直接使用定理：T1: $P \to Q, Q \to R \vdash P \to R$；T2: $\vdash (Q \to R) \to ((P \to Q) \to (P \to R))$；T3: $Q \to (P \to R), P \vdash Q \to R$。）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：看清题干给的利器 T3 和 A5！左边对 $\forall x \forall y (Q(x) \to R(y))$ 先用一次 A4 脱掉外层 $\forall x$，得到 $\forall y (Q(x) \to R(y))$；注意 $y$ 不在 $Q(x)$ 中自由出现，直接接一条 **A5** 就变成了 $Q(x) \to \forall y R(y)$！再配合 $\forall x Q(x) \to Q(x)$（A4）、T2 和 T3，竟然连一次 UG 都不用写，**$7$ 行直接秒杀**！

**完整解答**（对齐 2024 春官方标准参考答案 1，仅 $7$ 步）：

| 步骤 | 推演公式 | 依据 |
| :---: | --- | --- |
| $A_1$ | $\forall x \forall y \bigl(Q(x) \to R(y)\bigr) \to \forall y \bigl(Q(x) \to R(y)\bigr)$ | A4（对变元 $x$ 取 $t = x$，因 $x$ 对 $\forall y(Q(x)\to R(y))$ 可代入） |
| $A_2$ | $\forall y \bigl(Q(x) \to R(y)\bigr) \to \bigl(Q(x) \to \forall y R(y)\bigr)$ | A5（因 $Q(x)$ 仅含自由变元 $x$，故 $y \notin \mathrm{Var}(Q(x))$！） |
| $A_3$ | $\forall x \forall y \bigl(Q(x) \to R(y)\bigr) \to \bigl(Q(x) \to \forall y R(y)\bigr)$ | 对 $A_1, A_2$ 应用传递律 T1 |
| $A_4$ | $\bigl(Q(x) \to \forall y R(y)\bigr) \to \Bigl(\bigl(\forall x Q(x) \to Q(x)\bigr) \to \bigl(\forall x Q(x) \to \forall y R(y)\bigr)\Bigr)$ | 给定定理 T2 |
| $A_5$ | $\forall x Q(x) \to Q(x)$ | A4 |
| $A_6$ | $\bigl(Q(x) \to \forall y R(y)\bigr) \to \bigl(\forall x Q(x) \to \forall y R(y)\bigr)$ | 对 $A_4, A_5$ 应用给定规则 T3 |
| $A_7$ | $\forall x \forall y \bigl(Q(x) \to R(y)\bigr) \to \bigl(\forall x Q(x) \to \forall y R(y)\bigr)$ | 对 $A_3, A_6$ 应用传递律 T1 |

**易错提醒**：最后检查一个细节——在 $A_7$ 中，字母 $x$ 在左半边被 $\forall x$ 约束、在右半边也被 $\forall x$ 约束，但在中间桥梁 $A_1 \sim A_6$ 里 $x$ 是自由出现的！为什么这完全合法？因为在形式推演序列里，中间步骤出现自由变元毫无问题，而且本题假设了 $x \neq y$（若允许字母 $x$ 与 $y$ 是同一个变元符号，则只需在开头先对 $\forall y$ 做改名引理即可；题干明确区分了“除 $x$ 以外”“除 $y$ 以外”并给出了这条 7 步满分路线）。

</details>

**思考与小练 3**：综合判断下列四个关于元定理的说法是否正确，并逐一说明理由：
(1) 若公式集 $\Gamma$ 可满足，则对任意公式 $Q$，不可能同时有 $\Gamma \vdash Q$ 和 $\Gamma \vdash \neg Q$；
(2) 若 $\Gamma \not\vdash Q$，则必有 $\Gamma \vdash \neg Q$；
(3) 设 $\Gamma$ 是无穷语句集，若对任意有穷子集 $\Gamma_0 \subseteq \Gamma$ 都有 $\Gamma_0$ 协调，则整个无穷集 $\Gamma$ 一定存在模型；
(4) 因为一阶逻辑具有完全性，所以存在一个通用算法，输入任意一阶语句 $A$，总能在有限步内判定 $\vdash A$ 是否成立。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：紧扣“可靠性 + 完全性 $\iff$（协调 $\iff$ 可满足）”、紧致性定理以及丘奇不可判定定理逐条核对。特别小心第 (2) 条把“语法完全性”和“理论否定完备性”混为一谈的经典骗局！

**完整解答**：

1. **正确（$\sqrt{}$）**：若同时有 $\Gamma \vdash Q$ 和 $\Gamma \vdash \neg Q$，由可靠性定理知 $\Gamma \models Q$ 且 $\Gamma \models \neg Q$。若 $\Gamma$ 可满足（存在模型 $\mathcal{M}$ 满足 $\Gamma$），则 $\mathcal{M}$ 既要使 $Q$ 取 $1$ 又要使 $\neg Q$ 取 $1$，矛盾！
2. **错误（$\times$）**！举最简单的例子：令 $\Gamma = \varnothing$，取单个原子命题 $Q = p$。因为 $p$ 不是永真式，由可靠性知 $\not\vdash p$；同时 $\neg p$ 也不是永真式，同样有 $\not\vdash \neg p$！“逻辑系统的完全性（$\models Q \implies \vdash Q$）”绝不意味着“每个公式要么可证要么可否证”！
3. **正确（$\sqrt{}$）**：对任意有穷子集 $\Gamma_0$，$\Gamma_0$ 协调 $\Longrightarrow$ $\Gamma_0$ 可满足（由完全性定理）；既然 $\Gamma$ 的每个有穷子集都可满足，由**紧致性定理**知整个无穷集 $\Gamma$ 可满足，即必存在模型！
4. **错误（$\times$）**：完全性只保证“若 $\models A$ 则存在有限长证明（从而可半判定确认 YES）”，但当 $\not\models A$（即 $\not\vdash A$）时，证明枚举过程永不停机，由丘奇-图灵定理，一般一阶逻辑的定理判定问题是**不可判定的**。

**易错提醒**：第 (2) 题是期末选择题高频干扰项——哪怕在协调的理论里，只要该理论还没把所有分支情况钉死（比如群论公理 $T_{\mathrm{group}}$ 既推不出交换律 $\forall x \forall y(xy=yx)$，也推不出它的否定，因为既有阿贝尔群又有非阿贝尔群！），$T \not\vdash Q$ 与 $T \not\vdash \neg Q$ 同时成立再正常不过了。

</details>
