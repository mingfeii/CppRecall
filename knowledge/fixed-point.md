---
id: fixed-point
title: 定点数 Q 格式与乘法
category: 数值计算
standard: C++11
summary: 若小数位为 F，整数编码 q 表示 q/2^F。
tags: fixed point, Q format, 定点, CModel, FPGA
related: rounding,saturation,integer-promotion
---

## 用法与原理

若小数位为 F，整数编码 q 表示 q/2^F。两个同 F 的定点值相乘，中间积有 2F 小数位，缩放后才回到原格式。

## 速查

Q8 示例：scale=256；q=round(x*256)；积用更宽的类型，按所需舍入和饱和策略缩放。

## 完整示例

```cpp
#include <cstdint>
#include <iostream>
int main(){
    const int scale=256;
    std::int32_t a=384,b=576;
    std::int64_t product=std::int64_t(a)*b;
    std::int64_t q=product/scale;
    std::cout<<q<<' '<<double(q)/scale;
}
```

## 输出示例

```text
864 3.375
```

## 注意事项

> 先拓宽再乘法；此例正值整除，负值或非整除需要明确舍入策略。

