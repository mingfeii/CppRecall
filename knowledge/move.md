---
id: move
title: 移动语义与 std::move
category: 现代 C++
standard: C++11
summary: 理解右值引用与资源移动。
tags: move,rvalue,右值引用,移动语义,&&
related: smart-pointers,vector
---

## 用法与原理

std::move 本身只是类型转换，使对象可被移动操作选中；真正资源转移由移动构造/赋值实现。

## 完整示例

```cpp
#include <iostream>
#include <string>
#include <utility>
int main() {
    std::string source = "sensor";
    std::string target = std::move(source);
    source = "new";
    std::cout << target << " " << source << "\n";
}
```

## 输出示例

```text
sensor new
```

## 注意事项

> 被移动后的标准库对象通常处于有效但未指定状态，仍可赋值或析构，不应假设它为空。
