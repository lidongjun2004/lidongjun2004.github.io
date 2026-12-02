---
title: "第 6 讲：正规子群、商群与群同构基本定理"
description: "拆穿为什么只有正规子群才能让陪集乘法良定义，汇总正规子群五大判据，并通过核与像及子群格图吃透群第一、第二、第三同构定理与内自同构群。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

我们在初等数论里做模 $n$ 运算时，干了一件极其大胆的“打包压缩”：把无穷多个整数按除以 $n$ 的余数打成 $n$ 个包裹 $[0], [1], \dots, [n-1]$（每个包裹其实就是子群 $n\mathbb{Z}$ 的陪集 $a + n\mathbb{Z}$），然后直接规定包裹与包裹相加就是“随便从每个包裹里抓一个代表加起来，再看落在哪个包裹里”：$(a + n\mathbb{Z}) + (b + n\mathbb{Z}) = (a+b) + n\mathbb{Z}$。

那么面对任意一个非交换群 $G$ 和它的一个子群 $N \le G$，我们能不能照葫芦画瓢，把全体左陪集 $\{aN : a \in G\}$ 当成新元素，直接规定陪集相乘为 $(aN)(bN) = (ab)N$，造出一个规模缩小为 $\frac{\lvert G \rvert}{\lvert N \rvert}$ 的“压缩版小群”？试一次就会发现：**随便挑一个普通子群，这套乘法根本没有意义！**

## 为什么只有正规子群才能让陪集乘法良定义

什么叫陪集乘法 $(aN)(bN) = (ab)N$ “良定义”（well-defined）？一个陪集块里有好多元素，张三叫它 $aN$，李四从同一块里挑了另一个代表元 $a' = a n_1$（$n_1 \in N$）叫它 $a'N$；同理对第二块，$b' = b n_2$（$n_2 \in N$）满足 $b'N = bN$。如果这套运算真是在“块与块”之间进行的，张三算出来的 $(ab)N$ 和李四算出来的 $(a'b')N$ **必须是同一块陪集**！

我们在草稿纸上实打实把 $a'b'$ 乘开，看看它离 $ab$ 差了什么：

$$
a' b' = (a n_1)(b n_2) = ab \underbrace{(b^{-1} n_1 b)}_{\text{夹心项！}} n_2.
$$

要想对**任意** $a, b \in G$ 和**任意** $n_1, n_2 \in N$ 都有 $(a'b')N = (ab)N$，等价于 $(ab)^{-1}(a'b') = (b^{-1} n_1 b) n_2 \in N$。由于 $n_2 \in N$，右乘 $n_2^{-1}$ 消掉它，充要条件水落石出：**对一切 $b \in G$ 和 $n_1 \in N$，共轭元 $b^{-1} n_1 b$ 必须依然落在 $N$ 里面！**

拿第 4 讲算过的 $S_3$ 中非正规子群 $H = \{e, (1\ 2)\}$ 验证一下灾难现场：取同一左陪集的代表元 $(1\ 3)H = (1\ 2\ 3)H$，与 $(2\ 3)H = (2\ 3)H$ 相乘——张三用 $(1\ 3) \cdot (2\ 3) = (1\ 3\ 2)$ 得到陪集 $(1\ 3\ 2)H = \{(2\ 3), (1\ 3\ 2)\}$；李四换代表元用 $(1\ 2\ 3) \cdot (2\ 3) = (1\ 2)$ 得到陪集 $(1\ 2)H = H = \{e, (1\ 2)\}$！同一道乘法题换个人选代表元居然算出两块完全不同的集合，运算彻底崩盘！

### 正规子群的五条等价定义与五大秒判武器

**定义（正规子群）**：设 $N \le G$。如果对任意 $g \in G$ 都有 $g N g^{-1} = N$，则称 $N$ 为 $G$ 的**正规子群**（或不变子群），记作 **$N \trianglelefteq G$**。

做证明题时，以下五个说法完全等价，哪条顺手用哪条（最省力的是第 3 条：只证单侧包含 $g N g^{-1} \subseteq N$ 就够了！因为对一切 $g$ 成立时，把 $g$ 换成 $g^{-1}$ 得 $g^{-1} N g \subseteq N$，两边左乘 $g$ 右乘 $g^{-1}$ 立得反向包含 $N \subseteq g N g^{-1}$）：

