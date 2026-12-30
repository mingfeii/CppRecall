---
id: topological-sort
title: 拓扑排序 Kahn
category: 数据结构
standard: C++11
summary: 将入度为零的结点放入队列，每处理一个结点就削减其后继入度。
tags: topological sort, DAG, 入度, 依赖
related: bfs,queue-stack,dfs
---

## 用法与原理

将入度为零的结点放入队列，每处理一个结点就削减其后继入度。O(V+E)；若处理结点不足 V，图中存在有向环。

## 速查

统计入度 -> 入队 -> 取出 -> 后继入度减一 -> 新零入度入队。

## 完整示例

```cpp
#include <iostream>
#include <queue>
#include <vector>
int main(){
    std::vector<std::vector<int>> g{{1,2},{3},{3},{}};
    std::vector<int> in(4);
    for(const auto& edges:g) for(int v:edges) ++in[v];
    std::queue<int> q;
    for(int i=0;i<4;++i) if(in[i]==0) q.push(i);
    int count=0;
    while(!q.empty()){
        int u=q.front(); q.pop(); ++count; std::cout<<u<<' ';
        for(int v:g[u]) if(--in[v]==0) q.push(v);
    }
    if(count!=4) std::cout<<"cycle";
}
```

## 输出示例

```text
0 1 2 3
```

## 注意事项

> 拓扑序可以不唯一；所有边必须从前面的结点指向后面的结点。

