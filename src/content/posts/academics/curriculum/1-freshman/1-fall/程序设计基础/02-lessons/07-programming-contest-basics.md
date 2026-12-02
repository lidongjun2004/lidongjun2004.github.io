---
title: "第 8 讲 · C/E 赛复杂度估算与核心算法模板"
description: "紧扣北航 C/E 赛与期末上机真题，打通时空复杂度速算、一维/二维前缀和与差分、无死循环二分模板、双指针、多关键字排序及模拟防 WA 体系"
date: 2026-08-27
updated: 2026-12-02
---

在北航《程序设计基础》的 C 赛、E 赛和期末上机考场上，最让人崩溃的不是“完全没思路”，而是花了四十分钟把暴力代码调过样例，一交上去却冷冰冰地弹出一排 `TLE`（运行超时）或 `WA`（答案错误），每次错误提交还白白背上 20 分钟罚时。

想要在考场上稳准狠地一遍过题，在敲下 `#include <stdio.h>` 之前必须先算清楚两笔账：**看数据上限反推该用什么量级的算法，以及挑出最不容易写挂边界的标准代码骨架**。这一讲浓缩了历年 C/E 赛与期末真题的最高频算法母题，全程使用可直接带上考场的纯 C99 实现。

## 1. 看数据规模秒选算法：时间与空间复杂度速算

### 1.1 1 秒时限与 64 MB 内存到底能装多少东西

- **时间红线**：评测机 CPU 在 **1 秒（`1000 ms`）** 内大约能跑完 **$10^8$ 次**最基本的加减、比较或位运算（如果循环体内含取模 `%`、除法 `/` 或浮点函数 `sin/sqrt`，保守按 **$2 \times 10^7 \sim 5 \times 10^7$ 次**估算）。一旦你算出来最坏循环总次数达到 $10^9$ 甚至 $10^{10}$，**连敲都不用敲，100% 必超时 `TLE`**！
- **空间红线**：$1\text{ MB} = 1024 \times 1024 \approx 1.05 \times 10^6$ 字节：
  - 若题面给 **`64 MB`**：1 个 `int` 占 4 字节，全局最多能开约 **$1.5 \times 10^7$ 个 `int`**（或约 $7.5 \times 10^6$ 个 `long long` / `double`）。如果你随手开了二维数组 `int g[10005][10005]`（$10^8$ 个 `int` $\approx 381\text{ MB}$），直接超内存报 `MLE`（甚至编译运行期加载失败）！
  - 若题面给 **`256 MB`**：全局最多可开约 $6 \times 10^7$ 个 `int`。

拿到题目第一眼扫向最底部的“数据范围”，直接对表锁定算法方向：

| 题面给出的规模上限 $n$ | 1 秒内允许的最大时间复杂度 | 对应的典型算法套路 |
| :--- | :--- | :--- |
| $n \le 11$ | $O(n!)$ | DFS 回溯枚举全排列（$10! = 3.6 \times 10^6$，$11! \approx 4 \times 10^7$） |
| $n \le 20$ | $O(2^n)$ 或 $O(n \cdot 2^n)$ | 位运算 `0 .. (1 << n) - 1` 或 DFS 枚举全部子集（$2^{20} \approx 10^6$） |
| $n \le 400$ | $O(n^3)$ | 三重循环暴力枚举、矩阵乘法 |
| $n \le 5000$ | $O(n^2)$ | 二重循环枚举、高精度乘除、基础递推 DP |
| $n \le 2 \times 10^5$ | $O(n \log n)$ | **`qsort` 排序** + 贪心 / **二分查找** / 二分答案（$\log_2(2\times 10^5) \approx 18$） |
| $n \le 2 \times 10^6$ | $O(n)$ | **前缀和**、**差分**、**双指针滑动窗口**、KMP、线性筛（注意输入量大时少用慢速操作） |
| $n \le 10^{18}$ | $O(\sqrt{n})$（若 $n \le 10^{12}$）、$O(\log n)$ 或 $O(1)$ | 试除法判素数/约数（到 $\sqrt{n}$）、**快速幂**、**欧几里得 `gcd`**、进制拆位、纯数学推公式 |

看一道真题级降维示例（2022 秋期中 D 题“不堪重负的评测姬”）：给定数组 $a_1..a_m$ 和 $b_1..b_n$（$m, n \le 10^5$），求所有两两乘积之和 $\sum_{i=1}^m \sum_{j=1}^n a_i b_j$。如果老老实实写两重 `for` 循环，执行 $10^5 \times 10^5 = 10^{10}$ 次必 `TLE`；提取公因式化成 $\bigl(\sum_{i=1}^m a_i\bigr) \times \bigl(\sum_{j=1}^n b_j\bigr)$，两个独立的单层循环只需 $2 \times 10^5$ 次加法加 1 次 `long long` 乘法，0.01 秒直接 AC！

