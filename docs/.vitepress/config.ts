import { defineConfig } from 'vitepress'
import { readFileSync } from 'node:fs'

const base = process.env.VITEPRESS_BASE ?? (process.env.NODE_ENV === 'production' ? '/AAAAAAAAAI/' : '/')
const directories = JSON.parse(readFileSync(new URL('./generated/directories.json', import.meta.url), 'utf8')) as Array<{
  slug: string
  title: string
}>

export default defineConfig({
  title: 'AI 学习笔记',
  description: '像博客一样记录 AI 学习过程。',
  lang: 'zh-CN',
  base,
  cleanUrls: true,
  lastUpdated: true,
  themeConfig: {
    siteTitle: 'AI 学习笔记',
    search: { provider: 'local' },
    nav: [
      { text: '首页', link: '/' },
      { text: 'Superpowers', link: '/superpowers/' }
    ],
    sidebar: {
      '/superpowers/': [
        {
          text: 'Superpowers',
          items: [
            { text: '分类首页', link: '/superpowers/' },
            { text: 'Brainstorming', link: '/superpowers/brainstorming' },
            { text: 'TDD', link: '/superpowers/test-driven-development' },
            { text: 'Systematic Debugging', link: '/superpowers/systematic-debugging' },
            { text: 'Verification', link: '/superpowers/verification-before-completion' }
          ]
        }
      ],
      '/': [
        {
          text: '分类',
          items: directories.map((entry) => ({
            text: entry.title,
            link: `/${entry.slug}/`
          }))
        }
      ]
    },
    outline: {
      label: '本页内容'
    },
    docFooter: {
      prev: '上一页',
      next: '下一页'
    },
    lastUpdated: {
      text: '最后更新',
      formatOptions: {
        dateStyle: 'medium',
        timeStyle: 'short'
      }
    }
  }
})
