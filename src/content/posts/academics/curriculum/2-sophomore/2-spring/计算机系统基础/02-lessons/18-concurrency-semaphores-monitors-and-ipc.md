---
title: "第 18 讲 · 互斥原语、信号量 PV 实战、管程与 IPC"
description: "从 Peterson 算法与硬件 TSL 自旋锁推导出信号量 PV 实现，吃透北航期末四大 PV 编程母题、Mesa 管程 while 等待规则与 IPC。"
date: 2026-08-27
updated: 2026-12-03
---

上一讲我们看到两个并发进程一旦同时读写同一个共享变量（如余票数量、仓库库存或链表指针），指令交错就会造成难以复现的数据错误——这种最终结果依赖于并发执行流精确时序的问题叫做**竞态条件（Race Condition）**。

访问共享资源（**临界资源**）的那段代码称为**临界区（Critical Section）**。正确的临界区同步机制需遵循四条准则：**空闲让进**、**忙则等待**（保证互斥）、**有限等待**（避免进程无限饥饿）和**让权等待**（进不去时尽量让出 CPU 阻塞睡眠，避免长时间忙等）。这一讲在北航期末常考一道 **10~15 分的信号量 PV 编程大题**。

## 从纯软件 Peterson 到硬件原子指令 TSL

在没有操作系统信号量的底层，如何仅靠内存读写或单条硬件指令锁住临界区？

### 1. 纯软件双进程互斥：Peterson 算法的“举手与谦让”

单设轮流变量 `turn` 会在一方不想进时把另一方也挡在门外（违背**空闲让进**）；单设意愿数组 `interested[2]` 又会在双方同时置 `TRUE` 后引发冲突或死锁。**Peterson 算法**将两者结合起来（2024 春期中填空第 6 题原题）：

```c
#define FALSE 0
#define TRUE  1
int turn;                 // 谦让标志：发生争抢时轮到谁等待/谁先入
int interested[2];        // 意愿标志：谁现在想进临界区

void enter_region(int process) {       // process 取 0 或 1
    int other = 1 - process;           // 对方编号
    interested[process] = TRUE;        // 第 1 步：先举手表明“我想进”
    turn = process;                    // 第 2 步：把 turn 置成自己（后写者覆盖，让先写者先进）
    while (turn == process && interested[other] == TRUE)
        ;                              // 第 3 步（期中填空第 13 行）：若对方也举手且我是后写 turn 的人，忙等
}

void leave_region(int process) {
    interested[process] = FALSE;       // 第 4 步（期中填空第 18 行）：放下手，放行等待中的对方
}
```

验证互斥与无死锁性质：

- 若只有进程 0 想进：`interested[1] == FALSE`，`while` 条件为假，直接进入（满足空闲让进）；
- 若 0 和 1 几乎同时进入：两人都把自己的 `interested` 置成了 `TRUE`，随后先后往同一个全局变量 **`turn`** 写 `0` 和 `1`——假设进程 1 后写，最终 `turn` 定格为 **`1`**。结果进程 0 看到 `turn == 1 != 0` 跳出循环先进临界区，进程 1 看到 `turn == 1 && interested[0] == TRUE` 在外等待，等 0 退出将 `interested[0] = FALSE` 清零，1 随即进入。（注意：**第 1 步置 `interested` 和第 2 步写 `turn` 不能颠倒顺序**，且在现代乱序多核处理器上需配合内存屏障指令防止硬件访存重排。）

### 2. 硬件原子指令：`Test-and-Set (TSL)` 实现自旋锁与信号量原语

硬件 CPU 提供了**不可被中断或多核交错打断的原子读-改-写指令 `test_and_set(boolean *lock)`**（语义：原子地读出 `*lock` 的旧值作为返回值，同时将 `*lock` 置为 `1`）或 **`compare_and_swap (CAS)`**。

利用 `test_and_set` 可直接写出内核底层的**自旋锁（Spinlock）**：加锁为 `while (test_and_set(&lock) == 1) ;`，解锁为 `lock = 0;`。自旋锁拿不到锁时持续占用 CPU 循环检查，适合保护几条指令的超短内核临界区——它最典型的用途就是**在内核内部保护信号量结构体自身的 `P(s)` 与 `V(s)` 操作是原子的**（**2024 春期中第 7 大题 10 分原题**）：

