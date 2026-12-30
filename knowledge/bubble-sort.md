---
id: bubble-sort
title: 冒泡排序（Bubble Sort）
category: STL 算法
standard: C++11
summary: 通过相邻元素比较和交换，将最大值逐轮移动到末尾。
tags: bubble sort,冒泡排序,交换,排序,稳定排序
related: insertion-sort,quick-sort,sort
---

## 用法与原理

从左向右比较相邻元素，若前者大于后者则交换。每完成一轮，当前未排序区间的最大值归位到末尾。

- 平均与最坏时间复杂度 O(n²)，无交换时提前结束，最好 O(n)。
- 原地排序，辅助空间 O(1)。
- 只交换严格逆序的相邻元素，因此是稳定排序。

## 完整示例

```cpp
#include <algorithm>
#include <iostream>
#include <vector>
void bubble_sort(std::vector<int>& a) {
    for (int end = static_cast<int>(a.size()) - 1; end > 0; --end) {
        bool changed = false;
        for (int j = 0; j < end; ++j) {
            if (a[j] > a[j + 1]) {
                std::swap(a[j], a[j + 1]);
                changed = true;
            }
        }
        if (!changed) break;
    }
}
int main() {
    std::vector<int> a = {7, 2, 9, 4, 1, 5};
    bubble_sort(a);
    for (int x : a) std::cout << x << " ";
    std::cout << "\n";
}
```

## 输出示例

```text
1 2 4 5 7 9
```

## 注意事项

> 不要用无符号 size_t 直接计算空数组的 size() - 1。工程中通常使用 std::sort，冒泡排序更适合教学。
