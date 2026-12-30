---
id: prefix-sum
title: 前缀和 Prefix Sum
category: 数据结构
standard: C++11
summary: 令 p[0]=0，p[i+1]=p[i]+a[i]。
tags: prefix sum, 区间和, 累计
related: prefix-scan,accumulate,sliding-window
---

## 用法与原理

令 p[0]=0，p[i+1]=p[i]+a[i]。O(n) 预处理后任意半开区间 [l,r) 的总和为 p[r]-p[l]，O(1) 查询。

## 速查

数组长度 n，前缀数组长度 n+1；二维版本可用容斥计算矩形区域。

## 完整示例

```cpp
#include <iostream>
#include <vector>
int main(){
    std::vector<int> a{2,5,1,4};
    std::vector<long long> p(a.size()+1);
    for(std::size_t i=0;i<a.size();++i) p[i+1]=p[i]+a[i];
    std::cout<<p[3]-p[1];
}
```

## 输出示例

```text
6
```

## 注意事项

> 累计值可能超出元素类型，使用足够宽的整数。