## 2. 前缀和与差分：区间查询与区间修改的 $O(1)$ 利器

### 2.1 一维前缀和与二维子矩阵前缀和

当题目给定长度为 $n$（$n \le 10^5$）的静态数组 $a[1..n]$，接下来有 $q$（$q \le 10^5$）次询问“求下标区间 $[l, r]$ 内所有元素之和”时，每次现跑 `for` 循环求和总复杂度是 $O(nq) = 10^{10}$ 必超时。

只需在读入时顺手花 $O(n)$ 预处理出**前缀和数组** $\text{pre}[i] = a_1 + a_2 + \dots + a_i$（**强烈建议前缀和与差分数组下标统一从 `1` 开始，令 `pre[0] = 0`**），此后任意一次区间查询 $[l, r]$ 都变成了一次 $O(1)$ 减法：

$$
\sum_{k=l}^{r} a_k = \text{pre}[r] - \text{pre}[l - 1]
$$

因为 `pre[0] == 0`，哪怕查询从第 1 个元素开始（`l == 1`），`pre[r] - pre[0]` 也完全成立，无需任何 `if (l == 1)` 特判！注意：$a_i$ 是 `int` 时，前缀和累加极易超 `int`，**`pre[]` 一律开 `long long`**。

推广到二维网格 $a[1..n][1..m]$，定义 `s[i][j]` 为左上角 `(1, 1)` 到右下角 `(i, j)` 的矩形元素总和。由容斥原理（避免左上角重叠块被加两次或减两次），预处理与查询任意子矩阵 `(x1, y1) .. (x2, y2)` 的公式为：

```c
long long s[1005][1005];   /* 全局数组自动全 0，第 0 行和第 0 列天然充当 0 边界哨兵 */

/* 1. O(nm) 递推构造二维前缀和：上块 + 左块 - 左上重叠块 + 当前格 */
for (int i = 1; i <= n; i++) {
    for (int j = 1; j <= m; j++) {
        s[i][j] = s[i - 1][j] + s[i][j - 1] - s[i - 1][j - 1] + a[i][j];
    }
}

/* 2. O(1) 查询以 (x1, y1) 为左上角、(x2, y2) 为右下角的子矩阵元素和 */
long long rect_sum(int x1, int y1, int x2, int y2)
{
    return s[x2][y2] - s[x1 - 1][y2] - s[x2][y1 - 1] + s[x1 - 1][y1 - 1];
}
```

### 2.2 一维差分：给整段区间加同一个数只需改两个点

反过来，如果题目让你先执行 $m$（$m \le 10^5$）次批量操作：“把区间 $[l, r]$ 里的每个元素都加上常数 $c$”，全做完之后再输出最终数组呢？

构造前缀和的逆运算——**差分数组** $d[i] = a[i] - a[i - 1]$（其中 $a[0] = 0$）。不难验证，$d$ 的前缀和 $d[1] + d[2] + \dots + d[i]$ 恰好还原出原元素 $a[i]$！当我们要把 $a[l..r]$ 全部加上 $c$ 时：

- $a[l]$ 比 $a[l - 1]$ 多涨了 $c$ $\implies$ **`d[l] += c;`**
- 区间内部相邻元素同涨 $c$，差值不变！
- $a[r + 1]$ 没涨而 $a[r]$ 涨了 $c$，差值少了 $c$ $\implies$ **`d[r + 1] -= c;`**

```c
long long d[100005];   /* 注意会访问 d[r + 1]，数组大小至少开到 n + 2！ */

/* 将区间 [l, r] 内所有元素加上 c：严格 O(1) */
void range_add(int l, int r, long long c)
{
    d[l] += c;
    d[r + 1] -= c;
}

/* 所有区间修改全部结束后，跑一遍 O(n) 前缀和即可还原出最终的每个元素值 */
for (int i = 1; i <= n; i++) {
    d[i] += d[i - 1];
    printf("%lld%c", d[i], i == n ? '\n' : ' ');
}
```

## 3. 二分查找与二分答案：一套“记录 `ans`”模板根除死循环

