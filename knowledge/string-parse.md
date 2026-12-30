---
id: string-parse
title: 数字与字符串转换
category: 字符串与 I/O
standard: C++17
summary: 使用 stoi、to_string 与 from_chars 转换整数。
tags: stoi,stol,stod,to_string,from_chars,to_chars,字符串转数字
related: string,exceptions
---

## 用法与原理

stoi 支持异常及可选的结束位置；from_chars 直接操作字符范围，不分配、不抛异常且不忽略前导空格。

## 速查

std::stoi(s,&pos); std::from_chars(first,last,value,base); std::to_string(n);

## 完整示例

```cpp
#include <charconv>
#include <iostream>
#include <string>
int main() {
    std::string s = "1280";
    int width = 0;
    auto r = std::from_chars(s.data(), s.data()+s.size(), width);
    if (r.ec == std::errc{} && r.ptr == s.data()+s.size())
        std::cout << width << "\n";
}
```

## 输出示例

```text
1280
```

## 注意事项

> from_chars 必须同时检查 ec 与 ptr，以确认整个字符串有效；stoi 也可能只消费前缀。
