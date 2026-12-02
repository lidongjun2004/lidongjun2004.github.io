---
title: "动力系统考前速成"
description: "按北航期末真题结构串联一维相线、四类分岔、圆周流、二维相图、极限环证明与排除、逻辑斯蒂映射、洛伦兹系统与面包师分形维数的全套固定解题套路"
date: 2026-08-24
updated: 2026-12-03
tags: ["速成"]
---

如果你离期末考试只剩一两天，或者刚把 13 篇讲义通读完想把零散的定理拧成考场上的条件反射，这篇速成就是为你准备的作战沙盘。

翻开北航近几年的《动力系统》期末真题（满分 100 分，8 道解答与证明大题），卷面排布规律非常稳定：

- **第 1～3 题（约 25～30 分）**：一维直线流不动点与相图（常含 $f'(x^*)=0$ 半稳定点）、圆周非均匀振子 $\dot{\theta} = \omega - a\sin\theta$（或 $\cos\theta$）、一维分岔判类型与曲线相切求临界值 $r_c$；
- **第 4～6 题（约 40～45 分）**：二维（或三维）常系数线性系统分类画相图/求通解、二维非线性零增长线与雅可比分类、极坐标换元求圆形极限环、证明闭轨不存在（Dulac / Lyapunov / 梯度场 + 指标理论）与闭轨存在（Poincaré–Bendixson）；
- **第 7～8 题（约 30～35 分）**：一维离散映射（逻辑斯蒂映射求不动点、周期-2 环及 $3 < r < 1+\sqrt{6}$ 稳定性）+ 三维洛伦兹系统四连问（不动点、$r_c=1$ 叉式分岔、散度定理证体积指数收缩、代入 $\lambda=i\omega$ 求 $r_H$）或耗散面包师映射证分形吸引子并算盒维数 $1 - \frac{\ln 2}{\ln a}$。

下面我直接按“跨章防混咬合表 $\to$ 八大母题固定得分步骤 $\to$ 考前十分钟防坑清单 $\to$ 跨章全真串联自测题”四个模块把所有干货铺开。

## 一、跨章核心概念防混咬合总表

考场上最可惜的失分往往来自把连续流与离散映射、保守系统与梯度系统的判据张冠李戴。先把下面三张表记牢：

### 1. 连续自治流 vs 离散迭代映射

| 对比维度 | 一维连续流 $\dot{x} = f(x)$ | 一维离散映射 $x_{n+1} = F(x_n)$ | 高维连续流 $\dot{\boldsymbol{x}} = \boldsymbol{f}(\boldsymbol{x})$ | 高维离散映射 $\boldsymbol{x}_{n+1} = \boldsymbol{F}(\boldsymbol{x}_n)$ |
| --- | --- | --- | --- | --- |
| 不动点方程 | $f(x^*) = 0$ | $F(x^*) = x^*$ | $\boldsymbol{f}(\boldsymbol{x}^*) = \boldsymbol{0}$ | $\boldsymbol{F}(\boldsymbol{x}^*) = \boldsymbol{x}^*$ |
| 线性稳定充要条件 | $f'(x^*) < 0$ | $\lvert F'(x^*) \rvert < 1$ | $J(\boldsymbol{x}^*)$ 所有特征值 $\operatorname{Re}\lambda_i < 0$ | $J(\boldsymbol{x}^*)$ 所有特征值 $\lvert\lambda_i\rvert < 1$ |
| 非双曲失效边界 | $f'(x^*) = 0$ | $F'(x^*) = +1$ 或 $-1$ | 存在 $\operatorname{Re}\lambda_i = 0$（零根或纯虚根） | 存在 $\lvert\lambda_i\rvert = 1$ |
| 体积/面积耗散判据 | — | — | 散度 $\nabla\cdot\boldsymbol{f} < 0$ | 行列式绝对值 $\lvert\det J\rvert < 1$ |
| 能否产生混沌吸引子 | 绝无（单调无周期） | 能（如 $r=4$ 逻辑斯蒂映射） | $n=2$ 绝无（P–B 定理限制）；**至少需 $n \ge 3$** | $n=2$ 可逆映射即可（如埃农映射、面包师映射） |

### 2. 四类特殊平面系统的性质与闭轨态度

| 系统类型 | 识别判据 | 中心与吸引子特征 | 能否有孤立极限环 |
| --- | --- | --- | --- |
| 梯度系统 $\dot{\boldsymbol{x}} = -\nabla V$ | 单连通域上 $\dfrac{\partial f}{\partial y} = \dfrac{\partial g}{\partial x}$ | $J$ 必为实对称阵（无焦点、无中心），沿轨 $\dot{V} = -\lVert\nabla V\rVert^2 \le 0$ | **绝无任何闭轨** |
| 保守/哈密顿系统 $\dot{x}=H_y,\ \dot{y}=-H_x$ | 散度 $\dfrac{\partial f}{\partial x} + \dfrac{\partial g}{\partial y} = 0$（存在非常数守恒量 $E$） | 面积守恒，**绝无渐近稳定吸引子**；$E$ 的严格极值孤立不动点必为**非线性真中心** | 无孤立吸引极限环（闭轨成连续族） |
| 时间可逆系统（对 $x$ 轴） | $f(x, -y) = -f(x, y)$ 且 $g(x, -y) = g(x, y)$ | 对称轴 $y=0$ 上的线性中心必为**非线性真中心** | 对称轴外允许吸引/排斥成对共存 |
| 耗散系统（常负散度） | $\nabla\cdot\boldsymbol{f} \equiv -c < 0$ | 面积/体积按 $e^{-ct}$ 指数收缩至 $0$，无完全排斥源点 | 二维单连通域恒负散度由 Bendixson 排除闭轨；**三维允许奇怪吸引子**！ |

