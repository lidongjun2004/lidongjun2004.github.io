---
title: "第七讲 · 强化学习：MDP、贝尔曼方程、Q-learning 与策略梯度"
description: "从延迟反馈与马尔可夫决策过程出发，系统推导贝尔曼方程、SARSA 与 Q-learning 时序差分更新，手算八状态房间导航实验并打通策略梯度与 Actor-Critic"
date: 2026-08-23
updated: 2026-12-03
tags: ["AI"]
---

监督学习像是有老师逐题批改：输入一张图，当场告诉你“正确答案是猫，误差 0.3”。可现实中教无人机自主交会对接、教机器狗在不平路面奔跑，或者从零学下围棋，并没有现成的“每一毫秒该给电机通多大电流”的标准答案标签。你把动作执行出去，环境状态变了，可能过了几十步才撞墙收到一个 $-100$ 的惩罚，或者抵达终点拿到一个 $+100$ 的奖励。

这种**没有逐时刻正确动作标签、动作会改变未来环境状态、且奖励信号稀疏延迟**的序贯决策学习，就是**强化学习（Reinforcement Learning, RL）**。这一讲我们结合李洪珏老师四讲强化学习课件与张宝昌老师的房间导航 Q-learning 实验，把从马尔可夫决策过程（MDP）、贝尔曼方程，到表格式时序差分（SARSA vs Q-learning），再到连续高维空间下的策略梯度（Policy Gradient）与 Actor-Critic 串通。

---

## 一、马尔可夫决策过程（MDP）与两类价值函数

把“智能体（Agent）与环境（Environment）按离散时间步 $t = 0, 1, 2, \dots$ 交互”写成数学模型，就是**马尔可夫决策过程（MDP）**五元组 $(\mathcal{S}, \mathcal{A}, P, R, \gamma)$：

