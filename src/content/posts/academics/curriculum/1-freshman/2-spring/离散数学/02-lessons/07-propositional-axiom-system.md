---
title: "第 8 讲 · 命题逻辑公理系统与形式证明"
description: "深入理解卢卡西维茨公理系统 L（A1–A3 与 MP），拆解 A→A 经典五步硬证的凑项心法，掌握演绎定理四情形归纳证明，练就在禁用演绎定理条件下手写满分形式证明的固定套路"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

从这一讲开始，我们正式踏上第一讲埋下的第二条平行铁轨——**纯语法形式推演（$\vdash$）**。

刚学这一章时，几乎每个同学心里都会憋着一口气：“要证 $(Q \to R) \to (\neg R \to \neg Q)$，我画四行真值表或者做两步等值演算 $10$ 秒钟就证完了，为什么公理系统非要把双手绑在背后，不准看真假、不准用德摩根律，逼我拿三条干巴巴的公理绕十几行弯路？”

答案有两层：第一，到了下一讲的一阶谓词逻辑，论域有无穷多个甚至自身就是无限集，**真值表彻底失效了**，人类和计算机唯一能依赖的严格证明就是有穷步的符号推演序列；第二，只有把推理规则压缩到最少（仅剩 $3$ 条公理模式 + $1$ 条 MP 规则），我们才能在第九讲用数学归纳法轻松证明整套系统的可靠性与完备性！

而且在北航期末考试中，最后两大题固定是 **$20$ 分的公理证明题**，并且卷面上常年印着一行黑体警告：**“不可用演绎定理，使用演绎定理按照 50% 等比例减分；只允许使用公理、MP 及题目给定的定理！”** 这一讲我就带你把这台看似天书的机器彻底拆穿，让你在考场上像拼乐高一样稳拿这 $20$ 分。

## 卢卡西维茨（Łukasiewicz）命题公理系统 $L$

一个形式公理系统由四部分组成：**初始符号集**、**合式公式形成规则**、**公理集**与**变形（推理）规则**。

### 为什么只保留 $\{\neg, \to\}$：缩写定义的妙用

第四讲我们已经证过 $\{\neg, \to\}$ 是极小联结词完备集！为了避免给 $\land, \lor, \leftrightarrow, \oplus$ 各自再配一堆冗余公理，北航教材采用的**卢卡西维茨公理系统 $L$** 在底层字符表里**只承认 $\neg$ 和 $\to$ 两个联结词**。凡是在题目里看到的 $\lor, \land, \leftrightarrow$，统统只被当成以下**缩写（宏定义）**（2024 春期末公理证明第 2 题核心考点，必须默写到肌肉记忆！）：

$$
Q \lor R \;:=\; \neg Q \to R, \qquad Q \land R \;:=\; \neg(Q \to \neg R), \qquad Q \leftrightarrow R \;:=\; (Q \to R) \land (R \to Q)
$$

这意味着：一旦考题让你证明含 $P \land Q$ 的式子（比如 2024 春真题 $\vdash (Q \to \neg(P \land Q)) \to (P \land Q \to R)$），你只需在关键行依据栏写上一句 “$P \land Q \equiv \neg(P \to \neg Q)$”，直接把它拆开成 $\neg(P \to \neg Q)$，瞬间就回到了纯 $\neg, \to$ 的主场！

### 三条公理模式 A1–A3 与唯一规则 MP

设 $P, Q, R$ 代表**任意合式公式**（正因如此，下面三条叫**公理模式 Axiom Schemas**，每条都代表无穷多个具体公理实例）：

- **公理模式 A1（肯定后件律 / 弱化律）**：

$$
R \to (Q \to R)
$$

  *直觉抓手*：如果 $R$ 已经到手了，在它前面随便塞任何无关前提 $Q$，都能组成 $Q \to R$（“加废话前提永远合法”）。

- **公理模式 A2（蕴涵分配律）**：

$$
\bigl(P \to (Q \to R)\bigr) \to \bigl((P \to Q) \to (P \to R)\bigr)
$$

  *直觉抓手*：把公共大前提 $P$ 分发给 $Q \to R$ 的两边——只要在 $P$ 下有 $Q \to R$，且在 $P$ 下也有 $Q$，那么在 $P$ 下就有 $R$！（它是连接长推理链的总调度器。）

