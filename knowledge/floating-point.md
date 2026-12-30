---
id: floating-point
title: 浮点误差与近似比较
category: 数值计算
standard: C++11
summary: 浮点数只存储有限二进制精度，许多十进制小数无法准确表示。
tags: float, double, epsilon, relative tolerance, 浮点误差
related: numeric-limits,rounding,fixed-point
---

## 用法与原理

浮点数只存储有限二进制精度，许多十进制小数无法准确表示。比较运算结果常需结合绝对误差和相对误差。

## 速查

`abs(a-b) <= max(abs_tol, rel_tol*max(abs(a),abs(b)))`，针对有限值。

## 完整示例

```cpp
#include <algorithm>
#include <cmath>
#include <iostream>
bool near(double a,double b){
    return std::abs(a-b)<=std::max(1e-12,1e-9*std::max(std::abs(a),std::abs(b)));
}
int main(){
    std::cout<<std::boolalpha<<near(0.1+0.2,0.3);
}
```

## 输出示例

```text
true
```

## 注意事项

> 容差取决于问题尺度；NaN 和无穷需要额外策略，不要使用近似相等作为排序比较器。

