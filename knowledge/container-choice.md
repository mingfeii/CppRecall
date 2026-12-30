---
id: container-choice
title: STL 容器选择与复杂度
category: STL 容器
standard: C++11
summary: 快速比较 vector、deque、list、map 与 unordered_map。
tags: container selection,复杂度,容器选择,vector,map,list,unordered_map
related: vector,deque,list,map,iterators
---

## 用法与原理

优先 vector 作为顺序存储默认选项；当操作集中在队列两端或键值搜索时再选择专用容器。

## 速查

| 容器 | 典型访问/查找 | 典型插入 |
| --- | --- | --- |
| vector | 下标 O(1) | 尾部均摊 O(1)、中间 O(n) |
| deque | 下标 O(1) | 两端 O(1) |
| list | 顺序 O(n) | 已知迭代器 O(1) |
| map | 键 O(log n) | O(log n) |
| unordered_map | 平均 O(1) | 平均 O(1) |

## 完整示例

```cpp
#include <iostream>
#include <vector>
#include <unordered_map>
int main() {
    std::vector<int> line(8,0);
    std::unordered_map<int,int> counts;
    for(int x : line) ++counts[x];
    std::cout << counts.at(0) << "\n";
}
```

## 输出示例

```text
8
```

## 注意事项

> 理论复杂度不是全部；连续内存局部性通常使 vector 在小数据或遍历场景表现优秀。
