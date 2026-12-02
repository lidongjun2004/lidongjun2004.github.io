---
title: "速成 · 抽象代数：群、环、域全景主线与期末必考套路"
description: "一文贯通北航《抽象代数》群、环、域与有限域编码应用全书脉络，汇总 1~15 阶小阶群分类表、核心充要判据、选择题高频反例库与五大期末大题满分流水线。"
date: 2026-08-27
updated: 2026-12-02
tags: ["速成", "数学"]
---

如果你离期末考试只剩最后几天，面对满书的群、陪集、正规子群、环、理想、素理想、极大理想、扩域、有限域和移位寄存器觉得头绪繁杂，先把全书脉络收拢成一句话：**整门《抽象代数》从头到尾把同一套动作重复了三遍——先规定集合上的封闭运算（公理），再找内部自给自足的子块（子结构），接着挑出能当“分母”把大结构打包压缩的特权子块（正规子群 / 理想），最后用同态基本定理“看核识商”把陌生对象同构翻译成熟悉的标准件。**

下面我按北航《抽象代数》（石生明教材 + 王宝山课件：群 $\to$ 域与环 $\to$ 有限域及 LFSR/循环码应用）的授课与命题顺序，把跨章咬合表、小阶群速查表、核心判据反例库与**期末五大必考大题固定拿分步骤**整理成这份考前速查指南。

## 一、群、环、域三大代数结构全景咬合表

| 维度 | 群 $(G, \cdot)$ | 环 $(R, +, \cdot)$（主考含幺交换环） | 域 $(F, +, \cdot)$ |
| --- | --- | --- | --- |
| **底层运算公理** | 1 种封闭运算：结合律 + 单位元 $e$ + 人人有逆元 $a^{-1}$ | 2 种封闭运算：$(R,+)$ 交换群 + $(R,\cdot)$ 半群（含 $1$ 为幺半群）+ 左右分配律 | 至少含 $0 \neq 1$ 两元：$(F,+)$ 交换群 + $(F^*,\cdot)$ 交换群 + 分配律（乘法不交换则称**体 / 除环**） |
| **普通子结构与一步判据** | **子群** $H \le G$：非空且 $\forall a,b\in H,\ ab^{-1}\in H$（有限非空只需 $ab\in H$） | **子环** $S \subseteq R$：非空且 $\forall a,b\in S,\ a-b\in S$ 且 $ab\in S$ | **子域** $K \subseteq F$：$\lvert K\rvert \ge 2$，对 $a-b$ 与 $ab^{-1}$（$b\neq 0$）封闭；最小子域为**素域** $\mathbb{Q}$ 或 $\mathbb{F}_p$ |
| **能取商的特权子结构** | **正规子群** $N \trianglelefteq G$：$\forall g\in G,\ gNg^{-1}=N$（保证陪集乘法 $(aN)(bN)=abN$ 良定义） | **理想** $I \trianglelefteq R$：$a-b\in I$ 且**外部吸收律** $\forall r\in R,\ rx,xr\in I$（含可逆元必有 $I=R$） | **无非平凡真理想**：域的理想只有 $(0)$ 和 $F$ 自身，故域到非零环的保幺同态**必为单射** |
| **商结构与进阶升级** | **商群** $G / N$：$\lvert G/N \rvert = [G:N] = \frac{\lvert G \rvert}{\lvert N \rvert}$ | **商环** $R / I$（含幺交换环中）：$I$ 为**素理想** $\iff R/I$ 为**整环**；$I$ 为**极大理想** $\iff R/I$ 为**域** | 不向内取商，改为**向外作域扩张** $E/F$：$[K:F]=[K:E][E:F]$；单代数扩域 $F(\alpha)\cong F[x]/(p(x))$ |
| **同态基本定理（母机）** | $\varphi:G\to G'$ 同态：$G / \ker\varphi \cong \operatorname{Im}\varphi$ | $\varphi:R\to R'$ 环同态：$R / \ker\varphi \cong \operatorname{Im}\varphi$ | Frobenius 自同构 $\sigma:\mathbb{F}_{p^n}\to\mathbb{F}_{p^n}$：$a \mapsto a^p$（阶为 $n$，不动域恰为 $\mathbb{F}_p$） |
| **不可再拆的“原子”** | **单群**：无非平凡正规子群（如素数阶群 $\mathbb{Z}_p$；$n\ge 5$ 时的交错群 $A_n$） | **单环**：无非平凡双边理想（如域 $F$；非交换方阵环 $M_n(F)$！） | **素域**：不含真子域的域（特征 $0$ 为 $\mathbb{Q}$，特征 $p$ 为 $\mathbb{F}_p$） |

