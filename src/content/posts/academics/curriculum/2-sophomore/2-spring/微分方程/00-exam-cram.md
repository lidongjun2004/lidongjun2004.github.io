---
title: "速成 · 微分方程"
description: "串联一阶初等积分法、高阶线性与降阶、线性方程组矩阵指数及定性存在唯一延拓理论，提供跨章对照表、核心公式卡与北航期末八大题型套路。"
date: 2026-08-27
updated: 2026-12-02
tags: ["速成"]
---

北航春季《微分方程》期末卷（占总评 70%）的命题脉络非常稳定：**先认结构分类，再走固定化归流水线，最后严查除零丢解与存在区间边界**。整门课看似方法繁杂，实则只围绕四件事展开：

1. **一阶方程（第 1～6 讲）**：显式方程靠变量分离、积分因子或换元凑成全微分 $\mathrm{d}u = 0$；隐式方程 $F(x, y, y') = 0$ 靠引入斜率参数 $p = y'$ 拆出通解族与包络奇解。
2. **高阶方程（第 7～11 讲）**：线性方程利用“齐次 $n$ 维向量空间 $+$ 一个非齐次特解”锁死全部解（常系数与 Euler 方程走代数特征根与待定系数，一般情形走常数变易、Laplace 变换或幂级数）；高阶非线性方程一律靠缺项换元或凑全导数降阶。
3. **线性微分方程组（第 12～15 讲）**：把高阶与耦合问题压成一阶状态空间 $\mathbf{x}' = A(t)\mathbf{x} + \mathbf{f}(t)$，用基解矩阵 $\Phi(t)$ 和常系数矩阵指数 $\mathrm{e}^{At}$ 统管通解、常数变易与二维相图。
4. **定性与稳定性理论（第 16～17 讲）**：不求解析式，用 Picard 迭代与 Lipschitz 条件判存在唯一，用平衡解夹逼、比较定理与 Bellman 引理证全局延拓 $(-\infty, +\infty)$，用雅可比线性化与 Lyapunov 函数判平衡点稳定。

## 跨章核心概念咬合对照表

复习时最怕前面标量方程记一套、后面矩阵方程组又孤立背一套。下面三张表把全书最容易混淆的跨章映射与充要边界一次性焊牢：

### 1. 标量 $n$ 阶线性方程 vs $n$ 维一阶线性方程组全要素映射

| 核心要素 | 标量 $n$ 阶线性方程（首一化，$t \in I$） | $n$ 维一阶线性方程组（$t \in I$） |
| --- | --- | --- |
| 标准方程形式 | $y^{(n)} + a_1(t)y^{(n-1)} + \cdots + a_n(t)y = f(t)$ | $\mathbf{x}'(t) = A(t)\mathbf{x}(t) + \mathbf{f}(t)$ |
| 齐次解空间维数 | $n$ 维实线性空间，基本解组 $y_1, \dots, y_n$ | $n$ 维实线性空间，基解矩阵 $\Phi = [\mathbf{x}_1, \dots, \mathbf{x}_n]$ |
| Wronski 行列式 $W(t)$ | $\det\bigl(y_j^{(i-1)}(t)\bigr)_{n\times n}$（需逐阶求导凑 $n$ 行） | $\det\Phi(t) = \det[\mathbf{x}_1(t), \dots, \mathbf{x}_n(t)]$（无需再求导） |
| **Liouville 公式（注意正负号！）** | $W(t) = W(t_0)\exp\!\left(-\displaystyle\int_{t_0}^t a_1(s)\,\mathrm{d}s\right)$（**带负号**） | $W(t) = W(t_0)\exp\!\left(+\displaystyle\int_{t_0}^t \operatorname{tr} A(s)\,\mathrm{d}s\right)$（**带正号**） |
| 常系数标准基底 | 特征多项式 $P(\lambda) = 0$ 生成 $\mathrm{e}^{\lambda t}, t^k\mathrm{e}^{\lambda t}$ | 矩阵指数 $\mathrm{e}^{At} = \Phi(t)\Phi^{-1}(0)$（满足 $\mathrm{e}^{A\cdot 0} = E$） |
| 非齐次通解与常数变易 | $y = \sum C_i y_i + y_p$；解 $W \cdot \mathbf{C}' = (0, \dots, 0, f)^\mathsf{T}$ | $\mathbf{x} = \Phi(t)\mathbf{c} + \Phi(t)\displaystyle\int \Phi^{-1}(t)\mathbf{f}(t)\,\mathrm{d}t$ |

### 2. 初值问题右端函数 $f(x, y, \lambda)$ 光滑性阶梯与保证的结论

| 条件强弱层级（区域 $G$ 内） | 能保证什么核心性质 | 失效边界与经典反例 |
| --- | --- | --- |
| $f(x, y)$ 仅**连续** | 局部**至少存在一个解**（Peano 定理） | **不保证唯一**！反例：$y' = \lvert y\rvert^\alpha\ (0 < \alpha < 1),\ y(0) = 0$ 有无穷多解 |
| $f$ 连续 $+$ 关于 $y$ **局部 Lipschitz**（充分条件：$f_y$ 连续） | 局部解**存在且唯一**（Picard 定理）；可延拓至最大开区间 $(\alpha, \beta)$；对初值连续依赖 | **不保证全局 $(-\infty, +\infty)$ 存在**！反例：$y' = y^2,\ y(1) = 1$ 的解 $(2 - x)^{-1}$ 在 $x = 2$ 有限爆破 |
| 上述条件 $+$ 全平面**次线性增长** $\lvert f(x, y)\rvert \le a(x)\lvert y\rvert + b(x)$（或被两条常数解夹住有界） | 最大存在区间必为 **$(-\infty, +\infty)$**（全局存在唯一，无有限时间爆破） | 特别地，连续系数**线性**方程（或方程组）在系数整个连续开区间 $I$ 上自动全局存在唯一且无奇解 |
| $f, f_y, f_\lambda$ 均**连续** | 解 $\varphi(x; x_0, y_0, \lambda)$ 对初值 $(x_0, y_0)$ 与参数 $\lambda$ **连续可微**，满足线性变分方程 | 注意：$\lvert y\rvert$ 满足全局 Lipschitz（$L = 1$）保唯一，但在 $y = 0$ 不可偏导 |

### 3. Wronski 行列式 $W(t)$ 的双重身份防坑对照

- **随便给的 $n$ 个可微函数（或向量函数）**：单点 $W(t_0) \ne 0 \implies$ 在区间 $I$ 上**必线性无关**（考场判无关挑 $t_0 = 0$ 算行列式非零即秒杀！）；但 **$W(t) \equiv 0$ 推不出线性相关**（Peano 反例：$x^2$ 与 $x\lvert x\rvert$ 在 $(-1, 1)$ 上 $W \equiv 0$ 却线性无关）。
- **同一连续系数齐次线性方程（或方程组）的 $n$ 个解**：$W(t)$ 在连续区间 $I$ 上**要么处处非零（等价于构成基本解组），要么恒等于零（等价于线性相关）**！只要发现某组函数在区间内一点 $W(t_1) = 0$ 而在另一点非零（如 $y_2 = x^2\sin x$ 在 $x = 0$ 处 $y_2 = y_2' = y_2'' = 0$ 使 $W(0) = 0$），**它们绝对不可能是 $\mathbb{R}$ 上任何连续系数齐次线性方程的基本解组**！

## 全书核心公式与判据速查卡

### 一阶初等积分与奇解模块

1. **一阶线性方程** $y' + p(x)y = q(x)$：乘积分因子 $\mu(x) = \mathrm{e}^{\int p(x)\,\mathrm{d}x}$ 化为 $(\mu y)' = \mu q$，通解 $y = \mathrm{e}^{-\int p\,\mathrm{d}x}\left(C + \int q\mathrm{e}^{\int p\,\mathrm{d}x}\,\mathrm{d}x\right)$。
2. **Bernoulli 方程** $y' + p(x)y = q(x)y^n\ (n \ne 0, 1)$：先查 $n > 0$ 时的特解 **$y \equiv 0$**；再同除 $y^n$ 令 **$z = y^{1-n}$**，化为 $z' + (1 - n)p(x)z = (1 - n)q(x)$。
3. **Riccati 方程** $y' = P(x)y^2 + Q(x)y + R(x)$：已知特解 $y_1(x)$ 时，一步换元 **$y = y_1(x) + \frac{1}{z(x)}$** 直接化为关于 $z$ 的一阶线性方程 $z' + (2P y_1 + Q)z = -P$。
4. **恰当方程与三大高频积分因子**（对 $M\,\mathrm{d}x + N\,\mathrm{d}y = 0$，恰当充要判据 **$M_y = N_x$**）：
   - 只含 $x$：若 $\frac{M_y - N_x}{N} = \varphi(x) \implies \mu(x) = \mathrm{e}^{\int \varphi(x)\,\mathrm{d}x}$；
   - 只含 $y$：若 $\frac{N_x - M_y}{M} = \psi(y) \implies \mu(y) = \mathrm{e}^{\int \psi(y)\,\mathrm{d}y}$；
   - $M, N$ 同次齐次且 $xM + yN \not\equiv 0 \implies \mu(x, y) = \frac{1}{xM + yN}$；
   - 黄金全微分对：$\mathrm{d}(xy) = y\,\mathrm{d}x + x\,\mathrm{d}y$，$\mathrm{d}\!\left(\frac{y}{x}\right) = \frac{x\,\mathrm{d}y - y\,\mathrm{d}x}{x^2}$，$\mathrm{d}(x\mathrm{e}^y) = \mathrm{e}^y\,\mathrm{d}x + x\mathrm{e}^y\,\mathrm{d}y$。
5. **Clairaut 方程** $y = x p + f(p)$（$p = y'$）：直线族通解 **$y = Cx + f(C)$**；包络奇解参数组 **$\begin{cases} x = -f'(p) \\ y = -p f'(p) + f(p) \end{cases}$**。
6. **包络与奇解判别式**：
   - 曲线族 $\Phi(x, y, C) = 0$ 的 **$C$-判别式**：联立 $\Phi = 0,\ \Phi_C = 0$（需验非退化 $\Phi_x^2 + \Phi_y^2 \ne 0,\ x'(C)^2 + y'(C)^2 \ne 0$ 排除奇点轨迹）；
   - 微分方程 $F(x, y, p) = 0$ 的 **$p$-判别式**：联立 $F = 0,\ F_p = 0$ 消去 $p$（**候选曲线必须求导代回原方程验算确为真解**，排除切点轨迹！）。

### 高阶线性、Euler、降阶与 Laplace 模块

1. **Euler 方程对数换元** $\lvert x\rvert = \mathrm{e}^t$（记 $\vartheta = \frac{\mathrm{d}}{\mathrm{d}t}$）：

   $$
   x y' = \vartheta y, \qquad x^2 y'' = \vartheta(\vartheta - 1)y, \qquad x^3 y^{(3)} = \vartheta(\vartheta - 1)(\vartheta - 2)y
   $$

   解完关于 $t$ 的常系数方程后，将 $t$ 换回 $\ln\lvert x\rvert$、$\mathrm{e}^{rt}$ 换回 $\lvert x\rvert^r$。
2. **常系数非齐次待定系数定型表**（对 $P(D)y = f(x)$）：
   - 右端 $\mathrm{e}^{\alpha x} P_m(x)$：设 $y_p = x^k \mathrm{e}^{\alpha x}(A_0 x^m + \cdots + A_m)$，其中 $k$ 是 $\alpha$ 作为特征根的重数；
   - 右端 $\mathrm{e}^{\alpha x}[P_l(x)\cos\beta x + Q_r(x)\sin\beta x]$（$\beta > 0,\ m = \max(l, r)$）：设 $y_p = x^k \mathrm{e}^{\alpha x}\bigl[(A_0 x^m + \cdots + A_m)\cos\beta x + (B_0 x^m + \cdots + B_m)\sin\beta x\bigr]$，其中 $k$ 是复数 **$\alpha + \mathrm{i}\beta$ 整体**作为特征根的重数！
   - 纯指数重根逆算子秒杀：若 $\alpha$ 是 $k$ 重特征根，则 $\frac{1}{P(D)}\mathrm{e}^{\alpha x} = \frac{x^k}{P^{(k)}(\alpha)}\mathrm{e}^{\alpha x}$。
3. **二阶已知一齐次解 $y_1$ 求第二解（Liouville 公式，先化首一形 $y'' + P(x)y' + Q(x)y = 0$！）**：

   $$
   y_2(x) = y_1(x)\int \frac{\mathrm{e}^{-\int P(x)\,\mathrm{d}x}}{y_1^2(x)}\,\mathrm{d}x
   $$

   （三秒猜 $y_1$ 口诀：$1 + P + Q = 0 \implies \mathrm{e}^x$；$1 - P + Q = 0 \implies \mathrm{e}^{-x}$；$P + x Q = 0 \implies x$。）
4. **自治高阶缺 $x$ 降阶**：令 $p = y'$，**$y'' = p\frac{\mathrm{d}p}{\mathrm{d}y}$**（约去 $p$ 前必保住常值解 $y = C$！）；**高阶全导数词典**：$(xy')' = xy'' + y'$，$(yy')' = yy'' + (y')^2$，$\left(\frac{y'}{y}\right)' = \frac{yy'' - (y')^2}{y^2}$。
5. **Laplace 变换核心公式**：
   - 基础对：$\mathcal{L}[t^n] = \frac{n!}{s^{n+1}}$，$\mathcal{L}[\mathrm{e}^{at}] = \frac{1}{s - a}$，$\mathcal{L}[\cos\omega t] = \frac{s}{s^2 + \omega^2}$，$\mathcal{L}[\sin\omega t] = \frac{\omega}{s^2 + \omega^2}$；
   - 三大高频性质：$\mathcal{L}[f^{(n)}] = s^n F(s) - \sum_{k=0}^{n-1} s^{n-1-k} f^{(k)}(0)$；频移 $\mathcal{L}[\mathrm{e}^{at} f(t)] = F(s - a)$；像求导 **$\mathcal{L}[t^n f(t)] = (-1)^n F^{(n)}(s)$**；卷积 $\mathcal{L}[f * g] = F(s)G(s)$。

