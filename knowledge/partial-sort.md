---
id: partial-sort
title: std::partial_sort Top-K
category: STL 算法
standard: C++11
summary: partial_sort 将最小的 K 个元素排序到前 K 个位置，其余元素顺序未指定。
tags: partial_sort, top k, 排序, 最小值
related: nth-element,sort,priority-queue
---

## 用法与原理

partial_sort 将最小的 K 个元素排序到前 K 个位置，其余元素顺序未指定。复杂度约 O(n log K)，适合 K 远小于 n。

## 速查

`partial_sort(v.begin(),v.begin()+k,v.end())`。

## 完整示例

```cpp
#include <algorithm>
#include <iostream>
#include <vector>
int main() {
    std::vector<int> v{8,1,4,9,2};
    std::partial_sort(v.begin(),v.begin()+3,v.end());
    for(int i=0;i<3;++i) std::cout<<v[i]<<' ';
}
```

## 输出示例

```text
1 2 4
```

## 注意事项

> 若只需要第 K 小而不需要前 K 个有序，可用 nth_element。

