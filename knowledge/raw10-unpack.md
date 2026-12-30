---
id: raw10-unpack
title: MIPI RAW10 五字节解包
category: 工程实践
standard: C++11
summary: 经典 CSI-2 RAW10 打包中四个像素的高八位位于前四字节，第五字节依次保存各像素的低两位。
tags: RAW10, MIPI, unpack, CSI2, 图像
related: raw16-decode,bit-operations,fixed-width
---

## 用法与原理

经典 CSI-2 RAW10 打包中四个像素的高八位位于前四字节，第五字节依次保存各像素的低两位。每组五字节得到四个 10-bit 像素。

## 速查

p[i]=(b[i]<<2)|((b[4]>>(2*i))&3)，i=0..3。

## 完整示例

```cpp
#include <cstdint>
#include <iostream>
int main(){
    unsigned char b[]{0x00,0x01,0x80,0xff,0xe4};
    for(int i=0;i<4;++i){
        std::uint16_t p=static_cast<std::uint16_t>((std::uint16_t(b[i])<<2)|((b[4]>>(2*i))&3));
        std::cout<<p<<' ';
    }
}
```

## 输出示例

```text
0 5 514 1023
```

## 注意事项

> 这是经典 RAW10 payload 布局，不含 CSI-2 包头、CRC；其他传输格式可能不同。

