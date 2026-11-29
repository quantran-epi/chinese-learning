import { chromium } from 'playwright'

const BASE = 'http://127.0.0.1:4173/#'
const failures = []
const browser = await chromium.launch()

for (const width of [320, 390, 1280]) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, isMobile: width < 900, hasTouch: width < 900 })
  const page = await ctx.newPage()
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })
  for (const route of ['/certificates', '/', '/dictionary', '/read', '/exam', '/profile']) {
    await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle' })
    await page.locator('.app .h1').first().waitFor()
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    if (overflow > 1) failures.push(`${width}px ${route} overflow ${overflow}`)
  }
  if (errors.length) failures.push(`${width}px console: ${errors.join(' | ')}`)
  await ctx.close()
}

const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
await page.goto(`${BASE}/certificates`, { waitUntil: 'networkidle' })
const levels = await page.locator('.app > .row button.chip').allTextContents()
if (levels.length !== 7) failures.push(`expected 7 levels, got ${levels.join(',')}`)
await page.getByRole('button', { name: 'HSK 7-9' }).click()
const overview = await page.locator('.app').innerText()
if (!overview.includes('từ chuẩn cộng dồn') || !overview.includes('11,092')) failures.push('HSK7-9 overview missing target')
const weeks = await page.locator('ol.stroke-list li').count()
if (weeks !== 10) failures.push(`expected 10 weeks for HSK7-9, got ${weeks}`)
await page.getByRole('button', { name: 'HSK 1', exact: true }).click()
const firstWeek = page.locator('ol.stroke-list a').first()
await firstWeek.click()
await page.locator('button.answer').first().waitFor()
await page.waitForFunction(() => location.hash.startsWith('#/lesson/'))
if (!page.url().includes('/lesson/lesson-1')) failures.push(`lesson route wrong: ${page.url()}`)

await page.goto(`${BASE}/dictionary`, { waitUntil: 'networkidle' })
await page.getByRole('button', { name: 'HSK 7-9' }).click()
const count = await page.locator('.muted').filter({ hasText: 'kết quả' }).innerText()
if (count.startsWith('0 ')) failures.push('HSK7-9 dictionary empty')

await browser.close()
if (failures.length) {
  console.error(failures.join('\n'))
  process.exit(1)
}
console.log('HSK1-9 UI checks clean.')
