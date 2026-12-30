---
id: quick-sort
title: 快速排序（Quick Sort）
category: STL 算法
standard: C++11
summary: 选择基准元素，进行分区，再递归排序左右子区间。
tags: quick sort,quicksort,快速排序,pivot,partition,分区,递归
related: bubble-sort,insertion-sort,sort
---

## 用法与原理

演示采用 Lomuto 分区：选择末尾元素为 pivot，令 i 指向左侧待填充位置。遍历 j，遇到不大于 pivot 的值，将其与 a[i] 交换并推进 i。最后将 pivot 放到 i，然后递归处理左右区间。

- 平均时间复杂度 O(n log n)，极端不平衡分区时 O(n²)。
- 原地分区，递归栈平均 O(log n)，最坏 O(n)。
- 通常不稳定；相等元素的原有顺序可能被改变。

## 完整示例

```cpp
#include <algorithm>
#include <iostream>
#include <vector>
void quick_sort(std::vector<int>& a, int lo, int hi) {
    if (lo >= hi) return;
    int pivot = a[hi];
    int i = lo;
    for (int j = lo; j < hi; ++j) {
        if (a[j] <= pivot) {
            std::swap(a[i], a[j]);
            ++i;
        }
    }
    std::swap(a[i], a[hi]);
    quick_sort(a, lo, i - 1);
    quick_sort(a, i + 1, hi);
}
int main() {
    std::vector<int> a = {7, 2, 9, 4, 1, 5};
    quick_sort(a, 0, static_cast<int>(a.size()) - 1);
    for (int x : a) std::cout << x << " ";
    std::cout << "\n";
}
```

## 输出示例

```text
1 2 4 5 7 9
```

## 注意事项

> 选择末尾为基准在已有序或大量相等元素时容易退化。实际工程通常使用 std::sort；这里采用简单分区以展示原理。
