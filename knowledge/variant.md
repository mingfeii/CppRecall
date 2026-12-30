---
id: variant
title: std::variant 与 std::visit
category: 现代 C++
standard: C++17
summary: 在有限类型集合中保存一种值，实现类型安全联合。
tags: variant,visit,get_if,联合类型,类型安全
related: optional,structured-binding
---

## 用法与原理

variant<Ts...> 可以保存其候选类型之一。get_if 返回指针或 nullptr；visit 使用可调用对象处理当前活动类型。

## 完整示例

```cpp
#include <iostream>
#include <string>
#include <variant>
int main() {
    std::variant<int, std::string> v = 17;
    std::visit([](const auto& x) { std::cout << x << "\n"; }, v);
    v = std::string("raw");
    std::visit([](const auto& x) { std::cout << x << "\n"; }, v);
}
```

## 输出示例

```text
17
raw
```

## 注意事项

> std::get 访问错误类型会抛出 bad_variant_access；variant 可能在赋值异常后变为 valueless_by_exception。
