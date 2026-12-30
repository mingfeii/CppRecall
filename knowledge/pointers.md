---
id: pointers
title: 裸指针、取地址与解引用
category: 语言基础
standard: C++11
summary: 指针保存对象地址，&x 获取地址，*p 访问目标，p 可以改为指向其他对象或置空。
tags: pointer, address, dereference, 指针, 裸指针, 内存
related: references,nullptr,arrays
---

## 用法与原理

指针保存对象地址，&x 获取地址，*p 访问目标，p 可以改为指向其他对象或置空。数组中的指针运算以元素为单位。

## 速查

`int* p=&x`；`*p=5`；`p=nullptr`；`const int*` 指向只读视图，`int* const` 指针本身不可改。

## 完整示例

```cpp
#include <iostream>
int main(){
    int x=10,y=20;
    int* p=&x; *p=15;
    p=&y; *p+=2;
    std::cout<<x<<' '<<y;
}
```

## 输出示例

```text
15 22
```

## 注意事项

> 不可解引用空指针、悬垂指针或数组尾后指针；裸指针默认不表达所有权。