很多同学背二分模板背得痛苦不堪：一会儿 `while (l < r)`，一会儿 `while (l <= r)`，一会儿中点要加 `1` 写 `(l + r + 1) / 2`，稍微写错一个加减号就在剩 2 个元素时陷入死循环 `TLE`。

为什么传统的 `l = mid` 写法会死循环？因为当 `l = 3, r = 4` 时，向下取整的 `mid = l + (r - l) / 2` 算出来等于 `3`，如果走入 `l = mid` 分支，下一轮依然是 `l = 3, r = 4`，永远出不去！

**考场零心智负担通用法：永远使用闭区间 `while (l <= r)` + 单独变量 `ans` 记录目前找到的最优合法位置，左右缩界永远严格写成 `r = mid - 1` 和 `l = mid + 1`**！因为每轮区间长度至少减 `1`，从数学上**百分之百不可能发生死循环**，而且无论是数组查上下界还是二分答案求最小/最大可行值，全都长一个样！

```c
/* 模板 A：在升序数组 a[0..n-1] 中找第一个 >= target 的下标（即 lower_bound；若求第一个 > target 的 upper_bound，仅把 >= 改成 > 即可！）
   若所有元素都小于 target，返回 n */
int lower_bound_idx(const int a[], int n, int target)
{
    int l = 0, r = n - 1, ans = n;
    while (l <= r) {
        int mid = l + (r - l) / 2;   /* 防 (l + r) 整数溢出的标准写法 */
        if (a[mid] >= target) {
            ans = mid;               /* mid 已经满足 >= target，先记下保底，再去左半边 [l, mid-1] 看有没有更靠左的！ */
            r = mid - 1;
        } else {
            l = mid + 1;             /* mid 太小了，答案只可能在右半边 [mid+1, r] */
        }
    }
    return ans;
}
```

有了 `lower_bound_idx` 和 `upper_bound_idx`，统计升序数组里等于 `x` 的元素出现了多少次，直接就是 **`upper_bound_idx(a, n, x) - lower_bound_idx(a, n, x)`**（北航二分专题讲义原题秒杀公式）！

### 3.1 二分答案：把“最值求解”降维成“可行性判定 `check(mid)`”

当题目出现标志性字眼——**“求满足某条件的最小可能开销 / 最短时间”** 或 **“最大化最小值（如隔出 $k$ 段使最短那段尽可能长）”**，且单调性成立（开销给得越宽裕就越容易达标，即判定结果形如 `0, 0, ..., 0, 1, 1, ...` 或反过来）时，不要硬想怎么直接把最值算出来，直接**二分枚举最终答案 `mid`，写一个贪心/模拟函数 `int check(long long mid)` 判断给这么多预算够不够用**：

```c
/* 二分答案：求最小可行值（判定序列为 0, 0, ..., 0, 1, 1, 1） */
long long l = min_possible, r = max_possible, ans = -1;
while (l <= r) {
    long long mid = l + (r - l) / 2;
    if (check(mid)) {
        ans = mid;       /* mid 可行！先存下来，试着往更小的左半边压一压 */
        r = mid - 1;
    } else {
        l = mid + 1;     /* mid 不够用，必须往更大的右半边找 */
    }
}
/* 注：若求“最大可行值”（判定序列为 1, 1, 1, 0, 0, ...），仅把成功分支改成 ans = mid; l = mid + 1; 失败分支改成 r = mid - 1; 即可！ */
```

遇到**实数二分**（如 2024 秋期末 J 题求最小功率或求单调函数零点），为了避免 `r - l > 1e-9` 在大坐标下因 `double` 有效位数耗尽而卡死循环，直接**固定迭代 100 次**（因为 $(1/2)^{100} \approx 7.8 \times 10^{-31}$，精度早已远超 `double` 极限）：

```c
double l = 0.0, r = 1e9;
for (int iter = 0; iter < 100; iter++) {
    double mid = 0.5 * (l + r);
    if (check_real(mid)) r = mid;
    else l = mid;
}
printf("%.6f\n", l);
```

**思考与小练 1**：某高速公路长 $L$（$1 \le L \le 10^9$），原有 $n$ 个路标位于升序坐标 $p_0 = 0 < p_1 < \dots < p_{n-1} = L$（$n \le 10^5$）。现在最多允许新增 $k$ 个路标（坐标为整数），问新增后相邻两路标之间**最大空隙的可能最小值**是多少？请写出核心判定函数 `int check(int max_gap)` 与二分主干。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：“使最大空隙尽可能小”是教科书级的二分答案！假设规定任何相邻路标间距不得超过 `d`（`d >= 1`）：原本一段长为 `len = p[i] - p[i-1]` 的空隙，需要往中间插 `(len - 1) / d` 个新路标才能切成每段都不超 `d`（例如 `len = 10, d = 5` 需插 `(10-1)/5 = 1` 个；`len = 11, d = 5` 需插 `(11-1)/5 = 2` 个）。累加所需路标总数看是否 `<= k` 即可！

