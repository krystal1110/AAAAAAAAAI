# AGENTS.md

这份文件约束所有在本仓库工作的 AI agent。开始任何修改前先读它，并优先遵守离当前文件最近的 `AGENTS.md`。

## 项目定位

这是一个用 VitePress 搭建的 AI 学习博客。

- 当前公开内容只保留一个分类：`Superpowers`。
- 首页只展示分类入口卡片，不展示 hero、大标题、最新文章、路线图或目录说明。
- `docs/superpowers/` 下是一篇篇文章；`docs/superpowers/index.md` 是分类页文章列表。

## 内容结构

- 首页入口由 `docs/.vitepress/theme/components/DirectoryHome.vue` 渲染。
- 分类元数据由 `scripts/generate-directory-index.mjs` 从 `docs/*/index.md` 生成到 `docs/.vitepress/generated/directories.json`。
- 新增 Superpowers 文章时：
  - 在 `docs/superpowers/` 下新增 Markdown 文件。
  - 在 `docs/superpowers/index.md` 的 `.post-list` 中添加文章卡片。
  - 在 `docs/.vitepress/config.ts` 的 `/superpowers/` sidebar 中添加链接。
  - 如一级目录发生变化，运行 `npm run generate:directories`。

## 视觉与交互规则

- 首页保持极简：只能有 `Category` 分类卡片。
- 不要在首页重新添加这些内容，除非用户明确要求：
  - `AI 学习笔记` 正文大标题
  - `Learning blog`
  - `Latest note`
  - `进入 Superpowers` 按钮
  - `Directory map`
  - `How it grows`
- 顶部导航左侧显示 `首页`，右侧保留 `Superpowers`。
- 视觉风格延续当前 Argo-like 手感：暖色纸面、粗黑描边、硬阴影、少量柔和色块。
- 避免装饰性渐变球、复杂营销式 hero、嵌套卡片和无关插画。
- 移动端和桌面端都不能出现横向滚动或文字溢出。

## 工作方式

- 先看现有文件和测试，再改代码。不要凭记忆改。
- 使用仓库现有模式，不引入新框架或新构建工具。
- 手工编辑文件时使用 patch 类方式，保持改动小而集中。
- 不要改动 `docs/.vitepress/dist/`，它是构建产物。
- 不要回滚用户或其他 agent 的无关改动。
- 如果用户只是要求重启本地服务，直接处理服务，不要顺手改代码。

## 常用命令

```bash
npm run generate:directories
npm run verify:content
npm run verify:structure
npm run verify:theme
npm run docs:build
npm run test:e2e
```

本地开发服务：

```bash
npm run docs:dev -- --host 127.0.0.1
```

默认预览地址是 `http://127.0.0.1:5173/`。

## 验证要求

- 内容或导航变化：至少运行 `npm run verify:content` 和 `npm run verify:structure`。
- 视觉或组件变化：至少运行 `npm run verify:theme`、`npm run docs:build`、`npm run test:e2e`。
- 改首页时，检查 Playwright 生成的 desktop/mobile 截图。
- 最终回复用户前，说明实际跑过的验证命令和结果。

## Git 规则

- 只提交与当前请求相关的文件。
- 提交前确认 `git status --short`。
- 如果需要提交，使用格式：`feat(scope): subject` 或 `fix(scope): subject`。
- subject 使用英文小写，尽量不超过 20 个字符，不加句号。

## 沟通规则

- 默认用中文回复。
- 简短说明你正在做什么和为什么。
- 能自己从仓库里确认的事情不要反复问用户。
- 遇到不确定或会改变产品方向的问题，再向用户确认。
