# CppRecall

离线 C++ 语法速查与示例知识库，面向日常开发、算法复习和工程实践。

## M1

- Tauri 2 + React + TypeScript + Vite 桌面应用
- Markdown 知识库随前端构建打包，不需要联网、数据库或服务端
- 支持中文/英文关键词、符号、正文搜索；匹配标题和标签优先
- 分类浏览、示例阅读、代码高亮与复制、关联条目
- 收藏、最近阅读、浅色/深色主题保存在当前应用的本地存储
- Ctrl+K 聚焦搜索，Enter 打开当前匹配结果，Esc 清空搜索
- C++ 示例覆盖语言基础、面向对象、现代 C++、STL 容器、STL 算法、数据结构及工程实践

## M2（v0.2.0）

左侧选择「算法演示」，或在带有「▷ 演示」标记的条目中切换「语法速查 / 交互演示」。目前有 **10 种不同的演示**：

| 演示 | 自定义输入 | 执行状态 |
| --- | --- | --- |
| 冒泡排序、插入排序、快速排序 | 0–16 个整数 | 柱形/数组、比较、交换、有序区间、pivot |
| 二分查找（lower_bound） | 非递减数组、目标值 | 半开区间 lo/hi、mid、结果 |
| BFS、DFS | 1–9 个顶点、无向边、起点 | 图中活动边、队列/递归栈、访问顺序、BFS 距离 |
| vector | 初始数据、push/pop/insert/erase/set 操作序列 | 元素搬移、下标、size |
| stack、queue | 初始数据、push/pop 操作序列 | LIFO/FIFO、top/front/back、空读保护 |
| 环形 FIFO | 1–12 个槽位、push/pop 操作序列 | 物理槽位、head/tail、count、满/空保护与回绕 |

每个演示均支持暂停/播放、上一步/下一步、进度跳转、速度控制、恢复默认和自定义输入。排序和搜索支持随机数组。点击「专注模式」可以收起导航与条目列表，在足够宽的窗口中并排观察演示状态与同步高亮的 C++ 核心片段；Esc 可退出。完整可编译示例仍保存在速查条目中。
交互演示通过 TypeScript 执行等价教学逻辑，不在程序中编译或运行任意 C++。图演示使用无向图及升序邻居；环形 FIFO 是单线程教学模型，不代表 CDC 或并发 FIFO。

操作序列示例：`push 10, push 20, pop`；vector 还可使用 `insert 1 9, erase 2, set 0 7`。修改输入后点击「生成演示」重新计算步骤。输入上限是为保证桌面演示的可读性及响应速度设置的，不是 C++ 容器的真实容量限制。

## M3（v0.3.0）

新增个人知识库、代码片段与更多内置参考内容，目前 **48 个内置知识条目、14 种交互演示**。

### 个人库

- 「我的条目」支持新建、编辑、预览及删除 Markdown 笔记（允许纯文字笔记）；个人条目参与全库分类、关键词、收藏与最近阅读。内置条目可通过「另存笔记」复制为个人条目，不改变原文。
- 「代码片段」支持手动创建、编辑、搜索、复制、独立导出及删除。在速查代码块上点击「保存片段」可保留来源、关键词和自定义备注。
- 侧栏「导入」支持多份 UTF-8 Markdown（带 front matter 或普通 Markdown）及 CppRecall JSON 备份。导入先验证、预览数量，确认后合并；重复 ID 默认跳过，不改写内置条目或已保存笔记。普通 Markdown 暂归类为工程实践，语言标准 C++11，可随后修改。
- 「备份导出」导出个人条目和代码片段的 JSON 快照；个人条目可单独导出 Markdown。当前备份不包含收藏/最近阅读/主题设置。
- 不再需要重新构建才能创建个人条目。Windows Tauri 数据保存在应用的 app_data_dir（通常为 `%APPDATA%\com.cpprecall.desktop\personal-library.json`）；写入先写临时文件并刷盘，再替换当前快照。读取/校验失败时禁止写入；检测到其他窗口修改时拒绝覆盖，需要重启读取。网页版开发预览使用 localStorage，数据与桌面端相互独立。
- 个人数据体积上限 4 MiB，个人条目与片段最多各 1000 个；定期备份后可精简库。

### 知识与算法扩展

- C++17：optional、variant、string_view、if constexpr、clamp。
- C++20：span、concepts、ranges/views。
- C++23：expected、byteswap。
- 工程实践：bitset、chrono、限幅和端序等。
- 新演示：单向链表（next 指针更新）、完全二叉树（先序遍历）、开放寻址哈希表（冲突探测，不包含删除）、爬楼梯动态规划（状态转移）。

### 测试

除现有 TypeScript 测试外，使用 `cargo test --manifest-path src-tauri/Cargo.toml` 检查快照替换与冲突保护。内置 C++ 示例由 `npm.cmd run test:cpp` 编译并比对输出，C++23 示例需要支持相应功能的编译器及标准库。

## 知识库扩充（v0.3.1，独立内容包 0.1.0）

