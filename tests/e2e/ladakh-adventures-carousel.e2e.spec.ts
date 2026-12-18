import { test, expect } from '@playwright/test'

test.describe('LadakhAdventures carousel block on home page', () => {
  test('displays three tour cards at a time on desktop with prev/next and indicator controls', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 })
    await page.goto('http://localhost:3000', { waitUntil: 'load' })

    const heading = page.getByRole('heading', { name: 'Ladakh Adventure 2026' })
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

  test('displays Bhutan, Nepal, and Rajasthan adventure blocks below Ladakh block in order', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 })
    await page.goto('http://localhost:3000', { waitUntil: 'load' })

    const expectedBlocks = [
      { heading: 'Ladakh Adventure 2026', expectedHref: '/bike-tours/srinagar-ladakh-manali', layout: 'carousel' },
      { heading: 'Bhutan Adventures 2026', expectedHref: '/bike-tours/bhutan-adventure', layout: 'single' },
      { heading: 'Nepal Adventures 2026', expectedHref: '/bike-tours/nepal-adventure', layout: 'single' },
      { heading: 'Rajasthan Adventures 2026', expectedHref: '/bike-tours/rajasthan-adventure', layout: 'single' },
    ]

    const yPositions: number[] = []

    for (const item of expectedBlocks) {
      const h = page.getByRole('heading', { name: item.heading })
      await h.scrollIntoViewIfNeeded()
      await expect(h).toBeVisible()

      const section = h.locator('xpath=ancestor::div[contains(@class, "container")][1]')
      await expect(section.locator(`a[href="${item.expectedHref}"]`)).toBeVisible()

      const layoutEl = section.locator(`[data-layout="${item.layout}"]`)
      await expect(layoutEl).toBeVisible()

      if (item.layout === 'single') {
        const sectionBox = await section.boundingBox()
        const cardBox = await layoutEl.boundingBox()
        expect(sectionBox).not.toBeNull()
        expect(cardBox).not.toBeNull()
        if (sectionBox && cardBox) {
          expect(cardBox.width).toBeGreaterThanOrEqual(sectionBox.width - 40)
        }
      }

      const box = await h.boundingBox()
      expect(box).not.toBeNull()
      if (box) {
        yPositions.push(box.y + (await page.evaluate(() => window.scrollY)))
      }
    }

    for (let i = 1; i < yPositions.length; i++) {
      expect(yPositions[i]).toBeGreaterThan(yPositions[i - 1])
    }
  })
})
