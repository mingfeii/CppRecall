---
id: numeric-limits
title: std::numeric_limits 数值范围
category: 数值计算
standard: C++11
summary: numeric_limits 提供类型的范围、精度及其他性质。
tags: numeric_limits, max, lowest, epsilon, 位宽
related: types,fixed-width,saturation
---

## 用法与原理

numeric_limits 提供类型的范围、精度及其他性质。浮点 min 是最小正正规值，lowest 才是最小有限值。

## 速查

`numeric_limits<T>::max()`、`lowest()`、`digits`、`epsilon()`。

## 完整示例

```cpp
#include <cstdint>
#include <iostream>
#include <limits>
int main(){
    using L=std::numeric_limits<std::int16_t>;
    std::cout<<L::lowest()<<' '<<L::max()<<' '<<L::digits;
}
```

## 输出示例

```text
-32768 32767 15
```

## 注意事项

> 浮点 epsilon 是 1 附近的间隔，不是任意数值的统一误差阈值。

