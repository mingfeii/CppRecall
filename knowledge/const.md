---
id: const
title: const 与 const 指针
category: 语言基础
standard: C++98
summary: 区分只读对象、指向 const 的指针与常量指针。
tags: const,只读,常量指针,const pointer
related: references,classes
---

## 用法与原理

const int* 表示不能通过该指针修改对象；int* const 表示指针本身不能重新绑定。

## 完整示例

```cpp
#include <iostream>
int main() {
    int x = 4, y = 8;
    const int* p = &x;
    p = &y;
    int* const q = &x;
    *q = 6;
    std::cout << *p << " " << x << "\n";
}
```

## 输出示例

```text
8 6
```

## 注意事项

> const 引用不能延长所有情况下的对象生命周期；不要通过 const_cast 修改实际 const 对象。
