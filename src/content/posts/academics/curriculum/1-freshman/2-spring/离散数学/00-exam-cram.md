---
title: "速成 · 离散数学"
description: "串起北航离散数学（数理逻辑）语法推演与语义蕴涵两条主线，汇总完备集与主范式秒算、一阶有限模型反例、公理系统禁用演绎定理硬证模板及一阶归结反演七步检查单"
date: 2026-08-27
updated: 2026-12-02
tags: ["速成"]
---

北航信息类大一春《离散数学》（尹宝林《离散数学（第 3 版）》前五章 + 归结法）期末闭卷占总评 $70\%$，近年题型高度稳定：**单选 + 判断 + 填空/简答（约 $40$ 分）+ 语义计算与范式大题（约 $30\sim 40$ 分）+ 公理证明与归结证明大题（约 $20\sim 30$ 分）**。

考前突击最忌把几十条公式当成散沙死背。整门课其实只演了一出双主角大戏——**语义真值铁轨（$\models$）**与**语法符号铁轨（$\vdash$）**如何各自运转、又如何在完全性定理与归结反演处合拢。按下面这张全景地图和四块作战清单逐项过筛，考场上每一道题都能精准对号入座。

## 全局鸟瞰：两条铁轨、五种符号与四大变换保性表

### 对象语言与元语言核心符号界碑

| 符号 | 所在层次 | 精确含义 | 考场铁律与连接桥梁 |
| --- | --- | --- | --- |
| $A \to B,\ A \leftrightarrow B$ | **对象语言**内部 | 由联结词拼出的**合式公式**，在赋值/模型下取 $0$ 或 $1$ | 公式括号内只准出现对象语言符号，严禁混写 $\models, \vdash, \Leftrightarrow$ |
| $A \Leftrightarrow B$（或 $A \equiv B$） | **元语言**（语义层） | **逻辑等值断言**：一切赋值/模型下 $\sigma(A) = \sigma(B)$ | $A \Leftrightarrow B \iff \models (A \leftrightarrow B) \iff (A \models B \text{ 且 } B \models A)$ |
| $\Gamma \models B$ | **元语言**（语义层） | **逻辑推论（语义蕴涵）**：满足 $\Gamma$ 的一切赋值/模型必满足 $B$ | $A_1,\dots,A_n \models B \iff \models (A_1\land\dots\land A_n)\to B \iff \Gamma\cup\{\neg B\}$ 不可满足 |
| $\Gamma \vdash B$ | **元语言**（语法层） | **形式可证（语法推演）**：仅凭公理、前提与变形规则在有穷步内写出 $B$ | 写 $\Gamma \vdash B$ 证明序列时，**严禁拿“某步是永真式”当依据**！ |

**焊死两条铁轨的三大元定理（前提集 $\Gamma$ 为语句集）**：

$$
\begin{aligned}
\text{可靠性（Soundness）：}\quad & \Gamma \vdash Q \Longrightarrow \Gamma \models Q \qquad \text{（证出来的绝不会错；逆否可证某式不可证！）} \\
\text{完全性（Completeness）：}\quad & \Gamma \models Q \Longrightarrow \Gamma \vdash Q \qquad \text{（必然真的一定能证！）} \\
\text{协调可满足等价：}\quad & \Gamma \text{ 协调（}\Gamma \not\vdash 0\text{）} \Longleftrightarrow \Gamma \text{ 可满足（}\Gamma \not\models 0\text{）}
\end{aligned}
$$

### 考场最易混淆的五大变换“保什么性质”对照表

| 操作名称 | 语法写法 | 是否保逻辑等值（$\Leftrightarrow$） | 真正保持的不变量与限制条件 |
| --- | --- | :---: | --- |
| **子公式等值替换** | $Q[R_1/R_2]$（其中 $R_1 \Leftrightarrow R_2$） | **是** | $R_1$ 必须是语法树上的**完整子公式**（注意 $P \lor R \land S$ 中 $P \lor R$ 不是子公式！） |
| **命题变元同时代换** | $Q[p_1/R_1, \dots, p_n/R_n]$ | **否** | 若 $\models Q$（永真），则代换实例**仍永真**；必须所有出现**同时**换，禁止顺序连环换 |
| **前束范式化归（PNF）** | $Q_1 x_1 \dots Q_n x_n M$ | **是** | 先换名消冲突，跨蕴涵前件外提时量词**必须变号**（$\forall \leftrightarrow \exists$） |
| **Skolem 化（消 $\exists$）** | 无 $\exists$ 前束范式 + 母式 CNF | **否**（仅 $A_{\mathrm{Sk}} \models A$） | **只保可满足性**（$\operatorname{Sat}(A) \iff \operatorname{Sat}(A_{\mathrm{Sk}})$），**不保永真性**！（对偶消 $\forall$ 的 $\exists$-前束范式才保永真） |
| **鲁滨逊归结 + 因子化** | $(C_1^\prime \lor C_2^\prime)\mu$ | **否**（仅父子句 $\models$ 归结式） | 保可满足性传递；不可满足子句集 $\Omega$ **反驳完备**（$\operatorname{Unsat}(\Omega) \iff \Omega \vdash_{\mathrm{Res}} \square$） |

