---
id: find
title: find、find_if 与 count
category: STL 算法
standard: C++11
summary: 线性搜索、条件查找和计数。
tags: find,find_if,count,count_if,查找,计数
related: lambda,vector
---

## 用法与原理

find 寻找等于指定值的元素；find_if 使用谓词；count 统计匹配数。线性扫描复杂度 O(n)。

## 完整示例

```cpp
#include <algorithm>
#include <iostream>
#include <vector>
int main() {
    std::vector<int> a = {2, 4, 7, 4};
    auto it = std::find_if(a.begin(), a.end(), [](int x) { return x > 5; });
    if (it != a.end()) std::cout << *it << "\n";
    std::cout << std::count(a.begin(), a.end(), 4) << "\n";
}
```

## 输出示例

```text
7
2
```

## 注意事项

> 搜索失败返回 end()，不能解引用。