### 3. 各维数自治流吸引子的李雅普诺夫指数谱指纹

- 三维稳定不动点：$(-, -, -)$，维数 $0$；
- 三维稳定极限环：$(0, -, -)$，维数 $1$；
- 三维稳定二维准周期环面：$(0, 0, -)$，维数 $2$；
- 三维洛伦兹型奇怪吸引子：**$(+, 0, -)$** 且 $\lambda_1 + 0 + \lambda_3 < 0$，Kaplan–Yorke 维数 $D_{KY} = 2 + \dfrac{\lambda_1}{\lvert\lambda_3\rvert} \in (2, 3)$。

## 二、八大必考题型考场固定分步清单

### 题型 1：一维直线流与圆周非均匀振子

1. **直线流 $\dot{x} = f(x)$**：
   - 解 $f(x^*) = 0$ 求全部不动点；
   - 算 $f'(x^*)$：$f'(x^*) < 0$ 稳定（实心点），$f'(x^*) > 0$ 不稳定（空心圈）；
   - **遇到 $f'(x^*) = 0$**：必须写明“线性稳定性分析失效”，然后写出 $x^*$ 左右两侧区间的 $f(x)$ 正负号（左正右负稳定、左负右正不稳定、同正或同负为**半稳定**！如 2024 秋真题 $\dot{x} = x^2(3-x)$ 中 $0$ 半稳定、$3$ 稳定）；
   - 画 $x(t)$ 曲线时，拐点由 $\ddot{x} = f'(x)f(x) = 0 \implies f'(x) = 0$ 决定。
2. **圆周流 $\dot{\theta} = \omega - a\sin\theta$（或 $\omega - a\cos\theta$，$\theta \in [0, 2\pi)$）**：
   - 注意 $0$ 和 $2\pi$ 是**同一个点**，绝不重复计数；
   - 当 $\lvert\omega\rvert < \lvert a\rvert$ 时有**两个不动点**（一稳一不稳，系统**锁相**）：对 $\omega - a\sin\theta$ 导数为 $-a\cos\theta$；对 $\omega - a\cos\theta$ 导数为 **$+a\sin\theta$**（当场求导，别死背象限！）；
   - 当 $\lvert\omega\rvert > \lvert a\rvert$ 时**无不动点**，圆周持续非均匀旋转，精确周期公式（万能代换 $u = \tan\frac{\theta}{2}$）：

$$
T = \int_0^{2\pi} \frac{d\theta}{\omega - a\sin\theta} = \frac{2\pi}{\sqrt{\omega^2 - a^2}} \qquad (\omega > a > 0)
$$

### 题型 2：一维四类分岔判定与曲线相切法

拿到含参方程 $\dot{x} = f(x, r)$：

1. **找候选分岔点**：联立 **$f(x_c, r_c) = 0$** 与 **$f_x(x_c, r_c) = 0$**（对超越方程如 $\dot{x} = r - 2x - e^{-x}$，拆成直线 $y = r - 2x$ 与曲线 $y = e^{-x}$ 相切：函数值相等 + 导数相等，解得 $x_c = -\ln 2,\ r_c = 2 - 2\ln 2$！）；
2. **定分岔类型与画分岔图**（横轴 $r$、纵轴 $x^*$，**稳定画实线、不稳定画虚线**）：
   - **鞍结分岔**（标准形 $\dot{x} = r - x^2$）：临界点一侧 $0$ 个不动点，另一侧 $2$ 个（一稳一不稳），偏导满足 $f_r \ne 0,\ f_{xx} \ne 0$；
   - **跨临界分岔**（标准形 $\dot{x} = rx - x^2$）：恒有固定不动点（如 $x_1^* = 0$），与移动分支（如 $\dot{x} = x(r - e^{2x})$ 中的 $x_2^* = \frac{1}{2}\ln r$）在 $r_c$ 相交并**互换稳定性**（不动点总数不变！）；
   - **超临界叉式分岔**（标准形 $\dot{x} = rx - x^3$）：奇对称，临界点处高阶三次项为**负**（$-x^3$），原点失稳同时长出一对**稳定**对称分支；
   - **亚临界叉式分岔**（标准形 $\dot{x} = rx + x^3$）：奇对称，临界点处高阶三次项为**正**（$+x^3$，小心如 $rx - \frac{x}{1+x^2} = (r-1)x + x^3 - \dots$ 实为亚临界！），不稳定对称分支撞向稳定原点使其失稳，加 $-x^5$ 后产生外侧鞍结分岔与双稳滞后回线。

### 题型 3：二维线性相图手绘与三维线性通解

对 $\dot{\boldsymbol{x}} = A\boldsymbol{x}$，先算 **$\tau = \operatorname{tr}A$**、**$\Delta = \det A$**、**$D = \tau^2 - 4\Delta$**：

