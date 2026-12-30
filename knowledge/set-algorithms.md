---
id: set-algorithms
title: 有序集合运算
category: STL 算法
standard: C++11
summary: 有序序列支持集合交、并、差操作，复杂度 O(n+m)。
tags: set_intersection, set_union, set_difference, 交集, 并集, 差集
related: set,sort,merge
---

## 用法与原理

有序序列支持集合交、并、差操作，复杂度 O(n+m)。重复元素按多重集合规则计算。

## 速查

`set_intersection(first1,last1,first2,last2,out)`；union 取最大重复次数，intersection 取最小。

## 完整示例

```cpp
#include <algorithm>
#include <iostream>
#include <iterator>
#include <vector>
int main() {
    std::vector<int> a{1,2,3}, b{2,3,4}, c;
    std::set_intersection(a.begin(),a.end(),b.begin(),b.end(),std::back_inserter(c));
    for(int x:c) std::cout<<x<<' ';
}
```

## 输出示例

```text
2 3
```

## 注意事项

> 必须先保证排序且使用相同比较规则。

