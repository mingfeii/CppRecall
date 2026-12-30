---
id: two-pointers
title: 双指针 Two Pointers
category: 数据结构
standard: C++11
summary: 有序数组两端向中间移动：当前和过小则左指针右移，过大则右指针左移。
tags: two pointers, 双指针, two sum
related: binary-search,sliding-window,sort
---

## 用法与原理

有序数组两端向中间移动：当前和过小则左指针右移，过大则右指针左移。O(n) 查找一对目标和。

## 速查

保持 l<r；每轮排除一个不可能的端点。

## 完整示例

```cpp
#include <iostream>
#include <vector>
int main(){
    std::vector<int> a{1,2,4,7,9};
    int l=0,r=4;
    while(l<r){
        int sum=a[l]+a[r];
        if(sum==11){std::cout<<a[l]<<' '<<a[r]; break;}
        if(sum<11) ++l; else --r;
    }
}
```

## 输出示例

```text
2 9
```

## 注意事项

> 此策略依赖有序性；未排序可使用哈希表，和需要防溢出。

