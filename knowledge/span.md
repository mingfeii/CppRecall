---
id: span
title: std::span
category: 现代 C++
standard: C++20
summary: 用统一接口引用连续内存，不复制数据。
tags: span,view,buffer,连续内存,非拥有视图,图像缓冲
related: vector,std-array,string-view
---

## 用法与原理

span<T> 保存连续元素的视图（数据地址和长度），可从数组、vector 等构造，适合传递图像行或DMA缓冲区的子区间。

## 完整示例

```cpp
#include <iostream>
#include <span>
#include <vector>
int sum(std::span<const int> samples) {
    int total = 0;
    for (int x : samples) total += x;
    return total;
}
int main() {
    std::vector<int> row = {10, 20, 30, 40};
    std::span<const int> view(row);
    std::cout << sum(view.subspan(1, 2)) << "\n";
}
```

## 输出示例

```text
50
```

## 注意事项

> span 不拥有元素，也不会延长源对象生命周期；vector 扩容后原 span 可能悬垂。
