---
id: future-async
title: std::async 与 future
category: 并发编程
standard: C++11
summary: async 返回 future，可以在调用 get 时取得结果或重新抛出任务异常。
tags: async, future, promise, 异步, 任务
related: thread,lambda,exceptions
---

## 用法与原理

async 返回 future，可以在调用 get 时取得结果或重新抛出任务异常。指定 launch::async 显式请求异步执行。

## 速查

`auto f=std::async(std::launch::async,fn)`；`f.get()`。

## 完整示例

```cpp
#include <future>
#include <iostream>
int main(){
    auto f=std::async(std::launch::async,[]{return 6*7;});
    std::cout<<f.get();
}
```

## 输出示例

```text
42
```

## 注意事项

> future 通常只能 get 一次；某些由 async 创建的 future 析构可能阻塞。

