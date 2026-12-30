---
id: fenwick-tree
title: 树状数组 Fenwick Tree
category: 数据结构
standard: C++11
summary: 树状数组把前缀拆成二进制区间，支持单点增量与前缀和查询，两者 O(log n)，空间 O(n)。
tags: fenwick, BIT, 树状数组, 前缀
related: prefix-sum,difference-array,bit-operations
---

## 用法与原理

树状数组把前缀拆成二进制区间，支持单点增量与前缀和查询，两者 O(log n)，空间 O(n)。

## 速查

采用 1-based 索引：lowbit(i)=i&(-i)；更新向上加 lowbit，查询向下减。

## 完整示例

```cpp
#include <iostream>
#include <vector>
struct BIT{
    std::vector<int> t;
    explicit BIT(int n):t(n+1){}
    void add(int i,int x){for(;i<static_cast<int>(t.size());i+=i&-i)t[i]+=x;}
    int sum(int i)const{int s=0;for(;i>0;i-=i&-i)s+=t[i];return s;}
};
int main(){
    BIT b(5); b.add(2,3); b.add(4,7); b.add(2,1);
    std::cout<<b.sum(4)-b.sum(2);
}
```

## 输出示例

```text
7
```

## 注意事项

> 索引 0 更新会死循环；本示例要求 1<=i<=n。

