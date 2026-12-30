---
id: erase-remove
title: erase-remove 删除元素
category: STL 算法
standard: C++11
summary: remove_if 将应保留的元素移到前面，返回逻辑终点，但不改变容器大小。
tags: erase, remove, remove_if, 删除, 过滤
related: vector,iterators,iterator-invalidation
---

## 用法与原理

remove_if 将应保留的元素移到前面，返回逻辑终点，但不改变容器大小。再调用 erase 删除尾部，线性复杂度。

## 速查

`v.erase(std::remove_if(v.begin(), v.end(), pred), v.end())`；C++20 可用 `std::erase_if(v, pred)`。

## 完整示例

```cpp
#include <algorithm>
#include <iostream>
#include <vector>
int main() {
    std::vector<int> v{1,2,3,4,5};
    v.erase(std::remove_if(v.begin(),v.end(),[](int x){return x%2==0;}),v.end());
    for(int x:v) std::cout<<x<<' ';
}
```

## 输出示例

```text
1 3 5
```

## 注意事项

> 不要读取逻辑终点之后的值；erase 可能使迭代器失效。