### 矩阵指数、定性与稳定性模块

1. **常系数系统复根与重根实解公式**（对 $\mathbf{x}' = A\mathbf{x}$）：
   - 复根 $\alpha + \mathrm{i}\beta$ 配复特征向量 $\mathbf{a} + \mathrm{i}\mathbf{b}$ $\implies$ 两个实解 $\mathrm{e}^{\alpha t}(\mathbf{a}\cos\beta t - \mathbf{b}\sin\beta t)$ 与 $\mathrm{e}^{\alpha t}(\mathbf{a}\sin\beta t + \mathbf{b}\cos\beta t)$；
   - $k$ 重实根 $\lambda_0$ 广义特征向量递推：解 $(A - \lambda_0 E)^k \mathbf{r}_0 = \mathbf{0}$，令 $\mathbf{r}_j = (A - \lambda_0 E)\mathbf{r}_{j-1}$，得解 $\mathrm{e}^{\lambda_0 t}(\mathbf{r}_0 + t\mathbf{r}_1 + \frac{t^2}{2!}\mathbf{r}_2 + \cdots)$。
2. **计算 $\mathrm{e}^{At}$ 三大快招**：
   - 通用归一化：$\mathrm{e}^{At} = \Phi(t)\Phi^{-1}(0)$（**右乘**！）；
   - 单一 $n$ 重根 $\lambda$ 幂零裂项（$N = A - \lambda E$）：$\mathrm{e}^{At} = \mathrm{e}^{\lambda t}(E + tN + \frac{t^2}{2!}N^2 + \cdots + \frac{t^{n-1}}{(n-1)!}N^{n-1})$；
   - $2 \times 2$ 复根 $\alpha \pm \mathrm{i}\beta$ 三角裂项：$\mathrm{e}^{At} = \mathrm{e}^{\alpha t}\left[\cos\beta t \cdot E + \frac{\sin\beta t}{\beta}(A - \alpha E)\right]$。
