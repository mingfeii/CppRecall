---
id: insertion-sort
title: 插入排序（Insertion Sort）
category: STL 算法
standard: C++11
summary: 维护有序前缀，把新的元素逐步插入合适的位置。
tags: insertion sort,插入排序,有序前缀,稳定排序
related: bubble-sort,quick-sort,sort
---

## 用法与原理

视第一个元素为有序前缀，从第二个元素开始，把它和左侧元素比较。如果逆序，通过相邻交换将它向左移动，直到到达正确位置。

- 平均与最坏 O(n²)，近乎有序的数据往往比较高效。
- 最好 O(n)，辅助空间 O(1)。
- 不交换相等元素，所以是稳定排序。

## 完整示例

```cpp
#include <algorithm>
#include <iostream>
#include <vector>
void insertion_sort(std::vector<int>& a) {
    for (std::size_t i = 1; i < a.size(); ++i) {
        std::size_t j = i;
        while (j > 0) {
            if (a[j - 1] <= a[j]) break;
            std::swap(a[j - 1], a[j]);
            --j;
        }
    }
}
int main() {
    std::vector<int> a = {7, 2, 9, 4, 1, 5};
    insertion_sort(a);
    for (int x : a) std::cout << x << " ";
    std::cout << "\n";
}
```

## 输出示例

```text
1 2 4 5 7 9
```

## 注意事项

> 必须先检查 j > 0 再读取 a[j-1]，否则无符号下标回绕可能造成越界。也可以使用暂存 key 加整体移动方式实现插入排序。
