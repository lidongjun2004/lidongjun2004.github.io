---
title: "第二十一讲 · 计算图、前向与反向自动微分（JVP 与 VJP）"
description: "严密对比手工、数值差分、符号微分与自动微分四种范式，通过完整原语节点表手算前向模式（JVP）与反向模式（VJP），讲透现代深度学习框架 Autograd 底层逻辑"
date: 2026-08-23
updated: 2026-12-03
tags: ["AI", "数学"]
---

写 PyTorch 训练代码时，不管前面搭了几十层残差、注意力还是自定义数学公式，只要最后调用一行 `loss.backward()`，几百万个参数的梯度很快就能算好存入 `.grad` 属性。框架底层既没有人工推公式，也没拿符号系统展开大串代数式，它是怎么实现的？

黄雷老师在《自动微分》专题课件中把计算机求导的四条技术路线对比得非常清楚：**反向传播（Backpropagation）其实就是“反向模式自动微分（Reverse-Mode Automatic Differentiation）”在标量损失函数上的应用**。这一讲我们先把为什么前三种求导方式撑不起深度学习讲透，再拿一张原语计算图亲手把**前向模式（JVP）**和**反向模式（VJP）**的节点表一行行算出来。

---

## 一、四种求导方式对比：为什么数值微分和符号微分走不通

给定计算机程序实现的可微函数 $f: \mathbb{R}^n \to \mathbb{R}^m$，求导共有四种路线：

| 求导方式 | 底层做法 | 精度表现 | 计算/空间痛点 | 深度学习中的定位 |
| --- | --- | --- | --- | --- |
| **1. 手工求导（Manual）** | 人脑按矩阵微积分推公式手写 `backward` 代码 | 精确 | 网络一改结构就要重推，易写错转置和正负号 | 仅用于底层高性能定制算子（如 FlashAttention） |
| **2. 数值微分（Numerical / 有限差分）** | 对每维依次加微扰 $h$：$\frac{\partial f}{\partial x_i} \approx \frac{f(x + h e_i) - f(x)}{h}$ | **近似（有截断误差与浮点舍入误差）** | **$n$ 个参数必须跑 $n + 1$ 次前向传播（$O(n)$ 复杂度）**，百万参数跑一步要算一百万次前向 | **不用于训练**；仅在小规模单测（`gradcheck`）中核验梯度正确性 |
| **3. 符号微分（Symbolic）** | 如 SymPy / Mathematica，把整个嵌套函数展开成代数符号树 | 精确 | **表达式膨胀（Expression Swell）**：多层嵌套乘积法则展开后项数指数增长，且难以处理控制流 | 适合低维数学公式化简，难以支撑百层神经网络 |
| **4. 自动微分（Automatic, AD）** | 把程序分解为基础算术原语序列，在执行数值计算的同时按链式法则传递导数数值 | **精确到机器浮点精度** | 反向模式需缓存前向中间激活值，占用额外显存 | **PyTorch / JAX / TensorFlow 训练引擎核心** |

特别注意第 2 种（数值有限差分）和第 3 种（符号微分）的瓶颈：

- **数值微分的步长两难陷阱**：单边差分 $\frac{f(x+h)-f(x)}{h}$ 泰勒展开有 $O(h)$ 截断误差（改用中心差分 $\frac{f(x+h)-f(x-h)}{2h}$ 偶次项相消提升至 $O(h^2)$，但要跑 $2n$ 次前向）。如果把 $h$ 设成极小的 $10^{-15}$，64 位双精度浮点数有效数字总共约 16 位，$f(x+h)$ 与 $f(x)$ 前 15 位相同，相减会触发**有效数字抵消（Catastrophic Cancellation）**，结果全是浮点舍入噪声。而且更要命的是复杂度：ResNet-50 有 $n = 2.5 \times 10^7$ 个权重，用有限差分算一步梯度就要跑两千五百万次前向推理。
- **符号微分的表达式膨胀**：黄雷老师课件展示了多层 Sigmoid 网络展开后的符号表达式——符号微分不复用中间变量数值，直接把复合导数纯符号展开，每多一层长度翻倍，大量相同的子表达式 $e^{-(w^\top x + b)}$ 被反复求值。

