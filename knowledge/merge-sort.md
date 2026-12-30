---
id: merge-sort
title: 归并排序 Merge Sort
category: 数据结构
standard: C++11
summary: 递归排序左右半区，再用临时空间合并。
tags: merge sort, 分治, 稳定排序
related: merge,sort,quick-sort
---

## 用法与原理

递归排序左右半区，再用临时空间合并。时间 O(n log n)，额外空间 O(n)，相等元素优先取左边可保持稳定。

## 速查

区间 [l,r)；递归终止 r-l<=1；mid=l+(r-l)/2。

## 完整示例

```cpp
#include <algorithm>
#include <iostream>
#include <vector>
void sort_range(std::vector<int>& v,int l,int r){
    if(r-l<=1) return;
    int m=l+(r-l)/2;
    sort_range(v,l,m); sort_range(v,m,r);
    std::vector<int> tmp(r-l);
    std::merge(v.begin()+l,v.begin()+m,v.begin()+m,v.begin()+r,tmp.begin());
    std::copy(tmp.begin(),tmp.end(),v.begin()+l);
}
int main(){
    std::vector<int> v{5,3,8,1,3};
    sort_range(v,0,static_cast<int>(v.size()));
    for(int x:v) std::cout<<x<<' ';
}
```

## 输出示例

```text
1 3 3 5 8
```

## 注意事项

> 空数组与单元素必须直接返回，实际工程可优先用 stable_sort。

