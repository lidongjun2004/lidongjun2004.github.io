---
title: "第 5 讲：群作用、轨道-稳定子定理与类方程"
description: "统一矩阵变换、对称多项式与共轭的群作用语言，推导轨道-稳定子双射公式与群的类方程，并一行证出有限 p-群中心非平凡及 p^2 阶群必交换。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

翻开王宝山老师的课件，你会发现一个和其他教材不太一样的编排：课件在讲完子群与同态之后，没有急着讲商群，而是花了整整两节把**群在集合上的作用**摆在正中央——线性代数里的矩阵行初等变换、等价变换、相似变换、合同变换，多元多项式的变量重排，甚至上一讲的陪集分解与 Cayley 定理，全被收进了同一个框架里。

为什么群作用有这么大的统摄力？因为孤立地盯着群 $G$ 内部的乘法表，往往看不出元素的几何分工；一旦让群元 $g \in G$ 去“推着”某个外部集合（或群自身）里的对象 $x \in X$ 跑起来，“从 $x$ 能跑到多少个不同位置”（轨道）与“有多少个群元推不动 $x$”（稳定子）之间就会产生严格的乘积守恒。几乎所有高难度的有限群存在性与计数证明，都是靠这条守恒律破局的。

## 群作用的两套等价语言

设 $G$ 是一个群，$X$ 是一个非空集合。所谓群 $G$ 在集合 $X$ 上的一个（左）**群作用**，是一个映射

$$
\cdot : G \times X \longrightarrow X, \qquad (g, x) \longmapsto g \cdot x,
$$

满足以下两条基本公理：

1. **单位元保持原位**：对任意 $x \in X$，恒有 $e \cdot x = x$；
2. **复合相容律**：对任意 $g, h \in G$ 与 $x \in X$，恒有 $(gh) \cdot x = g \cdot (h \cdot x)$。

这两条公理究竟在干什么？我们固定一个群元 $g \in G$，观察单参数映射 $\rho_g : X \to X,\ x \mapsto g \cdot x$。由公理 2 和公理 1：

$$
(\rho_{g^{-1}} \circ \rho_g)(x) = g^{-1} \cdot (g \cdot x) = (g^{-1}g) \cdot x = e \cdot x = x,
$$

同理 $(\rho_g \circ \rho_{g^{-1}})(x) = x$！这说明每一个群元 $g$ 在集合 $X$ 上掀起的重排 $\rho_g$ **必然是 $X$ 上的双射**（即 $\rho_g \in S_X$），而且由 $(gh) \cdot x = g \cdot (h \cdot x)$ 直接读出 $\rho_{gh} = \rho_g \circ \rho_h$！

反过来，只要给你一个从群 $G$ 到全变换群 $S_X$ 的**群同态** $\rho : G \to S_X$，令 $g \cdot x := \rho(g)(x)$，两条作用公理自动满足。因此，**“给定 $G$ 在 $X$ 上的一个群作用”与“给定一个群同态 $\rho : G \to S_X$（称为群的置换表示）”完全是一回事！**

### 为什么右乘矩阵时非要加个逆号写成 $AC^{-1}$

王宝山课件第一章 §4 列举了可逆矩阵群 $G = GL_n(\mathbb{C})$ 作用在全体方阵集 $X = M_n(\mathbb{C})$（或对称矩阵集）上的五种经典方式，其中藏着一个极易踩坑的细节：

