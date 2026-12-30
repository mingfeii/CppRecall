---
id: list
title: std::list 双向链表
category: STL 容器
standard: C++11
summary: 通过双向迭代器在已知位置插入和删除。
tags: list,splice,双向链表,迭代器
related: linked-list,iterators,vector
---

## 用法与原理

list 提供双向链表接口，在已知迭代器时插入删除为 O(1)，查找第 n 个位置为 O(n)。splice 可转移节点而非复制值。

## 速查

insert(pos,value)、erase(pos)、push_front/back、sort、splice。

## 完整示例

```cpp
#include <list>
#include <iostream>
int main() {
    std::list<int> a{1,3}, b{2};
    auto pos = a.begin(); ++pos;
    a.splice(pos,b);
    for (int x : a) std::cout << x << " ";
    std::cout << "\n";
}
```

## 输出示例

```text
1 2 3
```

## 注意事项

> 没有 operator[]；std::sort 要求随机访问迭代器，list 应使用自身的 sort。