## 二、小阶群（$1 \sim 15$ 阶）同构完全分类速查表

做证明题、举反例和答选择题时，熟记 $1 \sim 15$ 阶全部群的分类特征能省下大量试探时间（表中 $D_n$ 表示阶为 $2n$ 的正 $n$ 边形二面体群，$Q_8 = \{\pm 1, \pm i, \pm j, \pm k\}$ 为四元数群）：

| 群阶 $\lvert G \rvert$ | 同构种数 | 交换群标准型 | 非交换群标准型 | 核心判定定理与考场识别抓手 |
| --- | --- | --- | --- | --- |
| $1$ | $1$ | $\{e\}$ | 无 | 平凡群 |
| $2, 3, 5, 7, 11, 13$ | 各 $1$ | $\mathbb{Z}_p$ | 无 | **素数 $p$ 阶群必为循环群**，无非平凡真子群 |
| $4 = 2^2$ | $2$ | $\mathbb{Z}_4$，$V_4 \cong \mathbb{Z}_2 \times \mathbb{Z}_2$ | 无 | **$p^2$ 阶群必为交换群**；有 $4$ 阶元为 $\mathbb{Z}_4$，全员 $a^2=e$ 为 $V_4$ |
| $6 = 2 \times 3$ | $2$ | $\mathbb{Z}_6 \cong \mathbb{Z}_2 \times \mathbb{Z}_3$ | $S_3 \cong D_3$ | **$2p$ 阶群仅 $\mathbb{Z}_{2p}$ 与 $D_p$ 两种**；$S_3$ 是**最小非交换群**，$Z(S_3)=\{e\}$ |
| $8 = 2^3$ | $5$ | $\mathbb{Z}_8$，$\mathbb{Z}_4 \times \mathbb{Z}_2$，$\mathbb{Z}_2^3$ | $D_4$，$Q_8$ | 非交换 $p^3$ 阶群必有 $\lvert Z(G) \rvert = p$；$D_4$ 有 $5$ 个 $2$ 阶元，$Q_8$ 仅 $1$ 个 $2$ 阶元 $(-1)$ 且**所有子群皆正规** |
| $9 = 3^2$ | $2$ | $\mathbb{Z}_9$，$\mathbb{Z}_3 \times \mathbb{Z}_3$ | 无 | $p^2$ 阶群必交换；$\exp=9$ 为 $\mathbb{Z}_9$，$\exp=3$ 为 $\mathbb{Z}_3 \times \mathbb{Z}_3$ |
| $10 = 2 \times 5$ | $2$ | $\mathbb{Z}_{10}$ | $D_5$ | $2p$ 阶模板（$p=5$）：$5$ 阶子群必正规 |
| $12 = 2^2 \times 3$ | $5$ | $\mathbb{Z}_{12}$，$\mathbb{Z}_6 \times \mathbb{Z}_2$ | $A_4$，$D_6$，$T = \mathbb{Z}_3 \rtimes \mathbb{Z}_4$ | **$A_4$ 无 $6$ 阶子群**（$n_2=1, n_3=4$，正规 $V_4$）；$12$ 阶群必非单（$n_3=1$ 或 $n_2=1$） |
| $14 = 2 \times 7$ | $2$ | $\mathbb{Z}_{14}$ | $D_7$ | $2p$ 阶模板（$p=7$） |
| $15 = 3 \times 5$ | **$1$** | $\mathbb{Z}_{15} \cong \mathbb{Z}_3 \times \mathbb{Z}_5$ | **无** | **$pq$ 阶群（$p < q$ 素数且 $p \nmid q-1$）必为循环群**（$35, 77$ 阶同理） |

## 三、核心公式、充要判据与选择题高频反例库

### 1. 群论核心公式汇总

