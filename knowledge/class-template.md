---
id: class-template
title: 类模板与模板参数
category: 现代 C++
standard: C++11
summary: 编写可复用容器或固定尺寸数据结构。
tags: class template,template parameter,non-type template,类模板,非类型模板参数
related: templates,std-array
---

## 用法与原理

类模板可使用类型参数和非类型参数。对固定尺寸硬件参考模型，非类型参数可在编译期决定数组长度。

## 速查

template<class T, std::size_t N> class Line; 实例化 Line<int, 4>。

## 完整示例

```cpp
#include <array>
#include <iostream>
template<class T, std::size_t N>
struct Line {
    std::array<T,N> data{};
    T& operator[](std::size_t i) { return data.at(i); }
};
int main() {
    Line<int,4> line;
    line[2] = 9;
    std::cout << line[2] << "\n";
}
```

## 输出示例

```text
9
```

## 注意事项

> 不同模板参数对应不同类型；模板定义通常放在头文件中以供实例化。
