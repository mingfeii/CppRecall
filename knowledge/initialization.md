---
id: initialization
title: 变量初始化与列表初始化
category: 语言基础
standard: C++11
summary: 区分默认、值、直接、拷贝及花括号初始化。
tags: initialization,初始化,{},initializer,默认值
related: types,classes,std-array
---

## 用法与原理

int a{} 将值初始化为 0；int b(3) 直接初始化；int c = 3 拷贝初始化。花括号初始化禁止某些窄化转换。

## 速查

std::vector<int> a(3,7) 创建三个 7；std::vector<int> b{3,7} 创建两个元素 3、7。

## 完整示例

```cpp
#include <iostream>
#include <vector>
int main() {
    int count{};
    std::vector<int> a(3, 7);
    std::vector<int> b{3, 7};
    std::cout << count << " " << a.size() << " " << b.size() << "\n";
}
```

## 输出示例

```text
0 3 2
```

## 注意事项

> 局部内置类型未初始化时可能具有不确定值；构造容器时圆括号与花括号语义可能不同。
