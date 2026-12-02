---
title: "第 10 讲 · 命题逻辑鲁滨逊归结法与反演证明"
description: "理解机器自动定理证明为何放弃公理系统改走归结反驳路线，掌握子句集化归、鲁滨逊单对互补消去规则（严防双对同消错误）、线性反驳序列与归结树画法及完备性原理"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

刚刚在第八、九讲体验过手写 Hilbert 公理系统证明后，你一定深有体会：公理系统用来做“证明检查（Proof Checking）”极其严密，但要是让计算机拿它来**自动寻找证明（Automated Theorem Proving）**，简直是一场灾难！比如用 MP 规则想要推出结论 $R$，计算机必须漫无边际地去猜一个未知的跳板公式 $Q$ 来凑 $Q$ 和 $Q \to R$；用 A1 $R \to (Q \to R)$ 时，$Q$ 更有无穷多种填法，搜索空间瞬间指数爆炸。

1965 年，逻辑学家鲁滨逊（John Alan Robinson）提出了一条石破天惊的思路——**归结原理（Resolution Principle）**。他把公理系统里五花八门的公理模式统统扔掉，先利用反证法把所有公式统一拍平成**合取范式的子句集**，然后只保留**唯一一条完全由当前已有文字驱动、无需凭空猜公式的“互补消去规则”**。这一规则彻底打通了机器自动定理证明，并直接孕育了逻辑编程语言 Prolog 与现代工业界的 SAT 求解器。

## 归结反演的底层逻辑：把“正面推结论”变成“捏碎矛盾”

要证明逻辑推论 $Q_1, Q_2, \dots, Q_n \models R$（或完备性保证下的语法推演 $Q_1, \dots, Q_n \vdash R$），归结法不走正面推导，而是直接调用第四讲的**归谬不可满足定理**：

$$
Q_1, Q_2, \dots, Q_n \models R \quad \Longleftrightarrow \quad Q_1 \land Q_2 \land \dots \land Q_n \land \neg R \text{ 是不可满足式（永假式）}
$$

把 $Q_1 \land \dots \land Q_n \land \neg R$ 化成合取范式（CNF）：$C_1 \land C_2 \land \dots \land C_m$。既然外层全是合取 $\land$，我们干脆把外层的 $\land$ 省去，把所有简单析取子句装进一个集合 $\Omega = \{C_1, C_2, \dots, C_m\}$。只要我们能从 $\Omega$ 出发，靠每次消掉一对相反文字，一步步把某个子句里的文字**全部消光**，推出代表“绝对矛盾（假常元 $0$）”的**空子句 $\square$**，就铁板钉钉地证明了 $\Omega$ 不可满足，从而原推论必成立！

## 子句、子句集与空子句 $\square$ 的精确语义

先把三个基础构件的边界钉死（北航归结法课件第 8–9 页定义）：

1. **文字（Literal）**：命题变元 $p$ 或其否定 $\neg p$；$p$ 与 $\neg p$ 互为**相反文字（互补文字）**。
2. **子句（Clause）**：有限个文字组成的**简单析取式**，如 $C = p \lor \neg q \lor r$。因为析取满足交换律、结合律和幂等律（$p \lor p \Leftrightarrow p$），我们也常把子句等价写成文字的有限集合 $\{p, \neg q, r\}$——**子句内部各文字之间永远隐含着析取“或（$\lor$）”关系**！
3. **空子句（Empty Clause，记作 $\square$）**：不包含任何文字的子句（对应空集 $\varnothing$）。
   *为什么空子句 $\square$ 恒等于假（$0$）？* 想让一个析取子句 $L_1 \lor L_2 \lor \dots \lor L_k$ 在指派 $\sigma$ 下为真，要求**至少存在一个**属于它的文字 $L_i$ 取值为 $1$；而空子句 $\square$ 里面连一个文字都没有，不可能有任何文字站出来取 $1$！因此**在一切指派下 $\sigma(\square) = 0$，空子句是天生不可满足的矛盾锚点**。

