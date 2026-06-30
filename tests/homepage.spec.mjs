import { expect, test } from '@playwright/test'

test.describe('AI Learning Lab homepage', () => {
  test('renders the Argo-inspired learning homepage without horizontal overflow', async ({ page }, testInfo) => {
    await page.goto('/')

    await expect(page.getByRole('heading', { name: 'AI Learning Lab' })).toBeVisible()
    await expect(page.getByText('记录我学习 LLM、Agent、RAG、Prompt、论文和 AI 工具链的路线、笔记与实验。')).toBeVisible()
    await expect(page.locator('.hero-board')).toBeVisible()
    await expect(page.locator('.topic-card')).toHaveCount(6)
    const heroActions = page.locator('.hero-actions')
    await expect(heroActions.getByRole('link', { name: '开始学习' })).toHaveAttribute('href', 'start-here/')
    await expect(heroActions.getByRole('link', { name: '查看日志' })).toHaveAttribute('href', 'logs/')

    const hasNoHorizontalOverflow = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)
    expect(hasNoHorizontalOverflow).toBe(true)

    const screenshot = await page.screenshot({
      path: testInfo.outputPath('homepage.png'),
      fullPage: true
    })
    expect(screenshot.length).toBeGreaterThan(50_000)
  })

  test('opens a documentation section from the homepage', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('link', { name: /LLM 基础/ }).click()
    await expect(page).toHaveURL(/\/llm\//)
    await expect(page.getByRole('heading', { name: 'LLM 基础' })).toBeVisible()
  })
})
