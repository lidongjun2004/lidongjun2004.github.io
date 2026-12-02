---
title: "速成 · 程序设计基础"
description: "串联从内存布局、格式化 I/O、补码浮点与指针陷阱到 C/E 赛算法模板的考前冲刺总纲，附运算符优先级速查、必背纯 C99 模板与综合自测题"
date: 2026-08-27
updated: 2026-12-02
tags: ["速成"]
---

考前冲刺《程序设计基础》，最怕知识点碎成一盘散沙：背了一堆语法细节，一上机还是在 `scanf` 换行残留、无符号数回绕、位运算优先级、数组越界或 `qsort` 减法溢出上连吃 20 分钟罚时。

这篇速成总纲把正课第 1～8 讲的因果链拧成一根绳子：先用一张全景表把内存与类型对准，再过一遍运算符优先级与十大高频翻车现场，最后把考场上最常默写的 6 套标准纯 C99 模板和评测机错误码排障路线压缩成随查随用的作战手册（北航期末允许携带纸质参考资料，建议考前亲手敲熟每一套模板）。

## 1. 一条主线贯通整门课：内存四区与类型说明书

C 语言里的一切现象，归根结底都在回答两个问题：**这块数据住在内存的哪个区？我们贴了什么类型的标签去解释这串比特？**

| 内存区域 | 住着哪些东西 | 初值与读写权限 | 容量量级与生命周期 | 典型考场事故 |
| :--- | :--- | :--- | :--- | :--- |
| **代码与只读常量区** | 机器指令、字符串字面量 `"hello"` | 只读（写操作直接硬件拦截） | 伴随进程全程 | `char *s = "abc"; s[0] = 'A';` 触发段错误 `RE` |
| **全局 / 静态区** | 全局变量/数组、`static` 局部变量 | **启动时自动全清零**，可读写 | 受题面内存限制（`64 MB` 约容 $1.5\times 10^7$ 个 `int`），全程存活 | 多组数据 `while(T--)` 忘记手动把上一组的计数清零导致 `WA` |
| **栈区（Stack）** | 普通局部变量、函数形参、返回地址 | **未初始化全是随机垃圾值** | 通常仅 **$2\sim 8\text{ MB}$**，进函数压栈、退函数立即销毁 | 在 `main` 内开 `int a[1000000]` 爆栈 `RE`；递归漏终止条件爆栈；返回局部数组地址变悬空指针 |
| **堆区（Heap）** | `malloc / calloc / realloc` 动态块 | `malloc` 为垃圾值，`calloc` 全清零 | 大容量，从申请起活到手动 `free` 为止 | 漏乘 `sizeof(int)`、用完不 `free` 导致 `MLE`、释放后不置 `NULL` 引发野指针 |

常用数值类型与 I/O 占位符硬核速查（64 位 Linux 评测环境标准）：

| 类型 | 字节数 | 取值范围 / 有效精度 | `scanf` 读入 | `printf` 输出 | 救命铁律 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `int` | 4 | $[-2^{31}, 2^{31}-1] \approx \pm 2.14 \times 10^9$ | `%d` | `%d` | 两个 $10^5$ 相乘（$10^{10}$）必超 `int`！ |
| `unsigned int` | 4 | $[0, 2^{32}-1] \approx 4.29 \times 10^9$ | `%u` / `%x` | `%u` / `%x` | 与有符号数混算会把负数变成极大正数（`-1 > 1U` 为真！） |
| `long long` | 8 | $[-2^{63}, 2^{63}-1] \approx \pm 9.22 \times 10^{18}$ | `%lld` | `%lld` | 强转写在算式最前：`(long long)a * b` 或 `1LL * a * b` |
| `unsigned long long` | 8 | $[0, 2^{64}-1] \approx 1.84 \times 10^{19}$ | `%llu` | `%llu` | 左移超 31 位必须写 `1ULL << k` 或 `1LL << k` |
| `double` | 8 | 15～17 位十进制有效数字 | **必须 `%lf`** | `%f`（或 `%.3f`） | 弃用 `float`！判等一律 `fabs(x - y) < 1e-9` |
| `char` | 1 | ASCII 码（`'0'=48, 'A'=65, 'a'=97`） | `%c` / `" %c"` | `%c` / `%d` | 接 `getchar()` 必须用 **`int ch`** 而非 `char ch`！ |
| `size_t` | 8 | `sizeof` 与 `strlen` 的无符号返回类型 | `%zu` | `%zu` | 严禁写 `i <= strlen(s) - 1`（空串 `0U - 1` 下溢无穷大！） |

