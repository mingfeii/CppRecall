---
id: type-traits
title: type_traits 类型特征
category: 现代 C++
standard: C++17
summary: 类型特征是在编译期查询或变换类型的模板，可用于静态检查及泛型分支。
tags: type_traits, is_integral, is_same, remove_reference, 类型特征
related: templates,if-constexpr,concepts
---

## 用法与原理

类型特征是在编译期查询或变换类型的模板，可用于静态检查及泛型分支。C++17 提供 _v 形式访问布尔值。

## 速查

`std::is_integral_v<T>`；`std::is_same_v<A,B>`；`std::remove_reference_t<T>`。

## 完整示例

```cpp
#include <iostream>
#include <type_traits>
template<class T> void inspect(T&&){
    using U=std::remove_reference_t<T>;
    std::cout<<std::boolalpha<<std::is_integral_v<U>;
}
int main(){int x=1; inspect(x);}
```

## 输出示例

```text
true
```

## 注意事项

> 区分推导类型的 const 和引用修饰；C++20 可用 remove_cvref_t。

