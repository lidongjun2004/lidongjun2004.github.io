---
title: "拟 Newton 法与 DFP 更新"
description: "从一阶梯度差商构造逆 Hessian 割线方程，推导对称秩 2 的 DFP 变尺度公式，严格证明正定保持性、共轭遗传性与二次终止性"
date: 2026-08-24
updated: 2026-12-03
tags: ["数学"]
---

## 不算二阶偏导，怎么靠“走路的脚印”把曲率矩阵攒出来

一维微积分求极值时，如果二阶导数 $\varphi''(x_k)$ 太难算，可以用前后两步的一阶导数差商 **$\dfrac{\varphi'(x_{k+1}) - \varphi'(x_k)}{x_{k+1} - x_k}$** 近似代替 $\varphi''(x_{k+1})$，即割线法。

到了 $n$ 维无约束优化 $\min_{x \in \mathbb{R}^n} f(x)$，阻尼 Newton 法的迭代步是 $x^{(k+1)} = x^{(k)} - \lambda_k [\nabla^2 f(x^{(k)})]^{-1} \nabla f(x^{(k)})$。它最昂贵的环节在于每步求 $\dfrac{n(n+1)}{2}$ 个二阶偏导并花 $O(n^3)$ 求逆。

1959 年 Davidon 提出（1963 年经 Fletcher 与 Powell 完善，合称 **DFP 变尺度法**）：从单位阵 $H_1 = I$（第一步走最速下降）出发，每迈出一步得到新点 $x^{(k+1)}$ 和新梯度 $g_{k+1} = \nabla f(x^{(k+1)})$ 后，**只用位移差和梯度差做外积加减法（$O(n^2)$ 复杂度），把对称正定矩阵 $H_k$ 校正成逼近真实逆 Hessian $[\nabla^2 f(x^{(k+1)})]^{-1}$ 的新矩阵 $H_{k+1}$**。这一家族统称为**拟 Newton 法（Quasi-Newton Methods）**。

## 拟牛顿条件（割线方程）的推导

假设第 $k$ 步从 $x^{(k)}$ 走到 $x^{(k+1)}$，引入陆玫课件的标准差向量记号：

$$
p^{(k)} = x^{(k+1)} - x^{(k)} \quad (\text{位移增量}), \qquad q^{(k)} = g_{k+1} - g_k = \nabla f(x^{(k+1)}) - \nabla f(x^{(k)}) \quad (\text{梯度增量})
$$

把梯度向量函数 $\nabla f(x)$ 在新点 $x^{(k+1)}$ 处朝旧点 $x^{(k)}$ 做一阶泰勒展开：

$$
\nabla f(x^{(k)}) \approx \nabla f(x^{(k+1)}) + \nabla^2 f(x^{(k+1)}) \big(x^{(k)} - x^{(k+1)}\big)
$$

移项用 $p^{(k)}, q^{(k)}$ 改写：

$$
\nabla^2 f(x^{(k+1)}) p^{(k)} \approx q^{(k)} \implies p^{(k)} \approx \big[ \nabla^2 f(x^{(k+1)}) \big]^{-1} q^{(k)}
$$

我们构造对称正定矩阵 **$H_{k+1}$** 直接逼近逆矩阵 $[\nabla^2 f(x^{(k+1)})]^{-1}$（下一步搜索方向直接由矩阵乘向量 **$d^{(k+1)} = -H_{k+1} g_{k+1}$** 给出，省去解方程组），要求 $H_{k+1}$ 精确满足：

$$
H_{k+1} q^{(k)} = p^{(k)}
$$

这条核心方程称为**拟牛顿条件**（或逆形式割线方程）。

## DFP 秩 2 更新公式的构造推导

$n \times n$ 对称矩阵 $H_{k+1}$ 有 $\dfrac{n(n+1)}{2}$ 个自由度，而拟牛顿条件只有 $n$ 个方程。若只加对称秩 1 修正 $\Delta H_k = \alpha u u^T$，分母可能为零或为负，无法保证正定性；因此采用**对称秩 2 修正**：$H_{k+1} = H_k + \alpha u u^T + \beta v v^T$。

代入拟牛顿条件 $(H_k + \alpha u u^T + \beta v v^T) q^{(k)} = p^{(k)}$ 移项：

