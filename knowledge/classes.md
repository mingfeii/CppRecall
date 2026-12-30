---
id: classes
title: class 与 struct
category: 面向对象
standard: C++98
summary: 封装成员变量、构造函数与成员函数。
tags: class,struct,constructor,构造函数,封装
related: const,inheritance,raii
---

## 用法与原理

class 默认成员访问权限是 private，struct 默认 public。构造函数初始化列表用于初始化成员。

## 完整示例

```cpp
#include <iostream>
class Counter {
    int value_;
public:
    explicit Counter(int n) : value_(n) {}
    void tick() { ++value_; }
    int value() const { return value_; }
};
int main() {
    Counter c(5);
    c.tick();
    std::cout << c.value() << "\n";
}
```

## 输出示例

```text
6
```

## 注意事项

> 成员实际初始化顺序由声明顺序决定，不由初始化列表书写顺序决定。
