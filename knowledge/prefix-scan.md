---
id: prefix-scan
title: std::partial_sum 与 inclusive_scan
category: STL 算法
standard: C++17
summary: 扫描操作输出每个位置的累计结果，partial_sum 从左到右累计，inclusive_scan 和 exclusive_scan 支持不同的包含规则。
tags: partial_sum, inclusive_scan, exclusive_scan, 前缀和
related: accumulate,prefix-sum
---

## 用法与原理

扫描操作输出每个位置的累计结果，partial_sum 从左到右累计，inclusive_scan 和 exclusive_scan 支持不同的包含规则。

## 速查

`inclusive_scan(first,last,out)` 包含当前元素；`exclusive_scan(first,last,out,init)` 不包含当前元素。

## 完整示例

```cpp
#include <iostream>
#include <numeric>
#include <vector>
int main() {
    std::vector<int> a{2,3,4}, b(3);
    std::exclusive_scan(a.begin(),a.end(),b.begin(),0);
    for(int x:b) std::cout<<x<<' ';
}
```

## 输出示例

```text
0 2 5
```

## 注意事项

> 并行扫描可能重排结合顺序，因此浮点和不一定逐位一致。

