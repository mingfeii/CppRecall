---
id: arrays
title: 数组与遍历
category: 语言基础
standard: C++98
summary: 内置数组的下标、长度与循环遍历。
tags: array,数组,for,下标
related: vector,std-array
---

## 用法与原理

内置数组具有固定长度；在数组对象所在作用域中可用 sizeof(a) / sizeof(a[0]) 得到元素数量。

## 完整示例

```cpp
#include <iostream>
int main() {
    int a[] = {2, 4, 6};
    for (unsigned i = 0; i < sizeof(a)/sizeof(a[0]); ++i)
        std::cout << a[i] << " ";
    std::cout << "\n";
}
```

## 输出示例

```text
2 4 6
```

## 注意事项

> 数组作为普通函数参数时通常退化为指针；下标越界是未定义行为。
