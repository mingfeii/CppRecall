---
id: atomic
title: std::atomic 原子操作
category: 并发编程
standard: C++11
summary: 原子对象提供不可分割的读写和读改写操作，多个线程可以安全修改同一个原子计数器。
tags: atomic, fetch_add, 原子, counter, 计数器
related: thread,mutex,memory-order
---

## 用法与原理

原子对象提供不可分割的读写和读改写操作，多个线程可以安全修改同一个原子计数器。

## 速查

`std::atomic<int> n{0}`；`n.fetch_add(1)`；`n.load()`；默认 seq_cst。

## 完整示例

```cpp
#include <atomic>
#include <iostream>
#include <thread>
int main(){
    std::atomic<int> n{0};
    auto run=[&]{for(int i=0;i<1000;++i) n.fetch_add(1);};
    std::thread a(run),b(run);
    a.join(); b.join(); std::cout<<n.load();
}
```

## 输出示例

```text
2000
```

## 注意事项

> 原子变量不会自动保护其他普通变量或跨多个操作的复合不变量。

