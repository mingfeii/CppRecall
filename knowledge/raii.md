---
id: raii
title: RAII 与对象生命周期
category: 工程实践
standard: C++11
summary: 将资源的获取、所有权与释放绑定到对象生命周期，理解构造、析构、异常安全及工程资源管理。
tags: RAII,Resource Acquisition Is Initialization,resource,lifetime,析构,资源管理,所有权,异常安全,SDK 句柄,自动释放
related: smart-pointers,classes,lifetime,constructors,rule-of-zero,move,exceptions,noexcept,mutex,memory-allocation
---

## 1. RAII 到底是什么？

RAII 全称 Resource Acquisition Is Initialization（资源获取即初始化）。它不是某个关键字或 STL 容器，而是 C++ 的一种资源管理设计原则。

**核心思想：让一个对象负责拥有资源，把资源的生命周期和这个对象的生命周期绑定。** 对象初始化时取得资源或接管已有资源，析构时负责归还资源。资源不一定是堆内存，也可以是文件句柄、互斥锁、USB 设备句柄、DMA 缓冲区、网络连接等。

例如，手动管理堆内存时需要记住 `new` 与 `delete` 的配对；函数如果中途 return 或抛异常，可能跳过 delete。将资源交给 `std::unique_ptr` 以后，只要拥有者被正常析构，就会自动完成释放。这里的自动释放是 C++ 对对象析构的语言保证，而不是后台垃圾回收器。

| 资源 | 手动获取与释放 | 推荐的 RAII 类型 |
| --- | --- | --- |
| 单个动态对象 | new / delete | std::unique_ptr |
| 动态数组 | new[] / delete[] | std::vector、std::unique_ptr<T[]> |
| 共享所有权 | 手工引用计数 | std::shared_ptr |
| 文件 | fopen / fclose | std::ifstream、std::ofstream 或带 deleter 的 unique_ptr |
| 互斥锁 | lock / unlock | std::lock_guard、std::unique_lock |
| 多把互斥锁 | 手工加解锁 | std::scoped_lock（C++17） |
| 线程 | 创建 / join | std::jthread（C++20），或自定义 join guard |
| SDK 句柄 | sdk_open / sdk_close | 自定义 RAII 封装或智能指针 + deleter |

## 2. 对象生命周期及析构顺序

- 构造：对象完成初始化时，建立有效的状态与资源所有权。
- 使用：对象在生命周期内提供操作资源的方法。
- 析构：对象生命周期结束时，析构函数释放仍由它拥有的资源。

对已成功构造的局部自动对象，离开作用域时按构造的逆序析构，包括正常执行到右花括号、提前 return，以及异常向外传播时的栈展开。RAII 不要求资源与拥有者位于同一种存储区；例如，局部 unique_ptr 对象本身可位于栈上，却拥有堆上的对象。

下面使用一个日志类模拟资源的获取和释放。inner 先于 outer 析构，即使执行路径不同，析构顺序也不变。

```cpp
#include <iostream>
#include <stdexcept>

class Resource {
public:
    explicit Resource(const char* name) : name_(name) {
        std::cout << "acquire " << name_ << '\n';
    }

    ~Resource() noexcept {
        std::cout << "release " << name_ << '\n';
    }

    Resource(const Resource&) = delete;
    Resource& operator=(const Resource&) = delete;

private:
    const char* name_;
};

void work(int mode) {
    Resource outer("outer");
    Resource inner("inner");

    if (mode == 1) {
        return;  // Early return: both destructors run.
    }
    if (mode == 2) {
        throw std::runtime_error("failed");
    }
    std::cout << "work done\n";
}

int main() {
    std::cout << "normal:\n";
    work(0);

    std::cout << "return:\n";
    work(1);

    std::cout << "exception:\n";
    try {
        work(2);
    } catch (const std::exception&) {
        std::cout << "caught\n";
    }
}
```

## 输出示例

```text
normal:
acquire outer
acquire inner
work done
release inner
release outer
return:
acquire outer
acquire inner
release inner
release outer
exception:
acquire outer
acquire inner
release inner
release outer
caught
```

注意，RAII 依赖拥有者的析构。若用裸 new 创建一个 RAII 对象却忘记 delete，拥有者本身泄漏，它管理的资源也可能泄漏。程序被强制终止、调用 abort 或 _Exit 时，也不能指望普通局部对象的析构函数执行。

## 3. 内存管理：从裸指针到所有权

一个指针保存地址，不代表它拥有该地址指向的资源。所有权意味着负责决定何时释放资源；借用意味着允许临时访问，但不负责释放。

