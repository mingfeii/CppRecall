---
id: switch-enum
title: switch 与 enum class
category: 语言基础
standard: C++11
summary: 使用强类型枚举构建状态机或选择分支。
tags: switch,case,enum class,default,枚举,状态机,FSM
related: control-flow,classes
---

## 用法与原理

enum class 限制隐式整数转换并把枚举名放入自身作用域。switch 在整数或枚举值上进行分派。

## 速查

enum class State { Idle, Run, Done }; switch (state) { case State::Idle: ...; break; }

## 完整示例

```cpp
#include <iostream>
enum class State { Idle, Run, Done };
int main() {
    State state = State::Idle;
    switch (state) {
        case State::Idle: state = State::Run; break;
        case State::Run: state = State::Done; break;
        case State::Done: break;
    }
    std::cout << (state == State::Run) << "\n";
}
```

## 输出示例

```text
1
```

## 注意事项

> case 中需要局部变量时建议用花括号隔开作用域；有意贯穿时 C++17 可用 [[fallthrough]]。
