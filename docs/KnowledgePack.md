# CppRecall 知识包（格式草案 v1）

知识内容和软件独立发布：桌面程序继续附带默认 Markdown 知识库，独立内容包可存档或随软件一起发布。内容包不是可执行文件，不携带脚本、二进制程序或个人笔记。

## 当前导出

- `npm.cmd run pack:knowledge` 导出 `artifacts/cpprecall-core-zh-cn-0.1.1.zip`（RAII 专题扩充版）。
- 自定义内容版本：`npm.cmd run pack:knowledge -- --version 0.2.0`。
- 导出前使用 `npm.cmd test` 验证条目元数据及关联关系，使用 `npm.cmd run test:cpp` 验证 C++ 示例。
- 软件版本与知识库版本独立；`schema_version` 只在数据格式发生不兼容改变时升级。

## ZIP 结构

```text
manifest.json
entries/
  vector.md
  string.md
  ...
```

`manifest.json` 包含 format（固定为 cpprecall-knowledge-pack）、schema_version（1）、pack_id、version、locale、entry_count、entries。每个 entries 记录包含稳定 ID、ZIP 内 Markdown 路径和 UTF-8 文件的 SHA-256。哈希用于完整性校验，不是数字签名或身份认证。

Markdown 使用现有 front matter：id、title、category、standard、summary、tags、related，其后为正文；tags、related 为逗号分隔列表。ID 不随标题改变，确保关联、收藏及演示绑定稳定。正文仅为参考内容，代码默认不在应用中执行。

## 后续加载器（尚未实现）

1. Tauri 文件选择器选择 ZIP；Rust 层检查路径、条目数量、解压后大小上限及 manifest 字段，拒绝重复文件名、非预期文件和未知 schema。
2. 检查每个 Markdown 的摘要、ID、分类、标准、关联关系和可解析性；完整校验成功后才原子切换激活包，失败保留原知识库。
3. 将已安装包存入本地应用数据目录，启动时加载已激活包；不存在或损坏时回退到内置知识库，个人笔记与片段独立保存。
4. 同一个 pack_id 的更新保持已有 ID，避免丢失收藏；未来支持多包时须定义命名空间、跨包关联及冲突策略。
5. 交互演示仍由软件代码提供；知识包只能通过已知条目 ID 关联内置演示，不能注入可执行逻辑。

当前只完成独立导出；现有桌面程序尚不能直接安装或切换该 ZIP，需要下一阶段实现加载接口与管理界面。