- **公理模式 A3（逆否消负律 / 换位律）**：

$$
(\neg Q \to \neg R) \to (R \to Q)
$$

  *生死级警告（2024 春第 10 次作业高频错题！）*：**盯死负号的位置！A3 的前件里 $Q$ 和 $R$ 头顶必须双双戴着负号 $\neg$，而后件脱掉这两个负号并倒转顺序！** 像 $(Q \to R) \to (\neg R \to \neg Q)$ 或 $(\neg Q \to R) \to (\neg R \to Q)$ **全都不是 A3 的公理实例**！如果题目没把它们列为可直接引用的已知定理，直接拿来写“依据：A3”当场判错！

- **唯一变形规则——分离规则（MP, Modus Ponens）**：
  从已证行 $Q$ 和已证行 $Q \to R$，可推得新行 $R$（北航课件在证据栏常简记为 “$A_j = A_i \to A_k$” 或 “$i, j$ MP”）。

### 形式推演 $\Gamma \vdash Q$ 与定理 $\vdash Q$ 的严格定义

设 $\Gamma$ 是公式集合，$Q$ 是公式。所谓从前提集 $\Gamma$ 到 $Q$ 的一个**推演（形式证明）**，是一个有穷长的公式序列 $A_1, A_2, \dots, A_n$，使得末尾项 $A_n = Q$，且对每一步 $A_k$（$1 \le k \le n$），**必居以下三种合法来源之一**：

1. $A_k$ 是公理模式 A1、A2 或 A3 的某个具体代换实例；
2. $A_k \in \Gamma$（属于给定的前提集合）；
3. 存在前面的两步 $i, j < k$，使得 $A_j$ 恰为 $(A_i \to A_k)$，由 $A_i$ 和 $A_j$ 经 MP 规则分离得出 $A_k$。

若存在这样的序列，记作 **$\Gamma \vdash Q$**。当 $\Gamma = \varnothing$（不依赖任何外部前提，全靠公理和 MP 硬推出来）时，简记为 **$\vdash Q$**，此时称 $Q$ 为系统 $L$ 的**定理（Theorem）**。

再次敲黑板（2024 春选择第 4 题）：检查一个序列是不是合法推演，**只查上面这三条语法来源，绝不能以“该行公式是永真式”作为合法依据**！

## 破冰第一战：$\vdash Q \to Q$ 经典五步硬证为什么那样凑

连最天经地义的同一律 $Q \to Q$ 都不是 A1–A3 的直接实例（A1 是 $Q \to (R \to Q)$，多了一层 $R$；A2 太长；A3 带负号）。历史上无数学生背下了它的五步证明，却不明白**第一个想到这个证明的人是怎么凑出来的**。我们倒着推一遍，窗户纸一捅就破！

- **倒推思考**：手里能消掉多余层的唯一工具是 **A2**：$(P \to (S \to T)) \to ((P \to S) \to (P \to T))$。
  我们的终极目标是让最右边的结论 $(P \to T)$ 变成 **$Q \to Q$**！所以毫无疑问，必须令 **$P := Q$** 且 **$T := Q$**！

- 代进 A2 一看，式子变成了：

$$
\bigl(Q \to (S \to Q)\bigr) \to \bigl((Q \to S) \to (Q \to Q)\bigr)
$$

- 太棒了！要想用两次 MP 把最右边的 $(Q \to Q)$ 剥出来，我们需要中间那个神秘的公式 $S$ 同时让两块前件都能靠 A1 免费白拿：
  1. 第一块前件 $Q \to (S \to Q)$：无论 $S$ 选什么，它**天生就是 A1 的实例**！
  2. 第二块前件 $Q \to S$：我们也想让它直接是 A1 的实例！回忆 A1 长成 $Q \to (R \to Q)$，只要令 **$S := (R \to Q)$**（干脆就取最省字母的 **$S := (Q \to Q)$**！），那么 $Q \to (Q \to Q)$ 也是现成的 A1 实例！