$$
\begin{aligned}
N \trianglelefteq G &\iff \forall g \in G,\ gN = Ng \quad (\text{每个左陪集同时就是对应的右陪集}) \\
&\iff \forall g \in G,\ g N g^{-1} = N \\
&\iff \forall g \in G,\ \forall n \in N,\ g n g^{-1} \in N \quad (\text{做题验证首选！}) \\
&\iff \forall a, b \in G,\ (aN)(bN) = (ab)N \quad (\text{集合乘积直接等于代表元乘积的陪集}).
\end{aligned}
$$

**极其重要的概念避坑**：

1. **$gN = Ng$ 是集合整体相等，绝不是元素逐个可交换！** 它说的是对每个 $n \in N$，存在某个 $n' \in N$（未必等于 $n$！）使 $gn = n'g$。例如 $A_3 = \{e, (1\ 2\ 3), (1\ 3\ 2)\} \trianglelefteq S_3$，拿 $g = (1\ 2)$ 去共轭 $(1\ 2\ 3)$ 得到的是 $(1\ 3\ 2) \neq (1\ 2\ 3)$，内部元素被翻了个个儿，但整体没逃出 $A_3$！
2. **正规关系不具有传递性！** 即 $K \trianglelefteq H$ 且 $H \trianglelefteq G$ **推不出** $K \trianglelefteq G$！头号标准反例就在 $A_4$（或 $D_4$）里：Klein 四元群 $V_4 = \{e, (1\ 2)(3\ 4), (1\ 3)(2\ 4), (1\ 4)(2\ 3)\} \trianglelefteq A_4$，在交换群 $V_4$ 内部取 $2$ 阶子群 $K = \{e, (1\ 2)(3\ 4)\} \trianglelefteq V_4$；但拿 $A_4$ 中的元素 $g = (1\ 2\ 3)$ 去共轭 $K$，得到 $g(1\ 2)(3\ 4)g^{-1} = (2\ 3)(3\ 4) = (1\ 4)(2\ 3)$（按重命名公式：$(1\ 2\ 3)$ 把 $1\to 2, 2\to 3, 3\to 1, 4\to 4$，故 $(1\ 2)(3\ 4)$ 变成 $(2\ 3)(1\ 4) \notin K$！），$K$ 在 $A_4$ 中并不正规！

考场上不用硬算共轭也能一眼认出正规子群的**五大秒判充分条件**（课后第 3 次作业 §8 集中训练了全部五条）：

1. **交换群的一切子群皆正规**（以及任意群的**中心 $Z(G)$ 及其任意子群**必在 $G$ 中正规）；
2. **指数 $[G : H] = 2$ 的子群必正规！** 为什么？因为整个群只被切成 $2$ 块！左边切法是 $G = H \sqcup gH$（$g \notin H$），右边切法是 $G = H \sqcup Hg$；第一块都是 $H$，剩下的补集 $G \setminus H$ 自然逼得 $gH = G \setminus H = Hg$！由此秒知 $A_n \trianglelefteq S_n$、旋转子群 $C_n \trianglelefteq D_n$；
3. **唯一给定阶数的子群必正规！** 若 $G$ 中阶为 $m$ 的子群只有唯一一个 $H$，因对任意 $g \in G$，共轭子群 $g H g^{-1}$ 与 $H$ 同构从而也是 $m$ 阶子群，由唯一性必有 $g H g^{-1} = H$！（这也是第 4 讲 $n_p = 1 \implies P \trianglelefteq G$ 的普适根源。）
4. **任何群同态的核 $\ker \varphi$ 必正规**（反之每个正规子群都是自然投影同态的核）；
5. **任意一族正规子群的交 $\bigcap N_i$ 仍正规**；若 $M \trianglelefteq G, N \trianglelefteq G$，则 $MN \trianglelefteq G$；若仅一个正规（$H \le G, N \trianglelefteq G$），则 $HN = NH \le G$ 是子群！

