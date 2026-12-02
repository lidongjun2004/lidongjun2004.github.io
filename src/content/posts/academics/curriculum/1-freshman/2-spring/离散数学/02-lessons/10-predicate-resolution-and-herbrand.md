---
title: "第 11 讲 · 一阶谓词归结、合一（MGU）、因子化与 Herbrand 定理"
description: "完整打通一阶子句集标准化七步流水线，熟练手算最一般合一子（MGU）与出现检查（occurs-check），掌握一阶归结与因子化（Factoring）必考细节，理解 Herbrand 域与完备性提升引理"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

上一讲的命题归结法干净利落，但一搬到一阶谓词逻辑，立刻撞上两道拦路虎：

1. 一阶公式里到处是 $\forall x$ 和 $\exists y$，怎么把它们也拆成不带量词的子句集？
2. 拆成子句后，一个子句写着 $P(x, f(a))$（代表“对任意 $x$，$P(x, f(a))$ 为真”），另一个子句写着 $\neg P(g(y), z)$（代表“对任意 $y, z$，$\neg P(g(y), z)$ 为真”）。它们字面上长得不一样，没办法像命题变元 $p$ 和 $\neg p$ 那样直接划掉！

第一道拦路虎，由第七讲铺垫好的**前束化 + Skolem 化**解决；第二道拦路虎，鲁滨逊发明了**合一算法（Unification）**——不急着把变元盲目枚举成无穷多个具体个体，而是按需算出一个**最一般合一子（MGU）**（比如令 $x = g(y), z = f(a)$），用最小代价让两个原子公式对准焦距，一枪消掉！

这一讲把整门数理逻辑的所有前序工具（范式、代入、前束、Skolem、归结、紧致性）全部拧成一股绳，是自动化推理的集大成之章。

## 一阶子句集标准化七步流水线（每一步都有防坑护栏！）

要使用一阶归结法证明 $\Gamma \models B$（设 $\Gamma = \{A_1, \dots, A_n\}$ 与 $B$ 均为闭公式），第一步依然是**把结论取反得到 $\neg B$**，然后将集合 $\{A_1, \dots, A_n, \neg B\}$ 中的**每一个公式分别按以下七步流水线**转化为子句，最后汇总并入总子句集 $S$：

1. **第 1 步（消去 $\to, \leftrightarrow, \oplus$）**：改写为仅含 $\neg, \land, \lor$ 和量词的等值公式；
2. **第 2 步（否定号内移至原子公式前）**：用德摩根律、双重否定律及量词否定律（$\neg\forall x \Leftrightarrow \exists x\neg$，$\neg\exists x \Leftrightarrow \forall x\neg$）得到否定范式；
3. **第 3 步（公式内部变元换名分离）**：确保同一公式内不同量词绑定互不相同的变元名；
4. **第 4 步（外提量词化为前束范式 PNF）**：把所有量词提到公式最左端（小技巧：无依赖时优先把 $\exists$ 往左排，减少函数元数）；
5. **第 5 步（Skolem 化消去全部存在量词 $\exists$）**：从左向右扫描每个 $\exists y$，左边无 $\forall$ 则换**全局从未用过的新常元 $c$**，左边有 $\forall x_1 \dots \forall x_k$ 则换**全局从未用过的新函词 $f(x_1, \dots, x_k)$**！
   - **血泪防坑警告**：处理第 $2$ 个前提公式或 $\neg B$ 时，如果又遇到了存在量词，**必须起全新的常元名 $c_2$ 或新函词名 $g$，绝对不准复用前面用过的 Skolem 常元 $c_1$ 或函词 $f$**！（因为“存在某人会游泳”和“存在某人会说法语”没有任何理由是同一个人 $c_1$！一旦重名就人为捏造了假巧合！）
6. **第 6 步（略去全称量词前缀并化母式为 CNF）**：此时公式只剩全称前缀 $\forall x_1 \dots \forall x_m M$，省去所有 $\forall$（约定子句中的所有变元均默认受全称量化！），并用分配律把母式 $M$ 展开成合取范式 $C_1 \land \dots \land C_r$；
7. **第 7 步（拆成子句，并对不同子句间的变元标准化重命名 Standardizing Apart！）**：
   因为全称量词对**合取 $\land$** 满足双向分配律：

   $$
   \forall x \bigl(C_1(x) \land C_2(x)\bigr) \;\Leftrightarrow\; \forall x C_1(x) \land \forall x C_2(x) \;\Leftrightarrow\; \forall x C_1(x) \land \forall y C_2(y)
   $$

   拆进子句集后，$C_1$ 里的 $x$ 和 $C_2$ 里的 $x$ 其实各自受独立的隐式 $\forall$ 管辖，**毫无关联**！为了防止待会儿做合一时两个子句的同名变元互相打架，**必须把不同子句里的变元改成互不重名的字母**（如 $x_1, x_2, x_3, \dots$）！（切记：**同一个子句内部**的析取文字如 $\neg P(x) \lor Q(x)$ 绝不能拆名，因为 $\forall x$ 对 $\lor$ 不分配！）

