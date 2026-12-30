---
id: aliases
title: using 与 typedef 类型别名
category: 语言基础
standard: C++11
summary: 简化复杂类型以及泛型别名。
tags: using,typedef,type alias,类型别名
related: templates,vector
---

## 用法与原理

类型别名给已有类型提供另一个名字，不会创建新的独立类型。using 支持别名模板。

## 速查

using Pixel = std::uint16_t; template<class T> using Buffer = std::vector<T>;

## 完整示例

```cpp
#include <cstdint>
#include <iostream>
#include <vector>
using Pixel = std::uint16_t;
template<class T> using Buffer = std::vector<T>;
int main() {
    Buffer<Pixel> line{10, 20};
    std::cout << line.at(1) << "\n";
}
```

## 输出示例

```text
20
```

## 注意事项

> const 应用到指针别名时限定整个别名类型，而不是自动限定指向的对象。