谜底彻底揭晓！正着写出来就是名垂青史的五步证明（务必滚瓜烂熟，演绎定理全靠它垫底）：

| 行号 | 推演公式 | 严格依据（注明模式代换） |
| :---: | --- | --- |
| $A_1$ | $Q \to \bigl((Q \to Q) \to Q\bigr)$ | A1（以 $Q$ 代 $R$，以 $Q \to Q$ 代 $Q$） |
| $A_2$ | $\Bigl(Q \to \bigl((Q \to Q) \to Q\bigr)\Bigr) \to \Bigl(\bigl(Q \to (Q \to Q)\bigr) \to (Q \to Q)\Bigr)$ | A2（以 $Q$ 代 $P$，以 $Q \to Q$ 代 $Q$，以 $Q$ 代 $R$） |
| $A_3$ | $\bigl(Q \to (Q \to Q)\bigr) \to (Q \to Q)$ | 由 $A_1, A_2$ 经 MP 规则 |
| $A_4$ | $Q \to (Q \to Q)$ | A1（以 $Q$ 代 $R$，以 $Q$ 代 $Q$） |
| $A_5$ | $Q \to Q$ | 由 $A_4, A_3$ 经 MP 规则 |

## 演绎定理：把“证蕴涵式”瞬间降维成“加前提”

刚刚证一个短短的 $Q \to Q$ 都要反推半天，如果要证三层嵌套蕴涵 $\vdash (P \to (Q \to R)) \to (Q \to (P \to R))$ 岂不是要写断手？别急，元定理救场了！

> **定理 1（命题逻辑演绎定理 / Deduction Theorem）**：设 $\Gamma$ 为任意公式集，$A, B$ 为任意公式，则：
>
> $$
> \Gamma \cup \{A\} \vdash B \quad \Longleftrightarrow \quad \Gamma \vdash A \to B
> $$

### 四情形归纳证明（2024 春第 12 次作业综合第 8 题原题，必会！）

- **右推左（充分性）极简**：已知 $\Gamma \vdash A \to B$，则在 $\Gamma \cup \{A\}$ 下既有 $A \to B$，又有新前提 $A$，做一次 MP 立得 $B$！
- **左推右（必要性）对 $\Gamma \cup \{A\} \vdash B$ 的推演序列长度 $n$ 做强归纳**（这段证明本身其实就是一个**把含前提 $A$ 的证明自动编译成不含前提 $A$ 的纯公理证明的编译器算法**！）：
  考察推演末尾公式 $B$（即第 $n$ 步）的四种可能身世：

  1. **情形 1（$B$ 是公理）**：既然 $B$ 本身是公理，在 $\Gamma$ 下写出：① $B$（公理）；② $B \to (A \to B)$（A1）；③ $A \to B$（①② MP），故 $\Gamma \vdash A \to B$。
  2. **情形 2（$B \in \Gamma$）**：把上面第 ① 步依据改成“$B \in \Gamma$”，②③ 完全照抄（A1 + MP），立刻得 $\Gamma \vdash A \to B$。
  3. **情形 3（$B$ 恰好就是附加前提 $A$ 自身）**：此时要证 $\Gamma \vdash A \to A$——直接把上一节刚证好的五步定理 $\vdash A \to A$ 抄进来即可！
  4. **情形 4（$B$ 是由前面某两步 $Q$ 和 $Q \to B$ 经 MP 推出的）**：因为 $Q$ 和 $Q \to B$ 的推演长度都严格小于 $n$，由归纳假设，我们已经拥有了两个纯 $\Gamma$ 下的推演 **$\Gamma \vdash A \to Q$** 和 **$\Gamma \vdash A \to (Q \to B)$**！把这两段推演拼起来，末尾接上 **A2** 实例：

   $$
   \bigl(A \to (Q \to B)\bigr) \to \bigl((A \to Q) \to (A \to B)\bigr)
   $$

     连续做两次 MP，瞬间吐出 $A \to B$！归纳完毕！

