---
title: "纸质材料"
description: ""
date: 2024-09-14
updated: 2026-11-29
---

这是我为 CSP 准备的纸质模板。原来贴的是截图，现在换成代码，方便搜索和复制。整理时每份代码都重新编译过，线段树、树状数组和快排还和暴力解法做过随机对拍。

## C++ 缺省源

```cpp
#include<iostream>
#include<cstdio>
#include<cmath>
#include<cstring>
#include<algorithm>
#define ll long long
#define uint unsigned int
#define ull unsigned long long
#define N 100005
using namespace std;
int main()
{

    return 0;
}
```

我另一份 C++ 模板把前五行换成了一行 `#include <bits/stdc++.h>`，其余相同。这个头文件只有 GCC 有，考场用 GCC 编译时可以这么写；macOS 自带的 clang 没有它，会报 `'bits/stdc++.h' file not found`。

## C 语言缺省源

```c
#include<stdio.h>
#include<math.h>
#include<string.h>
#include<stdlib.h>
#define ll long long
#define uint unsigned int
#define ull unsigned long long
#define N 1000005
#define max(a,b) ((a)>(b)?(a):(b))
#define min(a,b) ((a)<(b)?(a):(b))
int gcd(int a,int b){
    if(b==0)return a;
    return gcd(b,a%b);
}
void swap(void *a,void *b,int data_type_size){
    unsigned char *p=(unsigned char *)a;
    unsigned char *q=(unsigned char *)b;
    unsigned char temp;
    while(data_type_size--)
    {
        temp=*p;
        *p=*q;
        *q=temp;
        p++;
        q++;
    }
}
int main()
{

    return 0;
}
```

- `swap` 按字节交换，任何类型都能用，第三个参数传 `sizeof`，比如 `swap(&x,&y,sizeof(double))`。
- **修正**：原稿的 `max`、`min` 写成 `#define max(a,b) a>b?a:b`，整个表达式和每个参数都没加括号。`2*max(3,1)` 会展开成 `2*3>1?3:1`，结果是 3 而不是 6。现在两处都加了括号。宏仍然会把参数算两次，所以不要写 `max(i++,j)`。

## 懒惰标记线段树

支持区间加、单点赋值、区间求和。根节点编号为 0，左右儿子是 `2*u+1`、`2*u+2`。头文件和宏用上面的 C 缺省源，`N` 取 100005。

```c
struct node
{
   int sum,add;
   int left,right;
};
struct node tree[4*N];
int a[N],n;
void pushup(int u)
{
   tree[u].sum=tree[2*u+1].sum+tree[2*u+2].sum;
}
void pushdown(int u)
{
   if(!tree[u].add)return;
   int mid=(tree[u].left+tree[u].right)/2;
   tree[2*u+1].add+=tree[u].add;
   tree[2*u+2].add+=tree[u].add;
   tree[2*u+1].sum+=(mid-tree[u].left+1)*tree[u].add;
   tree[2*u+2].sum+=(tree[u].right-mid)*tree[u].add;
   tree[u].add=0;
}
void buildtree(int u,int l,int r)
{
   tree[u].left=l;
   tree[u].right=r;
   if(l==r)
   {
      tree[u].sum=a[l];
      return;
   }
   int mid=(l+r)/2;
   buildtree(2*u+1,l,mid);
   buildtree(2*u+2,mid+1,r);
   pushup(u);
}
int query(int u,int l,int r)
{
   if(l<=tree[u].left&&tree[u].right<=r)return tree[u].sum;
   if(l>tree[u].right||r<tree[u].left)return 0;
   pushdown(u);
   return query(2*u+1,l,r)+query(2*u+2,l,r);
}
void modify1(int u,int x,int v)
{
   if(tree[u].left==x&&tree[u].right==x)
   {
      tree[u].sum=v;
      return;
   }
   pushdown(u);
   int mid=(tree[u].left+tree[u].right)/2;
   if(x<=mid)modify1(2*u+1,x,v);
   if(x>mid)modify1(2*u+2,x,v);
   pushup(u);
}
void modify2(int u,int l,int r,int v)
{
   if(l<=tree[u].left&&tree[u].right<=r)
   {
      tree[u].sum+=(tree[u].right-tree[u].left+1)*v;
      tree[u].add+=v;
      return;
   }
   pushdown(u);
   int mid=(tree[u].left+tree[u].right)/2;
   if(l<=mid)modify2(2*u+1,l,r,v);
   if(r>mid)modify2(2*u+2,l,r,v);
   pushup(u);
}
int main()
{
   scanf("%d",&n);
   for(int i=1;i<=n;i++)scanf("%d",&a[i]);
   buildtree(0,1,n);
   return 0;
}
```

