---
id: deque
title: std::deque 双端队列
category: STL 容器
standard: C++11
summary: 支持两端快速增删与随机访问的分段容器。
tags: deque,push_front,push_back,pop_front,双端队列
related: queue-stack,vector,iterators
---

## 用法与原理

deque 支持常数时间随机访问及两端插入、删除；并不保证元素位于一块连续内存。

## 速查

push_front/push_back、front/back、at/operator[]、pop_front/pop_back。

## 完整示例

```cpp
#include <deque>
#include <iostream>
int main() {
    std::deque<int> d{2,3};
    d.push_front(1); d.push_back(4); d.pop_front();
    std::cout << d.front() << " " << d.back() << " " << d[1] << "\n";
}
```

## 输出示例

```text
2 4 3
```

## 注意事项

> 不要将 deque 当连续数组传给底层 C API；中间插入删除及迭代器失效规则与 vector 不同。
