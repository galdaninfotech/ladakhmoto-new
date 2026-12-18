import React from 'react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import type { BikingAdventure } from '@/payload-types'

vi.mock('next/image', () => ({
  default: (props: Record<string, unknown>) =>
    React.createElement('img', {
      src: String(props.src || ''),
      alt: String(props.alt || ''),
      onError: props.onError as React.ReactEventHandler<HTMLImageElement> | undefined,
    }),
}))

vi.mock('next/link', () => ({
  default: ({
    href,
    children,
    ...rest
  }: {
    href: string
    children: React.ReactNode
    [key: string]: unknown
  }) => React.createElement('a', { href, ...rest }, children),
}))

vi.mock('@/components/TourIcons', () => ({
  default: () => React.createElement('div', { 'data-testid': 'tour-icons' }),
}))

vi.mock('@/components/ExploreLink', () => ({
  ExploreLink: ({ url, title }: { url: string; title: string }) =>
    React.createElement('a', { href: url }, title),
}))

import { RegionalAdventures } from '@/components/RegionalAdventures/RegionalAdventures'

const makeTour = (id: number): Partial<BikingAdventure> => ({
  id,
  slug: `tour-${id}`,
  title: `Tour ${id}`,
  duration: '11N/12D',
  startEndCity: 'Leh - Leh',
  distance: '1200',
  highestPeak: '18380',
  minCost: '1800',
  cutOutCost: '2200',
  meta: {
    description: `Description for tour ${id}`,
  },
})

describe('RegionalAdventures adaptive layouts', () => {
  beforeEach(() => {
    cleanup()
  })

  it('renders nothing when there are 0 tours', () => {
    const { container } = render(
      React.createElement(RegionalAdventures, {
        bikingAdventureData: [],
        title: 'Empty Region 2026',
      }),
    )

    expect(container.firstChild).toBeNull()
  })

  it('prefers homeImage when set and falls back to heroImage on image load error', () => {
    render(
      React.createElement(RegionalAdventures, {
        bikingAdventureData: [
          {
            ...makeTour(1),
            homeImage: {
              id: 10,
              url: '/api/media/file/custom-home.webp',
              alt: 'Custom home',
              creditText: 'Ladakh Moto',
              updatedAt: '2026-01-01',
              createdAt: '2026-01-01',
            },
          },
          {
            ...makeTour(2),
            heroImage: {
              id: 11,
              url: '/api/media/file/tour-2-slide.webp',
              alt: 'Fallback slide',
              creditText: 'Ladakh Moto',
              updatedAt: '2026-01-01',
              createdAt: '2026-01-01',
            },
          },
        ],
        title: 'Two Tours 2026',
      }),
    )

    const img1 = screen.getByRole('img', { name: 'Tour 1' })
    const img2 = screen.getByRole('img', { name: 'Tour 2' })

    expect(img1.getAttribute('src')).toBe('/api/media/file/custom-home.webp')
    expect(img2.getAttribute('src')).toBe('/api/media/file/tour-2-home.webp')

    fireEvent.error(img2)
    expect(img2.getAttribute('src')).toBe('/api/media/file/tour-2-slide.webp')
  })

  it('uses full-width single layout when there is 1 tour', () => {
    const { container } = render(
      React.createElement(RegionalAdventures, {
        bikingAdventureData: [makeTour(1)],
        title: 'Bhutan Adventures 2026',
      }),
    )

    expect(container.querySelector('[data-layout="single"]')).not.toBeNull()
    expect(screen.queryByRole('button', { name: 'Next slide' })).toBeNull()
    expect(screen.getByRole('link', { name: 'View PDF for Tour 1' }).getAttribute('href')).toBe(
      '/downloads/bike-tours/tour-1.pdf',
    )
    expect(screen.getByRole('link', { name: 'Explore Tour 1' }).getAttribute('href')).toBe(
      '/bike-tours/tour-1',
    )
  })

  it('uses two-column grid layout when there are 2 tours', () => {
    const { container } = render(
      React.createElement(RegionalAdventures, {
        bikingAdventureData: [makeTour(1), makeTour(2)],
        title: 'Two Tours 2026',
      }),
    )

    expect(container.querySelector('[data-layout="two-column"]')).not.toBeNull()
    expect(screen.queryByRole('button', { name: 'Next slide' })).toBeNull()
  })

  it('uses carousel layout when there are 3 or more tours', () => {
    const { container } = render(
      React.createElement(RegionalAdventures, {
        bikingAdventureData: [makeTour(1), makeTour(2), makeTour(3), makeTour(4)],
        title: 'Ladakh Adventure 2026',
      }),
    )

    expect(container.querySelector('[data-layout="carousel"]')).not.toBeNull()
    expect(screen.getByRole('button', { name: 'Next slide' })).toBeTruthy()
  })
})