1. **$\Delta < 0$ $\implies$ 鞍点**（必考作图题！）：解出负特征值 $\lambda_1 < 0$ 对应稳定特征直线（箭头指入原点）与正特征值 $\lambda_2 > 0$ 对应不稳定特征直线（箭头指出原点），写出两条直线解析式 $y = k_1 x,\ y = k_2 x$，再在四扇区补双曲线；
2. **$\Delta > 0,\ D > 0$ $\implies$ 结点**（$\tau < 0$ 稳定结点，$\tau > 0$ 不稳定结点）：算出两条特征直线后，**弯曲轨线在靠近原点处务必画成与“$\lvert\lambda\rvert$ 较小（慢方向）”的那条特征直线相切**！
3. **$\Delta > 0,\ D < 0$ $\implies$ 焦点或中心**（$\tau < 0$ 稳定焦点，$\tau > 0$ 不稳定焦点，$\tau = 0$ 线性中心）：代测试点 $(1, 0)$ 看 $\dot{y} = c$ 的正负定旋转方向（$c > 0$ 逆时针，$c < 0$ 顺时针）；
4. **$D = 0$ 重根**：$A = \lambda I$ 为星形结点；$A \ne \lambda I$ 为退化结点，用 $(A - \lambda I)\boldsymbol{v}_2 = \boldsymbol{v}_1$ 写出通解 $e^{\lambda t}[c_1\boldsymbol{v}_1 + c_2(t\boldsymbol{v}_1 + \boldsymbol{v}_2)]$。

### 题型 4：二维非线性相平面与“线性中心”真伪鉴定

1. 联立 $f(x, y) = 0,\ g(x, y) = 0$ 求所有不动点（分类讨论，**严禁约去含变量的公因式**漏解！）；
2. 写出通式雅可比 $J(x, y) = \begin{pmatrix} f_x & f_y \\ g_x & g_y \end{pmatrix}$，**逐点代值**分类：双曲点（$\Delta \ne 0$ 且非 $\tau = 0, \Delta > 0$）由 Hartman–Grobman 定理直接定案；
3. **若某点算出 $\tau = 0,\ \Delta > 0$（线性中心）**，必须二选一追查到底：
   - **往焦点方向查**：算 $r\dot{r} = x\dot{x} + y\dot{y}$，若去心邻域内定号（如 $-x^4 \le 0$ 且不卡在 $y$ 轴上），实为稳定/不稳定焦点；
   - **往真中心方向证**：找非常数守恒量 $E(x, y)$ 验证该点为严格极值点，或验证时间可逆对称性（如 $f(x,-y) = -f(x,y),\ g(x,-y) = g(x,y)$ 且不动点在对称轴 $y=0$ 上）。

### 题型 5：极坐标换元秒杀极限环题

默写两行换元公式：

$$
r\dot{r} = x\dot{x} + y\dot{y}, \qquad \dot{\theta} = \frac{x\dot{y} - y\dot{x}}{r^2}
$$

若化为 $\dot{r} = R(r),\ \dot{\theta} = 1$：

- $r^* = 0$ 对应原点不动点；
- 每个正根 $r_k^* > 0$ 对应圆 $x^2 + y^2 = (r_k^*)^2$ 极限环：**必须分别检查 $r < r_k^*$（内侧）和 $r > r_k^*$（外侧）的 $\dot{r}$ 正负号**！内正外负为稳定极限环；内负外正为不稳定极限环；两侧同正（如 $\dot{r} = r(r-1)^2$）或同负为**半稳定极限环**！

### 题型 6：证明“无闭轨”与“有闭轨”标准模板

1. **证无闭轨（三剑客 + 指标收口）**：
   - **Dulac 准则**：写齐“① 区域 $D$ **单连通**；② $B, f, g \in C^1(D)$；③ $\frac{\partial(Bf)}{\partial x} + \frac{\partial(Bg)}{\partial y}$ 在 $D$ 内定号且不恒为零”（第一象限种群题优先试 $B = \frac{1}{xy}$；二阶含 $\dot{x}^2$ 题试 $B = e^{kx}$）；若要推至全平面，补写“坐标轴 $x=0,\ y=0$ 为不变集不可横穿 + 其余开象限内无不动点（或指标和不为 $+1$）”；
   - **Lyapunov 函数法**（二维/三维通吃）：设 $V = x^2 + ay^2 + bz^2$（或 $x^{2m} + ay^{2n}$），展开 $\dot{V}$ 令所有不定号交叉项系数等于 $0$ 解出正数 $a, b > 0$，证得非原点处 $\dot{V} < 0$；
   - **梯度系统**：证 $f_y \equiv g_x$，写 $\dot{\boldsymbol{x}} = -\nabla V \implies \dot{V} = -\lVert\nabla V\rVert^2 < 0$。
2. **证有闭轨**：
   - **Poincaré–Bendixson 捕获环域**：用 $x^2 + y^2 = r^2$ 不等式夹逼 $L(r) \le r\dot{r} \le U(r)$，找 $r_{\min} > 0$ 使 $L(r_{\min}) > 0$（内圆向外）、$r_{\max} > r_{\min}$ 使 $U(r_{\max}) < 0$（外圆向内），**务必补证闭圆环 $r_{\min} \le r \le r_{\max}$ 上没有任何不动点**！（若内外全往外逃，做时间反演 $t \mapsto -t$ 抓不稳定极限环）；
   - **Liénard 定理**（证唯一稳定极限环）：核对 $\ddot{x} + f(x)\dot{x} + g(x) = 0$ 中 ① $g$ 奇且 $x>0$ 时 $g>0$；② $f$ 偶；③ $F(x) = \int_0^x f(s)\,ds$ 在 $(0,+\infty)$ 唯一零点 $a$，$(0,a)$ 上负、$(a,+\infty)$ 上正且严格递增趋于 $+\infty$。

