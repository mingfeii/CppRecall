---
id: byteswap
title: 端序与 std::byteswap
category: 工程实践
standard: C++23
summary: 将多字节整数进行字节顺序交换，用于协议和图像数据处理。
tags: byteswap,endian,大小端,字节序,RAW16
related: binary-io,bit-operations
---

## 用法与原理

std::byteswap 对整数的字节顺序进行反转；std::endian 可表示宿主的端序。处理 RAW16 和协议字段时需要明确文件或线上的端序约定。

## 完整示例

```cpp
#include <bit>
#include <cstdint>
#include <iostream>
int main() {
    std::uint16_t word = 0x1234;
    auto swapped = std::byteswap(word);
    std::cout << std::hex << swapped << "\n";
}
```

## 输出示例

```text
3412
```

## 注意事项

> 字节交换不等于位反转，也不自动检测协议端序；按协议约定转换。
