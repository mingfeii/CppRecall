---
id: concepts
title: Concepts 与 requires
category: 现代 C++
standard: C++20
summary: 在模板接口声明类型约束，改善错误诊断。
tags: concept,requires,concepts,模板约束
related: templates,if-constexpr
---

## 用法与原理

concept 是编译期布尔约束；可通过 concept 名称或 requires 表达式约束模板参数。

## 完整示例

```cpp
#include <concepts>
#include <iostream>
template<std::integral T>
T twice(T value) { return value * 2; }
int main() {
    std::cout << twice(21) << "\n";
}
```

## 输出示例

```text
42
```

## 注意事项

> 满足语法约束不一定保证满足业务语义；设计 concept 时要明确类型要求。