## 商群 $G / N$：把正规子群坍缩成新的单位元

一旦确认 $N \trianglelefteq G$，全体陪集组成的集合

$$
G / N = \{gN : g \in G\}
$$

在良定义的陪集乘法 $(aN)(bN) = (ab)N$ 下就堂堂正正构成一个群，称为 $G$ 对 $N$ 的**商群**（Quotient Group）：

- **商群的元素是什么**？每一个元素都是一整块陪集 $gN$（常简记为 $\bar{g}$）；
- **商群的单位元是谁**？是正规子群 $N = eN = \bar{e}$ 本身！直观上，取商群 $G / N$ 就是拿一把胶水**把 $N$ 里的所有元素全部粘合成一个新的单位元 $\bar{e}$**，忽略掉差一个 $N$ 内部因子的细节；
- **商群的逆元是谁**？$(gN)^{-1} = g^{-1}N$；
- **商群的阶是多少**？当 $[G : N] < \infty$ 时，$\lvert G / N \rvert = [G : N] = \frac{\lvert G \rvert}{\lvert N \rvert}$（注意：商群阶等于陪集块数，可别写成 $N$ 的大小！）。

我们画一张具体非交换群取商后的乘法表来摸一摸商群：在正方形对称群 $D_4 = \{e, r, r^2, r^3, s, rs, r^2s, r^3s\}$（$r^4=e, s^2=e, sr=r^3s$）中，中心为 $Z(D_4) = \{e, r^2\} \trianglelefteq D_4$（转 $180^\circ$ 与所有翻转都可交换）。商群 $D_4 / Z(D_4)$ 共有 $\frac{8}{2} = 4$ 个元素（每块含 $2$ 个相差 $180^\circ$ 旋转的对称）：

$$
\bar{e} = \{e, r^2\}, \quad \bar{r} = \{r, r^3\}, \quad \bar{s} = \{s, r^2s\}, \quad \overline{rs} = \{rs, r^3s\}.
$$

算一下这四个块的平方：$\bar{r}^2 = \overline{r^2} = \bar{e}$（因为在商群里 $r^2 \in Z(D_4)$ 已经被压成单位元 $\bar{e}$ 了！），$\bar{s}^2 = \bar{e}$，$\overline{rs}^2 = \bar{e}$，且 $\bar{r}\bar{s} = \overline{rs} = \overline{r^3 s} = \overline{sr} = \bar{s}\bar{r}$！原本非交换且有 $4$ 阶元的 $D_4$，除掉中心后变成了全员平方归零的交换群 **$D_4 / Z(D_4) \cong V_4$**！

这也让我们用两行商群语言重证第 5 讲提到的经典命题：**若商群 $G / Z(G)$ 是循环群，则 $G$ 必为交换群！** 设 $G / Z(G) = \langle a Z(G) \rangle$，则任意群元 $x, y \in G$ 落在某个幂次陪集里，必能写成 $x = a^k z_1,\ y = a^l z_2$（$z_1, z_2 \in Z(G)$）。因为 $z_1, z_2$ 跟谁都可交换，而同底数幂 $a^k$ 与 $a^l$ 天然可交换，直接乘开：

$$
xy = (a^k z_1)(a^l z_2) = a^{k+l} z_1 z_2 = (a^l z_2)(a^k z_1) = yx !
$$

也就是说，一个非交换群对中心取商，绝不可能得到循环群！（刚才 $D_4 / Z(D_4) \cong V_4$ 正好是非循环的 $4$ 阶群！）

**思考与小练 1**：设 $G$ 是有限群，$N \trianglelefteq G$。

1. 若元素 $g \in G$ 在原群中的阶为 $o(g) = m$，证明陪集 $gN$ 在商群 $G / N$ 中的阶满足 $o(gN) \mid m$；
2. 课后习题经典应用：设 $[G : N] = s$，若某个元素 $a \in G$ 的阶 $o(a)$ 与商群阶 $s$ **互素**（即 $\gcd(o(a), s) = 1$），证明必有 **$a \in N$**！

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：把元素 $a$ 投影到商群 $G/N$ 里变成 $\bar{a} = aN$！一方面 $\bar{a}$ 的阶整除原元素阶 $o(a)$，另一方面 $\bar{a}$ 作为 $s$ 阶商群里的成员，由 Lagrange 定理其阶又必须整除 $s$！两边一夹立刻缩成 $1$。

