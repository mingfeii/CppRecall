---
id: optional
title: std::optional
category: 现代 C++
standard: C++17
summary: 表达一个值可能存在，也可能不存在。
tags: optional,nullopt,has_value,value_or,可选值
related: variant,functions
---

## 用法与原理

optional<T> 有两种状态：包含 T 或无值。使用 bool 转换或 has_value 检查，再通过 * 或 value() 获取。value_or 提供默认值。

## 完整示例

```cpp
#include <iostream>
#include <optional>
std::optional<int> pixel(bool valid) {
    if (!valid) return std::nullopt;
    return 42;
}
int main() {
    std::cout << pixel(true).value_or(-1) << " "
              << pixel(false).value_or(-1) << "\n";
}
```

## 输出示例

```text
42 -1
```

## 注意事项

> 空 optional 不能解引用；value() 在空状态会抛出 bad_optional_access。
