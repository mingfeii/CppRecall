---
id: casts
title: C++ 类型转换 cast
category: 语言基础
standard: C++98
summary: 区分 static_cast、dynamic_cast、const_cast 与 reinterpret_cast。
tags: static_cast,dynamic_cast,const_cast,reinterpret_cast,类型转换
related: types,inheritance,integer-promotion
---

## 用法与原理

static_cast 用于显式合法的值或类型转换；dynamic_cast 用于多态类型向下检查；const_cast 调整 cv 限定；reinterpret_cast 是低层解释转换。

## 速查

尤其常用 static_cast<int>(value)，多态向下转换 dynamic_cast<Derived*>(base) 失败返回空指针。

## 完整示例

```cpp
#include <iostream>
struct Base { virtual ~Base() {} };
struct Sensor : Base {};
int main() {
    double gain = 2.75;
    Sensor s;
    Base* b = &s;
    std::cout << static_cast<int>(gain) << " " << (dynamic_cast<Sensor*>(b) != 0) << "\n";
}
```

## 输出示例

```text
2 1
```

## 注意事项

> 转换不是范围检查；不要通过 const_cast 修改实际 const 对象，也不要用 reinterpret_cast 任意访问不兼容对象。
