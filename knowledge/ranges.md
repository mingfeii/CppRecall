---
id: ranges
title: Ranges 与 views
category: 现代 C++
standard: C++20
summary: 用惰性视图组合 filter、transform 和 range 算法。
tags: ranges,views,filter,transform,惰性求值
related: vector,lambda
---

## 用法与原理

view 通常不会产生新的容器，遍历时才计算变换。使用管道组合可读性较高。

## 完整示例

```cpp
#include <iostream>
#include <ranges>
#include <vector>
int main() {
    std::vector<int> a{1, 2, 3, 4, 5};
    auto v = a | std::views::filter([](int x){ return x % 2 == 0; })
               | std::views::transform([](int x){ return x * x; });
    for (int x : v) std::cout << x << " ";
    std::cout << "\n";
}
```

## 输出示例

```text
4 16
```

## 注意事项

> 注意底层容器生命周期与视图失效规则；惰性视图不会自动缓存全部计算结果。
