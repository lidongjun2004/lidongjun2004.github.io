---
title: 第 2 讲 · 程序设计、递归与调试
description: 衔接北航程序设计实践要求，掌握多模块大作业拆解、测试数据边界构造、文件重定向对拍、断点 Watch 调试定位，以及递归栈帧追踪与非递归栈模拟。
date: 2026-08-27
updated: 2026-12-02
---

很多同学大一上写百行以内的 C 语言小题顺风顺水，一到大一下《数据结构》前两次作业和综合大作业（比如“小型图书馆管理”、“C 程序括号匹配审查”、“代码相似性检测”），面对三四百行代码就开始乱阵脚：所有逻辑全塞在一个 `main` 函数里，全局变量满天飞，样例一跑就挂——要么输出少一行，要么直接弹出段错误（Segmentation Fault）或卡死循环，盯着屏幕看两小时也找不出哪一行写歪了。

宋友老师在《程序设计实践》补充课件里把话挑得很明：**读别人的代码只能帮你理解语法，真正的程序设计能力来自自己拆解问题、设计边界测试，以及从第一处错误状态开始科学调试。** 这一讲先把伴随整个学期上机作业与机考的工程基本功立住。

## 模块化大程序组织：别把整道题塞进 `main`

拿到一道两页纸的大作业题面，千万别上来就敲 `#include <stdio.h>` 边读题边凑 `if-else`。动手写代码前，先在草稿纸上回答清楚五个问题：

1. **输入契约**：数据从标准输入还是文件来？规模上限是多少（决定数组开多大）？以 `EOF` 结束还是以指定条数 `n` 结束？字符串里含不含空格？
2. **输出契约**：排序规则有几重关键字（如 2025 期末编程题：先按销售额升序，相同再按销量升序）？小数保留几位？末尾换行还是空格分隔？
3. **核心数据表示**：一条业务记录应该封装成什么样的 `struct`？整体用结构体数组、链表、BST 还是散列表组织？
4. **步骤切分（单一职责）**：把“读入解析”、“核心增删查改”、“排序统计”、“格式化写出”拆成各自独立的函数。每个函数控制在 50～80 行以内，只做好一件事。
5. **命名与风格**：常量全大写加下划线（如 `#define MAX_WORDS 10005`），业务变量用自说明名字（`word_cnt`、`head`、`in_fp`），只在局部短循环里用 `i, j, k`。

以贯穿本课程第 3、5、6 次作业的经典母题**“英文文章词频统计”**为例，干净的主干骨架长这样——`main` 函数像目录一样清晰，哪一层出问题一眼就能隔离出来：

```c
#include <stdio.h>
#include <ctype.h>
#include <string.h>
#include <stdlib.h>

#define MAX_WORD_LEN 64
#define MAX_WORDS    5000

typedef struct {
    char word[MAX_WORD_LEN];
    int count;
} WordEntry;

/* 1. 输入层：从文件流提取下一个全小写英文单词，读到文件尾返回 0 */
int next_word(FILE *fp, char buf[], int max_len) {
    int ch, len = 0;
    while ((ch = fgetc(fp)) != EOF && !isalpha(ch)) {
        /* 跳过所有非字母分隔符 */
    }
    if (ch == EOF) return 0;
    do {
        if (len < max_len - 1) {
            buf[len++] = (char)tolower(ch);
        }
        ch = fgetc(fp);
    } while (ch != EOF && isalpha(ch));
    buf[len] = '\0';
    return 1;
}

/* 2. 数据结构层：在词表中查找或插入单词（后续可无缝替换为链表/BST/Hash） */
void add_word(WordEntry dict[], int *size, const char *target) {
    for (int i = 0; i < *size; i++) {
        if (strcmp(dict[i].word, target) == 0) {
            dict[i].count++;
            return;
        }
    }
    strcpy(dict[*size].word, target);
    dict[*size].count = 1;
    (*size)++;
}

/* 3. 排序比较器：按字典序升序排列 */
int cmp_entry(const void *a, const void *b) {
    const WordEntry *wa = (const WordEntry *)a;
    const WordEntry *wb = (const WordEntry *)b;
    return strcmp(wa->word, wb->word);
}

int main(void) {
    FILE *fp = fopen("article.txt", "r");
    if (fp == NULL) return 1;

    static WordEntry dict[MAX_WORDS]; /* 大数组加 static 放静态区，防爆栈 */
    int word_types = 0;
    char buf[MAX_WORD_LEN];

    while (next_word(fp, buf, MAX_WORD_LEN)) {
        add_word(dict, &word_types, buf);
    }
    fclose(fp);

    qsort(dict, word_types, sizeof(WordEntry), cmp_entry);
    for (int i = 0; i < word_types; i++) {
        printf("%s %d\n", dict[i].word, dict[i].count);
    }
    return 0;
}
```

