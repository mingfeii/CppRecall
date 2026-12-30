---
id: tuple-pair
title: std::pair 与 std::tuple
category: STL 容器
standard: C++11
summary: 组织固定数量、不同类型的多个值。
tags: pair,tuple,make_pair,make_tuple,get,tie,元组
related: structured-binding,map
---

## 用法与原理

pair 保存两个成员，tuple 可保存任意固定数量的不同类型成员。std::get<I> 通过编译时索引访问。

## 速查

std::pair<int,int> p; p.first/p.second；std::tuple<int,double> t; std::get<0>(t);

## 完整示例

```cpp
#include <iostream>
#include <tuple>
#include <utility>
int main() {
    auto p = std::make_pair(1280,800);
    auto t = std::make_tuple(1,2.5,"raw");
    int w=0,h=0;
    std::tie(w,h)=p;
    std::cout << w << " " << h << " " << std::get<1>(t) << "\n";
}
```

## 输出示例

```text
1280 800 2.5
```

## 注意事项

> tuple 的 get<type> 要求该类型唯一；make_tuple 通常复制或移动值，tie 创建引用元组。