- **左乘（行初等变换）**：$C \cdot A = CA$。验证相容律：$C_2 \cdot (C_1 \cdot A) = C_2(C_1 A) = (C_2 C_1)A = (C_2 C_1) \cdot A$，顺序严丝合缝，是群作用，同一轨道代表行等价矩阵。
- **直接右乘 $C \ast A = AC$ 为什么翻车**？算两步试试：$C_2 \ast (C_1 \ast A) = (AC_1)C_2 = A(C_1 C_2)$，而 $(C_2 C_1) \ast A = A(C_2 C_1)$！矩阵乘法不交换，$C_1 C_2 \neq C_2 C_1$，相容律直接泡汤！
- **怎样修补右乘？添逆元反序**！利用穿脱鞋袜律 $(C_2 C_1)^{-1} = C_1^{-1} C_2^{-1}$，改定义为 **$C \cdot A = A C^{-1}$**，再验：
  $$
  C_2 \cdot (C_1 \cdot A) = (A C_1^{-1}) C_2^{-1} = A(C_1^{-1} C_2^{-1}) = A(C_2 C_1)^{-1} = (C_2 C_1) \cdot A !
  $$
  这正是为什么**矩阵相似作用**写成 $C \cdot A = C A C^{-1}$，**矩阵合同作用**（在对称阵上）写成 $C \cdot A = C A C^T$（因为转置 $(C_2 C_1)^T = C_1^T C_2^T$ 同样自动反转乘法次序！），以及直积群 $GL_n \times GL_n$ 作相抵变换时要写成 $(P_1, P_2) \cdot A = P_1 A P_2^{-1}$ 的根本代数原因！

### 刻画群作用性质的四个常用词

做题时常碰到四个描述作用松紧程度的术语，拿正方形对称群 $D_4$（阶为 $8$）同时作用在“$4$ 个顶点集 $V$”和“$2$ 条对角线集 $L = \{l_1, l_2\}$”上一对比就再也不会混：

| 术语 | 精确定义 | 在同态 $\rho:G\to S_X$ 下的含义 | $D_4$ 实例对照 |
| --- | --- | --- | --- |
| **传递**（Transitive） | $\forall x, y \in X,\ \exists g \in G$ 使 $g \cdot x = y$ | 整个集合 $X$ 合并成唯一一条轨道 | 对顶点集 $V$ 和对角线集 $L$ **都是传递的** |
| **忠实**（Faithful） | 若 $\forall x \in X$ 均有 $g \cdot x = x$，必有 $g = e$ | 同态核 $\ker \rho = \{e\}$（$G$ 单射嵌入 $S_X$） | 对顶点集 $V$ **忠实**；对对角线集 $L$ **不忠实**（转 $180^\circ$ 同时固定两条对角线，却不是 $e$！） |
| **自由**（Free） | 若**存在某个** $x \in X$ 使 $g \cdot x = x$，必有 $g = e$ | 除单位元外，任何群元都没有不动点 | 对 $V$ **不自由**（沿对角线 $l_1$ 的反射固定了 $l_1$ 上的 $2$ 个顶点！） |
| **正则**（Regular） | 既传递又自由（$\forall x,y,\ \exists! g$ 使 $g\cdot x=y$） | $\lvert G \rvert = \lvert X \rvert$，如群在自身上的左乘作用 | $D_4$ 在自身上的左乘是正则作用 |

## 轨道-稳定子定理：群作用的定量心脏

给定群 $G$ 在集合 $X$ 上的作用，任取一个点 $x \in X$，自然长出两个核心集合——一个住在集合 $X$ 里，一个住在群 $G$ 里：

- **过 $x$ 的轨道（Orbit）**：从 $x$ 出发被全体群元搬运能到达的所有位置（课件亦记作 $O_x$ 或 $Gx$）：
  $$
  \operatorname{Orb}(x) = O_x = \{g \cdot x : g \in G\} \subseteq X.
  $$
- **$x$ 的稳定子（Stabilizer）**：把 $x$ 牢牢钉在原地不动的全体群元（课件亦记作 $G_x$ 或 $\operatorname{Stab}_G(x)$）：
  $$
  \operatorname{Stab}(x) = G_x = \{g \in G : g \cdot x = x\} \le G.
  $$

先确认两件基础事实：第一，因为 $x \sim y \iff \exists g \in G,\ y = g \cdot x$ 是 $X$ 上的等价关系（自反用 $e$，对称用 $g^{-1}$，传递用 $g_2 g_1$），所以**不同轨道互不相交，把整个集合 $X$ 划分为等价类** $X = \bigsqcup_{x \in I} O_x$；第二，用子群一步判定法（若 $g,h \in G_x$，则 $(gh^{-1}) \cdot x = g \cdot (h^{-1} \cdot x) = g \cdot x = x$），**稳定子 $G_x$ 永远是 $G$ 的子群**！