- `modify1(0,x,v)`：把第 `x` 个数改成 `v`。
- `modify2(0,l,r,v)`：区间 `[l,r]` 每个数加 `v`。
- `query(0,l,r)`：求区间 `[l,r]` 的和。

**修正**：原稿有两处 bug，现在补上了。

1. `pushdown` 把标记传给儿子后没有清零，少了最后一行 `tree[u].add=0;`。同一个标记每次经过都会再传一遍。比如 4 个 0 整体加 1，连查两次 `[1,2]`，第一次得 2，第二次得 4。
2. `modify1` 往下走之前没有 `pushdown(u)`。叶子赋值后 `pushup` 用到的兄弟节点还没收到标记，和就会算错。

另外删掉了 `query` 里一行没用到的 `int mid=...`。

## 树状数组

单点加、前缀和，下标从 1 开始。头文件和宏用 C 缺省源。

```c
int a[N],tree[N],n;
int lowbit(int x)
{
   return x&-x;
}
void add(int x,int c)
{
   for(int i=x;i<=n;i+=lowbit(i))tree[i]+=c;
}
int sum(int x)
{
   int res=0;
   for(int i=x;i;i-=lowbit(i))res+=tree[i];
   return res;
}
int main()
{
   scanf("%d",&n);
   for(int i=1;i<=n;i++)scanf("%d",&a[i]);

   return 0;
}
```

模板读完数组没有建树。用之前对每个 `i` 调一次 `add(i,a[i])`，区间和用 `sum(r)-sum(l-1)`。

## 后缀表达式生成

把以 `=` 结尾的中缀表达式转成后缀表达式，支持非负整数、`+ - * /` 和括号，可以有空格。

```c
double postfix[N];
char ch,stksym[N];
int tops=-1,n;
void check()
{
    for(int i=1;i<=n;i++)
    {
        if(postfix[i]>=0)printf("%2.0lf ",postfix[i]);
        else printf("%c ",-(int)postfix[i]);
    }
    printf("\n");
}
double readnum()
{
    double num=0;
    while(ch>='0'&&ch<='9')
    {
        num=num*10+ch-'0';
        ch=getchar();
    }
    return num;
}
void symdo()
{
    if(ch=='(')stksym[++tops]=ch;
    if(ch=='+'||ch=='-')
    {
        while(tops!=-1&&(stksym[tops]=='*'||stksym[tops]=='/'||stksym[tops]=='+'||stksym[tops]=='-'))postfix[++n]=-stksym[tops--];
        stksym[++tops]=ch;
    }
    if(ch=='*'||ch=='/')
    {
        while(tops!=-1&&(stksym[tops]=='*'||stksym[tops]=='/'))postfix[++n]=-stksym[tops--];
        stksym[++tops]=ch;
    }
    if(ch==')')
    {
        while(stksym[tops]!='(')postfix[++n]=-stksym[tops--];
        tops--;
    }
}
void create_postfix()
{
    while(1)
    {
        ch=getchar();
        if(ch>='0'&&ch<='9')postfix[++n]=readnum();
        if(ch==' ')continue;
        if(ch=='=')break;
        symdo();
    }
    while(tops!=-1)postfix[++n]=-stksym[tops--];
    check();
}
int main()
{
    create_postfix();
    return 0;
}
```

数字和运算符放在同一个 `double` 数组里，运算符存成负的 ASCII 码，`check` 输出时按正负区分。例如：

```text
输入：(1+2)*3-4/2=
输出： 1  2 +  3 *  4  2 / -
```

## 手搓 sort

快速排序，取最左边的数做基准，对 `arr[left..right]` 升序排序，调用写 `sort(arr,0,n-1)`。

```c
void sort(int *arr,int left,int right)
{
   if(left>right)return;
   int tmp=arr[left];
   int i=left;
   int j=right;
   while(i!=j)
   {
      while(arr[j]>=tmp&&j>i)j--;
      while(arr[i]<=tmp&&j>i)i++;
      if(j>i)
      {
         int t=arr[i];
         arr[i]=arr[j];
         arr[j]=t;
      }
   }
   arr[left]=arr[i];
   arr[i]=tmp;
   sort(arr,left,i-1);
   sort(arr,i+1,right);
}
```

必须先从右往左找（先动 `j`），这样 `i`、`j` 相遇的位置上的数一定不大于基准，最后和 `arr[left]` 交换才正确。数组本来就有序时会退化到 $O(n^2)$。

## 字符串反转

原地反转，需要 `string.h`。

```c
void reverse(char s[])
{
    int temp,i,j;
    for(i=0,j=strlen(s)-1;i<j;i++,j--)
    {
        temp=s[i];
        s[i]=s[j];
        s[j]=temp;
    }
}
```
