---
title: "第 2 讲：子群判定、生成子群与循环群结构"
description: "掌握子群一步判定法与有限子集封闭判据，搞清子群交并乘积的规律，并完整推导循环群同构分类定理与子群结构唯一性定理。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

在第 1 讲里，每次验证一个新集合是否成群，最头疼一步往往是结合律（$n$ 元运算表直接验结合律需要核查 $n^3$ 个三元组）。但在实际数学问题里，绝大多数群都不是悬空硬造出来的，而是从一个已知的大群里按某种性质筛出来的子集——比如从全体 $n$ 阶可逆矩阵群 $GL_n(F)$ 里筛出“行列式等于 $1$”的矩阵集合 $SL_n(F)$，或者从全体复数乘法群 $\mathbb{C}^*$ 里筛出“模长等于 $1$”的单位圆 $S^1$。

既然外面的大环境 $G$ 已经是群，结合律对 $G$ 中任意三个元素都天然成立，塞进子集 $H \subseteq G$ 里自然也白送了结合律！我们要解决的核心问题是：最少需要检查几个条件，就能断定子集 $H$ 沿用原群的运算自己也构成一个群？而由单个元素反复自乘“生出来”的最简单子群——循环群，内部又藏着怎样整齐划一的结构？

## 子群及其三大判定法

设 $(G, \cdot)$ 是一个群，$H$ 是 $G$ 的**非空**子集。如果 $H$ 对于 $G$ 原有的乘法运算也构成群，就称 $H$ 为 $G$ 的**子群**，记作 $H \le G$（若进一步 $H \neq G$，记作真子群 $H < G$）。任一群总有两个平凡子群：单位元子群 $\{e\}$ 与群自身 $G$。

请注意：**“沿用原群的同一个运算”**不能偷换！比如 $\mathbb{Q}^* \subset \mathbb{Q}$，虽然 $(\mathbb{Q}, +)$ 和 $(\mathbb{Q}^*, \cdot)$ 各自都是群，但运算从加法换成了乘法，因此 $\mathbb{Q}^*$ 绝不是 $(\mathbb{Q}, +)$ 的子群。

而且一旦 $H \le G$，由消去律立刻可知 $H$ 自己的单位元 $e_H$ 必定就是大群的单位元 $e_G$（因为在 $G$ 中由 $e_H e_H = e_H = e_H e_G$ 左消去 $e_H$ 即得 $e_H = e_G$），$a \in H$ 在 $H$ 中的逆元也必定就是它在大群里的逆元 $a^{-1}$。因此，验证 $H \le G$ 有三把越来越省力的尺子：

| 判据名称 | 适用前提 | 需要验证的条件 | 考场选用场景 |
| --- | --- | --- | --- |
| **两步判定法** | $H \subseteq G$ 非空 | ① $\forall a,b\in H,\ ab\in H$（封闭）；② $\forall a\in H,\ a^{-1}\in H$（求逆封闭） | 乘法与求逆拆开写更清爽时（如矩阵保正交 $A^T A=I$） |
| **一步判定法** | $H \subseteq G$ 非空 | $\forall a,b\in H,\ ab^{-1}\in H$（加法群记作 $a - b \in H$） | 抽象理论证明题（交集、中心、同态核、稳定子）首选 |
| **有限封闭判定法** | $H \subseteq G$ **非空且有限** | 仅需验 $\forall a,b\in H,\ ab\in H$ | 有限置换子集、有限群内的运算表子块 |

### 为什么一步判定法 $ab^{-1} \in H$ 一招制敌

初学者刚看到“只查 $ab^{-1} \in H$”时常觉得心里没底：既没查单位元在不在里面，也没查 $ab$ 在不在里面，真能配齐全部公理吗？我们花三行把它拆开看清：

1. **先抓单位元 $e \in H$**：因为 $H$ **非空**（这一步绝对不能漏写！空集对任何全称蕴含命题都空洞为真，但空集没有单位元不是群），至少能从 $H$ 里摸出一个元素 $x \in H$。在条件“$\forall a,b\in H \implies ab^{-1}\in H$”中令 $a = x, b = x$，立刻得到 $e = xx^{-1} \in H$！
2. **再抓逆元 $b^{-1} \in H$**：既然已经证出 $e \in H$，对任意 $b \in H$，在条件中令 $a = e$，立刻得到 $eb^{-1} = b^{-1} \in H$！
3. **最后补齐乘法封闭 $ab \in H$**：对任意 $a, b \in H$，由第 2 步已知 $b^{-1} \in H$。现在把 $a$ 和 $b^{-1}$ 当作条件里的两个输入元塞进去，得到 $a(b^{-1})^{-1} = ab \in H$！

结合律继承自 $G$，单位元、逆元、封闭性全齐了。以后考场上凡是证子群，固定写这三句话：**“① 因 $e \in H$，故 $H \neq \varnothing$；② 任取 $a,b \in H$，计算得 $ab^{-1} \in H$；③ 由子群判别法知 $H \le G$。”**

