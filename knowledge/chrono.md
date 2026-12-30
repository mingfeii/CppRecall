---
id: chrono
title: std::chrono 测量耗时
category: 工程实践
standard: C++11
summary: 使用 steady_clock 与 duration 表示时间间隔。
tags: chrono,steady_clock,duration,计时,性能测试
related: functions,raii
---

## 用法与原理

steady_clock 是单调时钟，适合计算相对耗时；duration_cast 进行显式时间单位转换。

## 完整示例

```cpp
#include <chrono>
#include <iostream>
int main() {
    using namespace std::chrono;
    milliseconds elapsed(1250);
    auto whole = duration_cast<seconds>(elapsed);
    std::cout << whole.count() << " " << elapsed.count() << "\n";
}
```

## 输出示例

```text
1 1250
```

## 注意事项

> 不要把 system_clock 当作稳定的耗时测量时钟；整数 duration_cast 可能截断小数部分。