**完整解答**：

1. **商元阶整除原元阶**：由 $o(g) = m$ 知 $g^m = e$。在商群 $G / N$ 中计算：
   $$
   (gN)^m = g^m N = eN = N \quad (\text{商群的单位元}).
   $$
   由第 1 讲元素阶整除判据知，$o(gN) \mid m$。
2. **互素阶元素必坠入正规子群**：设 $d = o(aN)$ 是 $aN$ 在商群 $G / N$ 中的阶。
   - 由第 1 问知 $d \mid o(a)$；
   - 又商群阶为 $\lvert G / N \rvert = [G : N] = s$，由 Lagrange 定理推论知 $d \mid s$。
   因此 $d \mid \gcd(o(a), s) = 1$，迫使 $d = 1$！在群里阶为 $1$ 的唯一元素是单位元，故 $aN = N$，这等价于 **$a \in N$**！
   （实战威力：在 $A_4$ 中正规子群 $V_4$ 指数为 $\frac{12}{4} = 3$，而双对换阶为 $2$，$\gcd(2,3)=1$，说明 $A_4$ 中一切 $2$ 阶元都必须掉进 $V_4$ 里；反过来若假设 $A_4$ 有 $6$ 阶正规子群 $H$，指数 $s = 2$，全部 $8$ 个 $3$ 阶元满足 $\gcd(3,2)=1$ 必须全掉进 $H$，一行重证 $A_4$ 无 $6$ 阶子群！）

**易错提醒**：$o(gN) \mid o(g)$ 绝不能反过来以为“商群里有 $k$ 阶元，原群代表元就是 $k$ 阶元”——例如在无限群 $(\mathbb{Z}, +)$ 对 $4\mathbb{Z}$ 取商得到 $\mathbb{Z}/4\mathbb{Z}$，陪集 $1 + 4\mathbb{Z}$ 的阶是 $4$，但代表元 $1 \in \mathbb{Z}$ 的阶却是 $\infty$！不过对有限群，Cauchy/极小幂提升确实能从商群的素数 $p$ 阶元找回原群的 $p$ 阶元。

</details>

## 群同态的核与像，以及三大同构定理

