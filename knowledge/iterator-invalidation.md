---
id: iterator-invalidation
title: 迭代器失效与安全删除
category: STL 容器
standard: C++11
summary: 理解容器修改时旧迭代器、指针和引用的有效性。
tags: iterator invalidation,erase,resize,reserve,迭代器失效,删除
related: vector,iterators,erase-remove
---

## 用法与原理

vector 扩容使所有迭代器与引用失效；未扩容的 insert 使插入点及之后失效，erase 使删除点及之后失效。list 删除仅使被删元素相关引用失效。

## 速查

遍历删除模式：if (condition) it = container.erase(it); else ++it;

## 完整示例

```cpp
#include <iostream>
#include <vector>
int main() {
    std::vector<int> a{1,2,3,4,5,6};
    for (auto it=a.begin(); it!=a.end();) {
        if (*it%2==0) it=a.erase(it); else ++it;
    }
    for (int x : a) std::cout << x << " ";
    std::cout << "\n";
}
```

## 输出示例

```text
1 3 5
```

## 注意事项

> 对于 unordered_map，rehash 使迭代器失效但不使现有元素的引用和指针失效；不要把不同容器规则混为一谈。
