---
id: binary-tree
title: 二叉树先序遍历
category: 数据结构
standard: C++11
summary: 通过递归按照根、左、右访问二叉树。
tags: binary tree,preorder,二叉树,先序遍历,递归
related: dfs,bfs
---

## 用法与原理

二叉树的每个节点最多有两个子节点。先序遍历先访问根节点，再递归左右子树，时间 O(n)，递归空间 O(h)。

## 完整示例

```cpp
#include <iostream>
struct Node {
    int value;
    Node* left;
    Node* right;
};
void preorder(const Node* node) {
    if (!node) return;
    std::cout << node->value << " ";
    preorder(node->left);
    preorder(node->right);
}
int main() {
    Node left{4, nullptr, nullptr};
    Node right{12, nullptr, nullptr};
    Node root{8, &left, &right};
    preorder(&root);
    std::cout << "\n";
}
```

## 输出示例

```text
8 4 12
```

## 注意事项

> 树的先序遍历不一定得到有序结果；二叉搜索树的中序遍历才具有排序性质。
