---
id: memory-allocation
title: new / delete 动态内存
category: 语言基础
standard: C++11
summary: new 分配并构造对象，delete 析构并释放对象。
tags: new, delete, heap, 堆, 动态分配, 内存泄漏
related: pointers,smart-pointers,raii
---

## 用法与原理

new 分配并构造对象，delete 析构并释放对象。数组形式必须使用 new[] 和 delete[] 配对。现代 C++ 优先用容器和 RAII 管理资源。

## 速查

`int* p=new int(7); delete p;`；`new T[n]` 对应 `delete[]`。

## 完整示例

```cpp
#include <iostream>
int main(){
    int* p=new int[3]{2,4,6};
    std::cout<<p[0]+p[1]+p[2];
    delete[] p;
}
```

## 输出示例

```text
12
```

## 注意事项

> 禁止重复释放、混用 malloc/free 和 new/delete；异常路径同样需要释放资源。

