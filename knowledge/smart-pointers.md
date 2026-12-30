---
id: smart-pointers
title: 智能指针与所有权
category: 现代 C++
standard: C++14
summary: unique_ptr、shared_ptr 与 weak_ptr 的使用场景。
tags: unique_ptr,shared_ptr,weak_ptr,make_unique,智能指针,所有权
related: raii,references,move
---

## 用法与原理

unique_ptr 表达独占所有权；shared_ptr 表达共享所有权；weak_ptr 观察共享对象而不增加强引用计数。

## 所有权速查

| 需求 | 类型或操作 |
| --- | --- |
| 默认拥有一个动态对象 | `std::unique_ptr<T>` |
| 转移独占所有权 | `std::move(p)` |
| 多方共同拥有 | `std::shared_ptr<T>` |
| 不延长共享对象寿命 | `std::weak_ptr<T>` |
| 获取临时强引用 | `weak.lock()` |
| 借用而非拥有 | `T&` / `T*` |

get() 返回借用的裸指针，不转移所有权；release() 仅用于 unique_ptr，放弃所有权且不销毁对象；reset() 释放当前拥有的对象（shared_ptr 则减少引用计数）。优先选择清晰的单一所有者。

## 完整示例

```cpp
#include <iostream>
#include <memory>
int main() {
    auto p = std::make_unique<int>(42);
    auto q = std::move(p);
    auto shared = std::make_shared<int>(7);
    std::weak_ptr<int> weak = shared;
    if (auto locked = weak.lock())
        std::cout << *q << " " << *locked << "\n";
}
```

## 输出示例

```text
42 7
```

## 注意事项

> 不要为同一裸指针创建独立的多个 shared_ptr；有循环引用时考虑 weak_ptr。make_unique 自 C++14 起可用。
