---
id: sort
title: std::sort 与 stable_sort
category: STL 算法
standard: C++11
summary: 排序、升降序与自定义比较条件。
tags: sort,stable_sort,排序,comparator,lambda
related: bubble-sort,insertion-sort,quick-sort,vector,lambda,binary-search
---

## 用法与原理

std::sort 对随机访问区间 [first, last) 排序，C++11 起要求 O(n log n) 比较；stable_sort 保持等价元素的相对顺序。

## 排序接口选择

| 需求 | 接口 |
| --- | --- |
| 全量排序 | `std::sort` |
| 保留相同键的原始顺序 | `std::stable_sort` |
| 仅排序前 K 项 | `std::partial_sort` |
| 找第 K 小或中位数 | `std::nth_element` |
| 合并两个已排序区间 | `std::merge` |

结构体排序通常在 lambda 中比较成员字段。若主键相等且需要固定次序，可进一步比较次键。链表的迭代器不是随机访问迭代器，应使用 list::sort()。

## 完整示例

```cpp
#include <algorithm>
#include <iostream>
#include <vector>
int main() {
    std::vector<int> a = {4, 1, 3, 2};
    std::sort(a.begin(), a.end(), [](int x, int y) { return x > y; });
    for (int x : a) std::cout << x << " ";
    std::cout << "\n";
}
```

## 输出示例

```text
4 3 2 1
```

## 注意事项

> 比较器必须满足严格弱序；不要使用 <= 作为升序比较条件。
