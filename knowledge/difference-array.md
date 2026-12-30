---
id: difference-array
title: 差分数组 Range Update
category: 数据结构
standard: C++11
summary: 离线区间加法可用差分数组，只在左右边界记录变化；最后一次前缀累加还原。
tags: difference array, 区间更新, 差分
related: prefix-sum,vector
---

## 用法与原理

离线区间加法可用差分数组，只在左右边界记录变化；最后一次前缀累加还原。每次更新 O(1)，最终 O(n)。

## 速查

半开区间 [l,r) 加 x：d[l]+=x; d[r]-=x。

## 完整示例

```cpp
#include <iostream>
#include <vector>
int main(){
    std::vector<int> d(6);
    d[1]+=3; d[4]-=3;
    d[2]+=2; d[5]-=2;
    int sum=0;
    for(int i=0;i<5;++i){sum+=d[i]; std::cout<<sum<<' ';}
}
```

## 输出示例

```text
0 3 5 5 2
```

## 注意事项

> 差分数组分配 n+1，保证 r=n 时合法；需要实时查询则用其他结构。

