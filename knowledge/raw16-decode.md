---
id: raw16-decode
title: RAW16 小端像素解包
category: 工程实践
standard: C++11
summary: 小端 16-bit 样本的低八位在前，高八位在后。
tags: RAW16, depth, endian, 字节序, 深度图
related: binary-io,byteswap,image-stride
---

## 用法与原理

小端 16-bit 样本的低八位在前，高八位在后。通过无符号运算显式拼接，避免对齐和主机字节序依赖。

## 速查

`uint16_t(lo) | (uint16_t(hi)<<8)`，每个样本消耗两个字节。

## 完整示例

```cpp
#include <cstdint>
#include <iostream>
int main(){
    unsigned char buf[]{0x34,0x12,0xff,0x00};
    for(int i=0;i<4;i+=2){
        auto pixel=static_cast<std::uint16_t>(std::uint16_t(buf[i])|(std::uint16_t(buf[i+1])<<8));
        std::cout<<pixel<<' ';
    }
}
```

## 输出示例

```text
4660 255
```

## 注意事项

> 根据协议确认字节序；检查输入长度，不直接 reinterpret_cast 非对齐缓冲。