注意上面 `main` 里的工程细节：`WordEntry dict[5000]` 占大约 $5000 \times 68 \approx 340\text{ KB}$。如果写成普通局部变量放在栈帧上，在部分评测环境（如 Windows 默认 1 MB～2 MB 栈空间）再多开两个大数组（比如综合大作业编辑距离的 `int dp[3300][3300]`，足足 43 MB！）就会**还没执行第一行语句直接栈溢出崩溃**。因此，**超过几万字节的大数组，一律定义为全局变量、加 `static` 修饰，或者用 `malloc` 放到堆区**。

## 测试数据构造与科学调试定位

写完代码过了题目给的那一组样例，离满分往往还差很远——样例只测“正常路径”，评测机的隐藏测试点专挑“拐点”打。

### 三类必造测试数据

提交前自己造三组微型数据进行自测：

1. **正常数据**：覆盖一般业务逻辑（如样例输入）。
2. **边界数据（拐点数据）**：只要把某个输入加 1 或减 1 就会改变分支走向的值。比如：
   - 数量边界：$n = 0$（空表）、$n = 1$（单元素表，首尾重合！链表题十有八九挂在单结点或删头尾结点上）、$n = N_{\max}$（数组最大容量，检查是否差一越界）；
   - 数值边界：成绩 `0, 59, 60, 100`；字符串扩展题里的 `a-b-c` 连续连字符、首尾就是 `-`；超长整数减法里两数相等结果为 `0`、连续借位 `10000 - 1 = 9999`。
3. **非法或退化数据**：例如扩展字符题里的逆序 `z-a` 或同字符 `a-a`、括号匹配里上来第一个字符就是右括号 `)`、括号出现在引号或注释内部等。

### 文件重定向与高效 Debug 方法

每次调试都要手动往控制台粘贴二十行输入太低效了。在本地调试标准输入输出的题目时，可以在 `main` 开头加条件编译把标准输入重定向到本地 `in.txt`，提交时无需删改（线上评测未定义 `LOCAL_DEBUG` 宏会自动忽略）：

```c
#ifdef LOCAL_DEBUG
    freopen("in.txt", "r", stdin);
    freopen("my_out.txt", "w", stdout);
#endif
```

当复现出一组必错反例后，不要从头到尾盲看代码，用**二分缩小包围圈**的方法抓“第一处偏离预期的程序状态”：

1. **断点 + Watch 变量监控（IDE 调试器）**：在 Dev-C++ 或 VS Code（GDB/LLDB）中，先把断点打在“数据读入刚结束”的位置。单步执行（Step Over 跨过子函数 / Step Into 进入子函数），在 Watch 窗口盯住核心变量——**先确认输入到底读对没有**！《猪脚说》统计过，近三分之一的“算法错误”其实是 `scanf` 吃掉了不该吃的字符或漏读了最后一行。
2. **二分插入无缓冲日志（`fprintf(stderr, ...)`）**：如果程序发生了**段错误**或**死循环**，在主流程正中间打一行 `fprintf(stderr, "[line %d] p=%p, i=%d\n", __LINE__, (void*)p, i);`（注意用无缓冲的 `stderr` 或紧跟 `fflush(stdout)`，否则崩溃前缓冲区里的 `printf` 还没刷到屏幕上，会误导你以为崩在更早的位置！）。看崩溃前最后打印到哪一行，几次折半就能锁死出错行。
3. **北航上机最常见的六大“隐形错误”自查单**：