既然 $G_x \le G$，它就能把群 $G$ 切成左陪集。奇迹就在这里发生了：

**定理（轨道-稳定子定理）**：设群 $G$ 作用在集合 $X$ 上，对任意 $x \in X$，左陪集空间 $G / G_x$ 与轨道 $\operatorname{Orb}(x)$ 之间存在自然双射，从而轨道大小等于稳定子的指数：

$$
\lvert \operatorname{Orb}(x) \rvert = [G : \operatorname{Stab}(x)].
$$

特别地，当 $G$ 是有限群时，立刻得到乘积守恒公式：

$$
\lvert G \rvert = \lvert \operatorname{Orb}(x) \rvert \cdot \lvert \operatorname{Stab}(x) \rvert.
$$

**看穿底层双射**：为什么“轨道上有几个点”恰好等于“稳定子有几个左陪集”？我们看看哪一批群元会把 $x$ 送到**同一个**目标点 $g_0 \cdot x$：

$$
g \cdot x = g_0 \cdot x \iff g_0^{-1} \cdot (g \cdot x) = x \iff (g_0^{-1}g) \cdot x = x \iff g_0^{-1}g \in G_x \iff g G_x = g_0 G_x !
$$

看这行等价链！左陪集 $g_0 G_x$ 里的所有元素作用在 $x$ 上，整齐划一全打在同一个点 $g_0 \cdot x$ 上；而不同左陪集作用在 $x$ 上绝对打在不同点上！因此映射 $\Psi : G / G_x \to \operatorname{Orb}(x),\ g G_x \mapsto g \cdot x$ 既是良定义的，又是单射和满射！

### 同一条轨道上的稳定子怎么变（第 3 次作业第 18 题）

如果点 $x$ 被某个群元 $g$ 搬到了新位置 $y = g \cdot x$，那么新位置 $y$ 的稳定子 $G_y$ 跟老位置 $x$ 的稳定子 $G_x$ 是什么关系？直接按定义列一行充要条件：

$$
h \in G_y \iff h \cdot (g \cdot x) = g \cdot x \iff (g^{-1} h g) \cdot x = x \iff g^{-1} h g \in G_x \iff h \in g G_x g^{-1} !
$$

也就是说：**同一轨道上两点 $y = g \cdot x$ 的稳定子恰好互相共轭：$G_{g \cdot x} = g G_x g^{-1}$**！这顺手解释了 2022 春期末真题第三(3)问：如果某个中心元素 $z \in Z(G)$ 固定了 $x$（即 $z \in G_x$），那么对轨道上任意一点 $m = g \cdot x$，由于 $z$ 与 $g$ 可交换，必有 $z = g z g^{-1} \in g G_x g^{-1} = G_m$，即 $z$ 会把整条轨道 $O_x$ 上的所有点全部钉死！

### 具体算例：用 $S_4$ 变多项式（第 2 次作业第 2 题）

在四元多项式环 $F[x_1, x_2, x_3, x_4]$ 上，让 $S_4$ 按下标置换作用：$\sigma \cdot f(x_1, x_2, x_3, x_4) = f(x_{\sigma(1)}, x_{\sigma(2)}, x_{\sigma(3)}, x_{\sigma(4)})$。取多项式 $p = x_1 x_2 + x_3 x_4$：

1. **数轨道 $\operatorname{Orb}(p)$**：把 $\{1,2,3,4\}$ 两两配对相加，不管怎么重排下标，本质上只能变出 **$3$ 个不同的多项式**：
   $$
   p_1 = x_1 x_2 + x_3 x_4, \qquad p_2 = x_1 x_3 + x_2 x_4, \qquad p_3 = x_1 x_4 + x_2 x_3.
   $$
