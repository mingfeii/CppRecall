---
id: nullptr
title: nullptr 与空指针
category: 现代 C++
standard: C++11
summary: 类型安全的空指针常量，避免 NULL 的重载歧义。
tags: nullptr,null,NULL,空指针,空引用
related: references,overload-default
---

## 用法与原理

nullptr 的类型是 std::nullptr_t，可转换到各种指针类型，不会像整数 0 那样优先匹配普通整数重载。

## 速查

int* p = nullptr; if (p != nullptr) {...}

## 完整示例

```cpp
#include <iostream>
void f(int) { std::cout << "int\n"; }
void f(const int*) { std::cout << "pointer\n"; }
int main() { f(0); f(nullptr); }
```

## 输出示例

```text
int
pointer
```

## 注意事项

> 空指针不指向对象，解引用是未定义行为；nullptr 不会自动检测悬垂指针。