4. **子句集 $\Omega = \{C_1, C_2, \dots, C_m\}$**：有限个（或无穷个）子句组成的集合——**子句集内部各子句之间永远隐含着合取“与（$\land$）”关系**！（顺便对比：**空子句集** $\Omega = \varnothing$ 没有施加任何约束，恒为真 $1$；而**包含空子句的子句集** $\{\square, \dots\}$ 相当于乘了一个 $0$，恒为假 $0$！千万别把 $\varnothing$ 和 $\{\square\}$ 搞混！）

## 鲁滨逊归结规则：为什么一次绝对只能消一对互补文字

### 归结子句（Resolvent）的定义與保真性

> **定义（命题归结规则）**：设 $C_1, C_2$ 是两个子句。如果存在一对相反文字 $q$ 和 $\neg q$，使得 $q$ 出现在 $C_1$ 中、$\neg q$ 出现在 $C_2$ 中（即 $C_1 = q \lor P$，$C_2 = \neg q \lor R$），则将 $C_1$ 中去掉 $q$、$C_2$ 中去掉 $\neg q$ 后余下的文字做析取（并合并重复文字）：
>
> $$
> C = (C_1 - \{q\}) \lor (C_2 - \{\neg q\}) = P \lor R
> $$
> 称 $C$ 为父子句 $C_1$ 和 $C_2$ 关于互补文字 $q$ 的**归结子句（归结式）**。特别地，当单文字子句 $q$ 与 $\neg q$ 归结时，余下文字为空，归结子句即为**空子句 $\square$**！

**为什么归结一步是绝对可靠的逻辑推论（$C_1, C_2 \models C$）？**
任取满足 $C_1$ 和 $C_2$ 的指派 $\sigma$（即 $\sigma(q \lor P) = 1$ 且 $\sigma(\neg q \lor R) = 1$）。在二值逻辑里，$\sigma(q)$ 非 $0$ 即 $1$：

- 若 $\sigma(q) = 0$：第一句 $0 \lor \sigma(P) = 1$ 迫使 $\sigma(P) = 1$；
- 若 $\sigma(q) = 1$：则 $\sigma(\neg q) = 0$，第二句 $0 \lor \sigma(R) = 1$ 迫使 $\sigma(R) = 1$！

无论走哪条分支，$P$ 和 $R$ 里总有一个必为 $1$，故 $\sigma(P \lor R) = 1$ 恒成立！

### 考场头号死刑红线：严禁同时消去两对互补文字

这是期末归结大题最高频的翻车事故！假设你在归结过程中遇到了这样两个子句：

$$
C_1 = p \lor \neg q, \qquad C_2 = \neg p \lor q
$$

新手一眼看到“哇，$p$ 跟 $\neg p$ 抵消，$\neg q$ 跟 $q$ 也抵消，统统消光得到空子句 $\square$，证毕！”——**零分！彻底错了！**

不信你拿语义检验一下：$C_1 = p \lor \neg q$ 就是 $q \to p$，$C_2 = \neg p \lor q$ 就是 $p \to q$。两者合取其实是双条件 **$p \leftrightarrow q$**！只要令 $p = 1, q = 1$（或者 $p = 0, q = 0$），$C_1$ 和 $C_2$ **同时稳稳为真**，它们压根儿就不矛盾，怎么可能推出永假的空子句 $\square$？！

那按真正的鲁滨逊归结规则（**每次只准挑一对相反文字消去**）会发生什么？

- 若选消去 $p$ 和 $\neg p$：$(C_1 - \{p\}) \lor (C_2 - \{\neg p\}) = \neg q \lor q$（这是一个恒为 $1$ 的重言式子句，毫无矛盾！）；
- 若选消去 $\neg q$ 和 $q$：$(C_1 - \{\neg q\}) \lor (C_2 - \{q\}) = p \lor \neg p$（同样是恒为 $1$ 的重言式子句！）。

