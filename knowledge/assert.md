---
id: assert
title: assert 与 static_assert
category: 工程实践
standard: C++11
summary: assert 在运行时检查程序内部不变量，static_assert 在编译期检查常量表达式条件。
tags: assert, static_assert, 验证, 断言, debug
related: exceptions,type-traits
---

## 用法与原理

assert 在运行时检查程序内部不变量，static_assert 在编译期检查常量表达式条件。定义 NDEBUG 后普通 assert 不执行。

## 速查

`assert(condition)`；`static_assert(constant_expr,"message")`。

## 完整示例

```cpp
#include <cassert>
#include <cstdint>
#include <iostream>
int main(){
    static_assert(sizeof(std::uint32_t)==4,"requires 32-bit type");
    int capacity=8, count=3;
    assert(count>=0 && count<=capacity);
    std::cout<<"ok";
}
```

## 输出示例

```text
ok
```

## 注意事项

> 不要把必需的副作用或外部输入校验放在 assert 中，否则发布构建可能失去行为。