### 题型 7：一维离散映射与逻辑斯蒂周期-2 环必背链条

对 $x_{n+1} = f(x_n) = rx_n(1 - x_n)$：

1. 不动点：$x_1^* = 0$（$f'(0) = r$，$0 \le r < 1$ 稳定），$x_2^* = 1 - \frac{1}{r}$（$r \ge 1$ 有意义，$f'(x_2^*) = 2 - r$，**$1 < r < 3$ 稳定**）；
2. **求周期-2 点 $p, q$**：列 $f(f(x)) - x = 0 \implies r^3 x^4 - 2r^3 x^3 + r^2(r+1)x^2 - (r^2-1)x = 0$，**除以已知一周期不动点因式 $x\big(rx - (r - 1)\big)$**，化为二次方程：

   $$
   r^2 x^2 - r(r + 1)x + (r + 1) = 0 \implies p, q = \frac{r + 1 \pm \sqrt{(r + 1)(r - 3)}}{2r} \quad (r > 3)
   $$

3. **判周期-2 环稳定性**：用链式法则与韦达定理 $p + q = \frac{r+1}{r},\ pq = \frac{r+1}{r^2}$ 算整圈乘子：

   $$
   \Lambda = (f^2)'(p) = f'(p)f'(q) = r^2\big[1 - 2(p + q) + 4pq\big] = 4 + 2r - r^2
   $$

   解 $\lvert 4 + 2r - r^2 \rvert < 1 \implies$ **$3 < r < 1 + \sqrt{6}$ 时周期-2 环线性稳定**！
4. 一维映射李雅普诺夫指数：$\lambda = \lim_{n\to\infty}\frac{1}{n}\sum_{k=0}^{n-1}\ln\lvert f'(x_k)\rvert$（稳定 $p$-周期轨有 $\lambda = \frac{1}{p}\ln\lvert (f^p)'(x_0)\rvert < 0$；混沌有 $\lambda > 0$）。

### 题型 8：洛伦兹系统四连问与面包师映射盒维数默写卡

1. **洛伦兹系统** $\dot{x} = \sigma(y - x),\ \dot{y} = rx - y - xz,\ \dot{z} = xy - bz\ (\sigma, r, b > 0,\ \sigma > b + 1)$：
   - **不动点与叉式分岔**：$P_0 = (0, 0, 0)$ 恒存在（$0 < r < 1$ 全局稳定，可用 $V = \frac{1}{\sigma}x^2 + y^2 + z^2$ 证）；**$r_c = 1$ 发生超临界叉式分岔**，$r > 1$ 出现 $C^\pm = \left(\pm\sqrt{b(r-1)}, \pm\sqrt{b(r-1)}, r-1\right)$；
   - **体积指数收缩**：$\dot{V} = \oiint_S (\boldsymbol{f}\cdot\boldsymbol{n})\,dA = \iiint_\Omega (\nabla\cdot\boldsymbol{f})\,dV$，因 $\nabla\cdot\boldsymbol{f} = -\sigma - 1 - b < 0$，故 **$V(t) = V(0)e^{-(\sigma + 1 + b)t}$**；
   - **$C^\pm$ 特征方程与亚临界 Hopf 临界值 $r_H$**：由 $J(C^\pm) = \begin{pmatrix} -\sigma & \sigma & 0 \\ 1 & -1 & -x^* \\ x^* & x^* & -b \end{pmatrix}$ 展开得

   $$
   \lambda^3 + (\sigma + b + 1)\lambda^2 + b(\sigma + r)\lambda + 2\sigma b(r - 1) = 0
   $$

     代入 $\lambda = i\omega\ (\omega > 0)$ 拆虚实部得 $\omega^2 = b(\sigma + r)$ 与 $(\sigma + b + 1)\omega^2 = 2\sigma b(r - 1)$，消去 $\omega^2$ 解得：

   $$
   r_H = \sigma\frac{\sigma + b + 3}{\sigma - b - 1} \qquad \left(\sigma = 10,\ b = \frac{8}{3} \implies r_H = \frac{470}{19} \approx 24.74\right)
   $$

2. **耗散面包师映射**（$0 < a < \frac{1}{2}$）：
   - 第 $n$ 次迭代像 $B^n(S)$ 由 **$2^n$ 条水平长 $1$、竖直高 $a^n$ 的互不相交条带**组成，满足 $B^{n+1}(S) \subset B^n(S)$；
   - 极限集 $A = \bigcap_{n=0}^\infty B^n(S)$ 在每条带内均有线段，故任意初值满足 $\operatorname{dist}(B^n(x_0, y_0), A) \le a^n \to 0$，全局吸引；
   - 取方盒边长 $\varepsilon_n = a^n$，每条带需 $a^{-n}$ 个方盒，共需 $N(\varepsilon_n) = 2^n a^{-n}$ 个方盒，盒维数为：

$$
d_{\text{box}}(A) = \lim_{n\to\infty} \frac{\ln(2^n a^{-n})}{\ln(a^{-n})} = 1 - \frac{\ln 2}{\ln a} = 1 + \frac{\ln 2}{\ln(1/a)}
$$

## 三、考前十分钟十大丢分雷区自检

