---
id: transform
title: std::transform 元素变换
category: STL 算法
standard: C++11
summary: 将输入区间逐项应用函数并写入输出区间，复杂度 O(n)。
tags: transform, map, 逐元素, 转换
related: lambda,vector,accumulate
---

## 用法与原理

将输入区间逐项应用函数并写入输出区间，复杂度 O(n)。双输入重载可以逐项合并两个数组。

## 速查

`transform(first, last, out, op)`；`transform(first, last, first2, out, op)`。

## 完整示例

```cpp
#include <algorithm>
#include <iostream>
#include <vector>
int main() {
    std::vector<int> a{1,2,3}, b(3);
    std::transform(a.begin(), a.end(), b.begin(), [](int x){return x*x;});
    for (int x : b) std::cout << x << ' ';
}
```

## 输出示例

```text
1 4 9
```

## 注意事项

> 输出区间必须足够大，或用 back_inserter；不要依赖调用顺序。

