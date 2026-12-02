---
title: "第 7 讲 · 指针进阶、函数指针、结构体与单链表"
description: "辨析指针数组与数组指针、二维数组传参真相，掌握函数指针与 qsort/bsearch 防溢出比较函数、结构体字节对齐规则及单链表虚拟头结点技巧"
date: 2026-08-27
updated: 2026-12-02
---

到了指针进阶与自定义数据结构这一环，很多初学者会被两件事劝退：一是看到 `char *a[10]`、`char (*p)[10]`、`int (*cmp)(const void *, const void *)` 这一串括号配星号就头晕，靠死记硬背还是经常写反；二是调标准库 `qsort` 排个字符串或结构体总是编译报警甚至排序结果乱七八糟，手写单链表删个头结点更是动辄段错误崩溃。

其实复杂声明只有一条优先级规则，`qsort` 翻车大多是因为减法溢出或没搞清传入指针的层级，而单链表头结点特判烦恼只需一个栈上的“虚拟头结点”就能彻底化解。这一讲整合课件第 8 章、宋友老师的 `qsort` 专题讲义与尹宝林教材中的结构体和链表章节，把这些硬骨头一次啃透。

## 1. 读懂任意复杂声明：从变量名出发，先右后左看优先级

面对任何带 `*`、`[]`、`()` 的 C 语言声明，不要从左往右硬读。你只需要记住一条雷打不动的结合优先级：**后缀 `[]`（数组）和 `()`（函数）的优先级高于前缀 `*`（指针）**，只有显式套上圆括号 `(*p)` 才能强迫变量名先跟 `*` 结合！

把最容易混淆的两兄弟摆在同一张桌子上拆解（假设在 64 位系统下）：

| 声明写法 | 结合顺序拆解 | 真实身份是什么 | `sizeof` 大小 | 典型用途 |
| :--- | :--- | :--- | :--- | :--- |
| `char *a[4];` | `a` 先与右边 `[4]` 结合成 4 元素数组，每个元素类型是 `char *` | **指针数组**（装指针的数组） | $4 \times 8 = 32$ 字节 | 存 4 个长短不一的字符串首地址（如命令行参数 `argv`） |
| `char (*p)[4];` | 括号强迫 `p` 先与 `*` 结合成指针，指向的对象是 `char [4]` | **数组指针**（指向整排数组的单个指针） | **8 字节**（单个指针） | 指向二维数组 `char mat[3][4]` 的某一行，`p + 1` 跨过 4 字节 |

同样的方法读 `int *f(int)` 与 `int (*pf)(int)`：

- `int *f(int);`：`f` 先与 `(int)` 结合——**`f` 是一个函数**，它接收 `int`，返回一个 `int *` 指针；
- `int (*pf)(int);`：括号强迫 `pf` 先与 `*` 结合——**`pf` 是一个函数指针变量**（占 8 字节），它指向“接收 `int` 并返回 `int`”的那类函数！

## 2. 二维数组传参真相与多重指针

### 2.1 为什么二维数组 `int a[3][4]` 不能传给 `int **p`

很多同学想当然地认为：“一维数组 `int b[4]` 退化成一级指针 `int *`，那二维数组 `int a[3][4]` 肯定退化成二级指针 `int **` 吧？”结果一写 `void print_mat(int **p)` 再把 `a` 传进去，编译器当场警告类型不兼容，一解引用就崩溃！

回看二维数组在内存里的真实结构：**C 语言里的二维数组，本质是“元素为一维数组的数组”**。`int a[3][4]` 拥有 3 个大元素：`a[0]`、`a[1]`、`a[2]`，每个大元素的类型都是 `int [4]`（占 16 字节的一维数组）：

![二维数组按行连续存储且 a、a+1、a+2 分别指向各行](/images/academics/freshman-c-programming/lessons/two-dimensional-array-layout.png)

套用第 6 讲的退化铁律——“数组名退化为指向其**第 0 个元素**的指针”：因为 `a` 的第 0 个元素 `a[0]` 类型是 `int [4]`，所以 **`a` 退化后的指针类型是数组指针 `int (*)[4]`**！

