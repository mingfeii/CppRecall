---
id: rounding
title: 定点舍入 Round to Even
category: 数值计算
standard: C++11
summary: 舍入到最近整数、恰好一半时选择偶数，降低重复量化的系统性偏差。
tags: rounding, ties to even, 舍入, round, 定点
related: fixed-point,saturation
---

## 用法与原理

舍入到最近整数、恰好一半时选择偶数，降低重复量化的系统性偏差。对有符号整数可先用商和有符号余数，再根据余数和奇偶性校正。

## 速查

除数为正；若 |r|>d-|r| 或相等且 q 为奇数，则 q 沿原数符号方向加一。

## 完整示例

```cpp
#include <cstdint>
#include <iostream>
std::int64_t rne(std::int64_t x,std::int64_t d){
    auto q=x/d, r=x%d;
    auto a=r<0?-r:r;
    if(a>d-a || (a==d-a && q%2!=0)) q+=x<0?-1:1;
    return q;
}
int main(){
    for(int x:{5,7,-5,-7}) std::cout<<rne(x,2)<<' ';
}
```

## 输出示例

```text
2 4 -2 -4
```

## 注意事项

> 不要简单给负数加半个 LSB；不要用 2*r 判断而引入溢出。

