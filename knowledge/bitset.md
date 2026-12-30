---
id: bitset
title: std::bitset 与位集合
category: 工程实践
standard: C++11
summary: 操作固定长度位集合并打印二进制状态。
tags: bitset,bit,mask,位图,寄存器,FPGA
related: bit-operations,std-array
---

## 用法与原理

bitset<N> 管理固定数量的位，支持 set、reset、flip、test 和 count。适合记录端点状态、掩码或测试向量。

## 完整示例

```cpp
#include <bitset>
#include <iostream>
int main() {
    std::bitset<8> mask;
    mask.set(0);
    mask.set(5);
    std::cout << mask << " " << mask.count() << "\n";
}
```

## 输出示例

```text
00100001 2
```

## 注意事项

> N 是编译时常量；下标从最低有效位 0 开始，输出字符串顺序是高位在左。