- **幂的阶与循环群**：若 $o(a) = n$，则 $a^k = e \iff n \mid k$，且 **$o(a^k) = \frac{n}{\gcd(n, k)}$**。$n$ 阶循环群 $\langle a \rangle \cong \mathbb{Z}_n$ 共有 **$\varphi(n)$** 个生成元；对每个正因子 $d \mid n$ 恰有**唯一一个 $d$ 阶子群 $\langle a^{n/d} \rangle$**，其中含 $\varphi(d)$ 个 $d$ 阶元；一般幂生成子群满足 $\langle a^m \rangle = \langle a^{\gcd(n,m)} \rangle$。有限交换群 $G$ 循环 $\iff \exp(G) = \lvert G \rvert$。
- **置换群 $S_n$ 与 $A_n$**：不相交轮换分解 $\sigma = \sigma_1 \cdots \sigma_r$（长度 $l_1, \dots, l_r$）满足 **$o(\sigma) = \operatorname{lcm}(l_1, \dots, l_r)$**，符号 $\operatorname{sgn}(\sigma) = (-1)^{\sum (l_i - 1)}$（**奇长轮换是偶置换，偶长轮换是奇置换**）；$S_n$ 中两置换共轭 $\iff$ 循环型相同：$\tau(i_1\ \cdots\ i_k)\tau^{-1} = (\tau(i_1)\ \cdots\ \tau(i_k))$。
- **陪集、乘积阶与 Sylow**：$\lvert G \rvert = [G:H]\lvert H \rvert$；$\lvert HK \rvert = \frac{\lvert H \rvert \lvert K \rvert}{\lvert H \cap K \rvert}$；$HK \le G \iff HK = KH$。若 $\lvert G \rvert = p^k m$（$p \nmid m$），Sylow $p$-子群个数 $n_p = [G : N_G(P)]$ 满足 **$n_p \equiv 1 \pmod p$ 且 $n_p \mid m$**；**$P \trianglelefteq G \iff n_p = 1$**。
- **群作用与类方程**：$\lvert \operatorname{Orb}(x) \rvert = [G : \operatorname{Stab}(x)] = \frac{\lvert G \rvert}{\lvert \operatorname{Stab}(x) \rvert}$；同一轨道稳定子共轭 $G_{g\cdot x} = g G_x g^{-1}$。类方程 **$\lvert G \rvert = \lvert Z(G) \rvert + \sum [G : C_G(x_i)]$** $\implies$ 有限 $p$-群必有 $\lvert Z(G) \rvert \ge p > 1$；若 $G / Z(G)$ 循环则 $G$ 必交换；$G / Z(G) \cong \operatorname{Inn}(G)$。

### 2. 环论、域扩张与有限域核心公式汇总

- **整环等级链**：**欧几里得整环 ED**（$\mathbb{Z}, F[x], \mathbb{Z}[i]$）$\implies$ **主理想整环 PID** $\implies$ **唯一分解整环 UFD**（$\mathbb{Z}[x], F[x,y]$ 是 UFD 但非 PID）$\implies$ **整环**（$\mathbb{Z}[\sqrt{-5}]$ 是整环但非 UFD）。**有限整环必为域**。
- **素理想与极大理想**：含幺交换环中，$P$ 素 $\iff R/P$ 为整环；$M$ 极大 $\iff R/M$ 为域 $\implies$ **极大必素**。在 **PID $F[x]$**（或 $\mathbb{Z}$）中，对非零非常数多项式 $f(x)$：**$(f)$ 极大 $\iff (f)$ 素 $\iff f$ 在 $F$ 上不可约 $\iff F[x]/(f)$ 是域**。
- **有限域 $\mathbb{F}_q$（$q = p^n$）**：
  - $\mathbb{F}_q^*$ 是 $q - 1$ 阶循环群，含 **$\varphi(q - 1)$** 个本原元；全体元素满足 $a^q = a$；
  - 子域格：$\mathbb{F}_{p^m} \subseteq \mathbb{F}_{p^n} \iff m \mid n$（每个 $m \mid n$ 恰有唯一子域）；
  - 因式分解：**$x^{q^n} - x$ 恰等于 $\mathbb{F}_q[x]$ 上所有次数 $d \mid n$ 的首一不可约多项式之积**，故 $q^n = \sum_{d\mid n} d N_q(d)$；
  - 多项式周期与本原性：$n$ 次不可约式 $f(x) \neq x$ 的周期 $e = \min\{k \ge 1 : f(x) \mid x^k - 1\} = o(\bar{x}) \mid (q^n - 1)$；**$f$ 为本原多项式 $\iff e = q^n - 1$**（共 $\frac{\varphi(q^n-1)}{n}$ 个），此时 $n$ 级 LFSR 任意非零初态输出最长周期 **$2^n - 1$** 的 $m$-序列（一个周期内 **$2^{n-1}$ 个 $1$、$2^{n-1}-1$ 个 $0$**）。

### 3. 选择题与判断题十大高频反例清单