2. **用公式秒算稳定子大小**：因为 $\lvert S_4 \rvert = 24$，$\lvert \operatorname{Orb}(p_1) \rvert = 3$，甚至不用一个个试置换，轨道-稳定子定理直接报出保持 $x_1 x_2 + x_3 x_4$ 不变的对称子群大小必为：
   $$
   \lvert \operatorname{Stab}(p_1) \rvert = \frac{\lvert S_4 \rvert}{\lvert \operatorname{Orb}(p_1) \rvert} = \frac{24}{3} = 8 !
   $$
   把正方形四个顶点按顺时针标为 $1, 3, 2, 4$（让对角顶点恰好是 $\{1,2\}$ 和 $\{3,4\}$），保持 $x_1 x_2 + x_3 x_4$ 不变的 $8$ 个置换正是保持这两条对角线集合不变的正方形对称群 **$D_4$**！

**思考与小练 1（2020 春期末真题第一大题）**：设有限群 $G$ 在集合 $\Omega$ 上的作用是**传递的**，且 $N$ 是 $G$ 的正规子群（即对一切 $g \in G$ 有 $g N g^{-1} = N$）。如果只把作用限制在子群 $N$ 上，$Omega$ 通常会裂成若干条 $N$-轨道。试证明：**$N$ 在 $\Omega$ 上的所有轨道长度都相等！**

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：任取两条 $N$-轨道 $Nx$ 和 $Ny$，我们要证 $\lvert Nx \rvert = \lvert Ny \rvert$。怎么把 $x$ 和 $y$ 联系起来？别忘了大群 $G$ 的作用是传递的！存在某个 $g \in G$ 把 $x$ 送到 $y = g \cdot x$。直接用这个 $g$ 去作用整条轨道 $Nx$，看看正规条件 $gN = Ng$ 怎么把 $g(Nx)$ 刚好变成 $Ny$！

**完整解答**：

任取 $\Omega$ 中的两个元素 $x, y \in \Omega$，记它们在子群 $N$ 作用下的轨道分别为 $Nx = \{n \cdot x : n \in N\}$ 和 $Ny = \{n \cdot y : n \in N\}$。

因为大群 $G$ 在 $\Omega$ 上的作用是传递的，必存在 $g \in G$ 使得 $y = g \cdot x$。

考察群元 $g$ 在 $\Omega$ 上诱导的置换 $\rho_g : \Omega \to \Omega,\ z \mapsto g \cdot z$。我们计算集合 $Nx$ 在 $\rho_g$ 下的像集（利用正规子群性质 $gN = Ng$）：

$$
\begin{aligned}
\rho_g(Nx) &= \{g \cdot (n \cdot x) : n \in N\} = \{(gn) \cdot x : n \in N\} \\
&= \{(g n g^{-1} g) \cdot x : n \in N\} = \{(g n g^{-1}) \cdot (g \cdot x) : n \in N\}.
\end{aligned}
$$

由于 $N \trianglelefteq G$，当 $n$ 取遍 $N$ 时，$n' = g n g^{-1}$ 也恰好不重不漏地取遍整个 $N$！又 $g \cdot x = y$，故上式化为：

$$
\rho_g(Nx) = \{n' \cdot y : n' \in N\} = Ny.
$$

因为 $\rho_g$ 是 $\Omega$ 上的双射，将其限制在子集 $Nx$ 上便给出了从 $Nx$ 到 $Ny$ 的双射！因此 $\lvert Nx \rvert = \lvert Ny \rvert$。由 $x, y$ 的任意性知，$N$ 在 $\Omega$ 上的所有轨道长度都相等。

**易错提醒**：这道题也可以用轨道-稳定子定理算数值：$\lvert Ny \rvert = [N : N_y]$，而 $N_y = N \cap G_{g\cdot x} = N \cap (g G_x g^{-1}) = g(g^{-1}Ng \cap G_x)g^{-1} = g(N \cap G_x)g^{-1} = g N_x g^{-1}$，共轭子群同阶 $\lvert N_y \rvert = \lvert N_x \rvert$，故 $\lvert Ny \rvert = \lvert Nx \rvert$。两种证法殊途同归，第一种直接用双射甚至连“$G$ 有限”都可以推广为等势！