- `a` 指向第 0 行，执行 `a + 1` 直接跨过一整行（$4 \times 4 = 16$ 字节）指向第 1 行；
- 解引用一次 `*(a + i)`（即 `a[i]`）拿到第 $i$ 行这个一维数组，它继续退化成该行首元素的 `int *` 指针；
- 再偏移 $j$ 格解引用 `*(*(a + i) + j)`，就精准落在了整数 `a[i][j]` 上！

而二级指针 `int **p` 期待的是内存里真的存有一排 8 字节的地址指针（像第 6 讲用 `malloc` 分两次搭出来的指针数组那样），`a` 的连续内存里装的全是纯 `int` 数据根本没有地址表，硬当 `int **` 解引用当然直接把整数数据错当成内存地址跳飞崩溃！因此，把固定列数的二维数组传给函数，合法的形参写法只有下面两种（二者完全等价）：

```c
/* 写法 1（推荐，最直观）：省略行数，写明列数 */
void add_matrix(int mat[][4], int rows);

/* 写法 2（编译器眼里的真实面目）：显式写成行数组指针 */
void add_matrix(int (*mat)[4], int rows);
```

### 2.2 多重指针什么时候才真正派上用场

指针变量自己也住在内存里、也有自己的 8 字节房间和门牌号。把一级指针 `p1` 的地址 `&p1` 存进 `int **p2`，再把 `&p2` 存进 `int ***p3`，就构成了多重指针链：

![三重、二重和一重指针逐级指向最终变量](/images/academics/freshman-c-programming/lessons/multiple-pointer-chain.png)

日常编程绝不会无聊去套三重指针，但**二重指针 `T **` 有两个不可替代的工程场景**：

1. **跨函数修改调用者手里的指针变量指向**：还记得值传递铁律吗？想在函数里改外部的 `int x`，必须传 `&x`（即 `int *`）；同理，想在子函数里给外部的指针 `int *buf = NULL;` 分配空间并改掉 `buf` 自身存的地址，就必须传 `&buf`（即 `int **`）！
2. **指向指针数组的首元素**：例如带命令行参数的主函数 `int main(int argc, char *argv[])`，`argv` 是装满参数字符串首地址的指针数组，退化后类型正是 `char **`（`argv[0]` 是程序名，若运行 `./app -n 10`，则 `argc == 3`，`argv[1]` 为 `"-n"`，`argv[2]` 为 `"10"`）。

## 3. 函数指针与标准库 `qsort` / `bsearch` 必背秘籍

手写冒泡排序是 $O(n^2)$，面对 $n = 10^5$ 的数据必超时；手写快速排序万一基准选得不好遇到全相等或已排好序的极端数据也会退化卡死。在北航 C/E 赛与期末考场上，**调 `<stdlib.h>` 自带的 `qsort` 是最稳、最快、零出错风险的首选武器**。

`qsort` 的函数原型如下：

```c
void qsort(void *base, size_t nmemb, size_t size,
           int (*compar)(const void *, const void *));
```

先看懂这四个参数为什么这样配合：`void *` 是**无类型通用指针**（可以接任何类型数组的起始地址，但因为没有步长说明书，不能直接解引用或 `+1`）。所以你要把**元素个数 `nmemb`** 和**单个元素占多少字节 `size`（永远推荐写 `sizeof(arr[0])`）**一并告诉 `qsort`；至于相邻两个元素谁该排前面，`qsort` 每要比一次大小，就去回调你传给它的函数指针 `compar(p1, p2)`——**注意传进 `compar` 的 `p1` 和 `p2` 永远是待比较的那两个数组元素的地址（`const void *`）**！

`compar(p1, p2)` 的返回值符号约定了排序方向（记忆诀窍：**想升序就让“左大右小返回正数”**）：

- 返回 **`< 0`**（负数）：认为 `*p1` 应当排在 `*p2` **前面**；
- 返回 **`== 0`**：认为两者相等；
- 返回 **`> 0`**（正数）：认为 `*p1` 应当排在 `*p2` **后面**。

### 3.1 考场头号血案：为什么比较函数里严禁写 `return *a - *b;`

无数旧教程教人把 `int` 升序比较函数简写成 `return *(const int *)p1 - *(const int *)p2;`——这在数据范围较小时看似正常，但一旦测试数据里同时出现大负数和大正数，就会发生**减法溢出反转符号**的惨案！

