# AI Learning Lab

一个用 VitePress 搭建的 AI 学习文档站，用来记录 LLM、Agent、RAG、Prompt、论文和 AI 工具链的学习路线、笔记与实验。

## 本地开发

```bash
npm install
npm run docs:dev
```

开发服务默认运行在 `http://localhost:5173/`。

## 构建

```bash
npm run docs:build
```

生产构建使用 `/AAAAAAAAAI/` 作为 GitHub Pages 项目站点 base path。

## 预览

```bash
npm run docs:preview
```

如果预览生产构建，请访问带 base path 的地址，例如 `http://localhost:4173/AAAAAAAAAI/`。

## 验证

```bash
npm run verify:structure
npm run verify:content
npm run verify:theme
npx playwright install chromium
npm run test:e2e
```

Playwright 会在 desktop 和 mobile 视口检查首页，并输出截图到测试结果目录。

## 发布

推送到 `main` 后，`.github/workflows/deploy.yml` 会构建 VitePress 并部署到 GitHub Pages。仓库 Pages 设置需要使用 GitHub Actions 作为发布来源。