</details>

## 共轭作用、中心化子与类方程

如果拿群 $G$ 作用在**它自己**身上，选不同的作用公式会迸发出完全不同的威力：左乘作用 $g \cdot x = gx$ 的稳定子全是 $\{e\}$，给出了 Cayley 定理；而**共轭作用**

$$
g \cdot x = g x g^{-1} \qquad (g, x \in G)
$$

（验证：$(gh) \cdot x = (gh)x(gh)^{-1} = g(hxh^{-1})g^{-1} = g \cdot (h \cdot x)$，确为群作用！）的稳定子非平凡，直接照亮了非交换群的内部对称性！我们把通用术语翻译到共轭作用里：

| 群作用通用概念 | 在“对群元共轭 $g x g^{-1}$”中的专名 | 在“对子群共轭 $g H g^{-1}$”中的专名 |
| --- | --- | --- |
| **轨道** $\operatorname{Orb}(\cdot)$ | **$x$ 的共轭类** $\operatorname{Cl}(x) = \{gxg^{-1} : g\in G\}$ | **$H$ 的共轭子群类** $\{gHg^{-1} : g\in G\}$ |
| **稳定子** $\operatorname{Stab}(\cdot)$ | **$x$ 的中心化子** $C_G(x) = \{g\in G : gx = xg\}$ | **$H$ 的正规化子** $N_G(H) = \{g\in G : gHg^{-1} = H\}$ |
| **轨道-稳定子公式** | $\lvert \operatorname{Cl}(x) \rvert = [G : C_G(x)]$ | 共轭子群个数 $= [G : N_G(H)]$ |
| **全体不动点集** | **群的中心** $Z(G) = \{x\in G : \forall g\in G,\ gx=xg\}$ | **全体正规子群**（满足 $N_G(H) = G$） |

看表里第二列：元素 $x$ 的共轭类何时退化成只有它自己一个点的单点集 $\operatorname{Cl}(x) = \{x\}$？由公式 $\lvert \operatorname{Cl}(x) \rvert = [G : C_G(x)] = 1 \iff C_G(x) = G \iff$ 对一切 $g \in G$ 都有 $gx = xg$，也就是 **$x$ 属于群的中心 $Z(G)$**！

以课后第 3 次作业第 15、16 题的 $G = S_3$ 为例：

- 单位元 $e$ 自成一个单点共轭类 $\{e\}$，中心 $Z(S_3) = \{e\}$；
- 对换 $\sigma = (1\ 2)$ 的共轭类是同循环型的全部 $3$ 个对换 $\operatorname{Cl}((1\ 2)) = \{(1\ 2), (1\ 3), (2\ 3)\}$（大小 $3$），故中心化子大小必为 $\frac{6}{3} = 2$，即 $C_{S_3}((1\ 2)) = \{e, (1\ 2)\}$；
- $3$-轮换 $\tau = (1\ 2\ 3)$ 的共轭类是 $\operatorname{Cl}((1\ 2\ 3)) = \{(1\ 2\ 3), (1\ 3\ 2)\}$（大小 $2$），中心化子大小为 $\frac{6}{2} = 3$，即 $C_{S_3}((1\ 2\ 3)) = A_3 = \{e, (1\ 2\ 3), (1\ 3\ 2)\}$。

### 类方程及其两大王牌推论

既然共轭类作为轨道把整个有限群 $G$ 划分成互不相交的分块，我们把单点共轭类（共有 $\lvert Z(G) \rvert$ 个，合起来就是中心 $Z(G)$）拢在一块，再从其余每个长度大于 $1$ 的非中心共轭类里各挑一个代表元 $x_1, x_2, \dots, x_r \notin Z(G)$（注意此时必有 $C_G(x_i) < G$，故 $[G : C_G(x_i)] > 1$），两边取元素个数就得到了大名鼎鼎的**群的类方程（Class Equation）**：

