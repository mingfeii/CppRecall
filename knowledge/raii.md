---
id: raii
title: RAII 与对象生命周期
category: 工程实践
standard: C++11
summary: 用构造与析构管理资源，避免手动清理。
tags: RAII,resource,lifetime,析构,资源管理
related: smart-pointers,classes
---

## 用法与原理

资源由对象拥有，资源释放放在析构路径；离开作用域或异常传播时，已构造的自动对象会析构。

## 完整示例

```cpp
#include <iostream>
#include <mutex>
int main() {
    std::mutex m;
    {
        std::lock_guard<std::mutex> guard(m);
        std::cout << "locked\n";
    }
    std::cout << "released\n";
}
```

## 输出示例

```text
locked
released
```

## 注意事项

> RAII 不只管理内存，也能管理文件和锁；拥有资源的类型需要正确设计复制和移动行为。