### 为什么有限非空子集只查乘法封闭就够了

设 $H$ 是有限非空子集且对乘法封闭。任取 $a \in H$，不停自乘得到无穷序列 $a, a^2, a^3, \dots$，由封闭性它们全挤在有限集 $H$ 里，必存在 $1 \le s < r$ 使得 $a^r = a^s$。在大群 $G$ 中消去得 $a^{r-s} = e$，令 $m = r - s \ge 1$，则 $e = a^m \in H$；再看 $m=1$ 时 $a=e$ 逆元就是 $e\in H$，$m\ge 2$ 时 $a^{m-1} \in H$ 且 $a \cdot a^{m-1} = a^m = e$，这说明逆元 $a^{-1} = a^{m-1}$ 自己就已经躺在 $H$ 的正整数次幂里了！

反观无限集，正整数集 $\mathbb{Z}^+ \subset (\mathbb{Z}, +)$ 非空且对加法封闭，但 $1+1+1+\cdots$ 永远绕不回 $0$ 和 $-1$，所以“有限”二字是这条捷径的生命线。

## 子群的交、并、链与乘积

当我们手里有不止一个子群时，用集合运算拼出来的新集合还是子群吗？这几条结论在 2022 春和 2022 秋连续两届期末大题里原题登场：

1. **任意族子群的交仍是子群**：设 $\{H_i\}_{i\in I}$ 是 $G$ 的一族子群（有限个或无穷多个都行），则 $\bigcap_{i\in I} H_i \le G$。因为每个 $H_i$ 都含 $e$，交集非空；任取 $a,b \in \bigcap H_i$，对每个 $i$ 都有 $a,b \in H_i \implies ab^{-1} \in H_i$，故 $ab^{-1} \in \bigcap H_i$。
2. **两个子群的并几乎从不是子群**：在 $(\mathbb{Z}, +)$ 中取偶数群 $2\mathbb{Z}$ 和 $3$ 的倍数群 $3\mathbb{Z}$，并集 $2\mathbb{Z} \cup 3\mathbb{Z}$ 里既有 $2$ 又有 $3$，但 $2 + 3 = 5$ 既不被 $2$ 整除也不被 $3$ 整除，一加就破功！事实上，**$H_1 \cup H_2 \le G \iff H_1 \subseteq H_2$ 或 $H_2 \subseteq H_1$**（反证：若互不包含，取 $a \in H_1 \setminus H_2$ 和 $b \in H_2 \setminus H_1$，乘积 $ab$ 若落在 $H_1$ 里左消 $a$ 会推出 $b \in H_1$ 矛盾；落在 $H_2$ 里右消 $b$ 会推出 $a \in H_2$ 矛盾！）。
3. **上升子群链的并却是子群（2022 春期末真题第三大题）**：如果一列子群满足单调递增包含关系 $H_1 \subseteq H_2 \subseteq \cdots \subseteq H_k \subseteq \cdots$，那么无穷并 $K = \bigcup_{i=1}^\infty H_i$ **是** $G$ 的子群！原因在于：任取 $a, b \in K$，必存在下标 $i, j$ 使 $a \in H_i, b \in H_j$；取 $m = \max(i,j)$，靠着链条包含性，$a$ 和 $b$ 可以同时装进同一个更大的子群 $H_m$ 里，从而 $ab^{-1} \in H_m \subseteq K$！
4. **两个子群的乘积何时成群（2022 秋期末真题第六大题）**：定义集合乘积 $HK = \{hk : h\in H,\ k\in K\}$。注意在非交换群里，$HK$ 一般**不是**子群（比如 $S_3$ 里两个 $2$ 阶子群相乘只有 $2\times 2=4$ 个元素，整除不了 $6$）。精确判据是：
   $$
   HK \le G \iff HK = KH.
   $$
   这里 $HK = KH$ 是**集合相等**，意思是任意 $h\in H, k\in K$，乘积 $kh$ 虽然未必等于 $hk$，但总能改写成某个 $h'k'$（$h'\in H, k'\in K$）的形式，从而让 $(h_1 k_1)(h_2 k_2)^{-1} = h_1 (k_1 k_2^{-1} h_2^{-1})$ 把 $K$ 元素顺利“挤”到右边合并！

### 生成子群 $\langle S \rangle$

如果随便给一个普通子集 $S \subseteq G$（它本身不是子群），怎么造一个“包含 $S$ 的最小子群”？我们有两种完全等价的视角：

- **自顶向下（外部取交）**：把 $G$ 里所有包含 $S$ 的子群全找出来取交集（至少大群 $G$ 本身包含 $S$，族非空）：
  $$
  \langle S \rangle = \bigcap_{S \subseteq H \le G} H.
  $$
  它是包含 $S$ 的子群，而且任何包含 $S$ 的子群都参与了这次取交，因此它必定是包含 $S$ 的**最小**子群，称为由 $S$ **生成的子群**。