---

## 第一线：命题逻辑必考速查与秒算套路

### 1. 命题判定、条件句符号化与公式复杂度 $FC$

- **命题判据**：真值客观唯一确定的陈述句（悖论“这句话是假话”、开公式“$x > 2$”、祈使疑问句均**不是**命题；重言式“$18$ 岁算成年或不算成年”**是**命题）。
- **实质蕴涵 $p \to q \Leftrightarrow \neg p \lor q$**：唯独 **$(p, q) = (1, 0)$ 时为 $0$**；前件 $p = 0$ 时一律空洞为真（$1$）。
- **三大易错中文条件句**：
  - “**只有** $q$ **才** $p$” / “$p$ **仅当** $q$” $\longmapsto$ **$p \to q$**（必要条件 $q$ 永远站箭头右边！）；
  - “**除非** $q$，**否则** $p$” $\longmapsto$ **$\neg q \to p$**（等价于 $p \lor q$）；“除非 $q$，否则不 $p$” $\longmapsto$ $\neg q \to \neg p \Leftrightarrow p \to q$；
  - “甲、乙去且仅去一人” $\longmapsto$ 异或 **$p \oplus q \Leftrightarrow \neg(p \leftrightarrow q)$**。
- **优先级（从高到低）**：$\neg, \forall x, \exists x > \land > \lor > \oplus > \to > \leftrightarrow$。
- **公式复杂度 $FC(A)$（语法树最大深度）**：常元 $0, 1$、命题变元、原子谓词 $P(t_1,\dots,t_n)$ 均为 **$0$**；$\neg B, \forall x B, \exists x B$ 为 **$FC(B) + 1$**；二元 $B_1 \circ B_2$ 为 **$\max\{FC(B_1), FC(B_2)\} + 1$**。（**陷阱**：三连合取 $Q \land P \land R$ 是 $((Q \land P) \land R)$，要算**两次**二元 $\land$！）

### 2. 公式三分类、对偶式 $A^*$ 与完备集正反判据

- **分类包含关系**：**永真式 $\subsetneqq$ 可满足式**！可满足式与永假式（矛盾式）才严格互斥；$\not\models Q$ 仅表示“非永真”，绝不等于永假（$\models \neg Q$ 才是永假）。
- **命题对偶式 $A^*$**（仅限 $\{0, 1, \neg, \land, \lor\}$ 公式，含 $\to$ 须先化为 $\neg A \lor B$）：只互换 **$\land \leftrightarrow \lor$** 和 **$0 \leftrightarrow 1$**，**变元与 $\neg$ 原位不动**！
  - **必考辟谣**：$A^*$ 真值**不**总是与 $A$ 相反，$A \lor A^*$ **不一定**永真（反例 $A = p \implies A^* = p$）！真实关系为 $\neg A(p_1, \dots, p_n) \Leftrightarrow A^*(\neg p_1, \dots, \neg p_n)$。
  - **对偶定理**：$A \Leftrightarrow B \implies A^* \Leftrightarrow B^*$；$A \models B \implies B^* \models A^*$；永真式的对偶式必永假。
- **联结词完备集与极小完备集速判表**：
  - **单元素极小完备集（$16$ 个二元联结词中仅此两个，均满足 $0 \Delta 1 = 1 \Delta 0$！）**：与非 $\{\uparrow\}$（$\neg p \Leftrightarrow p \uparrow p$，$p \land q \Leftrightarrow (p \uparrow q) \uparrow (p \uparrow q)$）、或非 $\{\downarrow\}$（$\neg p \Leftrightarrow p \downarrow p$，$p \lor q \Leftrightarrow (p \downarrow q) \downarrow (p \downarrow q)$）。
  - **二元极小完备集**：$\{\neg, \land\}$、$\{\neg, \lor\}$、$\{\neg, \to\}$、$\{0, \to\}$、$\{1, \not\to\}$（差运算）。
  - **经典非完备集及死穴**：
    1. $\{\land, \lor, \to, \leftrightarrow\}$：困于**保 $1$ 性**（全赋 $1$ 必得 $1$，造不出 $0$ 和 $\neg p$）；
    2. $\{\land, \lor, \oplus\}$：困于**保 $0$ 性**（全赋 $0$ 必得 $0$，造不出 $1$ 和 $\neg p$）；
    3. $\{\neg, \leftrightarrow, \oplus, 0, 1\}$：困于**线性/偶 $1$ 性**（二元公式真值表中 $1$ 的个数恒为偶数，造不出 $p \land q, p \lor q, p \to q$！）；
    4. $\{\neg, \land, \lor\}$：完备但**非极小**（删去 $\lor$ 仍完备！注意：哪怕所有单元素子集都不完备，三元集也未必是极小完备集！）。

### 3. 主析取范式（PDNF）与主合取范式（PCNF）秒算卡

设含 $n$ 个变元 $p_1, \dots, p_n$，全集下标 $U = \{0, 1, \dots, 2^n - 1\}$：

