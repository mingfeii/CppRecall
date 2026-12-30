---
id: binary-search
title: 二分查找与 lower_bound
category: STL 算法
standard: C++11
summary: 查找有序区间中的值和第一个不小于目标的位置。
tags: binary_search,lower_bound,upper_bound,二分查找
related: sort,vector
---

## 用法与原理

lower_bound 返回第一个不小于目标的迭代器；upper_bound 返回第一个大于目标的迭代器。

## 完整示例

```cpp
#include <algorithm>
#include <iostream>
#include <vector>
int main() {
    std::vector<int> a = {1, 3, 3, 7};
    auto it = std::lower_bound(a.begin(), a.end(), 3);
    auto end = std::upper_bound(a.begin(), a.end(), 3);
    std::cout << it - a.begin() << " " << end - it << "\n";
}
```

## 输出示例

```text
1 2
```

## 注意事项

> 普通升序查找要求区间已按对应条件排序；使用迭代器前检查是否等于 end。