| 高频故障现象 | 头号嫌疑原因 | 标准修复写法 |
| --- | --- | --- |
| 本地能过、交上去随机错（WA） | 局部变量 `sum/cnt/flag` 未初始化，栈上残留垃圾值；字符串末尾漏补 `'\0'` | 声明时立即显式赋初值 `int cnt = 0;`；手动拼串后必写 `s[len] = '\0';` |
| `double` 读入永远是 `0.0` | `scanf("%f", &d)` 格式符与 `double*` 不匹配 | `scanf` 读 `double` 必须用 `"%lf"`（`printf` 用 `"%f"`） |
| 读完数字再读字符/行，读出空串 | `scanf("%d", &n)` 把换行符 `'\n'` 留在了输入缓冲区，紧接着被 `getchar()` 或 `fgets()` 吃掉 | 读完数字后循环 `getchar()` 清掉首行残余直到 `'\n'`，或用 `" %c"` 跳过空白符 |
| 算到第 13 步突然变负数或乱码 | 32 位 `int` 上限约为 $2.14 \times 10^9$，而 $13! = 6{,}227{,}020{,}800$ 已经算术溢出（课件经典案例） | 涉及连乘、平方和、大权值累加一律改用 `long long`（格式符 `"%lld"`） |
| 秒崩段错误（SegFault） | 数组下标从 `1..n` 访问了 `a[n]`（只开了 `a[n]`）；解引用了 `NULL` 指针（如 `p->next->next` 未判 `p->next != NULL`） | 数组大小统一多开 5～10 个余量；链式指针多级跳转前逐级判空 |
| Windows 打开文件路径永远 `NULL` | 写成 `fopen("d:\input.txt", "r")`，`\i` 被当成非法转义字符 | 反斜杠必须双写转义 `"d:\\input.txt"` 或直接用正斜杠 `"d:/input.txt"` |

## 递归设计三要素与调用栈追踪

很多数据结构本身就是递归定义的（例如：一棵二叉树要么为空，要么由根结点、左子树和右子树组成；一条单链表要么为空，要么由头结点和剩余子链表组成）。处理这类问题时，递归能把几十行循环缩成五六行清晰代码。

写对任何一个递归函数，只抓三个刚性要素：

1. **明确函数语义**：先用一句话定死“`func(参数)` 返回什么或完成什么副作用”，在写函数体时相信子调用已经能正确完成小一号的任务。
2. **递归出口（Base Case）**：规模缩到最小（如 `n <= 1`、`head == NULL`、`left >= right`）时直接返回结果，不再往下调用。漏写或写偏出口必导致无限递归爆栈。
3. **向出口收敛的拆解步**：每次递归调用传进去的参数必须比当前规模严格更接近出口；若涉及共享状态修改（回溯搜索），递归返回后还要**恢复现场**。

### 手算追踪栈帧：以 2023 春期中真题与全排列回溯为例

看 2023 春季期中考试填空第 1 题：

```c
int func(int n) {
    if (n <= 1)
        return 1;
    else
        return (2 + n * func(n - 1));
}
```

求 `func(5)` 的返回值。不要从 `5` 往里硬套括号（极易漏乘系数），而是**先向下展开到出口，再自底向上列表回代**：

- 递推向下（压栈挂起）：`func(5) -> func(4) -> func(3) -> func(2) -> func(1)`；
- 触底返回（弹栈计算）：
  - $\text{func}(1) = 1$
  - $\text{func}(2) = 2 + 2 \times \text{func}(1) = 2 + 2 \times 1 = 4$
  - $\text{func}(3) = 2 + 3 \times \text{func}(2) = 2 + 3 \times 4 = 14$
  - $\text{func}(4) = 2 + 4 \times \text{func}(3) = 2 + 4 \times 14 = 58$
  - $\text{func}(5) = 2 + 5 \times \text{func}(4) = 2 + 5 \times 58 = 292$

再看第一次作业必写的经典编程题**“生成 $1 \sim n$ 的全排列（字典序输出）”**。为什么叫“回溯”？因为用数组 `used[x]` 标记数字 `x` 已被选入当前前缀后，当后面的位置全部枚举完毕退回当前层、准备换下一个数字填在当前位时，**必须把刚刚填过的数字重新标回未使用（`used[x] = 0`）**，否则别的分支永远拿不到这个数：

```c
#include <stdio.h>

int path[12], used[12], n;

void dfs_perm(int pos) {
    if (pos > n) {                      /* 1. 递归出口：1..n 位置全部填满 */
        for (int i = 1; i <= n; i++) {
            printf("%d%c", path[i], (i == n) ? '\n' : ' ');
        }
        return;
    }
    for (int x = 1; x <= n; x++) {      /* 按 1..n 升序枚举，天然保证字典序 */
        if (!used[x]) {
            path[pos] = x;              /* 2. 做选择 */
            used[x] = 1;
            dfs_perm(pos + 1);          /* 3. 递归填下一个位置 */
            used[x] = 0;                /* 4. 撤销选择（恢复现场！） */
        }
    }
}
```

