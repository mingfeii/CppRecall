---
id: clamp
title: std::clamp 与饱和限制
category: 工程实践
standard: C++17
summary: 限制数值在上下界内，常用于图像分量和定点模型。
tags: clamp,saturation,饱和,限幅,图像
related: bit-operations,sort
---

## 用法与原理

std::clamp(v, lo, hi) 返回被限制到闭区间的值。可用于模拟像素限幅或定点结果的饱和。

## 完整示例

```cpp
#include <algorithm>
#include <iostream>
int main() {
    for (int x : {-12, 100, 280})
        std::cout << std::clamp(x, 0, 255) << " ";
    std::cout << "\n";
}
```

## 输出示例

```text
0 100 255
```

## 注意事项

> 要求 lo 不大于 hi。不要把返回的引用绑定到可能在完整表达式结束后销毁的临时值。
