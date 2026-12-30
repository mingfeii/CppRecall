---
id: filesystem
title: std::filesystem 路径操作
category: 字符串与 I/O
standard: C++17
summary: 组合路径、获取扩展名和安全查询文件属性。
tags: filesystem,path,extension,filename,目录,路径
related: text-file,binary-io
---

## 用法与原理

filesystem::path 表示路径而不是普通字符串拼接。operator/ 连接路径组件；filename、stem、extension 查询组成部分。

## 速查

fs::path p = fs::path("data") / "frame.raw"; fs::exists(p,std::error_code);

## 完整示例

```cpp
#include <filesystem>
#include <iostream>
int main() {
    auto p = std::filesystem::path("data") / "frame.raw";
    std::cout << p.stem().string() << " " << p.extension().string() << "\n";
}
```

## 输出示例

```text
frame .raw
```

## 注意事项

> 路径可能包含 Unicode，避免假设所有路径为 ASCII；操作文件前处理 error_code 或异常。