## 合一（Unification）与最一般合一子（MGU）手算算法

### 代换与代换的复合

一阶**代换（Substitution）**是形如 $\theta = \{x_1/t_1, x_2/t_2, \dots, x_k/t_k\}$ 的有穷集合，表示把表达式（项、原子公式或子句）中出现的变元 $x_1, \dots, x_k$ **同时**替换为项 $t_1, \dots, t_k$（要求 $x_i$ 互不相同且 $t_i \neq x_i$），把 $\theta$ 作用在表达式 $E$ 上记作 $E\theta$（或 $\theta(E)$）。

若先做代换 $\theta = \{x_1/t_1, \dots, x_k/t_k\}$，再接着做代换 $\lambda = \{y_1/s_1, \dots, y_m/s_m\}$，它们的**复合代换 $\theta \circ \lambda$**（满足 $(E\theta)\lambda = E(\theta \circ \lambda)$）计算口诀是：**① 先把 $\lambda$ 作用到 $\theta$ 的每一个替换右端项 $t_i$ 上得到 $x_i/(t_i\lambda)$（删掉变回恒等的 $x_i/x_i$）；② 再把 $\lambda$ 里那些左端变元 $y_j$ 不在 $\{x_1, \dots, x_k\}$ 中的绑定并进来！**
例如 $\theta = \{x/f(y),\ z/a\}$，$\lambda = \{y/b,\ x/c,\ w/d\}$：

1. 把 $\lambda$ 作用到 $\theta$ 右端：$x/f(b)$，$z/a$；
2. $\lambda$ 中 $y$ 没在 $\{x, z\}$ 左端出现（补入 $y/b$），$x$ 已在左端出现（丢弃 $x/c$！因为 $E\theta$ 里原有的 $x$ 早就变成 $f(y)$ 了！），$w$ 未出现（补入 $w/d$）；
3. 合起来即得 $\theta \circ \lambda = \{x/f(b),\ z/a,\ y/b,\ w/d\}$！

### 合一子与最一般合一子（MGU）

给定一组原子公式（或项）集合 $\mathcal{E} = \{E_1, E_2, \dots, E_m\}$：

- 若代换 $\theta$ 能把它们捏成**字面一模一样**的同一个表达式（即 $E_1\theta = E_2\theta = \dots = E_m\theta$），则称 $\mathcal{E}$ **可合一**，$\theta$ 是 $\mathcal{E}$ 的一个**合一子（Unifier）**。
- **最一般合一子（Most General Unifier, MGU）**：如果合一子 $\mu$ 保留了最大的自由度——对**任意**其他合一子 $\theta$，总存在某个后续代换 $\lambda$ 使得 $\theta = \mu \circ \lambda$（任何其他合一子都只是在 $\mu$ 的基础上继续往窄里特化），就称 $\mu$ 为 **MGU**！

举个直观对比：合一 $\{P(x, b),\ P(a, y)\}$ 时：

- $\mu = \{x/a,\ y/b\}$ 是 MGU（如果换成 $\{P(x, y), P(u, v)\}$：$\mu = \{u/x, v/y\}$ 是 MGU，而 $\theta = \{x/a, u/a, y/b, v/b\}$ 虽然也能把两者都变成 $P(a, b)$，却无端把原本自由的变元焊死在了常元 $a, b$ 上，丢掉了通用性，不是 MGU！）。

### 鲁滨逊差异集消去求 MGU 四步算法（含 Occurs-Check 出现检查！）

怎么零失误手算两个原子公式 $E_1, E_2$ 的 MGU？像两个指针**从左往右同步逐字符比对**，循环执行：

