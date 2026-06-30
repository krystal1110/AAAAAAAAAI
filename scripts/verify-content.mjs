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
assert(homepage.includes('title: AI 学习笔记'), 'homepage uses the less product-like title')
assert(homepage.includes('<DirectoryHome />'), 'homepage renders the directory-driven component')
assert(!homepage.includes('AI Learning Lab'), 'homepage no longer uses AI Learning Lab copy')

const requiredPages = [
  ['docs/404.md', '页面走丢了'],
  ['docs/superpowers/index.md', 'Superpowers 学习'],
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

const generatedText = read('docs/.vitepress/generated/directories.json')
try {
  const directories = JSON.parse(generatedText)
  assert(Array.isArray(directories), 'generated directory index is an array')
  const slugs = directories.map((entry) => entry.slug)
  for (const slug of ['superpowers', 'tools', 'logs']) {
    assert(slugs.includes(slug), `generated directory index includes ${slug}`)
  }
  for (const entry of directories) {
    assert(entry.href === `${entry.slug}/`, `${entry.slug} uses a relative homepage href`)
  }
} catch (error) {
  failures.push(`generated directory index is valid JSON: ${error.message}`)
}

if (failures.length > 0) {
  console.error('Content verification failed:')
  for (const failure of failures) console.error(`- ${failure}`)
  process.exit(1)
}

console.log('Content verification passed')