| 范式名称 | 组成单元与编码口诀 | 采集哪几行 | 永真式边界 | 永假式边界 |
| --- | --- | --- | --- | --- |
| **主析取范式（PDNF）** | **极小项 $m_i$**（简单合取式）：**见 $1$ 写原变元，见 $0$ 写否定**（仅在第 $i$ 行取 $1$） | 所有**成真行**（$\sigma(A)=1$）做 $\bigvee_{i \in I} m_i$ | 含**全部 $2^n$ 个**极小项 | **不含任何**极小项（记为 $0$） |
| **主合取范式（PCNF）** | **极大项 $M_j$**（简单析取式）：**见 $0$ 写原变元，见 $1$ 写否定**（仅在第 $j$ 行取 $0$） | 所有**成假行**（$\sigma(A)=0$）做 $\bigwedge_{j \in U \setminus I} M_j$ | **不含任何**极大项（记为 $1$） | 含**全部 $2^n$ 个**极大项 |

（**DNF / CNF 兼容边界**：单个文字 $p$、简单合取式 $p \land \neg q$、简单析取式 $p \lor \neg q$ **既是 DNF 又是 CNF**！数字电路设计题直接按每个输出列的成真行写极小项析取即可。）

---

## 第二线：一阶谓词逻辑必考速查与反例模型模板

### 1. 受限量化、辖域与自由代入防捕获检查单

- **受限量化死规矩**：
  - “所有 $F$ 都是 $G$” $\longmapsto$ **$\forall x (F(x) \to G(x))$**（写 $\land$ 会要求全宇宙都是 $F$！）；
  - “有些 $F$ 是 $G$” $\longmapsto$ **$\exists x (F(x) \land G(x))$**（写 $\to$ 会被一个非 $F$ 的无关对象直接混成真！）；
  - “存在唯一对象满足 $P$” $\longmapsto$ $\exists x \bigl(P(x) \land \forall y (P(y) \to y = x)\bigr)$。
- **辖域优先级坑**：$\forall y Q(y) \lor P(x, z)$ 中 $\forall y$ 优先级高于 $\lor$，故 $y$ 的辖域**仅是 $Q(y)$**！同一变元符号在不同位置可既有自由出现又有约束出现。
- **项 $t$ 对公式 $Q$ 中自由变元 $x$ 可代入（免捕获）四步检查**：
  1. 只换 $Q$ 中 $x$ 的**自由出现**（约束的 $x$ 绝不碰！）；
  2. 若 $t$ 是不含变元的**基项**（如 $c, f(a)$），永远无条件可代入；
  3. 若 $t$ 含变元 $y$，检查 $Q$ 中**每一处自由出现的 $x$** 头顶是否包着 $\forall y$ 或 $\exists y$；
  4. 只要有一处撞上，即为**不可代入**！必须先把那个惹祸的约束变元 $\forall y / \exists y$ 换名成新鲜字母 $u$，然后再代入！

### 2. 重言式 vs 永真式、量词律单双向表与二元反例核武器

- **重言式 $\subsetneqq$ 永真式**：命题重言式的代换实例叫谓词重言式；像 **$\forall x P(x) \to \exists x P(x)$ 是永真式（赖于非空论域与量词语义），但不是重言式**（其命题骨架 $p \to q$ 非永真）！
- **量词核心等值律与单向推论表（严禁把单向箭头倒过来用！）**：
  - **双向等值（$\Leftrightarrow$）**：$\neg\forall x A \Leftrightarrow \exists x \neg A$；$\neg\exists x A \Leftrightarrow \forall x \neg A$；$\forall x(P(x) \land Q(x)) \Leftrightarrow \forall x P(x) \land \forall x Q(x)$；$\exists x(P(x) \lor Q(x)) \Leftrightarrow \exists x P(x) \lor \exists x Q(x)$。
  - **严格单向推论（$\models$，反向必错！）**：
    1. $\exists x \forall y R(x, y) \models \forall y \exists x R(x, y)$（有万能钥匙 $\implies$ 每把锁有钥匙；反向在 $D=\{a,b\}$ 取 $R^I = \{(a,a),(b,b)\}$ 即破！）；
    2. $\exists x (P(x) \land Q(x)) \models \exists x P(x) \land \exists x Q(x)$（反向在 $D=\{a,b\}$ 取 $P^I=\{a\}, Q^I=\{b\}$ 即破！）；
    3. $\forall x P(x) \lor \forall x Q(x) \models \forall x (P(x) \lor Q(x))$（反向同样取 $D=\{a,b\}, P^I=\{a\}, Q^I=\{b\}$ 即破！）；
    4. 伪 MP 陷阱：$\exists x(P(x) \to Q(x)),\ \exists x P(x) \not\models \exists x Q(x)$（在 $D=\{a,b\}$ 取 $P^I=\{a\}, Q^I=\varnothing$，左边 $x=b$ 使 $0\to 0=1$、$x=a$ 使 $P(a)=1$，右边为 $0$！）。

### 3. 前束范式（PNF）与 Skolem 标准形铁律