---

## 二、把函数拆成原语计算图（Primal Trace）

自动微分的做法处于数值与符号之间：**任何神经网络代码，拆到底层都是由加、减、乘、除、$\sin$、$\exp$、$\ln$、$\max$ 等十来种基础算术原语（Primitives）一步步拼出来的有向无环图（DAG）**。每个原语自己的局部导数公式很简单，我们在跑具体输入数字时把中间变量的值 $v_i$ 存下来复用，就消除了表达式膨胀。

我们用一个二元函数跑一遍完整的节点表：

$$
y = f(x_1, x_2) = \ln(x_1) + x_1 x_2 - \sin(x_2), \qquad \text{求在点 }(x_1, x_2) = (2,\ 0) \text{ 处的梯度 }\left(\frac{\partial y}{\partial x_1},\ \frac{\partial y}{\partial x_2}\right)
$$

（先口算解析真值对照：$\frac{\partial y}{\partial x_1} = \frac{1}{x_1} + x_2 = \frac{1}{2} + 0 = \mathbf{0.5}$；$\frac{\partial y}{\partial x_2} = x_1 - \cos(x_2) = 2 - 1 = \mathbf{1.0}$。）

先把程序拆成一步只干一件事的原语前向轨迹（Primal Trace）：

- 输入节点：$v_{-1} = x_1 = 2$，$v_0 = x_2 = 0$；
- $v_1 = \ln(v_{-1}) = \ln 2 \approx 0.693$；
- $v_2 = v_{-1} \cdot v_0 = 2 \times 0 = 0$；
- $v_3 = \sin(v_0) = \sin 0 = 0$；
- $v_4 = v_1 + v_2 = 0.693 + 0 = 0.693$；
- $v_5 = v_4 - v_3 = 0.693 - 0 = 0.693$，输出 $y = v_5$。

---

## 三、前向模式自动微分（Forward Mode AD）与 JVP

**前向模式**的规则是：**固定某一个输入变量（比如先求对 $x_1$ 的偏导），给图里每个节点 $v_i$ 绑定一个同步前进的“切数（Tangent）” $\dot{v}_i \triangleq \frac{\partial v_i}{\partial x_1}$**，前向算数值 $v_i$ 的同时把 $\dot{v}_i$ 算出来一路推到终点。

我们要算对 $x_1$ 的偏导，就把输入种子（Seed）设为 $\dot{v}_{-1} = \frac{\partial x_1}{\partial x_1} = 1,\ \dot{v}_0 = \frac{\partial x_2}{\partial x_1} = 0$，顺着刚才 5 行原语往下推：

1. $\dot{v}_1 = \frac{1}{v_{-1}} \dot{v}_{-1} = \frac{1}{2} \times 1 = 0.5$；
2. $\dot{v}_2 = \dot{v}_{-1} v_0 + v_{-1} \dot{v}_0 = 1 \times 0 + 2 \times 0 = 0$；
3. $\dot{v}_3 = \cos(v_0)\, \dot{v}_0 = 1 \times 0 = 0$；
4. $\dot{v}_4 = \dot{v}_1 + \dot{v}_2 = 0.5 + 0 = 0.5$；
5. $\dot{v}_5 = \dot{v}_4 - \dot{v}_3 = 0.5 - 0 = \mathbf{0.5} \implies \frac{\partial y}{\partial x_1} = 0.5$。

跑完这一整趟，我们**只拿到了对 $x_1$ 一个变量的偏导**。要想再拿 $\frac{\partial y}{\partial x_2}$，必须把输入种子改成 $(\dot{v}_{-1}=0,\ \dot{v}_0=1)$ **从头再重跑一趟**。

