---
id: bit-cast
title: std::bit_cast 位表示转换
category: 工程实践
standard: C++20
summary: bit_cast 将同尺寸、可平凡复制的对象位表示复制为目标类型，不执行数值转换。
tags: bit_cast, bits, representation, IEEE754
related: casts,memcpy,fixed-width
---

## 用法与原理

bit_cast 将同尺寸、可平凡复制的对象位表示复制为目标类型，不执行数值转换。适合检查二进制编码。

## 速查

`auto u=std::bit_cast<std::uint32_t>(f)`；两个类型大小须相同。

## 完整示例

```cpp
#include <bit>
#include <cstdint>
#include <iostream>
#include <limits>
int main(){
    static_assert(sizeof(float)==4 && std::numeric_limits<float>::is_iec559);
    std::cout<<std::hex<<std::bit_cast<std::uint32_t>(1.0f);
}
```

## 输出示例

```text
3f800000
```

## 注意事项

> 浮点表示依赖平台；IEEE 754 示例通过静态断言限制适用范围。

