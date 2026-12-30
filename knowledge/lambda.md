---
id: lambda
title: Lambda 表达式
category: 现代 C++
standard: C++11
summary: 匿名函数、捕获列表和自定义比较器。
tags: lambda,capture,匿名函数,捕获,比较器
related: sort,functions
---

## 用法与原理

基本形式为 [capture](parameters) { body }；[=] 按值捕获所需变量，[&] 按引用捕获。

## 完整示例

```cpp
#include <algorithm>
#include <iostream>
#include <vector>
int main() {
    std::vector<int> a = {1, 4, 2};
    std::sort(a.begin(), a.end(), [](int x, int y) { return x > y; });
    for (int x : a) std::cout << x << " ";
    std::cout << "\n";
}
```

## 输出示例

```text
4 2 1
```

## 注意事项

> 按引用捕获的对象必须活到 Lambda 使用结束；默认捕获不等于延长生命周期。
