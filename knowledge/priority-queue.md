---
id: priority-queue
title: 优先队列与堆
category: 数据结构
standard: C++11
summary: 使用 priority_queue 实现最大堆和最小堆接口。
tags: priority_queue,heap,堆,优先队列,top
related: queue-stack,sort
---

## 用法与原理

priority_queue 默认最大元素在 top；std::greater 可构造最小堆。插入和弹出通常 O(log n)，查看堆顶 O(1)。

## 完整示例

```cpp
#include <functional>
#include <iostream>
#include <queue>
#include <vector>
int main() {
    std::priority_queue<int, std::vector<int>, std::greater<int>> heap;
    heap.push(7); heap.push(2); heap.push(5);
    while (!heap.empty()) {
        std::cout << heap.top() << " ";
        heap.pop();
    }
    std::cout << "\n";
}
```

## 输出示例

```text
2 5 7
```

## 注意事项

> 不可用普通迭代器按顺序遍历 priority_queue；pop 不返回元素。