目前内置 **156 个知识条目、10 个分类、14 种交互演示**，覆盖 C++98 至 C++23，全部采用可独立维护的中文 Markdown。相比 M3，进一步补充基础语法与对象生命周期、现代 C++、字符串和 I/O、STL 容器及算法、经典算法、并发和 FPGA/CModel 工程示例。每篇包含完整的 C++ 示例、预期输出及注意事项；常用接口增加了 API 速查表。

| 分类 | 条目数 |
| --- | ---: |
| 语言基础 | 24 |
| 面向对象 | 10 |
| 现代 C++ | 27 |
| 字符串与 I/O | 9 |
| STL 容器 | 14 |
| STL 算法 | 22 |
| 数据结构 | 19 |
| 并发编程 | 8 |
| 数值计算 | 8 |
| 工程实践 | 15 |

### v0.3.2（独立内容包 0.1.1）

RAII 与对象生命周期条目扩充为 10 个主题和 7 个可编译的 C++11 示例，包括析构顺序、独占所有权、文件及锁管理、SDK 句柄封装、构造失败和 DMA 资源生命周期。知识条目总数保持 156，已有 RAII 条目 ID 不变，收藏与关联关系保留。

知识包可以单独导出（不包含个人数据或可执行程序）：

```powershell
npm.cmd run pack:knowledge
# 单独指定知识包版本（不改变软件版本）
npm.cmd run pack:knowledge -- --version 0.2.0
```

输出位于 `artifacts/cpprecall-core-zh-cn-0.1.1.zip`。软件当前仍读取内置知识库；ZIP 的安装、切换和更新接口计划后续开发，见 [知识包格式与加载器规划](docs/KnowledgePack.md)。

## 开发环境

需要 Node.js、Rust stable、Windows WebView2 及 Visual Studio C++ Build Tools（MSVC）。
首次安装依赖和构建可能需要网络，运行已打包的应用不需要网络。

```powershell
npm.cmd ci
npm.cmd run dev
```

前端开发预览： http://127.0.0.1:5193

```powershell
# 桌面开发
npm.cmd run tauri -- dev
# 前端生产构建
npm.cmd run build
# Windows 安装包
npm.cmd run tauri -- build
```

安装包通常位于 `src-tauri/target/release/bundle/nsis/`。

## 提交与发布

在仓库根目录运行以下命令（软件版本由 package.json 自动读取）：

```powershell
# 仅验证并生成知识包，不提交或推送
.\scripts\release.ps1

# 检查、提交、推送 main 和版本 tag，触发 GitHub Actions 发布
.\scripts\release.ps1 -Publish
```

需要通过 HTTPS 代理推送时（仅影响本次命令，不修改 origin）：

```powershell
.\scripts\release.ps1 -Publish -PushUrl https://github.com/mingfeii/CppRecall.git -HttpProxy http://127.0.0.1:7890
```

发布前确保 `package.json`、`package-lock.json`、`src-tauri/Cargo.toml`、`src-tauri/Cargo.lock` 和 `src-tauri/tauri.conf.json` 的软件版本一致。发布脚本会将当前工作区修改提交，请先检查 `git status`。脚本不会强制推送或覆盖已有 tag。

推送 `v*` tag 后，`.github/workflows/release.yml` 自动使用 Windows runner 构建 NSIS 安装包和独立知识 ZIP，通过 GitHub Releases 发布两个资产。请在仓库 Actions 页面检查构建结果，成功后从 Releases 下载。知识包尚不支持运行时安装，因此当前安装包仍内置完整知识库。

## 测试

```powershell
npm.cmd test
npm.cmd run typecheck
npm.cmd run test:cpp
```

最后一项需要 Python 与 g++ 或 clang++，会按条目标注的 C++ 标准编译、运行完整示例、比对条目中对应的 text 围栏输出示例，并在临时目录处理输出文件。它验证示例可编译、正常退出且输出匹配，不替代算法边界测试。

## 增加知识条目

在 `knowledge/` 中增加一个 Markdown 文件，重启开发服务器或重新构建应用即可收录。

```markdown
---
id: my-entry
title: 条目名称
category: 语言基础
standard: C++11
summary: 一句话描述
tags: keyword, 中文关键词
related: references, const
---

## 用法与原理

说明语义与使用方式。

## 完整示例

    在这里放置 cpp 围栏代码块及完整 main。

## 注意事项

> 常见错误与边界情况。
```

`id` 必须唯一，`related` 指向已存在的条目 ID。分类与标准必须使用现有枚举。
M1 Markdown 渲染器安全地以 React 元素渲染有限语法：标题、段落、粗体、斜体、内联代码、围栏代码、平面列表、表格、引用。不执行 HTML 或脚本。

## 目录

```text
knowledge/       Markdown 知识条目
src/             React 前端、搜索与解析逻辑
src/demos/       纯 TypeScript 算法步骤生成器和输入校验
src/personal/    个人库模型、导入校验和持久化接口
src/components/AlgorithmDemo.tsx  交互播放器及可视状态
src-tauri/       Tauri Rust 桌面配置
tests/           前端核心逻辑测试
scripts/         C++ 示例验证脚本
```

## 后续

后续计划：M4 独立知识包装载、版本管理与更新接口。Android 移植暂缓。当前不依赖在线服务、不运行用户输入的任意 C++；内置知识库修改后需重新构建，个人库无需重新构建。