- **蕴涵前件外提变号公式**（设 $x \notin \mathrm{Var}(R)$）：

$$
(\forall x Q(x)) \to R \Leftrightarrow \exists x \bigl(Q(x) \to R\bigr), \qquad (\exists x Q(x)) \to R \Leftrightarrow \forall x \bigl(Q(x) \to R\bigr)
$$

  （考场防错绝招：**第一步直接把所有 $\to, \leftrightarrow$ 全部拆成 $\neg, \land, \lor$**，内推 $\neg$、换名分离后再提量词，彻底告别变号失误！遇到 $\leftrightarrow$ 必须拆成两个单向，会生出两个不同名的量词！）

- **Skolem 化（从左向右消 $\exists$）**：
  - $\exists y$ 左边**无** $\forall$ $\longmapsto$ 换全新常元 $c$；
  - $\exists y$ 左边有 $\forall x_1 \dots \forall x_k$ $\longmapsto$ 换全新 $k$ 元函词 $f(x_1, \dots, x_k)$；
  - 母式用分配律化为 CNF，保留最前面的 $\forall$ 即得 Skolem 标准形。

---

## 第三线：公理系统 $L$ 与 $K$ 满分套路与元定理清单

### 1. 缩写宏、五条公理（连同限制条件！）与两条规则

- **必背缩写宏**（公理系统只认 $\neg, \to, \forall$）：

$$
Q \lor R := \neg Q \to R, \qquad Q \land R := \neg(Q \to \neg R), \qquad \exists x Q(x) := \neg \forall x \neg Q(x)
$$

- **公理模式 A1–A5**：
  - **A1**：$Q \to (R \to Q)$
  - **A2**：$\bigl(P \to (Q \to R)\bigr) \to \bigl((P \to Q) \to (P \to R)\bigr)$
  - **A3**：$(\neg Q \to \neg R) \to (R \to Q)$（**警告**：前件带双负号、后件脱负号！$(Q\to R)\to(\neg R\to\neg Q)$ **不是** A3 实例！）
  - **A4**：$\forall x Q(x) \to Q[x/t]$（**必写限制：项 $t$ 对 $Q$ 中自由变元 $x$ 可代入！**）
  - **A5**：$\forall x(Q \to R(x)) \to (Q \to \forall x R(x))$（**必写限制：$x$ 不是 $Q$ 的自由变元！**）
- **推理规则**：**MP**（由 $Q, Q \to R$ 得 $R$）；**UG**（由 $Q$ 得 $\forall x Q$）。

### 2. 演绎定理限制红线 vs 禁用演绎定理硬证模板

- **命题演绎定理**：$\Gamma \cup \{A\} \vdash B \iff \Gamma \vdash A \to B$（无任何限制）。
- **谓词演绎定理红线**：
  - **北航安全版**：要求移入前件的 **$A$ 必须是闭公式（语句，$\mathrm{Var}(A) = \varnothing$）**；
  - **精细通用版**：在 $\Gamma \cup \{A\} \vdash B$ 的推演过程中，**从未对 $A$ 的自由变元在依赖 $A$ 的步骤上使用过 UG**！（反例：$\{P(x)\} \vdash \forall x P(x)$ 用了 UG，绝不能移过去得 $\vdash P(x) \to \forall x P(x)$！）
- **考场禁用演绎定理时的三大保命模块**：
  1. **五步证 $\vdash Q \to Q$**：A1 得 $Q \to ((Q\to Q)\to Q)$ $\to$ 套 A2 分离得 $(Q\to(Q\to Q)) \to (Q\to Q)$ $\to$ A1 得 $Q\to(Q\to Q)$ $\to$ MP 收官！
  2. **七步传递律 $P \to Q, Q \to R \vdash P \to R$**：对 $Q\to R$ 用 A1 套上 $P\to(Q\to R)$，扔进 A2 喂给 $P\to Q$ 即得！
  3. **一阶硬证黄金四连招**（证 $\vdash \forall x \dots \to (\forall x A(x) \to \forall x B(x))$）：**① A4 脱去全称壳 $\to$ ② 命题传递/换位拼出 `[无自由 x 的大前件 H] -> B(x)` $\to$ ③ 对整行用 UG 套上 $\forall x$ $\to$ ④ 用 A5 把 $H$ 抽到 $\forall x$ 外面**！

### 3. 可判定性边界与哥德尔双定理对比

- **能行可判定**：命题逻辑、**一元谓词逻辑**、前束前缀为 $\forall^*$ / $\exists^*$ / $\exists^*\forall^*$（无函词）的片段、无乘法的 Presburger 自然数加法算术。
- **半可判定但不可判定（丘奇定理）**：一般一阶谓词逻辑（**只要含至少 $1$ 个二元谓词即不可判定**！有效式枚举可停机确认，无效式可能永不停机）。
- **不完全且不可判定**：含加法与乘法的皮亚诺算术 PA（哥德尔不完全性定理指出特定强算术理论存在真但不可证语句；哥德尔完全性定理指纯一阶逻辑系统对所有模型皆真的普遍有效式皆可证，二者层次不同、毫不矛盾！）。

