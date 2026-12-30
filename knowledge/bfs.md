---
id: bfs
title: 广度优先搜索（BFS）
category: 数据结构
standard: C++11
summary: 用队列逐层访问图，并求无权最短路径。
tags: BFS,breadth first search,广度优先,图,队列,最短路径
related: dfs,queue-stack
---

## 用法与原理

BFS 将起点入队，每次出队一个顶点并将未访问的邻居入队；以邻接表表示时复杂度为 O(V+E)。

## 完整示例

```cpp
#include <iostream>
#include <queue>
#include <vector>
int main() {
    std::vector<std::vector<int>> g = {{1, 2}, {3}, {3}, {}};
    std::vector<int> distance(g.size(), -1);
    std::queue<int> q;
    distance[0] = 0; q.push(0);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        for (int v : g[u]) if (distance[v] == -1) {
            distance[v] = distance[u] + 1;
            q.push(v);
        }
    }
    std::cout << distance[3] << "\n";
}
```

## 输出示例

```text
2
```

## 注意事项

> 入队时就标记已访问，避免重复入队；无权图上首次访问的层数就是最短距离。