有了演绎定理，只要题目**允许**使用演绎定理，证 $\vdash (P \to (Q \to R)) \to (Q \to (P \to R))$ 简直像切豆腐：只需证 $\{P \to (Q \to R),\ Q,\ P\} \vdash R$——把 $P$ 喂给 $P \to (Q \to R)$ 得 $Q \to R$，再把 $Q$ 喂进去得 $R$，最后连用 $3$ 次演绎定理把三个前提倒着退回箭头左边，五步收工！

### 反证律、归谬律与爆炸引理

在系统 $L$ 中，围绕否定号 $\neg$ 有四块核心积木（北航课件第 4.5 节高频模块）：

1. **爆炸引理**：$\vdash \neg Q \to (Q \to R)$（三步纯公理秒证：① $\neg Q \to (\neg R \to \neg Q)$ [A1]；② $(\neg R \to \neg Q) \to (Q \to R)$ [A3]；再接传递律得证！说明只要同时推出 $Q$ 和 $\neg Q$，做两次 MP 就能推出全宇宙任意公式 $R$！）；
2. **双重否定律**：$\vdash \neg\neg Q \to Q$ 与 $\vdash Q \to \neg\neg Q$；
3. **正向假言易位（逆否律）**：$\vdash (Q \to R) \to (\neg R \to \neg Q)$（靠 $Q \to R$ 两头接上 $\neg\neg Q \to Q$ 与 $R \to \neg\neg R$ 凑出 $\neg\neg Q \to \neg\neg R$，最后用一次 **A3** 脱掉一层负号即得！）；
4. **反证律与归谬律**：若 $\Gamma, \neg Q \vdash R$ 且 $\Gamma, \neg Q \vdash \neg R$，则 $\Gamma \vdash Q$；若 $\Gamma, Q \vdash R$ 且 $\Gamma, Q \vdash \neg R$，则 $\Gamma \vdash \neg Q$。

## 北航考场保命绝技：禁用演绎定理时怎么手写满分证明

看清北航期末卷的真实规则（见 2022、2024 春真题第五大题）：

1. 题目明确写“**不可使用演绎定理**（用了扣一半分数）”；
2. 但出题老师非常厚道，会在题干下方给出一组**“可直接使用的定理”**，最常给的三把瑞士军刀是：
   - **三段传递规则**：$P \to Q,\ Q \to R \vdash P \to R$（以及公式版 $\vdash (Q \to R) \to ((P \to Q) \to (P \to R))$）；
   - **带前提分离引理**：$Q \to (P \to R),\ P \vdash Q \to R$；
   - **各类换位律**：如 $\vdash (P \to Q) \to (\neg Q \to \neg P)$ 或 $\vdash (\neg P \to Q) \to (\neg Q \to P)$。

**固定破题心法**：

1. **若题干没给传递律，自己 $3$ 步就能造出后接传递定理 $\vdash (Q \to R) \to ((P \to Q) \to (P \to R))$**：
   ① $(Q \to R) \to (P \to (Q \to R))$ [A1]；② $(P \to (Q \to R)) \to ((P \to Q) \to (P \to R))$ [A2]；若在带前提下已有 $Q \to R$，① MP 得 $P \to (Q \to R)$，再接 ② MP 得 $(P \to Q) \to (P \to R)$，最后喂入 $P \to Q$ 立得 $P \to R$！（这就是把演绎定理情形 4 手动内联展开！）

2. **遇到 $\land$ 或 $\lor$ 第一时间按缩写定义破壳**：把 $P \land Q$ 改写成 $\neg(P \to \neg Q)$，把 $P \lor Q$ 改写成 $\neg P \to Q$。
3. **先在草稿纸上顺着自然推理画好箭头链 $X_1 \to X_2 \to X_3 \to X_4$，再用传递律和换位律把每一节链条焊死**！

**真题硬核实战**（2024 春北航期末压轴最后 1 题原题）：
不用演绎定理，证明 $\vdash \bigl(Q \to \neg(P \land Q)\bigr) \to (P \land Q \to R)$。
（题干给定可直接使用的定理：T1: $A \to B, B \to C \vdash A \to C$；T2: $\vdash (\neg A \to B) \to (\neg B \to A)$；T3: $\vdash (A \to B) \to ((B \to C) \to (A \to C))$；T4: $\vdash (\neg B \to B) \to (A \to B)$。）

