---
id: jthread
title: std::jthread 自动 join 与停止
category: 并发编程
standard: C++20
summary: jthread 析构时对仍可 join 的线程先请求停止再 join，任务可通过 stop_token 协作响应取消。
tags: jthread, stop_token, request_stop, 取消
related: thread,raii,atomic
---

## 用法与原理

jthread 析构时对仍可 join 的线程先请求停止再 join，任务可通过 stop_token 协作响应取消。

## 速查

`std::jthread t([](std::stop_token st){...})`；`t.request_stop()`。

## 完整示例

```cpp
#include <iostream>
#include <thread>
int main(){
    bool stopped=false;
    std::jthread t([&](std::stop_token token){
        while(!token.stop_requested()) std::this_thread::yield();
        stopped=true;
    });
    t.request_stop(); t.join();
    std::cout<<std::boolalpha<<stopped;
}
```

## 输出示例

```text
true
```

## 注意事项

> 停止请求不是强制杀线程；循环和阻塞操作必须设计为能响应停止。

