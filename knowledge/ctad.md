---
id: ctad
title: 类模板参数推导（CTAD）
category: 现代 C++
standard: C++17
summary: 根据构造参数推导类模板类型。
tags: CTAD,class template argument deduction,deduction guide,类型推导
related: class-template,auto,tuple-pair
---

## 用法与原理

C++17 允许在适当的初始化上下文省略类模板参数，通过构造函数或推导指南得到完整类型。

## 速查

std::pair p{1, 2.5}; std::vector values{1,2,3};

## 完整示例

```cpp
#include <iostream>
#include <utility>
#include <vector>
int main() {
    std::pair p{3, 4.5};
    std::vector values{1,2,3};
    std::cout << p.second << " " << values.size() << "\n";
}
```

## 输出示例

```text
4.5 3
```

## 注意事项

> 推导得到的类型可能与你期望的元素类型不同；需要固定宽度或特定所有权时显式写模板参数。