一般地，对映射 $f: \mathbb{R}^n \to \mathbb{R}^m$（其雅可比矩阵为 $J \in \mathbb{R}^{m \times n}$），给定任意输入切向量 $r \in \mathbb{R}^n$，跑一趟前向模式算出来的正是**雅可比-向量积（Jacobian-Vector Product, JVP）**：

$$
\mathrm{JVP}(x, r) = J(x) \cdot r \in \mathbb{R}^m
$$

若取标准基向量 $r = e_j$，算出来的就是雅可比矩阵 $J$ 的**第 $j$ 列**。因此拼齐整个 $m \times n$ 雅可比矩阵需要跑 **$n$ 趟**（适合输入少输出多 $n \ll m$ 的场景，但不适合 $n = 10^7,\ m = 1$ 的神经网络损失求导）。

---

## 四、反向模式自动微分（Reverse Mode AD）与 VJP：一趟扫出全部梯度

**反向模式**把视角倒过来：**固定最终输出 $y$，给图里每个中间节点 $v_i$ 定义“伴随变量（Adjoint）” $\bar{v}_i \triangleq \frac{\partial y}{\partial v_i}$**。先把前向原语走一遍存好所有 $v_i$，然后设终点种子 **$\bar{v}_5 = \frac{\partial y}{\partial y} = 1$**，按拓扑逆序从 $v_5$ 一步步倒退回输入（**多路扇出累加规则：因为 $v_{-1}$ 同时喂给了 $v_1$ 和 $v_2$ 两条边，倒退回 $v_{-1}$ 时必须把两条边传回的贡献相加 `+=`**）：

1. 初始化所有伴随变量清零，终点 $\bar{v}_5 = 1$；
2. 逆推 $v_5 = v_4 - v_3$：$\bar{v}_4 \mathrel{+}= \bar{v}_5 \cdot 1 = 1$，$\bar{v}_3 \mathrel{+}= \bar{v}_5 \cdot (-1) = -1$；
3. 逆推 $v_4 = v_1 + v_2$：$\bar{v}_1 \mathrel{+}= \bar{v}_4 \cdot 1 = 1$，$\bar{v}_2 \mathrel{+}= \bar{v}_4 \cdot 1 = 1$；
4. 逆推 $v_3 = \sin(v_0)$：$\bar{v}_0 \mathrel{+}= \bar{v}_3 \cdot \cos(v_0) = (-1) \times \cos(0) = -1$；
5. 逆推 $v_2 = v_{-1} \cdot v_0$：
   - $\bar{v}_{-1} \mathrel{+}= \bar{v}_2 \cdot v_0 = 1 \times 0 = 0$；
   - $\bar{v}_0 \mathrel{+}= \bar{v}_2 \cdot v_{-1} = -1 + (1 \times 2) = \mathbf{+1.0}$（$v_0$ 两路扇出在此汇合）；
6. 逆推 $v_1 = \ln(v_{-1})$：
   - $\bar{v}_{-1} \mathrel{+}= \bar{v}_1 \cdot \frac{1}{v_{-1}} = 0 + 1 \times \frac{1}{2} = \mathbf{+0.5}$。

只跑了 **1 趟前向 + 1 趟反向**，$\bar{v}_{-1} = \frac{\partial y}{\partial x_1} = 0.5$ 和 $\bar{v}_0 = \frac{\partial y}{\partial x_2} = 1.0$ 两个偏导数**同时全部算出**。

在一般映射 $f: \mathbb{R}^n \to \mathbb{R}^m$ 下，给定输出空间余切行向量 $\bar{y}^\top \in \mathbb{R}^{1 \times m}$，跑一趟反向模式算出来的是**向量-雅可比积（Vector-Jacobian Product, VJP）**：

$$
\mathrm{VJP}(x, \bar{y}) = \bar{y}^\top J(x) \in \mathbb{R}^{1 \times n}
$$

