---
id: regex
title: std::regex 正则匹配
category: 字符串与 I/O
standard: C++11
summary: regex_match 检查整个输入是否匹配，regex_search 查找其中一个匹配片段。
tags: regex, regex_search, 正则, pattern
related: string,string-parse,string-split
---

## 用法与原理

regex_match 检查整个输入是否匹配，regex_search 查找其中一个匹配片段。smatch 保存捕获组。

## 速查

`std::regex re(R"(pattern)")`；`regex_search(s,m,re)`；`m[1].str()`。

## 完整示例

```cpp
#include <iostream>
#include <regex>
#include <string>
int main(){
    std::string s="width=1280";
    std::smatch m;
    if(std::regex_match(s,m,std::regex(R"((\w+)=(\d+))")))
        std::cout<<m[1]<<' '<<m[2];
}
```

## 输出示例

```text
width 1280
```

## 注意事项

> 正则并非万能解析器；复杂模式可能很慢，简单分隔优先字符串操作。

