---
id: inheritance
title: 继承与虚函数
category: 面向对象
standard: C++11
summary: 通过 virtual、override 实现运行时多态。
tags: virtual,override,inheritance,polymorphism,继承,多态
related: classes,smart-pointers
---

## 用法与原理

基类虚函数通过基类引用或指针调用时按实际对象类型分派。override 让编译器检查重写关系。

## 完整示例

```cpp
#include <iostream>
struct Device {
    virtual int read() const { return 0; }
    virtual ~Device() = default;
};
struct Sensor : Device {
    int read() const override { return 42; }
};
int main() {
    Sensor s;
    const Device& d = s;
    std::cout << d.read() << "\n";
}
```

## 输出示例

```text
42
```

## 注意事项

> 通过基类指针删除派生类对象时，基类析构函数应为虚函数。
