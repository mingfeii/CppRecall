---
id: memcpy
title: memcpy / memmove 内存复制
category: 工程实践
standard: C++11
summary: memcpy 复制指定字节数，memmove 支持源和目标重叠。
tags: memcpy, memmove, buffer, 内存, 拷贝
related: cstring,binary-io,span
---

## 用法与原理

memcpy 复制指定字节数，memmove 支持源和目标重叠。两者适用于原始字节及可平凡复制类型的表示。

## 速查

`std::memcpy(dst,src,bytes)`；重叠场景使用 `std::memmove`。

## 完整示例

```cpp
#include <cstring>
#include <iostream>
int main(){
    char a[]="ABCDE";
    std::memmove(a+1,a,4);
    std::cout<<a;
}
```

## 输出示例

```text
AABCD
```

## 注意事项

> 长度单位是字节；不能用它复制 std::string、vector 等非平凡对象。

