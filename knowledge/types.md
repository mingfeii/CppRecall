---
id: types
title: 基础类型与 sizeof
category: 语言基础
standard: C++11
summary: 整数、浮点、布尔和对象大小的基本查询。
tags: int,double,bool,char,sizeof,类型,位宽
related: fixed-width,casts
---

## 用法与原理

C++ 类型有不同值域和对象表示，sizeof 返回对象占用的字节数；一个字节的位数由 CHAR_BIT 给出。int 不保证恰好 32 位。

## 速查

使用 sizeof(T)、sizeof object 查询存储大小；使用 numeric_limits<T> 查询范围。

## 完整示例

```cpp
#include <iostream>
#include <climits>
#include <cstdint>
#include <limits>
int main() {
    std::uint16_t pixel = 65535;
    std::cout << sizeof(pixel) * CHAR_BIT << " "
              << std::numeric_limits<std::uint16_t>::max() << "\n";
}
```

## 输出示例

```text
16 65535
```

## 注意事项

> 不要把 long 或 int 在某个平台上的大小当成协议格式；固定宽度字段用 cstdint。
