---
id: string
title: std::string 常用操作
category: 字符串与 I/O
standard: C++11
summary: 构造、拼接、查找、截取和修改字符串。
tags: string,substr,find,append,replace,字符串
related: string-view,string-parse
---

## 用法与原理

string 拥有字符序列，支持动态修改。find 返回位置或 npos，substr(pos,count) 截取子串。

## 速查

| 操作 | 示例 |
| --- | --- |
| 查询长度 | `s.size()`、`s.empty()` |
| 拼接 | `s += str`、`s.append(str)` |
| 查找 | `s.find("abc")`、`s.rfind('.')` |
| 截取 | `s.substr(pos,count)` |
| 修改 | `s.erase(pos,count)`、`s.insert(pos,str)` |
| 替换 | `s.replace(pos,count,str)` |
| C API | `s.c_str()` |

对于 UTF-8，size() 统计 char 单元数（通常是字节数），不是 Unicode 字符数；不能直接按字节位置截断任意中文字符串。

## 完整示例

```cpp
#include <iostream>
#include <string>
int main() {
    std::string path = "frame.raw";
    auto pos = path.rfind('.');
    if (pos != std::string::npos) path.replace(pos, 4, ".bin");
    std::cout << path << " " << path.size() << "\n";
}
```

## 输出示例

```text
frame.bin 9
```

## 注意事项

> find 失败返回 npos；不要把 npos 当有效下标。c_str() 指针可能在修改或析构后失效。