$$
\lvert G \rvert = \lvert Z(G) \rvert + \sum_{i=1}^r [G : C_G(x_i)], \qquad (\text{其中每项 } [G : C_G(x_i)] > 1 \text{ 且整除 } \lvert G \rvert).
$$

别看它只是把各块人数加起来，放到素数幂阶群（$p$-群）里，模 $p$ 一算立刻天降神兵：

**定理 1（有限 $p$-群中心非平凡定理）**：设 $p$ 为素数，若有限群 $\lvert G \rvert = p^n$（$n \ge 1$），则 $G$ 的中心必定非平凡，即 $\lvert Z(G) \rvert \ge p > 1$！

**三行证明**：对 $G$ 写出类方程 $\lvert G \rvert = \lvert Z(G) \rvert + \sum_{i=1}^r [G : C_G(x_i)]$。对每个非中心代表元 $x_i \notin Z(G)$，因为 $[G : C_G(x_i)] > 1$ 且整除 $\lvert G \rvert = p^n$，这个指数只可能是 $p, p^2, \dots$，**每一项都被素数 $p$ 整除**！等式左边 $\lvert G \rvert = p^n$ 也被 $p$ 整除，移项即知 $p \mid \lvert Z(G) \rvert$！因为单位元 $e \in Z(G)$ 保证了 $\lvert Z(G) \rvert \ge 1$，一个大于等于 $1$ 且被 $p$ 整除的正整数至少是 $p$，故 $\lvert Z(G) \rvert \ge p > 1$！

紧接着再往上迈半步，就能把所有 $p^2$ 阶群（如 $4$ 阶、$9$ 阶、$25$ 阶、$49$ 阶群）一网打尽：

**定理 2（$p^2$ 阶群必为交换群）**：设 $p$ 为素数，则任何阶为 $p^2$ 的群 $G$ 必为交换群（事实上在同构意义下只有两种：$\mathbb{Z}_{p^2}$ 与 $\mathbb{Z}_p \times \mathbb{Z}_p$）。

**证明（中心夹逼桥接法）**：因为 $Z(G) \le G$，由 Lagrange 定理知 $\lvert Z(G) \rvert \mid p^2$，只能是 $1, p, p^2$ 之一。刚刚证完定理 1 排除了 $1$，只剩 $p$ 或 $p^2$。我们用反证法排除 $\lvert Z(G) \rvert = p$：

假设 $\lvert Z(G) \rvert = p$，则 $Z(G) \neq G$，可以在中心外面挑出一个元素 $a \in G \setminus Z(G)$。考察 $a$ 的中心化子 $C_G(a)$：

1. 首先，中心里的每个元素都跟所有群元可交换，当然也跟 $a$ 可交换，故 **$Z(G) \subseteq C_G(a)$**；
2. 其次，$a$ 自己当然跟自己可交换（$aa = aa$），故 **$a \in C_G(a)$**！而 $a \notin Z(G)$，说明 $C_G(a)$ 真包含了 $p$ 阶子群 $Z(G)$，元素个数严格大于 $p$！
3. 可 $C_G(a)$ 又是 $p^2$ 阶群 $G$ 的子群，$\lvert C_G(a) \rvert \mid p^2$ 且 $\lvert C_G(a) \rvert > p$，唯一的结果只能是 **$\lvert C_G(a) \rvert = p^2$**，即 $C_G(a) = G$！
4. 但 $C_G(a) = G$ 按定义就是说 $a$ 与全群所有元素都可交换，即 $a \in Z(G)$，与选取的 $a \notin Z(G)$ 当场矛盾！

因此 $\lvert Z(G) \rvert = p$ 绝不可能发生，必有 $\lvert Z(G) \rvert = p^2$，即 $Z(G) = G$，$G$ 是交换群！（这也顺手给出了一个极通用的引理，第 6 讲还会用商群一句话重述它：**若商群 $G / Z(G)$ 是循环群，则 $G$ 必为交换群**！）

