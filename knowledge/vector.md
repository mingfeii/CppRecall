---
id: vector
title: std::vector
category: STL 容器
standard: C++11
summary: 动态连续数组：添加、访问、遍历与预分配。
tags: vector,push_back,emplace_back,reserve,resize,动态数组
related: std-array,range-for,sort
---

## 用法与原理

vector 在连续内存中存储元素，支持随机访问。push_back 追加元素；reserve 预留容量而不改变 size；resize 改变元素数量。

## 常用 API 速查

| 操作 | 用法 | 复杂度 |
| --- | --- | --- |
| 随机访问 | `v[i]` / `v.at(i)` | O(1) |
| 尾部追加 | `v.push_back(x)` / `v.emplace_back(args...)` | 摊还 O(1) |
| 删除最后一个 | `v.pop_back()` | O(1)，必须非空 |
| 中间插入、删除 | `v.insert(it,x)` / `v.erase(it)` | O(n) |
| 连续内存 | `v.data()` | O(1) |
| 容量 | `v.size()` / `v.capacity()` | O(1) |
| 预留、调整 | `v.reserve(n)` / `v.resize(n)` | 可能 O(n) |

reserve 之后仍不能访问 size 以外的元素。给外部 SDK 传递连续缓冲时，通常用 data() 和 size() 计算有效字节数，而不是 capacity()。

## 完整示例

```cpp
#include <iostream>
#include <vector>
int main() {
    std::vector<int> values = {10, 20, 30};
    values.reserve(8);
    values.push_back(40);
    for (int x : values) std::cout << x << " ";
    std::cout << "\nsize = " << values.size() << "\n";
}
```

## 输出示例

```text
10 20 30 40
size = 4
```

## 注意事项

> 扩容会使全部迭代器、指针及引用失效；at() 越界抛出异常，operator[] 不检查边界。
