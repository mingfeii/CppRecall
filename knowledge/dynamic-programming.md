---
id: dynamic-programming
title: 动态规划：爬楼梯
category: 数据结构
standard: C++11
summary: 利用已计算的子问题结果求解当前状态。
tags: dynamic programming,DP,动态规划,爬楼梯,状态转移
related: arrays,bfs
---

## 用法与原理

从最后一步分类：到达第 i 阶只能来自第 i-1 或 i-2 阶，因此 dp[i] = dp[i-1] + dp[i-2]。dp[0] = dp[1] = 1。

## 完整示例

```cpp
#include <iostream>
#include <vector>
int main() {
    const int n = 8;
    std::vector<int> dp(n + 1, 0);
    dp[0] = 1;
    if (n >= 1) dp[1] = 1;
    for (int i = 2; i <= n; ++i)
        dp[i] = dp[i-1] + dp[i-2];
    std::cout << dp[n] << "\n";
}
```

## 输出示例

```text
34
```

## 注意事项

> 注意初始化和 n=0 的边界。方案数增长很快，较大 n 要考虑溢出或大整数。
