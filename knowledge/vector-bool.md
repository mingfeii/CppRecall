---
id: vector-bool
title: std::vector<bool> 特化
category: STL 容器
standard: C++11
summary: 理解位压缩代理类型和普通 vector 的差异。
tags: vector bool,proxy,位压缩,代理引用
related: vector,bitset
---

## 用法与原理

vector<bool> 是特殊表示，reference 可能是代理而非 bool&，并不提供普通连续 bool 数组语义。

## 速查

用 bool flag = flags[i] 获取独立值；std::bitset<N> 适合编译期固定大小位集合。

## 完整示例

```cpp
#include <iostream>
#include <vector>
int main() {
    std::vector<bool> flags{true,false};
    bool old=flags[0];
    flags[0]=false;
    std::cout << old << " " << flags[0] << "\n";
}
```

## 输出示例

```text
1 0
```

## 注意事项

> 不要假设 auto x = flags[i] 是独立 bool；代理可能绑定原存储并受容器失效影响。
