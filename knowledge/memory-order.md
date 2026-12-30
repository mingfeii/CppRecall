---
id: memory-order
title: 原子内存序 acquire / release
category: 并发编程
standard: C++11
summary: 发布者先写普通数据，再 release-store 标志；读者 acquire-load 读到该 release 值后，访问先前写入的数据具有同步保证。
tags: memory order, acquire, release, relaxed, happens before
related: atomic,thread,mutex
---

## 用法与原理

发布者先写普通数据，再 release-store 标志；读者 acquire-load 读到该 release 值后，访问先前写入的数据具有同步保证。

## 速查

`flag.store(true,std::memory_order_release)`；`flag.load(std::memory_order_acquire)`。

## 完整示例

```cpp
#include <atomic>
#include <iostream>
#include <thread>
int main(){
    int data=0; std::atomic<bool> ready{false};
    std::thread producer([&]{data=42; ready.store(true,std::memory_order_release);});
    while(!ready.load(std::memory_order_acquire)) std::this_thread::yield();
    std::cout<<data; producer.join();
}
```

## 输出示例

```text
42
```

## 注意事项

> relaxed 只保证原子操作自身；本例是一次发布，不能直接扩展为一般多次握手。