1. **消去律半群非群反例**：无限加法半群 $(\mathbb{Z}^+, +)$ 满足左右消去律，但缺单位元与逆元，不是群（有限消去半群必为群）。
2. **元素阶陷阱反例**：$o(xy) = o(yx)$ 且 $o(xyz) = o(yzx)$ 恒成立，但 **$o(xyz)$ 未必等于 $o(zyx)$**！反例：$S_3$ 中 $(1\ 2)(1\ 2\ 3)(1\ 3) = (1\ 2\ 3)$（$3$ 阶），倒序 $(1\ 3)(1\ 2\ 3)(1\ 2) = e$（$1$ 阶）。非交换无限群中两个 $2$ 阶反射之积可以是 $\infty$ 阶平移。
3. **Lagrange 定理逆命题不成立反例**：$12$ 阶交错群 **$A_4$ 没有 $6$ 阶子群**（尽管 $6 \mid 12$）。
4. **正规关系不传递反例**：在 $A_4$（或 $D_4$）中，$\{e, (1\ 2)(3\ 4)\} \trianglelefteq V_4$ 且 $V_4 \trianglelefteq A_4$，但 $\{e, (1\ 2)(3\ 4)\}$ 在 $A_4$ 中**不正规**。
5. **特征为正素数的无限域反例**：$\mathbb{F}_p$ 上的有理分式域 **$\mathbb{F}_p(t)$** 满足 $\operatorname{char} = p > 0$，但含有无穷多个元素。
6. **扩域同次数不同构反例**：$[\mathbb{Q}(\sqrt{2}):\mathbb{Q}] = [\mathbb{Q}(\sqrt{3}):\mathbb{Q}] = 2$，但 **$\mathbb{Q}(\sqrt{2}) \not\cong \mathbb{Q}(\sqrt{3})$**（有限域同阶必同构，实数二次扩域 $\mathbb{R}[x]/(x^2+1) \cong \mathbb{R}[x]/(x^2+x+1) \cong \mathbb{C}$ 同构）。
7. **有零因子但仍是单环反例**：$n \ge 2$ 时方阵环 **$M_n(F)$** 含零因子，但无非平凡双边理想，是单环。
8. **素理想但不是极大理想反例**：$\mathbb{Z}$ 中的零理想 **$(0)$**；非零反例为 $\mathbb{Z}[x]$ 中的主理想 **$(x)$**（$\mathbb{Z}[x]/(x) \cong \mathbb{Z}$ 是整环非域；$(2, x)$ 才是极大理想且非主理想）；无单位元环 $2\mathbb{Z}$ 中极大理想 $4\mathbb{Z}$ 不是素理想。
9. **多项式无根但可约反例**：$4$ 次及以上无根不代表不可约！$\mathbb{Q}[x]$ 中 $x^4 + 4 = (x^2+2x+2)(x^2-2x+2)$；$\mathbb{F}_2[x]$ 中 **$x^4 + x^2 + 1 = (x^2 + x + 1)^2$** 无根但可约。
10. **不可约多项式但不是本原多项式反例**：$\mathbb{F}_2[x]$ 中 **$x^4 + x^3 + x^2 + x + 1$** 不可约，但整除 $x^5 - 1$，周期为 $5 < 15$；$\mathbb{F}_3[x]$ 中 **$x^2 + 1$** 不可约，但周期为 $4 < 8$。

## 四、北航期末五大必考大题固定拿分步骤

### 题型一：群作用、子群链/乘积与 Sylow 判非单群证明题（12～15 分）

- **证子群 / 正规子群标准步骤**：先指明非空（$e \in H$），再任取 $a,b \in H$ 验证 $ab^{-1} \in H$；证正规任取 $g \in G, n \in N$ 验证 $g n g^{-1} \in N$（或直接援引 $[G:N]=2$、同态核、唯一给定阶子群）。
- **群作用题破题步骤**：看到轨道 $O_x$，将任意点写成 $y = g \cdot x$；看到稳定子，套 $G_{g\cdot x} = g G_x g^{-1}$ 与 $\lvert G \rvert = \lvert O_x \rvert \lvert G_x \rvert$；遇到中心元 $z \in Z(G)$，用 $z(gh) = g(zh)$ 交换作用次序。
- **Sylow 判非单群步骤**：分解 $\lvert G \rvert = p_1^{k_1} \cdots p_r^{k_r}$ $\to$ 从最大素因子列 $n_p \equiv 1 \pmod p$ 且 $n_p \mid m$ $\to$ ① 若某 $n_p = 1$ 直接正规；② 若皆 $> 1$，对一次素数幂子群数元素 $n_p(p-1)$ 撑爆 $\lvert G \rvert$ 或锁死剩余空位；③ 若遇高次幂（如 $24, 36, 48$ 阶），取最大 Sylow 子群 $H$ 算指数 $k = [G:H]$，用左乘陪集同态 $\rho : G \to S_k$ 及 $\lvert G \rvert \nmid k!$ 证 $\ker \rho$ 非平凡。