1. **初始化**：置当前代换 $\mu_0 = \varnothing$；
2. **找第一处差异对（Disagreement Pair）**：从左往右扫描当前的 $E_1\mu_k$ 和 $E_2\mu_k$：
   - 若两者已经完全相同：大功告成！当前 $\mu_k$ 就是 **MGU**！
   - 若开头谓词名不同（如 $P(\dots)$ 与 $Q(\dots)$），或在第一处分叉位置两边都是**不同的常元/不同的函词头**（如 $a$ 与 $b$，或 $f(x)$ 与 $g(x)$）：**当场失败，不可合一！**
   - 否则，第一处分叉位置必定一边是个体变元 $v$，另一边是某个项 $t$（提取完整子项 $t$）！
3. **生死关卡——出现检查（Occurs-Check）**：
   检查**变元 $v$ 是否出现在项 $t$ 内部**（例如 $v = x$ 而 $t = f(x)$ 或 $t = g(a, h(x))$）！

   - **一旦 $v$ 出现在 $t$ 中（且 $t \neq v$）：当场终止，判定不可合一！** 因为在有穷长符号串组成的项世界里，方程 $x = f(x)$ 要求 $x = f(f(f(\dots)))$ 无穷嵌套，没有任何有穷项解！
4. **复合更新并继续**：若通过出现检查，令单步代换 $\sigma = \{v/t\}$，更新累积代换 $\mu_{k+1} = \mu_k \circ \sigma$，将 $\sigma$ 作用到两个式子上，回到第 2 步继续往右扫！

**手算演练 1（成功求 MGU）**：求 $E_1 = P\bigl(a,\ x,\ f(g(y))\bigr)$ 与 $E_2 = P\bigl(z,\ f(z),\ f(u)\bigr)$ 的 MGU。

- **第 1 轮**：从左扫，第 $1$ 个参数出现差异 $a$ vs $z$（变元 $z$ 不在 $a$ 中）。令 $\sigma_1 = \{z/a\}$，作用后两式变为：

  $$
  E_1^{(1)} = P\bigl(a,\ x,\ f(g(y))\bigr), \qquad E_2^{(1)} = P\bigl(a,\ f(a),\ f(u)\bigr)
  $$

- **第 2 轮**：继续往右扫，第 $2$ 个参数出现差异 $x$ vs $f(a)$（$x$ 不在 $f(a)$ 中）。令 $\sigma_2 = \{x/f(a)\}$，累积 $\mu_2 = \{z/a,\ x/f(a)\}$，作用后变为：

  $$
  E_1^{(2)} = P\bigl(a,\ f(a),\ f(g(y))\bigr), \qquad E_2^{(2)} = P\bigl(a,\ f(a),\ f(u)\bigr)
  $$

- **第 3 轮**：扫第 $3$ 个参数，外层都是 $f(\dots)$ 匹配通过，往里走撞上差异 $g(y)$ vs $u$（变元 $u$ 不在 $g(y)$ 中）。令 $\sigma_3 = \{u/g(y)\}$，累积得最终 **MGU**：

$$
\mu = \{z/a,\; x/f(a),\; u/g(y)\}
$$

代回核验：$E_1\mu = E_2\mu = P(a, f(a), f(g(y)))$，丝毫不差！

**手算演练 2（Occurs-Check 拦截隐蔽死循环！）**：判断 $E_1 = P\bigl(x,\ f(x)\bigr)$ 与 $E_2 = P\bigl(f(y),\ y\bigr)$ 是否可合一。

- 第 $1$ 轮看第 $1$ 个参数：$x$ vs $f(y)$，初看没毛病！令 $\sigma_1 = \{x/f(y)\}$，作用到两式上得到：

  $$
  E_1^{(1)} = P\bigl(f(y),\ f(f(y))\bigr), \qquad E_2^{(1)} = P\bigl(f(y),\ y\bigr)
  $$

- 第 $2$ 轮看第 $2$ 个参数：差异对变成了 **$f(f(y))$ vs $y$**！做 **Occurs-Check**：变元 $y$ 赫然躺在项 $f(f(y))$ 的肚子里面！当场拦截，判定**不可合一**！（如果你第 2 轮没有把 $\sigma_1$ 先代进第 2 个参数，单看原式的 $f(x)$ 和 $y$ 就会漏判这个连环套！）

## 一阶归结规则与因子化（Factoring）必考死角

### 一阶二元归结规则

设两个**已将变元重命名至互不相交**的子句 $C_1 = L_1 \lor C_1^\prime$ 与 $C_2 = \neg L_2 \lor C_2^\prime$（其中 $L_1, L_2$ 为正原子公式）。若 $L_1$ 与 $L_2$ 可合一，其最一般合一子为 $\mu = \mathrm{MGU}(L_1, L_2)$，则导出**二元归结式**：

