---
id: designated-init
title: 聚合类型与指定成员初始化
category: 现代 C++
standard: C++20
summary: 使用字段名初始化参数结构体，提高配置代码可读性。
tags: designated initializer,aggregate,聚合初始化,指定初始化,配置
related: initialization,classes
---

## 用法与原理

聚合类满足标准规定的构造函数、访问控制等限制时可直接用成员初始化。C++20 指定初始化允许写 .field = value。

## 速查

Config c{.width = 1280, .height = 800};

## 完整示例

```cpp
#include <iostream>
struct Config { int width; int height; int lanes = 2; };
int main() {
    Config c{.width=1280, .height=800};
    std::cout << c.width << " " << c.height << " " << c.lanes << "\n";
}
```

## 输出示例

```text
1280 800 2
```

## 注意事项

> 成员指定顺序必须符合声明顺序；不可混合普通位置初始化与指定初始化。