亲手算一个具体例子：设 `*a = -2000000000`，`*b = 2000000000`。明明 `*a < *b`，升序排列理应返回**负数**；但机器计算 `-2000000000 - 2000000000` 时，真值 $-4 \times 10^9$ 跌穿了 32 位 `int` 下限 `-2147483648`，补码回绕成了**正数 `+294967296`**！`qsort` 收到正数，当场把 `-2000000000` 排到了 `+2000000000` 的后面！同理，排 `double` 数组时如果写 `return *(double *)p1 - *(double *)p2;`，差值 `0.3` 在返回 `int` 时被截断成 `0`，`0.2` 和 `0.5` 直接被判成相等！

**零溢出、通杀一切数值类型的标准比较写法**：用关系表达式 `(x > y) - (x < y)` 或显式 `if-else`！当 `x > y` 时算出 `1 - 0 = 1`；`x < y` 时算出 `0 - 1 = -1`；相等时算出 `0 - 0 = 0`，**全程不发生任何算术减法，绝对不可能溢出，且完美通杀 `int`、`long long`、`unsigned` 和 `double`**！

把考场最常用的四类 `qsort` 比较函数模板一次收齐：

```c
#include <stdlib.h>
#include <string.h>

/* 1. int 升序（若要降序，把最后一行 p1/p2 顺序对调成 (y > x) - (y < x) 即可！） */
int cmp_int_asc(const void *p1, const void *p2)
{
    int x = *(const int *)p1;
    int y = *(const int *)p2;
    return (x > y) - (x < y);
}

/* 2. double 升序（彻底免疫小数截断为 0 的 Bug） */
int cmp_dbl_asc(const void *p1, const void *p2)
{
    double x = *(const double *)p1;
    double y = *(const double *)p2;
    return (x > y) - (x < y);
}

/* 3. 二维字符数组 char words[N][105] 按字典序升序：每个元素是 char[105]，地址强转为 const char * */
int cmp_str_2d(const void *p1, const void *p2)
{
    return strcmp((const char *)p1, (const char *)p2);
}

/* 4. 指针数组 char *ptrs[N] 按字典序升序（极易错！）：
      此时数组元素本身是 char *，所以指向元素的指针 p1 真实身份是二级指针 const char *const *！
      必须先解引用一次 *(...) 取出里面存的字符串地址，再交给 strcmp！ */
int cmp_str_ptr(const void *p1, const void *p2)
{
    const char *s1 = *(const char *const *)p1;
    const char *s2 = *(const char *const *)p2;
    return strcmp(s1, s2);
}
```

排好升序后，如果想用标准库二分查找某个值 `key` 是否存在，可以配套调用 `<stdlib.h>` 里的 `bsearch`（注意它遇到重复元素时**不保证返回第一个出现的下标**，求上下界仍需用第 8 讲的手写二分）：

```c
int key = 42;
int *found = (int *)bsearch(&key, arr, (size_t)n, sizeof(arr[0]), cmp_int_asc);
if (found != NULL) {
    printf("Found at index %td\n", found - arr);
}
```

**思考与小练 1**：宋友老师在 `qsort` 讲义中举过一个非常实用的局部排序技巧：假设有长度为 20 的数组 `int x[20];`，如果我只想把**下标为 `10` 到 `14`（共 5 个元素）**的这一小截子区间原地排成升序，其余位置元素保持原样不动，`qsort` 这一行该怎么写？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：`qsort` 的第 1 个参数 `base` 并不要求非得是整个数组的开头，它只认“待排区间第 1 个元素的地址”与“往后排多少个元素”。

**完整解答**：

```c
qsort(&x[10], 5, sizeof(x[0]), cmp_int_asc);
/* 或者等价写成：qsort(x + 10, 5, sizeof(x[0]), cmp_int_asc); */
```

同理，如果习惯把数组从下标 `1` 用到 `n`（即 `x[1..n]`，`x[0]` 闲置不用），调用 `qsort` 时千万别写成 `qsort(x, n, ...)`（那会把 `x[0..n-1]` 排了而漏掉 `x[n]`！），必须写成 **`qsort(x + 1, (size_t)n, sizeof(x[1]), cmp_int_asc);`**！