| 类型 | 所有权语义 | 生命周期规则 |
| --- | --- | --- |
| T*、T& | 一般作为借用 | 调用者保证目标仍然有效 |
| std::unique_ptr<T> | 独占所有权 | 析构或 reset 时销毁当前资源 |
| std::shared_ptr<T> | 共享所有权 | 最后一个强引用释放时销毁对象 |
| std::weak_ptr<T> | 非拥有观察者 | lock 获取临时的 shared_ptr，并检查对象是否还活着 |
| std::vector<T> | 拥有元素及动态存储 | 容器析构时自动释放 |

优先使用值类型及标准容器；确实需要动态独占对象时使用 unique_ptr。只有多个对象确实需要共同决定另一个对象的生命周期时，才使用 shared_ptr。

### 完整示例：独占所有权和 move

```cpp
#include <iostream>
#include <memory>
#include <utility>
#include <vector>

struct Frame {
    explicit Frame(int n) : pixels(n, 7) {
        std::cout << "allocate frame\n";
    }
    ~Frame() { std::cout << "free frame\n"; }

    std::vector<int> pixels;
};

int main() {
    std::unique_ptr<Frame> owner(new Frame(3));
    Frame* view = owner.get();  // Borrow, do not delete.
    std::cout << "pixels=" << view->pixels.size() << '\n';

    auto next = std::move(owner);
    std::cout << "old owner empty=" << std::boolalpha
              << (owner == nullptr) << '\n';

    next.reset();  // Releases the Frame now, including its vector.
    std::cout << "after reset\n";
    // view is now dangling; never dereference it here.
}
```

```text
allocate frame
pixels=3
old owner empty=true
free frame
after reset
```

- C++14 起优先用 `std::make_unique<Frame>(3)` 创建独占对象；本示例使用 C++11 兼容形式。
- `get()` 返回借用的地址，不转移所有权；调用者不得 delete。
- `std::move(owner)` 本身只是转换为可移动表达式，真正发生所有权转移的是后续 unique_ptr 的移动构造或移动赋值。移动后的 unique_ptr 为空。
- `reset()` 销毁当前资源；`release()` 则放弃所有权并返回裸指针，不销毁资源，通常仅在明确移交给接管所有权的 API 时使用。
- 一个对象只能有一个独占拥有者；不要基于同一裸指针分别创建多个智能指针拥有者。

## 4. 文件与流的 RAII

标准库文件流在打开成功后拥有文件资源，析构时自动关闭文件。这样即便读取函数提前返回，也不需要每个返回路径分别执行 close。和内存资源不同，文件写入及关闭可能发生 I/O 错误。如果业务必须确认写入成功，应主动 flush 或 close 并检查流状态，而不只是依赖析构。

下面演示在作用域中写文件，离开作用域后再读取。示例请在临时或空目录运行，会创建并删除 cpprecall-raii-example.txt。

```cpp
#include <cstdio>
#include <fstream>
#include <iostream>
#include <string>

int main() {
    const char* path = "cpprecall-raii-example.txt";
    {
        std::ifstream existing(path);
        if (existing) return 1;  // Avoid overwriting an existing file.
    }
    {
        std::ofstream out(path);
        if (!out) return 1;
        out << "frame=42\n";
        out.close();
        if (!out) return 1;      // Explicitly detect write/close errors.
    }

    {
        std::ifstream in(path);
        std::string line;
        if (!std::getline(in, line)) return 1;
        std::cout << line << '\n';
    }  // The input file is closed automatically.

    if (std::remove(path) != 0) return 1;
}
```

```text
frame=42
```

这里的文件流是 RAII 对象；磁盘文件本身不会因为文件流析构而自动删除。示例中的 remove 是独立的文件清理操作，不属于关闭句柄的责任。

## 5. 并发编程：让锁自动释放

互斥锁的正确使用要求每次成功 lock 都对应一次 unlock。若临界区出现多条返回路径，手动解锁很容易遗漏。lock_guard 在构造时加锁，作用域结束时自动解锁，但并不拥有 mutex 对象本身。

```cpp
#include <iostream>
#include <mutex>
#include <stdexcept>

void update(std::mutex& m, int& count, bool valid) {
    std::lock_guard<std::mutex> guard(m);
    if (!valid) {
        throw std::runtime_error("bad frame");
    }
    ++count;
}  // guard unlocks here, including stack unwinding.

int main() {
    std::mutex m;
    int count = 0;
    try {
        update(m, count, false);
    } catch (const std::exception&) {
        std::cout << "invalid frame\n";
    }

    update(m, count, true);  // Can lock again after the exception.
    std::cout << "count=" << count << '\n';
}
```