- **自底向上（内部拼词）**：既然子群必须包含 $S$ 中元素及其逆元，还要对连乘封闭，那么当 $S \neq \varnothing$ 时，把 $S$ 中元素及其逆元做任意有限次连乘拼出来的全体“单词”，恰好就已经封闭成群了：
  $$
  \langle S \rangle = \left\{ s_1^{\varepsilon_1} s_2^{\varepsilon_2} \cdots s_m^{\varepsilon_m} : m \ge 0,\ s_i \in S,\ \varepsilon_i \in \{1, -1\} \right\}
  $$
  （约定 $m=0$ 空乘积为单位元 $e$；若 $S = \varnothing$，则 $\langle \varnothing \rangle = \{e\}$）。做证明题判包含关系 $\langle S \rangle \subseteq K$ 用自顶向下视角秒证（只需看 $S \subseteq K$）；算具体元素长什么样则用自底向上视角拼积。

**思考与小练 1**：在 $2$ 阶实可逆矩阵群 $G = GL_2(\mathbb{R})$ 中，考察上三角可逆矩阵子集 $H = \left\{\begin{pmatrix} a & b \\ 0 & d \end{pmatrix} : a, b, d \in \mathbb{R},\ ad \neq 0\right\}$，以及元素全为整数的可逆矩阵子集 $K = \left\{A \in GL_2(\mathbb{R}) : A \text{ 的元素全为整数}\right\}$。请分别判断 $H$ 和 $K$ 是否为 $GL_2(\mathbb{R})$ 的子群。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：在无限群里判断子群，除了封闭性，真正的试金石永远是**求逆之后还能不能留在集合里**！$2\times 2$ 矩阵求逆分母上会出现行列式 $\det A$，盯紧这个分母是否破坏元素限制。

**完整解答**：

1. **$H$ 是 $GL_2(\mathbb{R})$ 的子群**。
   - 非空性：单位矩阵 $I = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$ 满足 $1\times 1 = 1 \neq 0$，故 $I \in H$，$H \neq \varnothing$。
   - 一步法验证：任取 $A = \begin{pmatrix} a_1 & b_1 \\ 0 & d_1 \end{pmatrix}, B = \begin{pmatrix} a_2 & b_2 \\ 0 & d_2 \end{pmatrix} \in H$（$a_1 d_1 \neq 0, a_2 d_2 \neq 0$）。先算 $B^{-1}$：
     $$
     B^{-1} = \frac{1}{a_2 d_2} \begin{pmatrix} d_2 & -b_2 \\ 0 & a_2 \end{pmatrix} = \begin{pmatrix} a_2^{-1} & -b_2 a_2^{-1} d_2^{-1} \\ 0 & d_2^{-1} \end{pmatrix}.
     $$
     再算乘积：
     $$
     AB^{-1} = \begin{pmatrix} a_1 a_2^{-1} & -a_1 b_2 a_2^{-1} d_2^{-1} + b_1 d_2^{-1} \\ 0 & d_1 d_2^{-1} \end{pmatrix}.
     $$
     左下角仍为 $0$，且对角元之积 $(a_1 a_2^{-1})(d_1 d_2^{-1}) \neq 0$，故 $AB^{-1} \in H$，从而 $H \le GL_2(\mathbb{R})$。
2. **$K$ 不是 $GL_2(\mathbb{R})$ 的子群**！
   - 虽然 $I \in K$ 且两个整矩阵相乘仍是整矩阵（乘法封闭），但求逆不封闭！取反例 $A = \begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix} \in K$（$\det A = 2 \neq 0$），其在 $GL_2(\mathbb{R})$ 中的逆元为：
     $$
     A^{-1} = \begin{pmatrix} 1/2 & 0 \\ 0 & 1 \end{pmatrix} \notin K.
     $$
   - 顺带一提：如果要把整矩阵修补成子群，必须把行列式锁死在整数环的可逆元 $\pm 1$ 上，即 $GL_2(\mathbb{Z}) = \{A \in M_2(\mathbb{Z}) : \det A = \pm 1\}$，此时伴随矩阵除以 $\pm 1$ 依然全是整数，才构成真正的子群！

**易错提醒**：这道题再次印证了“无限非空子集仅对乘法封闭推不出子群”——$K$ 在 $GL_2(\mathbb{R})$ 中就是乘法封闭却缺逆元的活生生的子幺半群反例。

</details>

## 循环群的同构完全分类

当生成集 $S = \{a\}$ 只含孤零零一个元素时，生成的子群变成最简单的幂集合：

$$
\langle a \rangle = \{a^k : k \in \mathbb{Z}\} = \{\dots, a^{-2}, a^{-1}, e, a, a^2, \dots\}.
$$