设 $\varphi : (G, \cdot) \to (G', \ast)$ 是群同态，即对任意 $a, b \in G$ 有 $\varphi(ab) = \varphi(a) \ast \varphi(b)$。注意群同态定义里**不需要额外写保单位元和保逆元**，因为消去律会自动送给你：

- **自动保单位元 $\varphi(e) = e'$**：在 $G'$ 中算 $\varphi(e) \ast \varphi(e) = \varphi(ee) = \varphi(e) = \varphi(e) \ast e'$，在群 $G'$ 里左消去 $\varphi(e)$ 即得 $\varphi(e) = e'$！（对比第 1 讲：幺半群没有消去律，所以幺半群同态和含幺环同态必须显式规定保单位元！）
- **自动保逆元 $\varphi(a^{-1}) = \varphi(a)^{-1}$**：因 $\varphi(a) \ast \varphi(a^{-1}) = \varphi(aa^{-1}) = \varphi(e) = e'$，由逆元唯一性得证。

研究一个群同态 $\varphi : G \to G'$，永远紧抓两个集合：

$$
\ker \varphi = \{g \in G : \varphi(g) = e'\} \trianglelefteq G, \qquad \operatorname{Im} \varphi = \{\varphi(g) : g \in G\} \le G'.
$$

为什么 $\ker \varphi$ 一定是正规子群？对任意 $g \in G, k \in \ker \varphi$，算 $\varphi(g k g^{-1}) = \varphi(g)\varphi(k)\varphi(g)^{-1} = \varphi(g) e' \varphi(g)^{-1} = e'$，故 $g k g^{-1} \in \ker \varphi$！而判别 $\varphi$ 是否为单射，再也不用去证一般性的 $\varphi(x)=\varphi(y)\implies x=y$，只需检查 $e'$ 的原像是不是只有孤零零一个 $e$：

$$
\varphi \text{ 是单射} \iff \ker \varphi = \{e\} !
$$

（因为 $\varphi(x) = \varphi(y) \iff \varphi(y^{-1}x) = e' \iff y^{-1}x \in \ker \varphi$。）

### 第一同构定理（群同态基本定理）：证同构的头号母机

**定理（第一同构定理 / 同态基本定理）**：设 $\varphi : G \to G'$ 是群同态，则 $\ker \varphi \trianglelefteq G$，且商群同构于同态像：

$$
G / \ker \varphi \cong \operatorname{Im} \varphi.
$$

特别地，若 $\varphi$ 是**满同态**，则 $G / \ker \varphi \cong G'$。

**一步看透诱导映射 $\bar{\varphi}$**：定义 $\bar{\varphi} : G / K \to \operatorname{Im} \varphi,\ gK \mapsto \varphi(g)$（其中 $K = \ker \varphi$）。把良定义和单射压进同一条双向箭头里：

$$
g_1 K = g_2 K \iff g_2^{-1} g_1 \in \ker \varphi \iff \varphi(g_2^{-1} g_1) = e' \iff \varphi(g_1) = \varphi(g_2) !
$$

从左往右读是**映射良定义**（同一陪集算出同一个像），从右往左读是**映射单射**（不同陪集算出不同像），再加上满射到 $\operatorname{Im} \varphi$ 与保运算 $\bar{\varphi}(g_1 K \cdot g_2 K) = \varphi(g_1 g_2) = \varphi(g_1)\varphi(g_2)$，同构水到渠成！

考场上凡是看到“证明某个商群 $G / N$ 同构于一个熟悉的目标群 $H$”，**千万不要直接去凑陪集的映射（免得还要自己证良定义！）**，一律走“同态基本定理四步套路”：

1. **造映射**：直接从原群 $G$ 出发构造自然映射 $\varphi : G \to H$；
2. **验同态**：验证 $\varphi(xy) = \varphi(x)\varphi(y)$；
3. **验满射**：对任意 $h \in H$ 指出一个原像 $g \in G$ 使 $\varphi(g) = h$；
4. **算核收官**：算出 $\ker \varphi$ 恰好等于题面分母上的 $N$，甩出一句“由群同态基本定理立得 $G / N \cong H$”！

看三个经典一击必杀实例：

- **行列式商群**：造 $\det : GL_n(F) \to F^*$。由 $\det(AB)=\det A \det B$ 知为同态；对任意 $c \in F^*$，对角阵 $\operatorname{diag}(c, 1, \dots, 1)$ 满足行列式为 $c$ 故满射；核 $\ker \det = \{A : \det A = 1\} = SL_n(F)$。立得 **$GL_n(F) / SL_n(F) \cong F^*$**！
- **实数绕圆周**：造 $\varphi : (\mathbb{R}, +) \to (S^1, \cdot),\ t \mapsto e^{2\pi i t}$。因 $e^{2\pi i (t+s)} = e^{2\pi i t} e^{2\pi i s}$ 为满同态，且 $e^{2\pi i t} = 1 \iff t \in \mathbb{Z}$，核为 $\mathbb{Z}$。立得 **$\mathbb{R} / \mathbb{Z} \cong S^1$**！
- **内自同构群定理**：群 $G$ 到自身的全体同构在复合下构成**自同构群 $\operatorname{Aut}(G)$**。对每个 $a \in G$，共轭映射 $I_a : G \to G,\ x \mapsto a x a^{-1}$ 满足 $I_a(xy) = a x y a^{-1} = (a x a^{-1})(a y a^{-1}) = I_a(x) I_a(y)$ 且逆为 $I_{a^{-1}}$，称为**内自同构**，全体内自同构记作 $\operatorname{Inn}(G)$。现在造映射 $\Phi : G \to \operatorname{Aut}(G),\ a \mapsto I_a$：
  - 保运算：$I_{ab}(x) = (ab)x(ab)^{-1} = a(bxb^{-1})a^{-1} = (I_a \circ I_b)(x)$，故 $\Phi$ 是同态，像恰为 $\operatorname{Inn}(G)$；
  - 求核：$a \in \ker \Phi \iff I_a = \mathrm{id}_G \iff \forall x \in G,\ a x a^{-1} = x \iff ax = xa \iff a \in Z(G)$！
  由同态基本定理一行证出核心公式：**$G / Z(G) \cong \operatorname{Inn}(G) \trianglelefteq \operatorname{Aut}(G)$**！

### 第二、第三同构定理与子群对应格图

在第一同构定理之上，还有三条专门处理复杂商群化简与子群清点的结构定理（注意：国内石生明教材与国外教材对“第一/第二/第三”的编号偶有错位，考试时写出定理公式或具体条件最为稳妥）：

1. **第二同构定理（钻石 / 平行四边形同构定理）**：设 $H \le G$ 且 **$K \trianglelefteq G$**，则 $HK \le G$，$H \cap K \trianglelefteq H$，且：
   $$
   HK / K \cong H / (H \cap K).
   $$
   **怎么记、怎么证**？画一张菱形子群格（左图）：左边斜边是 $H$ 对交集 $H\cap K$ 取商，右边平行斜边是乘积 $HK$ 对 $K$ 取商，两条平行对边天然同构！证明只需套刚才的四步母机：造自然映射 $\psi : H \to HK / K,\ h \mapsto hK$——显然保乘法；因 $HK/K$ 中任一元 $(hk)K = h(kK) = hK = \psi(h)$ 故**满射**；核 $\ker \psi = \{h \in H : hK = K\} = \{h \in H : h \in K\} = H \cap K$，由第一同构定理一锤定音！
2. **第三同构定理（分式约分同构定理）**：设 $N \trianglelefteq G,\ K \trianglelefteq G$ 且 $N \subseteq K$，则 $K / N \trianglelefteq G / N$，且双层商可以像繁分式一样直接约掉公共分母 $N$：
   $$
   (G / N) / (K / N) \cong G / K.
   $$
   （证明：造映射 $G / N \to G / K,\ gN \mapsto gK$，由 $N \subseteq K$ 知良定义且满同态，核恰为 $\{gN : g \in K\} = K / N$。）
3. **对应定理（格同构定理）**：设 $N \trianglelefteq G$，自然投影为 $\pi : G \to G / N$。则**原群 $G$ 中包含 $N$ 的全体中间子群 $\{H : N \le H \le G\}$，与商群 $G / N$ 的全体子群之间存在保包含、保指数、保正规性的一一对应 $H \longleftrightarrow H / N$**（在 $N$ 下方的细枝末节全被压扁抹掉了，而 $N$ 上方的子群格原封不动搬到了商群里！）：

$$
\begin{aligned}
   &\text{【钻石同构格图】} &\qquad\qquad &\text{【对应定理格图】} \\
   &\qquad\quad HK &\qquad\qquad &\quad G \quad \longleftrightarrow \quad G/N \\
   &\quad \diagup \qquad \diagdown \trianglelefteq &\qquad\qquad &\quad \vert \qquad\qquad\qquad \vert \\
   H &\qquad\qquad\quad K &\qquad\qquad &\quad H \quad \longleftrightarrow \quad H/N \\
   &\trianglelefteq \diagdown \qquad \diagup &\qquad\qquad &\quad \vert \qquad\qquad\qquad \vert \\
   &\qquad H \cap K &\qquad\qquad &\quad N \quad \longleftrightarrow \quad \{\bar{e}\}
\end{aligned}
$$

**思考与小练 2（2022 秋期末真题第 5 题拓展）**：记 $\mathbb{C}^*$ 为非零复数乘法群，$\mathbb{R}^+$ 为正实数乘法群，$S^1 = \{z \in \mathbb{C} : \lvert z \rvert = 1\}$ 为复平面单位圆乘法群。

1. 判断下列映射 $f : \mathbb{C}^* \to \mathbb{R}^*$ 哪个是群同态：A. $f(z)=2\lvert z\rvert$；B. $f(z)=\frac{1}{\lvert z \rvert}$；C. $f(z)=1+\lvert z\rvert$；D. $f(z)=-1$；
2. 利用群同态基本定理证明两个优美的几何商群同构：$\mathbb{C}^* / S^1 \cong \mathbb{R}^+$ 以及 $\mathbb{C}^* / \mathbb{R}^+ \cong S^1$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第 1 问甚至不用算复杂乘积，先拿“群同态必保单位元 $f(1) = 1$”这一条照妖镜一照，瞬间就能毙掉三个错误选项！第 2 问复数极坐标分解 $z = r e^{i\theta}$ 本身就是把模长 $r \in \mathbb{R}^+$ 与方向角 $e^{i\theta} \in S^1$ 拆开，想留谁就把映射射向谁，另一个自然掉进核里！

**完整解答**：

1. **选择题秒判**：群同态必须把 $\mathbb{C}^*$ 的单位元 $1$ 映到 $\mathbb{R}^*$ 的单位元 $1$！检查 $z = 1$ 处的取值：
   - A：$f(1) = 2 \neq 1$（错）；C：$f(1) = 2 \neq 1$（错）；D：$f(1) = -1 \neq 1$（错）！
   - 核验 B：$f(z_1 z_2) = \frac{1}{\lvert z_1 z_2 \rvert} = \frac{1}{\lvert z_1 \rvert} \cdot \frac{1}{\lvert z_2 \rvert} = f(z_1) f(z_2)$，确为群同态，故选 **B**。
2. **证明两个商群同构**：
   - **证 $\mathbb{C}^* / S^1 \cong \mathbb{R}^+$**：构造取模映射 $\varphi_1 : \mathbb{C}^* \to \mathbb{R}^+,\ z \mapsto \lvert z \rvert$。
     ① 保运算：$\varphi_1(z_1 z_2) = \lvert z_1 z_2 \rvert = \lvert z_1 \rvert \lvert z_2 \rvert = \varphi_1(z_1)\varphi_1(z_2)$；
     ② 满射：对任意正实数 $r \in \mathbb{R}^+$，取实复数 $z = r \in \mathbb{C}^*$ 即有 $\varphi_1(r) = r$；
     ③ 求核：$\ker \varphi_1 = \{z \in \mathbb{C}^* : \lvert z \rvert = 1\} = S^1$。由群同态基本定理得 $\mathbb{C}^* / S^1 \cong \mathbb{R}^+$。
   - **证 $\mathbb{C}^* / \mathbb{R}^+ \cong S^1$**：构造单位化方向映射 $\varphi_2 : \mathbb{C}^* \to S^1,\ z \mapsto \frac{z}{\lvert z \rvert}$。
     ① 保运算：$\varphi_2(z_1 z_2) = \frac{z_1 z_2}{\lvert z_1 z_2 \rvert} = \frac{z_1}{\lvert z_1 \rvert} \cdot \frac{z_2}{\lvert z_2 \rvert} = \varphi_2(z_1)\varphi_2(z_2)$；
     ② 满射：对任意 $u \in S^1$（$\lvert u \rvert = 1$），$\varphi_2(u) = \frac{u}{1} = u$；
     ③ 求核：$z \in \ker \varphi_2 \iff \frac{z}{\lvert z \rvert} = 1 \iff z = \lvert z \rvert > 0 \iff z \in \mathbb{R}^+$，即 $\ker \varphi_2 = \mathbb{R}^+$。由群同态基本定理得 $\mathbb{C}^* / \mathbb{R}^+ \cong S^1$！（几何含义：把复平面挖掉原点后，沿着从原点出发的每条正射线 $\mathbb{R}^+$ 压成一个点，就得到单位圆周 $S^1$；反过来把每个同心圆压成一个点，就得到半径半轴 $\mathbb{R}^+$！）

**易错提醒**：做选择题筛“哪个是群同态”时，第一秒永远先代单位元查 $f(e) = e'$！十道题里有七道能在一秒钟内排除大半干扰项。

</details>

**思考与小练 3（第 3 次作业 §8 第 8 题经典分类）**：试完整证明 **$6$ 阶群在同构意义下只有两种**：循环群 $\mathbb{Z}_6$ 与非交换对称群 $S_3$（也就是说，$S_3$ 是全世界唯一的 $6$ 阶非交换群！）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：设 $\lvert G \rvert = 6 = 2 \times 3$。由 Cauchy / Sylow 定理，群里必有一个 $3$ 阶元 $a$ 和一个 $2$ 阶元 $b$。注意 $3$ 阶子群 $N = \langle a \rangle$ 的指数是 $\frac{6}{3} = 2$，**指数为 $2$ 必正规**！这意味着 $b a b^{-1}$ 一定还落在 $\langle a \rangle = \{e, a, a^2\}$ 里——由于 $b a b^{-1}$ 与 $a$ 同为 $3$ 阶元，它总共只有 $a$ 或 $a^2$ 两种可能！一种给出 $\mathbb{Z}_6$，另一种直接锁死 $S_3$！

**完整解答**：

设 $\lvert G \rvert = 6$。由 Cauchy（或 Sylow 第一）定理，$G$ 中存在 $3$ 阶元 $a$（$a^3 = e$）和 $2$ 阶元 $b$（$b^2 = e$）。

记 $N = \langle a \rangle = \{e, a, a^2\}$，则 $\lvert N \rvert = 3$。由于 $b$ 的阶为 $2 \nmid 3$，必有 $b \notin N$。于是 $G$ 对 $N$ 的两个左陪集 $N$ 与 $bN$ 互不相交，合起来恰好给出 $G$ 的全部 $6$ 个互异元素：

$$
G = N \sqcup bN = \{e, a, a^2, b, ba, ba^2\}.
$$

要完全确定这 $6$ 个元素的乘法表，只差知道“当 $b$ 跨过 $a$ 挪到右边时，$ab$（或 $ba b^{-1}$）等于谁”。因为 $[G : N] = 2$，必有 **$N \trianglelefteq G$**，故共轭元 $b a b^{-1} \in N = \{e, a, a^2\}$。又共轭保持元素的阶不变，$o(b a b^{-1}) = o(a) = 3$，排除了 $e$，只剩两种可能：

1. **情形一：$b a b^{-1} = a$（即 $ba = ab$）**。此时 $a$ 与 $b$ 可交换，且 $\gcd(o(a), o(b)) = \gcd(3, 2) = 1$，故 $o(ab) = 6 = \lvert G \rvert$，$G = \langle ab \rangle \cong \mathbb{Z}_6$（循环群）。
2. **情形二：$b a b^{-1} = a^2 = a^{-1}$（即 $ba = a^2 b$）**。此时全部乘法规则被唯一锁死（如 $(ba)(ba) = b(ab)a = b(ba^2)a = b^2 a^3 = e$）。与此同时，在 $S_3$ 中取 $a' = (1\ 2\ 3)$（$3$ 阶）与 $b' = (1\ 2)$（$2$ 阶），算得 $(1\ 2)(1\ 2\ 3)(1\ 2)^{-1} = (2\ 1\ 3) = (1\ 3\ 2) = (a')^2$，满足一模一样的生成关系！定义双射 $\Phi : G \to S_3,\ a^i b^j \mapsto (a')^i (b')^j$（$0\le i\le 2,\ 0\le j\le 1$），由于两边把右边的 $a$ 翻到左边的扭转公式完全一致（$b^j a^i = a^{(-1)^j i} b^j$），$\Phi$ 严格保持乘法，故 $G \cong S_3$！

综上，$6$ 阶群必同构于 $\mathbb{Z}_6$ 或 $S_3$。（用完全一样的套路可以把 $3$ 换成任意奇素数 $p$，一举证出：**$2p$ 阶群同构意义下也永远只有两种——循环群 $\mathbb{Z}_{2p}$ 与正 $p$ 边形二面体群 $D_p$！**）

**易错提醒**：很多同学证到“若 $G$ 非交换，则生成关系跟 $S_3$ 一样”时，容易忘记说明为什么 $e, a, a^2, b, ba, ba^2$ 这 $6$ 个元素两两不同！一定要先点出 $b \notin N$ 使两个陪集 $N$ 与 $bN$ 不交且各含 $3$ 元，双射性才无懈可击。

</details>
