---
id: perfect-forwarding
title: 右值引用与完美转发
category: 现代 C++
standard: C++11
summary: 区分 T&& 转发引用与普通右值引用，保留值类别。
tags: forward,std::forward,forwarding reference,右值,完美转发
related: move,references,templates
---

## 用法与原理

当 T 是通过调用推导的模板类型参数时，T&& 常形成转发引用。std::forward<T> 按推导结果保留左值或右值语义。

## 速查

template<class T> void wrapper(T&& x) { target(std::forward<T>(x)); }

## 完整示例

```cpp
#include <iostream>
#include <utility>
void sink(int&) { std::cout << "lvalue\n"; }
void sink(int&&) { std::cout << "rvalue\n"; }
template<class T> void relay(T&& x) { sink(std::forward<T>(x)); }
int main() { int n = 7; relay(n); relay(9); }
```

## 输出示例

```text
lvalue
rvalue
```

## 注意事项

> 命名的右值引用变量本身是左值表达式；不要用 std::move 替代所有转发，否则可能意外移动调用者的左值。