$$
R = (C_1^\prime \lor C_2^\prime)\mu
$$

（切记：**算出来的合一代换 $\mu$ 不仅消掉了 $L_1$ 和 $\neg L_2$，还必须同步作用在两个子句剩下的所有尾巴文字 $C_1^\prime$ 和 $C_2^\prime$ 上**！北航归结法课件第 51 页专门出了一道判断错题考谁忘了对尾巴做代换！）

### 为什么单靠二元归结还不够完备？必须配齐“因子化（Factoring）”

这是一个在教材角落里极易被忽略、但一旦在选择题或证明题里考出来就能筛掉 $90\%$ 考生的**核心机制漏洞**！

请看下面这个极简的一阶子句集（变元已标准化分离）：

$$
S = \bigl\{\, P(x) \lor P(y), \quad \neg P(u) \lor \neg P(v) \,\bigr\}
$$

**第一步先看语义**：$S$ 可满足吗？第一句是 $\forall x \forall y (P(x) \lor P(y))$，取 $y = x$ 它就蕴涵 $\forall x P(x)$；第二句是 $\forall u \forall v (\neg P(u) \lor \neg P(v))$，取 $v = u$ 它就蕴涵 $\forall u \neg P(u)$！在任何非空论域里不可能既全满足 $P$ 又全不满足 $P$，所以 **$S$ 明明白白是不可满足的矛盾集**！

**第二步试试只用上面的“二元归结规则”能不能推出空子句 $\square$**：

- 第一句有 $2$ 个文字，第二句有 $2$ 个文字。挑 $P(x)$ 和 $\neg P(u)$ 合一（$\mu = \{u/x\}$），消去这一对后，剩下的尾巴是 **$P(y) \lor \neg P(v)$**（还是 $2$ 个文字！）；
- 拿新得出的 $P(y) \lor \neg P(v)$ 再跟 $P(x) \lor P(y)$（重命名为 $P(x_1) \lor P(y_1)$）归结消去 $\neg P(v)$ 和 $P(x_1)$，得到的又是 **$P(y) \lor P(y_1)$**（依然是 $2$ 个不同变元的文字！）；
- **死锁证明**：两个长度都 $\ge 2$ 且内部变元互异的子句做二元归结，每次新子句的文字数是 $len(C_1) + len(C_2) - 2 \ge 2 + 2 - 2 = 2$！只要不同名变元不合并，子句长度**永远不可能跌破 $2$**，哪怕算到宇宙热寂也绝对推不出长度为 $0$ 的空子句 $\square$！

**破局钥匙——因子化规则（Factoring）**：

> **定义（因子化）**：如果**同一个子句 $C$ 内部**含有两个（或多个）同号文字 $L_1, L_2$，且它们存在最一般合一子 $\mu = \mathrm{MGU}(L_1, L_2)$，则将 $\mu$ 作用在整个子句 $C$ 上并利用幂等律 $L_1\mu \lor L_1\mu \Leftrightarrow L_1\mu$ 合并重复文字，所得的新子句 $C\mu$ 称为 $C$ 的一个**因子（Factor）**。

为什么因子化绝对保真？因为子句 $\forall x \forall y (P(x) \lor P(y))$ 对任意 $x, y$ 都成立，由全称特化令 $y = x$，当然能推出 $\forall x (P(x) \lor P(x)) \Leftrightarrow \forall x P(x)$！

现在给刚才的死锁子句集加上因子化，三行秒破：

1. $(1)\ P(x) \lor P(y) \quad (\in S)$
2. $(2)\ \neg P(u) \lor \neg P(v) \quad (\in S)$
3. $(3)\ P(x) \quad$（对 $(1)$ 做**因子化**，$\mu_1 = \{y/x\}$，$P(x) \lor P(x) \Leftrightarrow P(x)$）
4. $(4)\ \neg P(u) \quad$（对 $(2)$ 做**因子化**，$\mu_2 = \{v/u\}$）
5. $(5)\ \square \quad$（对 $(3), (4)$ 做二元归结，$\mu_3 = \{u/x\}$）！

（注：**二元归结 + 因子化**合在一起，才构成严格**反驳完备**的一阶鲁滨逊归结系统！很多教材把“先取因子再做二元归结”合并定义成一步广义归结。）

