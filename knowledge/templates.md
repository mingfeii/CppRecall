---
id: templates
title: 函数模板
category: 现代 C++
standard: C++98
summary: 使用 template 与 typename 编写泛型函数。
tags: template,typename,generic,模板,泛型
related: classes,lambda
---

## 用法与原理

函数模板由编译器根据实参或显式模板参数实例化。

## 完整示例

```cpp
#include <iostream>
template <typename T>
T maximum(T a, T b) { return a < b ? b : a; }
int main() {
    std::cout << maximum(3, 7) << "\n";
    std::cout << maximum<double>(3, 7.5) << "\n";
}
```

## 输出示例

```text
7
7.5
```

## 注意事项

> 若参数推导得到不同类型，可能需要显式指定类型或重写模板签名。
