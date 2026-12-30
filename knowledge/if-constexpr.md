---
id: if-constexpr
title: if constexpr
category: 现代 C++
standard: C++17
summary: 在模板中按编译期条件选择分支。
tags: if constexpr,type_traits,编译期分支,模板
related: templates,concepts
---

## 用法与原理

if constexpr 的条件需可在编译期求值。在模板实例化中，未选中的依赖分支不会被实例化。

## 完整示例

```cpp
#include <iostream>
#include <type_traits>
template<class T>
void describe(T value) {
    if constexpr (std::is_integral_v<T>)
        std::cout << "integer " << value << "\n";
    else
        std::cout << "other " << value << "\n";
}
int main() {
    describe(3);
    describe(2.5);
}
```

## 输出示例

```text
integer 3
other 2.5
```

## 注意事项

> 普通 if 仍要求分支在实例化后合法；非依赖的语法错误并不会因为 if constexpr 而消失。
