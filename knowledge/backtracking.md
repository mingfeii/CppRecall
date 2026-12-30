---
id: backtracking
title: 回溯法 Backtracking
category: 数据结构
standard: C++11
summary: 递归枚举候选选择，进入分支前改变状态，返回时撤销状态。
tags: backtracking, 子集, 递归, search
related: dfs,dynamic-programming,vector
---

## 用法与原理

递归枚举候选选择，进入分支前改变状态，返回时撤销状态。子集枚举有 2^n 种选择，适合规模较小的组合搜索。

## 速查

终止条件；选择；递归；撤销；必要时剪枝。

## 完整示例

```cpp
#include <iostream>
#include <vector>
void subsets(int i,const std::vector<int>& a,std::vector<int>& path){
    if(i==static_cast<int>(a.size())){
        std::cout<<'['; for(int x:path) std::cout<<x; std::cout<<"] "; return;
    }
    subsets(i+1,a,path);
    path.push_back(a[i]); subsets(i+1,a,path); path.pop_back();
}
int main(){
    std::vector<int> a{1,2}, path; subsets(0,a,path);
}
```

## 输出示例

```text
[] [2] [1] [12]
```

## 注意事项

> 不要漏掉撤销动作；剪枝必须保证不丢失合法解。

