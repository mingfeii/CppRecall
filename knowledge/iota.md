---
id: iota
title: std::iota 连续序列
category: STL 算法
standard: C++11
summary: iota 用从指定初始值不断递增的元素填充区间，常用于索引数组和初始化测试数据，复杂度 O(n)。
tags: iota, index, sequence, 序号, 填充
related: copy,vector,accumulate
---

## 用法与原理

iota 用从指定初始值不断递增的元素填充区间，常用于索引数组和初始化测试数据，复杂度 O(n)。

## 速查

`std::iota(v.begin(),v.end(),start)`，头文件 numeric。

## 完整示例

```cpp
#include <iostream>
#include <numeric>
#include <vector>
int main(){
    std::vector<int> v(5);
    std::iota(v.begin(),v.end(),10);
    for(int x:v) std::cout<<x<<' ';
}
```

## 输出示例

```text
10 11 12 13 14
```

## 注意事项

> 不会改变目标容器大小，注意起始值类型及递增后的溢出。

