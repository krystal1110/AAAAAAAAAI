import { existsSync, readFileSync } from 'node:fs'

const failures = []

function assert(condition, message) {
  if (!condition) failures.push(message)
}

function read(path) {
  assert(existsSync(path), `${path} exists`)
  return existsSync(path) ? readFileSync(path, 'utf8') : ''
}

const themeEntry = read('docs/.vitepress/theme/index.ts')
assert(themeEntry.includes("import DefaultTheme from 'vitepress/theme'"), 'theme imports VitePress default theme')
assert(themeEntry.includes("import DirectoryHome from './components/DirectoryHome.vue'"), 'theme imports the directory home component')
assert(themeEntry.includes("import './custom.css'"), 'theme imports custom CSS')
assert(themeEntry.includes('extends: DefaultTheme'), 'theme extends the default theme')
assert(themeEntry.includes("app.component('DirectoryHome', DirectoryHome)"), 'theme registers the directory home component')

const css = read('docs/.vitepress/theme/custom.css')
const tokens = [
  '--lab-bg',
  '--lab-paper',
  '--lab-ink',
  '--lab-muted',
  '--lab-line',
  '--lab-red',
  '--lab-mint',
  '--lab-blue',
  '--lab-yellow',
  '--lab-purple',
  '--lab-shadow'
]

for (const token of tokens) {
  assert(css.includes(token), `custom.css defines ${token}`)
}

const requiredSelectors = [
  '.home-lab',
  '.hero-panel',
  '.hero-board',
  '.board-card',
  '.topic-grid',
  '.topic-card',
  '.log-strip',
  '.note-method'
]

for (const selector of requiredSelectors) {
  assert(css.includes(selector), `custom.css styles ${selector}`)
}

assert(css.includes('box-shadow: 6px 6px 0 var(--lab-shadow)'), 'theme uses hard tactile shadows')
assert(css.includes('border: 3px solid var(--lab-line)'), 'theme uses thick dark borders')
assert(css.includes('letter-spacing: 0'), 'theme keeps letter spacing at zero')
assert(!css.includes('vw'), 'theme avoids viewport-scaled font sizing')

if (failures.length > 0) {
  console.error('Theme verification failed:')
  for (const failure of failures) console.error(`- ${failure}`)
  process.exit(1)
}

console.log('Theme verification passed')
