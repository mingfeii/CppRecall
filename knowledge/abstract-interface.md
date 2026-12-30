---
id: abstract-interface
title: 抽象类与纯虚函数
category: 面向对象
standard: C++11
summary: 通过接口表达可替换设备和驱动实现。
tags: abstract class,pure virtual,interface,纯虚函数,抽象类
related: inheritance,composition
---

## 用法与原理

纯虚函数使用 = 0 声明，让基类抽象。派生类实现接口，通过基类引用或指针实现运行时多态。

## 速查

virtual int read() const = 0; virtual ~Interface() = default;

## 完整示例

```cpp
#include <iostream>
struct Reader {
    virtual int read() const = 0;
    virtual ~Reader() = default;
};
struct FakeSensor : Reader {
    int read() const override { return 1280; }
};
int main() {
    FakeSensor sensor;
    const Reader& reader = sensor;
    std::cout << reader.read() << "\n";
}
```

## 输出示例

```text
1280
```

## 注意事项

> 抽象类不能直接实例化；多态基类通常需要虚析构。构造或析构期间不要期待派生类虚函数分派。
