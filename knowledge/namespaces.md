---
id: namespaces
title: namespace 与作用域限定
category: 语言基础
standard: C++98
summary: 避免同名符号冲突，理解 :: 与命名空间别名。
tags: namespace,scope resolution,::,using namespace,命名空间
related: aliases,header-files
---

## 用法与原理

namespace 为名字提供作用域；用 A::name 显式限定。命名空间可分散声明，别名可以缩短长名称。

## 速查

namespace image { int width = 1280; } namespace im = image;

## 完整示例

```cpp
#include <iostream>
namespace left { int width = 1280; }
namespace right { int width = 640; }
int main() {
    namespace l = left;
    std::cout << l::width << " " << right::width << "\n";
}
```

## 输出示例

```text
1280 640
```

## 注意事项

> 不要在公共头文件使用 using namespace std; 它会污染包含者的名字查找。
