---
id: auto
title: auto 与 decltype
category: 现代 C++
standard: C++11
summary: 自动类型推导与保留表达式类型。
tags: auto,decltype,type deduction,类型推导
related: references,range-for
---

## 用法与原理

auto 按初始化表达式推导类型，普通 auto 丢弃顶层 const 和引用；decltype 按表达式规则得到类型。

## 完整示例

```cpp
#include <iostream>
int main() {
    int n = 5;
    auto copy = n;
    auto& alias = n;
    decltype(n) other = 9;
    alias = 7;
    std::cout << copy << " " << n << " " << other << "\n";
}
```

## 输出示例

```text
5 7 9
```

## 注意事项

> auto x = ref 会复制值；使用 auto& 才能绑定原对象。
