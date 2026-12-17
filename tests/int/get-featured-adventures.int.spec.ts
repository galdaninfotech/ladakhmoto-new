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

import { getCachedFeaturedAdventures } from '@/utilities/getFeaturedAdventures'

describe('getCachedFeaturedAdventures', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    findMock.mockResolvedValue({ docs: [] })
  })

  it('queries all featured biking adventures with Ladakh location without a row limit', async () => {
    await getCachedFeaturedAdventures()

    expect(getPayloadMock).toHaveBeenCalledTimes(1)
    expect(findMock).toHaveBeenCalledWith(
      expect.objectContaining({
        collection: 'bikingAdventures',
        limit: 0,
        sort: 'order',
        where: expect.objectContaining({
          and: expect.arrayContaining([
            { isFeatured: { equals: true } },
            { 'location.slug': { equals: 'ladakh' } },
          ]),
        }),
      }),
    )
  })
})