**完整解答**：

```c
int check(const int p[], int n, long long k, int d)
{
    long long needed = 0;
    for (int i = 1; i < n; i++) {
        int len = p[i] - p[i - 1];
        if (len > d) {
            needed += (len - 1) / d;
            if (needed > k) return 0;   /* 提前超标直接返回不可行 */
        }
    }
    return needed <= k;
}

int solve_min_max_gap(const int p[], int n, long long k, int L)
{
    int l = 1, r = L, ans = L;
    while (l <= r) {
        int mid = l + (r - l) / 2;
        if (check(p, n, k, mid)) {
            ans = mid;
            r = mid - 1;                /* mid 够用，尝试把最大空隙压得更小 */
        } else {
            l = mid + 1;
        }
    }
    return ans;
}
```

**易错提醒**：二分下界 `l` 必须从 `1` 开始而不能是 `0`（否则 `check` 里除以 `d = 0` 当场除零 `RE`！若题目允许所有路标重合间距为 `0`，则特判 `d == 0`）。

</details>

## 4. 双指针（滑动窗口）与结构体多关键字稳定排序

### 4.1 滑动窗口（尺取法）：表面两层循环，实则严格 $O(n)$

给定 $n$（$n \le 10^5$）个**正整数**数组 `a[0..n-1]` 和目标值 $S$，求元素和 $\ge S$ 的最短连续子数组长度。暴力枚举左右端点 `(l, r)` 要 $O(n^2)$；但由于所有数都是正数，当右端点 `r` 固定或右移时，满足和 $\ge S$ 的最大左端点 `l` **只会单调向右推进、绝不需要往回退**！

```c
int min_subarray_len(const int a[], int n, long long S)
{
    long long win_sum = 0;
    int ans = n + 1;
    for (int l = 0, r = 0; r < n; r++) {
        win_sum += a[r];                 /* 1. 右指针右扩一格纳入新元素 */
        while (win_sum >= S) {           /* 2. 只要达标就记录长度，并尽量右缩左指针压榨最短窗口 */
            if (r - l + 1 < ans) ans = r - l + 1;
            win_sum -= a[l++];
        }
    }
    return ans == n + 1 ? 0 : ans;
}
```

怎么看它的复杂度？别看 `for` 里面套着 `while`：`r` 从 `0` 走到 `n - 1` 恰好加 $n$ 次，`l` 也只增不减最多加 $n$ 次，总操作次数不超过 $2n$，严格 $O(n)$！（注意：如果数组里**含有负数**，加上一个数和反而变小，单调性破灭，滑动窗口立即失效，不能乱套！）

### 4.2 结构体多关键字排序与保留原序（2022 期中 F / 2024 期末 E 真题）

考场高频题型：“按总分从高到低排；总分相同时按数学单科从高到低排；若还相同，**按输入先后顺序输出**”。

注意最后一句话的暗坑：标准库的 **`qsort` 是不稳定排序**（遇到相等元素时可能打乱它们原本的先后次序）！想要百分百保住原输入顺序，最简单的办法是在结构体里多塞一个字段 **`int orig_idx;`**，读入第 `i` 个元素时顺手记下 `arr[i].orig_idx = i;`，并在比较函数最后一行兜底按 `orig_idx` 升序排列：

```c
typedef struct {
    char name[24];
    int total;
    int math;
    int orig_idx;   /* 记录原始输入下标，彻底锁死相等元素的相对次序 */
} Record;

int cmp_record(const void *p1, const void *p2)
{
    const Record *a = (const Record *)p1;
    const Record *b = (const Record *)p2;
    if (a->total != b->total) {
        return (b->total > a->total) - (b->total < a->total);   /* 第 1 关键字：总分降序 */
    }
    if (a->math != b->math) {
        return (b->math > a->math) - (b->math < a->math);       /* 第 2 关键字：数学降序 */
    }
    return (a->orig_idx > b->orig_idx) - (a->orig_idx < b->orig_idx); /* 第 3 关键字：原序升序 */
}
```

## 5. 模拟题套路（方向数组与日期推进）及考场防 `WA` 清单