## 2. 运算符优先级防坑速查表（从高到低）

不用死背全部 15 级，只需盯死下面这 9 层级序，特别是标粗的**反直觉重灾区**：

| 层级（由高到低） | 代表运算符 | 结合方向 | 考场最易写错的血泪现场 |
| :--- | :--- | :--- | :--- |
| 1. 后缀运算 | `()`、`[]`、`->`、`.`、后置 `++ / --` | 从左到右 | **高于前缀 `*`**：`char *a[4]` 是数组，`*p.id` 错（应写 `p->id` 或 `(*p).id`） |
| 2. 单目运算 | `!`、`~`、前置 `++ / --`、正负号、`*`（解引用）、`&`（取址）、`(type)`、`sizeof` | **从右到左** | `*p++` 等价于 `*(p++)`（取原值、指针后移）；值自增必须写 `(*p)++` |
| 3. 乘除取模 | `*`、`/`、`%` | 从左到右 | `4 / 3 * pi` 先算出整数 `1`；负数取模 `-7 % 3 == -1`（修正用 `((x % m) + m) % m`） |
| 4. 加减 | `+`、`-` | 从左到右 | **高于移位 `<< >>`**：`1 << k + 1` 实际算的是 `1 << (k + 1)`！ |
| 5. 移位运算 | `<<`、`>>` | 从左到右 | 移位位数 $\ge$ 类型位宽属于未定义行为（`1 << 32` 错！） |
| 6. 大小关系 | `<`、`<=`、`>`、`>=` | 从左到右 | `60 <= x < 80` 等价于 `(60 <= x) < 80` 恒为真！必须拆成 `x >= 60 && x < 80` |
| 7. 相等判断 | `==`、`!=` | 从左到右 | **高于按位与或异或**！`if (x & 1 == 0)` 算的是 `x & (1 == 0)` 恒为假，必须写 `((x & 1) == 0)`！ |
| 8. 按位运算 | `&` 高于 `^` 高于按位或 `\|` | 从左到右 | 凡含位运算的混合式，无脑套圆括号！ |
| 9. 逻辑与条件赋值 | `&&` 高于逻辑或 `\|\|` 高于 `?:` 高于 `= +=` | `&&` 左结合；`?:` 与 `=` **右结合** | `&&` 与逻辑或严格左向右**短路求值**：下标判界 `i >= 0 && i < n` 必须写在 `a[i]` 左边！ |

## 3. 十大高频暴毙现场与正确写法对照

1. **宏定义缺少内外双层括号**：
   - 错误：`#define SQR(x) x * x`（调用 `18 / SQR(1 + 2)` 展开成 `18 / 1 + 2 * 1 + 2 = 22`！）
   - 正确：**`#define SQR(x) ((x) * (x))`**（每个参数和整个表达式外面全都套括号，且不在宏参数里传 `i++`）。
2. **`scanf` 读完数字紧跟读字符或 `fgets` 读到空行**：
   - 读单字符用 `scanf(" %c", &ch);`（前置空格跳过一切空白换行）；紧跟 `fgets` 前用 `while ((c = getchar()) != '\n' && c != EOF);` 清净行尾残余，并同时剥离 `fgets` 末尾的 `'\r'` 和 `'\n'`。
3. **把 `strlen(s)` 塞进循环条件**：
   - 错误：`for (int i = 0; i < strlen(s); i++)`（$10^6$ 长度字符串直接从 $O(n)$ 退化成 $O(n^2) = 10^{12}$ 超时！）
   - 正确：循环外先算一次 `int len = (int)strlen(s);`。
4. **`strcmp` 返回值拿 `== 1` 或 `== -1` 判断**：
   - Linux 下 `strcmp` 直接返回字符差值（如 `-24`），永远只写 **`strcmp(s1, s2) < 0`**、**`== 0`**、**`> 0`**。
5. **手动拼字符串或调 `strncpy` 漏封结尾 `'\0'`**：
   - 逐字符写入 `t[k++] = ...` 结束后，下一行雷打不动写死 **`t[k] = '\0';`**。
6. **`memset` 乱填非零整数**：
   - 对 `int` 数组，`memset` 只准填 **`0`**、**`-1`**、**`0x3f`**；填 `1` 会得到 `16843009`！
