---
id: if-init
title: if 与 switch 初始化语句
category: 现代 C++
standard: C++17
summary: 让临时变量的作用域限定在条件分支中。
tags: if init,switch init,初始化语句,作用域,查找
related: map,optional
---

## 用法与原理

if (init; condition) 在判断前执行初始化，初始化变量在 if 和 else 中均可见，语句结束后销毁。

## 速查

if (auto it = m.find(key); it != m.end()) {...}

## 完整示例

```cpp
#include <iostream>
#include <map>
int main() {
    std::map<int,int> lut{{3,30}};
    if (auto it = lut.find(3); it != lut.end())
        std::cout << it->second << "\n";
}
```

## 输出示例

```text
30
```

## 注意事项

> 不要在 if 结束后引用 init 中创建的局部变量；迭代器仍遵循容器失效规则。
