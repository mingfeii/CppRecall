---
id: lifetime
title: 对象生命周期与悬垂引用
category: 语言基础
standard: C++11
summary: 局部自动对象在作用域结束时销毁，指针或引用本身仍存在并不意味着其目标继续存在。
tags: lifetime, dangling, 生命周期, 悬垂引用, 局部变量
related: pointers,references,raii
---

## 用法与原理

局部自动对象在作用域结束时销毁，指针或引用本身仍存在并不意味着其目标继续存在。返回值可拥有自己的对象，而返回局部对象的引用不安全。

## 速查

返回 `std::string` 值；借用已有对象时由调用者确保其生命周期覆盖访问。

## 完整示例

```cpp
#include <iostream>
#include <string>
std::string make_name(){
    std::string name="frame";
    return name;
}
int main(){
    auto name=make_name();
    std::cout<<name;
}
```

## 输出示例

```text
frame
```

## 注意事项

> string_view、span、迭代器、lambda 引用捕获都可能悬垂；延长临时对象寿命有具体规则，不能一概而论。

