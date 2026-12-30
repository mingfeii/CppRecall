---
id: ordered-multi
title: multimap 与 multiset
category: STL 容器
standard: C++11
summary: 允许重复键的有序关联容器。
tags: multimap,multiset,equal_range,重复键,有序容器
related: map,set,binary-search
---

## 用法与原理

multimap 和 multiset 允许等价键多次出现，以有序关系组织元素。equal_range 返回等价键区间。

## 速查

insert、count、equal_range、erase；multimap 不提供 operator[]。

## 完整示例

```cpp
#include <iostream>
#include <map>
int main() {
    std::multimap<int,int> m{{1,10},{1,20},{2,30}};
    auto r=m.equal_range(1);
    int total=0;
    for(auto it=r.first; it!=r.second; ++it) total+=it->second;
    std::cout << m.count(1) << " " << total << "\n";
}
```

## 输出示例

```text
2 30
```

## 注意事项

> erase(key) 会删除所有等价键；只删一个元素时使用迭代器重载。
