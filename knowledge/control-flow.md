---
id: control-flow
title: if、循环与 break/continue
category: 语言基础
standard: C++98
summary: 条件判断、for、while、do-while 与循环控制。
tags: if,else,for,while,do while,break,continue,控制流,循环
related: range-for,switch-enum
---

## 用法与原理

break 退出当前最内层循环或 switch；continue 进入当前循环的下一次迭代。do-while 至少执行一次循环体。

## 速查

for (初始化; 条件; 更新)；while (条件)；if (条件) ... else ...。

## 完整示例

```cpp
#include <iostream>
int main() {
    int sum = 0;
    for (int i = 0; i < 8; ++i) {
        if (i % 2 != 0) continue;
        if (i == 6) break;
        sum += i;
    }
    std::cout << sum << "\n";
}
```

## 输出示例

```text
6
```

## 注意事项

> 避免循环下标越界；不要在条件中意外写赋值 =，循环边界优先使用 <。
