---
id: matrix-transpose
title: 矩阵转置与行优先
category: 数值计算
standard: C++11
summary: 行优先矩阵 a 的 M×N 数据转置为 N×M，输入下标 r*N+c，输出下标 c*M+r。
tags: transpose, matrix, DCT, stride, 矩阵
related: multidimensional-array,image-stride
---

## 用法与原理

行优先矩阵 a 的 M×N 数据转置为 N×M，输入下标 r*N+c，输出下标 c*M+r。时间及额外空间 O(MN)。

## 速查

非方阵转置后宽高交换；可使用分块提高大矩阵缓存局部性。

## 完整示例

```cpp
#include <iostream>
#include <vector>
int main(){
    const int m=2,n=3;
    std::vector<int> a{1,2,3,4,5,6}, b(m*n);
    for(int r=0;r<m;++r) for(int c=0;c<n;++c) b[c*m+r]=a[r*n+c];
    for(int x:b) std::cout<<x<<' ';
}
```

## 输出示例

```text
1 4 2 5 3 6
```

## 注意事项

> 不能用原来的行跨度读取转置结果；原地转置非方阵更复杂。

