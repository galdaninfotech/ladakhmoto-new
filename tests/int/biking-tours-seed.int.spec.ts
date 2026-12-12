import { describe, expect, it, vi } from 'vitest'
import type { Payload, PayloadRequest } from 'payload'
import { seedBikingAdventurePosts } from '@/endpoints/seed/biking-tours/seed-biking-tours-posts'
import type { User } from '@/payload-types'

describe('seedBikingAdventurePosts', () => {
  it('formats overviewGallery items as { image } objects rather than bare media IDs', async () => {
    const createdDocs: Array<Record<string, unknown>> = []
    const create = vi.fn(async ({ data }) => {
      createdDocs.push(data)
      return { id: createdDocs.length, ...data }
    })

    const mockPayload = {
      logger: { info: vi.fn() },
      create,
    } as unknown as Payload

    const mockReq = { context: { disableRevalidate: true } } as unknown as PayloadRequest
    const mockAuthor = { id: 1, name: 'Admin' } as unknown as User

    let nextId = 1500
    const mediaMap = new Proxy<Record<string, number>>(
      {},
      {
        get(target, prop) {
          if (typeof prop === 'string') {
            if (!(prop in target)) {
              target[prop] = nextId++
            }
            return target[prop]
          }
          return Reflect.get(target, prop)
        },
      },
    )

    await seedBikingAdventurePosts({
      payload: mockPayload,
      req: mockReq,
      mediaMap,
      demoAuthor: mockAuthor,
      highlightsMap: {},
      hotelsMap: {},
      categoriesMap: {},
      locationsMap: {},
    })

    expect(create).toHaveBeenCalledTimes(8)
    for (const doc of createdDocs) {
      const overviewGallery = doc.overviewGallery as Array<{ image?: number }>
      expect(Array.isArray(overviewGallery)).toBe(true)
      expect(overviewGallery.length).toBeGreaterThan(0)
      for (const item of overviewGallery) {
        expect(typeof item).toBe('object')
        expect(item).not.toBeNull()
        expect(typeof item.image).toBe('number')
      }
    }
  })
})