- **草稿纸破案思路**：记缩写块 $W := P \to \neg Q$，那么 $P \land Q$ 就是 $\neg W$！我们要证的目标瞬间露出了真面目：

  $$
  \vdash (Q \to \neg\neg W) \to (\neg W \to R)
  $$

  怎么搭桥？看 $W = P \to \neg Q$：由 A1 天生就有 $\neg Q \to (P \to \neg Q)$，即 $\neg Q \to W$！用 T2 换位一下立刻得到 **$\neg W \to Q$**！
  妙极了！现在左边条件如果给了 $Q \to \neg\neg W$，跟手里的固定真理 $\neg W \to Q$ 一串（用 T3），不就得到了 $\neg W \to \neg\neg W$ 吗？再用 A3 把 $\neg W \to \neg\neg W$ 变成 $\neg W \to W$，套上题干特意塞给我们的 T4 $(\neg W \to W) \to (\neg R \to W)$，再换位一次就变出 $\neg W \to R$ 了！

- **答卷满分逐行证明**：

| 步骤 | 推演公式 | 依据 |
| :---: | --- | --- |
| $A_1$ | $\neg Q \to (P \to \neg Q)$ | A1 |
| $A_2$ | $\bigl(\neg Q \to (P \to \neg Q)\bigr) \to \bigl(\neg(P \to \neg Q) \to Q\bigr)$ | 已知定理 T2 |
| $A_3$ | $\neg(P \to \neg Q) \to Q$ | $A_1, A_2$ MP |
| $A_4$ | $\bigl(\neg(P \to \neg Q) \to Q\bigr) \to \Bigl(\bigl(Q \to \neg\neg(P \to \neg Q)\bigr) \to \bigl(\neg(P \to \neg Q) \to \neg\neg(P \to \neg Q)\bigr)\Bigr)$ | 已知定理 T3 |
| $A_5$ | $\bigl(Q \to \neg\neg(P \to \neg Q)\bigr) \to \bigl(\neg(P \to \neg Q) \to \neg\neg(P \to \neg Q)\bigr)$ | $A_3, A_4$ MP |
| $A_6$ | $\bigl(\neg(P \to \neg Q) \to \neg\neg(P \to \neg Q)\bigr) \to \bigl(\neg(P \to \neg Q) \to (P \to \neg Q)\bigr)$ | A3（以 $P\to\neg Q$ 代 $Q$，$\neg(P\to\neg Q)$ 代 $R$） |
| $A_7$ | $\bigl(\neg(P \to \neg Q) \to (P \to \neg Q)\bigr) \to \bigl(\neg R \to (P \to \neg Q)\bigr)$ | 已知定理 T4（以 $\neg R$ 代 $A$，$P\to\neg Q$ 代 $B$） |
| $A_8$ | $\bigl(\neg R \to (P \to \neg Q)\bigr) \to \bigl(\neg(P \to \neg Q) \to R\bigr)$ | 已知定理 T2 |
| $A_9$ | $\bigl(Q \to \neg\neg(P \to \neg Q)\bigr) \to \bigl(\neg(P \to \neg Q) \to R\bigr)$ | 对 $A_5, A_6, A_7, A_8$ 连续应用传递律 T1 |
| $A_{10}$ | $\bigl(Q \to \neg(P \land Q)\bigr) \to (P \land Q \to R)$ | 缩写定义 $P \land Q := \neg(P \to \neg Q)$ |

看！题干给你的那四条“可直接使用定理”没有一条是白给的，顺着缩写展开一步扣一步，跟拼图严丝合缝！

**思考与小练 1**：只用公理 A1、A2、A3 和 MP 规则（不借用任何额外定理，也不准用演绎定理），在 $7$ 步以内证明带前提推演：

$$
P \to Q,\ Q \to R \vdash P \to R
$$

（提示：把 $Q \to R$ 用 A1 套上外衣 $P \to (Q \to R)$，然后扔进 A2！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：手里有 $Q \to R$ 和 $P \to Q$，目标是 $P \to R$。A2 能从 $P \to (Q \to R)$ 和 $P \to Q$ 推出 $P \to R$，只差一步用 A1 从 $Q \to R$ 造出 $P \to (Q \to R)$！