```c
typedef struct {
    int count;          // 资源计数值
    Queue queue;        // 阻塞等待进程队列
    boolean lock;       // 初值为 0 的自旋锁，保护并发调用 P/V 时互斥修改 count 与 queue
} Semaphore;

void P(Semaphore *s) {
    while (test_and_set(&s->lock) == 1) ;  // 获取自旋锁
    s->count--;
    if (s->count < 0) {
        将当前进程状态置为阻塞态并加入 s->queue;
        s->lock = 0;                       // 关键：切换睡眠前必须先释放自旋锁，否则引发死锁
        调用调度器 schedule() 切换其他就绪进程上 CPU;
    } else {
        s->lock = 0;                       // 资源充足，释放自旋锁直接返回
    }
}

void V(Semaphore *s) {
    while (test_and_set(&s->lock) == 1) ;
    s->count++;
    if (s->count <= 0) {                   // 说明此前 count < 0，队列中存在阻塞进程
        从 s->queue 移出一个进程，将其状态改为就绪态并放入就绪队列;
    }
    s->lock = 0;
}
```

记录型信号量 `s->count` 的三段数值含义：

- **`count > 0`**：当前剩余 `count` 个可用资源；
- **`count == 0`**：可用资源为 `0`，且等待队列中没有阻塞进程；
- **`count < 0`**：可用资源为 `0`，且 **$\lvert\text{count}\rvert$（绝对值）恰好等于当前阻塞在 `s->queue` 中的等待进程数**。

## 北航期末 PV 编程大题经典母题与防死锁规则

编写任何 PV 同步程序时，必须遵守一条防死锁规则：**同一个进程连续执行两次 `P` 操作时，永远“先 `P` 资源/容量同步信号量（如 `empty` / `full`），后 `P` 互斥锁 `mutex`”**。如果反过来先持有 `mutex` 再执行 `P(empty)`，一旦缓冲区已满（`empty == 0`），生产者就会**带着未释放的 `mutex` 进入睡眠**，消费者想进缓冲区取货腾空位却被挡在 `P(mutex)` 外面，立即形成死锁。（`V` 操作不会阻塞，顺序可互换。）

### 母题一：多类产品共用有限容量缓冲区的生产者—消费者（2022 春期末 A 卷第 8 大题原题）

*场景*：1 个仓库最多容纳 30 件产品（不分类型），每次只允许 1 个产品进出；甲车间产 A、乙车间产 B；客户 A 只取 A、客户 B 只取 B。
*信号量设计*：**共用总容量上限则共用同一个 `empty = 30`；按品类定点取货则分别设置 `fullA = 0` 和 `fullB = 0`**，外加保护仓库互斥进出的 `mutex = 1`：

```c
semaphore empty = 30;   // 仓库总剩余空位数（甲、乙车间共用）
semaphore fullA = 0;    // 仓库现有 A 产品件数
semaphore fullB = 0;    // 仓库现有 B 产品件数
semaphore mutex = 1;    // 仓库进出互斥锁

process WorkshopA() {   // 乙车间结构相同，将 V(fullA) 改为 V(fullB)
    while (1) {
        produce_A();
        P(empty);       // 1. 先申请空位（满则在此阻塞，不持有 mutex）
        P(mutex);       // 2. 互斥进入仓库
        put_A_into_warehouse();
        V(mutex);
        V(fullA);       // 3. A 产品数加 1，唤醒等待 A 的客户
    }
}

process CustomerA() {   // 客户 B 结构相同，将 P(fullA) 改为 P(fullB)
    while (1) {
        P(fullA);       // 1. 先申请 A 产品（无 A 时阻塞，不会误取 B）
        P(mutex);       // 2. 互斥进入仓库
        take_A_from_warehouse();
        V(mutex);
        V(empty);       // 3. 释放 1 个总空位，唤醒等待的车间
        consume_A();
    }
}
```

### 母题二：读者—写者三阶模型（读优先 $\to$ 写优先 $\to$ 2022 春 OS 卷公平排队）

多个读者允许**同时并发读**，写者必须与任何读者和其他写者**严格互斥**。

