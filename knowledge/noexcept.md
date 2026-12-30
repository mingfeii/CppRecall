---
id: noexcept
title: noexcept 异常保证
category: 现代 C++
standard: C++11
summary: noexcept 声明函数不允许异常逃出，常用于析构与不抛异常的移动操作。
tags: noexcept, move constructor, 异常, 移动构造
related: exceptions,move,rule-of-zero
---

## 用法与原理

noexcept 声明函数不允许异常逃出，常用于析构与不抛异常的移动操作。noexcept(expr) 还可以查询表达式是否可能抛出。

## 速查

`void f() noexcept`；`static_assert(noexcept(f()),"...")`；模板可条件声明。

## 完整示例

```cpp
#include <iostream>
int add(int a,int b) noexcept{return a+b;}
int main(){
    static_assert(noexcept(add(1,2)),"must not throw");
    std::cout<<add(1,2);
}
```

## 输出示例

```text
3
```

## 注意事项

> 实际抛出并逃离 noexcept 函数会调用 terminate；不要用它掩盖可能失败的操作。