期末试卷前中期总有 2～3 道纯模拟题（如 2025 秋期末 D 题棋盘移动、E 题自定义 13 月历法推算 99 天后日期）。把代码写短、写稳的秘诀是**用常量表代替满屏重复的 `if-else`**：

1. **棋盘网格移动一律上方向数组**：四连通写 `const int dx[4] = {-1, 1, 0, 0}, dy[4] = {0, 0, -1, 1};`，八连通补上四个对角线；配合统一边界检查函数 `int in_grid(int x, int y, int n, int m) { return x >= 0 && x < n && y >= 0 && y < m; }`，原本 60 行复制粘贴的四个方向判断瞬间缩成 8 行 `for (int d = 0; d < 4; d++)` 循环！
2. **日期加 $k$ 天模拟**：当 $k$ 不大（如几百或几万天以内）时，不要硬写跨月跨年借位公式（极易在闰年 2 月底翻车），直接写一个干净的 `next_day(&y, &m, &d)` 小函数，循环调用 $k$ 次（$k = 10000$ 也只需一万步，耗时不到 0.1 毫秒），稳如磐石！

```c
/* 推进一天的原子函数（以常规公历为例；若如 2025 期末闰年多第 13 月，仅改 max_month 即可！） */
void next_day(int *y, int *m, int *d)
{
    static const int mdays[13] = {0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};
    int leap = (*y % 4 == 0 && *y % 100 != 0) || (*y % 400 == 0);
    int lim = (*m == 2 && leap) ? 29 : mdays[*m];
    (*d)++;
    if (*d > lim) {
        *d = 1;
        (*m)++;
        if (*m > 12) {
            *m = 1;
            (*y)++;
        }
    }
}
```

### 5.1 点击“提交”前强制自检的 6 条防罚时清单

1. **十年 OI 一场空，不开 `long long` 见祖宗**：累加和、前缀和、平方项 `x * x`、方案数乘积是否可能突破 $2.14 \times 10^9$？改了 `long long` 后，`scanf` 和 `printf` 的 `%d` 全同步改成 **`%lld`** 了吗？
2. **多组数据清零了吗**：`while (T--)` 或 `while (scanf(...) == ...)` 里用到的 `cnt`、`sum`、`ans`、标记数组 `vis[]`，是不是在每轮循环开头彻底重置了？
3. **数组下标越界了吗**：题目说 $N \le 100000$，数组开了 `100005` 吗？做差分访问 `d[r + 1]` 或字符串存 `'\0'` 留够余量了吗？1-indexed 调 `qsort` 加了 `+ 1` 吗？
4. **极端边界手工喂过了吗**：$n = 0$、$n = 1$、全负数、全 `0`、所有元素全部相等、答案刚好落在上下界端点时，程序输出什么？
5. **浮点与格式核对了吗**：`double` 读入写的是 `%lf` 吗？大小写、空格、换行与题面样例逐字一致吗？本地测试用的 `freopen` 或调试 `printf` 删干净了吗？
6. **返回值检查了吗**：`main` 末尾是 `return 0;` 吗？

**思考与小练 2（差分实战改编）**：一条长廊上有编号 `1`～`n`（$n \le 2 \times 10^5$）的 $n$ 盏灯初始全灭（亮度为 `0`）。依次执行 $m$（$m \le 2 \times 10^5$）次区间调光指令，每次给定 `l, r, v` 将第 `l` 到第 `r` 盏灯的亮度全部增加整数 `v`（`v` 可正可负，$|v| \le 10^4$）。所有指令执行完毕后，输出这 $n$ 盏灯中的**最大亮度值**。请写出时间复杂度 $O(n + m)$ 的完整程序。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：$2 \times 10^5$ 次修改，每次最大加 $10^4$，单盏灯最终亮度可达 $\pm 2 \times 10^9$ 逼近 `int` 极限，差分数组必须用 `long long`；求最大值时初始值必须用还原出的第 1 盏灯亮度打底（因为最终所有灯亮度可能全为负数！）。

**完整解答**：

```c
#include <stdio.h>

#define MAXN 200005
long long diff[MAXN];

int main(void)
{
    int n, m;
    if (scanf("%d%d", &n, &m) != 2) return 0;

    for (int i = 0; i < m; i++) {
        int l, r;
        long long v;
        scanf("%d%d%lld", &l, &r, &v);
        diff[l] += v;
        diff[r + 1] -= v;
    }

    long long cur = 0, max_light = 0;
    for (int i = 1; i <= n; i++) {
        cur += diff[i];
        if (i == 1 || cur > max_light) {
            max_light = cur;
        }
    }
    printf("%lld\n", max_light);
    return 0;
}
```