1. 看到 $x_{n+1} = F(x_n)$ 千万别令 $F(x) = 0$ 求不动点，也千万别用 $F'(x^*) < 0$ 判稳定——是 **$F(x^*) = x^*$** 和 **$\lvert F'(x^*) \rvert < 1$**！
2. 一维流算出 $f'(x^*) = 0$（或二维算出 $\tau = 0, \Delta > 0$）时，绝不能写“稳定”或“中性稳定”了事，必须回原非线性项定真身。
3. 画一维分岔图时横轴是参数 $r$、纵轴是 $x^*$，**稳定实线、不稳定虚线**必须区分清楚。
4. 画二维实特征值相图（鞍点、结点）时，**必须算出特征向量并写出特征直线解析式**，不能只徒手画几根弯线。
5. 求二维非线性不动点解联立方程时，遇到 $x(\dots) = 0$ 必须分“$x = 0$”和“$(\dots) = 0$”两支讨论，直接约掉 $x$ 必漏掉轴上平衡点。
6. 用极坐标求得圆形闭轨 $r^* = 1$ 后，内外两侧的 $\dot{r}$ 符号都要验，提防 $r(r - 1)^2$ 这类**半稳定极限环**。
7. 写 Dulac 准则证明题，卷面上必须出现“**单连通区域**”五个字！
8. 写 Poincaré–Bendixson 捕获域证明题，夹出内外圆后必须补证“**环域内不含任何不动点**”！
9. 洛伦兹系统里 $r_c = 1$ 是原点的**叉式分岔**，$r_H = \frac{\sigma(\sigma+b+3)}{\sigma-b-1}$ 是非零平衡点 $C^\pm$ 的**亚临界 Hopf 分岔**，别把两个临界值答串。
10. 闭轨自身指标恒为 $+1$，鞍点指标为 $-1$，结点/焦点/中心指标均为 $+1$；内部指标和公式是 $N + F + C - S = 1$（鞍点前面是减号！）。

---

## 四、跨章节全真串联冲刺自测题

**冲刺题 1（一维分岔 + 圆周流周期积分串联）**：
(1) 讨论一维含参系统 $\dot{x} = r + x - \ln(1 + x)$（定义域 $x > -1$）随实参数 $r$ 变化时经历的分岔类型，求出分岔点 $(x_c, r_c)$ 并说明 $r$ 在临界值两侧时不动点的个数与稳定性；
(2) 设圆周上的非均匀振子满足 $\dot{\theta} = r - 2\cos\theta\ (\theta \in [0, 2\pi))$。求当 $r = 1$ 时系统的不动点与稳定性；求当 $r = \frac{5}{2}$ 时系统绕圆周旋转一周的精确周期 $T$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第 (1) 问联立 $f = 0$ 与 $f_x = 0$ 找直线 $y = r + x$ 与对数曲线 $y = \ln(1 + x)$ 的切点；第 (2) 问小心 $-\cos\theta$ 求导变成 $+\sin\theta$！

**完整解答**：

**(1) 一维鞍结分岔分析**：
令 $f(x, r) = r + x - \ln(1 + x)$（$x > -1$）。联立不动点与零斜率条件：

$$
\begin{cases}
r_c + x_c - \ln(1 + x_c) = 0 \\
f_x(x_c, r_c) = 1 - \dfrac{1}{1 + x_c} = 0
\end{cases}
$$

由第二式得 $1 + x_c = 1 \implies$ **$x_c = 0$**，代回第一式得 **$r_c = 0$**。
（验证非退化条件：$f_r(0, 0) = 1 \ne 0$，$f_{xx}(0, 0) = \frac{1}{(1+0)^2} = 1 > 0$，局部泰勒展开为 $\dot{x} = r + \frac{1}{2}x^2 - \frac{1}{3}x^3 + \dots$。）
由于对一切 $x > -1$ 恒有 $\ln(1 + x) \le x$（仅在 $x = 0$ 取等号），即 $x - \ln(1 + x) \ge 0$：

- 当 **$r > 0$** 时：对一切 $x > -1$ 有 $\dot{x} = r + [x - \ln(1 + x)] \ge r > 0$，**$0$ 个不动点**；
- 当 **$r = 0$** 时：唯一不动点 $x^* = 0$，两侧均有 $\dot{x} > 0$，为**半稳定不动点**；
- 当 **$r < 0$** 时：产生 **$2$ 个不动点** $-1 < x_1^* < 0 < x_2^*$。因 $f_x(x) = \frac{x}{1+x}$：左根 $x_1^* \in (-1, 0)$ 满足 $f_x(x_1^*) < 0$ **渐近稳定**；右根 $x_2^* > 0$ 满足 $f_x(x_2^*) > 0$ **不稳定**。
故系统在 $(x_c, r_c) = (0, 0)$ 处经历**鞍结分岔**。

**(2) 圆周振子锁相与旋转周期**：

- 当 **$r = 1$** 时：令 $g(\theta) = 1 - 2\cos\theta = 0 \implies \cos\theta^* = \frac{1}{2}$，在 $[0, 2\pi)$ 内解得两个不动点 **$\theta_1^* = \frac{\pi}{3}$** 与 **$\theta_2^* = \frac{5\pi}{3}$**。
  求导 **$g'(\theta) = +2\sin\theta$**：
  - $g'\left(\frac{\pi}{3}\right) = +\sqrt{3} > 0 \implies$ **$\theta_1^* = \frac{\pi}{3}$ 不稳定**；
  - $g'\left(\frac{5\pi}{3}\right) = -\sqrt{3} < 0 \implies$ **$\theta_2^* = \frac{5\pi}{3}$ 渐近稳定**。
