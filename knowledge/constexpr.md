---
id: constexpr
title: constexpr、consteval 与 constinit
category: 现代 C++
standard: C++20
summary: 区分可常量求值、强制编译期求值与静态初始化。
tags: constexpr,consteval,constinit,编译期计算,常量
related: const,if-constexpr
---

## 用法与原理

constexpr 函数既可能编译期也可能运行期调用；consteval 函数的潜在求值调用必须产生常量表达式；constinit 要求静态或线程存储期变量常量初始化，不保证只读。

## 速查

constexpr int n = expression; consteval int f(int x); constinit int global = 0;

## 完整示例

```cpp
#include <iostream>
constexpr int square(int n) { return n*n; }
consteval int twice(int n) { return 2*n; }
constinit int counter = 3;
int main() {
    constexpr int n = twice(4);
    int x = counter++;
    std::cout << n << " " << square(x) << " " << counter << "\n";
}
```

## 输出示例

```text
8 9 4
```

## 注意事项

> constexpr 不意味着所有调用都在编译期。constinit 与 const 用途不同。
