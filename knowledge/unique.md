---
id: unique
title: std::unique 相邻去重
category: STL 算法
standard: C++11
summary: unique 只合并连续相等元素，返回新的逻辑终点。
tags: unique, 去重, sort, duplicate
related: erase-remove,sort,set
---

## 用法与原理

unique 只合并连续相等元素，返回新的逻辑终点。若要求全局去重，可先排序，整体 O(n log n)。

## 速查

`sort(v.begin(),v.end())` 后 `v.erase(unique(v.begin(),v.end()),v.end())`。

## 完整示例

```cpp
#include <algorithm>
#include <iostream>
#include <vector>
int main() {
    std::vector<int> v{3,1,3,2,1};
    std::sort(v.begin(),v.end());
    v.erase(std::unique(v.begin(),v.end()),v.end());
    for(int x:v) std::cout<<x<<' ';
}
```

## 输出示例

```text
1 2 3
```

## 注意事项

> 排序会改变原顺序；保序去重通常用 unordered_set 辅助。

