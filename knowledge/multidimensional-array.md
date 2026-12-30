---
id: multidimensional-array
title: 二维数组与行优先布局
category: 语言基础
standard: C++11
summary: 二维数组访问以及线性地址计算。
tags: 2d array,matrix,row major,二维数组,行优先,地址计算
related: arrays,std-array,image-stride
---

## 用法与原理

C++ 内置二维数组由连续的行数组组成。a[y][x] 表示第 y 行第 x 列；一维展开的元素索引为 y * width + x。

## 速查

int matrix[2][3]{}; 对线性 buffer 使用 buffer[y * stride + x]，stride 以元素为单位时无需乘字节数。

## 完整示例

```cpp
#include <iostream>
#include <array>
int main() {
    int a[2][3] = {{1,2,3},{4,5,6}};
    std::array<int, 6> flat{{1,2,3,4,5,6}};
    std::cout << a[1][2] << " " << flat[1 * 3 + 2] << "\n";
}
```

## 输出示例

```text
6 6
```

## 注意事项

> 把 stride、像素宽度和每像素字节数区分开；不应假设二维 vector 的各行连续。