7. **浮点绝对值调错 `abs`**：
   - `double` 必须调 `<math.h>` 里的 **`fabs(x)`**，调 `abs(x)` 会先把小数截断成 `0`！
8. **`switch` 分支漏写 `break` 或 `while` 内 `continue` 跳过更新**：
   - 每个非合并 `case` 结尾必查 `break;`；`while` 循环体含 `continue` 时先核对循环控制变量是否已推进。
9. **数组形参在子函数内求 `sizeof`**：
   - `void f(int a[])` 本质是 `void f(int *a)`，内部 `sizeof(a)` 恒为指针大小 `8`，元素个数 `n` 必须显式传参。
10. **`qsort` 对 1-indexed 数组漏加 `+ 1` 或比较函数做减法溢出**：
    - 数据存在 `a[1..n]` 时，调用必须写 `qsort(a + 1, (size_t)n, sizeof(a[1]), cmp)`；比较函数一律用 `(x > y) - (x < y)`。

## 4. 考场必背 6 大纯 C99 标准模板

### 模板 1：万能缺省头、安全整行读取与多组输入骨架

```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#include <limits.h>

#define EPS 1e-9
typedef long long ll;
typedef unsigned long long ull;

/* 安全读取一整行（兼容 Windows \r\n 与 Linux \n），读到 EOF 返回 0，成功返回 1 */
int read_line(char *buf, int cap)
{
    if (fgets(buf, cap, stdin) == NULL) {
        buf[0] = '\0';
        return 0;
    }
    size_t len = strlen(buf);
    while (len > 0 && (buf[len - 1] == '\n' || buf[len - 1] == '\r')) {
        buf[--len] = '\0';
    }
    return 1;
}

/* 清空当前行剩余字符（用于 scanf 读数字后衔接 read_line） */
void eat_rest_of_line(void)
{
    int ch;
    while ((ch = getchar()) != '\n' && ch != EOF) {}
}
```

### 模板 2：零溢出 `qsort`（数值、结构体多关键字稳定排序、字符串）

```c
typedef struct {
    ll key1;
    int key2;
    int id;   /* 存入原始下标 i，保证相等元素相对顺序不变 */
} NodeSort;

/* 主关键字 key1 降序 -> 次关键字 key2 升序 -> 原始下标 id 升序 */
int cmp_node(const void *p1, const void *p2)
{
    const NodeSort *a = (const NodeSort *)p1;
    const NodeSort *b = (const NodeSort *)p2;
    if (a->key1 != b->key1) return (b->key1 > a->key1) - (b->key1 < a->key1);
    if (a->key2 != b->key2) return (a->key2 > b->key2) - (a->key2 < b->key2);
    return (a->id > b->id) - (a->id < b->id);
}

/* 注意区分：二维字符数组 char s[N][M] 用 strcmp((const char*)p1, (const char*)p2)；
   指针数组 char *s[N] 用 strcmp(*(const char *const *)p1, *(const char *const *)p2)！ */
```

### 模板 3：永不死循环的二分查找与二分答案

```c
/* 在升序数组 a[0..n-1] 中找第一个 >= x 的下标（若全小于 x 返回 n）；
   把 >= 改为 > 即为 upper_bound（第一个 > x 的下标）；等于 x 的元素个数 = upper - lower */
int lower_bound_c(const int a[], int n, int x)
{
    int l = 0, r = n - 1, ans = n;
    while (l <= r) {
        int mid = l + (r - l) / 2;
        if (a[mid] >= x) {
            ans = mid;
            r = mid - 1;
        } else {
            l = mid + 1;
        }
    }
    return ans;
}

/* 二分答案：求最小可行值（若求最大可行值，把 check 成功分支改为 ans = mid; l = mid + 1; 失败改为 r = mid - 1;） */
ll binary_search_min_ans(ll lo, ll hi, int (*check)(ll))
{
    ll l = lo, r = hi, ans = -1;
    while (l <= r) {
        ll mid = l + (r - l) / 2;
        if (check(mid)) {
            ans = mid;
            r = mid - 1;
        } else {
            l = mid + 1;
        }
    }
    return ans;
}
```

### 模板 4：数论基础套件（`gcd`、防溢出 `lcm`、快速幂、埃氏素数筛）

