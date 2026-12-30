---
id: constructors
title: 构造函数、初始化列表与析构
category: 面向对象
standard: C++11
summary: 构造和销毁顺序，委托构造与成员初始化。
tags: constructor,destructor,initializer list,构造函数,析构函数
related: classes,raii
---

## 用法与原理

构造函数在对象生命周期开始时建立有效状态。成员按声明顺序初始化，析构按相反顺序。委托构造可复用其他构造函数。

## 速查

Class(int x) : value_(x) {}；Class() : Class(0) {}；~Class() = default;

## 完整示例

```cpp
#include <iostream>
class Sensor {
    const int id_;
public:
    Sensor() : Sensor(7) {}
    explicit Sensor(int id) : id_(id) {}
    int id() const { return id_; }
};
int main() {
    Sensor s;
    std::cout << s.id() << "\n";
}
```

## 输出示例

```text
7
```

## 注意事项

> 引用成员、const 成员必须正确初始化，不能在构造函数体内再赋值代替初始化。