3. **Picard 步长与截断误差估计**：在 $R = \{\lvert x - x_0\rvert \le a, \lvert y - y_0\rvert \le b\}$ 上，$h = \min\{a, b/M\}$，误差 $\lvert\varphi(x) - \varphi_n(x)\rvert \le \frac{M L^n}{(n + 1)!}\lvert x - x_0\rvert^{n+1}$。
4. **解对初值的偏导公式**（$y = \varphi(x; x_0, y_0)$ 为 $y' = f(x, y),\ y(x_0) = y_0$ 的解）：

   $$
   \frac{\partial \varphi}{\partial y_0} = \exp\!\left(\int_{x_0}^x f_y\bigl(s, \varphi(s; x_0, y_0)\bigr)\,\mathrm{d}s\right), \qquad \frac{\partial \varphi}{\partial x_0} = -f(x_0, y_0)\,\exp\!\left(\int_{x_0}^x f_y\bigl(s, \varphi(s; x_0, y_0)\bigr)\,\mathrm{d}s\right)
   $$

5. **非线性系统平衡点稳定性判据**：算雅可比矩阵 $J(\mathbf{x}_*)$ 特征值——实部**全负**必渐近稳定；**有正**实部必不稳定；实部 $\le 0$ 且**含零实部**为临界情形，必须构造正定 Lyapunov 函数 $V(\mathbf{x}) > 0$ 看 $\dot{V} = \nabla V \cdot \mathbf{f}$（$\dot{V} \le 0$ 稳定，$\dot{V} < 0$ 渐近稳定，$\dot{V} > 0$ 不稳定）或换极坐标算绕一周净增量 $\Delta r$。

