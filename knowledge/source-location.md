---
id: source-location
title: std::source_location
category: 现代 C++
standard: C++20
summary: 获取调用位置并构建轻量诊断信息。
tags: source_location,logging,__LINE__,调用位置,日志
related: exceptions,preprocessor
---

## 用法与原理

source_location::current() 可捕获文件、行、列、函数名，在默认参数中通常记录调用点而非函数体位置。

## 速查

void log(std::source_location loc = std::source_location::current());

## 完整示例

```cpp
#include <iostream>
#include <source_location>
bool valid(std::source_location loc = std::source_location::current()) {
    return loc.line() > 0;
}
int main() { std::cout << valid() << "\n"; }
```

## 输出示例

```text
1
```

## 注意事项

> 文件路径和函数名实现相关，可能包含构建机路径；发布日志前考虑隐私和可移植性。
