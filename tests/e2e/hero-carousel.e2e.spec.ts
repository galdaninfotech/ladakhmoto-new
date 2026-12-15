import { test, expect, type Locator } from '@playwright/test'

async function assertWholeCircleHittable(button: Locator) {
  const box = await button.boundingBox()
  expect(box).not.toBeNull()
  if (!box) return

  const result = await button.evaluate((el) => {
    const rect = el.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const r = Math.min(rect.width, rect.height) / 2

    const blocked: Array<{ x: number; y: number; blocker: string | null }> = []
    let checked = 0

    for (let i = 0; i <= 10; i++) {
      for (let j = 0; j <= 10; j++) {
        const x = rect.left + (rect.width * i) / 10
        const y = rect.top + (rect.height * j) / 10
        // Sample strictly inside the circular boundary (2px inset from perimeter)
        if (Math.hypot(x - cx, y - cy) <= r - 2) {
          checked++
          const topEl = document.elementFromPoint(x, y)
          if (!el.contains(topEl)) {
            blocked.push({
              x: Math.round(x),
              y: Math.round(y),
              blocker: topEl
                ? `${topEl.tagName}.${typeof topEl.className === 'string' ? topEl.className : ''}`
                : null,
            })
          }
        }
      }
    }

    return { checked, blocked }
  })

  expect(result.checked).toBeGreaterThan(0)
  expect(result.blocked).toEqual([])
}

test.describe('HighImpact Hero Carousel controls', () => {
  test('whole circular area of prev/next buttons is clickable on desktop and mobile', async ({ page }) => {
    for (const viewport of [
      { width: 1280, height: 800 },
      { width: 375, height: 812 },
    ]) {
      await page.setViewportSize(viewport)
      await page.goto('http://localhost:3000', { waitUntil: 'networkidle' })

      const heroCarousel = page.locator('div.h-\\[600px\\]').first()
      const prevBtn = heroCarousel.locator('button[aria-label="Previous slide"]')
      const nextBtn = heroCarousel.locator('button[aria-label="Next slide"]')

      await expect(prevBtn).toBeVisible()
      await expect(nextBtn).toBeVisible()

      await assertWholeCircleHittable(prevBtn)
      await assertWholeCircleHittable(nextBtn)
    }
  })

  test('clicking bottom, top, left, right, and center of next/prev buttons changes slides and indicators remain clickable', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle' })

    const heroCarousel = page.locator('div.h-\\[600px\\]').first()
    const prevBtn = heroCarousel.locator('button[aria-label="Previous slide"]')
    const nextBtn = heroCarousel.locator('button[aria-label="Next slide"]')
    const indicatorDots = heroCarousel.locator('button[aria-label^="Go to slide "]')

    await expect(nextBtn).toBeVisible()
    const slideCount = await indicatorDots.count()
    expect(slideCount).toBeGreaterThan(1)

    const getActiveSlideIndex = async () => {
      return indicatorDots.evaluateAll((buttons) =>
        buttons.findIndex((btn) => btn.className.includes('border-white/60')),
      )
    }

    // Reset to slide 0 using first indicator dot
    await indicatorDots.nth(0).click()
    await expect.poll(getActiveSlideIndex).toBe(0)

    const nextBox = await nextBtn.boundingBox()
    const prevBox = await prevBtn.boundingBox()
    expect(nextBox).not.toBeNull()
    expect(prevBox).not.toBeNull()
    if (!nextBox || !prevBox) return

    const sampleOffsets = (box: { x: number; y: number; width: number; height: number }) => [
      { x: box.x + box.width / 2, y: box.y + box.height - 4 }, // bottom
      { x: box.x + box.width / 2, y: box.y + 4 }, // top
      { x: box.x + 4, y: box.y + box.height / 2 }, // left
      { x: box.x + box.width - 4, y: box.y + box.height / 2 }, // right
      { x: box.x + box.width / 2, y: box.y + box.height / 2 }, // center
    ]

    let expectedIndex = 0
    for (const pt of sampleOffsets(nextBox)) {
      await page.mouse.click(pt.x, pt.y)
      expectedIndex = (expectedIndex + 1) % slideCount
      await expect.poll(getActiveSlideIndex).toBe(expectedIndex)
    }

    for (const pt of sampleOffsets(prevBox)) {
      await page.mouse.click(pt.x, pt.y)
      expectedIndex = (expectedIndex - 1 + slideCount) % slideCount
      await expect.poll(getActiveSlideIndex).toBe(expectedIndex)
    }

    // Verify indicator dots still work
    await indicatorDots.nth(1).click()
    await expect.poll(getActiveSlideIndex).toBe(1)
  })
})