- 当 **$r = \frac{5}{2} > 2$** 时：圆周无不动点（平移相位 $\tilde{\theta} = \theta + \frac{\pi}{2}$ 后 $\cos\theta$ 与 $\sin\tilde{\theta}$ 积分一周的值完全相同），套用周期积分公式 $\omega = \frac{5}{2},\ a = 2$：

$$
T = \int_0^{2\pi} \frac{d\theta}{\dfrac{5}{2} - 2\cos\theta} = \frac{2\pi}{\sqrt{\left(\dfrac{5}{2}\right)^2 - 2^2}} = \frac{2\pi}{\sqrt{\dfrac{25}{4} - 4}} = \frac{2\pi}{\dfrac{3}{2}} = \frac{4\pi}{3}
$$

**易错提醒**：第 (1) 问里因为二次项是 $+\frac{1}{2}x^2$（正号）而不是 $-x^2$，所以生出两个不动点的一侧是 **$r < 0$** 而不是 $r > 0$，且左根稳定、右根不稳定，切忌不看符号硬背“右稳左不稳”！

</details>

**冲刺题 2（二维非线性相平面 + Dulac 准则 + 指标理论全平面综合大题）**：考虑平面系统

$$
\begin{cases}
\dot{x} = x(3 - x - 2y) \\
\dot{y} = y(2 - x - y)
\end{cases}
$$

(1) 求出系统在全平面 $\mathbb{R}^2$ 上的全部不动点，利用雅可比矩阵逐一判断其类型并写出各自的平面指标 $I$；
(2) 选取 Dulac 辅助函数 $B(x, y) = \frac{1}{xy}$，证明该系统在第一象限 $\{x > 0,\ y > 0\}$ 内不存在闭轨；
(3) 综合坐标轴不变性与平面指标理论，严格证明该系统在**整个平面 $\mathbb{R}^2$** 上不存在任何闭轨。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：4 个不动点中 3 个在坐标轴上，只有 $(1, 1)$ 在第一象限内部（而且是个鞍点，指标 $I = -1 \ne +1$），再用 Dulac 与坐标轴不变性串联全平面。

**完整解答**：

**(1) 全部不动点、类型与指标**：
分情况解 $x(3 - x - 2y) = 0$ 与 $y(2 - x - y) = 0$：

- $x = 0,\ y = 0 \implies$ **$(0, 0)$**；
- $x = 0,\ 2 - y = 0 \implies$ **$(0, 2)$**；
- $y = 0,\ 3 - x = 0 \implies$ **$(3, 0)$**；
- $3 - x - 2y = 0$ 且 $2 - x - y = 0$ 相减得 $1 - y = 0 \implies$ **$(1, 1)$**。
雅可比矩阵 $J(x, y) = \begin{pmatrix} 3 - 2x - 2y & -2x \\ -y & 2 - x - 2y \end{pmatrix}$：
- **$(0, 0)$**：$J = \operatorname{diag}(3, 2)$，$\tau = 5 > 0,\ \Delta = 6 > 0,\ D = 1 > 0 \implies$ **不稳定结点，$I = +1$**；
- **$(0, 2)$**：$J = \begin{pmatrix} -1 & 0 \\ -2 & -2 \end{pmatrix}$，$\lambda = -1, -2 \implies$ **稳定结点，$I = +1$**；
- **$(3, 0)$**：$J = \begin{pmatrix} -3 & -6 \\ 0 & -1 \end{pmatrix}$，$\lambda = -3, -1 \implies$ **稳定结点，$I = +1$**；
- **$(1, 1)$**：$J = \begin{pmatrix} -1 & -2 \\ -1 & -1 \end{pmatrix}$，$\Delta = 1 - 2 = -1 < 0 \implies$ **鞍点，$I = -1$**！

**(2) Dulac 准则证第一象限无闭轨**：
开第一象限 $D_1 = \{x > 0,\ y > 0\}$ 是**单连通区域**，取 $B(x, y) = \frac{1}{xy} \in C^1(D_1)$，则：

$$
Bf = \frac{3 - x - 2y}{y}, \qquad Bg = \frac{2 - x - y}{x}
$$

计算加权散度：

$$
\frac{\partial(Bf)}{\partial x} + \frac{\partial(Bg)}{\partial y} = -\frac{1}{y} - \frac{1}{x} < 0 \qquad (\forall x > 0,\ y > 0)
$$

在单连通域 $D_1$ 内加权散度严格小于零，由 Dulac 准则，第一象限内不存在闭轨。

**(3) 推广至全平面 $\mathbb{R}^2$ 无闭轨**：

- 当 $x = 0$ 时 $\dot{x} = 0$，当 $y = 0$ 时 $\dot{y} = 0$，故 $x$ 轴与 $y$ 轴均为**不变集**。由解的存在唯一性，任何闭轨均不能接触或横穿两条坐标轴，只能完整位于四个开象限之一；
- 第二象限 $(x<0, y>0)$、第三象限 $(x<0, y<0)$、第四象限 $(x>0, y<0)$ 内部均**不含任何不动点**（且第一象限唯一内部不动点 $(1,1)$ 的指标为 $I = -1 \ne +1$），不满足“闭轨内部不动点指标之和必等于 $+1$”的必要条件；
- 结合第 (2) 问结论，四个象限及坐标轴均无闭轨，故系统在整个平面 $\mathbb{R}^2$ 上不存在闭轨！

**易错提醒**：这道题里第一象限内部唯一不动点 $(1,1)$ 恰好是鞍点（$I = -1$），单靠指标理论也已经能排除第一象限闭轨；而像 2024 秋真题里第一象限不动点是稳定焦点（$I = +1$），就必须靠 Dulac 准则把第一象限闭轨排除。

