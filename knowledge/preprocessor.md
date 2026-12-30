---
id: preprocessor
title: 宏、条件编译与预处理器
category: 语言基础
standard: C++98
summary: 用 #define、#if、#ifdef 控制编译前文本处理。
tags: macro,define,ifdef,预处理,宏,条件编译
related: header-files,constexpr
---

## 用法与原理

预处理器在编译语义分析前处理指令。宏是文本 token 替换，不是具有类型检查的 C++ 函数。

## 速查

使用 #if DEBUG ... #endif；宏函数参数与整体表达式必须正确加括号。

## 完整示例

```cpp
#include <iostream>
#define ENABLE_DEBUG 1
#define DOUBLE(x) ((x) + (x))
int main() {
#if ENABLE_DEBUG
    std::cout << DOUBLE(2 + 3) << "\n";
#endif
}
```

## 输出示例

```text
10
```

## 注意事项

> 避免在宏参数传入 i++ 等副作用表达式；常量优先 constexpr，函数优先 inline 或模板。
