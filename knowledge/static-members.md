---
id: static-members
title: 静态成员变量与静态成员函数
category: 面向对象
standard: C++17
summary: 类级别的共享状态和不依赖对象的成员函数。
tags: static member,inline static,静态成员,类变量
related: scope-static,classes
---

## 用法与原理

静态数据成员属于类级别而不是每个实例；静态成员函数没有 this。C++17 inline static 可直接在类内定义。

## 速查

inline static int count = 0; static int total() { return count; }

## 完整示例

```cpp
#include <iostream>
struct Counter {
    inline static int count = 0;
    Counter() { ++count; }
    static int total() { return count; }
};
int main() {
    Counter a, b;
    std::cout << Counter::total() << "\n";
}
```

## 输出示例

```text
2
```

## 注意事项

> 多个线程修改静态共享状态时需要同步；静态成员函数不能直接使用非静态成员。