---

## 第四线：鲁滨逊归结法与 Herbrand 实战检查单

1. **一阶子句化七步检查单**：① **结论取反 $\neg B$** 并入前提 $\to$ ② 消 $\to, \leftrightarrow$ $\to$ ③ $\neg$ 内移到底 $\to$ ④ 公式内变元换名 $\to$ ⑤ 外提量词得 PNF $\to$ ⑥ **Skolem 化消 $\exists$（不同存在量词必须起全新的常元/函词名！）** $\to$ ⑦ 省去 $\forall$、母式用分配律彻底展开成纯 CNF 拆子句，**并把不同子句间的变元全部改写成互不重名的 $x_1, x_2, \dots$**！
2. **MGU 手算三铁律**：① 从左向右找第一处差异对 $(v, t)$；② **必做 Occurs-Check**：若变元 $v$ 出现在项 $t$ 内部（如 $x$ 与 $f(x)$），立刻判**不可合一**；③ 单步代换 $\{v/t\}$ 必须立刻回代更新整串公式和之前已攒下的代换右端（保证最终 MGU 幂等无残留！）。
3. **归结两处红线**：
   - **每次绝对只准消去一对互补文字**（同时含两对互补文字如 $p \lor \neg q$ 与 $\neg p \lor q$ 绝不能消成 $\square$！）；且 MGU 必须同步作用到余下的所有尾巴文字上！
   - **卡在二文字子句打转时立刻检查因子化（Factoring）**：同一子句内若有可合一的同号文字（如 $P(x) \lor P(y)$），先用 $\{y/x\}$ 合并缩减为单文字因子 $P(x)$！
4. **Herbrand 域 $H_S$**：收集子句集 $S$ 的全体基项——若 $S$ 中有常元则以全体常元为 $H_0$，**若 $S$ 中无任何常元则强制补一个默认常元 $H_0 = \{a\}$**；若无函词则 $H_S = H_0$（有穷），若有函词则递归嵌套生成无穷基项集。

---

## 考前压轴跨章自测题（4 道母题通关全卷大题）

**自测题 1（完备集判据 + 自定义联结词主范式，改编自 2024 春期末计算第 2 题）**：
定义二元联结词 $\Delta$ 满足：当 $(p, q)$ 依次取 $00, 01, 10, 11$ 时，$p \Delta q$ 的真值依次为 $1, 0, 1, 1$。
(1) 仅使用 $\{\neg, \land\}$ 中的联结词写出等值定义 $p \Delta q$ 的公式，并判断 $\{\Delta\}$ 是否为完备集、$\{0, \Delta\}$ 是否为极小完备集；
(2) 求三变元公式 $F(p, q, r) = (p \Delta q) \land \neg(q \to r)$ 的主析取范式与主合取范式（可用极小项 $m_i$、极大项 $M_j$ 展开写出）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：观察 $p \Delta q$ 只在 $(0, 1)$ 行取 $0$（其余全为 $1$），故 $\neg(p \Delta q) \Leftrightarrow \neg p \land q$！再测 $1 \Delta 1$ 看保 $1$ 性，测 $0 \Delta p$ 看能否造出 $\neg$！

**完整解答**：

1. **定义式与完备集判定**：
   - $p \Delta q$ 仅在 $p=0, q=1$ 时为 $0$，故仅用 $\{\neg, \land\}$ 定义为：

   $$
   p \Delta q \Leftrightarrow \neg(\neg p \land q) \qquad \text{（语义上即 } q \to p\text{！）}
   $$

   - **$\{\Delta\}$ 不是完备集**：因 $1 \Delta 1 = 1$ 具有**保 $1$ 性**（或直接用单元素完备集对称判据：$0 \Delta 1 = 0 \neq 1 = 1 \Delta 0$，一秒否决！）。
   - **$\{0, \Delta\}$ 是极小完备集**：因为 $0 \Delta p \Leftrightarrow p \to 0 \Leftrightarrow \neg p$，且 $q \Delta p \Leftrightarrow p \to q$，故已知完备集 $\{\neg, \to\}$ 可由 $\{0, \Delta\}$ 完全表出，它是完备集；去掉 $0$ 剩 $\{\Delta\}$ 保 $1$ 不完备，去掉 $\Delta$ 剩 $\{0\}$ 不完备，故 $\{0, \Delta\}$ 为**极小完备集**！
2. **求 $F$ 的主范式**：
   - 化简成真条件：$F \Leftrightarrow (q \to p) \land q \land \neg r \Leftrightarrow p \land q \land \neg r$！
   - 唯一成真指派行是 **$(p, q, r) = (1, 1, 0)$**（下标 $6$）！
   - **主析取范式**（仅 $1$ 个极小项 $m_6$）：

   $$
   F \Leftrightarrow p \land q \land \neg r
   $$

   - **主合取范式**（其余 $7$ 个下标 $\{0,1,2,3,4,5,7\}$ 的极大项合取）：