### 题型二：Burnside 引理与对称染色计数大题（16～18 分）

1. **首行先默写 Burnside 定理原文**：设有限群 $G$ 作用于有限集 $X$，对 $g \in G$ 记 $\operatorname{Fix}(g) = \{x \in X : g \cdot x = x\}$，则轨道数 $\lvert X / G \rvert = \frac{1}{\lvert G \rvert} \sum_{g \in G} \lvert \operatorname{Fix}(g) \rvert$。
2. **明确作用群 $G$ 与阶 $\lvert G \rvert$**：项链（仅旋转）用 $C_n$（阶 $n$）；**手镯（旋转+翻转）用 $D_n$（阶 $2n$）**；正方体三维旋转阶 $24$；正四面体三维旋转阶 $12$。
3. **列表算位置轮换数 $c(g)$（含单点不动圈）**：
   - 正 $n$ 边形旋转 $k$ 步（$0 \le k \le n-1$）：轮换数恒为 **$c = \gcd(n, k)$**，贡献 $q^{\gcd(n,k)}$；
   - $D_n$ 反射翻转：**偶数 $n = 2m$** 拆为 $m$ 条过对顶轴（$c = m + 1$，贡献 $m q^{m+1}$）与 $m$ 条过对边中点轴（$c = m$，贡献 $m q^m$）；**奇数 $n = 2m+1$** 全部 $n$ 条轴均过一顶与对边中点（$c = m + 1$，贡献 $n q^{m+1}$）。
4. **求和除以 $\lvert G \rvert$ 并检验整除**：如 $6$ 珠 $q$ 色手镯 $\frac{q^6 + 2q + 2q^2 + 4q^3 + 3q^4}{12}$，$q = 3$ 为 **$92$** 种，$q = 2$ 为 **$13$** 种。

### 题型三：中国剩余定理（CRT）解同余方程（组）大题（15～18 分）

1. 若为合数模高次多项式方程 $f(x) \equiv 0 \pmod M$（如 $M = 105 = 3 \times 5 \times 7$），先拆成两两互素的素数幂模，各自试根解出线性同余分支（总解数等于各模解数之积）；
2. 合并线性同余方程组时，优先合并余数相同的式子，再用**参数逐步代换法**：设 $x = r_1 + m_1 k$ 代入下一式，取绝对值最小负余数求模逆解出 $k = r_2 + m_2 t$，回代整理继续往下套；
3. 化到 $0 < x \le M$ 内取最小正整数解（若求“最小的两个正整数解”，先排好 $[1, M]$ 内的全部分支解，不足两个再加周期 $M$），最后代回原方程逐行验算。

### 题型四：商环判域与单代数扩域 $F(\alpha)$ 降次求逆大题（12～15 分）

1. **定次数与基**：证首一零化多项式 $p(x)$（次数 $n$）在底域 $F$ 上不可约（$\mathbb{Q}$ 上三次式用有理根判别法，高次用 Eisenstein 或模素数约化），得 $[F(\alpha) : F] = n$，基为 $\{1, \alpha, \dots, \alpha^{n-1}\}$，写出降次式 $\alpha^n = -c_{n-1}\alpha^{n-1} - \cdots - c_0$；
2. **高次幂降次**：把 $\alpha^k$（$k \ge n$）逐阶代入 $\alpha^n$ 压回 $n-1$ 次以内；
3. **求逆 $(g(\alpha))^{-1}$**：一次式 $(u - c)^{-1}$ 直接用 $x - c$ 除 $p(x)$ 得 $p(x) = (x-c)q(x) + r \implies (u-c)^{-1} = -\frac{1}{r} q(u)$；二次及以上对 $p(x)$ 与 $g(x)$ 做辗转相除回代裴蜀等式，或设待定系数解线性方程组，最后乘回原分母核验是否等于 $1$。

### 题型五：有限域不可约/本原多项式、周期与 LFSR / 循环码大题（15～16 分）

