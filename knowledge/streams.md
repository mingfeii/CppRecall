---
id: streams
title: iostream 与 stringstream
category: 字符串与 I/O
standard: C++11
summary: 流式输入输出、状态检查以及文本解析。
tags: iostream,cin,cout,stringstream,istringstream,ostringstream,流
related: string-parse,formatting
---

## 用法与原理

流通过 << 输出、>> 提取格式化数据，getline 读取一整行。字符串流便于从内存解析文本或生成格式化字符串。

## 速查

std::istringstream in(text); while (in >> x) {...} std::ostringstream out;

## 完整示例

```cpp
#include <iostream>
#include <sstream>
int main() {
    std::istringstream in("10 20 30");
    int n = 0, total = 0;
    while (in >> n) total += n;
    std::ostringstream out;
    out << "sum=" << total;
    std::cout << out.str() << "\n";
}
```

## 输出示例

```text
sum=60
```

## 注意事项

> 使用提取操作结果作为循环条件，不要用 while(!eof()) 读取；混用 >> 与 getline 要处理剩余换行。
