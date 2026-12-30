---
id: string-view
title: std::string_view
category: 现代 C++
standard: C++17
summary: 无复制地引用字符串或字符串子区间。
tags: string_view,substr,字符串视图,零拷贝
related: references,move
---

## 用法与原理

string_view 记录指向字符序列的指针和长度，不拥有数据，适合只读参数、分词与切片。

## 完整示例

```cpp
#include <iostream>
#include <string>
#include <string_view>
int main() {
    std::string path = "raw/depth.bin";
    std::string_view view(path);
    auto name = view.substr(view.find('/') + 1);
    std::cout << name << "\n";
}
```

## 输出示例

```text
depth.bin
```

## 注意事项

> 不要返回引用局部 string 的 string_view；data() 也不保证视图末尾有 NUL 结束符。
