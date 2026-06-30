import { mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'

const docsRoot = 'docs'
const outputPath = 'docs/.vitepress/generated/directories.json'
const exclude = new Set(['.vitepress'])
const accents = ['red', 'yellow', 'mint', 'blue', 'purple', 'paper']

function readIndex(slug) {
  return readFileSync(join(docsRoot, slug, 'index.md'), 'utf8')
}

function titleFromMarkdown(markdown, slug) {
  const heading = markdown.match(/^#\s+(.+)$/m)
  if (heading) return heading[1].trim()
  return slug
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}

function descriptionFromMarkdown(markdown) {
  const withoutFrontmatter = markdown.replace(/^---[\s\S]*?---\s*/m, '')
  const lines = withoutFrontmatter
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)

  const paragraph = lines.find((line) => !line.startsWith('#') && !line.startsWith('- ') && !/^\d+\./.test(line) && !line.startsWith('```'))
  return paragraph ?? '这个目录还在生长，先留下一块可继续扩展的位置。'
}

const directories = readdirSync(docsRoot)
  .filter((name) => !exclude.has(name))
  .filter((name) => statSync(join(docsRoot, name)).isDirectory())
  .filter((name) => {
    try {
      statSync(join(docsRoot, name, 'index.md'))
      return true
    } catch {
      return false
    }
  })
  .sort((a, b) => a.localeCompare(b, 'zh-Hans-CN'))
  .map((slug, index) => {
    const markdown = readIndex(slug)
    return {
      slug,
      title: titleFromMarkdown(markdown, slug),
      description: descriptionFromMarkdown(markdown),
      href: `${slug}/`,
      accent: accents[index % accents.length],
      index: String(index + 1).padStart(2, '0')
    }
  })

mkdirSync(dirname(outputPath), { recursive: true })
writeFileSync(`${outputPath}`, `${JSON.stringify(directories, null, 2)}\n`)
console.log(`Generated ${directories.length} directory entries`)