**易错提醒**：如果是多组输入 `while (T--)`，千万不要每次用 `memset(diff, 0, sizeof(diff))` 清空整整 20 万格——当题目保证 $\sum n \le 2 \times 10^5$ 时，只需精准清空本组用过的 `for (int i = 0; i <= n + 1; i++) diff[i] = 0;`，否则 $T = 10^5$ 组小数据时 `memset` 全数组会退化成 $10^5 \times 2 \times 10^5$ 导致 `TLE`！

</details>

**思考与小练 3**：阅读下面这段求区间调度最多不重叠活动数的贪心代码（每个活动有开始时间 `s` 和结束时间 `e`，一个活动在时刻 `t` 结束，另一个活动可以在同一时刻 `t` 开始），补全比较函数与贪心选择主循环：

```c
typedef struct { int s, e; } Act;
/* 请写出 cmp_act 与 int max_activities(Act a[], int n) */
```

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：区间调度贪心的经典结论是**按结束时间 `e` 从早到晚（升序）排序**——结束得越早，留给后面活动的时间窗口就越宽裕！

**完整解答**：

```c
#include <stdlib.h>

typedef struct { int s, e; } Act;

int cmp_act(const void *p1, const void *p2)
{
    const Act *a = (const Act *)p1;
    const Act *b = (const Act *)p2;
    if (a->e != b->e) return (a->e > b->e) - (a->e < b->e);
    return (a->s > b->s) - (a->s < b->s);
}

int max_activities(Act a[], int n)
{
    if (n <= 0) return 0;
    qsort(a, (size_t)n, sizeof(a[0]), cmp_act);
    int cnt = 1;
    int last_end = a[0].e;            /* 必选最早结束的第 0 个活动 */
    for (int i = 1; i < n; i++) {
        if (a[i].s >= last_end) {     /* 题面允许端点重合用 >=，若不允许重合则改为 > */
            cnt++;
            last_end = a[i].e;
        }
    }
    return cnt;
}
```

**易错提醒**：初学者最常犯的直觉错误是“按开始时间最早排”或“按持续时间 `e - s` 最短排”，反例很容易举：一个超长活动 `[0, 100]` 开始最早但霸占全场，一个短活动 `[4, 6]` 正好跨在 `[1, 5]` 和 `[5, 9]` 中间把两个废成一个；唯有“最早结束优先”能用交换论证严格证明最优。

</details>

**思考与小练 4（改编自 2024 秋期末 E 题“位权排序”）**：给定 $n$（$1 \le n \le 10^5$）个非负整数 $a_i$（$0 \le a_i \le 10^9$），定义正整数的“位权和”为其十进制表示下各位数字之和（`0` 的位权和为 `0`）。请将这 $n$ 个数按**位权和从大到小**排序；若位权和相同，则按**原数值从大到小**排序。写出完整可编译运行的 C99 程序。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：不要在 `cmp` 比较函数里面每次临时现算各位数字之和（排序会比较 $O(n \log n)$ 次，重复算耗费常数）！应在读入时算好每个数的位权和 `w` 存进结构体，再调一次 `qsort`。

**完整解答**：

```c
#include <stdio.h>
#include <stdlib.h>

typedef struct {
    int val;
    int weight;
} Item;

Item items[100005];

int digit_sum(int x)
{
    int s = 0;
    while (x > 0) {
        s += x % 10;
        x /= 10;
    }
    return s;
}

int cmp_item(const void *p1, const void *p2)
{
    const Item *a = (const Item *)p1;
    const Item *b = (const Item *)p2;
    if (a->weight != b->weight) {
        return (b->weight > a->weight) - (b->weight < a->weight);   /* 位权和大者在前 */
    }
    return (b->val > a->val) - (b->val < a->val);                   /* 数值大者在前 */
}

int main(void)
{
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) {
        scanf("%d", &items[i].val);
        items[i].weight = digit_sum(items[i].val);
    }
    qsort(items, (size_t)n, sizeof(items[0]), cmp_item);
    for (int i = 0; i < n; i++) {
        printf("%d%c", items[i].val, i + 1 == n ? '\n' : ' ');
    }
    return 0;
}
```

**易错提醒**：“读入时预处理特征属性存进结构体 $\to$ 调无溢出 `qsort` 多关键字比较”这套组合拳可以平推北航程设考试中几乎所有的自定义排序题。

</details>
