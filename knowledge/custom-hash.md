---
id: custom-hash
title: unordered_map 自定义哈希键
category: STL 容器
standard: C++11
summary: 为坐标、复合键定义哈希函数和相等判断。
tags: unordered_map,hash,custom hash,自定义哈希,坐标键
related: map,hash-table,tuple-pair
---

## 用法与原理

unordered_map 根据哈希与 KeyEqual 在桶中寻找键。相等键必须产生相同哈希值，不同键允许碰撞。

## 速查

std::unordered_map<Key,Value,Hash>；Hash::operator()(const Key&) const 返回 size_t。

## 完整示例

```cpp
#include <functional>
#include <iostream>
#include <unordered_map>
struct XY { int x,y; bool operator==(const XY& o) const { return x==o.x && y==o.y; } };
struct Hash { std::size_t operator()(const XY& p) const {
    return std::hash<int>{}(p.x) ^ (std::hash<int>{}(p.y) << 1);
} };
int main() {
    std::unordered_map<XY,int,Hash> depth;
    depth[XY{2,3}]=120;
    std::cout << depth.at(XY{2,3}) << "\n";
}
```

## 输出示例

```text
120
```

## 注意事项

> 不要用不稳定或随外部状态改变的哈希函数；不能修改已插入的键而破坏哈希不变量。