1. **筛 $\mathbb{F}_p[x]$ 低次不可约多项式**：$1$ 次全不可约；$2, 3$ 次不可约 $\iff$ 代入 $0, \dots, p-1$ 无根；$4$ 次不可约 $\iff$ 无根且不等于任意两个 $2$ 次不可约式之积（熟记 $\mathbb{F}_2[x]$ 的 $1\sim 4$ 次不可约表：$x, x+1$；$x^2+x+1$；$x^3+x+1, x^3+x^2+1$；$x^4+x+1, x^4+x^3+1, x^4+x^3+x^2+x+1$）。
2. **算周期 $e$ 与判本原**：算 $N = q^n - 1$，令 $\alpha = x + (f(x))$ 用降次式验证 $N$ 的正因子，最小使 $\alpha^e = 1$ 的正因子即周期 $e$（若对 $N$ 的所有素因子 $r$ 均有 $\alpha^{N/r} \neq 1$，则 $e = N$ 本原）。
3. **LFSR 与循环码**：由递推 $a_{k+n} = \sum_{i=0}^{n-1} c_i a_{k+i}$ 写 $f(x) = x^n + \sum_{i=0}^{n-1} c_i x^i$，$f$ 本原 $\implies$ 非零初态周期 $2^n - 1$；循环码算余式 $s(x) = r(x) \bmod g(x)$，$s(x)=0$ 无错，$s(x) \equiv x^{n-i} \pmod{g(x)}$ 则翻转左起第 $i$ 位纠错。

## 五、考前跨章节综合自测题

**综合自测题 1（Sylow 定理 + 中心与小阶群结构证明）**：设有限群 $G$ 的阶为 $\lvert G \rvert = 28$。

1. 证明 $G$ 必有唯一的 $7$ 阶正规子群 $N \trianglelefteq G$（故 $28$ 阶群必非单群）；
2. 若进一步已知 $G$ 的中心满足 $7 \mid \lvert Z(G) \rvert$，证明 **$G$ 必定是交换群**，并写出此时 $G$ 所有可能的同构类型。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第 1 问分解 $28 = 2^2 \times 7$，对素数 $7$ 套 Sylow 第三定理直接锁死 $n_7 = 1$。第 2 问由 $7 \mid \lvert Z(G) \rvert$ 知唯一的 $7$ 阶子群 $N \subseteq Z(G)$，再任取一个 $4$ 阶 Sylow $2$-子群 $P$（$p^2$ 阶群必交换），利用 $G = NP$ 直接证全群元素可交换！

**完整解答**：

1. **证唯一 $7$ 阶正规子群**：分解 $\lvert G \rvert = 28 = 2^2 \times 7$。由 Sylow 定理，$7$ 阶 Sylow 子群个数 $n_7$ 满足 $n_7 \mid 4$ 且 $n_7 \equiv 1 \pmod 7$。$4$ 的正因子 $1, 2, 4$ 中仅 **$n_7 = 1$** 符合，故 $G$ 有唯一的 $7$ 阶子群 $N$，从而 $N \trianglelefteq G$。
2. **证交换并分类**：
   - 因 $7 \mid \lvert Z(G) \rvert$，由 Cauchy 定理知 $Z(G)$ 含 $7$ 阶子群，由唯一性必有 $N \subseteq Z(G)$。
   - 取 $G$ 的一个 $4$ 阶 Sylow $2$-子群 $P$（$\lvert P \rvert = 2^2 = 4$）。因 $p^2$ 阶群必为交换群，$P$ 是交换群。
   - 由 $\gcd(7, 4) = 1$ 知 $N \cap P = \{e\}$，故 $\lvert NP \rvert = \frac{7 \times 4}{1} = 28 = \lvert G \rvert$，即 $G = NP$。
   - 任取 $x = n_1 p_1,\ y = n_2 p_2 \in G$（$n_i \in N \subseteq Z(G),\ p_i \in P$），因 $n_i$ 与全群元素可交换、$p_1$ 与 $p_2$ 可交换，有 $xy = (n_1 n_2)(p_1 p_2) = (n_2 n_1)(p_2 p_1) = yx$，故 $G$ 是交换群，且 $G \cong N \times P$。
   - 因 $N \cong \mathbb{Z}_7$，而 $4$ 阶交换群 $P$ 同构于 $\mathbb{Z}_4$ 或 $\mathbb{Z}_2 \times \mathbb{Z}_2$，故 $G$ 同构于 **$\mathbb{Z}_{28}$** 或 **$\mathbb{Z}_{14} \times \mathbb{Z}_2$**。

**易错提醒**：在拆出 $G = NP$ 且 $N \trianglelefteq G, P \trianglelefteq G, N \cap P = \{e\}$ 时，可直接引用内直积同构定理 $G \cong N \times P$，既简洁又严密。

</details>

**综合自测题 2（Burnside 引理 + 容斥 / Pólya 计数）**：给正四面体木块的 **$4$ 个面**涂色，木块在三维空间可自由旋转（重合算同一种）。

