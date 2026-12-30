---
id: cstring
title: C 字符串与字符缓冲区
category: 字符串与 I/O
standard: C++11
summary: 理解 NUL 结束字符、strlen、strcmp 和缓冲区大小。
tags: cstring,c string,strlen,strcmp,char array,字符串,字符缓冲
related: string,arrays,memcpy
---

## 用法与原理

C 字符串用 NUL 字符 '\0' 终止，strlen 统计终止符之前的长度。char 数组容量不等于字符串长度。

## 速查

char text[8] = "raw"; strlen(text)；strcmp(a,b) == 0 表示相等。

## 完整示例

```cpp
#include <cstring>
#include <iostream>
int main() {
    char name[8] = "raw";
    std::cout << std::strlen(name) << " " << sizeof(name) << " " << (std::strcmp(name,"raw")==0) << "\n";
}
```

## 输出示例

```text
3 8 1
```

## 注意事项

> 只有保证缓冲区存在终止符时才能调用 strlen/strcmp。不要用无边界 strcpy 复制未知长度文本。
