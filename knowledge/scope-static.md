---
id: scope-static
title: 作用域、生命周期与 static
category: 语言基础
standard: C++11
summary: 区别局部变量、静态局部变量和全局作用域。
tags: scope,static,lifetime,局部变量,静态变量,生命周期
related: references,raii
---

## 用法与原理

普通自动变量在作用域结束时销毁；函数静态局部变量只初始化一次并保持至程序结束。C++11 保证局部静态变量的初始化线程安全。

## 速查

静态局部变量仍具有局部名字作用域；静态存储期不等于每次调用都重置。

## 完整示例

```cpp
#include <iostream>
int next_id() {
    static int id = 0;
    return ++id;
}
int main() {
    std::cout << next_id() << " ";
    std::cout << next_id() << "\n";
}
```

## 输出示例

```text
1 2
```

## 注意事项

> 初始化线程安全不意味着后续读写自动线程安全；共享可变状态仍需要同步。
