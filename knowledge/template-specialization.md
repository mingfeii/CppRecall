---
id: template-specialization
title: 模板特化
category: 现代 C++
standard: C++11
summary: 针对特定类型自定义模板行为。
tags: specialization,partial specialization,模板特化,偏特化
related: templates,class-template
---

## 用法与原理

完全特化为具体模板参数给出实现；类模板可以偏特化以匹配一类参数，例如指针。函数模板不支持偏特化，通常用重载替代。

## 速查

template<> struct Trait<int> {...}; template<class T> struct Trait<T*> {...};

## 完整示例

```cpp
#include <iostream>
template<class T> struct Trait { static constexpr int kind = 0; };
template<> struct Trait<int> { static constexpr int kind = 1; };
template<class T> struct Trait<T*> { static constexpr int kind = 2; };
int main() {
    std::cout << Trait<double>::kind << " " << Trait<int>::kind << " " << Trait<int*>::kind << "\n";
}
```

## 输出示例

```text
0 1 2
```

## 注意事项

> 特化必须与主模板参数匹配，并在相关隐式实例化前可见。
