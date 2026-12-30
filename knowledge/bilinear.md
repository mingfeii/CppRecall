---
id: bilinear
title: 双线性插值 Bilinear
category: 数值计算
standard: C++11
summary: 已知 2×2 邻域，先沿 x 对上下两行插值，再沿 y 插值。
tags: bilinear, interpolation, 图像, rectify, 插值
related: image-stride,fixed-point,saturation
---

## 用法与原理

已知 2×2 邻域，先沿 x 对上下两行插值，再沿 y 插值。系数 fx、fy 在 [0,1] 内，四个权重和为 1。

## 速查

top=a+(b-a)*fx；bottom=c+(d-c)*fx；out=top+(bottom-top)*fy。

## 完整示例

```cpp
#include <iostream>
double bilinear(double a,double b,double c,double d,double fx,double fy){
    double top=a+(b-a)*fx, bottom=c+(d-c)*fx;
    return top+(bottom-top)*fy;
}
int main(){std::cout<<bilinear(10,30,50,70,0.25,0.5);}
```

## 输出示例

```text
35
```

## 注意事项

> 边界采样策略必须明确；定点实现需为中间乘积预留足够宽度。

