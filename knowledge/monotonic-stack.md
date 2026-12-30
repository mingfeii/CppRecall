---
id: monotonic-stack
title: 单调栈 Monotonic Stack
category: 数据结构
standard: C++11
summary: 维护索引栈，使对应值单调不增。
tags: monotonic stack, 下一个更大元素, 单调栈
related: queue-stack,vector,sliding-window
---

## 用法与原理

维护索引栈，使对应值单调不增。新元素更大时不断弹出并确定被弹元素的右侧第一个更大值。每个元素进出栈各一次，O(n)。

## 速查

栈存索引而不是值，便于写回答案；未找到填 -1。

## 完整示例

```cpp
#include <iostream>
#include <vector>
int main(){
    std::vector<int> a{2,1,4,3}, st, ans(4,-1);
    for(int i=0;i<4;++i){
        while(!st.empty() && a[st.back()]<a[i]){
            ans[st.back()]=a[i]; st.pop_back();
        }
        st.push_back(i);
    }
    for(int x:ans) std::cout<<x<<' ';
}
```

## 输出示例

```text
4 4 -1 -1
```

## 注意事项

> 区分严格更大和大于等于，比较条件决定重复值处理。

