import React from 'react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import type { Payload, PayloadRequest } from 'payload'
import { BikesProvided as BikesProvidedConfig } from '@/globals/BikesProvided/config'
import payloadConfigPromise from '@/payload.config'
import { BikesProvided } from '@/globals/BikesProvided/Component.client'
import { clearGlobals } from '@/endpoints/seed/globals/clear-globals'
import { seedGlobals } from '@/endpoints/seed/globals/seed-globals'
import type { BikesProvided as BikesProvidedType, Media as MediaType } from '@/payload-types'

const { getCachedGlobalMock } = vi.hoisted(() => ({
  getCachedGlobalMock: vi.fn(),
}))

vi.mock('@/utilities/getGlobals', () => ({
  getCachedGlobal: getCachedGlobalMock,
}))

vi.mock('@/components/Media', () => ({
  Media: ({ resource }: { resource?: MediaType | string | number | null }) => {
    const alt =
      typeof resource === 'object' && resource !== null && 'alt' in resource
        ? resource.alt ?? ''
        : ''
    return React.createElement('img', {
      'data-testid': 'bike-media',
      alt,
    })
  },
}))

vi.mock('@/endpoints/seed/globals/utilities', () => ({
  getPageBySlug: vi.fn(async () => ({ id: 1 })),
}))

import BikesProvidedComponent from '@/globals/BikesProvided/component'

describe('BikesProvided global', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('defines BikesProvided global config with bikes array having title and image fields', () => {
    expect(BikesProvidedConfig.slug).toBe('bikesProvided')
    expect(BikesProvidedConfig.label).toBe('Bikes Provided')
    expect(BikesProvidedConfig.access?.read?.({} as never)).toBe(true)

    const bikesField = BikesProvidedConfig.fields.find(
      (field) => 'name' in field && field.name === 'bikes',
    )
    expect(bikesField).toBeDefined()
    expect(bikesField).toMatchObject({
      name: 'bikes',
      type: 'array',
    })

    if (!bikesField || bikesField.type !== 'array') return

    expect(bikesField.fields).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          name: 'title',
          type: 'text',
          required: true,
        }),
        expect.objectContaining({
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
        }),
      ]),
    )
  })

  it('is registered in payload.config globals', async () => {
    const config = await payloadConfigPromise
    const globalSlugs = config.globals.map((g) => g.slug)
    expect(globalSlugs).toContain('bikesProvided')
  })

  it('returns null when bikes list is empty or undefined', () => {
    const { container: emptyContainer } = render(
      React.createElement(BikesProvided, {
        bikesProvidedData: { id: 1, bikes: [] },
      }),
    )
    expect(emptyContainer.firstChild).toBeNull()

    const { container: undefinedContainer } = render(
      React.createElement(BikesProvided, {
        bikesProvidedData: undefined,
      }),
    )
    expect(undefinedContainer.firstChild).toBeNull()
  })

  it('renders BikesProvided server and client components when bikes are provided', async () => {
    const mockData: BikesProvidedType = {
      id: 1,
      bikes: [
        {
          id: 'bike-1',
          title: 'Royal Enfield Himalayan 411 BS6',
          image: {
            id: 10,
            alt: 'Himalayan 411',
          } as MediaType,
        },
        {
          id: 'bike-2',
          title: 'Royal Enfield Himalayan 452 BS6',
          image: {
            id: 11,
            alt: 'Himalayan 452',
          } as MediaType,
        },
      ],
    }

    getCachedGlobalMock.mockReturnValue(async () => mockData)

    const element = await BikesProvidedComponent()
    expect(getCachedGlobalMock).toHaveBeenCalledWith('bikesProvided', 1)

    render(element)
    expect(screen.getByText('Bikes Provided')).toBeTruthy()
    expect(screen.getByText('Royal Enfield Himalayan 411 BS6')).toBeTruthy()
    expect(screen.getByText('Royal Enfield Himalayan 452 BS6')).toBeTruthy()
    expect(screen.getAllByTestId('bike-media')).toHaveLength(2)
  })

  it('clears and seeds bikesProvided global', async () => {
    const updateGlobal = vi.fn(async () => ({}))
    const mockPayload = {
      logger: { info: vi.fn() },
      updateGlobal,
    } as unknown as Payload
    const mockReq = { context: { disableRevalidate: true } } as unknown as PayloadRequest

    await clearGlobals({ payload: mockPayload, req: mockReq })
    expect(updateGlobal).toHaveBeenCalledWith(
      expect.objectContaining({
        slug: 'bikesProvided',
        data: { bikes: [] },
      }),
    )

    updateGlobal.mockClear()

    await seedGlobals({
      payload: mockPayload,
      req: mockReq,
      mediaMap: {
        'bike-handover-gallery-image-1.webp': 101,
        'bike-handover-gallery-image-2.webp': 102,
      },
    })

    expect(updateGlobal).toHaveBeenCalledWith(
      expect.objectContaining({
        slug: 'bikesProvided',
        data: {
          bikes: [
            {
              title: 'Royal Enfield Himalayan 411 BS6',
              image: 101,
            },
            {
              title: 'Royal Enfield Himalayan 452 BS6',
              image: 102,
            },
          ],
        },
      }),
    )
  })
})