如果整个群 $G$ 能由某一个元素 $a \in G$ 独自生成，即 $G = \langle a \rangle$，就称 $G$ 为**循环群**，$a$ 称为 $G$ 的一个**生成元**。由于 $a^r a^s = a^{r+s} = a^s a^r$，**一切循环群都是交换群**。

我们在几何、数论、复分析里见过五花八门的循环群：整数加法群 $(\mathbb{Z}, +)$、模 $n$ 剩余类加法群 $(\mathbb{Z}_n, +)$、复平面上的 $n$ 次单位根乘法群 $U_n = \{e^{2k\pi i / n} : 0 \le k \le n-1\}$、正 $n$ 边形绕中心的旋转群 $C_n$。但在抽象代数眼里，什么叫两个群 $(G, \cdot)$ 与 $(G', \ast)$ “长相完全一样，只是给元素换了艺名”？那就是存在一个**双射** $\varphi : G \to G'$，同时保持运算不变：

$$
\varphi(xy) = \varphi(x) \ast \varphi(y), \qquad \forall x, y \in G.
$$

这样的映射称为**群同构**，记作 $G \cong G'$（若不要求双射只要求保运算，就叫**群同态**）。同构把循环群的底牌扒得干干净净——天下所有循环群，按元素个数其实只有两副面孔：

**定理（循环群完全分类定理）**：设 $G = \langle a \rangle$ 是循环群。

1. 若 $o(a) = \infty$（**无限循环群**），则 $G \cong (\mathbb{Z}, +)$，且全群恰有 $2$ 个生成元：$a$ 与 $a^{-1}$；
2. 若 $o(a) = n < \infty$（**$n$ 阶有限循环群**），则 $\lvert G \rvert = o(a) = n$，元素恰为两两互异的 $\{e, a, a^2, \dots, a^{n-1}\}$，$G \cong (\mathbb{Z}_n, +)$，且 $a^k$ 是 $G$ 的生成元当且仅当 $\gcd(n, k) = 1$，故全群恰有欧拉函数 $\varphi(n)$ 个生成元！

**直觉与证明**：考虑指数映射 $\pi : \mathbb{Z} \to G,\ k \mapsto a^k$。由指数律 $a^{k+l} = a^k a^l$，$\pi$ 永远是满同态。

- 当 $o(a) = \infty$ 时，没有任何正整数幂等于 $e$，所以若 $a^k = a^l$（$k \neq l$），不妨设 $k > l$，则 $a^{k-l} = e$ 矛盾！因此不同整数给出完全不同的幂，$\pi : \mathbb{Z} \to G$ 本身就是双射同构！要使 $\langle a^k \rangle = G$，必须存在 $m \in \mathbb{Z}$ 使 $(a^k)^m = a^{km} = a^1$，由单射性得 $km = 1$，整数解只有 $k = \pm 1$。
- 当 $o(a) = n$ 时，对任意 $a^m \in G$，做带余除法 $m = qn + r$（$0 \le r < n$），便有 $a^m = (a^n)^q a^r = a^r$，所以 $G$ 中元素全部落在 $\{e, a, a^2, \dots, a^{n-1}\}$ 里；同时若 $0 \le s < r < n$ 且 $a^r = a^s$，则 $a^{r-s} = e$ 且 $0 < r-s < n$，与 $n$ 的最小性矛盾！故这 $n$ 个元素两两不同，$\lvert \langle a \rangle \rvert = o(a) = n$（由此顺手证出了一个极重要的等式：**元素 $a$ 的阶永远等于它生成的循环子群的元素个数 $\lvert \langle a \rangle \rvert$**！）。定义映射 $\bar{\pi} : \mathbb{Z}_n \to G,\ [r] \mapsto a^r$，由第 1 讲 $a^r = a^s \iff n \mid (r-s) \iff [r]=[s]$ 知该映射良定义且为双射，又 $\bar{\pi}([r]+[s]) = a^{r+s} = a^r a^s$，故 $G \cong (\mathbb{Z}_n, +)$！最后，$a^k$ 能生成整个 $n$ 阶群 $G$，当且仅当 $\lvert \langle a^k \rangle \rvert = o(a^k) = n$；套用第 1 讲阶公式 $\frac{n}{\gcd(n,k)} = n \iff \gcd(n, k) = 1$，在 $0 \le k \le n-1$ 中满足与 $n$ 互素的 $k$ 恰有 $\varphi(n)$ 个！

## 循环群的子群结构定理

一般有限群的子群长什么样非常难算（第 4 讲我们会看到，$12$ 阶群 $A_4$ 甚至根本没有 $6$ 阶子群），唯独循环群的子群乖巧到了极致：**不仅每个子群自己仍是循环群，而且每个整除群阶的因子恰对应唯一一个子群！**

**定理（循环群子群结构定理）**：

1. 循环群 $G = \langle a \rangle$ 的任意子群 $H$ 必为循环群（无限循环群的非平凡子群全形如 $\langle a^s \rangle$，$s > 0$，均同构于 $\mathbb{Z}$）；
2. 若 $G = \langle a \rangle$ 是 $n$ 阶有限循环群，则 $G$ 的每个子群的阶都整除 $n$；反过来，**对 $n$ 的每一个正因子 $d \mid n$，$G$ 中存在且仅存在唯一一个 $d$ 阶子群**，它就是：
   $$
   H_d = \left\langle a^{n/d} \right\rangle = \left\{e, a^{n/d}, a^{2n/d}, \dots, a^{(d-1)n/d}\right\}.
   $$

**证明最核心的两座桥**：

- **桥一（为什么子群一定循环：抓最小正幂作带余除法）**：设 $H \le \langle a \rangle$。若 $H = \{e\} = \langle e \rangle$ 显然循环。若 $H \neq \{e\}$，必有某个非零整数 $m$ 使 $a^m \in H$；由于逆元 $a^{-m} = (a^m)^{-1}$ 也在 $H$ 中，$m$ 和 $-m$ 里总有一个是正整数，所以集合 $P = \{k \in \mathbb{Z}^+ : a^k \in H\}$ 非空。由正整数良序原理，取 $P$ 中**最小的正整数 $s$**，则 $a^s \in H \implies \langle a^s \rangle \subseteq H$。反过来任取 $a^t \in H$，用 $s$ 做带余除法 $t = qs + r$（$0 \le r < s$），则：
  $$
  a^r = a^t \cdot (a^s)^{-q} \in H.
  $$
  因为 $s$ 是使正幂落入 $H$ 的最小正整数，而 $0 \le r < s$，若 $r > 0$ 就撞破了 $s$ 的最小性！故必有 $r = 0$，即 $a^t = (a^s)^q \in \langle a^s \rangle$，证得 $H = \langle a^s \rangle$！
- **桥二（为什么每个正因子 $d \mid n$ 的子群唯一）**：在 $o(a) = n$ 时，对任意 $d \mid n$，先看存在性：令 $H_d = \langle a^{n/d} \rangle$，由幂的阶公式：
  $$
  \lvert H_d \rvert = o\left(a^{n/d}\right) = \frac{n}{\gcd(n, n/d)} = \frac{n}{n/d} = d,
  $$
  确实是一个 $d$ 阶子群。再看**唯一性**：假设 $K$ 也是 $G$ 的一个 $d$ 阶子群。由桥一知 $K = \langle a^s \rangle$，其中 $s$ 是使 $a^s \in K$ 的最小正整数。因为 $a^n = e \in K$，按桥一末尾同样的带余除法可知必有 **$s \mid n$**！既然 $s \mid n$，那么 $\gcd(n, s) = s$，于是 $K$ 的阶为：
  $$
  d = \lvert K \rvert = o(a^s) = \frac{n}{\gcd(n, s)} = \frac{n}{s} \implies s = \frac{n}{d}.
  $$
  这就把 $s$ 死死钉在了唯一的数值 $n/d$ 上，因此 $K = \langle a^{n/d} \rangle = H_d$！

### 具体手算示范：$12$ 阶循环群 $G = \langle a \rangle$ 的全套解剖图

考试遇到循环群计算题，千万要分清题目问的是**“$d$ 阶子群有几个”**（答案永远是 $1$ 个！）还是**“$d$ 阶元素有几个”**（答案是 $\varphi(d)$ 个！因为任何一个 $d$ 阶元 $x$ 生成的子群 $\langle x \rangle$ 就是唯一的那个 $d$ 阶子群 $H_d$，所以全群所有的 $d$ 阶元一个不落地全住在这唯一的 $H_d$ 里，恰是 $H_d$ 的 $\varphi(d)$ 个生成元！）。我们把 $\lvert G \rvert = 12$ 的全部子群和各阶元素彻底列出来：

| 正因子 $d \mid 12$ | 唯一的 $d$ 阶子群 $H_d = \langle a^{12/d} \rangle$ | 子群内的全部元素 | 该子群内的 $d$ 阶元（即 $H_d$ 的生成元） | $d$ 阶元个数 $\varphi(d)$ |
| --- | --- | --- | --- | --- |
| $d = 1$ | $\langle a^{12} \rangle = \langle e \rangle$ | $\{e\}$ | $e$ | $\varphi(1) = 1$ |
| $d = 2$ | $\langle a^6 \rangle$ | $\{e, a^6\}$ | $a^6$ | $\varphi(2) = 1$ |
| $d = 3$ | $\langle a^4 \rangle$ | $\{e, a^4, a^8\}$ | $a^4, a^8$ | $\varphi(3) = 2$ |
| $d = 4$ | $\langle a^3 \rangle$ | $\{e, a^3, a^6, a^9\}$ | $a^3, a^9$ | $\varphi(4) = 2$ |
| $d = 6$ | $\langle a^2 \rangle$ | $\{e, a^2, a^4, a^6, a^8, a^{10}\}$ | $a^2, a^{10}$ | $\varphi(6) = 2$ |
| $d = 12$ | $\langle a^1 \rangle = G$ | 全部 $12$ 个元素 | $a, a^5, a^7, a^{11}$ | $\varphi(12) = 4$ |

把最后一列的数字加起来：$1 + 1 + 2 + 2 + 2 + 4 = 12$！因为群里每个元素都恰属于某一个确定的阶 $d \mid n$，这一列相加直接用群论一眼证出了初等数论里的著名恒等式：

$$
\sum_{d \mid n} \varphi(d) = n.
$$

同时还要注意子群之间的**包含格规律**：在 $n$ 阶循环群中，子群 $H_{d_1}$ 包含于 $H_{d_2}$ 当且仅当阶数整除 $d_1 \mid d_2$（等价于指数反向整除 $\frac{n}{d_2} \mid \frac{n}{d_1}$）：

$$
\begin{aligned}
              &\qquad \langle a \rangle \ (12\text{阶}) \\
       &\quad \diagup \qquad\qquad \diagdown \\
  \langle a^2 \rangle &\ (6\text{阶}) \qquad \langle a^3 \rangle \ (4\text{阶}) \\
  \diagup \quad &\quad \diagdown \qquad\qquad \diagup \\
\langle a^4 \rangle \ (3\text{阶}) &\qquad \langle a^6 \rangle \ (2\text{阶}) \\
       &\quad \diagdown \qquad\qquad \diagup \\
              &\qquad \ \{e\} \ (1\text{阶})
\end{aligned}
$$

对于一般的整数 $m$，子群 $\langle a^m \rangle$ 到底等于哪一个标准子群？直接算它的阶：$o(a^m) = \frac{n}{\gcd(n,m)}$，设 $d_0 = \gcd(n,m)$，那它的阶就是 $n/d_0$，由唯一性立刻推出作业高频公式：**$\langle a^m \rangle = \langle a^{\gcd(n,m)} \rangle$**！

### 群的指数 $\exp(G)$ 与有限交换群循环判据

王宝山课件第一章 §7 还专门引入了一个刻画有限群“步调上限”的量：使有限群 $G$ 中**全体元素**都满足 $x^t = e$ 的最小正整数 $t$，称为群 $G$ 的**指数**（exponent），记作 $\exp(G)$（即全体元素阶的最小公倍数）。

在**有限交换群** $G$ 中，利用第 1 讲小练 3 的素数幂提纯拼积技巧，总能找到一个最高阶元素 $g \in G$，使得所有其他元素的阶都整除 $o(g)$，即 **$\exp(G) = \max_{x\in G} o(x)$**。由此立刻得到判断一个有限交换群是不是循环群的锋利标尺：

$$
\text{有限交换群 } G \text{ 是循环群} \iff \exp(G) = \lvert G \rvert.
$$

例如乘积群 $\mathbb{Z}_2 \times \mathbb{Z}_2 = \{(0,0), (1,0), (0,1), (1,1)\}$ 有 $4$ 个元素，但每个元素自加 $2$ 次都归零，$\exp(\mathbb{Z}_2 \times \mathbb{Z}_2) = 2 < 4$，故不是循环群；而 $\mathbb{Z}_2 \times \mathbb{Z}_3$ 中元素 $(1,1)$ 的阶为 $\operatorname{lcm}(2,3) = 6 = \lvert \mathbb{Z}_2 \times \mathbb{Z}_3 \rvert$，立刻断定 $\mathbb{Z}_2 \times \mathbb{Z}_3 \cong \mathbb{Z}_6$ 是 $6$ 阶循环群！这条定理还将在第 12 讲用来三行证明“有限域的乘法群必为循环群”。

**思考与小练 2**：设 $G = \langle a \rangle$ 是一个 $30$ 阶循环群。

1. 求出 $G$ 的生成元个数，以及子群 $\langle a^{18} \rangle$ 与 $\langle a^{20} \rangle$ 的阶和它们的交集 $\langle a^{18} \rangle \cap \langle a^{20} \rangle$；
2. 证明课后作业经典题：若 $G$ 是 $n$ 阶循环群且正整数 $m \mid n$，则方程 $x^m = e$ 在 $G$ 中恰有 $m$ 个解。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第 1 问套用公式 $\langle a^k \rangle = \langle a^{\gcd(n,k)} \rangle$ 先化为标准生成元，再利用子群唯一性，两个子群的交仍是子群，其阶必为两子群阶的最大公因子！第 2 问将 $x = a^k$ 代入 $x^m = e$ 转化为整除同余条件，或者直接找唯一的 $m$ 阶子群。

**完整解答**：

1. **生成元与子群交集**：
   - 分解 $30 = 2 \times 3 \times 5$，生成元个数为 $\varphi(30) = 30 \times (1 - \frac{1}{2})(1 - \frac{1}{3})(1 - \frac{1}{5}) = 8$ 个（即 $a^1, a^7, a^{11}, a^{13}, a^{17}, a^{19}, a^{23}, a^{29}$）。
   - 因为 $\gcd(30, 18) = 6$，故 $\langle a^{18} \rangle = \langle a^6 \rangle$，其阶为 $\frac{30}{6} = 5$；因为 $\gcd(30, 20) = 10$，故 $\langle a^{20} \rangle = \langle a^{10} \rangle$，其阶为 $\frac{30}{10} = 3$。
   - 交集 $K = \langle a^6 \rangle \cap \langle a^{10} \rangle$ 既是 $5$ 阶群的子群又是 $3$ 阶群的子群，由子群结构定理知 $\lvert K \rvert \mid 5$ 且 $\lvert K \rvert \mid 3$，故 $\lvert K \rvert \mid \gcd(5, 3) = 1$，因此 $\langle a^{18} \rangle \cap \langle a^{20} \rangle = \{e\}$（推广：当 $d_1 \mid n, d_2 \mid n$ 时，$d_1$ 阶子群与 $d_2$ 阶子群的交恰为唯一的 $\gcd(d_1, d_2)$ 阶子群 $\langle a^{n/\gcd(d_1,d_2)} \rangle = \langle a^{\operatorname{lcm}(n/d_1, n/d_2)} \rangle$）。
2. **方程 $x^m = e$ 的解数证明**：设 $G = \langle a \rangle,\ o(a) = n$，且 $m \mid n$。由循环群子群结构定理，$G$ 中存在唯一一个 $m$ 阶子群 $H_m = \langle a^{n/m} \rangle$。
   - 一方面，对任意 $x = a^{k(n/m)} \in H_m$，有 $x^m = a^{kn} = (a^n)^k = e$，所以 $H_m$ 的全部 $m$ 个元素都是方程 $x^m = e$ 的解；
   - 另一方面，若 $x \in G$ 满足 $x^m = e$，则 $d = o(x) \mid m$，且因 $x \in G$ 亦有 $d \mid n$。于是 $\langle x \rangle$ 是 $G$ 的 $d$ 阶子群，必等于唯一的 $d$ 阶子群 $H_d$；而由 $d \mid m$ 知 $H_d \subseteq H_m$，故 $x \in H_m$！
   综上，方程 $x^m = e$ 在 $G$ 中的解集**恰好就是唯一的 $m$ 阶子群 $H_m$**，因此恰有 $m$ 个解。

**易错提醒**：“$x^m = e$ 恰有 $m$ 个解”只在**循环群**（且 $m \mid n$）里铁板钉钉！换到非循环群里就会爆增，例如 $4$ 阶非循环群 $V_4 = \mathbb{Z}_2 \times \mathbb{Z}_2$ 中，$m = 2 \mid 4$，方程 $x^2 = e$ 居然有全部 $4$ 个解！反过来，如果一个 $n$ 阶群对每个 $m \mid n$ 都满足“$x^m = e$ 至多有 $m$ 个解”，可以证明它必定是循环群。

</details>

**思考与小练 3**：设数论中的模 $n$ 既约剩余系乘法群为 $\mathbb{Z}_n^* = \{[k] \in \mathbb{Z}_n : \gcd(k, n) = 1\}$（运算为模 $n$ 乘法，阶为 $\varphi(n)$）。请分别判断 $\mathbb{Z}_9^*$ 和 $\mathbb{Z}_8^*$ 是否为循环群；若是循环群，找出它的全部生成元。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先把集合里的所有互素剩余类列出来数清群阶 $\varphi(n)$，再逐个算元素的乘法阶（即幂模 $n$ 何时首次余 $1$）。只要逮到一个阶等于群阶的元素，它就是循环群，剩下的生成元直接用它取互素次幂一网打尽，不用再一个个硬算！

**完整解答**：

1. **判断 $\mathbb{Z}_9^*$**：与 $9$ 互素的剩余类共有 $\varphi(9) = 6$ 个：
   $$
   \mathbb{Z}_9^* = \{[1], [2], [4], [5], [7], [8]\}.
   $$
   试算元素 $[2]$ 的幂（模 $9$）：
   $$
   [2]^1 = [2], \quad [2]^2 = [4], \quad [2]^3 = [8], \quad [2]^4 = [7], \quad [2]^5 = [5], \quad [2]^6 = [1].
   $$
   因为 $o([2]) = 6 = \lvert \mathbb{Z}_9^* \rvert$，所以 **$\mathbb{Z}_9^*$ 是 $6$ 阶循环群**（$\mathbb{Z}_9^* \cong \mathbb{Z}_6$）！$6$ 阶循环群共有 $\varphi(6) = 2$ 个生成元，满足 $\gcd(6, k) = 1$ 的指数为 $k = 1, 5$，因此全部生成元就是 $[2]^1 = [2]$ 和 $[2]^5 = [5]$。
2. **判断 $\mathbb{Z}_8^*$**：与 $8$ 互素的奇数剩余类共有 $\varphi(8) = 4$ 个：
   $$
   \mathbb{Z}_8^* = \{[1], [3], [5], [7]\}.
   $$
   算每个非单位元的平方（模 $8$）：
   $$
   [3]^2 = [9] = [1], \qquad [5]^2 = [25] = [1], \qquad [7]^2 = [49] = [1].
   $$
   全群元素最高阶 $\exp(\mathbb{Z}_8^*) = 2 < 4 = \lvert \mathbb{Z}_8^* \rvert$，没有任何一个 $4$ 阶元素！因此 **$\mathbb{Z}_8^*$ 不是循环群**（它同构于 Klein 四元群 $\mathbb{Z}_2 \times \mathbb{Z}_2$）。

**易错提醒**：别把加法群 $(\mathbb{Z}_n, +)$ 和乘法群 $(\mathbb{Z}_n^*, \cdot)$ 混为一谈！$(\mathbb{Z}_n, +)$ 对**一切**正整数 $n$ 都是循环群（生成元 $[1]$）；而乘法群 $(\mathbb{Z}_n^*, \cdot)$（初等数论里叫“模 $n$ 原根存在定理”）只有当 $n = 1, 2, 4, p^k, 2p^k$（$p$ 为奇素数）时才是循环群，$n = 8, 12, 15, 16, \dots$ 时全是非循环交换群。

</details>

**思考与小练 4（2022 秋期末真题第六大题第 1 问）**：设 $H, K$ 是群 $G$ 的两个子群。试完整证明：$HK$ 是 $G$ 的子群当且仅当 $HK = KH$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：双向证明都要紧盯集合相等的定义（双向包含 $HK \subseteq KH$ 且 $KH \subseteq HK$）以及一步判定法 $(h_1 k_1)(h_2 k_2)^{-1} \in HK$。注意逆元反序律会把 $HK$ 里的元素天然翻转到 $KH$ 里去！

**完整解答**：

- **充分性（$HK = KH \implies HK \le G$）**：
  1. 非空性：因 $H, K \le G$，有 $e \in H, e \in K$，故 $e = ee \in HK$，$HK \neq \varnothing$。
  2. 一步法：任取 $x = h_1 k_1 \in HK,\ y = h_2 k_2 \in HK$（其中 $h_1, h_2 \in H,\ k_1, k_2 \in K$）。计算 $xy^{-1}$：
     $$
     xy^{-1} = (h_1 k_1)(h_2 k_2)^{-1} = h_1 k_1 k_2^{-1} h_2^{-1}.
     $$
     记 $k_3 = k_1 k_2^{-1} \in K$，而 $h_2^{-1} \in H$，故中间两项之积 $k_3 h_2^{-1} \in KH$。由条件 $KH = HK$，存在 $h_3 \in H, k_4 \in K$ 使得 $k_3 h_2^{-1} = h_3 k_4$。代回上式得：
     $$
     xy^{-1} = h_1 (h_3 k_4) = (h_1 h_3) k_4 \in HK.
     $$
     由子群一步判定法知 $HK \le G$。
- **必要性（$HK \le G \implies HK = KH$）**：
  1. 先证 $KH \subseteq HK$：任取 $kh \in KH$（$k \in K, h \in H$）。因为 $k = ek \in HK$ 且 $h = he \in HK$，而 $HK$ 是子群对乘法封闭，故两者的乘积 $kh = (ek)(he) \in HK$，即 $KH \subseteq HK$。
  2. 再证 $HK \subseteq KH$：任取 $x = hk \in HK$。因为 $HK$ 是子群，其逆元 $x^{-1}$ 也在 $HK$ 中！也就是说存在 $h_1 \in H, k_1 \in K$ 使得 $x^{-1} = h_1 k_1$。对等式两边再次求逆，得：
     $$
     hk = x = (x^{-1})^{-1} = (h_1 k_1)^{-1} = k_1^{-1} h_1^{-1} \in KH.
     $$
     这就证出了 $HK \subseteq KH$。双向包含合并即得 $HK = KH$。

**易错提醒**：在证必要性 $HK \subseteq KH$ 时，绝不能从 $(hk)^{-1} = k^{-1}h^{-1} \in HK$ 直接写“所以 $hk \in KH$”——$k^{-1}h^{-1} \in HK$ 说明的是 $KH$ 里的元素在 $HK$ 里，方向反了！正确做法是直接拿 $x \in HK$ 的逆元 $x^{-1} \in HK$ 写成 $h_1 k_1$，再倒过来求一次逆变成 $k_1^{-1}h_1^{-1} \in KH$。

</details>