$$
\alpha \big(u^T q^{(k)}\big) u + \beta \big(v^T q^{(k)}\big) v = p^{(k)} - H_k q^{(k)}
$$

对照等号右边的 $p^{(k)}$ 和 $-H_k q^{(k)}$，直接令第一项配出 $+p^{(k)}$，第二项配出 $-H_k q^{(k)}$：

1. 取 **$u = p^{(k)}$**，令 $\alpha (u^T q^{(k)}) = 1 \implies \alpha = \dfrac{1}{(p^{(k)})^T q^{(k)}}$；
2. 取 **$v = H_k q^{(k)}$**，令 $\beta (v^T q^{(k)}) = -1 \implies \beta = -\dfrac{1}{(q^{(k)})^T H_k q^{(k)}}$。

代回即得 **DFP（Davidon-Fletcher-Powell）更新公式**：

$$
H_{k+1} = H_k + \frac{p^{(k)} (p^{(k)})^T}{(p^{(k)})^T q^{(k)}} - \frac{H_k q^{(k)} (q^{(k)})^T H_k}{(q^{(k)})^T H_k q^{(k)}}
$$

注意分子 $p^{(k)} (p^{(k)})^T$ 和 $(H_k q^{(k)})(H_k q^{(k)})^T$ 都是**列向量乘行向量（$n \times n$ 对称外积矩阵）**，分母都是**行向量乘列向量（标量实数）**。右乘 $q^{(k)}$ 立即可验 $H_{k+1} q^{(k)} = H_k q^{(k)} + p^{(k)} - H_k q^{(k)} = p^{(k)}$。

## DFP 法的三大支柱定理

### 定理 1：对称正定保持性（曲率条件 $(p^{(k)})^T q^{(k)} > 0$）

**定理**：设 $H_k$ 对称正定。若满足**曲率条件 $(p^{(k)})^T q^{(k)} > 0$**，则由 DFP 公式生成的 $H_{k+1}$ **依然是对称正定矩阵**（从而当 $g_{k+1} \ne 0$ 时，$d^{(k+1)} = -H_{k+1} g_{k+1}$ 满足 $g_{k+1}^T d^{(k+1)} = -g_{k+1}^T H_{k+1} g_{k+1} < 0$，始终是严格下降方向）。

**证明**：因 $H_k \succ 0$，存在对称正定平方根 $H_k^{1/2}$。对任意非零向量 $y \ne 0$，记 $a = H_k^{1/2} y \ne 0$，$b = H_k^{1/2} q^{(k)} \ne 0$。展开二次型 $y^T H_{k+1} y$：

$$
y^T H_{k+1} y = \frac{\lVert a \rVert^2 \lVert b \rVert^2 - (a^T b)^2}{\lVert b \rVert^2} + \frac{\big(y^T p^{(k)}\big)^2}{(p^{(k)})^T q^{(k)}}
$$

由 Cauchy-Schwarz 不等式，第一项 $\ge 0$，第二项因分母 $(p^{(k)})^T q^{(k)} > 0$ 也 $\ge 0$。假设两项同时为 $0$：第一项为 $0$ 迫使 $a$ 与 $b$ 共线，即 $y = \gamma q^{(k)}$（$\gamma \ne 0$）；代入第二项分子得 $y^T p^{(k)} = \gamma (q^{(k)})^T p^{(k)} = 0$，与 $(p^{(k)})^T q^{(k)} > 0$ 矛盾！故必有 **$y^T H_{k+1} y > 0$**。

- 在**精确一维搜索**下，因 $g_{k+1}^T d^{(k)} = 0$，恒有 $(p^{(k)})^T q^{(k)} = \lambda_k (d^{(k)})^T (g_{k+1} - g_k) = \lambda_k g_k^T H_k g_k > 0$ 自动成立；
- 在**非精确一维搜索**下，采用第 16 讲的 **Wolfe-Powell 准则**同样保证 $(p^{(k)})^T q^{(k)} > 0$。

### 定理 2：遗传性质、共轭方向与 $n$ 步重构 $A^{-1}$

将配精确线搜索的 DFP 法用于 $n$ 元正定二次函数 $f(x) = \dfrac{1}{2} x^T A x + b^T x + c$（$A \succ 0$，此时 $q^{(j)} = A p^{(j)}$），设进行了 $m$ 步迭代（$m \le n$），则：

