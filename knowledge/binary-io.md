---
id: binary-io
title: 二进制文件读写
category: 工程实践
standard: C++11
summary: 读写 RAW 图像或二进制测试向量。
tags: fstream,ifstream,ofstream,binary,RAW,文件读写
related: vector,raii,bit-operations
---

## 用法与原理

使用 ios::binary 避免文本换行转换，以 read/write 处理字节数组。

## 完整示例

```cpp
#include <fstream>
#include <iostream>
#include <vector>
int main() {
    const char bytes[] = {1, 2, 3, 4};
    {
        std::ofstream out("sample.bin", std::ios::binary);
        if (!out.write(bytes, sizeof(bytes))) return 1;
    }
    std::ifstream in("sample.bin", std::ios::binary);
    std::vector<char> data(4);
    if (!in.read(data.data(), data.size())) return 1;
    std::cout << static_cast<int>(data[2]) << "\n";
}
```

## 输出示例

```text
3
```

## 注意事项

> 检查打开及读写结果；多字节数据的端序应显式约定，不直接依赖宿主内存布局。
