---
id: exceptions
title: 异常处理 try/catch/throw
category: 语言基础
standard: C++11
summary: 抛出异常、捕获和栈展开。
tags: exception,try,catch,throw,runtime_error,异常
related: raii,expected
---

## 用法与原理

异常沿调用链传播到匹配处理器，传播时已构造的自动对象会析构。catch const std::exception& 避免切片和不必要复制。

## 速查

throw std::runtime_error("message"); try {...} catch (const std::exception& e) {...}

## 完整示例

```cpp
#include <iostream>
#include <stdexcept>
int checked_div(int a, int b) {
    if (!b) throw std::invalid_argument("zero divisor");
    return a / b;
}
int main() {
    try { std::cout << checked_div(8, 0); }
    catch (const std::exception& e) { std::cout << e.what() << "\n"; }
}
```

## 输出示例

```text
zero divisor
```

## 注意事项

> 析构函数通常不应抛异常；noexcept 函数中异常逃逸会导致 std::terminate。