1. 若有 $q$ 种颜色可用（次数不限），求本质不同涂色方案数 $N(q)$，并算出 $q = 3$ 时的值；
2. 若用红、白、蓝 $3$ 种颜色涂这 $4$ 个面，要求 **$3$ 种颜色全部出现**，共有多少种本质不同的正四面体？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：正四面体旋转群同构于 $12$ 阶交错群 $A_4$（$1$ 个恒等、$8$ 个顶点-底面轴 $120^\circ/240^\circ$ 旋转、$3$ 个对棱中点轴 $180^\circ$ 旋转）。第 2 问算出 $N(3), N(2), N(1)$ 后用容斥原理十秒钟即可求出满 $3$ 色的方案数！

**完整解答**：

1. **推导 $N(q)$**：旋转群 $\lvert G \rvert = 12$ 作用于 $4$ 个面：
   - 恒等旋转（$1$ 个）：$c = 4$（$z_1^4$），固定 $q^4$ 种；
   - 顶点-底面中心轴转 $120^\circ, 240^\circ$（$8$ 个）：固定 $1$ 面、轮换 $3$ 面，$c = 2$（$z_1 z_3$），各固定 $q^2$ 种；
   - 异面对棱中点轴转 $180^\circ$（$3$ 个）：两两互换，$c = 2$（$z_2^2$），各固定 $q^2$ 种。
   由 Burnside 引理得：
   $$
   N(q) = \frac{q^4 + 11q^2}{12}, \qquad N(3) = \frac{81 + 99}{12} = 15 \text{ 种}.
   $$
2. **求 $3$ 色全出现的方案数**：计算 $N(2) = \frac{16 + 44}{12} = 5$，$N(1) = \frac{1 + 11}{12} = 1$。由容斥原理（扣除至少缺 $1$ 色的涂法，加回缺 $2$ 色的涂法）：
   $$
   N_{\text{满3色}} = N(3) - \binom{3}{1} N(2) + \binom{3}{2} N(1) = 15 - 3 \times 5 + 3 \times 1 = 3 \text{ 种}.
   $$

**易错提醒**：也可以用 Pólya 轮换指标求 $r^2 w b$ 的系数：仅恒等项 $(r+w+b)^4$ 贡献 $\frac{4!}{2!1!1!} = 12$，其余项均含高次或纯偶次贡献 $0$，故固定一种颜色涂两面恰有 $\frac{12}{12} = 1$ 种，选主色有 $3$ 种，共 $3 \times 1 = 3$ 种，双法互验无误。

</details>

**综合自测题 3（多项式版 CRT + 极大理想 + 单代数扩域求逆）**：

1. 在 $\mathbb{Q}[x]$ 中令 $f(x) = x^3 - 2,\ g(x) = x^2 + 1$。判断商环 $R = \mathbb{Q}[x] / \big((x^3 - 2)(x^2 + 1)\big)$ 是否为整环，并求出 $R$ 共有多少个理想、多少个极大理想；
2. 设 $\alpha = \sqrt[3]{2}$，在扩域 $\mathbb{Q}(\alpha)$ 中将 $(1 + \alpha + \alpha^2)^{-1}$ 与 $(2 + \alpha)^{-1}$ 表为 $1, \alpha, \alpha^2$ 的有理线性组合。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：$x^3 - 2$ 与 $x^2 + 1$ 在 $\mathbb{Q}[x]$ 上均不可约且互素，用多项式版中国剩余定理将 $R$ 拆为两个域的直和即可读出全部理想与极大理想。求逆分别用立方差与立方和带余除法。

**完整解答**：

1. **商环结构与理想计数**：
   - 因 $(x^3-2)(x^2+1)$ 可约，$R$ 中有非零零因子 $\overline{x^3-2} \cdot \overline{x^2+1} = \bar{0}$，**不是整环**。
   - $x^3 - 2$（Eisenstein $p=2$）与 $x^2 + 1$（无实根）在 $\mathbb{Q}[x]$ 上互素且均不可约，由中国剩余定理：
     $$
     R \cong \mathbb{Q}[x]/(x^3 - 2) \oplus \mathbb{Q}[x]/(x^2 + 1) \cong \mathbb{Q}(\sqrt[3]{2}) \oplus \mathbb{Q}(i) =: K_1 \oplus K_2.
     $$
   - 两个域直和的理想均形如 $I_1 \oplus I_2$，每个分量有 $2$ 个理想，故 $R$ 共有 **$2 \times 2 = 4$ 个理想**；其中使商环为域的**极大理想恰有 $2$ 个**（即 $K_1 \oplus (0)$ 与 $(0) \oplus K_2$，对应原环模去 $x^2+1$ 或 $x^3-2$）。