**思考与小练 1**（北航归结法课件第 70–72 页经典完整大题）：用**一阶谓词归结法**证明下列自然语言推理：
“**某些学生喜欢每门课程；没有学生喜欢文学。因此，没有课程是文学。**”
（规定符号：$S(x)$ 表示“$x$ 是学生”，$C(y)$ 表示“$y$ 是课程”，$W(z)$ 表示“$z$ 是文学”，$L(x, y)$ 表示“$x$ 喜欢 $y$”。请严格写出符号化、七步子句集生成及每一步带 MGU 的归结反驳序列！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：
前提 1：“有些学生喜欢每门课程” $\exists x \bigl(S(x) \land \forall y (C(y) \to L(x, y))\bigr)$；
前提 2：“没有学生喜欢文学” $\neg \exists x \exists y \bigl(S(x) \land W(y) \land L(x, y)\bigr)$；
结论：“没有课程是文学” $\neg \exists z \bigl(C(z) \land W(z)\bigr)$——**取否定后恰好变成 $\exists z (C(z) \land W(z))$**！注意前提 1 的 $\exists x$ 换新常元 $a$，否定结论的 $\exists z$ **必须换另一个新常元 $b$**！

**完整解答**：

1. **符号化前提与否定结论**：
   - $A_1 = \exists x \bigl(S(x) \land \forall y (C(y) \to L(x, y))\bigr)$
   - $A_2 = \neg \exists x \exists y \bigl(S(x) \land W(y) \land L(x, y)\bigr)$
   - 结论 $B = \neg \exists z \bigl(C(z) \land W(z)\bigr)$，**否定结论** $\neg B \Leftrightarrow \exists z \bigl(C(z) \land W(z)\bigr)$。
2. **逐个化为 Skolem 子句（变元重命名分离）**：
   - 处理 $A_1$：$\exists x \forall y \bigl(S(x) \land (\neg C(y) \lor L(x, y))\bigr)$ $\xrightarrow{\text{Skolem 令 } x=a}$ $\forall y \bigl(S(a) \land (\neg C(y) \lor L(a, y))\bigr)$，拆出两个子句：$S(a)$ 和 $\neg C(x_1) \lor L(a, x_1)$。
   - 处理 $A_2$：$\forall x \forall y (\neg S(x) \lor \neg W(y) \lor \neg L(x, y))$，无 $\exists$，重命名变元拆出一个子句：$\neg S(x_2) \lor \neg W(x_3) \lor \neg L(x_2, x_3)$。
   - 处理 $\neg B$：$\exists z (C(z) \land W(z))$ $\xrightarrow{\text{Skolem 令 } z=b \text{（严禁用 } a\text{！）}}$ $C(b) \land W(b)$，拆出两个单文字子句：$C(b)$ 和 $W(b)$。
3. **汇总子句集 $\Omega$ 并执行归结反驳**：

   | 步骤 | 子句 | 依据与合一代换 MGU |
   | :---: | --- | --- |
   | $(1)$ | $S(a)$ | $\in \Omega$（来自 $A_1$） |
   | $(2)$ | $\neg C(x_1) \lor L(a, x_1)$ | $\in \Omega$（来自 $A_1$） |
   | $(3)$ | $\neg S(x_2) \lor \neg W(x_3) \lor \neg L(x_2, x_3)$ | $\in \Omega$（来自 $A_2$） |
   | $(4)$ | $C(b)$ | $\in \Omega$（来自 $\neg B$） |
   | $(5)$ | $W(b)$ | $\in \Omega$（来自 $\neg B$） |
   | $(6)$ | $L(a, b)$ | $(2), (4)$ 归结，消 $\neg C(x_1), C(b)$，$\mu_1 = \{x_1/b\}$ |
   | $(7)$ | $\neg W(x_3) \lor \neg L(a, x_3)$ | $(1), (3)$ 归结，消 $S(a), \neg S(x_2)$，$\mu_2 = \{x_2/a\}$ |
   | $(8)$ | $\neg L(a, b)$ | $(5), (7)$ 归结，消 $W(b), \neg W(x_3)$，$\mu_3 = \{x_3/b\}$ |
   | $(9)$ | $\square$ | $(6), (8)$ 归结，消 $L(a, b), \neg L(a, b)$，$\mu_4 = \varnothing$ |

4. **结论**：推导出空子句 $\square$，子句集不可满足，原推理得证！

**易错提醒**：每一步归结在答卷上一定要同时写清**父子句编号**和**具体代换 $\mu = \{x_i/t\}$**，且注意第 $(7)$ 步消掉 $\neg S(x_2)$ 时，后面的 $\neg L(x_2, x_3)$ 必须同步变成 $\neg L(a, x_3)$！