**思考与小练 2**：设 $p$ 是素数，$G$ 是一个**非交换**的 $p^3$ 阶群（例如 $8 = 2^3$ 阶的正方形二面体群 $D_4$ 或四元数群 $Q_8$）。

1. 求 $G$ 的中心 $Z(G)$ 的阶 $\lvert Z(G) \rvert$；
2. 求 $G$ 总共有多少个共轭类！（没想到连不知道具体是哪个非交换 $p^3$ 阶群，共轭类总数居然是唯一锁死的常数！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第 1 问用 Lagrange 定理列 $\lvert Z(G) \rvert \in \{1, p, p^2, p^3\}$：定理 1 干掉 $1$，非交换干掉 $p^3$，再用定理 2 证明里的同一招“取 $a \notin Z(G)$ 夹逼 $C_G(a)$”干掉 $p^2$！第 2 问一旦锁死 $\lvert Z(G) \rvert = p$，看看非中心元素 $x \notin Z(G)$ 的中心化子阶只能是多少，直接从类方程里解出项数 $r$！

**完整解答**：

1. **求中心阶 $\lvert Z(G) \rvert$**：由 $\lvert Z(G) \rvert \mid p^3$ 知候选值为 $1, p, p^2, p^3$。
   - 由有限 $p$-群中心非平凡知 $\lvert Z(G) \rvert \neq 1$；
   - 因 $G$ 非交换，$Z(G) \neq G$，故 $\lvert Z(G) \rvert \neq p^3$；
   - 若 $\lvert Z(G) \rvert = p^2$，任取 $a \in G \setminus Z(G)$，则 $Z(G) \subsetneq C_G(a) \le G$，迫使 $\lvert C_G(a) \rvert = p^3 \implies C_G(a) = G \implies a \in Z(G)$ 矛盾！（或者用第 6 讲语言：$\lvert G/Z(G) \rvert = p$ 为素数必循环，推出 $G$ 交换矛盾。）
   - 故唯一可能是 **$\lvert Z(G) \rvert = p$**！
2. **求共轭类总数**：对任意非中心元素 $x_i \notin Z(G)$，同理有 $Z(G) \subsetneq C_G(x_i) \subsetneq G$。在 $p$ 与 $p^3$ 之间夹着的唯一因子只有 $p^2$，所以**每一个非中心元都必然满足 $\lvert C_G(x_i) \rvert = p^2$**，即它所在共轭类的大小恒为：
   $$
   [G : C_G(x_i)] = \frac{p^3}{p^2} = p !
   $$
   设共有 $r$ 个非中心共轭类，代入类方程：
   $$
   p^3 = p + r \cdot p \implies r = p^2 - 1.
   $$
   加上中心里的 $p$ 个单点共轭类，$G$ 的共轭类总数为：
   $$
   p + (p^2 - 1) = p^2 + p - 1.
   $$
   （立即拿 $p = 2$ 的 $D_4$ 验算：$2^2 + 2 - 1 = 5$ 个共轭类——$\{e\},\ \{r^2\},\ \{r, r^3\},\ \{s, r^2s\},\ \{rs, r^3s\}$，分毫不差！）

**易错提醒**：别忘了类方程里的求和项数 $r$ 只是**长度大于 $1$ 的非中心共轭类个数**，回答“全群共有几个共轭类”时必须把中心提供的 $\lvert Z(G) \rvert$ 个单点共轭类加回来！

</details>

**思考与小练 3**：利用群在陪集集合上的左乘作用，证明有限群的经典**指数阶乘嵌入定理（Poincaré / 广义 Cayley 定理）**：设有限群 $G$ 有一个指数为 $[G : H] = n$ 的子群 $H$。

