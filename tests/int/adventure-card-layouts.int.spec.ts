import React from 'react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import type { BikingAdventure } from '@/payload-types'

vi.mock('next/image', () => ({
  default: (props: Record<string, unknown>) =>
    React.createElement('img', {
      src: String(props.src || ''),
      alt: String(props.alt || ''),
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

  it('uses full-width single layout when there is 1 tour', () => {
    const { container } = render(
      React.createElement(RegionalAdventures, {
        bikingAdventureData: [makeTour(1)],
        title: 'Bhutan Adventures 2026',
      }),
    )

    expect(container.querySelector('[data-layout="single"]')).not.toBeNull()
    expect(screen.queryByRole('button', { name: 'Next slide' })).toBeNull()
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