1. **走过的方向关于 $A$ 两两共轭**：$(d^{(i)})^T A d^{(j)} = 0$，$\forall 1 \le i < j \le m$；
2. **拟牛顿条件遗传性**：$H_{m+1}$ 对前面走过的所有历史步 $j = 1, 2, \dots, m$ 均满足 **$H_{m+1} q^{(j)} = p^{(j)}$**；
3. **二次终止与逆矩阵还原**：若走满 $m = n$ 步，可逆矩阵 $P = (p^{(1)}, \dots, p^{(n)})$ 满足 $H_{n+1} A P = P$，从而 **$H_{n+1} = A^{-1}$**（不仅至多 $n$ 步精确找到极小点，还把逆 Hessian 矩阵 $A^{-1}$ 完整还原了出来）。

### 拓展视野：对偶互换导出 BFGS 公式

若把 DFP 的秩 2 推导施加在原 Hessian 近似矩阵 $B_k \approx \nabla^2 f$ 上（将 $p^{(k)} \leftrightarrow q^{(k)}$ 互换以满足 $B_{k+1} p^{(k)} = q^{(k)}$），再用分块矩阵求逆翻回 $H_{k+1} = B_{k+1}^{-1}$，就得到现代优化库（如 `scipy.optimize`、PyTorch `L-BFGS`）广泛使用的 **BFGS 公式**：

$$
H_{k+1}^{\text{BFGS}} = \left(I - \frac{p q^T}{p^T q}\right) H_k \left(I - \frac{q p^T}{p^T q}\right) + \frac{p p^T}{p^T q}
$$

## 完整手算示例：两步 DFP 算完矩阵更新与收敛（陆玫课件原题）

用 DFP 方法求解 $\min\ f(x) = 2x_1^2 + x_2^2 - 4x_1 + 2$，取初点 $x^{(1)} = (2, 1)^T$，初始矩阵 $H_1 = I = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$。

### 第 1 次迭代（从 $x^{(1)} = (2, 1)^T$ 出发）

梯度公式为 $\nabla f(x) = (4x_1 - 4,\ 2x_2)^T$，$A = \operatorname{diag}(4, 2)$。

1. 初始梯度与方向：$g_1 = \nabla f(2, 1) = (4, 2)^T$，$d^{(1)} = -H_1 g_1 = (-4, -2)^T$。
2. 精确一维搜索：$\lambda_1 = -\dfrac{g_1^T d^{(1)}}{(d^{(1)})^T A d^{(1)}} = \dfrac{16 + 4}{64 + 8} = \dfrac{5}{18}$，更新得 $x^{(2)} = \left(\dfrac{8}{9},\ \dfrac{4}{9}\right)^T$。
3. 新梯度：$g_2 = \nabla f\left(\dfrac{8}{9}, \dfrac{4}{9}\right) = \left(-\dfrac{4}{9},\ \dfrac{8}{9}\right)^T \ne 0$（核对：$g_2^T d^{(1)} = 0$）。

### 第 2 次迭代（DFP 更新求 $H_2$ 并收官）

1. **计算差向量 $p^{(1)}$ 与 $q^{(1)}$**：

   $$
   p^{(1)} = x^{(2)} - x^{(1)} = -\frac{5}{9} \begin{pmatrix} 2 \\ 1 \end{pmatrix}, \qquad q^{(1)} = g_2 - g_1 = -\frac{10}{9} \begin{pmatrix} 4 \\ 1 \end{pmatrix}
   $$

   计算外积时留心缩放比例：记 $\tilde{p} = (2, 1)^T,\ \tilde{q} = (4, 1)^T$，第一项分子含两个 $p^{(1)}$、分母含一个 $p^{(1)}$ 和一个 $q^{(1)}$，故保留比例因子 $\dfrac{-5/9}{-10/9} = \dfrac{1}{2}$；第二项分子分母均含两个 $q^{(1)}$，比例因子 $-\dfrac{10}{9}$ 完全约消。
