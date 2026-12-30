---
id: fixed-width
title: 固定宽度整数与有符号性
category: 语言基础
standard: C++11
summary: 选择 uint8_t、uint16_t、int32_t 等精确位宽。
tags: cstdint,uint8_t,uint16_t,uint32_t,int32_t,定宽,无符号
related: types,bit-operations,integer-promotion
---

## 用法与原理

cstdint 中的精确宽度类型在平台支持对应无填充位整数时提供。无符号运算在相应类型范围内按模运算，有符号溢出是未定义行为。

## 速查

uint8_t 可能是 unsigned char 的别名，输出时转换为 int；size_t 表示对象或容器大小。

## 完整示例

```cpp
#include <cstdint>
#include <iostream>
int main() {
    std::uint8_t x = 250;
    std::uint8_t y = static_cast<std::uint8_t>(x + 10);
    std::cout << static_cast<int>(y) << "\n";
}
```

## 输出示例

```text
4
```

## 注意事项

> 两个窄整数进行算术运算时可能先进行整数提升，不要假设运算结果仍是原位宽。