$$
\begin{aligned}
F &\Leftrightarrow (p \lor q \lor r) \land (p \lor q \lor \neg r) \land (p \lor \neg q \lor r) \land (p \lor \neg q \lor \neg r) \\
&\quad \land (\neg p \lor q \lor r) \land (\neg p \lor q \lor \neg r) \land (\neg p \lor \neg q \lor \neg r)
\end{aligned}
$$

**易错提醒**：先用等值演算定位出成真行只有 $110$ 一行，比傻填 $8$ 行真值表快五倍且零计算失误！

</details>

**自测题 2（一阶语义反例构造 + 前束与 Skolem 标准形综合）**：
设一阶公式 $A = \bigl(\forall x P(x) \to \exists x Q(x)\bigr) \to \exists x \bigl(P(x) \to Q(x)\bigr)$，以及 $B = \exists x \bigl(P(x) \to Q(x)\bigr) \to \bigl(\exists x P(x) \to \exists x Q(x)\bigr)$。
(1) $A$ 和 $B$ 中哪一个是永真式，哪一个不是？对不是永真式的那个，在 $D = \{a, b\}$ 上构造反例模型；
(2) 求公式 $C = \forall x P(x, x) \to \bigl(\exists y Q(y) \leftrightarrow \forall z R(x, z)\bigr)$（注意左支 $x$ 约束、右支 $x$ 自由！先把右支改好或看清自由变元，这里令整式外层无冲突：设左支为 $\forall u P(u, u)$，右支为 $\forall x (\exists y Q(x, y) \leftrightarrow \forall z R(x, z))$）的**母式为合取范式的前束范式**与 **Skolem 标准形**。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第 (1) 问先试着让 $A$ 取 $0$（左前件 $1$、右后件 $\exists x(P(x)\to Q(x)) = 0$，即 $\forall x(P(x) \land \neg Q(x)) = 1$！由于论域非空，那 $\forall x P(x)=1$ 且 $\exists x Q(x)=0$，左前件 $1 \to 0 = 0$ 撞出矛盾，故 $A$ 永真！）；再对 $B$ 用第六讲的伪 MP 反例！第 (2) 问盯紧前件 $\forall u$ 翻成 $\exists u$，双条件拆开产生两套变元！

**完整解答**：

1. **$A$ 是永真式，$B$ 不是永真式**：
   - **证 $A$ 永真**：假设存在模型 $\mathcal{M} = \langle D, I, \sigma \rangle$ 使 $\sigma(A) = 0$。则必有 $\sigma(\forall x P(x) \to \exists x Q(x)) = 1$ 且 $\sigma(\exists x(P(x) \to Q(x))) = 0$。由后者为 $0$ 知，对**每一个** $d \in D$，均有 $P^I(d) \to Q^I(d) = 0$，即对一切 $d \in D$ 都有 $P^I(d) = 1$ 且 $Q^I(d) = 0$！因论域 $D \neq \varnothing$，故 $\sigma(\forall x P(x)) = 1$ 且 $\sigma(\exists x Q(x)) = 0$，代入左前件得 $1 \to 0 = 0$，矛盾！故 $\models A$。
   - **证 $B$ 非永真（二元反例）**：取 $D = \{a, b\}$，令 $P^I(a) = 1, P^I(b) = 0$，$Q^I(a) = Q^I(b) = 0$。
     - 左前件 $\exists x(P(x) \to Q(x))$：取 $x = b$ 得 $0 \to 0 = 1$，故左前件为 $1$；
     - 右后件 $\exists x P(x) \to \exists x Q(x)$：因 $P^I(a)=1$ 故 $\exists x P(x) = 1$，因 $Q^I$ 全 $0$ 故 $\exists x Q(x) = 0$，右后件为 $1 \to 0 = 0$；
     - 整式 $\sigma(B) = 1 \to 0 = 0$！故 $B$ 不是永真式。
2. **求 $C = \forall u P(u, u) \to \forall x \bigl(\exists y Q(x, y) \leftrightarrow \forall z R(x, z)\bigr)$ 的前束范式与 Skolem 标准形**：
   - 拆蕴涵与双条件并内移 $\neg$：

   $$
   \begin{aligned}
   C &\Leftrightarrow \exists u \neg P(u, u) \lor \forall x \Bigl(\bigl(\neg \exists y Q(x, y) \lor \forall z R(x, z)\bigr) \land \bigl(\neg \forall z R(x, z) \lor \exists y Q(x, y)\bigr)\Bigr) \\
   &\Leftrightarrow \exists u \neg P(u, u) \lor \forall x \Bigl(\bigl(\forall y_1 \neg Q(x, y_1) \lor \forall z_1 R(x, z_1)\bigr) \land \bigl(\exists z_2 \neg R(x, z_2) \lor \exists y_2 Q(x, y_2)\bigr)\Bigr)
   \end{aligned}
   $$

   - 外提量词（先把 $\exists u$ 提到最左，再提 $\forall x, \forall y_1, \forall z_1, \exists z_2, \exists y_2$），并用分配律把 $\neg P(u, u) \lor (M_1 \land M_2)$ 化为母式 CNF：

   $$
   C_{\mathrm{PNF}} = \exists u \forall x \forall y_1 \forall z_1 \exists z_2 \exists y_2 \Bigl(\bigl(\neg P(u, u) \lor \neg Q(x, y_1) \lor R(x, z_1)\bigr) \land \bigl(\neg P(u, u) \lor \neg R(x, z_2) \lor Q(x, y_2)\bigr)\Bigr)
   $$

   - **Skolem 化**：$\exists u$ 左边无 $\forall$，换新常元 $c$；$\exists z_2, \exists y_2$ 左边有 $\forall x \forall y_1 \forall z_1$，分别换两个不同的新三元函词 $f(x, y_1, z_1)$ 和 $g(x, y_1, z_1)$：

