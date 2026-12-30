---
id: bounded-queue
title: 有界阻塞队列 Bounded Queue
category: 并发编程
standard: C++11
summary: 用 mutex 保护队列，两个条件变量分别表达非空和未满。
tags: bounded queue, FIFO, producer consumer, 生产者消费者
related: condition-variable,queue-stack,ring-buffer
---

## 用法与原理

用 mutex 保护队列，两个条件变量分别表达非空和未满。生产者满时等待，消费者空时等待，适合线程间传输。

## 速查

push 等待 size<capacity；pop 等待 !empty；更改状态后通知对侧。

## 完整示例

```cpp
#include <condition_variable>
#include <iostream>
#include <mutex>
#include <queue>
#include <thread>
int main(){
    std::queue<int> q; std::mutex m; std::condition_variable full,empty;
    std::thread producer([&]{
        for(int x:{10,20,30}){
            std::unique_lock<std::mutex> lock(m);
            full.wait(lock,[&]{return q.size()<2;});
            q.push(x); lock.unlock(); empty.notify_one();
        }
    });
    for(int i=0;i<3;++i){
        std::unique_lock<std::mutex> lock(m);
        empty.wait(lock,[&]{return !q.empty();});
        int x=q.front(); q.pop(); lock.unlock(); full.notify_one();
        std::cout<<x<<' ';
    }
    producer.join();
}
```

## 输出示例

```text
10 20 30
```

## 注意事项

> 例子固定传输次数；长期服务需加入关闭标志、唤醒全部等待者和生命周期管理。不是 CDC FIFO。

