---
id: reverse-rotate
title: std::reverse 与 rotate
category: STL 算法
standard: C++11
summary: reverse 对区间反序；rotate 把 middle 指向的元素旋转为首元素，保持两段内部顺序。
tags: reverse, rotate, 反转, 旋转
related: vector,iterators
---

## 用法与原理

reverse 对区间反序；rotate 把 middle 指向的元素旋转为首元素，保持两段内部顺序。两者均为线性时间。

## 速查

`reverse(first,last)`；`rotate(first,middle,last)`。

## 完整示例

```cpp
#include <algorithm>
#include <iostream>
#include <vector>
int main() {
    std::vector<int> v{1,2,3,4,5};
    std::rotate(v.begin(),v.begin()+2,v.end());
    for(int x:v) std::cout<<x<<' ';
}
```

## 输出示例

```text
3 4 5 1 2
```

## 注意事项

> middle 必须是该区间的合法迭代器；不要把 rotate 当成右移。

