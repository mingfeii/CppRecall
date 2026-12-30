---
id: header-files
title: 头文件、声明与定义
category: 语言基础
standard: C++11
summary: 区分声明、定义、链接与 include guard。
tags: header,definition,declaration,extern,inline,ODR,头文件,链接
related: namespaces,preprocessor,functions
---

## 用法与原理

声明提供名字与类型，定义提供函数体或对象存储。头文件常放声明、模板、inline 定义；普通非 inline 函数定义放 .cpp。

## 速查

头文件使用 #ifndef MY_HEADER_H / #define / #endif。extern int counter; 是声明，int counter = 0; 是定义。

## 完整示例

```cpp
#include <iostream>
// In a header: declare.
int square(int);
// In exactly one .cpp: define.
int square(int x) { return x * x; }
int main() { std::cout << square(6) << "\n"; }
```

## 输出示例

```text
36
```

## 注意事项

> 头文件保护只避免同一翻译单元重复包含，不能解决跨翻译单元的重复普通定义。
