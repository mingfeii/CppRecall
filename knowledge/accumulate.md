---
id: accumulate
title: std::accumulate
category: STL 算法
standard: C++11
summary: 求和、累积与初始值类型控制。
tags: accumulate,numeric,累加,求和,reduce
related: vector,lambda
---

## 用法与原理

accumulate 从初始值开始依次合并元素；结果类型由初始值类型决定。

## 完整示例

```cpp
#include <iostream>
#include <numeric>
#include <vector>
int main() {
    std::vector<int> values = {10, 20, 30};
    long long sum = std::accumulate(values.begin(), values.end(), 0LL);
    std::cout << sum << "\n";
}
```

## 输出示例

```text
60
```

## 注意事项

> 避免用 int 初始值累加可能溢出的长整数或小数；可使用 0LL 或 0.0。