</details>

## Herbrand 域、Herbrand 定理与一阶归结完备性的六步天梯

一阶逻辑的解释论域 $D$ 原本五花八门（可以是实数集 $\mathbb{R}$、矩阵集、人类集……），我们凭什么确信“只要子句集 $S$ 在所有解释下都不可满足，就一定能仅靠语法符号做有限步合一归结推出 $\square$”？

1930 年，年仅 22 岁的法国天才逻辑学家埃尔布朗（Jacques Herbrand）发现了一个震撼的秘密：**检验子句集 $S$ 是否可满足，根本不需要去管外部花里胡哨的实数集或人类集，只需要在由语言自身的“基项符号串”搭成的唯一标准符号论域（Herbrand 域）上检验就够了！**

### Herbrand 域 $H_S$ 与基实例的构造规则（必考概念题！）

给定子句集 $S$，它的 **Herbrand 域（Herbrand Universe）$H_S$** 按如下递归规则收集全体**基项（不含变元的项）**：

1. **第 $0$ 层常元收集 $H_0$**：
   - 若 $S$ 中出现了个体常元（如 $a, b$），则 $H_0$ 就是 $S$ 中出现的全体常元集合 $\{a, b, \dots\}$；
   - **特例补救约定**：若 $S$ 中**一个常元都没出现**（例如 $S = \{P(x), \neg P(f(y))\}$），为了保证论域非空，强制人为钦定一个默认常元 $a$，令 **$H_0 = \{a\}$**！
2. **第 $k+1$ 层函数嵌套 $H_{k+1}$**：用 $S$ 中出现的所有函词 $f, g, \dots$ 作用于已有层的基项，不断生成新基项符号串，直至无穷并集 $H_S = \bigcup_{k=0}^\infty H_k$！

看三个一目了然的例子（北航归结法课件第 75 页例题）：

- 例 A：$S_1 = \{\neg P(x) \lor Q(x),\ R(z)\}$（无常元、无函词） $\implies$ 补默认常元 $a$，无函词可套，**$H_{S_1} = \{a\}$**（有穷集！）；
- 例 B：$S_2 = \{P(a),\ \neg P(x) \lor P(f(x))\}$（有常元 $a$、一元函词 $f$） $\implies$ **$H_{S_2} = \{a,\ f(a),\ f(f(a)),\ f(f(f(a))),\ \dots\}$**（可数无穷集！）；
- 例 C：$S_3 = \{P(x, g(x, y))\}$（无常元、有二元函词 $g$） $\implies$ 先补 $H_0 = \{a\}$；第 $1$ 层 $H_1 = \{a, g(a, a)\}$；第 $2$ 层套出 $g(a, g(a,a)),\ g(g(a,a), a),\ g(g(a,a), g(a,a))$……依此类推。

在此基础上：

- **Herbrand 解释**：固定以 $H_S$ 为论域，规定每个常元解释为它自己（$c^I = c$）、每个函词解释为符号拼接本身（$f^I(t_1, \dots, t_n) = f(t_1, \dots, t_n)$），唯一自由决定的只是给每个**基原子公式**（如 $P(a), P(f(a))$）赋真值 $0$ 或 $1$！
- **子句的基实例（Ground Instance）**：把子句 $C$ 中的所有变元都用 $H_S$ 里的基项代入所得的无变元子句（如 $C = P(x) \lor R(f(x))$ 在 $H_{S_2}$ 上的基实例有 $P(a) \lor R(f(a))$、$P(f(a)) \lor R(f(f(a)))$ 等）。

### 串起一阶归结完备性的六步逻辑链（北航课件第 83–86 页压轴框架）

现在看 Herbrand 和 Robinson 是怎样联手把“一阶不可满足集 $S$ 必有归结反驳”证出来的（理解这条六步链条，整门课的前后章节瞬间融会贯通！）：