## 北航期末必考八大题型固定操作与防丢分清单

1. **一阶显式混排计算题**：拿到题先查能否直接分离变量（**第一步永远先列 $g(y_0) = 0$ 的水平常数解，检查最后能不能并入 $C$，并入不了必须单独补写！**） $\to$ 扫一眼 $y$ 或**对调后的 $x$** 是否一次（一阶线性 / Bernoulli） $\to$ 摆正 $M\,\mathrm{d}x + N\,\mathrm{d}y = 0$（别被题目故意把 $\mathrm{d}y$ 放前面骗了！）算 $\frac{M_y - N_x}{N}$ 和 $\frac{N_x - M_y}{M}$ 抓单变量积分因子 $\to$ 齐次 $u = y/x$ 或分式线性平移/打包。
2. **一阶隐式参数化题（如 $x\sqrt{1 \mp (y')^2} = a y'$）**：令 $p = y'$，对 $1 - p^2$ 设 $p = \sin t$、对 $1 + p^2$ 设 $p = \tan t$（限定 $t \in (-\frac{\pi}{2}, \frac{\pi}{2})$ 使 $\cos t > 0$！），由 $\mathrm{d}y = p\,\mathrm{d}x$ 积分后消参时**严查正负号**，切忌盲目两边平方引入异号增根！
3. **几何截距与正交轨线建模题**：切线横截距 $x - \frac{y}{y'}$、纵截距 $y - x y'$；列完方程常可变形为 Clairaut 方程 $y = xp + f(p)$，**直线族通解与包络奇解两支都要写全**！求正交轨线时**必须先彻底消去原参数 $C$** 再把 $y'$ 换为 $-\frac{1}{y'}$。
4. **常系数特征根拼图与待定系数题**：实系数方程见虚根 $\alpha + \mathrm{i}\beta$ **必补共轭根** $\alpha - \mathrm{i}\beta$；常数和多项式 $x^m$ 作为齐次解对应 $\lambda = 0$ 的重数至少为 $m + 1$。设非齐次特解时右端多块拆开各自定 $k$，正余弦必须成对配满最高次多项式。
5. **Euler 方程与变系数常数变易题**：非齐次 Euler 方程若右端是幂函数/对数，优先用 $\lvert x\rvert = \mathrm{e}^t$ 化常系数再用待定系数法；若用高阶常数变易法，**列方程组前第一步必须把首项最高阶导数系数除成 $1$**！
6. **高阶非线性降阶题**：先看有没有 $y$（缺 $y$ 令 $u = y^{(k)}$） $\to$ 再看有没有 $x$（缺 $x$ 令 $y'' = p\frac{\mathrm{d}p}{\mathrm{d}y}$，**约 $p$ 前先记下常数解 $y = C$**！） $\to$ 既有 $x$ 又有 $y$ 必是全导数凑导（盯紧 $xy'' + y'$、$yy'' \pm (y')^2$ 或令 $u = y - x$）。
7. **常系数线性方程组大题**：求完特征向量若遇非齐次常向量（且 $\det A \ne 0$），直接设常向量 $\mathbf{a}$ 代入秒求特解；若遇单重特征值共振 $\mathbf{p}\mathrm{e}^{\mu t}$，必须设 $(\mathbf{a}t + \mathbf{b})\mathrm{e}^{\mu t}$（不能漏 $+\mathbf{b}$！）。判二维结点相图渐近切向时，$t \to +\infty$ 贴着衰减较慢（$\lvert\lambda\rvert$ 较小）的特征直线进原点，焦点顺逆时针代 $(1, 0)$ 看 $y'$ 正负。
8. **最大存在区间与比较定理压轴证明题**：背牢第 17 讲四步夹逼模板（写明 $f, f_y$ 连续保局部存在唯一 $\to$ 指出两条常数解 $\to$ 反证相交违背唯一性故有界 $\to$ 引全平面延拓定理得 $(-\infty, +\infty)$）和比较定理首零点导数矛盾法。

## 跨章节串联自测实战题

下面精选 4 道融合北航近年真题精髓的跨模块综合题，考前闭卷独立做一遍，检验整门课是否真正融会贯通。

**综合自测 1（一阶复合积分因子 $+$ 高阶全导数降阶串联）**：已知一阶微分方程

$$
(x y^2 + y)\,\mathrm{d}x + (x^2 y - x)\,\mathrm{d}y = 0 \quad (x > 0,\ y > 0)
$$

存在仅依赖于乘积 $\omega = xy$ 的积分因子 $\mu = \mu(xy)$，且满足归一化条件 $\mu(1) = 1$。

1. 求出该积分因子 $\mu(xy)$ 以及原一阶方程的通解；
2. 将第 1 问所得单变量函数记为 $\mu(x)$（$x > 0$），求解二阶非线性微分方程 $y y'' - (y')^2 = \frac{y^2}{\mu(x)}\ (x > 0,\ y \ne 0)$ 的通解。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第 1 问既可套复合积分因子判据 $\frac{\mu'(\omega)}{\mu(\omega)} = \frac{M_y - N_x}{N\omega_x - M\omega_y}$，也可直接分组提取 $xy(y\,\mathrm{d}x + x\,\mathrm{d}y) + (y\,\mathrm{d}x - x\,\mathrm{d}y) = 0$；第 2 问两边同除以 $y^2$ 认出全导数 $\left(\frac{y'}{y}\right)'$！

**完整解答**：

1. **求积分因子 $\mu(xy)$ 与一阶通解**：记 $M = xy^2 + y,\ N = x^2 y - x$，$\omega = xy$（$\omega_x = y,\ \omega_y = x$）。计算：

   $$
   M_y - N_x = (2xy + 1) - (2xy - 1) = 2
   $$

   $$
   N\omega_x - M\omega_y = (x^2 y - x)y - (xy^2 + y)x = -2xy = -2\omega
   $$

   故 $\frac{\mu'(\omega)}{\mu(\omega)} = \frac{2}{-2\omega} = -\frac{1}{\omega}$，积分结合 $\mu(1) = 1$ 得

   $$
   \mu(\omega) = \frac{1}{\omega} \implies \mu(xy) = \frac{1}{xy}
   $$

   将原一阶方程两边同乘 $\frac{1}{xy}$：

   $$
   \left(y + \frac{1}{x}\right)\mathrm{d}x + \left(x - \frac{1}{y}\right)\mathrm{d}y = \mathrm{d}(xy) + \frac{\mathrm{d}x}{x} - \frac{\mathrm{d}y}{y} = 0
   $$

   积分得一阶方程通解（$x > 0, y > 0$）：

   $$
   xy + \ln\frac{x}{y} = C
   $$

2. **降阶求解二阶非线性方程**：由第 1 问知 $\mu(x) = \frac{1}{x}$，故 $\frac{y^2}{\mu(x)} = x y^2$。将二阶方程两边同除以 $y^2$：

   $$
   \frac{y y'' - (y')^2}{y^2} = x \iff \frac{\mathrm{d}}{\mathrm{d}x}\left(\frac{y'}{y}\right) = x
   $$

   积分一次得 $\frac{y'}{y} = \frac{1}{2}x^2 + C_1$，再积分一次得通解：

   $$
   \ln\lvert y\rvert = \frac{1}{6}x^3 + C_1 x + C_2
   $$

**易错提醒**：分组观察法在考场上更快：把原一阶式拆成 $xy\,\mathrm{d}(xy) + (y\,\mathrm{d}x - x\,\mathrm{d}y) = 0$，一眼看到第二块乘 $\frac{1}{xy}$ 就变成 $\frac{\mathrm{d}x}{x} - \frac{\mathrm{d}y}{y}$，连偏导公式都不用列！

</details>

**综合自测 2（非齐次 Euler 初值问题 $+$ Liouville 公式双重校验）**：给定二阶非齐次 Euler 初值问题（改编自北航 2018 秋期末第三大题）：

$$
\begin{cases}
x^2 y'' - 2x y' + 2y = 2x^3 \\
y(1) = 0,\quad y'(1) = 0
\end{cases} \quad (x > 0)
$$

1. 求出对应齐次方程的基本解组 $y_1(x), y_2(x)$，并分别用定义与 Liouville 公式计算其 Wronski 行列式 $W(x)$；
2. 求出上述非齐次初值问题的精确解。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：令 $x = \mathrm{e}^t$ 将原方程化为常系数非齐次方程求通解；用 Liouville 公式时切记先把首项除以 $x^2$ 得到 $a_1(x) = -\frac{2}{x}$！

**完整解答**：

1. **齐次基本解组与 Wronski 行列式校验**：在 $x > 0$ 上令 $x = \mathrm{e}^t$（$\vartheta = \frac{\mathrm{d}}{\mathrm{d}t}$），齐次指标方程为

   $$
   r(r - 1) - 2r + 2 = r^2 - 3r + 2 = (r - 1)(r - 2) = 0
   $$

   取基本解组 $y_1(x) = x,\ y_2(x) = x^2$。
   - 按定义直接计算：$W[x, x^2] = \begin{vmatrix} x & x^2 \\ 1 & 2x \end{vmatrix} = 2x^2 - x^2 = x^2$（在 $x_0 = 1$ 处 $W(1) = 1$）；
   - 按 Liouville 公式计算：将原方程首一化为 $y'' - \frac{2}{x}y' + \frac{2}{x^2}y = 2x$，则 $a_1(x) = -\frac{2}{x}$，故

     $$
     W(x) = W(1)\exp\!\left(-\int_1^x \left(-\frac{2}{s}\right)\mathrm{d}s\right) = 1 \cdot \mathrm{e}^{2\ln x} = x^2
     $$

     两者完全吻合！

2. **求非齐次初值问题的解**：在对数坐标 $x = \mathrm{e}^t$ 下，原方程化为常系数方程

   $$
   y''(t) - 3y'(t) + 2y(t) = 2\mathrm{e}^{3t}
   $$

   因 $\alpha = 3$ 不是特征根（$P(3) = (3 - 1)(3 - 2) = 2 \ne 0$），由逆算子法得特解 $y_p(t) = \frac{2}{P(3)}\mathrm{e}^{3t} = \mathrm{e}^{3t} = x^3$。故原方程通解为

   $$
   y(x) = C_1 x + C_2 x^2 + x^3
   $$

   代入 $x = 1$ 初值：

   $$
   \begin{cases}
   y(1) = C_1 + C_2 + 1 = 0 \\
   y'(1) = C_1 + 2C_2 + 3 = 0
   \end{cases} \implies C_2 = -2,\quad C_1 = 1
   $$

   所求唯一解为 $y(x) = x - 2x^2 + x^3 = x(x - 1)^2$。

**易错提醒**：化对数坐标 $x = \mathrm{e}^t$ 时，**原方程左边是不用除以 $x^2$ 的**（因为 $x^2 y''$ 整块直接等于 $\vartheta(\vartheta - 1)y$），所以右端直接把 $2x^3$ 写成 $2\mathrm{e}^{3t}$！只有用常数变易或 Liouville 公式时才需要除以首项 $x^2$，两套规矩千万别串台。

</details>

**综合自测 3（亏损重根矩阵指数 $\mathrm{e}^{At}$ $+$ 常数变易共振积分）**：考虑常系数非齐次线性微分方程组初值问题：

$$
\frac{\mathrm{d}\mathbf{x}}{\mathrm{d}t} = \begin{pmatrix} 1 & -1 \\ 1 & 3 \end{pmatrix}\mathbf{x} + \begin{pmatrix} 0 \\ \mathrm{e}^{2t} \end{pmatrix}, \qquad \mathbf{x}(0) = \begin{pmatrix} 1 \\ 0 \end{pmatrix}
$$

1. 求出系数矩阵 $A$ 的矩阵指数 $\mathrm{e}^{At}$；
2. 利用矩阵指数状态转移公式求出该初值问题的精确解（可顺手思考用 Laplace 变换如何验证）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先算迹 $\tau = 4$、行列式 $\Delta = 4$，发现 $A$ 有二重特征根 $\lambda = 2$！直接用**幂零裂项法** $N = A - 2E$ 十秒写出 $\mathrm{e}^{At}$，再代卷积积分 $\mathbf{x}(t) = \mathrm{e}^{At}\mathbf{x}_0 + \int_0^t \mathrm{e}^{A(t-s)}\mathbf{f}(s)\,\mathrm{d}s$，里面的指数 $\mathrm{e}^{2(t-s)}\mathrm{e}^{2s} = \mathrm{e}^{2t}$ 直接提到积分号外变成纯多项式积分！

**完整解答**：

1. **幂零裂项求 $\mathrm{e}^{At}$**：特征方程 $\det(\lambda E - A) = (\lambda - 1)(\lambda - 3) + 1 = \lambda^2 - 4\lambda + 4 = (\lambda - 2)^2 = 0$，二重特征值 $\lambda = 2$。
   令 $N = A - 2E = \begin{pmatrix} -1 & -1 \\ 1 & 1 \end{pmatrix}$，易见 $N^2 = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix} = O$。故

   $$
   \mathrm{e}^{At} = \mathrm{e}^{2t}(E + tN) = \mathrm{e}^{2t}\begin{pmatrix} 1 - t & -t \\ t & 1 + t \end{pmatrix}
   $$

2. **用 Duhamel 常数变易公式求初值解**：
   - 自由初值响应：$\mathrm{e}^{At}\mathbf{x}_0 = \mathrm{e}^{2t}\begin{pmatrix} 1 - t & -t \\ t & 1 + t \end{pmatrix}\begin{pmatrix} 1 \\ 0 \end{pmatrix} = \mathrm{e}^{2t}\begin{pmatrix} 1 - t \\ t \end{pmatrix}$；
   - 受迫外力响应：计算被积向量

     $$
     \mathrm{e}^{A(t - s)}\mathbf{f}(s) = \mathrm{e}^{2(t - s)}\begin{pmatrix} 1 - (t - s) & -(t - s) \\ t - s & 1 + (t - s) \end{pmatrix}\begin{pmatrix} 0 \\ \mathrm{e}^{2s} \end{pmatrix} = \mathrm{e}^{2t}\begin{pmatrix} -(t - s) \\ 1 + t - s \end{pmatrix}
     $$

     对 $s$ 从 $0$ 到 $t$ 积分（令 $u = t - s$，则 $\int_0^t u\,\mathrm{d}u = \frac{1}{2}t^2$）：

     $$
     \int_0^t \mathrm{e}^{A(t - s)}\mathbf{f}(s)\,\mathrm{d}s = \mathrm{e}^{2t}\begin{pmatrix} -\dfrac{1}{2}t^2 \\[6pt] t + \dfrac{1}{2}t^2 \end{pmatrix}
     $$

   两项相加，得唯一精确解：

   $$
   \mathbf{x}(t) = \mathrm{e}^{2t}\begin{pmatrix} 1 - t - \dfrac{1}{2}t^2 \\[6pt] 2t + \dfrac{1}{2}t^2 \end{pmatrix}
   $$

**易错提醒**：看！当右端 $\mathrm{e}^{2t}$ 撞上亏损二重特征值 $\lambda = 2$ 时，如果硬设待定向量得设二次多项式 $(\mathbf{a}_2 t^2 + \mathbf{a}_1 t + \mathbf{a}_0)\mathrm{e}^{2t}$ 解六个未知数；而先用幂零裂项十秒写出 $\mathrm{e}^{At}$ 再走积分卷积，$\mathrm{e}^{-2s}$ 与 $\mathrm{e}^{2s}$ 自动抵消成口算多项式积分，快准稳完胜！

</details>

**综合自测 4（全局存在区间证明 $+$ 初值变分偏导 $+$ 渐近稳定性贯通）**：考虑一阶非线性微分方程

$$
\frac{\mathrm{d}y}{\mathrm{d}x} = (4 - y^2)\mathrm{e}^x
$$

1. 证明：对任意 $x_0 \in \mathbb{R}$ 和任意 $y_0 \in [-2, 2]$，满足 $y(x_0) = y_0$ 的解 $y = \varphi(x; x_0, y_0)$ 唯一存在，且最大存在区间为 $(-\infty, +\infty)$；
2. 不求通解公式，利用变分方程计算在基准初值 $(x_0, y_0) = (0, 2)$ 处的偏导数 $\left.\frac{\partial \varphi}{\partial x_0}\right\rvert_{(0, 2)}$ 与 $\left.\frac{\partial \varphi}{\partial y_0}\right\rvert_{(0, 2)}$，并解释当 $x \to +\infty$ 时 $\left.\frac{\partial \varphi}{\partial y_0}\right\rvert_{(0, 2)} \to 0$ 的几何含义。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第 1 问套常数解 $y = \pm 2$ 夹逼模板；第 2 问抓基准解 $\varphi(x; 0, 2) \equiv 2$ 代入初值偏导指数公式！

**完整解答**：

1. **证明最大存在区间为 $(-\infty, +\infty)$**：
   - 记 $f(x, y) = (4 - y^2)\mathrm{e}^x$。因 $f$ 与偏导数 $f_y(x, y) = -2y\mathrm{e}^x$ 在全平面 $\mathbb{R}^2$ 上连续，满足局部 Lipschitz 条件，故过任意 $(x_0, y_0)$ 的初值问题解唯一存在，记最大存在区间为 $(\alpha, \beta)$。
   - 注意 $y \equiv 2$ 与 $y \equiv -2$ 都是定义在 $\mathbb{R}$ 上的常数解。若 $y_0 = \pm 2$，由唯一性知 $\varphi(x) \equiv \pm 2$，定义域显然为 $\mathbb{R}$；若 $-2 < y_0 < 2$，由唯一性知解曲线不能与 $y \equiv \pm 2$ 相交，故在 $(\alpha, \beta)$ 上恒有 $-2 < \varphi(x) < 2$（即 $\lvert\varphi(x)\rvert < 2$ 有界）。
   - 由全平面延拓定理推论，有界饱和解不可能在有限端点停止，故 $\alpha = -\infty,\ \beta = +\infty$，最大存在区间为 $(-\infty, +\infty)$。

2. **计算初值偏导数**：
   - 过 $(0, 2)$ 的基准解为常数解 $\varphi(x; 0, 2) \equiv 2$。
   - 此时 $f(0, 2) = (4 - 4)\mathrm{e}^0 = 0$，且沿基准解 $f_y(s, 2) = -2(2)\mathrm{e}^s = -4\mathrm{e}^s$。
   - 代入变分公式：

     $$
     \left.\frac{\partial \varphi}{\partial x_0}\right\rvert_{(0, 2)} = -f(0, 2)\exp\!\left(\int_0^x (-4\mathrm{e}^s)\,\mathrm{d}s\right) = 0
     $$

     $$
     \left.\frac{\partial \varphi}{\partial y_0}\right\rvert_{(0, 2)} = \exp\!\left(\int_0^x (-4\mathrm{e}^s)\,\mathrm{d}s\right) = \mathrm{e}^{4(1 - \mathrm{e}^x)}
     $$

   - **几何含义**：$\frac{\partial \varphi}{\partial y_0}$ 刻画了初始纵坐标 $y_0$ 在 $2$ 附近的微小扰动 $\Delta y_0$ 随 $x$ 增大后的纵向偏离倍率 $\Delta y(x) \approx \mathrm{e}^{4(1 - \mathrm{e}^x)}\Delta y_0$。当 $x \to +\infty$ 时该倍率双指数衰减至 $0$，说明 $y = 2$ 附近的邻近积分曲线全部迅速渐近贴合向平衡线 $y = 2$（即上平衡解 $y = 2$ 在正向是强吸引的！）。

**易错提醒**：积分 $\int_0^x (-4\mathrm{e}^s)\,\mathrm{d}s = -4(\mathrm{e}^x - \mathrm{e}^0) = 4 - 4\mathrm{e}^x$，下限 $s = 0$ 代入 $\mathrm{e}^0 = 1$ 切勿漏掉！代 $x = 0$ 验证 $\mathrm{e}^{4(1 - 1)} = 1$ 即可一秒锁对。

</details>