1. **第一阶（读者优先）**：设读者计数 `readcount = 0`（配互斥锁 `rmutex = 1`）及读写互斥锁 `wmutex = 1`——**第一个进门的读者（`++readcount == 1`）执行 `P(wmutex)` 挡住写者；最后一个出门的读者（`--readcount == 0`）执行 `V(wmutex)` 放行写者**。缺点：若读者持续不断到达使 `readcount` 不归零，写者可能饥饿。
2. **第二阶（先来先服务公平读写——2022 春 OS 独立卷第 7 大题“公园查余票 Q 与购票 B”15 分原题）**：在最外层增加初值为 `1` 的**排队信号量 `queue = 1`**，所有查询者 Q 和购票者 B 到达时都必须先过 `P(queue)`：

   ```c
   semaphore queue  = 1;   // 保证按到达先后顺序排队受理
   semaphore rmutex = 1;   // 保护 readcount
   semaphore wmutex = 1;   // 读者群与写者互斥访问 tickets
   int readcount = 0;
   int tickets = N;

   process Query_Q() {
       P(queue);                         // 按序排队
       P(rmutex);
       if (++readcount == 1) P(wmutex);  // 首个连续读者锁住写者
       V(rmutex);
       V(queue);                         // 立即释放 queue，允许紧随其后的其他 Q 并发进入读临界区

       read_tickets(tickets);            // 多个 Q 可并发读取余票

       P(rmutex);
       if (--readcount == 0) V(wmutex);  // 最后一个读者离开，放行写者
       V(rmutex);
   }

   process Buyer_B() {
       P(queue);                         // 按序排队
       P(wmutex);                        // 等待前序读者/写者全部离开并独占资源
       V(queue);                         // 获得 wmutex 后再释放 queue，后续请求将被 wmutex 挡住

       if (tickets > 0) {                // 余票为 0 时不执行写操作
           tickets--;
       }
       V(wmutex);
   }
   ```

3. **第三阶（写者优先——2026 春 OS 第 4 次作业第 1 题）**：增加写者计数 `writecount = 0`（配 `wcount_mutex = 1`）和读者准入闸门 `readtry = 1`——第一个到达的写者执行 `P(readtry)` 封锁后续读者入口，直到最后一个写者完成才执行 `V(readtry)`。

### 母题三：哲学家就餐破死锁方法

5 位哲学家围坐，每人左右各一根叉子 `fork[5]`（初值全 `1`）。若每人都先拿左叉再拿右叉，5 人同时拿起左叉就会死锁。三种常用改法：

1. **限制同时取叉人数（2022 春期末单选第 10 题）**：增设信号量 `room = 4`，最多允许 **4 人**同时去拿叉子；
2. **奇偶编号反序拿叉（破坏循环等待）**：偶数号先拿左叉再拿右叉，奇数号先拿右叉再拿左叉；
3. **保护检查左右叉同时可用才一次拿走**（破坏请求并保持）。

## 管程（Monitor）的 `while` 规则与进程间通信（IPC）

**管程（Monitor）**将共享状态与操作函数封装在一起，自动保证同一时刻**最多只有 1 个线程在管程内部执行**；条件不满足时调用条件变量 **`wait(cv)`** 自动释放管程锁并阻塞，状态改变后由其他线程调用 **`signal(cv)`** 唤醒。

**工程规则：为什么条件变量等待必须写 `while (!cond) wait(cv)`，而不能写 `if (!cond) wait(cv)`？**

- **Hoare 语义**：调用 `signal(cv)` 的线程 A 立即把管程锁移交给被唤醒的线程 B 让 B 马上运行；
- **Mesa 语义（POSIX Pthreads / Java / C++ 采用）**：线程 A 调用 `signal(cv)` **只是把线程 B 移回就绪队列，A 自己继续执行完管程函数才释放锁**。在 B 重新竞争到管程锁之前，**可能已有第三个线程 C 抢先进入管程消费掉了刚产生的条件**。若用 `if` 醒来不复查直接向下执行就会出错；用 **`while`** 醒来重新核查条件，不成立则继续等待。

### 进程间通信（IPC）四大机制（2022 春 OS 单选第 8 题）

1. **管道（Pipe）**：内核内存中的环形字节流缓冲区（数据只存在于内存中）。匿名管道半双工用于亲缘进程；命名管道 `FIFO` 可用于本机任意进程。
2. **消息队列（Message Queue）**：内核维护的格式化消息链表，信息承载量远大于信号（Signal）。
3. **共享内存（Shared Memory）**：将同一物理内存页映射到多个进程的地址空间——**读写无需陷入内核拷贝，是最快的 IPC 形式**；但**共享内存本身不提供同步保护，安全性不如内核托管的消息传递，需配合信号量或互斥锁使用**（故 2022 春 OS 单选 D 项“共享内存在效率和安全性上都要优于消息传递”错误）。
4. **套接字（Socket）**：既可用于跨机器网络通信，也可用于本机两进程通信（Unix Domain Socket）。

**思考与小练 1**：在 Peterson 算法中，如果把 `enter_region` 里的前两行颠倒了顺序：

```c
turn = process;                    // 误将写 turn 放在前面
interested[process] = TRUE;        // 后置 interested
while (turn == process && interested[other] == TRUE) ;
```

请给出一条具体的两进程指令交错序列，证明这两个进程会**同时进入临界区**导致互斥失效。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：让进程 0 先把 `turn = 0` 写完被切走（尚未置 `interested[0] = TRUE`），让进程 1 覆盖 `turn = 1` 并检查通过进入临界区，再切回进程 0 观察条件判断。

