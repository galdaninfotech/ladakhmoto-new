import { beforeEach, describe, expect, it, vi } from 'vitest'

const { findMock, getPayloadMock } = vi.hoisted(() => {
  const findMock = vi.fn()
  const getPayloadMock = vi.fn(async () => ({
    find: findMock,
  }))
  return { findMock, getPayloadMock }
})

vi.mock('payload', () => ({
  getPayload: getPayloadMock,
}))

vi.mock('@payload-config', () => ({
  default: Promise.resolve({}),
}))

import {
  getCachedFeaturedAdventures,
  getFeaturedAdventuresByLocation,
} from '@/utilities/getFeaturedAdventures'

describe('getCachedFeaturedAdventures', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    findMock.mockResolvedValue({ docs: [] })
  })

  it('getCachedFeaturedAdventures delegates to Ladakh location', async () => {
    await getCachedFeaturedAdventures()

    expect(findMock).toHaveBeenCalledWith(
      expect.objectContaining({
        where: expect.objectContaining({
          and: expect.arrayContaining([{ 'location.slug': { equals: 'ladakh' } }]),
        }),
      }),
    )
  })

  it.each(['ladakh', 'bhutan', 'nepal', 'rajasthan'])(
    'queries all featured biking adventures for %s location without a row limit',
    async (locationSlug) => {
      await getFeaturedAdventuresByLocation(locationSlug)

      expect(getPayloadMock).toHaveBeenCalledTimes(1)
      expect(findMock).toHaveBeenCalledWith(
        expect.objectContaining({
          collection: 'bikingAdventures',
          limit: 0,
          sort: 'order',
          where: expect.objectContaining({
            and: expect.arrayContaining([
              { isFeatured: { equals: true } },
              { 'location.slug': { equals: locationSlug } },
            ]),
          }),
        }),
      )
    },
  )
})
