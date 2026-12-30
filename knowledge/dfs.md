---
id: dfs
title: 深度优先搜索（DFS）
category: 数据结构
standard: C++11
summary: 通过递归深入访问图或树。
tags: DFS,depth first search,深度优先,递归,图
related: bfs,queue-stack
---

## 用法与原理

DFS 先访问当前顶点，再递归尚未访问的邻居。邻接表图的复杂度 O(V+E)。

## 完整示例

```cpp
#include <iostream>
#include <vector>
void dfs(int u, const std::vector<std::vector<int>>& g, std::vector<bool>& seen) {
    seen[u] = true;
    std::cout << u << " ";
    for (int v : g[u]) if (!seen[v]) dfs(v, g, seen);
}
int main() {
    std::vector<std::vector<int>> g = {{1, 2}, {3}, {3}, {}};
    std::vector<bool> seen(g.size(), false);
    dfs(0, g, seen);
    std::cout << "\n";
}
```

## 输出示例

```text
0 1 3 2
```

## 注意事项

> 对于存在环的图，应先标记再递归；深图可能导致调用栈溢出，可改用显式栈。