1. **从任意模型退回基实例集（Herbrand 模型定理）**：若一阶子句集 $S$ 不可满足，则 $S$ 中所有子句在 $H_S$ 上的**全体基实例集合 $\Gamma_{\mathrm{ground}}$**（可能是无穷集）也必定不可满足（否则若某赋值满足全体基实例，它本身就直接定义了满足 $S$ 的一个 Herbrand 模型！）；
2. **从一阶基原子退回命题变元**：把 $\Gamma_{\mathrm{ground}}$ 中出现的每一个不同的基原子（如 $P(a)$ 看作 $p_1$，$P(f(a))$ 看作 $p_2$……）一对一替换成**命题变元**，得到不可满足的命题子句集 $\Delta$；
3. **从无穷压缩到有穷（紧致性定理 / Herbrand 定理！）**：由命题逻辑紧致性定理，不可满足的无穷集 $\Delta$ 必然包含一个**有穷的不可满足子集 $\Delta_0$**（还原回去就是：**$S$ 不可满足 $\iff$ 存在 $S$ 的有穷多个基实例组成的合取式不可满足**——这就是著名的 **Herbrand 定理**！）；
4. **在命题层拿到反驳（命题归结完备性）**：既然有穷命题子句集 $\Delta_0$ 不可满足，由第十讲证过的命题归结完备性，$\Delta_0$ 必存在一个通往空子句 $\square$ 的基子句归结反驳！
5. **从基归结提升回一阶归结（提升引理 / Lifting Lemma）**：鲁滨逊证明，在基实例层面的每一步命题归结，都可以用 MGU + 因子化**提升（Lift）**回原一阶含变元子句层面的归结（基子句只是原一阶归结式的特化实例）！
6. **合拢收官**：沿着有限步基反驳树一路向上提升到顶，树根处的基空子句 $\square$ 对应的原一阶子句也只能是空子句 $\square$——至此证得原一阶子句集 $S$ 必定存在一阶归结反驳！

**思考与小练 2**：分别对下列三对表达式运行鲁滨逊合一算法：若可合一，求出最一般合一子 **MGU**；若不可合一，指出卡在哪一步（是符号头冲突还是未通过 Occurs-Check）：
(1) $\mathcal{E}_1 = \{Q(f(x),\ y,\ g(y)),\; Q(f(a),\ z,\ g(h(x)))\}$；
(2) $\mathcal{E}_2 = \{R(x,\ g(x, y),\ f(z)),\; R(h(u),\ g(z, a),\ y)\}$；
(3) $\mathcal{E}_3 = \{P(x,\ g(x)),\; P(f(y),\ g(y))\}$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：严格按“找最左差异 $\to$ 做 Occurs-Check $\to$ 把单步代换立刻作用到全式更新后续参数”一步步推，绝不跳步脑算！

**完整解答**：

1. **$\mathcal{E}_1$：可合一！**
   - 第 $1$ 轮：第 $1$ 参数 $f(x)$ vs $f(a)$，差异 $x$ vs $a$，令 $\sigma_1 = \{x/a\}$。更新得 $Q(f(a), y, g(y))$ 与 $Q(f(a), z, g(h(a)))$；
   - 第 $2$ 轮：第 $2$ 参数差异 $y$ vs $z$，令 $\sigma_2 = \{y/z\}$。更新得 $Q(f(a), z, g(z))$ 与 $Q(f(a), z, g(h(a)))$；
   - 第 $3$ 轮：第 $3$ 参数差异 $z$ vs $h(a)$（$z$ 不在 $h(a)$ 中！因为 $x$ 早在第 $1$ 轮就变成常元 $a$ 了！），令 $\sigma_3 = \{z/h(a)\}$。
   - 复合 $\sigma_1 \circ \sigma_2 \circ \sigma_3$（注意把 $z/h(a)$ 代回 $y/z$ 得 $y/h(a)$！）：

   $$
   \mathrm{MGU}(\mathcal{E}_1) = \{x/a,\; y/h(a),\; z/h(a)\}
   $$

2. **$\mathcal{E}_2$：可合一！**
   - 第 $1$ 轮：$x$ vs $h(u) \implies \sigma_1 = \{x/h(u)\}$，更新为 $R(h(u), g(h(u), y), f(z))$ 与 $R(h(u), g(z, a), y)$；
   - 第 $2$ 轮：第 $2$ 参数内 $h(u)$ vs $z \implies \sigma_2 = \{z/h(u)\}$，更新为 $R(h(u), g(h(u), y), f(h(u)))$ 与 $R(h(u), g(h(u), a), y)$；
   - 第 $3$ 轮：继续扫第 $2$ 参数内 $y$ vs $a \implies \sigma_3 = \{y/a\}$，更新为 $R(h(u), g(h(u), a), f(h(u)))$ 与 $R(h(u), g(h(u), a), a)$；
   - 第 $4$ 轮：扫第 $3$ 参数，撞上 **$f(h(u))$ vs $a$**——左边是函词头 $f$，右边是常元 $a$，**符号头冲突，不可合一**！（哈哈，没跳步算到第 $4$ 轮才抓到真凶吧！更正结论：**$\mathcal{E}_2$ 不可合一，卡在第 $3$ 个参数的函词 $f$ 与常元 $a$ 符号冲突**！）
