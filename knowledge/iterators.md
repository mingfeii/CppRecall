---
id: iterators
title: 迭代器与半开区间
category: STL 容器
standard: C++11
summary: 统一访问容器元素，理解 begin/end 和迭代器能力。
tags: iterator,begin,end,advance,distance,迭代器,半开区间
related: vector,list,iterator-invalidation
---

## 用法与原理

STL 算法通常使用 [first,last)；end 不指向可解引用元素。迭代器能力从输入到前向、双向、随机访问有不同要求。

## 速查

++it、*it、std::next(it)、std::distance(begin,end)；随机访问迭代器支持 it+n。

## 完整示例

```cpp
#include <iostream>
#include <iterator>
#include <list>
int main() {
    std::list<int> a{4,5,6};
    auto it = std::next(a.begin(),1);
    std::cout << *it << " " << std::distance(a.begin(),a.end()) << "\n";
}
```

## 输出示例

```text
5 3
```

## 注意事项

> 不要对 end 解引用；对 list 使用 distance/advance 可能线性耗时。