</details>

**冲刺题 3（Hopf 起振 + Poincaré–Bendixson 捕获环域串联大题）**：考虑含实参数 $\mu$ 的平面非线性系统

$$
\begin{cases}
\dot{x} = \mu x - y - x(x^2 + 2y^2) \\
\dot{y} = x + \mu y - y(2x^2 + y^2)
\end{cases}
$$

(1) 求原点处雅可比矩阵的特征值，判断当 $\mu$ 穿过 $\mu_c = 0$ 时原点发生的分岔类型（严格验证 $\mu = 0$ 时原点的非线性稳定性以确定是超临界还是亚临界）；
(2) 当固定 $\mu = 1$ 时，构造一个具体的环形捕获域 $R = \{r_{\min} \le r \le r_{\max}\}$ 并验证 Poincaré–Bendixson 定理的全部条件，证明系统在 $R$ 内至少存在一条稳定极限环。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：两问共用同一个径向导数 $r\dot{r} = \mu r^2 - (x^4 + 4x^2y^2 + y^4)$，四次齐次项上下界夹逼成 $r^4 \le x^4 + 4x^2y^2 + y^4 \le 2r^4$ 即可求解。

**完整解答**：

**(1) Hopf 分岔及超临界判定**：
原点 $(0, 0)$ 恒为平衡点，雅可比矩阵 $J(0, 0) = \begin{pmatrix} \mu & -1 \\ 1 & \mu \end{pmatrix}$，特征值为 $\lambda_{1,2}(\mu) = \mu \pm i$。

- 在 $\mu_c = 0$ 处，$\operatorname{Re}\lambda(0) = 0,\ \operatorname{Im}\lambda(0) = \pm 1 \ne 0$，且横截导数 $\left.\frac{d\operatorname{Re}\lambda}{d\mu}\right|_{\mu=0} = 1 \ne 0$；
- 考察临界瞬间 **$\mu = 0$** 时的径向变化率：

$$
r\dot{r} = x\dot{x} + y\dot{y} = \mu(x^2 + y^2) - (x^4 + 4x^2y^2 + y^4)
$$

  当 $\mu = 0$ 时，对一切 $(x, y) \ne (0, 0)$ 有 $r\dot{r} = -(x^4 + 4x^2y^2 + y^4) \le -(x^2 + y^2)^2 = -r^4 < 0$，原点在 $\mu = 0$ 时严格**渐近稳定**！
  因此，当 $\mu$ 穿过 $0$ 时，原点发生**超临界 Hopf 分岔**（$\mu > 0$ 时长出稳定极限环）。

**(2) $\mu = 1$ 时构造捕获环域并验证无不动点**：
当 $\mu = 1$ 时，$r\dot{r} = r^2 - (x^4 + 4x^2y^2 + y^4)$。

1. **双向不等式夹逼**：因 $0 \le 2x^2y^2 \le (x^2 + y^2)^2 = r^4$，对 $x^4 + 4x^2y^2 + y^4 = r^4 + 2x^2y^2$ 有：

   $$
   r^4 \le x^4 + 4x^2y^2 + y^4 \le 2r^4 \implies r^2(1 - 2r^2) \le r\dot{r} \le r^2(1 - r^2)
   $$

2. **定内外圆边界**：
   - 取内半径 **$r_{\min} = \frac{1}{2} < \frac{1}{\sqrt{2}}$**：在圆 $r = \frac{1}{2}$ 上恒有 $r\dot{r} \ge \frac{1}{4}\left(1 - \frac{1}{2}\right) = \frac{1}{8} > 0 \implies \dot{r} > 0$（指向环内）；
   - 取外半径 **$r_{\max} = \frac{3}{2} > 1$**：在圆 $r = \frac{3}{2}$ 上恒有 $r\dot{r} \le \frac{9}{4}\left(1 - \frac{9}{4}\right) < 0 \implies \dot{r} < 0$（指向环内）。
3. **验证环内无不动点**：
   计算角向组合 $x\dot{y} - y\dot{x} = r^2 - xy(x^2 - y^2)$。
   利用极坐标二倍角公式，$\lvert xy(x^2 - y^2) \rvert = r^4 \lvert \cos\theta\sin\theta\cos 2\theta \rvert = \frac{1}{4}r^4 \lvert \sin 4\theta \rvert \le \frac{1}{4}r^4$。
   因此在闭圆环 $\frac{1}{2} \le r \le \frac{3}{2}$ 上，恒有：

   $$
   x\dot{y} - y\dot{x} \ge r^2\left(1 - \frac{1}{4}r^2\right) \ge \frac{1}{4}\left(1 - \frac{9}{16}\right) = \frac{7}{64} > 0
   $$

   角速度严格为正，**圆环 $R = \left\{\frac{1}{2} \le r \le \frac{3}{2}\right\}$ 内绝无不动点**！
4. 由 Poincaré–Bendixson 定理，紧致正不变环域 $R$ 内至少存在一条稳定的周期闭轨。

**易错提醒**：用二倍角公式 $\cos\theta\sin\theta(\cos^2\theta - \sin^2\theta) = \frac{1}{4}\sin 4\theta$ 估算上界非常紧凑，在 $r < 2$ 整个圆盘去心区域内直接证出 $\dot{\theta} > 0$！

</details>

