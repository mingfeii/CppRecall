---
id: object-slicing
title: 对象切片与多态引用
category: 面向对象
standard: C++11
summary: 识别派生对象按值传递给基类时的切片。
tags: object slicing,polymorphism,对象切片,多态,引用
related: inheritance,abstract-interface
---

## 用法与原理

将派生对象复制为独立基类对象时，仅复制基类部分。通过基类引用或指针传递，则保留实际动态类型。

## 速查

void inspect(const Base& b); std::unique_ptr<Base> p; 避免用 vector<Base> 保存多态派生实例。

## 完整示例

```cpp
#include <iostream>
struct Base {
    virtual int kind() const { return 0; }
    virtual ~Base() = default;
};
struct Derived : Base { int kind() const override { return 1; } };
int main() {
    Derived d;
    Base sliced = d;
    Base& ref = d;
    std::cout << sliced.kind() << " " << ref.kind() << "\n";
}
```

## 输出示例

```text
0 1
```

## 注意事项

> 不要试图从已经被切片的基类对象恢复原派生成员。