```c
ll gcd(ll a, ll b) { return b == 0 ? a : gcd(b, a % b); }
ll lcm(ll a, ll b) { return a / gcd(a, b) * b; }   /* 先除后乘防溢出 */

ll qpow(ll a, ll b, ll mod)
{
    ll res = 1 % mod;
    a %= mod;
    while (b > 0) {
        if (b & 1) res = (res * a) % mod;
        a = (a * a) % mod;
        b >>= 1;
    }
    return res;
}

/* O(sqrt(n)) 单个正整数判素数（注意 1 不是素数！） */
int is_prime(ll x)
{
    if (x < 2) return 0;
    for (ll i = 2; i <= x / i; i++) {   /* 写 i <= x / i 比 i * i <= x 更防溢出、比 sqrt(x) 免浮点误差！ */
        if (x % i == 0) return 0;
    }
    return 1;
}
```

### 模板 5：1-indexed 前缀和与一维差分

```c
/* 静态区间和：pre[i] = pre[i-1] + a[i]，查询 [l, r] 返回 pre[r] - pre[l-1] */
/* 批量区间加：将 [l, r] 全体 +c 执行 diff[l] += c; diff[r + 1] -= c; 最后对 diff 求前缀和还原每个点的值 */
```

### 模板 6：单链表虚拟头结点增删与原地反转

```c
typedef struct ListNode {
    int val;
    struct ListNode *next;
} ListNode;

ListNode *delete_target(ListNode *head, int target)
{
    ListNode dummy = {0, head};
    ListNode *prev = &dummy;
    while (prev->next != NULL) {
        if (prev->next->val == target) {
            ListNode *tmp = prev->next;
            prev->next = tmp->next;
            free(tmp);
        } else {
            prev = prev->next;
        }
    }
    return dummy.next;
}
```

## 5. 考场评测错误码 30 秒定位指南

交上去没 `AC` 时不要慌乱盲改重交（每次罚时 +20 分钟！），按错误码直接锁死病根：

- **`CE`（编译错误）**：点开编译器报错信息看第一条 `error` 行号——查漏写头文件（如 `<string.h>` / `<stdlib.h>`）、中文分号括号、结构体漏 `struct` 关键字、使用了 C11 已废弃的 `gets`（换 `fgets`）。
- **`RE`（运行时错误）**：只查五件事——① **`scanf` 漏了取址符 `&`**；② **数组下标越界或开了超大局部数组爆栈**（挪到全局并放大数组容量）；③ **除以 `0` 或对 `0` 取模**；④ **空指针 / 野指针解引用或改了字符串字面量**；⑤ **`main` 结尾没写 `return 0;`**！
- **`TLE`（超出时间限制）**：先算循环量级对不对（是不是 $O(n^2)$ 硬跑 $10^5$，或者 `for` 条件里写了 `strlen(s)`）；如果算法复杂度是 $O(n)$ 却超时，立刻查 **`while (scanf(...) != EOF)` 格式失配死循环**、**`while` 内 `continue` 跳过 `i++`**、或**多组数据用 `memset` 反复清空整个百万级全局数组**！
- **`MLE`（超出内存限制）**：用 `元素个数 * sizeof(类型) / 1048576` 算总 MB 数；查递归层数过深，或 `while(T--)` 内 `malloc` 没配 `free`。
- **`PE` / 因格式导致 `WA`**：查行末多打空格、多打或漏打空行、`puts` 字符串里多写了 `\n`、漏删本地调试打印语句。
- **`WA`（答案错误）**：按顺序查——**`int` 溢出没开 `long long`** $\to$ **多组数据变量未清零** $\to$ **`n = 0 / 1` 或全负数最值初值错** $\to$ **浮点直接判等未用 `EPS`**。

## 6. 跨章节串联综合自测（考前必刷 4 题）

**综合自测 1（I/O 缓冲 + 无符号陷阱 + 位运算优先级三合一排错）**：下面这段小程序原本打算“读入组数 $T$，每组读入一行可能含空格的字符串，若字符串长度为偶数且最后一个字符不是空格则输出 `Valid`，否则输出 `Invalid`”。请找出里面潜伏的 **4 处** Bug：

```c
#include <stdio.h>
#include <string.h>
int main(void)
{
    int T;
    char s[105];
    scanf("%d", &T);
    while (T--) {
        fgets(s, sizeof(s), stdin);
        if (strlen(s) & 1 == 0 && s[strlen(s) - 1] != ' ') {
            puts("Valid\n");
        } else {
            puts("Invalid\n");
        }
    }
    return 0;
}
```

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：顺着缓冲区、换行符剥离、运算符优先级、空串无符号下溢以及 `puts` 换行五个切面逐行扫描。

