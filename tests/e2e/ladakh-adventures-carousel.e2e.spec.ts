import { test, expect } from '@playwright/test'

test.describe('LadakhAdventures carousel block on home page', () => {
  test('displays three tour cards at a time on desktop with prev/next and indicator controls', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 })
    await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' })

    const heading = page.getByRole('heading', { name: 'Adventure Rides 2026' })
    await heading.scrollIntoViewIfNeeded()
    await expect(heading).toBeVisible()

    const section = heading.locator('xpath=ancestor::div[contains(@class, "container")][1]')
    const prevBtn = section.locator('button[aria-label="Previous slide"]')
    const nextBtn = section.locator('button[aria-label="Next slide"]')
    const dots = section.locator('button[aria-label^="Go to slide "]')

    await expect(prevBtn).toBeVisible()
    await expect(nextBtn).toBeVisible()

    const dotCount = await dots.count()
    expect(dotCount).toBeGreaterThan(1)

    // Verify carousel viewport clips to 3 cards wide on desktop
    const viewport = section.locator('div.overflow-hidden.w-full').first()
    await expect(viewport).toBeVisible()

    // Pause autoplay by hovering and reset to first slide
    await viewport.hover()
    await dots.nth(0).click()

    const getTrackX = () =>
      viewport.evaluate((vp) => {
        const track = vp.firstElementChild as HTMLElement
        return new DOMMatrixReadOnly(getComputedStyle(track).transform).m41
      })

    await expect.poll(async () => Math.abs(await getTrackX())).toBeLessThan(2)

    const metrics = await viewport.evaluate((vp) => {
      const vpRect = vp.getBoundingClientRect()
      const track = vp.firstElementChild as HTMLElement | null
      const slides = track ? Array.from(track.children) : []
      const visibleSlides = slides.filter((slide) => {
        const r = slide.getBoundingClientRect()
        return r.left >= vpRect.left - 2 && r.right <= vpRect.right + 2
      })
      const slideHrefs = slides.map(
        (slide) => slide.querySelector('a[href^="/bike-tours/"]')?.getAttribute('href') || '',
      )
      return {
        totalSlides: slides.length,
        visibleSlidesCount: visibleSlides.length,
        firstSlideWidth: slides[0]?.getBoundingClientRect().width || 0,
        viewportWidth: vpRect.width,
        slideHrefs,
      }
    })

    expect(metrics.totalSlides).toBe(5)
    expect(metrics.visibleSlidesCount).toBe(3)
    expect(Math.abs(metrics.firstSlideWidth - metrics.viewportWidth / 3)).toBeLessThan(4)
    for (const href of metrics.slideHrefs) {
      expect(href).toMatch(/ladakh|leh/)
      expect(href).not.toMatch(/rajasthan|nepal|bhutan/)
    }

    await nextBtn.click()
    await expect.poll(async () => await getTrackX()).toBeLessThan(-100)

    await prevBtn.click()
    await expect.poll(async () => Math.abs(await getTrackX())).toBeLessThan(2)

    // Navigate via indicator dot
    await dots.nth(dotCount - 1).click()
    await expect.poll(async () => await getTrackX()).toBeLessThan(-100)
  })
})