**易错提醒**：1-indexed 数组调 `qsort` 漏写 `+ 1` 是考场最隐蔽的 `WA` 杀手之一，每次敲完 `qsort` 务必核对首地址和个数是否与你读入的下标区间严丝合缝。

</details>

## 4. 结构体（`struct`）、字节对齐与 `->` 成员访问

一个学生同时拥有学号（`int`）、姓名（`char[20]`）和绩点（`double`），如果拆成三个平行数组，一旦排序交换就得同步交换三个数组，极易漏改。`struct` 允许把这组异构属性打包成一个新的复合类型：

```c
typedef struct {
    int id;
    char name[20];
    double gpa;
} Student;

void print_stu(const Student *p)   /* 传结构体指针只拷 8 字节，远快于按值拷贝整个结构体 */
{
    /* 指针取成员用箭头 p->id，它完全等价于 (*p).id（注意 . 优先级高于 *，括号不能省） */
    printf("%d %s %.2f\n", p->id, p->name, p->gpa);
}
```

注意：和数组不同，**同类型的两个结构体变量可以直接用 `=` 整体赋值拷贝**（哪怕结构体内部包着数组如 `name[20]`，一句 `s2 = s1;` 也会把里面的数组一并完整拷过去！），但结构体之间不能直接用 `==` 判等。

### 4.1 为什么 `sizeof(struct)` 不等于各成员字节数的简单相加

试着算一算下面两个成员完全一样、只是排列顺序换了一下的结构体 `A` 和 `B` 各占多少字节：

```c
struct A { char c1; int x; char c2; };   /* sizeof(struct A) == 12！ */
struct B { int x; char c1; char c2; };   /* sizeof(struct B) == 8！  */
```

为什么 1 + 4 + 1 = 6 字节的数据，在 `struct A` 里会膨胀成 **12 字节**？因为现代 CPU 从内存读数据不是按 1 字节零敲碎打，而是按 4 字节或 8 字节对齐的块（Word）一口吞进寄存器：如果一个 4 字节 `int` 跨在地址 `1..4` 上，CPU 被迫要读两次内存再移位拼接。为此编译器默认遵循两条**自然字节对齐（Byte Alignment）规则**：

1. **成员偏移对齐**：每个成员相对于结构体起点的字节偏移量（Offset），必须是该成员自身对齐数（通常即其基本类型大小：`char` 为 1，`short` 为 2，`int` 为 4，`double` / 指针为 8）的整数倍；不够就塞空白填充字节（Padding）。
2. **整体收尾对齐**：结构体最终的总字节数，必须是其内部**最大基本成员对齐数**的整数倍（以保证开结构体数组 `struct A arr[10]` 时，第 2 个元素 `arr[1]` 的成员依然对齐！）。

对照这两条规则画一下 `struct A` 和 `struct B` 的内存格子（`#` 表示浪费的填充字节）：

```text
struct A: [c1| # | # | # |   x (4B)    |c2| # | # | # ] -> 偏移 0, 4..7, 8，收尾补齐 4 的倍数 -> 12 字节
struct B: [   x (4B)    |c1|c2| # | # ]                 -> 偏移 0..3, 4, 5，收尾补齐 4 的倍数 ->  8 字节
```

工程启示：定义大规模结构体数组时，把占字节大的成员（`double`、`long long`、指针）排在前面，小的（`int`、`short`、`char`）排在后面，能白捡不少内存空间。

## 5. 单链表增删改查与“虚拟头结点（Dummy Head）”技巧

数组的优点是按下标 $O(1)$ 随机访问，缺点是在中间插入或删除一个元素必须把后面成千上万个元素整体搬家（$O(n)$）。**单链表（Singly Linked List）**把每个元素装进独立的堆内存结点里，每个结点除了存数据 `val`，还额外带一个指向下一个结点的指针 `struct Node *next`：

```c
typedef struct Node {
    int val;
    struct Node *next;   /* 注意此处内部自引用必须写完整的 struct Node * */
} Node;
```

初学者手写单链表插入和删除时，最痛苦的就是**头结点没有前驱结点**：删第 1 个结点要改 `head` 本身，删第 2 个及以后的结点又要改 `prev->next`，被迫写两套重复分支，稍不留神就空指针解引用崩溃。

