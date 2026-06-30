import { existsSync, readFileSync } from 'node:fs'

const failures = []

function assert(condition, message) {
  if (!condition) failures.push(message)
}

function read(path) {
  assert(existsSync(path), `${path} exists`)
  return existsSync(path) ? readFileSync(path, 'utf8') : ''
}

const homepage = read('docs/index.md')
assert(homepage.includes('AI Learning Lab'), 'homepage includes the site title')
assert(homepage.includes('记录我学习 LLM、Agent、RAG、Prompt、论文和 AI 工具链的路线、笔记与实验。'), 'homepage includes the approved summary')
assert(homepage.includes('class="home-lab"'), 'homepage exposes the home-lab layout hook')
assert(homepage.includes('class="hero-board"'), 'homepage includes the learning board')
assert(homepage.includes('href="start-here/"'), 'homepage links to start-here')
assert(homepage.includes('href="logs/"'), 'homepage links to logs')

const requiredPages = [
  ['docs/404.md', '页面走丢了'],
  ['docs/start-here/index.md', 'AI 学习路线'],
  ['docs/llm/index.md', 'LLM 基础'],
  ['docs/prompt/index.md', 'Prompt Engineering'],
  ['docs/agents/index.md', 'Agent 工作流'],
  ['docs/rag/index.md', 'RAG 知识库'],
  ['docs/papers/index.md', '论文阅读'],
  ['docs/tools/index.md', '工具链记录'],
  ['docs/logs/index.md', '学习日志']
]

for (const [path, heading] of requiredPages) {
  const text = read(path)
  assert(text.includes(`# ${heading}`), `${path} includes heading "${heading}"`)
}

const sectionLinks = [
  'llm/',
  'prompt/',
  'agents/',
  'rag/',
  'papers/',
  'tools/'
]

for (const link of sectionLinks) {
  assert(homepage.includes(`href="${link}"`), `homepage links to ${link}`)
}

if (failures.length > 0) {
  console.error('Content verification failed:')
  for (const failure of failures) console.error(`- ${failure}`)
  process.exit(1)
}

console.log('Content verification passed')
