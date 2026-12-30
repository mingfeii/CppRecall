---
id: hash-table
title: 哈希表与线性探测
category: 数据结构
standard: C++11
summary: 理解取模哈希、冲突、开放寻址与探测终止。
tags: hash table,linear probing,哈希表,散列表,冲突,开放寻址
related: map,set
---

## 用法与原理

开放寻址把键直接存进固定容量数组；冲突时按探测序列尝试后续槽位。低负载下查找通常接近 O(1)，最坏 O(N)。

## 完整示例

```cpp
#include <array>
#include <iostream>
int main() {
    constexpr int n = 7;
    std::array<int, n> table{};
    std::array<bool, n> used{};
    auto insert = [&](int key) {
        int start = ((key % n) + n) % n;
        for (int step = 0; step < n; ++step) {
            int i = (start + step) % n;
            if (used[i] && table[i] == key) return i;
            if (!used[i]) {
                table[i] = key;
                used[i] = true;
                return i;
            }
        }
        return -1;
    };
    std::cout << insert(10) << " " << insert(17) << " " << insert(24) << "\n";
}
```

## 输出示例

```text
3 4 5
```

## 注意事项

> 本例不实现删除；支持删除时不能简单清空中间槽位，否则可能破坏查找链，需要 tombstone 或其他策略。
