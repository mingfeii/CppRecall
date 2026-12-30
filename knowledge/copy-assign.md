---
id: copy-assign
title: 拷贝构造与拷贝赋值
category: 面向对象
standard: C++11
summary: 区分新对象初始化和已存在对象赋值。
tags: copy constructor,copy assignment,拷贝构造,拷贝赋值,深拷贝
related: classes,rule-of-zero,move
---

## 用法与原理

T b = a 创建新对象并使用拷贝构造；b = a 对已存在对象赋值。默认成员拷贝通常对标准库资源成员是正确的值语义。

## 速查

T(const T& other); T& operator=(const T& other);

## 完整示例

```cpp
#include <iostream>
#include <vector>
struct Buffer { std::vector<int> data; };
int main() {
    Buffer a{{1,2}};
    Buffer b = a;
    b.data[0] = 9;
    std::cout << a.data[0] << " " << b.data[0] << "\n";
}
```

## 输出示例

```text
1 9
```

## 注意事项

> 直接拥有裸指针时默认拷贝仅复制地址，可能引起重复释放；优先使用 vector、string 等 RAII 成员。