$$
C_{\mathrm{Skolem}} = \forall x \forall y_1 \forall z_1 \Bigl(\bigl(\neg P(c, c) \lor \neg Q(x, y_1) \lor R(x, z_1)\bigr) \land \bigl(\neg P(c, c) \lor \neg R(x, f(x, y_1, z_1)) \lor Q(x, g(x, y_1, z_1))\bigr)\Bigr)
$$

**易错提醒**：最后一步把外层的 $\neg P(u, u) \lor (\dots \land \dots)$ 用分配律推进两个括号，母式才真正变成合取范式 CNF，漏掉这步分配律在“求 Skolem 范式”题里会扣过程分！

</details>

**自测题 3（禁用演绎定理的一阶公理系统硬证大题）**：
在一阶谓词公理系统 $K$ 中，**不可使用演绎定理**，利用公理 A1–A5、MP、UG 及给定命题定理（T1: $A \to B, B \to C \vdash A \to C$；T2: $\vdash (A \to B) \to (\neg B \to \neg A)$；T3: $\vdash (A \to (B \to C)) \to (B \to (A \to C))$），证明：

$$
\vdash \forall x \bigl(P(x) \to Q(x)\bigr) \to \bigl(\exists x P(x) \to \exists x Q(x)\bigr)
$$

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：北航第 4 章课件定理 4.6.12 经典压轴题！先把右边两个 $\exists$ 按缩写还原成 $\neg \forall x \neg P(x) \to \neg \forall x \neg Q(x)$——看清了吗？这恰好是 $(\forall x \neg Q(x) \to \forall x \neg P(x))$ 的逆否式！只需先用 A4 + 逆否律 + UG + A5 证出 $\forall x(P(x)\to Q(x)) \to (\forall x \neg Q(x) \to \forall x \neg P(x))$，最后逆否一下后件即可！

**完整解答**：

| 步骤 | 推演公式 | 依据 |
| :---: | --- | --- |
| $1$ | $\forall x \bigl(P(x) \to Q(x)\bigr) \to \bigl(P(x) \to Q(x)\bigr)$ | A4 |
| $2$ | $\bigl(P(x) \to Q(x)\bigr) \to \bigl(\neg Q(x) \to \neg P(x)\bigr)$ | 定理 T2 |
| $3$ | $\forall x \bigl(P(x) \to Q(x)\bigr) \to \bigl(\neg Q(x) \to \neg P(x)\bigr)$ | $1, 2$ 传递律 T1 |
| $4$ | $\Bigl(\forall x \bigl(P(x) \to Q(x)\bigr) \to \bigl(\neg Q(x) \to \neg P(x)\bigr)\Bigr) \to \Bigl(\neg Q(x) \to \bigl(\forall x(P(x)\to Q(x)) \to \neg P(x)\bigr)\Bigr)$ | 定理 T3（交换前件） |
| $5$ | $\neg Q(x) \to \bigl(\forall x(P(x)\to Q(x)) \to \neg P(x)\bigr)$ | $3, 4$ MP |
| $6$ | $\forall x \neg Q(x) \to \neg Q(x)$ | A4 |
| $7$ | $\forall x \neg Q(x) \to \bigl(\forall x(P(x)\to Q(x)) \to \neg P(x)\bigr)$ | $6, 5$ 传递律 T1 |
| $8$ | $\forall x(P(x)\to Q(x)) \to \bigl(\forall x \neg Q(x) \to \neg P(x)\bigr)$ | 对 $7$ 用定理 T3 + MP 换回前件顺序 |
| $9$ | $\forall x \Bigl(\forall x(P(x)\to Q(x)) \to \bigl(\forall x \neg Q(x) \to \neg P(x)\bigr)\Bigr)$ | 对 $8$ 用 **UG** |
| $10$ | $\forall x(P(x)\to Q(x)) \to \forall x \bigl(\forall x \neg Q(x) \to \neg P(x)\bigr)$ | 对 $9$ 用 **A5 + MP**（$x$ 不在外前件自由出现） |
| $11$ | $\forall x \bigl(\forall x \neg Q(x) \to \neg P(x)\bigr) \to \bigl(\forall x \neg Q(x) \to \forall x \neg P(x)\bigr)$ | **A5**（$x$ 不在 $\forall x \neg Q(x)$ 自由出现） |
| $12$ | $\forall x(P(x)\to Q(x)) \to \bigl(\forall x \neg Q(x) \to \forall x \neg P(x)\bigr)$ | $10, 11$ 传递律 T1 |
| $13$ | $\bigl(\forall x \neg Q(x) \to \forall x \neg P(x)\bigr) \to \bigl(\neg \forall x \neg P(x) \to \neg \forall x \neg Q(x)\bigr)$ | 定理 T2 |
| $14$ | $\forall x(P(x)\to Q(x)) \to \bigl(\exists x P(x) \to \exists x Q(x)\bigr)$ | $12, 13$ 传递律 T1 + $\exists$ 缩写定义！ |

