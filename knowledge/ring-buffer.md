---
id: ring-buffer
title: 环形缓冲区（Ring Buffer）
category: 数据结构
standard: C++11
summary: 用固定数组和读写下标实现简单 FIFO。
tags: ring buffer,FIFO,环形缓冲,读写指针,队列
related: std-array,queue-stack
---

## 用法与原理

固定容量数组配合 head、tail 和 count 管理读写位置，指针到达末尾后取模回绕。

## 完整示例

```cpp
#include <array>
#include <iostream>
class Fifo {
    std::array<int, 4> data{};
    unsigned head = 0, tail = 0, count = 0;
public:
    bool push(int x) {
        if (count == data.size()) return false;
        data[tail] = x;
        tail = (tail + 1) % data.size();
        ++count;
        return true;
    }
    bool pop(int& x) {
        if (count == 0) return false;
        x = data[head];
        head = (head + 1) % data.size();
        --count;
        return true;
    }
};
int main() {
    Fifo q;
    q.push(10); q.push(20);
    int x;
    while (q.pop(x)) std::cout << x << " ";
    std::cout << "\n";
}
```

## 输出示例

```text
10 20
```

## 注意事项

> 此示例仅支持单线程，不是并发队列或跨时钟域 FIFO；满时拒绝写入，空时拒绝读取。
