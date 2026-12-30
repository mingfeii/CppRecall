---
id: composition
title: 组合与继承
category: 面向对象
standard: C++11
summary: 通过成员对象组合功能，区分 has-a 与 is-a。
tags: composition,inheritance,组合,继承,has-a,is-a
related: classes,abstract-interface
---

## 用法与原理

组合把对象作为成员，从而利用其行为；公开继承表达子类型关系。复用实现不必总是继承。

## 速查

class Camera { Config config_; }; 通过构造参数提供所需依赖。

## 完整示例

```cpp
#include <iostream>
struct Config { int width, height; };
class Frame {
    Config config_;
public:
    explicit Frame(Config config) : config_(config) {}
    int pixels() const { return config_.width * config_.height; }
};
int main() {
    Frame frame(Config{1280,800});
    std::cout << frame.pixels() << "\n";
}
```

## 输出示例

```text
1024000
```

## 注意事项

> 不要为了访问内部成员就随意继承；优先明确接口和所有权。