**易错提醒**：看清第 $4 \sim 8$ 步利用换前提定理 T3 $(A \to (B \to C)) \to (B \to (A \to C))$ 的威力——它能把中间跳板 $\neg Q(x)$ 翻到最左边跟 $\forall x \neg Q(x) \to \neg Q(x)$ 做传递，传完后再翻回来，完全不需要额外借用未给的全称分配定理！

</details>

**自测题 4（一阶归结反演 + MGU + 因子化 Factoring + Herbrand 域大满贯）**：
给定前提：

- $A_1$: $\forall x \forall y \bigl(R(x, y) \to P(x) \lor P(y)\bigr)$
- $A_2$: $\exists z R\bigl(z, f(z)\bigr)$

试用**一阶归结法（含因子化）**证明结论：$B = \exists w P(w)$，并写出该反驳子句集的 **Herbrand 域 $H_S$**。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：$A_2$ Skolem 化引入新常元 $a$ 得 $R(a, f(a))$；与 $A_1$ 归结后会吐出双正文字子句 $P(a) \lor P(f(a))$——等等，$P(a)$ 和 $P(f(a))$ 不能直接因子化合一！别慌，否定结论 $\neg B = \forall w \neg P(w)$ 给出了单文字全称杀手 $\neg P(u)$，用两次不同重命名的 $\neg P(u_1), \neg P(u_2)$ 就能逐个消掉它！那如果前提 $A_2$ 改成 $\forall z R(z, z)$ 呢？一并看清两种情况！

**完整解答**：

1. **子句集生成（七步法）**：
   - $A_1 \implies C_1 = \neg R(x_1, y_1) \lor P(x_1) \lor P(y_1)$；
   - $A_2 = \exists z R(z, f(z))$（Skolem 化令 $z = a$）$\implies C_2 = R(a, f(a))$；
   - 否定结论 $\neg B = \neg \exists w P(w) \Leftrightarrow \forall w \neg P(w) \implies C_3 = \neg P(u)$。
   - 子句集 $S = \{\neg R(x_1, y_1) \lor P(x_1) \lor P(y_1),\; R(a, f(a)),\; \neg P(u)\}$。
2. **Herbrand 域 $H_S$**：含常元 $a$ 与一元函词 $f$，故：

   $$
   H_S = \{a,\ f(a),\ f(f(a)),\ f(f(f(a))),\ \dots\}
   $$

3. **归结反驳序列**：
   - $(1)\ \neg R(x_1, y_1) \lor P(x_1) \lor P(y_1) \quad (\in S)$
   - $(2)\ R(a, f(a)) \quad (\in S)$
   - $(3)\ \neg P(u_1) \quad (\in S)$
   - $(4)\ P(a) \lor P(f(a)) \quad ((1),(2)\text{ 归结，}\mu_1 = \{x_1/a,\ y_1/f(a)\})$
   - $(5)\ P(f(a)) \quad ((4),(3)\text{ 归结，消 } P(a), \neg P(u_1),\ \mu_2 = \{u_1/a\})$
   - $(6)\ \neg P(u_2) \quad (\in S,\text{ 对 } C_3 \text{ 重新改名引入副本！})$
   - $(7)\ \square \quad ((5),(6)\text{ 归结，消 } P(f(a)), \neg P(u_2),\ \mu_3 = \{u_2/f(a)\})$！
4. **加餐对比（何时非用因子化不可）**：若将 $C_3$ 换成二文字子句 $\neg P(u) \lor \neg P(v)$、$A_2$ 换成 $\forall z R(z, z)$，则 $(1)$ 先对 $P(x_1) \lor P(y_1)$ 用 $\{y_1/x_1\}$ **因子化**得 $\neg R(x_1, x_1) \lor P(x_1)$，与 $R(z, z)$ 归结得单文字 $P(z)$；再对 $\neg P(u) \lor \neg P(v)$ 用 $\{v/u\}$ **因子化**得 $\neg P(u)$，最后归结得 $\square$！

**易错提醒**：注意第 $(6)$ 步极关键的操作——子句集中的全称子句 $\neg P(u)$ 可以被使用任意多次，但**每一次重新拿出来参与归结时，都必须换一个新的变元名（如第一次叫 $u_1$ 代成了 $a$，第二次拿出来必须叫 $u_2$ 才能代成 $f(a)$）**！绝不能以为第一次用了 $u/a$ 后全宇宙的 $C_3$ 就永远绑死在 $a$ 上了！

</details>