**冲刺题 4（洛伦兹系统 + 李雅普诺夫指数谱 + 广义分形映射跨章压轴题）**：
(1) 考虑参数取 $\sigma = 6,\ b = 2$ 的洛伦兹系统 $\dot{x} = 6(y - x),\ \dot{y} = rx - y - xz,\ \dot{z} = xy - 2z$（$r > 0$）。写出其全部不动点及叉式分岔点 $r_c$，求出非零不动点发生 Hopf 分岔的临界值 $r_H$，并计算若在某大参数 $r$ 下的奇怪吸引子上测得最大李雅普诺夫指数为 $\lambda_1 = 1.0$，该吸引子的 Kaplan–Yorke 维数 $D_{KY}$ 等于多少？
(2) 将单位正方形 $S = [0, 1]^2$ 上的耗散面包师映射改为**三折耗散映射**：

$$
B_3(x, y) = \begin{cases}
(3x,\ ay), & 0 \le x \le \frac{1}{3} \\[1mm]
\left(3x - 1,\ ay + \frac{1}{3}\right), & \frac{1}{3} < x \le \frac{2}{3} \\[1mm]
\left(3x - 2,\ ay + \frac{2}{3}\right), & \frac{2}{3} < x \le 1
\end{cases}
$$

其中 $0 < a < \frac{1}{3}$。仿照真题步骤计算其极限分形吸引子 $A_3 = \bigcap_{n=0}^\infty B_3^n(S)$ 的盒维数 $d_{\text{box}}(A_3)$，并用 Kaplan–Yorke 维数公式核验你的结果！

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第 (1) 问先核对前提 $\sigma = 6 > b + 1 = 3$ 成立，再算散度 $-\sigma - 1 - b = -9$ 推出 $\lambda_3$；第 (2) 问每一步变成 $3^n$ 条高度为 $a^n$ 的水平窄带！

**完整解答**：

**(1) $\sigma = 6,\ b = 2$ 洛伦兹系统全计算**：

- **不动点与叉式分岔**：$P_0 = (0, 0, 0)$ 对一切 $r > 0$ 存在；在 **$r_c = 1$** 处发生超临界叉式分岔，当 $r > 1$ 时生出一对对称不动点 $C^\pm = \left(\pm\sqrt{2(r - 1)},\ \pm\sqrt{2(r - 1)},\ r - 1\right)$。
- **Hopf 临界值 $r_H$**：因 $\sigma = 6 > b + 1 = 3$，在 $C^\pm$ 处的特征方程 $\lambda^3 + 9\lambda^2 + 2(6 + r)\lambda + 24(r - 1) = 0$ 中令 $a_1 a_2 = a_3$（即代入 $\lambda = i\omega$）：

$$
9 \times 2(6 + r_H) = 24(r_H - 1) \implies 108 + 18r_H = 24r_H - 24 \implies 6r_H = 132 \implies r_H = 22
$$

  （代公式核对：$r_H = 6 \times \frac{6 + 2 + 3}{6 - 2 - 1} = 6 \times \frac{11}{3} = 22$，完全一致！）

- **Kaplan–Yorke 维数**：向量场散度恒为 $\nabla\cdot\boldsymbol{f} = -6 - 1 - 2 = -9$。奇怪吸引子上有 $\lambda_1 = 1.0,\ \lambda_2 = 0$，由 $\lambda_1 + \lambda_2 + \lambda_3 = -9$ 得 $\lambda_3 = -10.0$。故 $j = 2$：

$$
D_{KY} = 2 + \frac{1.0 + 0}{\lvert -10.0 \rvert} = 2.1
$$

**(2) 三折耗散面包师映射盒维数与核验**：

- 因为 $0 < a < \frac{1}{3}$，每次迭代产生 $3$ 条互不相交（间隙为 $\frac{1}{3} - a > 0$）、水平长 $1$、竖直高 $a$ 的条带。第 $n$ 步 $B_3^n(S)$ 由 **$3^n$ 条水平长 $1$、竖直高 $a^n$ 的条带**组成。
- 取小正方形盒子边长 $\varepsilon_n = a^n$，每条长 $1$ 高 $a^n$ 的条带需 $a^{-n}$ 个方盒覆盖，覆盖全部 $3^n$ 条带共需 $N(\varepsilon_n) \asymp 3^n a^{-n}$ 个方盒：

$$
d_{\text{box}}(A_3) = \lim_{n\to\infty} \frac{\ln(3^n a^{-n})}{\ln(a^{-n})} = \frac{n\ln 3 - n\ln a}{-n\ln a} = 1 - \frac{\ln 3}{\ln a} = 1 + \frac{\ln 3}{\ln(1/a)}
$$

- **Kaplan–Yorke 核验**：水平每步拉伸 $3$ 倍故 $\lambda_1 = \ln 3 > 0$，竖直每步压缩 $a$ 倍故 $\lambda_2 = \ln a < 0$（注意 $\lambda_1 + \lambda_2 = \ln(3a) < 0$），代入 $D_{KY} = 1 + \frac{\lambda_1}{\lvert\lambda_2\rvert} = 1 + \frac{\ln 3}{-\ln a} = 1 - \frac{\ln 3}{\ln a}$，两种方法结果一致！

**易错提醒**：注意参数前提 $0 < a < \frac{1}{3}$ 的作用：一旦 $a > \frac{1}{3}$，三条水平带就会在竖直方向互相叠压重合，重叠后盒子数少于 $3^n a^{-n}$，上面这个无重叠盒维数公式就不能直接套用了。

</details>
