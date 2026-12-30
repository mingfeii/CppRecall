---
id: saturation
title: 饱和运算 Saturation
category: 数值计算
standard: C++17
summary: 饱和把超范围结果限制到目标类型的最小或最大值，而不是简单截断或回绕。
tags: saturation, clamp, 溢出, 定点, 像素
related: clamp,fixed-point,numeric-limits
---

## 用法与原理

饱和把超范围结果限制到目标类型的最小或最大值，而不是简单截断或回绕。先在更宽类型计算再限幅。

## 速查

8-bit unsigned 目标：`std::clamp(x,0,255)` 后转换。

## 完整示例

```cpp
#include <algorithm>
#include <cstdint>
#include <iostream>
int main(){
    for(int v:{-10,128,300}){
        auto p=static_cast<std::uint8_t>(std::clamp(v,0,255));
        std::cout<<int(p)<<' ';
    }
}
```

## 输出示例

```text
0 128 255
```

## 注意事项

> 必须在可能溢出的加法或乘法之前扩宽，溢出之后再 clamp 无法修复。

