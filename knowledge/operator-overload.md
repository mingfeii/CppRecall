---
id: operator-overload
title: 运算符重载
category: 面向对象
standard: C++11
summary: 为自定义类型定义自然的算术和比较操作。
tags: operator overload,operator+,operator==,运算符重载
related: classes,operators
---

## 用法与原理

运算符重载为含有类或枚举操作数的表达式定义语义，通常保持与内置运算符相似的行为。

## 速查

Vec operator+(const Vec& a, const Vec& b); bool operator==(const T& rhs) const;

## 完整示例

```cpp
#include <iostream>
struct Vec {
    int x, y;
    Vec operator+(const Vec& other) const {
        return Vec{x + other.x, y + other.y};
    }
};
int main() {
    Vec a{1,2}, b{3,4};
    auto c = a + b;
    std::cout << c.x << " " << c.y << "\n";
}
```

## 输出示例

```text
4 6
```

## 注意事项

> 不能改变运算符优先级、结合性或参数数目；不要用 + 实现令人意外的破坏性操作。
