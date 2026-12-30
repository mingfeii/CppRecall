---
id: partition
title: std::partition 分区
category: STL 算法
standard: C++11
summary: partition 将满足谓词的元素放在前半部，返回分界点。
tags: partition, stable_partition, 分区, predicate
related: quick-sort,lambda,erase-remove
---

## 用法与原理

partition 将满足谓词的元素放在前半部，返回分界点。stable_partition 还保持各组内部原相对顺序。

## 速查

`auto mid=std::partition(first,last,pred)`；前区间 [first,mid) 满足谓词。

## 完整示例

```cpp
#include <algorithm>
#include <iostream>
#include <vector>
int main() {
    std::vector<int> v{3,2,1,4};
    std::stable_partition(v.begin(),v.end(),[](int x){return x%2==0;});
    for(int x:v) std::cout<<x<<' ';
}
```

## 输出示例

```text
2 4 3 1
```

## 注意事项

> 不是排序；普通 partition 不保证稳定性。

