---
id: histogram
title: 灰度直方图 Histogram
category: 数值计算
standard: C++11
summary: 每个 8-bit 灰度值作为一个 bin 的索引，遍历像素并累加相应计数。
tags: histogram, 灰度, bin, 统计
related: std-array,image-stride,numeric-limits
---

## 用法与原理

每个 8-bit 灰度值作为一个 bin 的索引，遍历像素并累加相应计数。时间 O(n)，空间 O(256)。

## 速查

`std::array<uint64_t,256> hist{}; ++hist[pixel];`。

## 完整示例

```cpp
#include <array>
#include <cstdint>
#include <iostream>
int main(){
    std::array<std::uint64_t,256> h{};
    for(unsigned char p:{0,0,1,255,1,1}) ++h[p];
    std::cout<<h[0]<<' '<<h[1]<<' '<<h[255];
}
```

## 输出示例

```text
2 3 1
```

## 注意事项

> 检查输入位深，计数类型需容纳最大像素总数；有 stride 时仅遍历有效像素。

