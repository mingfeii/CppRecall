---
id: union-find
title: 并查集 Union Find
category: 数据结构
standard: C++11
summary: 每个集合由一棵父指针树表示。
tags: DSU, disjoint set, union find, 并查集, 连通性
related: bfs,dfs,vector
---

## 用法与原理

每个集合由一棵父指针树表示。路径压缩和按大小合并可将操作摊还复杂度降至接近常数。

## 速查

find(x) 找根；unite(a,b) 合并不同根；find(a)==find(b) 判断连通。

## 完整示例

```cpp
#include <iostream>
#include <numeric>
#include <vector>
#include <algorithm>
struct DSU {
    std::vector<int> p,s;
    explicit DSU(int n):p(n),s(n,1){std::iota(p.begin(),p.end(),0);}
    int find(int x){return p[x]==x?x:p[x]=find(p[x]);}
    void unite(int a,int b){
        a=find(a); b=find(b);
        if(a==b) return;
        if(s[a]<s[b]) std::swap(a,b);
        p[b]=a; s[a]+=s[b];
    }
};
int main(){
    DSU d(5); d.unite(0,1); d.unite(1,2);
    std::cout<<std::boolalpha<<(d.find(0)==d.find(2))<<' '<<(d.find(0)==d.find(4));
}
```

## 输出示例

```text
true false
```

## 注意事项

> 擅长增量连通性，删除边不是普通并查集支持的操作。

