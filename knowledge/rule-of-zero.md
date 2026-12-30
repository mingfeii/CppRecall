---
id: rule-of-zero
title: Rule of Zero / Five
category: 面向对象
standard: C++11
summary: 使用资源管理成员减少自定义特殊成员函数。
tags: rule of zero,rule of five,特殊成员函数,RAII,五法则
related: copy-assign,smart-pointers,move
---

## 用法与原理

如果类通过标准库成员管理资源，通常不需要手写析构、拷贝和移动。直接管理资源时要统一考虑析构、复制构造、复制赋值、移动构造和移动赋值。

## 速查

优先 Rule of Zero；必要时用 = default 或 = delete 明确可复制/移动语义。

## 完整示例

```cpp
#include <iostream>
#include <type_traits>
#include <memory>
struct Owner { std::unique_ptr<int> value; };
int main() {
    Owner a{std::unique_ptr<int>(new int(7))};
    Owner b = std::move(a);
    std::cout << std::is_copy_constructible<Owner>::value << " " << *b.value << "\n";
}
```

## 输出示例

```text
0 7
```

## 注意事项

> 声明某些特殊成员会影响其他成员的隐式生成；不要无意中让拥有者既复制地址又分别释放。
