---
id: min-max
title: std::min_element 与 max_element
category: STL 算法
standard: C++11
summary: minmax_element 一次遍历同时寻找最小和最大元素，返回迭代器对。
tags: min, max, minmax_element, 极值, 最大最小
related: clamp,find,vector
---

## 用法与原理

minmax_element 一次遍历同时寻找最小和最大元素，返回迭代器对。适合统计输入数据范围。

## 速查

`auto p=std::minmax_element(first,last)`；`*p.first`、`*p.second`。

## 完整示例

```cpp
#include <algorithm>
#include <iostream>
#include <vector>
int main() {
    std::vector<int> v{4,-3,8,2};
    auto p=std::minmax_element(v.begin(),v.end());
    std::cout<<*p.first<<' '<<*p.second;
}
```

## 输出示例

```text
-3 8
```

## 注意事项

> 空区间返回 end 迭代器，不可直接解引用。

