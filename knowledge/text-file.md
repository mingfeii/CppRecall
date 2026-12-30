---
id: text-file
title: 文本文件读取与写入
category: 字符串与 I/O
standard: C++11
summary: 逐行读取文本配置、日志及测试向量。
tags: fstream,ifstream,ofstream,getline,文件,文本
related: binary-io,streams,raii
---

## 用法与原理

ifstream/ ofstream 使用 RAII 管理文件，getline 读取到换行分隔符。打开和每次必要读写都应检查流状态。

## 速查

if (std::ifstream in{path}; in) 是 C++17 写法；C++11 可先声明再 if(in)。

## 完整示例

```cpp
#include <fstream>
#include <iostream>
#include <string>
int main() {
    { std::ofstream out("vectors.txt"); if (!(out << "1\n2\n3\n")) return 1; }
    std::ifstream in("vectors.txt");
    if (!in) return 1;
    std::string line;
    int count = 0;
    while (std::getline(in,line)) ++count;
    std::cout << count << "\n";
}
```

## 输出示例

```text
3
```

## 注意事项

> 不要把 eof 当成读取成功的标志；文本模式可能转换换行，不用于需要字节精确的 RAW 数据。