**完整解答**：

构造如下 5 步交错（初始 `interested[0] = interested[1] = FALSE`）：

1. **进程 0** 执行第 1 句：`turn = 0;`（随即发生时钟中断切走，此时 `interested[0]` 仍为 **`FALSE`**）；
2. **进程 1** 执行第 1 句：`turn = 1;`（将 `turn` 覆盖为 `1`）；
3. **进程 1** 执行第 2 句：`interested[1] = TRUE;`；
4. **进程 1** 检查 `while (turn == 1 && interested[0] == TRUE)`——因 `interested[0]` 仍为 `FALSE`，循环条件为假，**进程 1 进入临界区**；
5. **进程 0** 恢复运行，执行第 2 句 `interested[0] = TRUE;`，随后检查 `while (turn == 0 && interested[1] == TRUE)`——因第 2 步 `turn` 已被进程 1 改为 **`1`**，`turn == 0` 为假，**进程 0 也进入临界区**，互斥失效。

**易错提醒**：先置 `interested[process] = TRUE` 再写 `turn = process`，才能保证后写 `turn` 者在检查时一定能看到先来者已举起的 `interested` 标志。

</details>

**思考与小练 2**：桌面有一只容量最多放 **2 个水果** 的盘子。爸爸每次削 1 个苹果放进盘子，妈妈每次剥 1 个橘子放进盘子；儿子只等盘里有橘子时取 1 个橘子吃，女儿只等盘里有苹果时取 1 个苹果吃；每次只允许一人操作盘子。请定义信号量及其初值，用 `P/V` 写出四人的同步互斥伪代码。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：这是 2022 春期末第 8 大题（仓库容量 30）把容量改为 **2** 的同构模型。注意：**当盘子容量为 2（$>1$）时，互斥信号量 `mutex = 1` 不可省略**。

**完整解答**：

```c
semaphore plate  = 2;   // 盘子剩余空位数（初值为 2，爸妈共用）
semaphore apple  = 0;   // 盘中现有苹果数
semaphore orange = 0;   // 盘中现有橘子数
semaphore mutex  = 1;   // 互斥操作盘子（容量 > 1 时不可省略）

process Dad() {
    while (1) {
        peel_apple();
        P(plate);  P(mutex);
        put_apple();
        V(mutex);  V(apple);
    }
}
process Mom() {
    while (1) {
        peel_orange();
        P(plate);  P(mutex);
        put_orange();
        V(mutex);  V(orange);
    }
}
process Daughter() {
    while (1) {
        P(apple);  P(mutex);
        get_apple();
        V(mutex);  V(plate);
        eat_apple();
    }
}
process Son() {
    while (1) {
        P(orange); P(mutex);
        get_orange();
        V(mutex);  V(plate);
        eat_orange();
    }
}
```

**易错提醒**：凡是缓冲区容量 $N \ge 2$，务必保留 `mutex = 1`，并严格保持 `P(plate/apple/orange)` 在外、`P(mutex)` 在内。

</details>

**思考与小练 3**：前驱图同步设计题——某并行任务含 5 个子进程 `P1, P2, P3, P4, P5`，依赖约束为：`P1` 完成后 `P2` 和 `P3` 才能各自开始并发执行；`P2` 完成后 `P4` 才能开始；**只有当 `P3` 和 `P4` 都完成后，`P5` 才能开始执行**。请说明需要几个信号量、初值是多少，并写出每个进程的 `P/V` 语句。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：前驱图通用方法——**图中有几条有向依赖边 `A -> B`，就设几个初值为 `0` 的信号量 `s_AB = 0`**，起点进程完成后执行 `V(s_AB)`，终点进程开始前执行 `P(s_AB)`。

**完整解答**：

共有 **5 条有向边**（`P1->P2`, `P1->P3`, `P2->P4`, `P3->P5`, `P4->P5`），设置 5 个初值为 `0` 的信号量 `s12 = 0, s13 = 0, s24 = 0, s35 = 0, s45 = 0`：

- **`P1`**：`run_P1(); V(s12); V(s13);`
- **`P2`**：`P(s12); run_P2(); V(s24);`
- **`P3`**：`P(s13); run_P3(); V(s35);`
- **`P4`**：`P(s24); run_P4(); V(s45);`
- **`P5`**：`P(s35); P(s45); run_P5();`

**易错提醒**：“一对多”分叉边（`P1 -> P2` 和 `P1 -> P3`）应为每条边单独设一个信号量，不要共用同一个信号量做两次 `V`，以免循环执行时被同一后继进程重复消费。

</details>
