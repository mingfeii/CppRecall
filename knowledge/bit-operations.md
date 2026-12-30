---
id: bit-operations
title: 位运算与位掩码
category: 工程实践
standard: C++11
summary: 寄存器字段的提取、置位、清零与更新。
tags: bitwise,mask,shift,位掩码,寄存器,位运算,FPGA
related: const,arrays
---

## 用法与原理

用无符号整数执行位移和掩码操作。字段写入可先清除原字段，再合并移位后的新值。

## 完整示例

```cpp
#include <cstdint>
#include <iostream>
int main() {
    std::uint32_t reg = 0;
    constexpr std::uint32_t mask = 0x7u << 4;
    reg = (reg & ~mask) | ((5u << 4) & mask);
    std::cout << ((reg & mask) >> 4) << "\n";
}
```

## 输出示例

```text
5
```

## 注意事项

> 移位量必须小于操作数提升后类型的位宽；实际硬件寄存器还要考虑读写属性，例如 W1C。