2. **在 $\mathbb{Q}(\alpha)$（$\alpha^3 = 2$）中求逆**：
   - 由 $(\alpha - 1)(\alpha^2 + \alpha + 1) = \alpha^3 - 1 = 1$，得 **$(1 + \alpha + \alpha^2)^{-1} = -1 + \alpha$**；
   - 由 $x^3 - 2 = (x^3 + 8) - 10 = (x + 2)(x^2 - 2x + 4) - 10$，代入 $x = \alpha$ 得 $(\alpha + 2)(\alpha^2 - 2\alpha + 4) = 10$，故 **$(2 + \alpha)^{-1} = \frac{2}{5} - \frac{1}{5}\alpha + \frac{1}{10}\alpha^2$**。

**易错提醒**：在直和环 $K_1 \oplus K_2$ 中，千万别把 $(0) \oplus (0)$ 当成素理想——$R / ((0)\oplus(0)) \cong K_1 \oplus K_2$ 中 $(1,0)(0,1) = (0,0)$ 有零因子，所以零理想在直和环里连素理想都不是！

</details>

**综合自测题 4（有限域本原多项式 + 共轭根 + 梅森素数级 LFSR）**：在三元域 $\mathbb{F}_3 = \{0, 1, 2\}$ 上考察多项式 $f(x) = x^2 + 2x + 2 \in \mathbb{F}_3[x]$。

1. 证明 $f(x)$ 是 $\mathbb{F}_3$ 上的**本原多项式**；
2. 设 $\alpha = x + (f(x)) \in \mathbb{F}_9 = \mathbb{F}_3[x] / (f(x))$，求出 $(\alpha + 2)^{-1}$ 以及 $\alpha$ 在 Frobenius 自同构下的共轭根 $\alpha^3$（均表为 $a + b\alpha$，$a,b \in \mathbb{F}_3$）；
3. 若在二元域 $\mathbb{F}_2$ 上构造一个特征多项式为 $h(x) = x^5 + x^2 + 1 \in \mathbb{F}_2[x]$ 的 $5$ 级 LFSR（已知 $h(x)$ 在 $\mathbb{F}_2$ 上不可约），求任意非零初态输出序列的最小正周期。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第 1 问代 $0, 1, 2$ 无根证不可约，再验证 $3^2 - 1 = 8$ 的唯一极大真因子 $4$ 满足 $\alpha^4 \neq 1$ 即证本原。第 3 问抓住 $2^5 - 1 = 31$ 本身是素数，任何大于 $1$ 且整除 $31$ 的整数只能是 $31$！

**完整解答**：

1. **证本原多项式**：
   - 不可约：$f(0)=2,\ f(1)=5\equiv 2,\ f(2)=10\equiv 1$，均非零，二次式无根故在 $\mathbb{F}_3$ 上不可约；
   - 周期：$\lvert \mathbb{F}_9^* \rvert = 3^2 - 1 = 8$，正因子为 $1, 2, 4, 8$。由降次式 $\alpha^2 = -2\alpha - 2 = \alpha + 1$（模 $3$），算得：
     $$
     \alpha^4 = (\alpha + 1)^2 = \alpha^2 + 2\alpha + 1 = (\alpha + 1) + 2\alpha + 1 = 3\alpha + 2 \equiv 2 = -1 \neq 1.
     $$
     因 $\alpha^4 \neq 1$，排除了 $1, 2, 4$，必有周期 **$e = o(\alpha) = 8 = 3^2 - 1$**，故 $f(x)$ 是本原多项式。
2. **求逆与共轭根**：
   - 由 $\alpha^2 + 2\alpha + 2 = 0 \implies \alpha(\alpha + 2) = -2 = 1$，立得 **$( \alpha + 2 )^{-1} = \alpha$**；
   - 共轭根 **$\alpha^3 = \alpha \cdot \alpha^2 = \alpha(\alpha + 1) = \alpha^2 + \alpha = (\alpha + 1) + \alpha = 2\alpha + 1$**。
3. **$5$ 级不可约 LFSR 周期**：因 $h(x) \neq x$ 在 $\mathbb{F}_2$ 上不可约，其周期 $e$ 满足 $e > 1$ 且 $e \mid (2^5 - 1) = 31$。由于 **$31$ 是素数**，必有 **$e = 31$**（$h(x)$ 自动为本原多项式），故任意非零初态输出序列的最小正周期为 **$31$**。

**易错提醒**：当 $2^n - 1$ 为梅森素数（如 $n = 2, 3, 5, 7$ 对应 $3, 7, 31, 127$）时，$\mathbb{F}_2$ 上的每一个 $n$ 次不可约多项式都自动是本原多项式，无需手算高次幂验真因子！

</details>