**考场破局一招：在栈上临时声明一个不存有效业务数据的“虚拟头结点（Dummy Node）” `Node dummy = {0, head};`**！让 `dummy.next` 指向原本的第 1 个结点——瞬间，包括原头结点在内的**每一个真实结点全都拥有了一个合法的前驱结点**，全表操作合并成一套干净利落的循环，最后只需 `return dummy.next;` 就能自动带回最新的真实表头（哪怕整张表被删空了，返回的也是规规矩矩的 `NULL`）！

```c
#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int val;
    struct Node *next;
} Node;

Node *new_node(int v)
{
    Node *p = (Node *)malloc(sizeof(Node));
    if (p != NULL) {
        p->val = v;
        p->next = NULL;   /* 铁律：新建结点的 next 必须立刻置 NULL！ */
    }
    return p;
}

/* 在递增有序单链表中按序插入新值 v，返回新表头（零特判！） */
Node *insert_sorted(Node *head, int v)
{
    Node dummy = {0, head};
    Node *prev = &dummy;
    while (prev->next != NULL && prev->next->val < v) {
        prev = prev->next;
    }
    Node *node = new_node(v);
    node->next = prev->next;   /* 1. 先让新结点右手拉住后继 */
    prev->next = node;         /* 2. 再让前驱右手改拉新结点（顺序绝不能反！） */
    return dummy.next;
}

/* 删除单链表中所有值等于 target 的结点并释放内存，返回新表头 */
Node *remove_all(Node *head, int target)
{
    Node dummy = {0, head};
    Node *prev = &dummy;
    while (prev->next != NULL) {
        if (prev->next->val == target) {
            Node * victim = prev->next;
            prev->next = victim->next;   /* 架空待删结点 */
            free(victim);                /* 安全释放！注意此时 prev 不前移，继续检查新的 prev->next */
        } else {
            prev = prev->next;
        }
    }
    return dummy.next;
}

/* 整条链表彻底释放（必须先暂存 next 再 free 当前结点！） */
void free_list(Node *head)
{
    while (head != NULL) {
        Node *nxt = head->next;
        free(head);
        head = nxt;
    }
}
```

仔细品味 `insert_sorted` 里的两句接线顺序：如果先写了 `prev->next = node;`，原本挂在 `prev->next` 后面的整串后半截链表地址就被覆盖丢失了，再写 `node->next = prev->next;` 就会让 `node->next` 指向 `node` 自己形成死循环环路！记住口诀：**插入结点先连后、再断前；释放结点先存 `next`、再调 `free`**。

**思考与小练 2**：某同学想对指针数组 `const char *names[3] = {"Bob", "Alice", "Charlie"};` 按字典序升序排序，直接把二维字符数组的比较函数搬了过来：

```c
int bad_cmp(const void *a, const void *b)
{
    return strcmp((const char *)a, (const char *)b);
}
qsort(names, 3, sizeof(names[0]), bad_cmp);
```

请问这段代码为什么排出来的顺序完全不对（甚至可能崩溃）？传进 `bad_cmp` 的 `a` 到底指向内存里的什么东西？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：`names` 的每个元素 `names[i]` 类型是 `const char *`（占 8 字节的指针盒子，里面装着 `"Bob"` 在常量区的首地址）。`qsort` 传给 `bad_cmp` 的是 `&names[i]`！

**完整解答**：

- `names` 是指针数组，`&names[0]` 的真实类型是二级指针 **`const char **`**——它指向的是栈上 `names` 数组里存放地址的那个 8 字节槽位，而不是指向字符串 `"Bob"` 的字母 `'B'`！
- `bad_cmp` 直接写 `(const char *)a` 传给 `strcmp`，相当于把 `"Bob"` 的 8 字节**内存地址数值本身**当成了 ASCII 字符序列去比大小！不仅排序结果荒谬，一旦地址的 8 个字节里不含 `0x00`，`strcmp` 还会顺着栈继续往后越界乱比。
- 正确写法必须先强转为二级指针并**解引用一次**，取出槽位里存的字符串首地址：`return strcmp(*(const char *const *)a, *(const char *const *)b);`。

