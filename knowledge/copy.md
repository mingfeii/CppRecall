---
id: copy
title: std::copy 与 fill
category: STL 算法
standard: C++11
summary: copy 将区间写入另一区间，copy_if 按条件复制，fill 用指定值填充区间，均为线性时间。
tags: copy, fill, copy_if, back_inserter, 复制, 填充
related: vector,transform,iterators
---

## 用法与原理

copy 将区间写入另一区间，copy_if 按条件复制，fill 用指定值填充区间，均为线性时间。

## 速查

`copy(first,last,out)`；`fill(first,last,value)`；`copy_if(first,last,out,pred)`。

## 完整示例

```cpp
#include <algorithm>
#include <iostream>
#include <iterator>
#include <vector>
int main() {
    std::vector<int> a{1,2,3,4}, b;
    std::copy_if(a.begin(),a.end(),std::back_inserter(b),[](int x){return x>2;});
    for(int x:b) std::cout<<x<<' ';
}
```

## 输出示例

```text
3 4
```

## 注意事项

> 目标空间不足会越界；重叠向右复制用 copy_backward。

