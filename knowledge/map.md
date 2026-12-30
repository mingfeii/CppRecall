---
id: map
title: std::map 与 unordered_map
category: STL 容器
standard: C++11
summary: 有序键值映射与基于哈希的键值查找。
tags: map,unordered_map,哈希,字典,键值
related: structured-binding,set
---

## 用法与原理

map 按键排序，查找 O(log n)；unordered_map 平均 O(1)，最坏 O(n)，没有排序保证。

## 常用 API 速查

| 操作 | 用法 | 注意 |
| --- | --- | --- |
| 查询 | `m.find(key)` | 缺失返回 end，不插入 |
| 存在性 | `m.count(key)` | C++20 可用 contains |
| 读取 | `m.at(key)` | 不存在时抛出异常 |
| 插入或读取 | `m[key]` | 缺失键会插入默认值 |
| 插入 | `m.emplace(key,value)` | 重复键不覆盖 |
| 删除 | `m.erase(key)` | 返回删除数量 |
| 范围查找 | `m.lower_bound(key)` | 仅有序 map |

需要确定的键顺序或范围查询用 map；仅需按键快速查找且不关心顺序时考虑 unordered_map。后者扩容 rehash 会使迭代器失效。

## 完整示例

```cpp
#include <iostream>
#include <map>
#include <unordered_map>
int main() {
    std::map<int, int> ordered;
    ordered[2] = 20;
    ordered[1] = 10;
    std::unordered_map<int, int> lut{{1, 100}, {2, 200}};
    std::cout << ordered.begin()->first << " " << lut.at(2) << "\n";
}
```

## 输出示例

```text
1 200
```

## 注意事项

> operator[] 对不存在的键会插入默认值；只查询时使用 find 或 at。
