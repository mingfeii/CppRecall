---
id: mutex
title: std::mutex 与 lock_guard
category: 并发编程
standard: C++11
summary: 互斥锁让同一时刻至多一个线程进入临界区。
tags: mutex, lock_guard, RAII, 互斥锁, race
related: thread,raii,condition-variable
---

## 用法与原理

互斥锁让同一时刻至多一个线程进入临界区。lock_guard 在作用域结束时释放锁，避免漏解锁。

## 速查

`std::lock_guard<std::mutex> lock(m)`；需要主动解锁用 unique_lock。

## 完整示例

```cpp
#include <iostream>
#include <mutex>
#include <thread>
int main(){
    int count=0; std::mutex m;
    auto work=[&]{for(int i=0;i<1000;++i){std::lock_guard<std::mutex> lock(m); ++count;}};
    std::thread a(work),b(work);
    a.join(); b.join(); std::cout<<count;
}
```

## 输出示例

```text
2000
```

## 注意事项

> 所有访问共享可变状态的线程都应使用一致的同步规则；避免持锁执行耗时 I/O。

