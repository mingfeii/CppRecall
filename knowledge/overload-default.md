---
id: overload-default
title: 函数重载与默认参数
category: 语言基础
standard: C++98
summary: 根据参数类型、数量选择函数重载。
tags: overload,default argument,函数重载,默认参数
related: functions,templates
---

## 用法与原理

函数重载可具有相同名称、不同参数列表。默认参数用于省略尾部实参，不会生成新的重载。

## 速查

int f(int); double f(double); int add(int x, int y = 1);

## 完整示例

```cpp
#include <iostream>
int add(int a, int b = 1) { return a + b; }
double add(double a, double b) { return a + b; }
int main() {
    std::cout << add(3) << " " << add(1.5, 2.0) << "\n";
}
```

## 输出示例

```text
4 3.5
```

## 注意事项

> 不能仅根据返回类型重载；默认参数需要避免与其他重载形成二义性。