**完整解答**：

这短短 15 行代码踩中了 4 个考场最高频地雷：

1. **`scanf` 后未清空行尾换行直接调 `fgets`**：第 1 组 `fgets` 直接把 `T` 后面的 `'\n'` 当成一整行读走了！必须在 `scanf("%d", &T);` 后清空该行残余。
2. **`fgets` 未剥离读入的末尾 `'\r'` 和 `'\n'`**：不仅算出来的 `strlen(s)` 多算了换行符，而且 `s[strlen(s) - 1]` 测到的永远是 `'\n'` 而不是真正的末尾字符！
3. **位运算优先级 + 空串无符号下溢双杀**：`strlen(s) & 1 == 0` 因 `==` 高于 `&` 被算成 `strlen(s) & 0`，恒为假！且当剥离换行后 `s` 为空串（长 `0`）时，虽然偶判断若修好为真，但右边 `s[strlen(s) - 1]` 会变成 `s[(size_t)0 - 1]` 访问天文数字下标当场越界崩溃（空串长 `0` 时必须先判 `len > 0`，或明确空串没有“最后一个字符”）！
4. **`puts` 自带换行却又手写了 `\n`**：导致每次输出多出一个空行引发格式错误。

干净正确的写法：

```c
#include <stdio.h>
#include <string.h>

int main(void)
{
    int T, ch;
    char s[105];
    if (scanf("%d", &T) != 1) return 0;
    while ((ch = getchar()) != '\n' && ch != EOF) {}

    while (T--) {
        if (fgets(s, sizeof(s), stdin) == NULL) s[0] = '\0';
        size_t len = strlen(s);
        while (len > 0 && (s[len - 1] == '\n' || s[len - 1] == '\r')) {
            s[--len] = '\0';
        }
        if (len > 0 && ((len & 1U) == 0) && s[len - 1] != ' ') {
            puts("Valid");
        } else {
            puts("Invalid");
        }
    }
    return 0;
}
```

**易错提醒**：凡是用 `fgets`，养成肌肉记忆立刻接三行剥离 `\r` 和 `\n` 并拿到干净的 `len`，后面全程复用这个整数 `len`，既快又防下溢。

</details>

**综合自测 2（指针步长 + 数组指针 + 字节序内存推演）**：在 64 位小端序机器（`sizeof(int) = 4, sizeof(void *) = 8`）上，不运行程序，写出下面代码的精确输出：

```c
#include <stdio.h>
int main(void)
{
    int m[2][3] = {{10, 20, 30}, {40, 50, 60}};
    int (*row)[3] = m;
    int *p = *(row + 1) + 2;
    printf("%d %d %zu %zu\n", (*row)[1], *(p - 3), sizeof(*row), sizeof(row));
    return 0;
}
```

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：`m` 在物理内存里是连续的 6 个 `int`：`{10, 20, 30, 40, 50, 60}`；分清 `row` 本身是指针（8 字节），而 `*row` 解引用后代表一整行 `int [3]` 数组类型！

**完整解答**：

```text
20 30 12 8
```

逐步拆解：

1. `(*row)[1]`：`row` 指向第 0 行 `{10, 20, 30}`，下标 `1` 即 `20`。
2. `p = *(row + 1) + 2`：`row + 1` 跨过第 0 行的 3 个 `int` 指向第 1 行 `{40, 50, 60}`，解引用后退化为指向 `40` 的 `int *`，再 `+ 2` 指向 `m[1][2]`（即 `60`，线性第 6 个元素下标 5）；随后 `*(p - 3)` 在连续线性内存里往回退 3 个 `int`（从 `60` 退过 `50`、`40` 落到 `30`），输出 `30`！
3. `sizeof(*row)`：`*row` 的类型是 `int [3]` 数组对象（在 `sizeof` 操作数位置不退化！），故大小为 $3 \times 4 = 12$ 字节。
4. `sizeof(row)`：`row` 本身是一个数组指针变量，64 位下任何指针变量自身都占 `8` 字节。

**易错提醒**：`sizeof(row)` 与 `sizeof(*row)` 正是常见动态分配二维连续内存写法 `int (*mat)[M] = malloc(N * sizeof(*mat));` 的原理所在！

</details>

