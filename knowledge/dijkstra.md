---
id: dijkstra
title: Dijkstra 最短路径
category: 数据结构
standard: C++11
summary: 使用最小堆选择当前距离最短的结点，松弛所有出边。
tags: dijkstra, shortest path, 最短路径, 加权图
related: priority-queue,bfs,topological-sort
---

## 用法与原理

使用最小堆选择当前距离最短的结点，松弛所有出边。邻接表和堆实现复杂度 O((V+E) log(V+E))。

## 速查

dist[source]=0；若 d+w<dist[v] 则更新并入堆；跳过过期堆记录。

## 完整示例

```cpp
#include <functional>
#include <iostream>
#include <limits>
#include <queue>
#include <utility>
#include <vector>
int main(){
    using Pair=std::pair<long long,int>;
    std::vector<std::vector<std::pair<int,int>>> g{{{1,4},{2,1}},{{3,2}},{{1,1},{3,5}},{}};
    std::vector<long long> d(4,std::numeric_limits<long long>::max());
    std::priority_queue<Pair,std::vector<Pair>,std::greater<Pair>> q;
    d[0]=0; q.emplace(0,0);
    while(!q.empty()){
        auto p=q.top(); q.pop(); int u=p.second;
        if(p.first!=d[u]) continue;
        for(auto e:g[u]) if(d[u]<=std::numeric_limits<long long>::max()-e.second && d[u]+e.second<d[e.first]){
            d[e.first]=d[u]+e.second; q.emplace(d[e.first],e.first);
        }
    }
    for(auto x:d) std::cout<<x<<' ';
}
```

## 输出示例

```text
0 2 1 4
```

## 注意事项

> 仅适用于非负权重；距离类型与无穷初值需避免加法溢出。

