---
id: set
title: std::set 与 unordered_set
category: STL 容器
standard: C++11
summary: 去重、成员查找与有序集合。
tags: set,unordered_set,unique,去重,集合
related: map,sort
---

## 用法与原理

set 维护唯一且有序的键；unordered_set 维护唯一键并提供平均常数时间查找。

## 完整示例

```cpp
#include <iostream>
#include <set>
int main() {
    std::set<int> ids = {3, 1, 3, 2};
    for (int n : ids) std::cout << n << " ";
    std::cout << "\n" << ids.count(3) << "\n";
}
```

## 输出示例

```text
1 2 3
1
```

## 注意事项

> 集合中的键不能通过迭代器直接修改，必须删除后重新插入。
