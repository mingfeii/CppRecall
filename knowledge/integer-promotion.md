---
id: integer-promotion
title: 整数提升、隐式转换与溢出
category: 语言基础
standard: C++11
summary: 理解小整数算术、signed/unsigned 混合与位宽陷阱。
tags: integer promotion,unsigned,signed,overflow,整数提升,溢出
related: fixed-width,casts,bit-operations
---

## 用法与原理

uint8_t 和 uint16_t 等窄整数参与算术时可能提升为 int；混合有符号和无符号时会按 usual arithmetic conversions 转换。

## 速查

计算宽度应在运算之前明确转换，例如 uint32_t(a) * b，而不是在已经溢出的结果上转换。

## 完整示例

```cpp
#include <cstdint>
#include <iostream>
int main() {
    std::uint16_t a = 60000, b = 2;
    std::uint32_t result = std::uint32_t(a) * b;
    std::cout << result << " " << static_cast<std::uint16_t>(result) << "\n";
}
```

## 输出示例

```text
120000 54464
```

## 注意事项

> 有符号溢出未定义；负数转无符号可能变成很大的正值。不要直接比较负值与 size_t。
