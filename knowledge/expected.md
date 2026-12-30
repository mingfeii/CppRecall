---
id: expected
title: std::expected
category: 现代 C++
standard: C++23
summary: 返回正常结果或携带具体错误信息。
tags: expected,unexpected,error handling,错误处理
related: optional,variant
---

## 用法与原理

expected<T,E> 持有值或错误，适合无需异常的显式错误传递。使用 has_value 或 bool 判断状态，然后使用 value/error 获取对应内容。

## 完整示例

```cpp
#include <expected>
#include <iostream>
#include <string>
std::expected<int, std::string> decode(int code) {
    if (code < 0) return std::unexpected(std::string("invalid"));
    return code * 2;
}
int main() {
    auto result = decode(7);
    if (result) std::cout << *result << "\n";
    auto failed = decode(-1);
    if (!failed) std::cout << failed.error() << "\n";
}
```

## 输出示例

```text
14
invalid
```

## 注意事项

> 标准库需要实现 C++23 expected；不在对应状态时不要直接解引用或调用 error()。