**完整解答**：

| 步骤 | 推演公式 | 依据 |
| :---: | --- | --- |
| $A_1$ | $Q \to R$ | 前提（$\in \Gamma$） |
| $A_2$ | $(Q \to R) \to \bigl(P \to (Q \to R)\bigr)$ | A1（以 $Q \to R$ 代 $R$，以 $P$ 代 $Q$） |
| $A_3$ | $P \to (Q \to R)$ | $A_1, A_2$ MP |
| $A_4$ | $\bigl(P \to (Q \to R)\bigr) \to \bigl((P \to Q) \to (P \to R)\bigr)$ | A2 |
| $A_5$ | $(P \to Q) \to (P \to R)$ | $A_3, A_4$ MP |
| $A_6$ | $P \to Q$ | 前提（$\in \Gamma$） |
| $A_7$ | $P \to R$ | $A_6, A_5$ MP |

**易错提醒**：这 $7$ 行是整个 Hilbert 系统最核心的“微指令宏”！如果某道考题没有在提示里白送传递律，你随时可以在卷子上花 $30$ 秒把这 $7$ 行写出来作为引理合法调用！

</details>

**思考与小练 2**：只用公理 A1–A3、MP 以及已证的五步定理 $\vdash X \to X$，不用演绎定理，证明**双重否定消去律 $\vdash \neg\neg Q \to Q$**，并利用它再三步推得 **$\vdash Q \to \neg\neg Q$**！（提示：在 A3 $(\neg A \to \neg B) \to (B \to A)$ 里，怎样代换才能让右后件出现 $\neg\neg Q \to Q$？试试令 $B := \neg\neg Q, A := Q$，前件 $\neg Q \to \neg\neg\neg Q$ 还不认识，那再套一次 A3 呢？）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：北航课件第 38–39 页经典技巧！对 $\neg Q \to \neg\neg\neg Q$ 逆用一次 A3：它本身能由 $(\neg\neg\neg\neg Q \to \neg\neg Q) \to (\neg Q \to \neg\neg\neg Q)$ 推出；或者更巧地利用爆炸引理 $\vdash \neg X \to (X \to Y)$：令 $X := \neg Q, Y := \neg\neg\neg Q$，直接用 A1 得 $\neg\neg Q \to (\neg\neg\neg\neg Q \to \neg\neg Q)$，用 A3 翻两次！

**完整解答**：

1. **先证 $\vdash \neg\neg Q \to Q$（A1 塞四重否定 + 连续两次 A3 剥壳 + 恒等收缩）**：
   - $A_1$: $\neg\neg Q \to (\neg\neg\neg\neg Q \to \neg\neg Q)$ —— **A1**（以 $\neg\neg Q$ 代 $R$，以 $\neg\neg\neg\neg Q$ 代 $Q$）
   - $A_2$: $(\neg\neg\neg\neg Q \to \neg\neg Q) \to (\neg Q \to \neg\neg\neg Q)$ —— **A3**（以 $\neg\neg\neg Q$ 代 $Q$，以 $\neg Q$ 代 $R$）
   - $A_3$: $(\neg Q \to \neg\neg\neg Q) \to (\neg\neg Q \to Q)$ —— **A3**（以 $Q$ 代 $Q$，以 $\neg\neg Q$ 代 $R$）
   - $A_4$: $\neg\neg Q \to (\neg\neg Q \to Q)$ —— 对 $A_1, A_2, A_3$ 应用传递律（纯公理展开即 A1+A2）
   - $A_5$: $\bigl(\neg\neg Q \to (\neg\neg Q \to Q)\bigr) \to \bigl((\neg\neg Q \to \neg\neg Q) \to (\neg\neg Q \to Q)\bigr)$ —— **A2**
   - $A_6$: $(\neg\neg Q \to \neg\neg Q) \to (\neg\neg Q \to Q)$ —— $A_4, A_5$ MP
   - $A_7$: $\neg\neg Q \to \neg\neg Q$ —— 已证五步定理 $\vdash X \to X$
   - $A_8$: $\neg\neg Q \to Q$ —— $A_7, A_6$ MP
