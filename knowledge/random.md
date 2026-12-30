---
id: random
title: 随机数 mt19937
category: 工程实践
standard: C++11
summary: 随机数引擎产生伪随机序列，分布负责将其映射到目标区间。
tags: random, mt19937, seed, distribution, 随机数, 仿真
related: types,vector
---

## 用法与原理

随机数引擎产生伪随机序列，分布负责将其映射到目标区间。固定 seed 可复现仿真输入。

## 速查

`std::mt19937 rng(seed)`；`std::uniform_int_distribution<int> dist(lo,hi)`；`dist(rng)`。

## 完整示例

```cpp
#include <iostream>
#include <random>
int main(){
    std::mt19937 rng(5489u);
    std::cout<<rng()<<' '<<rng();
}
```

## 输出示例

```text
3499211612 581869302
```

## 注意事项

> 不同标准库的分布实现不一定逐位相同；mt19937 不适用于密码学。示例输出引擎标准化序列。

