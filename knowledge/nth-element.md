---
id: nth-element
title: std::nth_element 第 K 小
category: STL 算法
standard: C++11
summary: 将 nth 位置放置成完整排序后应有的值，左侧不大于右侧。
tags: nth_element, top k, 中位数, selection
related: sort,partition,quick-sort
---

## 用法与原理

将 nth 位置放置成完整排序后应有的值，左侧不大于右侧。平均线性复杂度，适合中位数或 Top-K 边界。

## 速查

`nth_element(v.begin(),v.begin()+k,v.end())`，k 从 0 开始。

## 完整示例

```cpp
#include <algorithm>
#include <iostream>
#include <vector>
int main() {
    std::vector<int> v{7,1,9,2,4};
    std::nth_element(v.begin(),v.begin()+2,v.end());
    std::cout<<v[2];
}
```

## 输出示例

```text
4
```

## 注意事项

> 其余元素没有完全排序；k 必须在合法范围内。