**思考与小练 1（递归语句位置与执行顺序）**：观察两个只调换了两行顺序的函数——`print_a` 先执行 `putchar(*s);` 再调用 `print_a(s + 1);`，而 `print_b` 先调用 `print_b(s + 1);` 再执行 `putchar(*s);`（两者出口均为 `if (*s == '\0') return;`）。传入 `"BUAA"`，它们各自输出什么？（提示：区分打印动作发生在“压栈递进途中”还是“弹栈归来途中”。）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：画出栈帧压入顺序 `'B' -> 'U' -> 'A' -> 'A' -> '\0'`，看 `putchar` 是在子调用之前触发还是子调用返回之后触发。

**完整解答**：

- `print_a("BUAA")` 输出正序的 **`BUAA`**：每次进入栈帧先打印当前字符 `*s`，再去递归处理后缀 `s + 1`。
- `print_b("BUAA")` 输出逆序的 **`AAUB`**（第一次作业填空第 9 题原型）：每次进入栈帧先把打印动作挂起，一路压栈直到指向末尾 `'\0'` 返回；随后栈按“后进先出”的顺序依次弹出 `'A'`、`'A'`、`'U'`、`'B'` 所在的栈帧并执行 `putchar(*s)`。

**易错提醒**：这套“递进前动作 = 正序，归来后动作 = 逆序”的机制在后续章节反复出现——第 4 讲递归释放单链表（必须先递归释放后继，归来再 `free` 当前结点）和第 8 讲二叉树的前/中/后序遍历，底层全是同一个栈帧挂起原理。

</details>

## 递归转非递归：手动模拟系统调用栈

在航空航天控制等安全关键软件（课件特别点明的应用背景）或树深可能达到 $10^5$ 的极端数据下，不能依赖容量有限的系统调用栈，需要我们手动把递归改写成循环。改写分两种情况：

### 情况一：尾递归与单向递推——无需开栈，直接改 `while` 循环

如果递归调用是整个函数体执行的**最后一个动作**，返回后不再做任何额外运算（称为**尾递归**，如前面的 `print_a`、链表的尾递归查找、折半查找），那上一层的局部变量根本不需要保留！直接用循环更新参数覆盖旧值即可，额外空间从 $O(n)$ 降到 $O(1)$：

```c
/* 把 print_a 的尾递归直接拉平为 O(1) 空间的循环 */
void print_a_iter(const char *s) {
    while (*s != '\0') {
        putchar(*s);
        s = s + 1;   /* 直接原地更新形参，省去压栈与返回 */
    }
}
```

### 情况二：通用非尾递归——显式定义栈帧结构体模拟调用栈

当递归调用之后还有未完成的语句，或者有多次分支递归（如汉诺塔 `hanoi(n, A, B, C)`、二叉树后序遍历）时，我们就把系统帮我们干的活搬到明面上：定义一个结构体保存当前层的参数和阶段标志，用数组手写一个栈。

以三柱汉诺塔为例（把 `n` 个盘子从 `from` 借 `aux` 移到 `to`）：

- 原递归逻辑分三步：① `hanoi(n-1, from, to, aux)`；② 打印 `from -> to`；③ `hanoi(n-1, aux, from, to)`。
- 注意**栈是后进先出的**！如果我们想让子任务按 ① $\to$ ② $\to$ ③ 的顺序出栈执行，压栈顺序就必须**反过来按 ③ $\to$ ② $\to$ ① 入栈**：

```c
#include <stdio.h>

typedef struct {
    int n;
    char from, aux, to;
    int op_only; /* 1 表示直接打印移动一步，0 表示还需继续拆解的子问题 */
} HanoiFrame;

void hanoi_nonrec(int n, char A, char B, char C) {
    HanoiFrame stack[64];
    int top = -1;
    stack[++top] = (HanoiFrame){n, A, B, C, 0};

    while (top >= 0) {
        HanoiFrame cur = stack[top--];
        if (cur.n == 1 || cur.op_only == 1) {
            printf("%c -> %c\n", cur.from, cur.to);
        } else {
            /* 逆序压栈：先压第 ③ 步，再压第 ② 步打印，最后压第 ① 步（最先弹出执行） */
            stack[++top] = (HanoiFrame){cur.n - 1, cur.aux, cur.from, cur.to, 0};
            stack[++top] = (HanoiFrame){1, cur.from, cur.aux, cur.to, 1};
            stack[++top] = (HanoiFrame){cur.n - 1, cur.from, cur.to, cur.aux, 0};
        }
    }
}
```

拿 $n = 2$ 手推一遍：初始压入 `(2, A, B, C, 0)`；弹出后依次压入 `(1, B, A, C)`、`打印 A->C`、`(1, A, C, B)`；随后依次从栈顶弹出执行：`A -> B`，接着 `A -> C`，最后 `B -> C`，与递归版本完全一致。