**综合自测 3（前缀和 + 排序/二分跨章实战）**：给定长度为 $n$（$n \le 10^5$）的正整数数组 $a_1..a_n$（$1 \le a_i \le 10^9$），以及 $q$（$q \le 10^5$）次独立询问。每次询问给出左起点下标 $L$（$1 \le L \le n$）和预算上限 $B$（$0 \le B \le 10^{15}$），问从第 $L$ 个物品开始往右连续拿物品（中间不能跳过），在总花费不超过 $B$ 的前提下**最多能连续拿走多少个物品**？请写出 $O((n + q) \log n)$ 的核心实现思路与查询函数。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：因为所有 $a_i > 0$，前缀和数组 `pre[1..n]` 是**严格单调递增**的！从 $L$ 连续拿到右端点 $R$（$L \le R \le n$）的总花费是 `pre[R] - pre[L - 1] <= B`，移项即 **`pre[R] <= pre[L - 1] + B`**！在单调递增的 `pre[L..n]` 里二分找最后一个满足 `<= limit` 的下标 `R`，答案就是 `R - L + 1`（若连第 $L$ 个都买不起则返回 `0`）！

**完整解答**：

```c
/* 假设已完成 1-indexed 前缀和预处理：pre[0] = 0; pre[i] = pre[i-1] + a[i]; */
int max_items_from(const long long pre[], int n, int L, long long B)
{
    long long limit = pre[L - 1] + B;   /* pre[n] <= 10^14, B <= 10^15，相加 <= 1.1e15 不超 long long */
    int l = L, r = n, best_R = L - 1;   /* 初值设为 L - 1：若一个都拿不起，best_R - L + 1 刚好等于 0！ */
    while (l <= r) {
        int mid = l + (r - l) / 2;
        if (pre[mid] <= limit) {
            best_R = mid;               /* 拿到 mid 没超预算，记下并尝试往右多拿 */
            l = mid + 1;
        } else {
            r = mid - 1;
        }
    }
    return best_R - L + 1;
}
```

**易错提醒**：“元素非负 $\implies$ 前缀和单调不降 $\implies$ 区间和约束等价于在前缀和数组上做二分查找”是期末压轴算法题最经典的三连跳，初值设 `best_R = L - 1` 连买不起第 1 件物品的 `0` 边界都一并优雅兼容了。

</details>

**综合自测 4（模拟 + 字符串 + 指针综合压轴热身——改编自 2024 秋期末 D/H 题风格）**：编写一个函数 `void expand_repeat(const char *src, char *dst)`，将形如 `"a3b12c0d"` 的行程编码字符串展开写入 `dst`（每个小写字母后面紧跟一个可能占多位的非负十进制整数 $k$，表示该字母重复出现 $k$ 次；若字母后未跟数字则默认出现 1 次，如 `"d"` 展开为 `"d"`；若跟 `0` 如 `"c0"` 则该字母出现 0 次！）。例如输入 `"a3b4c0d"`，展开后 `dst` 为 `"aaabbbbd"`（假设 `dst` 空间充足）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：用指针 `p` 遍历 `src`：每次先抓走当前字母 `ch = *p++`；然后检查 `*p` 是不是数字字符 `'0'..'9'`——如果不是数字，重复次数 `cnt = 1`；如果是数字，用 `while (*p >= '0' && *p <= '9')` 循环拼出完整的多位整数 `cnt = cnt * 10 + (*p++ - '0')`（这样天然支持 `0` 和两位数 `12`！）；最后往 `dst` 写入 `cnt` 个 `ch`，循环结束后封上 `'\0'`。

**完整解答**：

```c
void expand_repeat(const char *src, char *dst)
{
    const char *p = src;
    int k = 0;
    while (*p != '\0') {
        char ch = *p++;
        int cnt = 0;
        if (*p >= '0' && *p <= '9') {
            while (*p >= '0' && *p <= '9') {
                cnt = cnt * 10 + (*p - '0');
                p++;
            }
        } else {
            cnt = 1;   /* 字母后未紧跟数字，默认重复 1 次 */
        }
        for (int i = 0; i < cnt; i++) {
            dst[k++] = ch;
        }
    }
    dst[k] = '\0';     /* 绝不能漏写字符串终止符！ */
}
```

**易错提醒**：很多同学遇到字符串里的数字只写 `*p - '0'` 当成一位数读，结果一遇到 `"b12"` 就被拆坏了；只要题面没说“数字只有一位”，解析字符串内嵌整数永远固定套 `while (*p >= '0' && *p <= '9') { val = val * 10 + (*p - '0'); p++; }`。

</details>
