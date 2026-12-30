---
id: linked-list
title: 单向链表与 std::forward_list
category: 数据结构
standard: C++11
summary: 通过 next 指针串联节点，理解插入、删除和遍历。
tags: linked list,forward_list,链表,next,单向链表
related: vector,queue-stack
---

## 用法与原理

链表节点不要求连续存储。已知前驱时，插入或删除只需要更新链接；按位置查找需要 O(n)。std::forward_list 提供 insert_after 和 erase_after。

## 完整示例

```cpp
#include <forward_list>
#include <iostream>
int main() {
    std::forward_list<int> list = {2, 4, 6};
    auto prev = list.begin();
    list.insert_after(prev, 9);
    list.erase_after(prev);
    for (int x : list) std::cout << x << " ";
    std::cout << "\n";
}
```

## 输出示例

```text
2 4 6
```

## 注意事项

> 不要使用已删除节点的迭代器。forward_list 没有随机访问和 size() 成员。