记住铁律：**每一次归结操作，必须且只能选中唯一一对相反文字 $(L, \neg L)$ 消去，其余文字哪怕互为相反也必须原封不动抄进归结子句里**！一旦归结出了同时含 $r \lor \neg r$ 的永真子句，它对寻找矛盾毫无贡献，直接丢弃不用即可。

**思考与小练 1**：设子句集 $\Omega = \{p \lor q \lor \neg r,\ \neg p \lor q,\ p \lor \neg q \lor r\}$。(1) 写出前两个子句的归结子句（注意幂等合并！）；(2) 判断第一个子句和第三个子句能否直接归结出单文字子句 $p$？为什么？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第 (1) 问消去 $p, \neg p$ 后出现 $q \lor q$，用幂等律合并为一个 $q$；第 (2) 问看第一句 $p \lor q \lor \neg r$ 和第三句 $p \lor \neg q \lor r$ 里有几对相反文字！

**完整解答**：

1. 对 $C_1 = p \lor q \lor \neg r$ 与 $C_2 = \neg p \lor q$，选相反文字 $p$ 与 $\neg p$ 归结，得 $(q \lor \neg r) \lor q \Leftrightarrow q \lor \neg r$（集合自动去重）。
2. **绝对不能直接归结出 $p$**！因为 $C_1 = p \lor q \lor \neg r$ 与 $C_3 = p \lor \neg q \lor r$ 同时含有 $(q, \neg q)$ 和 $(\neg r, r)$ **两对**相反文字：
   - 若消去 $(q, \neg q)$，得到 $p \lor \neg r \lor r$（永真子句）；
   - 若消去 $(\neg r, r)$，得到 $p \lor q \lor \neg q$（永真子句）。
   事实上，取指派 $p = 0, q = 1, r = 1$，算得 $C_1 = 0 \lor 1 \lor 0 = 1$，$C_3 = 0 \lor 0 \lor 1 = 1$，而 $p = 0$！这在语义上也直接证明了 $C_1, C_3 \not\models p$！

**易错提醒**：两个父子句里如果同时出现两对及以上相反文字，它们做任何单步归结得到的必定是含 $x \lor \neg x$ 的废话永真子句，实战寻路时一眼跳过这种组合，去找真正只含一对相反文字的搭档！

</details>

## 归结反驳（Refutation）五步标准流程与双格式书写

设 $\Omega$ 是子句集。一个子句序列 $C_1, C_2, \dots, C_k$ 称为 $\Omega$ 的一个**归结反驳（归结反演）**，如果末尾 $C_k = \square$，且每一步 $C_i$ 要么直接属于 $\Omega$，要么是前面某两步 $C_a, C_b$（$a, b < i$）的归结子句。

考场遇到“用命题归结法证明 $A_1, \dots, A_n \vdash B$（或 $\models B$）”（如 2016、2018 春期末压轴大题），严格按以下**五步满分模板**作答：

1. **否定结论**：明确写下“将结论否定得 $\neg B$，与前提合取构造公式 $A_1 \land \dots \land A_n \land \neg B$”；
2. **化为合取范式（CNF）**：对每个前提 $A_i$ 和 $\neg B$ 分别消去 $\to, \leftrightarrow$、内移 $\neg$、**用分配律彻底展开成纯合取套析取**！（注意：如果 $\neg B$ 化出来是析取套合取，如 $(P \land \neg R) \lor (P \land \neg Q)$，**必须用分配律把它彻底拍平成 CNF**，绝不能把含 $\land$ 的式子直接塞进子句集！）；
3. **列出初始子句集 $\Omega$**：用花括号把所有简单析取子句逐一列出并编号；
4. **写出线性反驳推演序列（或辅以归结树）**：每一步写清由哪两行消去哪个文字得到；
5. **总结陈词**：“推出空子句 $\square$，说明 $\Omega$ 不可满足，故原推论成立。”

**真题完整示范**（2018 春北航期末证明第 3 题原题）：用命题归结法证明 $(P \to R) \land (P \to Q) \vdash P \to (R \land Q)$。

