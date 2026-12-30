---
id: condition-variable
title: 条件变量 condition_variable
category: 并发编程
standard: C++11
summary: 条件变量让线程在条件不满足时释放互斥锁并休眠，通知或虚假唤醒后重新获取锁检查条件。
tags: condition_variable, wait, notify, producer consumer
related: thread,mutex,bounded-queue
---

## 用法与原理

条件变量让线程在条件不满足时释放互斥锁并休眠，通知或虚假唤醒后重新获取锁检查条件。

## 速查

`cv.wait(lock,[&]{return ready;})`；修改共享状态后 `cv.notify_one()`。

## 完整示例

```cpp
#include <condition_variable>
#include <iostream>
#include <mutex>
#include <thread>
int main(){
    std::mutex m; std::condition_variable cv; bool ready=false; int value=0;
    std::thread worker([&]{std::unique_lock<std::mutex> lock(m); cv.wait(lock,[&]{return ready;}); std::cout<<value;});
    {std::lock_guard<std::mutex> lock(m); value=7; ready=true;}
    cv.notify_one(); worker.join();
}
```

## 输出示例

```text
7
```

## 注意事项

> 谓词对应的状态必须受同一锁保护；不要把通知本身当成持久状态。

