---
id: image-stride
title: 图像二维坐标与 stride
category: 工程实践
standard: C++11
summary: 图像每行可能有 padding，行跨度 stride 以字节表示，不一定等于宽度乘像素字节数。
tags: image, stride, pitch, 图像, 行跨度, buffer
related: multidimensional-array,span,raw16-decode
---

## 用法与原理

图像每行可能有 padding，行跨度 stride 以字节表示，不一定等于宽度乘像素字节数。像素地址为 base+y*stride+x*bytes_per_pixel。

## 速查

读取前检查 x/y 范围、行跨度及总缓冲容量；乘法使用足够宽的类型。

## 完整示例

```cpp
#include <cstddef>
#include <iostream>
#include <vector>
int main(){
    const std::size_t width=3,height=2,stride=4;
    std::vector<unsigned char> buf{1,2,3,0,4,5,6,0};
    for(std::size_t y=0;y<height;++y){
        for(std::size_t x=0;x<width;++x) std::cout<<int(buf[y*stride+x])<<' ';
        std::cout<<'\n';
    }
}
```

## 输出示例

```text
1 2 3
4 5 6
```

## 注意事项

> 不要假设图像连续紧密排列；以下为单通道 8-bit 示例。

