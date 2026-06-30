# Verification：先验证再收尾

Verification Before Completion 是收尾前的刹车。

它要求我在说“完成”之前，先运行能证明结果的命令，并且读完输出。对这个文档站来说，最基本的是内容校验、结构校验、主题校验、生产构建和浏览器测试。

## 我会保留的检查

- `npm run verify:content`
- `npm run verify:structure`
- `npm run verify:theme`
- `npm run docs:build`
- `npm run test:e2e`

## 这篇的复盘点

完成感不等于完成。只有最新命令输出能证明当前状态。