跑一趟算出雅可比矩阵的**一行**（共需 $m$ 趟拼齐整个 $J$）。在机器学习训练中，最终目标是**单个标量损失 $\mathcal{L} \in \mathbb{R}$（即 $m = 1$）**，哪怕输入权重参数有 $n = 10^9$ 个，$1 \times 10^9$ 的雅可比本来就只有 **1 行**，所以**无论模型有多少参数，反向模式只需 1 趟反向遍历就能算出全部梯度**。

### 为什么训练神经网络比纯推理耗显存得多

看刚才逆推第 5 步 $\bar{v}_0 \mathrel{+}= \bar{v}_2 \cdot v_{-1}$ 和第 6 步 $\bar{v}_{-1} \mathrel{+}= \bar{v}_1 / v_{-1}$：反向遍历时**需要用到前向阶段算出来的中间节点值 $v_i$**。

- **推理（评估）阶段（开启 `with torch.no_grad():`）**：不需要建计算图存反向边，第 $l$ 层算完拿到第 $l+1$ 层激活，第 $l$ 层的张量显存当场就能释放回收；
- **训练阶段**：所有层的中间激活张量必须留在显存里等 `backward()` 用完才能释放，因此训练显存通常是纯推理显存的数倍（显存受限时可采用**梯度检查点 Activation Checkpointing**：前向丢弃部分中间激活，反向用到时从最近检查点局部重算，以计算换显存）；
- **停止梯度（`detach()` / `stop_gradient`）**：对某子图调用 `z.detach()` 相当于在计算图上切断它的反向边（前向数值正常流过，反向传播到这里梯度置 $0$ 停止往前传）。

---

## 五、实战引导题

**思考与小练 1**：设某神经网络模型包含 $n = 1,000,000$（一百万）个标量权重参数，输出为两个任务的独立损失向量 $(\mathcal{L}_1, \mathcal{L}_2) \in \mathbb{R}^2$（即 $m = 2$），现需完整求出 $2 \times 1,000,000$ 的雅可比矩阵 $J = \begin{bmatrix} \nabla_\theta \mathcal{L}_1^\top \\ \nabla_\theta \mathcal{L}_2^\top \end{bmatrix}$。请问若用**前向模式自动微分（JVP）**需要运行多少趟？若用**反向模式自动微分（VJP）**只需要运行多少趟？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：JVP 每趟算雅可比矩阵的 **1 列**（共 $n$ 列），VJP 每趟算雅可比矩阵的 **1 行**（共 $m$ 行）。

**完整解答**：

- **前向模式（JVP）**：雅可比矩阵有 $n = 1,000,000$ 列，每趟传一个单位基向量 $e_j$ 算 1 列，必须运行 **$1,000,000$（一百万）趟**；
- **反向模式（VJP）**：雅可比矩阵只有 $m = 2$ 行，只需跑 1 次前向建图，然后分别喂入余切种子 $\bar{y}^{(1)} = [1, 0]^\top$ 和 $\bar{y}^{(2)} = [0, 1]^\top$ 运行 **$2$ 趟**反向传播即可拿到完整的两百万个偏导元素（若训练目标只是总和 $\mathcal{L} = \mathcal{L}_1 + \mathcal{L}_2$，喂种子 $[1, 1]^\top$ **只需运行 $1$ 趟**）。

</details>