2. **分项算出 $H_2$**（因 $H_1 = I$，有 $H_1 q^{(1)} = q^{(1)}$）：
   - 第一项：$\dfrac{1}{2} \cdot \dfrac{\tilde{p}\tilde{p}^T}{\tilde{p}^T \tilde{q}} = \dfrac{1}{18} \begin{pmatrix} 4 & 2 \\ 2 & 1 \end{pmatrix}$；
   - 第二项：$\dfrac{\tilde{q}\tilde{q}^T}{\tilde{q}^T \tilde{q}} = \dfrac{1}{17} \begin{pmatrix} 16 & 4 \\ 4 & 1 \end{pmatrix}$；
   - 通分合并（公分母 $18 \times 17 = 306$）：

     $$
     H_2 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} + \frac{1}{18}\begin{pmatrix} 4 & 2 \\ 2 & 1 \end{pmatrix} - \frac{1}{17}\begin{pmatrix} 16 & 4 \\ 4 & 1 \end{pmatrix} = \frac{1}{306} \begin{pmatrix} 86 & -38 \\ -38 & 305 \end{pmatrix}
     $$

   （用 $H_2 q^{(1)} = p^{(1)}$ 验算：$H_2 (4, 1)^T = \dfrac{1}{306}(306, 153)^T = (1, 1/2)^T$，乘回 $-\dfrac{10}{9}$ 恰等于 $p^{(1)}$；注：课件第 8 页将分母 $306$ 误印为 $360$，但后续方向计算实际使用的是正确的 $306$。）
3. **计算第 2 步方向与步长**：

   $$
   d^{(2)} = -H_2 g_2 = -\frac{1}{306} \begin{pmatrix} 86 & -38 \\ -38 & 305 \end{pmatrix} \cdot \frac{4}{9} \begin{pmatrix} -1 \\ 2 \end{pmatrix} = \frac{4}{17} \begin{pmatrix} 1 \\ -4 \end{pmatrix}
   $$

   计算精确步长 $\lambda_2 = -\dfrac{g_2^T d^{(2)}}{(d^{(2)})^T A d^{(2)}} = \dfrac{17}{36}$，更新得：

   $$
   x^{(3)} = \begin{pmatrix} \tfrac{8}{9} \\[3pt] \tfrac{4}{9} \end{pmatrix} + \frac{17}{36} \cdot \frac{4}{17} \begin{pmatrix} 1 \\ -4 \end{pmatrix} = \begin{pmatrix} 1 \\ 0 \end{pmatrix}
   $$

   在 $x^{(3)} = (1, 0)^T$ 处 $g_3 = (0, 0)^T$，两步命中唯一全局极小点。

**思考与小练 1**：接着上面的手算算例，继续用第 2 步产生的 $p^{(2)} = x^{(3)} - x^{(2)}$ 和 $q^{(2)} = g_3 - g_2$ 代入 DFP 公式算出 $H_3$，验证遗传定理第 3 条：**$H_3$ 是否精确还原出了真实逆 Hessian 矩阵 $A^{-1} = \begin{pmatrix} 1/4 & 0 \\ 0 & 1/2 \end{pmatrix}$**。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：写出 $p^{(2)} = (1/9, -4/9)^T$，$q^{(2)} = (4/9, -8/9)^T$，先算 $H_2 q^{(2)}$，把三块加起来观察非对角元归零。

**完整解答**：

1. 第 2 步差向量为 $p^{(2)} = \dfrac{1}{9}\begin{pmatrix}1\\-4\end{pmatrix}$，$q^{(2)} = 0 - g_2 = \dfrac{4}{9}\begin{pmatrix}1\\-2\end{pmatrix}$。
2. 第一项：内积 $(p^{(2)})^T q^{(2)} = \dfrac{4}{81}(1 + 8) = \dfrac{4}{9}$，外积为 $\dfrac{1/81}{4/9}\begin{pmatrix}1&-4\\-4&16\end{pmatrix} = \dfrac{1}{36}\begin{pmatrix}1&-4\\-4&16\end{pmatrix}$。
3. 第二项（约掉 $\tfrac{4}{9}$ 用 $\hat{q} = (1, -2)^T$）：

   $$
   H_2 \hat{q} = \frac{1}{306} \begin{pmatrix} 86 + 76 \\ -38 - 610 \end{pmatrix} = \frac{9}{17} \begin{pmatrix} 1 \\ -4 \end{pmatrix}, \qquad \hat{q}^T H_2 \hat{q} = \frac{81}{17}
   $$

   故第二项为 $\dfrac{(9/17)^2}{81/17}\begin{pmatrix}1&-4\\-4&16\end{pmatrix} = \dfrac{1}{17}\begin{pmatrix}1&-4\\-4&16\end{pmatrix}$。
