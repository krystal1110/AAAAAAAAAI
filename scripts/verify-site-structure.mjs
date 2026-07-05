import { existsSync, readFileSync } from 'node:fs'

const failures = []

function assert(condition, message) {
  if (!condition) failures.push(message)
}

function readText(path) {
  assert(existsSync(path), `${path} exists`)
  return existsSync(path) ? readFileSync(path, 'utf8') : ''
}

function readJson(path) {
  const text = readText(path)
  try {
    return text ? JSON.parse(text) : {}
  } catch (error) {
    failures.push(`${path} is valid JSON: ${error.message}`)
    return {}
  }
}

const pkg = readJson('package.json')
assert(pkg.type === 'module', 'package.json sets type module')
assert(pkg.private === true, 'package.json marks the site private')
assert(pkg.scripts?.['docs:dev'] === 'npm run generate:directories && vitepress dev docs', 'docs:dev generates directories then runs VitePress dev server')
assert(pkg.scripts?.['docs:build'] === 'npm run generate:directories && vitepress build docs', 'docs:build generates directories then runs VitePress build')
assert(pkg.scripts?.['docs:preview'] === 'npm run generate:directories && vitepress preview docs', 'docs:preview generates directories then runs VitePress preview')
assert(pkg.scripts?.['generate:directories'] === 'node scripts/generate-directory-index.mjs', 'generate:directories script is wired')
assert(pkg.scripts?.['verify:structure'] === 'node scripts/verify-site-structure.mjs', 'verify:structure script is wired')
assert(pkg.scripts?.['verify:content'] === 'node scripts/verify-content.mjs', 'verify:content script is wired')
assert(pkg.scripts?.['verify:theme'] === 'node scripts/verify-theme.mjs', 'verify:theme script is wired')
assert(pkg.scripts?.['test:e2e'] === 'playwright test', 'test:e2e runs Playwright')
assert(pkg.devDependencies?.vitepress === '^1.6.4', 'VitePress dependency is pinned to ^1.6.4')
assert(pkg.devDependencies?.['@playwright/test'] === '^1.61.1', 'Playwright dependency is pinned to ^1.61.1')

const nvmrc = readText('.nvmrc').trim()
assert(nvmrc === '24', '.nvmrc documents Node 24')

const gitignore = readText('.gitignore')
assert(gitignore.includes('node_modules/'), '.gitignore excludes node_modules')
assert(gitignore.includes('docs/.vitepress/dist/'), '.gitignore excludes VitePress dist')
assert(gitignore.includes('test-results/'), '.gitignore excludes Playwright test results')

const config = readText('docs/.vitepress/config.ts')
assert(config.includes("const base = process.env.VITEPRESS_BASE ?? (process.env.NODE_ENV === 'production' ? '/AAAAAAAAAI/' : '/')"), 'config sets local and production base paths')
assert(config.includes("readFileSync(new URL('./generated/directories.json', import.meta.url), 'utf8')"), 'config reads generated directory metadata')
assert(config.includes("search: { provider: 'local' }"), 'config enables local search')
assert(config.includes("siteTitle: '首页'"), 'config uses the site title as the home link')
assert(config.includes("link: '/superpowers/'"), 'config links the superpowers section')
assert(readText('scripts/generate-directory-index.mjs').includes("const exclude = new Set(['.vitepress'])"), 'directory generator excludes VitePress internals')

const workflow = readText('.github/workflows/deploy.yml')
assert(workflow.includes('actions/configure-pages@v5'), 'workflow configures GitHub Pages')
assert(workflow.includes('actions/upload-pages-artifact@v3'), 'workflow uploads the built site')
assert(workflow.includes('actions/deploy-pages@v4'), 'workflow deploys to GitHub Pages')
assert(workflow.includes('npm run docs:build'), 'workflow builds VitePress')
assert(workflow.includes('docs/.vitepress/dist'), 'workflow uploads the VitePress dist directory')

if (failures.length > 0) {
  console.error('Structure verification failed:')
  for (const failure of failures) console.error(`- ${failure}`)
  process.exit(1)
}

console.log('Structure verification passed')
