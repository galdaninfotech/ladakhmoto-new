import { test, expect } from '@playwright/test'

test.describe('HolidayPackages block on home page', () => {
  test('renders package-specific loaded images instead of image-hero1 placeholder', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 })
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle' })

    const section = page.locator('section', { hasText: 'Holiday Packages 2026' }).last()
    await section.scrollIntoViewIfNeeded()
    await expect(section).toBeVisible()

    const cards = section.locator('a[href^="/holiday-packages/"]')
    const cardLinks = await cards.evaluateAll((links) =>
      links
        .map((a) => a.getAttribute('href') || '')
        .filter((href) => href !== '/holiday-packages'),
    )
    expect(cardLinks.length).toBeGreaterThan(0)

    const images = section.locator('img')
    const count = await images.count()
    expect(count).toBe(cardLinks.length)

    for (let i = 0; i < count; i++) {
      const img = images.nth(i)
      await expect(img).toBeVisible()

      await expect
        .poll(async () => {
          return img.evaluate((el: HTMLImageElement) => ({
            complete: el.complete,
            naturalWidth: el.naturalWidth,
            src: el.currentSrc || el.getAttribute('src') || '',
          }))
        })
        .toEqual(
          expect.objectContaining({
            complete: true,
          }),
        )

      const info = await img.evaluate((el: HTMLImageElement) => ({
        naturalWidth: el.naturalWidth,
        src: el.currentSrc || el.getAttribute('src') || '',
      }))

      expect(info.naturalWidth).toBeGreaterThan(0)
      expect(info.src).not.toContain('image-hero1')
    }
  })
})
