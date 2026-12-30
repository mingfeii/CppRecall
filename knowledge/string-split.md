---
id: string-split
title: 字符串分割 split / getline
category: 字符串与 I/O
standard: C++11
summary: istringstream 配合 getline 可按单个分隔字符逐项读取，也可手动扫描分隔位置。
tags: split, getline, delimiter, 字符串分割, CSV
related: string,streams,string-parse
---

## 用法与原理

istringstream 配合 getline 可按单个分隔字符逐项读取，也可手动扫描分隔位置。适合简单配置行。

## 速查

`while(std::getline(stream,field,','))`；如需保留末尾空字段，需额外处理。

## 完整示例

```cpp
#include <iostream>
#include <sstream>
#include <string>
int main(){
    std::istringstream ss("1280,800,60");
    std::string field;
    while(std::getline(ss,field,',')) std::cout<<field<<' ';
}
```

## 输出示例

```text
1280 800 60
```

## 注意事项

> 该方法不是完整 CSV 解析器，不处理引号包裹的逗号、多行字段或转义。

