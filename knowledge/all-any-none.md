---
id: all-any-none
title: all_of / any_of / none_of
category: STL 算法
standard: C++11
summary: 检查区间内是否所有、至少一个、没有任何元素满足条件。
tags: all_of, any_of, none_of, 条件, 断言
related: find,lambda,vector
---

## 用法与原理

检查区间内是否所有、至少一个、没有任何元素满足条件。最多遍历 n 个元素，可提前结束。

## 速查

`all_of(first,last,pred)`；`any_of`；`none_of`。

## 完整示例

```cpp
#include <algorithm>
#include <iostream>
#include <vector>
int main() {
    std::vector<int> v{2,4,6};
    std::cout<<std::boolalpha<<std::all_of(v.begin(),v.end(),[](int x){return x%2==0;})<<' '
             <<std::any_of(v.begin(),v.end(),[](int x){return x>10;});
}
```

## 输出示例

```text
true false
```

## 注意事项

> 空区间 all_of 和 none_of 为 true，any_of 为 false。