2. **再由 $\vdash \neg\neg X \to X$ 三步秒杀 $\vdash Q \to \neg\neg Q$**（北航课件第 39 页标准证法）：
   - $D_1$: $(\neg\neg\neg Q \to \neg Q) \to (Q \to \neg\neg Q)$ —— **A3**（以 $\neg\neg Q$ 代 $Q$，以 $Q$ 代 $R$）
   - $D_2$: $\neg\neg\neg Q \to \neg Q$ —— 已证定理 $\vdash \neg\neg X \to X$（以 $\neg Q$ 代 $X$）
   - $D_3$: $Q \to \neg\neg Q$ —— $D_2, D_1$ MP！

**易错提醒**：体会一下 $A_4 \sim A_8$ 里的黄金套路——**当你推出来一个前件重复了两次的怪式子 $Y \to (Y \to Z)$ 时，扔进 A2 配上一句恒等律 $Y \to Y$，就能瞬间把两个 $Y$ 合并成一个 $Y \to Z$**！下一道真题马上还要用到这一招！

</details>

**思考与小练 3**（2022 春北航期末证明第 2 题原题）：不可用演绎定理，利用给定定理（T1: $P \to Q, Q \to R \vdash P \to R$；T2: $\vdash X \to X$；T3: $\vdash (P \to Q) \to (\neg Q \to \neg P)$），证明：

$$
\neg\bigl((Q \to R) \to R\bigr) \vdash \neg Q
$$

（提示：逆向思考！手里有 $\neg((Q \to R) \to R)$ 要证 $\neg Q$，结合逆否律 T3，只需先空手证出定理 $\vdash Q \to ((Q \to R) \to R)$！怎么用 T2 $(Q \to R) \to (Q \to R)$ 和 A2 凑出它？）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：盯住目标定理 $Q \to ((Q \to R) \to R)$！如果把 $(Q \to R)$ 整体看成 A2 里的 $P$，对恒等式 $(Q \to R) \to (Q \to R)$ 用一次 A2，直接变出 $((Q \to R) \to Q) \to ((Q \to R) \to R)$！而左前件 $Q \to ((Q \to R) \to Q)$ 恰恰是 A1！一串就通了！

**完整解答**：

| 步骤 | 推演公式 | 依据 |
| :---: | --- | --- |
| $A_1$ | $(Q \to R) \to (Q \to R)$ | 给定定理 T2（以 $Q \to R$ 代 $X$） |
| $A_2$ | $\bigl((Q \to R) \to (Q \to R)\bigr) \to \Bigl(\bigl((Q \to R) \to Q\bigr) \to \bigl((Q \to R) \to R\bigr)\Bigr)$ | A2（以 $Q \to R$ 代 $P$） |
| $A_3$ | $\bigl((Q \to R) \to Q\bigr) \to \bigl((Q \to R) \to R\bigr)$ | $A_1, A_2$ MP |
| $A_4$ | $Q \to \bigl((Q \to R) \to Q\bigr)$ | A1 |
| $A_5$ | $Q \to \bigl((Q \to R) \to R\bigr)$ | 对 $A_4, A_3$ 应用传递律 T1 |
| $A_6$ | $\Bigl(Q \to \bigl((Q \to R) \to R\bigr)\Bigr) \to \Bigl(\neg\bigl((Q \to R) \to R\bigr) \to \neg Q\Bigr)$ | 给定定理 T3 |
| $A_7$ | $\neg\bigl((Q \to R) \to R\bigr) \to \neg Q$ | $A_5, A_6$ MP |
| $A_8$ | $\neg\bigl((Q \to R) \to R\bigr)$ | 前提（$\in \Gamma$） |
| $A_9$ | $\neg Q$ | $A_8, A_7$ MP |

**易错提醒**：$A_1 \sim A_5$ 证出的 $\vdash Q \to ((Q \to R) \to R)$ 本身也是课件必背定理之一！考场上凡是看到前提带个大否定号 $\neg H$、结论是个小否定号 $\neg Q$，十有八九都是**先撇开前提证 $\vdash Q \to H$，再用逆否律翻成 $\neg H \to \neg Q$，最后喂入前提 $\neg H$ 一枪封喉**！

</details>