**易错提醒**：凡是写 `qsort` 的 `cmp(const void *p1, const void *p2)`，先看待排数组定义 `T arr[N];` 里的元素类型 `T` 是什么，函数体前两行无脑固定套公式：`const T *a = (const T *)p1; const T *b = (const T *)p2;`，然后再用 `*a` 和 `*b` 比大小，一辈子不会搞错指针星号层数！

</details>

**思考与小练 3**：在 64 位平台上（`char` 对齐 1、`short` 对齐 2、`int` 对齐 4、`double` 与指针均占 8 字节对齐 8），手算下面结构体 `Packet` 的 `sizeof(Packet)` 以及每个成员的起始字节偏移量：

```c
typedef struct {
    char flag;
    double timestamp;
    int seq;
    short port;
} Packet;
```

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：从偏移 `0` 开始逐个摆放成员，检查当前偏移能否整除该成员大小；全部摆完后，检查总长度能否整除最大成员对齐数 `8`。

**完整解答**：

`sizeof(Packet) == 24` 字节！各成员精确分布如下：

1. `char flag`（1 字节，对齐 1）：放在偏移 **`0`**（占 `[0]`）。
2. `double timestamp`（8 字节，对齐 8）：下一个偏移 `1` 不是 `8` 的倍数，必须在 `[1..7]` 塞入 **7 个填充字节**，从偏移 **`8`** 开始存放（占 `[8..15]`）。
3. `int seq`（4 字节，对齐 4）：当前偏移 **`16`** 恰好是 `4` 的倍数，无需填充，直接存放（占 `[16..19]`）。
4. `short port`（2 字节，对齐 2）：当前偏移 **`20`** 恰好是 `2` 的倍数，直接存放（占 `[20..21]`）。
5. **整体收尾对齐**：目前用到了 `22` 字节，结构体最大成员是 8 字节的 `double`，总大小必须是 `8` 的倍数，因此在末尾 `[22..23]` 再补 **2 个填充字节**，最终总大小为 **`24` 字节**。（注：若把 `timestamp` 挪到第一行，`flag` 挪到最后，总大小可缩减至 `16` 字节！）

**易错提醒**：正因为结构体内部可能藏有未初始化的空白填充字节（Padding），所以千万不能用 `memcmp(&s1, &s2, sizeof(Packet)) == 0` 来判断两个结构体变量是否相等——哪怕所有业务字段值完全一样，夹缝里的随机填充垃圾字节不同也会让 `memcmp` 返回非零！必须逐个字段比较。

</details>

**思考与小练 4（单链表反转高频必考题）**：编写函数 `Node *reverse_list(Node *head)`，不申请任何新堆结点，在 $O(n)$ 时间、$O(1)$ 额外空间内把一条单链表的所有箭头原地掉头，并返回新的头指针（例如 `1 -> 2 -> 3 -> NULL` 变为 `3 -> 2 -> 1 -> NULL`，需安全兼容空表 `NULL` 和单结点表）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：维护三个紧咬在一起滑动的指针 `prev = NULL`、`cur = head`、`nxt`：每次先把 `cur->next` 备份进 `nxt` 防断链，然后把 `cur->next` 掉头指向 `prev`，最后 `prev` 和 `cur` 双双往前迈一步。

**完整解答**：

```c
Node *reverse_list(Node *head)
{
    Node *prev = NULL;
    Node *cur = head;
    while (cur != NULL) {
        Node *nxt = cur->next;   /* 1. 先抓牢原来的下一个结点，防止断链丢失 */
        cur->next = prev;        /* 2. 当前结点箭头原地掉头指回前驱 */
        prev = cur;              /* 3. prev 推进到当前结点 */
        cur = nxt;               /* 4. cur 推进到刚才备份的下一个结点 */
    }
    return prev;                 /* 循环结束时 cur 为 NULL，prev 刚好停在原表尾（即新表头）！ */
}
```

**易错提醒**：拿空表 `head == NULL` 验算：不进循环直接返回 `prev`（即 `NULL`），正确；拿单结点 `1 -> NULL` 验算：跑一轮 `1->next = NULL, prev = 1, cur = NULL` 返回 `1`，正确！写完链表代码，永远养成用 **0 结点、1 结点、2 结点** 三组最小样例人肉过一遍的习惯。

</details>
