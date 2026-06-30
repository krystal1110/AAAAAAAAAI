import { defineConfig } from 'vitepress'
import { readFileSync } from 'node:fs'

const base = process.env.VITEPRESS_BASE ?? (process.env.NODE_ENV === 'production' ? '/AAAAAAAAAI/' : '/')
const directories = JSON.parse(readFileSync(new URL('./generated/directories.json', import.meta.url), 'utf8')) as Array<{
  slug: string
  title: string
}>

export default defineConfig({
  title: 'AI 学习笔记',
  description: '按 GitHub 仓库目录整理 AI 学习材料。',
  lang: 'zh-CN',
  base,
  cleanUrls: true,
  lastUpdated: true,
  themeConfig: {
    siteTitle: 'AI 学习笔记',
    search: { provider: 'local' },
    nav: [
      { text: '目录', link: '/' },
      { text: 'Superpowers', link: '/superpowers/' },
      { text: '日志', link: '/logs/' }
    ],
    sidebar: {
      '/': [
        {
          text: '仓库目录',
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
