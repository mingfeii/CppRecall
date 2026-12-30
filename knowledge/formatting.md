---
id: formatting
title: 输出格式 iomanip
category: 字符串与 I/O
standard: C++11
summary: 整数进制、小数精度、宽度与填充。
tags: iomanip,hex,dec,setprecision,setw,setfill,fixed,格式化输出
related: streams,bit-operations
---

## 用法与原理

格式操纵器改变流的展现方式。std::setw 通常只作用于下一个格式化字段；hex、fixed、setfill 等状态会延续。

## 速查

std::hex << value; std::fixed << std::setprecision(2) << x; std::setw(4) << std::setfill('0') << n;

## 完整示例

```cpp
#include <iomanip>
#include <iostream>
int main() {
    std::cout << std::hex << std::setw(4) << std::setfill('0') << 42
              << " " << std::dec << std::fixed << std::setprecision(2) << 3.125 << "\n";
}
```

## 输出示例

```text
002a 3.12
```

## 注意事项

> 输出不同格式时记得恢复 dec 或其他状态；precision 的含义取决于浮点格式。
