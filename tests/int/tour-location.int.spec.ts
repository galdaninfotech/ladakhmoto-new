import { describe, expect, it, vi } from 'vitest'
import type { Payload, PayloadRequest } from 'payload'
import { BikingAdventures } from '@/collections/BikingAdventures'
import { HolidayPackages } from '@/collections/HolidayPackages'
import { Locations } from '@/collections/Locations'
import { UltimateAdventures } from '@/collections/UltimateAdventures'
import { seedLocations } from '@/endpoints/seed/locations/seed-locations'
import { lehLadakhAdventure } from '@/endpoints/seed/biking-adventure-posts/leh-ladakh-adventure'
import { ladakhHimalayanAdventure } from '@/endpoints/seed/ultimate-adventure-posts/ladakh-himalayan-adventure'
import { allLadakhTour } from '@/endpoints/seed/holiday-packages-posts/all-ladakh-tour'
import type { User } from '@/payload-types'

describe('Locations collection and tour location field', () => {
  it('defines the Locations collection with slug "locations"', () => {
    expect(Locations.slug).toBe('locations')
    expect(Locations.labels).toEqual({
      singular: 'Location',
      plural: 'Locations',
    })

    const titleField = Locations.fields.find(
      (field) => 'name' in field && field.name === 'title',
    )
    expect(titleField).toMatchObject({
      name: 'title',
      type: 'text',
      required: true,
    })
  })

  const tourCollections = [
    { name: 'BikingAdventures', config: BikingAdventures },
    { name: 'UltimateAdventures', config: UltimateAdventures },
    { name: 'HolidayPackages', config: HolidayPackages },
  ]

  it.each(tourCollections)(
    '$name defines a hasMany relationship field named "location" pointing to "locations" before heroImage',
    ({ config }) => {
      const tabsField = config.fields.find((field) => field.type === 'tabs')
      expect(tabsField).toBeDefined()
      if (!tabsField || tabsField.type !== 'tabs') return

      const contentTab = tabsField.tabs[0]
      expect(contentTab?.fields[0]).toMatchObject({
        name: 'location',
        type: 'relationship',
        relationTo: 'locations',
        hasMany: true,
      })
      expect(contentTab?.fields[1]).toMatchObject({
        name: 'heroImage',
      })
    },
  )

  it('seedLocations creates locations and returns locationsMap keyed by slug', async () => {
    const create = vi.fn(async ({ data }) => ({ id: data.slug, ...data }))
    const mockPayload = {
      logger: { info: vi.fn() },
      create,
    } as unknown as Payload
    const mockReq = { context: { disableRevalidate: true } } as unknown as PayloadRequest

    const { locationsMap } = await seedLocations({ payload: mockPayload, req: mockReq })

    expect(create).toHaveBeenCalledTimes(12)
    expect(create).toHaveBeenCalledWith(
      expect.objectContaining({
        collection: 'locations',
        data: expect.objectContaining({ title: 'Leh', slug: 'leh' }),
      }),
    )
    expect(locationsMap['leh']).toMatchObject({ title: 'Leh', slug: 'leh' })
    expect(locationsMap['zanskar-valley']).toMatchObject({
      title: 'Zanskar Valley',
      slug: 'zanskar-valley',
    })

    const mockAuthor = { id: 1, name: 'Admin' } as unknown as User
    expect(
      lehLadakhAdventure({ mediaMap: {}, author: mockAuthor, locationsMap }).location,
    ).toEqual([
      locationsMap['ladakh'],
      locationsMap['leh'],
      locationsMap['nubra-valley'],
      locationsMap['pangong-lake'],
    ])
    expect(
      ladakhHimalayanAdventure({ mediaMap: {}, author: mockAuthor, locationsMap }).location,
    ).toContain(locationsMap['hanle'])
    expect(
      allLadakhTour({ mediaMap: {}, author: mockAuthor, hotelsMap: {}, locationsMap }).location,
    ).toContain(locationsMap['tsomoriri'])
  })
})