**思考与小练 2（找 Bug 实战：为什么这段代码交上去拿 0 分）**：某同学写了一段统计多行输入中数字字符总个数的程序，题面说明“第一行输入行数 $n$（$1 \le n \le 100$），随后输入 $n$ 行字符串（每行不超过 80 个字符，可能含空格）”。请找出下面代码中的**全部 3 处致命错误**：

```c
#include <stdio.h>
#include <ctype.h>

int count_digits(char line[]) {
    int cnt;
    for (int i = 0; i <= 80; i++) {
        if (isdigit(line[i])) cnt++;
    }
    return cnt;
}

int main() {
    int n, total = 0;
    char buf[80];
    scanf("%d", &n);
    for (int k = 0; k < n; k++) {
        fgets(buf, 80, stdin);
        total += count_digits(buf);
    }
    printf("%d\n", total);
    return 0;
}
```

（提示：对照本讲的“隐形错误自查单”，逐行检查输入缓冲区残留、局部变量初值、字符串结束符与数组下标上界。）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：模拟输入 `n = 2` 后跟两行文本时，第一次 `fgets` 读到了什么、`cnt` 从几开始加、以及 `line[i]` 扫到了哪里。

**完整解答**：

共有 3 处致命错误：

1. **`scanf` 残留换行符导致漏读最后一行**：`scanf("%d", &n)` 读完整数后，第一行末尾的 `'\n'` 还留在输入流里。紧接着第 1 次循环的 `fgets` 直接把这个孤零零的 `'\n'` 当成第一行读走了，导致真正第 $n$ 行根本没读进来！应在 `scanf` 后加 `int ch; while ((ch = getchar()) != '\n' && ch != EOF) {}` 吸收掉首行残余字符。
2. **局部变量 `cnt` 未初始化**：`int cnt;` 存的是栈帧上的随机垃圾值，累加出来的完全是随机数，必须写成 `int cnt = 0;`。
3. **数组缓冲区过小 + 循环不看 `'\0'` 且越界访问 `line[80]`**：
   - 每行最多 80 个有效字符，加上 `fgets` 读入的 `'\n'` 和结尾 `'\0'`，`buf` 至少要开到 `char buf[85];`；
   - `for (int i = 0; i <= 80; i++)` 既在 `i = 80` 时越界访问了 `buf[80]`，又跨过了字符串实际的结束符 `'\0'` 去扫描数组后半段未覆盖的旧内存（会把上一行长串残留的数字重复算进去！）。正确循环条件必须是 `for (int i = 0; line[i] != '\0'; i++)`。

**易错提醒**：在 C 语言里处理字符串，永远以 `s[i] != '\0'` 作为扫描边界，绝不能用数组声明容量代替字符串实际长度！

</details>

**思考与小练 3（回溯剪枝设计）**：在前面的全排列函数 `dfs_perm` 基础上，如果题目改成“从 $1 \sim n$ 中选出 $k$ 个不重复的数，按递增组合输出（例如 $n=4, k=2$ 时输出 `1 2`, `1 3`, `1 4`, `2 3`, `2 4`, `3 4`，其中 `2 1` 与 `1 2` 视为同一组合不重复输出）”，应该怎样设计递归参数才能天然去重，连 `used[]` 数组都省掉？（提示：组合要求 `comb[1] < comb[2] < ... < comb[k]`，只需限制下一层允许从哪个数 `start` 开始往后选。）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：给递归函数增加下界参数 `start`，每次选定 `x` 后，下一个位置只从 `x + 1` 开始枚举，并利用剩余可选元素个数提前剪枝。

**完整解答**：

```c
int comb[12], n, k;

void dfs_comb(int pos, int start) {
    if (pos > k) {
        for (int i = 1; i <= k; i++) {
            printf("%d%c", comb[i], (i == k) ? '\n' : ' ');
        }
        return;
    }
    /* 剪枝：还需选 (k - pos + 1) 个数，因此 x 最大只能取到 n - (k - pos) */
    for (int x = start; x <= n - (k - pos); x++) {
        comb[pos] = x;
        dfs_comb(pos + 1, x + 1);
    }
}
```

调用 `dfs_comb(1, 1)` 即可。因为严格限制了递增采样方向，不仅消除了重复排列，还省去了 `used` 标记数组。

**易错提醒**：做回溯题先分清“排列（顺序敏感，每层从 1 扫到 $n$ 配合 `used[]`）”还是“组合/子集（顺序无关，每层从 `start` 往后扫）”，能少写一半冤枉代码。

</details>