4. 合并更新 $H_3$（两项外积系数差为 $\dfrac{1}{36} - \dfrac{1}{17} = -\dfrac{19}{612}$）：

   $$
   H_3 = \frac{1}{612} \begin{pmatrix} 172 & -76 \\ -76 & 610 \end{pmatrix} - \frac{19}{612} \begin{pmatrix} 1 & -4 \\ -4 & 16 \end{pmatrix} = \frac{1}{612} \begin{pmatrix} 153 & 0 \\ 0 & 306 \end{pmatrix} = \begin{pmatrix} \tfrac{1}{4} & 0 \\[3pt] 0 & \tfrac{1}{2} \end{pmatrix} = A^{-1}
   $$

**易错提醒**：每次更新完 $H_{k+1}$，花 15 秒验证 $H_{k+1} q^{(k)} = p^{(k)}$ 是否成立，可确保矩阵更新零失误。

</details>

**思考与小练 2**：若在使用 DFP 或 BFGS 求解非凸函数时采用固定步长 $\lambda_k = 1$（不做精确线搜索也不检验 Wolfe 条件），某一步测得 $(p^{(k)})^T q^{(k)} \le 0$，直接套公式会出现什么问题？工程实现中如何防御？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：检查分母 $(p^{(k)})^T q^{(k)} = 0$ 和 $< 0$ 时二次型 $y^T H_{k+1} y$ 的正定性破坏情况。

**完整解答**：

1. **后果**：若 $(p^{(k)})^T q^{(k)} = 0$，第一项除零崩溃；若 $(p^{(k)})^T q^{(k)} < 0$，第一项叠加了负半定秩 1 矩阵，$H_{k+1}$ 可能变为奇异或不定矩阵，导致下一步方向 $d^{(k+1)} = -H_{k+1} g_{k+1}$ 不再是下降方向。
2. **工程防御**：(a) 线搜索采用满足曲率条件的 **Wolfe-Powell 准则**，从源头确保 $(p^{(k)})^T q^{(k)} > 0$；(b) 若因数值截断使 $(p^{(k)})^T q^{(k)} \le \varepsilon \lVert p^{(k)} \rVert \lVert q^{(k)} \rVert$，跳过本次更新（置 $H_{k+1} = H_k$）或采用阻尼修正。

**易错提醒**：单独使用 Armijo 充分下降准则无法保证 $(p^{(k)})^T q^{(k)} > 0$，必须搭配 Wolfe 曲率条件。

</details>

**思考与小练 3**：横向对比无约束四大导数算法（最速下降法、Newton 法、FR 共轭梯度法、DFP/BFGS 拟牛顿法）在导数阶数、空间复杂度、单步计算量、二次终止性与局部收敛阶上的差异。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：按内存从 $O(n) \to O(n^2)$、导数从一阶 $\to$ 二阶整理全景对比表。

**完整解答**：

| 算法名称 | 所需导数 | 内存复杂度 | 单步计算量 | 二次终止性 | 局部收敛速度 | 适用规模定位 |
| --- | --- | --- | --- | --- | --- | --- |
| **最速下降法** | 一阶 $\nabla f$ | $O(n)$ | $O(n)$ | **无** | 线性收敛（受条件数 $\kappa$ 制约） | 基线方法 / 随机梯度原型 |
| **FR 共轭梯度法** | 一阶 $\nabla f$ | $O(n)$ | $O(n)$ | **有**（$\le n$ 步） | 超线性（$n$ 步一轮意义下） | **超大规模**（存不下矩阵时首选） |
| **DFP / BFGS 拟牛顿** | 一阶 $\nabla f$ | $O(n^2)$ | $O(n^2)$ | **有**（$\le n$ 步） | **超线性收敛** | **中小规模通用主力**（超大规模用 L-BFGS） |
| **Newton 法** | 一阶 + 二阶 $\nabla^2 f$ | $O(n^2)$ | $O(n^3)$ | **有**（仅需 **1 步**） | **二阶（平方）收敛** | 二阶导易算且要求高精度场景 |

**易错提醒**：牢记两条分界线——四大导数法中**唯一没有二次终止性的是最速下降法**；**唯一只用 $O(n)$ 内存却拥有二次终止性的是共轭梯度法**。

</details>