- **第 1 步（否定结论并合取）**：考察 $(P \to R) \land (P \to Q) \land \neg\bigl(P \to (R \land Q)\bigr)$。
- **第 2 步（化为 CNF）**：
  - 前提部分：$(P \to R) \land (P \to Q) \Leftrightarrow (\neg P \lor R) \land (\neg P \lor Q)$；
  - 否定结论部分：

$$
\neg\bigl(P \to (R \land Q)\bigr) \Leftrightarrow \neg\bigl(\neg P \lor (R \land Q)\bigr) \Leftrightarrow P \land \neg(R \land Q) \Leftrightarrow P \land (\neg R \lor \neg Q)
$$

- **第 3 步（构建子句集 $\Omega$）**：将全部四个简单析取式放入子句集：

$$
\Omega = \{\neg P \lor R,\; \neg P \lor Q,\; P,\; \neg R \lor \neg Q\}
$$

- **第 4 步（构造归结反驳序列与归结树）**：

| 步骤编号 | 子句 | 依据（注明父子句与消去的相反文字） |
| :---: | --- | --- |
| $(1)$ | $\neg P \lor R$ | $\in \Omega$ |
| $(2)$ | $\neg P \lor Q$ | $\in \Omega$ |
| $(3)$ | $P$ | $\in \Omega$ |
| $(4)$ | $\neg R \lor \neg Q$ | $\in \Omega$ |
| $(5)$ | $R$ | 由 $(1), (3)$ 归结（消去 $\neg P, P$） |
| $(6)$ | $Q$ | 由 $(2), (3)$ 归结（消去 $\neg P, P$） |
| $(7)$ | $\neg Q$ | 由 $(4), (5)$ 归结（消去 $\neg R, R$） |
| $(8)$ | $\square$ | 由 $(6), (7)$ 归结（消去 $Q, \neg Q$） |

对应的直观**归结树（倒立树形图）**在草稿或卷面上长这样：

```text
  (~P v R)    P          (~P v Q)    P
      \      /               \      /
         R       (~R v ~Q)      Q
          \         /          /
              ~Q              /
                \            /
                     []
```

- **第 5 步（结论）**：成功推导出空子句 $\square$，存在 $\Omega$ 的反驳，故 $\Omega$ 不可满足，从而 $(P \to R) \land (P \to Q) \vdash P \to (R \land Q)$ 得证！

**思考与小练 2**（2016 春北航期末证明第 3 题原题——注意否定结论后出现“或套与”必须用分配律拆子句！）：用命题归结法证明：

$$
P \to (R \land Q) \vdash (P \to R) \land (P \to Q)
$$

（提示：否定结论 $\neg((P \to R) \land (P \to Q))$ 化出来是 $(P \land \neg R) \lor (P \land \neg Q)$——它**不是** CNF！必须先用分配律化成 CNF 才能进子句集！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：这道题刚好跟刚才的 2018 春真题方向相反，专考“否定合取结论时怎么拆 CNF”！对 $(P \land \neg R) \lor (P \land \neg Q)$ 逆用分配律提取 $P$，一秒变成 $P \land (\neg R \lor \neg Q)$！

**完整解答**：

1. **否定结论并化 CNF**：
   - 前提化 CNF：$P \to (R \land Q) \Leftrightarrow \neg P \lor (R \land Q) \Leftrightarrow (\neg P \lor R) \land (\neg P \lor Q)$（利用 $\lor$ 对 $\land$ 的分配律！）；
   - 否定结论化 CNF：

   $$
   \begin{aligned}
   \neg\bigl((P \to R) \land (P \to Q)\bigr) &\Leftrightarrow \neg(P \to R) \lor \neg(P \to Q) \\
   &\Leftrightarrow (P \land \neg R) \lor (P \land \neg Q) \\
   &\Leftrightarrow P \land (\neg R \lor \neg Q) && \text{（逆用分配律化为标准 CNF！）}
   \end{aligned}
   $$

