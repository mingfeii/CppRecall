---
id: range-for
title: 范围 for 循环
category: 现代 C++
standard: C++11
summary: 使用 range-based for 遍历容器。
tags: range for,for,遍历,auto&
related: vector,auto
---

## 用法与原理

for (auto& x : container) 绑定元素引用；const auto& 用于只读遍历。

## 完整示例

```cpp
#include <iostream>
#include <vector>
int main() {
    std::vector<int> values = {1, 2, 3};
    for (auto& x : values) x *= 2;
    for (const auto& x : values) std::cout << x << " ";
    std::cout << "\n";
}
```

## 输出示例

```text
2 4 6
```

## 注意事项

> 在循环中插入或删除元素可能使当前迭代器失效。