**思考与小练 2**：给定带共享子表达式的函数 $y = f(x_1, x_2) = (x_1 + x_2)(x_2 + 1)$，设分解原语为：$v_{-1} = x_1,\ v_0 = x_2,\ v_1 = v_{-1} + v_0,\ v_2 = v_0 + 1,\ v_3 = v_1 \cdot v_2 = y$。请在输入 $(x_1, x_2) = (3, 2)$ 处，按**反向模式自动微分**一步步手算所有节点的伴随变量 $\bar{v}_3, \bar{v}_2, \bar{v}_1, \bar{v}_0, \bar{v}_{-1}$，核对共享节点 $v_0 = x_2$ 的多路径梯度累加结果。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先算前向数值 $v_1 = 5,\ v_2 = 3,\ v_3 = 15$；注意 $v_0$ 同时流向了 $v_1$ 和 $v_2$，反向时 $\bar{v}_0 = \bar{v}_1 \frac{\partial v_1}{\partial v_0} + \bar{v}_2 \frac{\partial v_2}{\partial v_0}$。

**完整解答**：

1. **前向求值（Primal Trace）**：$v_{-1} = 3,\ v_0 = 2 \implies v_1 = 3 + 2 = 5,\ v_2 = 2 + 1 = 3,\ v_3 = 5 \times 3 = 15$。
2. **反向伴随传递（Adjoint Trace）**：
   - 起点：$\bar{v}_3 = 1$；
   - 逆推乘法 $v_3 = v_1 \cdot v_2$：$\bar{v}_1 = \bar{v}_3 \cdot v_2 = 1 \times 3 = 3$，$\bar{v}_2 = \bar{v}_3 \cdot v_1 = 1 \times 5 = 5$；
   - 逆推 $v_2 = v_0 + 1$：给 $\bar{v}_0$ 累加第一笔贡献 $\bar{v}_2 \cdot 1 = 5$；
   - 逆推 $v_1 = v_{-1} + v_0$：$\bar{v}_{-1} = \bar{v}_1 \cdot 1 = \mathbf{3}$；同时给 $\bar{v}_0$ 累加第二笔贡献 $\bar{v}_1 \cdot 1 = 3$，合计 $\bar{v}_0 = 5 + 3 = \mathbf{8}$。
3. **解析求导验算**：$y = x_1 x_2 + x_1 + x_2^2 + x_2 \implies \frac{\partial y}{\partial x_1} = x_2 + 1 = 3$，$\frac{\partial y}{\partial x_2} = x_1 + 2x_2 + 1 = 3 + 4 + 1 = 8$，结果一致。如果在实现时把 `v0.grad += ...` 错写成了覆盖 `v0.grad = ...`，就会漏掉第一笔 $5$ 只剩 $3$。

</details>

**思考与小练 3**：在 PyTorch 训练循环里，为什么每次调用 `loss.backward()` 之前通常都必须显式写一句 `optimizer.zero_grad()`？如果漏写了这一句，连续跑两个 Mini-batch 后 `.grad` 里存的是什么？在什么工程场景下我们反而会**故意连续几个小 batch 不清零梯度**？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：结合伴随变量默认累加机制 `grad += new_grad`，思考显存装不下大 Batch 时怎么靠多次小 Batch 凑出等价的大 Batch 梯度。

**完整解答**：

1. **为什么默认累加且需要清零**：为了支持计算图多分支扇出以及 RNN 跨时间步共享权重梯度相加，PyTorch 的 `backward()` 将新算出的梯度**累加（`+=`）**到叶节点的 `.grad` 缓冲区上。如果每步更新前漏写 `zero_grad()`，第 2 步的梯度就会混入第 1 步在旧权重处算出来的陈旧梯度（变成 $g_1 + g_2$），导致更新方向偏离。
2. **故意不清零的工程用法——梯度累积（Gradient Accumulation）**：假设想用等效 `Batch Size = 64` 训练大模型，但单张 GPU 显存最多只装得下 `micro_batch = 16`。只需把损失除以累积步数 $K = 4$（即 `(loss / 4).backward()`），**连续跑 4 个小 batch 不调用 `zero_grad()` 也不调用 `step()`**，让 `.grad` 累加出全部 64 个样本的平均梯度后，第 4 步再统一调一次 `optimizer.step()` 和 `optimizer.zero_grad()`，即可在小显存下等价复现大 Batch 更新。

</details>