```text
invalid frame
count=1
```

| 类型 | 适用场景 |
| --- | --- |
| lock_guard | 简单的单锁作用域，默认首选 |
| unique_lock | 需要延迟加锁、主动解锁或条件变量等待 |
| scoped_lock | C++17，一次管理一把或多把锁，避免其自身多锁获取过程中的死锁 |

注意锁对象一定要有名字，如 `std::lock_guard<std::mutex> guard(m);`。若只构造未绑定变量的临时 guard，它可能在语句结束时立即析构，随后代码并不持锁。mutex 必须比 guard 活得更久；RAII 也不能自动消除不一致的加锁顺序、数据竞争或业务死锁。

## 6. 工程实践：封装 C 风格 SDK 句柄

在相机 SDK、USB 设备或其他 C 接口中常会出现 `sdk_open()` 和 `sdk_close()`。对于返回指针句柄的 API，可以直接使用带自定义 deleter 的 unique_ptr；它不必调用 delete，而是根据资源实际协议执行释放操作。

下面模拟 SDK 的设备创建和关闭接口。真正的 SDK 中应直接使用厂商规定的获取和释放函数，不能把示例中的 new/delete 替换成随意的内存操作。

```cpp
#include <iostream>
#include <memory>
#include <stdexcept>

// Mock SDK (not a real hardware API).
struct Device {
    int id;
};

Device* sdk_open(int id) {
    if (id < 0) return nullptr;
    Device* dev = new Device{id};
    std::cout << "open " << id << '\n';
    return dev;
}

void sdk_close(Device* dev) noexcept {
    std::cout << "close " << dev->id << '\n';
    delete dev;
}

struct DeviceDeleter {
    void operator()(Device* dev) const noexcept {
        sdk_close(dev);
    }
};

using DevicePtr = std::unique_ptr<Device, DeviceDeleter>;

DevicePtr open_device(int id) {
    DevicePtr dev(sdk_open(id));
    if (!dev) throw std::runtime_error("open failed");
    return dev;
}

int main() {
    try {
        auto device = open_device(7);
        std::cout << "capture on device " << device->id << '\n';
        throw std::runtime_error("capture failed");
    } catch (const std::exception& e) {
        std::cout << e.what() << '\n';
    }
}
```

```text
open 7
capture on device 7
close 7
capture failed
```

DevicePtr 的析构会调用 DeviceDeleter，而 DeviceDeleter 调用 SDK 的释放函数。这样就能使用标准库现成的移动语义和异常安全机制，不需要手写完整的资源拥有类。若底层句柄是整数、文件描述符或另有无效值约定，通常封装成一个小的 move-only 类会更清楚。

### 完整示例：手写 move-only 句柄拥有者

```cpp
#include <iostream>
#include <utility>

// Mock API: a non-negative integer is a valid handle.
void close_handle(int h) noexcept {
    std::cout << "close " << h << '\n';
}

class Handle {
public:
    explicit Handle(int h) noexcept : h_(h) {}
    ~Handle() noexcept { reset(); }

    Handle(const Handle&) = delete;
    Handle& operator=(const Handle&) = delete;

    Handle(Handle&& other) noexcept : h_(other.release()) {}

    Handle& operator=(Handle&& other) noexcept {
        if (this != &other) {
            reset();             // Release our previous resource.
            h_ = other.release();
        }
        return *this;
    }

    int get() const noexcept { return h_; }

    int release() noexcept {
        int old = h_;
        h_ = -1;
        return old;
    }

    void reset() noexcept {
        if (h_ >= 0) close_handle(h_);
        h_ = -1;
    }

private:
    int h_;
};

int main() {
    Handle a(10);
    Handle b(20);
    b = std::move(a);
    std::cout << "a=" << a.get() << " b=" << b.get() << '\n';
}  // Only b owns handle 10 now.
```

```text
close 20
a=-1 b=10
close 10
```

此模型中，构造函数接管已经取得的句柄，-1 表示不拥有资源。拷贝被禁止，移动将资源转移给新对象并清空旧拥有者，析构只释放有效句柄。实际驱动通常还要定义打开失败处理、线程退出及关闭错误的策略。

对于 FPGA/相机 SDK，有一个重要区别：**拥有 DMA 缓冲区和硬件是否还在访问该缓冲区，是两件不同的事。** 析构前必须依据驱动协议先停止或取消传输，等待完成并确认没有异步回调可能继续引用该缓冲区，然后才能释放资源。单靠 unique_ptr 无法实现这一硬件同步。

