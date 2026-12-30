---
id: functions
title: 函数与参数传递
category: 语言基础
standard: C++98
summary: 按值、按引用、按 const 引用传递参数。
tags: function,参数,pass by value,pass by reference
related: references,const
---

## 用法与原理

按值传递得到参数副本，引用传递可以操作调用者对象；只读大对象优先考虑 const 引用。

## 完整示例

```cpp
#include <iostream>
void add(int& n, int amount) { n += amount; }
int square(int x) { return x * x; }
int main() {
    int n = 3;
    add(n, 2);
    std::cout << square(n) << "\n";
}
```

## 输出示例

```text
25
```

## 注意事项

> 不要返回对局部变量的引用；基础标量通常直接按值传递。
