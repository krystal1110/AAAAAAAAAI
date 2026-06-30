import { defineConfig } from 'vitepress'

const base = process.env.VITEPRESS_BASE ?? (process.env.NODE_ENV === 'production' ? '/AAAAAAAAAI/' : '/')

export default defineConfig({
  title: 'AI Learning Lab',
  description: '记录我学习 LLM、Agent、RAG、Prompt、论文和 AI 工具链的路线、笔记与实验。',
  lang: 'zh-CN',
  base,
  cleanUrls: true,
  lastUpdated: true,
  srcExclude: ['superpowers/**'],
  themeConfig: {
    siteTitle: 'AI Learning Lab',
    search: { provider: 'local' },
    nav: [
      { text: '开始学习', link: '/start-here/' },
      { text: '主题', link: '/llm/' },
      { text: '日志', link: '/logs/' }
    ],
    sidebar: {
      '/': [
        {
          text: '起点',
          items: [
            { text: '学习路线', link: '/start-here/' }
          ]
        },
        {
          text: '核心主题',
          items: [
            { text: 'LLM 基础', link: '/llm/' },
            { text: 'Prompt Engineering', link: '/prompt/' },
            { text: 'Agent 工作流', link: '/agents/' },
            { text: 'RAG 知识库', link: '/rag/' }
          ]
        },
        {
          text: '阅读与实践',
          items: [
            { text: '论文阅读', link: '/papers/' },
            { text: '工具链记录', link: '/tools/' },
            { text: '学习日志', link: '/logs/' }
          ]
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
