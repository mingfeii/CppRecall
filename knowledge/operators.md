---
id: operators
title: 运算符优先级与短路求值
category: 语言基础
standard: C++98
summary: 掌握算术、比较、逻辑和位运算的组合。
tags: operator,precedence,&&,||,短路,优先级,三元
related: bit-operations,control-flow
---

## 用法与原理

优先级决定表达式的归组，不等价于求值次序。内置 && 和 || 从左到右短路，?: 只计算被选中的分支。

## 速查

常用顺序：乘除模 > 加减 > 比较 > 相等 > 按位与/异或/或 > 逻辑与/或 > 赋值。复合位表达式建议加括号。

## 完整示例

```cpp
#include <iostream>
int main() {
    int n = 0;
    bool ready = n != 0 && 12 / n > 1;
    int x = (2 + 3) * 4;
    std::cout << ready << " " << x << "\n";
}
```

## 输出示例

```text
0 20
```

## 注意事项

> 不要使用 a < b < c 表示范围判断；写成 a < b && b < c。