## 7. 资源获取失败与异常安全

如果构造函数抛出异常，那么这个最外层对象没有成功构造，它自己的析构函数不会执行。但是此前已经成功构造的基类和成员对象会按逆序析构。

因此，在构造函数中连续获取多个资源时，应该让每一个成功获得的资源立即进入 RAII 成员，而不是先存放在裸指针中，指望最外层析构函数最终清理全部资源。

```cpp
#include <iostream>
#include <stdexcept>

struct Buffer {
    Buffer() { std::cout << "acquire buffer\n"; }
    ~Buffer() { std::cout << "release buffer\n"; }
};

struct Session {
    Buffer buffer;  // Successfully constructed before the constructor body.

    Session() {
        std::cout << "initialize sensor\n";
        throw std::runtime_error("sensor init failed");
    }

    ~Session() { std::cout << "close session\n"; }
};

int main() {
    try {
        Session session;
    } catch (const std::exception& e) {
        std::cout << e.what() << '\n';
    }
}
```

```text
acquire buffer
initialize sensor
release buffer
sensor init failed
```

输出没有 close session，因为 Session 构造失败；Buffer 已经成功构造，因此仍会析构。成员应按实际依赖顺序声明，例如先声明设备拥有者，再声明依赖该设备的缓冲区或会话拥有者，以便析构时先释放依赖资源，再关闭设备。成员初始化顺序取决于成员声明顺序，不是初始化列表的书写顺序。

RAII 有助于提供异常安全的资源释放，但不等于任何操作都能自动回滚。若操作已经修改文件内容、提交寄存器或发送网络数据，还需要按照业务协议设计补偿、事务或明确的错误恢复。

## 8. Rule of Zero / Rule of Five

优先遵循 Rule of Zero：如果类只包含 vector、string、unique_ptr、文件流等已经管理资源的成员，通常不需要手动编写析构、复制和移动函数。编译器依据成员语义生成或删除特殊成员函数。

若类必须直接拥有底层资源，需要统一考虑 Rule of Five：析构函数、复制构造、复制赋值、移动构造和移动赋值。并不是五个函数都必须实现，而是要明确它们的有效语义。像 Handle 这样的独占句柄，通常应禁止复制并支持 noexcept 移动；真正需要复制时，应考虑底层资源是否支持复制、深拷贝或共享。

| 常见错误 | 正确思路 |
| --- | --- |
| 默认复制拥有裸指针的类 | 禁止复制或实现正确的复制策略 |
| 移动后旧拥有者仍持有句柄 | 将源对象重置为空或无效状态 |
| 释放函数与获取函数不配对 | 严格遵守资源协议，如 fopen / fclose |
| 析构函数可能抛异常 | 清理路径应不抛异常；重要关闭错误由显式接口报告 |
| 用 release 代替 reset | release 只移交所有权，不执行释放 |
| 返回局部 RAII 对象内部的借用指针 | 返回拥有者或确保资源寿命足够长 |
| 忘记等待 DMA 或异步任务结束 | 先确认资源不再被访问，再释放资源 |

## 9. RAII 与垃圾回收有什么区别？

RAII 主要依赖确定的对象生命周期与析构；普通自动对象通常在退出作用域的那个时刻立即执行清理。垃圾回收一般负责回收不可达对象的内存，回收时机并不一定可预测，也不能替代文件、锁、设备句柄等要求及时归还的资源管理协议。shared_ptr 使用引用计数，也并非通用垃圾回收机制；循环强引用可能使对象一直不能被销毁。

## 10. 实际开发时的选择顺序

1. 能用值对象或标准容器，就不用裸 new/delete。
2. 需要独占动态对象时，使用 unique_ptr；仅借用时传引用或非拥有指针。
3. 资源是文件或互斥锁时，优先使用标准库提供的 RAII 类。
4. 资源来自 C 风格 SDK 时，根据句柄类型选用自定义 deleter 或 move-only 封装。
5. 资源有多个依赖项时，在获取后立即交给 RAII 成员，并按依赖关系安排成员声明顺序。
6. 有异步 I/O、线程、DMA 时，将停止、等待、释放的顺序纳入资源管理设计。

## 注意事项

> 记住 RAII 的本质：不是让某个指针自己变聪明，而是让资源拥有者承担释放责任。只要对象能按正确的生命周期析构，正常路径、提前 return 和异常栈展开就可以共享同一条清理路径。析构应避免抛异常，而硬件同步、关闭错误和业务回滚仍需要显式设计。
