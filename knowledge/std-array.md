---
id: std-array
title: std::array
category: STL 容器
standard: C++11
summary: 固定大小的连续容器，可用于固定窗口或查找表。
tags: array,固定长度,数组,查找表
related: arrays,vector
---

## 用法与原理

std::array<T, N> 的长度在编译时决定，支持 size、迭代器和连续存储。

## 完整示例

```cpp
#include <array>
#include <iostream>
int main() {
    std::array<int, 4> taps = {{1, 2, 2, 1}};
    int sum = 0;
    for (int x : taps) sum += x;
    std::cout << sum << "\n";
}
```

## 输出示例

```text
6
```

## 注意事项

> N 是类型的一部分；array<int, 4> 和 array<int, 8> 是不同类型。
