---
id: heap-algorithms
title: make_heap / push_heap / pop_heap
category: STL 算法
standard: C++11
summary: 堆算法在随机访问容器中直接维护堆结构，默认最大堆。
tags: heap, make_heap, push_heap, pop_heap, 堆
related: priority-queue,vector,sort
---

## 用法与原理

堆算法在随机访问容器中直接维护堆结构，默认最大堆。make_heap O(n)，push_heap 和 pop_heap O(log n)。

## 速查

追加元素后 push_heap；pop_heap 将堆顶移至尾部，再 pop_back 删除。

## 完整示例

```cpp
#include <algorithm>
#include <iostream>
#include <vector>
int main(){
    std::vector<int> v{4,1,7};
    std::make_heap(v.begin(),v.end());
    v.push_back(9); std::push_heap(v.begin(),v.end());
    std::pop_heap(v.begin(),v.end());
    int top=v.back(); v.pop_back();
    std::cout<<top<<' '<<v.front();
}
```

## 输出示例

```text
9 7
```

## 注意事项

> pop_heap 不改变容器大小；除 make_heap 外，调用前必须满足相应堆范围条件。

