import { expect, test } from '@playwright/test'

test.describe('AI 学习笔记 homepage', () => {
  test('renders the Argo-inspired learning homepage without horizontal overflow', async ({ page }, testInfo) => {
    await page.goto('/')

    await expect(page.getByRole('heading', { name: 'AI 学习笔记' })).toHaveCount(0)
    await expect(page.getByText('AI 学习笔记')).toHaveCount(0)
    await expect(page.locator('.VPNavBarTitle').getByText('首页')).toBeVisible()
    await expect(page.getByText('像博客一样记录 AI 学习过程')).toHaveCount(0)
    await expect(page.getByText('Learning blog')).toHaveCount(0)
    await expect(page.getByRole('link', { name: '进入 Superpowers' })).toHaveCount(0)
    await expect(page.getByText('AI Learning Lab')).toHaveCount(0)
    await expect(page.getByText('Directory map')).toHaveCount(0)
    await expect(page.getByText('How it grows')).toHaveCount(0)
    await expect(page.getByText('Latest note')).toHaveCount(0)
    await expect(page.locator('.home-lab')).toHaveCount(0)
    await expect(page.locator('.hero-panel')).toHaveCount(0)
    await expect(page.locator('.hero-actions')).toHaveCount(0)
    await expect(page.locator('.hero-board')).toHaveCount(0)
    await expect(page.locator('.topic-card')).toHaveCount(1)
    await expect(page.getByRole('link', { name: /Superpowers 学习/ })).toBeVisible()
    await expect(page.getByRole('link', { name: /工具链记录/ })).toHaveCount(0)
    await expect(page.getByRole('link', { name: /学习日志/ })).toHaveCount(0)
    await expect(page.locator('.log-strip')).toHaveCount(0)
    await expect(page.locator('.note-method')).toHaveCount(0)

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
    await expect(page.locator('.VPDoc h1').filter({ hasText: 'Superpowers 学习' })).toBeVisible()
    await expect(page.locator('.post-card')).toHaveCount(4)
    await expect(page.getByRole('link', { name: /Brainstorming：先把需求想清楚/ })).toBeVisible()
  })

  test('opens a superpowers article from the category page', async ({ page }) => {
    await page.goto('/superpowers/')
    await page.getByRole('link', { name: /Brainstorming：先把需求想清楚/ }).click()
    await expect(page).toHaveURL(/\/superpowers\/brainstorming/)
    await expect(page.locator('.VPDoc h1').filter({ hasText: 'Brainstorming：先把需求想清楚' })).toBeVisible()
  })
})