3. **$\mathcal{E}_3$：不可合一（未通过 Occurs-Check）！**
   - 第 $1$ 轮：第 $1$ 参数 $x$ vs $f(y) \implies \sigma_1 = \{x/f(y)\}$，更新为 $P(f(y), g(f(y)))$ 与 $P(f(y), g(y))$；
   - 第 $2$ 轮：第 $2$ 参数内撞上差异对 **$f(y)$ vs $y$**！变元 $y$ 出现在项 $f(y)$ 内部，**Occurs-Check 报警拦截，不可合一**！

**易错提醒**：看第 (1) 题最后一步复合代换：很多同学写出 $\{x/a, y/z, z/h(a)\}$ 就停笔了——**没化到底不算真正的代换**！在合法的幂等 MGU 结果里，右端项绝不能再含有左端已经被换掉的变元 $z$，必须把 $z/h(a)$ 回代进 $y/z$ 写成 $y/h(a)$！

</details>

**思考与小练 3**：给定一阶公式集合：前提 $A_1 = \forall x \bigl(P(x) \to Q(f(x)) \lor R(x)\bigr)$，前提 $A_2 = \forall y \neg Q(y)$，前提 $A_3 = \exists z \bigl(P(z) \land \neg R(g(z))\bigr)$，欲检验能否推出结论 $B = \exists w \bigl(R(w) \land \neg R(g(w))\bigr)$。(1) 写出加入 $\neg B$ 后生成的完整子句集 $S$ 及其 **Herbrand 域 $H_S$ 的前两层 $H_0, H_1$**；(2) 用一阶归结法在 $5$ 步内导出空子句 $\square$！

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：$A_3$ 含存在量词 $\exists z$，无前置 $\forall$，Skolem 化引入新常元 $a$，拆出单文字子句 $P(a)$ 和 $\neg R(g(a))$！否定结论 $\neg B \Leftrightarrow \forall w (\neg R(w) \lor R(g(w)))$，恰好无 $\exists$！

**完整解答**：

1. **子句集 $S$ 与 Herbrand 域前两层**：
   - $A_1 \implies C_1 = \neg P(x_1) \lor Q(f(x_1)) \lor R(x_1)$；
   - $A_2 \implies C_2 = \neg Q(x_2)$；
   - $A_3$（令 $z = a$）$\implies C_3 = P(a)$，$C_4 = \neg R(g(a))$；
   - $\neg B = \forall w (\neg R(w) \lor R(g(w))) \implies C_5 = \neg R(x_3) \lor R(g(x_3))$。
   - $S$ 中出现的常元仅有 $a$，一元函词有 $f, g$，故：

   $$
   H_0 = \{a\}, \qquad H_1 = \{a,\ f(a),\ g(a)\}
   $$

   （顺便看 $H_2 = \{a, f(a), g(a), f(f(a)), f(g(a)), g(f(a)), g(g(a))\}$。）

2. **一阶归结反驳序列**：
   - $(1)\ \neg P(x_1) \lor Q(f(x_1)) \lor R(x_1) \quad (\in S)$
   - $(2)\ \neg Q(x_2) \quad (\in S)$
   - $(3)\ P(a) \quad (\in S)$
   - $(4)\ \neg R(g(a)) \quad (\in S)$
   - $(5)\ \neg R(x_3) \lor R(g(x_3)) \quad (\in S)$
   - $(6)\ Q(f(a)) \lor R(a) \quad ((1),(3)\text{ 归结，}\mu_1 = \{x_1/a\})$
   - $(7)\ R(a) \quad ((6),(2)\text{ 归结，}\mu_2 = \{x_2/f(a)\})$
   - $(8)\ R(g(a)) \quad ((5),(7)\text{ 归结，}\mu_3 = \{x_3/a\})$
   - $(9)\ \square \quad ((8),(4)\text{ 归结，}\mu_4 = \varnothing)$！

**易错提醒**：优先挑**单文字子句（Unit Clause，如 $P(a), \neg Q(x_2), \neg R(g(a))$）**参与归结（这叫**单元优先策略 Unit Preference**），因为跟单文字子句归结每次都能实打实让目标子句长度减 $1$，是考场手算最快撞出 $\square$ 的黄金捷径！

</details>
