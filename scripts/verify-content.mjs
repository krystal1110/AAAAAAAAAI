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
  ['docs/superpowers/brainstorming.md', 'Brainstorming：先把需求想清楚'],
  ['docs/superpowers/test-driven-development.md', 'TDD：先写会失败的测试'],
  ['docs/superpowers/systematic-debugging.md', 'Systematic Debugging：先找根因'],
  ['docs/superpowers/verification-before-completion.md', 'Verification：先验证再收尾']
]

for (const [path, heading] of requiredPages) {
  const text = read(path)
  assert(text.includes(`# ${heading}`), `${path} includes heading "${heading}"`)
}

const notFound = read('docs/404.md')
assert(notFound.includes('[Superpowers](/superpowers/)'), '404 page links to the remaining superpowers category')
assert(!notFound.includes('/start-here/'), '404 page does not link to removed categories')

const superpowers = read('docs/superpowers/index.md')
assert(superpowers.includes('class="post-list"'), 'superpowers category renders a blog-style article list')
assert(superpowers.includes('Brainstorming：先把需求想清楚'), 'superpowers category links the brainstorming article')
assert(superpowers.includes('TDD：先写会失败的测试'), 'superpowers category links the TDD article')
assert(superpowers.includes('Systematic Debugging：先找根因'), 'superpowers category links the debugging article')
assert(superpowers.includes('Verification：先验证再收尾'), 'superpowers category links the verification article')

const generatedText = read('docs/.vitepress/generated/directories.json')
try {
  const directories = JSON.parse(generatedText)
  assert(Array.isArray(directories), 'generated directory index is an array')
  assert(directories.length === 1, 'generated directory index only includes one public category')
  const slugs = directories.map((entry) => entry.slug)
  assert(slugs.length === 1 && slugs[0] === 'superpowers', 'generated directory index includes only superpowers')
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
