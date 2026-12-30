---
id: sliding-window
title: 滑动窗口 Sliding Window
category: 数据结构
standard: C++11
summary: 固定窗口每向右移动一次只加入新元素并移除旧元素，将朴素 O(nk) 降至 O(n)。
tags: sliding window, 滑窗, 移动平均, 窗口
related: prefix-sum,ring-buffer,two-pointers
---

## 用法与原理

固定窗口每向右移动一次只加入新元素并移除旧元素，将朴素 O(nk) 降至 O(n)。适合均值和滚动统计。

## 速查

初始累加前 k 项；移动时 sum += a[i] - a[i-k]。

## 完整示例

```cpp
#include <iostream>
#include <vector>
int main(){
    std::vector<int> a{1,3,2,6,4};
    const int k=3;
    int sum=0;
    for(int i=0;i<5;++i){
        sum+=a[i];
        if(i>=k) sum-=a[i-k];
        if(i>=k-1) std::cout<<sum<<' ';
    }
}
```

## 输出示例

```text
6 11 12
```

## 注意事项

> k 必须满足 1<=k<=n；累加宽度要考虑窗口最大总和。