2. **构建子句集 $\Omega$**：

   $$
   \Omega = \{\neg P \lor R,\; \neg P \lor Q,\; P,\; \neg R \lor \neg Q\}
   $$

   （惊喜发现：拆完 CNF 后的子句集与刚才 2018 春真题一字不差，因为原两式本来就是逻辑等值的！）

3. **归结反驳序列**：
   - $(1)\ \neg P \lor R \quad (\in \Omega)$
   - $(2)\ \neg P \lor Q \quad (\in \Omega)$
   - $(3)\ P \quad (\in \Omega)$
   - $(4)\ \neg R \lor \neg Q \quad (\in \Omega)$
   - $(5)\ R \quad ((1),(3)\text{ 归结})$
   - $(6)\ Q \quad ((2),(3)\text{ 归结})$
   - $(7)\ \neg Q \quad ((4),(5)\text{ 归结})$
   - $(8)\ \square \quad ((6),(7)\text{ 归结})$
   推出空子句 $\square$，故原推演成立。

**易错提醒**：对比一下很多同学在考场上的错误写法——把 $P \to (R \land Q)$ 没用分配律展开就直接写成“子句” $\neg P \lor (R \land Q)$，或者把 $(P \land \neg R) \lor (P \land \neg Q)$ 硬塞进 $\Omega$。记住：**$\Omega$ 里的每一个元素内部只准有 $\lor$ 和 $\neg$，但凡混进半个 $\land$ 都还不是子句**！

</details>

## 命题归结法的可靠性与反驳完备性原理

北航归结法课件第 14–18 页完整证明了命题归结法的核心元定理：

> **定理（命题归结原理的可靠性与完备性）**：命题子句集 $\Omega$ 是不可满足的，**当且仅当**存在 $\Omega$ 的一个归结反驳（即能从 $\Omega$ 归结推出空子句 $\square$）。

- **右推左（可靠性）**：我们已经证过单步归结保真（$C_i, C_j \models C_k$）。由对反驳长度归纳知，反驳序列里的每一个子句都是 $\Omega$ 的逻辑推论，最终有 $\Omega \models \square$。因为没有任何指派能满足 $\square$，所以也没有任何指派能满足 $\Omega$！
- **左推右（反驳完备性——戴维斯-普特南变元消去思想）**：
  1. 若无穷子句集 $\Omega$ 不可满足，先由紧致性定理取出一个**不可满足的有穷子句集 $\Omega_0 \subseteq \Omega$**，并删去其中所有含 $x \lor \neg x$ 的永真子句（不影响不可满足性）。
  2. 对 $\Omega_0$ 中出现的**命题变元个数 $n$** 做数学归纳：
     - 当 $n = 1$（只含变元 $q$）时，既然已删去永真子句 $q \lor \neg q$ 且 $\Omega_0$ 不可满足，$\Omega_0$ 里必然同时存在单文字子句 $q$ 和 $\neg q$（否则若只有 $q$ 赋 $q=1$ 即满足，只有 $\neg q$ 赋 $q=0$ 即满足），一步归结即得 $\square$！
     - 设少于 $n$ 个变元时成立。将含 $n$ 个变元的不可满足集 $\Omega_0$ 按是否含变元 $q$ 切成三份：含正文字 $q$ 的子句族 $\Omega_q = \{q \lor P_i\}$、含负文字 $\neg q$ 的子句族 $\Omega_{\neg q} = \{\neg q \lor Q_j\}$、以及完全不含 $q$ 的子句族 $\Omega_C$。
     - 把 $\Omega_q$ 和 $\Omega_{\neg q}$ 里的所有对子关于 $q$ 两两做完归结，组成归结结果集 $\Omega_R = \{P_i \lor Q_j\}$。令新子句集 **$\Omega_1 = \Omega_C \cup \Omega_R$**——它里面已经彻底消掉了变元 $q$，最多只剩 $n - 1$ 个变元！
     - 关键一步：反证法可证 **$\Omega_1$ 必定仍然不可满足**！（因为假如存在指派 $\sigma$ 满足 $\Omega_1$，那么 $\sigma$ 已满足 $\Omega_C$；且不可能存在某个 $P_{i_0}=0$ 同时某个 $Q_{j_0}=0$，否则它们的归结式 $P_{i_0} \lor Q_{j_0} \in \Omega_R$ 就会为 $0$！于是要么所有 $P_i$ 全为 $1$——此时把 $q$ 赋为 $0$ 就能让 $\Omega_{\neg q}$ 也全为 $1$；要么所有 $Q_j$ 全为 $1$——此时把 $q$ 赋为 $1$ 就能让 $\Omega_q$ 也全为 $1$，总之都能扩充成满足原集 $\Omega_0$ 的指派，矛盾！）
     - 由归纳假设，至多含 $n-1$ 个变元的不可满足集 $\Omega_1$ 存在归结反驳；把产生 $\Omega_R$ 的那些归结步垫在前面，就拼成了原集合 $\Omega_0$ 的完整归结反驳！