1. 构造群同态 $\rho : G \to S_n$，证明其核满足 $\ker \rho = \bigcap_{x \in G} x H x^{-1} \subseteq H$；
2. 由此证明：若有限群 $G$ 的阶 $\lvert G \rvert > 2$，且存在指数 $[G : H] = n$ 满足 $\lvert G \rvert \nmid n!$，则 $G$ **一定不是单群**！并用它两行秒证“$36$ 阶群（$36 = 2^2 \times 3^2$，Sylow 第三定理算 $n_3 \in \{1,4\}, n_2 \in \{1,3,9\}$ 数元素会失效！）不是单群”。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：直接数元素在 $36$ 阶群里之所以失灵，是因为两个不同的 $9$ 阶子群可以相交于 $3$ 阶子群！这时候换一招——让 $G$ 在 $H$（取 $9$ 阶 Sylow $3$-子群，指数只有 $4$！）的 $n$ 个左陪集上做左乘群作用 $g \cdot (xH) = (gx)H$，诱导同态冲进 $S_4$（阶才 $24 < 36$）！鸽笼原理当场逼出非平凡核！

**完整解答**：

1. **左乘陪集作用与核公式**：记 $H$ 在 $G$ 中的全体左陪集集合为 $X = \{xH : x \in G\}$，则 $\lvert X \rvert = [G : H] = n$。定义 $G$ 在 $X$ 上的作用：
   $$
   g \cdot (xH) = (gx)H.
   $$
   显然 $e \cdot (xH) = xH$ 且 $(g_1 g_2) \cdot (xH) = (g_1 g_2 x)H = g_1 \cdot (g_2 \cdot xH)$，此作用诱导群同态 $\rho : G \to S_X \cong S_n$。现在求核 $\ker \rho$：
   $$
   \begin{aligned}
   g \in \ker \rho &\iff \forall x \in G,\ (gx)H = xH \\
   &\iff \forall x \in G,\ x^{-1} g x \in H \\
   &\iff \forall x \in G,\ g \in x H x^{-1} \iff g \in \bigcap_{x \in G} x H x^{-1}.
   \end{aligned}
   $$
   特别取 $x = e$ 一项，知 $\ker \rho \subseteq e H e^{-1} = H$（这个交集称为 $H$ 在 $G$ 中的**核心 Core**，是包含在 $H$ 内的最大正规子群，也正是第 3 次作业 §8 第 7 题的对象！）。
2. **秒杀 $\lvert G \rvert \nmid n!$ 与 $36$ 阶群**：
   - 假设 $\lvert G \rvert \nmid n!$。一方面，因 $[G : H] = n > 1$（若 $n=1$ 则 $\lvert G \rvert \nmid 1 \implies \lvert G \rvert > 1$，题设 $n$ 取真子群时 $H \subsetneq G$），$\ker \rho \subseteq H \subsetneq G$，核不是全群 $G$；另一方面，若 $\ker \rho = \{e\}$，则 $\rho$ 是单射，$G \cong \rho(G) \le S_n$，由 Lagrange 定理必有 $\lvert G \rvert \mid \lvert S_n \rvert = n!$，与 $\lvert G \rvert \nmid n!$ 矛盾！故 $\{e\} \subsetneq \ker \rho \subsetneq G$，$\ker \rho$ 就是 $G$ 的非平凡正规子群，$G$ 非单群！
   - **应用到 $\lvert G \rvert = 36 = 2^2 \times 3^2$**：由 Sylow 第一定理，$G$ 必存在一个 $9$ 阶 Sylow $3$-子群 $H$。其指数为：
     $$
     n = [G : H] = \frac{36}{9} = 4.
     $$
     因为 $n! = 4! = 24$，显然 **$36 \nmid 24$**！直接套用上式，$G$ 必含非平凡正规子群 $\ker \rho$，故 $36$ 阶群绝非单群！

**易错提醒**：这招“陪集作用嵌入 $S_{[G:H]}$”与 Sylow 元素计数法合称考场判非单群的“倚天剑与屠龙刀”——凡是遇到高次幂因子（如 $24 = 2^3 \times 3$ 取 $8$ 阶子群指数 $3$，$24 \nmid 3!=6$；$36 = 2^2 \times 3^2$；$48 = 2^4 \times 3$ 取 $16$ 阶子群指数 $3$，$48 \nmid 6$），元素计数走不通时，一掏 $[G:H]!$ 瞬间迎刃而解！

</details>
