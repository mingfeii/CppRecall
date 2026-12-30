---
id: structured-binding
title: 结构化绑定
category: 现代 C++
standard: C++17
summary: 将 pair、tuple 和聚合对象拆分为命名变量。
tags: structured binding,pair,tuple,结构化绑定
related: auto,map
---

## 用法与原理

auto [a, b] 绑定对象的成员；auto& [a, b] 可以绑定原对象。

## 完整示例

```cpp
#include <iostream>
#include <utility>
int main() {
    std::pair<int, int> xy{12, 34};
    auto& [x, y] = xy;
    x += 1;
    std::cout << xy.first << " " << y << "\n";
}
```

## 输出示例

```text
13 34
```

## 注意事项

> 不带引用的结构化绑定可能先复制对象。
