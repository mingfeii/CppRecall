---
id: queue-stack
title: queue、stack 与 deque
category: STL 容器
standard: C++98
summary: FIFO、LIFO 与双端队列的典型接口。
tags: queue,stack,deque,FIFO,LIFO,队列,栈
related: bfs,vector
---

## 用法与原理

queue 从队尾 push、队首 pop；stack 从顶部 push/pop；deque 支持两端插入和删除。

## 完整示例

```cpp
#include <iostream>
#include <queue>
#include <stack>
#include <deque>
int main() {
    std::queue<int> q; q.push(1); q.push(2);
    std::stack<int> s; s.push(1); s.push(2);
    std::deque<int> d; d.push_front(3); d.push_back(4);
    std::cout << q.front() << " " << s.top() << " " << d.back() << "\n";
    q.pop(); s.pop();
}
```

## 输出示例

```text
1 2 4
```

## 注意事项

> 空容器上调用 front、top 或 pop 不安全；先检查 empty。pop 不返回元素。
