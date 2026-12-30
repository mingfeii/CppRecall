---
id: variadic-templates
title: 变参模板与折叠表达式
category: 现代 C++
standard: C++17
summary: 用参数包处理任意数量参数。
tags: variadic template,parameter pack,fold expression,参数包,折叠表达式
related: templates,concepts
---

## 用法与原理

模板参数包 Ts... 对应零或多个类型，函数参数包 xs... 表示对应的实参。C++17 折叠表达式可将二元运算应用到整个参数包。

## 速查

template<class... Ts> auto sum(Ts... xs) { return (0 + ... + xs); }

## 完整示例

```cpp
#include <iostream>
template<class... Ts>
auto sum(Ts... values) { return (0 + ... + values); }
int main() {
    std::cout << sum() << " " << sum(1,2,3,4) << "\n";
}
```

## 输出示例

```text
0 10
```

## 注意事项

> 无初值的折叠表达式对空参数包仅在规定的运算符情况下合法；明确初值可支持空包。
