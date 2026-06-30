import { expect, test } from '@playwright/test'

test.describe('AI 学习笔记 homepage', () => {
  test('renders the Argo-inspired learning homepage without horizontal overflow', async ({ page }, testInfo) => {
    await page.goto('/')

    await expect(page.getByRole('heading', { name: 'AI 学习笔记' })).toBeVisible()
    await expect(page.getByText('按 GitHub 仓库目录整理 AI 学习材料')).toBeVisible()
    await expect(page.getByText('AI Learning Lab')).toHaveCount(0)
    await expect(page.locator('.hero-board')).toBeVisible()
    await expect(page.locator('.topic-card')).toHaveCount(9)
    await expect(page.getByRole('link', { name: /Superpowers 学习/ })).toBeVisible()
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

  test('opens a directory category from the homepage', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('link', { name: /Superpowers 学习/ }).click()
    await expect(page).toHaveURL(/\/superpowers\//)
    await expect(page.getByRole('heading', { name: 'Superpowers 学习' })).toBeVisible()
  })
})