- **状态空间 $\mathcal{S}$**：环境所有可能状态的集合；
- **动作空间 $\mathcal{A}$**：智能体可执行动作的集合；
- **状态转移概率 $P(s' \mid s, a) = P(S_{t+1}=s' \mid S_t=s, A_t=a)$**：在状态 $s$ 执行动作 $a$ 后跳转到新状态 $s'$ 的概率（满足无后效性，与 $t$ 之前的历史无关）；
- **奖励函数 $R(s, a, s')$（或期望即时奖励 $R(s,a)$）**：执行动作后环境反馈的标量奖惩 $R_{t+1}$；
- **折扣因子 $\gamma \in [0, 1]$**：把未来奖励折算到当下的权重。从时刻 $t$ 开始往后的**累积折扣回报（Return）**定义为：

$$
G_t = R_{t+1} + \gamma R_{t+2} + \gamma^2 R_{t+3} + \dots = \sum_{k=0}^{\infty} \gamma^k R_{t+k+1} = R_{t+1} + \gamma G_{t+1}
$$

为什么要引入 $\gamma < 1$（例如 $\gamma = 0.95$）？一是在无限长持续任务中防止无穷级数发散到 $+\infty$（若每步奖励有界 $\lvert R \rvert \le R_{\max}$，则 $\lvert G_t \rvert \le \frac{R_{\max}}{1 - \gamma}$ 收敛）；二是体现“早拿奖励比晚拿奖励更值钱”——比如终点只有 $+100$ 分而沿途为 $0$ 分时，$\gamma = 0.95$ 会天然引导机器人挑**步数最少的最短路径**走向终点，多绕一步分数就打一次九五折。

智能体的行为准则由**策略（Policy）$\pi(a \mid s) = P(A_t = a \mid S_t = s)$** 决定。为了评估一个策略 $\pi$ 好不好，我们定义两个价值函数：

1. **状态价值函数 $V^\pi(s)$**：从状态 $s$ 出发，一直遵循策略 $\pi$ 行动能拿到的期望回报：

   $$
   V^\pi(s) = \mathbb{E}_\pi\big[G_t \mid S_t = s\big]
   $$

2. **动作价值函数（Q 函数）$Q^\pi(s, a)$**：在状态 $s$ 先做出动作 $a$，之后再一直遵循策略 $\pi$ 行动能拿到的期望回报：

   $$
   Q^\pi(s, a) = \mathbb{E}_\pi\big[G_t \mid S_t = s, A_t = a\big]
   $$

利用回报的一步展开递推式 $G_t = R_{t+1} + \gamma G_{t+1}$，把期望拆开就得到**贝尔曼期望方程（Bellman Expectation Equation）**：

$$
V^\pi(s) = \sum_{a \in \mathcal{A}} \pi(a \mid s) Q^\pi(s, a), \qquad Q^\pi(s, a) = \sum_{s' \in \mathcal{S}} P(s' \mid s, a) \Big[ R(s, a, s') + \gamma V^\pi(s') \Big]
$$

如果我们要找**最优策略 $\pi^*$**，它的最优状态价值 $V^*(s) = \max_\pi V^\pi(s)$ 和最优动作价值 $Q^*(s, a) = \max_\pi Q^\pi(s, a)$ 则满足非线性的**贝尔曼最优方程（Bellman Optimality Equation）**：

$$
Q^*(s, a) = \sum_{s' \in \mathcal{S}} P(s' \mid s, a) \left[ R(s, a, s') + \gamma \max_{a' \in \mathcal{A}} Q^*(s', a') \right]
$$

一旦求出了准确的 $Q^*(s, a)$ 表，选最优动作连环境转移概率 $P(s' \mid s, a)$ 都不用知道——在任何状态 $s$ 直接挑 $a^*(s) = \arg\max_a Q^*(s, a)$ 就是最优确定性策略。这也是无模型强化学习偏爱直接学 $Q(s, a)$ 而不是 $V(s)$ 的原因。

当环境转移矩阵 $P(s'\mid s,a)$ **已知**（基于模型 Model-Based）时，用动态规划（DP）里的**策略迭代**（交替策略评估与贪心改进）或**值迭代**（直接把贝尔曼最优算子当不动点迭代 $V_{k+1}(s) \leftarrow \max_a \sum_{s'} P(s'\mid s,a)[R + \gamma V_k(s')]$）就能解出；但真实世界通常不知道状态转移概率表，智能体只能靠实际交互攒样本——这就进入了**无模型（Model-Free）学习**。

---

## 二、无模型时序差分：SARSA（On-Policy）与 Q-learning（Off-Policy）

在未知环境模型时，怎么靠交互轨迹 $(s_t, a_t, r_{t+1}, s_{t+1})$ 更新 $Q$ 表？

- **蒙特卡洛（MC）方法**等一整局游戏结束算出真实总回报 $G_t$，再往均值方向拉：$Q(s_t, a_t) \leftarrow Q(s_t, a_t) + \alpha [G_t - Q(s_t, a_t)]$。它无偏，但整局多步噪声攒在一起导致**方差较大**，且没法用于不终止的持续任务；
- **时序差分（Temporal Difference, TD）方法**结合了蒙特卡洛的“采样交互”和动态规划的“**自举（Bootstrapping，用后继状态的当前估计值替代后面的真实总和）**”：每走完**一步**，拿到即时奖励 $r_{t+1}$ 和新状态 $s_{t+1}$，当场构造一个 **TD 目标（TD Target）**更新 $Q(s_t, a_t)$。

根据“构造 TD 目标时怎么选下一步动作 $a'$”，分出了最常对比的两大算法：

1. **SARSA（同策略 On-Policy TD 控制）**：智能体按带探索的策略（如 $\epsilon$-greedy）在 $s_{t+1}$ **实际选中并即将执行的下一步动作是 $a_{t+1}$**（五元组 $S_t, A_t, R_{t+1}, S_{t+1}, A_{t+1}$ 拼出单词 SARSA），用它更新：

   $$
   Q(s_t, a_t) \leftarrow Q(s_t, a_t) + \alpha \Big[ \underbrace{r_{t+1} + \gamma Q(s_{t+1}, a_{t+1})}_{\text{SARSA 的 TD 目标}} - Q(s_t, a_t) \Big]
   $$

2. **Q-learning（异策略 Off-Policy TD 控制，Watkins 1989）**：不管智能体待会儿在 $s_{t+1}$ 会不会因为随机探索走到别处去，更新 $Q(s_t, a_t)$ 时**一律代入 $s_{t+1}$ 下所有合法动作里的最大 Q 值 $\max_{a'} Q(s_{t+1}, a')$**，直接逼近贝尔曼最优方程：

   $$
   Q(s_t, a_t) \leftarrow Q(s_t, a_t) + \alpha \Big[ \underbrace{r_{t+1} + \gamma \max_{a'} Q(s_{t+1}, a')}_{\text{Q-learning 的 TD 目标}} - Q(s_t, a_t) \Big]
   $$

（式中的括号差值 $\delta_t = \text{TD Target} - Q(s_t, a_t)$ 称为 **TD 误差**；$\alpha \in (0, 1]$ 为学习率。当 $\alpha = 1$ 且环境确定时，更新式退化为 $Q(s_t, a_t) \leftarrow r_{t+1} + \gamma \max_{a'} Q(s_{t+1}, a')$；而有随机性时必须用 $\alpha < 1$ 做滑动平均才能收敛。）

**直观对比（悬崖寻路 Cliff Walking）**：假设起点到终点紧贴着一条掉下去扣 $100$ 分的悬崖，训练期都开着 $\epsilon = 0.1$ 的随机探索（有 $10\%$ 概率乱走）。

- **Q-learning（Off-Policy）**：收集数据的行为策略（Behavior Policy）带 $\epsilon$ 探索，但更新公式里的 $\max_{a'}$ 学的是纯贪心目标策略（Target Policy），它学出的是**贴崖最短最优路径**（但训练期因为 $\epsilon$ 随机乱走偶尔会掉下悬崖）；
- **SARSA（On-Policy）**：行为策略和目标策略是同一个带 $10\%$ 随机探索的策略，它把“待会儿在悬崖边随机掉下去扣 $100$ 分”的风险算进了 $Q(s_{t+1}, a_{t+1})$ 里，结果主动绕远走上方的**安全内陆路径**。

---

## 三、完整手算复盘：课程 A～H 八状态房间导航 Q-learning 实验

我们拿本课编程作业与张宝昌老师课件里的**八房间导航问题**手算几步，看清终点奖励是怎么一步步传回整个状态图的。

环境有 `A, B, C, D, E, F, G, H` 共 8 个房间（`D` 为室外终点，进入 `D` 回合立即终止）。合法通道连接为：`A↔E`，`B↔C`，`B↔F`，`C↔G`，`C→D`，`E↔F`，`F↔G`，`G↔H`。奖励矩阵 $R$ 设定：不通的边记 $-1$（禁止采样），普通合法通道即时奖励均为 $0$，唯独跨进终点的那一步 **`C → D` 奖励为 $100$**。

设初始整张 $8 \times 8$ 的 $Q$ 表全为 $0$，学习率 $\alpha = 0.8$，折扣因子 $\gamma = 0.95$：

1. **初期阶段**：假如智能体一开始从 `B` 走到 `F`，即时奖励 $r = R(B, F) = 0$，且 `F` 的所有出边当前 $Q$ 值也全是 $0$，算出来 $Q(B, F) \leftarrow 0 + 0.8 \times (0 + 0.95 \times 0 - 0) = 0$。在第一次到达终点之前，不管在房间里怎么走，$Q$ 表全是 $0$。
2. **第一次走到 `C → D`**：此时 $r = 100$，终点 `D` 无后续价值（$\max_{a'} Q(D, a') = 0$），代入更新公式：

   $$
   Q(C, D) \leftarrow 0 + 0.8 \times \big[100 + 0.95 \times 0 - 0\big] = 80
   $$

   假如后面第二轮又经历了一次 `C → D`：

   $$
   Q(C, D) \leftarrow 80 + 0.8 \times \big[100 + 0 - 80\big] = 96
   $$

   经历若干次后，$Q(C, D)$ 收敛到不动点 **$100.00$**。
3. **价值沿图向后逐层扩散**：一旦 $Q(C, D)$ 逼近 $100$，下一次智能体走了一步 `B → C`（即时奖励 $r = R(B, C) = 0$，但新状态 `C` 的最大 Q 值 $\max_{a'} Q(C, a') = Q(C, D) = 100$），更新为：

   $$
   Q(B, C) \to 0 + 0.95 \times 100 = 95.00
   $$

   同理 `G → C` 也会收敛到 $95.00$；接着再往外扩一圈，`F → B` 和 `F → G` 收敛到 $0.95 \times 95 = 90.25$，`H → G` 收敛到 $90.25$；再往外扩，`E → F` 收敛到 $0.95^3 \times 100 \approx 85.74$；最远的角落 `A → E` 收敛到 $0.95^4 \times 100 \approx 81.45$。

总结规律：**在确定性最短路导航中，设从动作到达的新状态 $s'$ 走到终点 `D` 最少还需 $k$ 步转移，则收敛后的最优动作价值满足闭式规律 $Q^*(s, a) = 100 \times \gamma^k$。** 测试时从角落 `A` 出发，每步挑当前行最大的列号：`A(选E:81.45) → E(选F:85.74) → F(选B或G:90.25) → B(选C:95.00) → C(选D:100.00) → D`，直达出口。

---

## 四、从表格到神经网络：DQN 的三大局限与策略梯度（Policy Gradient）

当状态从 8 个房间变成游戏屏幕像素或机械臂连续关节角度时，表格存不下了，可以用神经网络 $Q_w(s, a)$ 近似动作价值函数——即 **DQN（Deep Q-Network）**（靠**经验回放池 Experience Replay** 打乱样本时序相关性，靠**定期冻结的目标网络 Target Network** $r + \gamma \max_{a'} Q_{w^-}(s', a')$ 稳住训练靶标防止发散）。

但李洪珏老师在第 10 讲课件中指出了**基于价值贪心选择（如 Q-learning / DQN）的三大局限**：

1. **无法表达随机最优策略**：有些博弈（如“剪刀石头布”或非完全信息扑克）的唯一纳什均衡最优策略是以 $(\frac{1}{3}, \frac{1}{3}, \frac{1}{3})$ 的随机概率出招；而基于价值的方法推理时取 $\arg\max_a Q(s,a)$ 永远是确定性策略，一旦固定出石头就会被对手针对；
2. **无法直接处理高维或连续实数动作空间**：比如控制六自由度航天器推进器的连续推力 $a \in [-10\text{N}, +10\text{N}]^6$，公式里那一步 $\max_{a' \in \mathcal{A}} Q_w(s', a')$ 本身就变成了一个嵌套在每步内层的高维非凸优化问题，没法直接穷举最大值；
3. **策略随微小价值变化跳变**：原本 $Q(s, a_1) = 0.50,\ Q(s, a_2) = 0.51$，权重稍微动一点让 $Q(s, a_1)$ 涨到 $0.52$，策略概率瞬间从 $0\%$ 跳变到 $100\%$，导致环境状态分布突变、训练不稳定。

解决办法是**绕开先估价值再取 $\arg\max$ 的过程，直接拿参数为 $\theta$ 的神经网络表示随机策略本身 $\pi_\theta(a \mid s)$**（离散动作最后一层套 Softmax 输出概率分布；连续动作输出高斯分布的均值 $\mu_\theta(s)$ 与标准差 $\sigma_\theta(s)$）。

设整条交互轨迹为 $\tau = (s_0, a_0, r_1, \dots, s_T)$，我们的目标是最大化期望总回报 $J(\theta) = \mathbb{E}_{\tau \sim p_\theta(\tau)}[G(\tau)]$。问题在于：轨迹概率 $p_\theta(\tau) = p(s_0)\prod_{t=0}^{T-1} \pi_\theta(a_t \mid s_t) P(s_{t+1} \mid s_t, a_t)$ 里既含策略参数 $\theta$，又含**未知且不可导的环境转移概率 $P(s_{t+1} \mid s_t, a_t)$**，怎么对 $\theta$ 求梯度？

这里使用**对数导数技巧（Log-Derivative Trick）**：利用微积分恒等式 $\nabla_\theta p_\theta(\tau) = p_\theta(\tau) \nabla_\theta \ln p_\theta(\tau)$：

1. 先对轨迹联合概率取对数，连乘变连加，所有不含 $\theta$ 的初始分布 $p(s_0)$ 和未知环境转移 $P(s_{t+1}\mid s_t, a_t)$ 对 $\theta$ 求导**全部归零消失**：

   $$
   \nabla_\theta \ln p_\theta(\tau) = \nabla_\theta \left[ \ln p(s_0) + \sum_{t=0}^{T-1} \ln \pi_\theta(a_t \mid s_t) + \sum_{t=0}^{T-1} \ln P(s_{t+1} \mid s_t, a_t) \right] = \sum_{t=0}^{T-1} \nabla_\theta \ln \pi_\theta(a_t \mid s_t)
   $$

2. 代回目标梯度（去掉 $t$ 时刻之前与当前动作无关的历史奖励，改写为因果回报 $G_t$），就得到**策略梯度定理（REINFORCE 算法）**：

   $$
   \nabla_\theta J(\theta) = \mathbb{E}_{\pi_\theta}\!\left[ \sum_{t=0}^{T-1} G_t\, \nabla_\theta \ln \pi_\theta(a_t \mid s_t) \right]
   $$

看这个公式的物理含义：$\nabla_\theta \ln \pi_\theta(a_t \mid s_t)$ 是“推高当前所选动作 $a_t$ 出现概率”的参数方向，前面乘上这步动作最终换来的回报 $G_t$——如果 $G_t > 0$，就顺着这个方向把 $\pi_\theta(a_t \mid s_t)$ 调大；如果 $G_t < 0$，就反方向把它压小。

但假如某游戏所有结局奖励全是正数（比如 $+98$ 分是差走法、$+102$ 分是好走法），纯 REINFORCE 会把所有走法概率都往上推，且蒙特卡洛 $G_t$ 方差很大。于是现代强化学习把“基于策略”和“基于价值”结合为 **Actor-Critic（演员-评论家）架构**：

- **评论家 Critic（价值网络 $V_w(s)$）**：负责给当前状态打基准分（Baseline $b(s_t) = V_w(s_t)$，减去任何只依赖状态 $s_t$ 不依赖动作 $a_t$ 的基线**不引入梯度偏差**，却能大幅降低方差）；
- **演员 Actor（策略网络 $\pi_\theta(a \mid s)$）**：不再看绝对回报，而是看“这步动作比当前状态平均水平超出了多少”——即**优势函数（Advantage）$A_t = Q(s_t, a_t) - V(s_t) \approx r_{t+1} + \gamma V_w(s_{t+1}) - V_w(s_t)$**。而大模型对齐常用的 **PPO（近端策略优化）** 更进一步，在重要性采样比率 $r_t(\theta) = \frac{\pi_\theta(a_t \mid s_t)}{\pi_{\theta_{\text{old}}}(a_t \mid s_t)}$ 上套了 $\mathrm{clip}(r_t(\theta), 1-\epsilon, 1+\epsilon)$ 限幅，防止单次策略更新幅度过大导致训练崩溃。

---

## 五、实战引导题

**思考与小练 1**：设有线性三状态走廊 `S1 ↔ S2 ↔ S3`，其中 `S3` 为终止状态。普通移动奖励为 $0$，唯独 `S2 → S3` 获得奖励 $+10$。初始所有 $Q(s,a)=0$，取学习率 $\alpha = 0.5$，折扣因子 $\gamma = 0.8$。智能体依次经历了以下两条轨迹片段：

- 第 1 幕：`S1 → S2 → S3`（终止）；
- 第 2 幕：`S1 → S2 → S3`（终止）。

请逐步手算这两幕结束后 $Q(S_1, S_2)$ 与 $Q(S_2, S_3)$ 的数值，以及长期训练收敛后的理论极限值 $Q^*(S_1, S_2)$ 和 $Q^*(S_2, S_3)$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：严格按时间先后顺序一步步套 $Q(s,a) \leftarrow Q(s,a) + 0.5[r + 0.8\max_{a'}Q(s',a') - Q(s,a)]$，注意第 1 幕走 `S1 → S2` 时 `S2` 的 Q 值还是 $0$。

**完整解答**：

1. **第 1 幕逐步追踪**：
   - 步骤 1（`S1 → S2`，$r=0$）：此时 $\max_{a'} Q(S_2, a') = 0$，故 $Q(S_1, S_2) \leftarrow 0 + 0.5 \times (0 + 0.8 \times 0 - 0) = 0$；
   - 步骤 2（`S2 → S3`，$r=10$，`S3` 终止后续为 $0$）：$Q(S_2, S_3) \leftarrow 0 + 0.5 \times (10 + 0 - 0) = 5.0$。
2. **第 2 幕逐步追踪**：
   - 步骤 1（`S1 → S2`，$r=0$）：此时新状态 `S2` 下已有 $\max_{a'} Q(S_2, a') = Q(S_2, S_3) = 5.0$，代入更新：

     $$
     Q(S_1, S_2) \leftarrow 0 + 0.5 \times (0 + 0.8 \times 5.0 - 0) = 0.5 \times 4.0 = 2.0
     $$

   - 步骤 2（`S2 → S3`，$r=10$）：

     $$
     Q(S_2, S_3) \leftarrow 5.0 + 0.5 \times (10 + 0 - 5.0) = 7.5
     $$

   两幕结束后，$Q(S_1, S_2) = 2.0$，$Q(S_2, S_3) = 7.5$。
3. **理论收敛极限**：充分迭代后，$Q^*(S_2, S_3) = 10$，$Q^*(S_1, S_2) = 0 + \gamma Q^*(S_2, S_3) = 0.8 \times 10 = 8.0$。

**易错提醒**：初学手算容易在第 1 幕算完步骤 2 后回头改写步骤 1——单步在线 Q-learning 只能用**当时刻已经写入表里的值**自举，终点的奖励每跑完一幕最多往回多传一步（这也是 DQN 引入经验回放随机采样能加速传播的原因）。

</details>

**思考与小练 2**：严格证明策略梯度中引入任意只依赖于状态 $s$（不依赖于动作 $a$）的基线函数 $b(s)$ 时，梯度期望值保持无偏，即：

$$
\mathbb{E}_{a \sim \pi_\theta(\cdot \mid s)}\big[ b(s)\, \nabla_\theta \ln \pi_\theta(a \mid s) \big] = \mathbf{0}
$$

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：写出对动作 $a$ 的期望求和（或积分），利用 $\pi_\theta(a\mid s)\nabla_\theta \ln \pi_\theta(a\mid s) = \nabla_\theta \pi_\theta(a\mid s)$，再把梯度算子提到求和号外面。

**完整解答**：

对给定状态 $s$，展开动作空间上的期望（离散求和，连续把 $\sum_a$ 换为 $\int \mathrm{d}a$ 一致）：

$$
\begin{aligned}
\mathbb{E}_{a \sim \pi_\theta(\cdot \mid s)}\big[ b(s)\, \nabla_\theta \ln \pi_\theta(a \mid s) \big] &= \sum_{a \in \mathcal{A}} \pi_\theta(a \mid s)\, b(s)\, \frac{\nabla_\theta \pi_\theta(a \mid s)}{\pi_\theta(a \mid s)} \\
&= b(s) \sum_{a \in \mathcal{A}} \nabla_\theta \pi_\theta(a \mid s) \\
&= b(s)\, \nabla_\theta \left( \sum_{a \in \mathcal{A}} \pi_\theta(a \mid s) \right) = b(s)\, \nabla_\theta (1) = \mathbf{0}
\end{aligned}
$$

因为 $b(s)$ 与 $a$ 无关可以提到求和号外，而合法概率分布对所有动作之和恒等于常数 $1$，其对 $\theta$ 的梯度恒为零向量。如果错误地选了一个依赖动作 $a$ 的基线 $b(s, a)$，就不能提到求和号外面，梯度就会产生偏差。

</details>

**思考与小练 3**：在 $\epsilon$-greedy 探索策略中，设动作空间共有 $\lvert \mathcal{A} \rvert = 4$ 个离散动作，当前状态下它们的估计值分别为 $Q(s, a_1) = 8, Q(s, a_2) = 5, Q(s, a_3) = 5, Q(s, a_4) = 2$，取探索率 $\epsilon = 0.2$。请问智能体在这一步选中最优动作 $a_1$ 的概率是多少？选中最差动作 $a_4$ 的概率又是多少？（注意别漏算均匀随机分支抽中 $a_1$ 的那一份。）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：标准 $\epsilon$-greedy 定义为“以 $1 - \epsilon$ 的概率直选贪心动作 $a^*$，以 $\epsilon$ 的概率在**全部 $\lvert \mathcal{A} \rvert$ 个动作（包含 $a^*$ 自身）**中等概率均匀随机抽一个”。

**完整解答**：

- 选中非贪心动作（如 $a_4$）只能在 $\epsilon$ 均匀探索分支抽中，概率为：

  $$
  P(A = a_4 \mid s) = \frac{\epsilon}{\lvert \mathcal{A} \rvert} = \frac{0.2}{4} = 0.05\ (5\%)
  $$

  （同理 $a_2, a_3$ 也各为 $0.05$。）
- 选中贪心最优动作 $a_1$ 包含“贪心直选 $1 - \epsilon$”与“均匀探索抽中 $\frac{\epsilon}{\lvert \mathcal{A} \rvert}$”两部分之和：

  $$
  P(A = a_1 \mid s) = (1 - \epsilon) + \frac{\epsilon}{\lvert \mathcal{A} \rvert} = 0.8 + \frac{0.2}{4} = 0.85\ (85\%)
  $$

- 归一化验算：$0.85 + 0.05 + 0.05 + 0.05 = 1.00$。做题时不要直接答最优动作概率是 $1 - \epsilon = 0.80$，否则四个动作概率加起来不等于 $1$。

</details>
