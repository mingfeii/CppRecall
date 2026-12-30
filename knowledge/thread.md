---
id: thread
title: std::thread 线程创建与 join
category: 并发编程
standard: C++11
summary: std::thread 启动函数并发执行。
tags: thread, join, detach, 线程, 并发
related: lambda,raii,mutex
---

## 用法与原理

std::thread 启动函数并发执行。join 等待线程退出并与结束同步；线程对象析构前必须不再 joinable。

## 速查

`std::thread t(fn,args...)`；`t.join()`；引用参数使用 `std::ref`。

## 完整示例

```cpp
#include <iostream>
#include <thread>
int main(){
    int value=0;
    std::thread t([&]{value=42;});
    t.join();
    std::cout<<value;
}
```

## 输出示例

```text
42
```

## 注意事项

> 不要 detach 捕获局部变量的任务；joinable 线程析构会 terminate。

