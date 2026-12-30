---
id: references
title: 引用与指针
category: 语言基础
standard: C++98
summary: 区别引用、指针、解引用与地址获取。
tags: reference,pointer,引用,指针,&,*
related: const,smart-pointers
---

## 用法与原理

引用是已有对象的别名；指针保存地址，可以重新指向其他对象。

## 完整示例

```cpp
#include <iostream>
int main() {
    int value = 10;
    int& ref = value;
    int* ptr = &value;
    ref += 2;
    *ptr += 3;
    std::cout << value << "\n";
}
```

## 输出示例

```text
15
```

## 注意事项

> 引用必须初始化；不要返回局部变量的引用或指针。
