---
id: merge
title: std::merge 有序合并
category: STL 算法
standard: C++11
summary: 将两个有序区间合并成一个有序区间，复杂度 O(n+m)，保留重复元素。
tags: merge, 合并, sorted
related: sort,copy,merge-sort
---

## 用法与原理

将两个有序区间合并成一个有序区间，复杂度 O(n+m)，保留重复元素。

## 速查

`merge(a.begin(),a.end(),b.begin(),b.end(),out)`。

## 完整示例

```cpp
#include <algorithm>
#include <iostream>
#include <iterator>
#include <vector>
int main() {
    std::vector<int> a{1,4,6}, b{2,4,7}, c;
    std::merge(a.begin(),a.end(),b.begin(),b.end(),std::back_inserter(c));
    for(int x:c) std::cout<<x<<' ';
}
```

## 输出示例

```text
1 2 4 4 6 7
```

## 注意事项

> 两输入必须按同一比较规则有序；输出不能与输入重叠。

