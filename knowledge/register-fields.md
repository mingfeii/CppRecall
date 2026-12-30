---
id: register-fields
title: 寄存器位域掩码
category: 工程实践
standard: C++11
summary: 寄存器字段通过掩码、移位读写。
tags: register, mask, bitfield, FPGA, 寄存器
related: bit-operations,fixed-width,integer-promotion
---

## 用法与原理

寄存器字段通过掩码、移位读写。清除原字段后按位或新值，可保留其他字段。

## 速查

`reg = (reg & ~mask) | ((value << pos) & mask)`；读取 `(reg & mask)>>pos`。

## 完整示例

```cpp
#include <cstdint>
#include <iostream>
int main(){
    std::uint32_t reg=0xa5, mask=std::uint32_t(7)<<2;
    reg=(reg&~mask)|((std::uint32_t(3)<<2)&mask);
    std::cout<<std::hex<<reg<<' '<<((reg&mask)>>2);
}
```

## 输出示例

```text
ad 3
```

## 注意事项

> 真实 MMIO 寄存器可能有 W1C 或副作用，不能默认使用读改写；此例为普通整数模型。

