---
id: function-pointer
title: 函数指针与 std::function
category: 语言基础
standard: C++11
summary: 回调函数、函数对象和类型擦除。
tags: function pointer,std::function,callback,回调,函数指针
related: functions,lambda
---

## 用法与原理

函数指针可以指向兼容签名的函数；std::function<R(Args...)> 包装能以该签名调用的可复制目标。

## 速查

int (*fn)(int) = square; std::function<int(int)> cb = lambda;

## 完整示例

```cpp
#include <functional>
#include <iostream>
int square(int x) { return x * x; }
int main() {
    int (*fn)(int) = square;
    int gain = 3;
    std::function<int(int)> cb = [gain](int x) { return x * gain; };
    std::cout << fn(4) << " " << cb(4) << "\n";
}
```

## 输出示例

```text
16 12
```

## 注意事项

> 带捕获的 lambda 不能直接转换为普通函数指针。空 std::function 调用会抛出 bad_function_call。