还要注意一个**精细区别**：归结法虽然具有**反驳完备性**（不可满足集一定能推出 $\square$），但它并**不具有直接生成任意非空逻辑推论的完备性**！例如子句集 $\Omega = \{p\}$，显然语义上有 $\{p\} \models p \lor q$；但仅从 $\{p\}$ 出发连相反文字都没有，一步归结都做不了，根本推不出 $p \lor q$！只有当你把结论取反变成 $\{p, \neg p, \neg q\}$ 时，归结才能一剑封喉推出 $\square$！这就是**为什么用归结法证题时“先把结论取反”不是可选项，而是死命令**！

**思考与小练 3**：某侦探破案掌握三条铁证：(1) 若甲未作案或乙作案，则丙作案；(2) 若甲未作案，则丁未作案；(3) 若丙作案，则丁作案。请先符号化这三条线索，并用**命题归结法**证明：**甲必定作案**！

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：设 $A, B, C, D$ 分别表示甲、乙、丙、丁作案。特别小心第 (1) 条“$(\neg A \lor B) \to C$”消去 $\to$ 后左边会拆成**两个**子句！再把结论“甲作案 $A$”取反为 $\neg A$ 投入子句集！

**完整解答**：

1. **符号化与子句化**：
   - 前提 1：$(\neg A \lor B) \to C \Leftrightarrow \neg(\neg A \lor B) \lor C \Leftrightarrow (A \land \neg B) \lor C \Leftrightarrow (A \lor C) \land (\neg B \lor C)$（拆出两个子句！）；
   - 前提 2：$\neg A \to \neg D \Leftrightarrow A \lor \neg D$；
   - 前提 3：$C \to D \Leftrightarrow \neg C \lor D$；
   - 否定结论：$\neg A$。
2. **子句集**：$\Omega = \{A \lor C,\; \neg B \lor C,\; A \lor \neg D,\; \neg C \lor D,\; \neg A\}$。
3. **归结反驳序列**：
   - $(1)\ A \lor C \quad (\in \Omega)$
   - $(2)\ A \lor \neg D \quad (\in \Omega)$
   - $(3)\ \neg C \lor D \quad (\in \Omega)$
   - $(4)\ \neg A \quad (\in \Omega)$
   - $(5)\ C \quad ((1),(4)\text{ 归结消 } A, \neg A)$
   - $(6)\ \neg D \quad ((2),(4)\text{ 归结消 } A, \neg A)$
   - $(7)\ D \quad ((3),(5)\text{ 归结消 } \neg C, C)$
   - $(8)\ \square \quad ((6),(7)\text{ 归结消 } \neg D, D)$
   （连子句 $\neg B \lor C$ 都无需动用，就已经推出空子句 $\square$，故三条铁证足以断定甲必作案！）

**易错提醒**：在归结反驳中，**并不要求把子句集 $\Omega$ 里的每一个子句都用上一遍**！只要从 $\Omega$ 的某个子集中合法归结出 $\square$，整个 $\Omega$ 就已经不可满足，切勿为了“把每条前提都用上”画蛇添足。

</details>
