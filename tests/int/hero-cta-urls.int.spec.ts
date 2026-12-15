import React from 'react'
import { describe, expect, it, vi, beforeEach } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import type { Page } from '@/payload-types'

vi.mock('@/providers/HeaderTheme', () => ({
  useHeaderTheme: () => ({
    setHeaderTheme: vi.fn(),
  }),
}))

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

vi.mock('@/components/HeroBottomMask', () => ({
  HeroBottomMask: () => React.createElement('div', { 'data-testid': 'hero-bottom-mask' }),
}))

vi.mock('@/heros/HighImpact/Carousel', () => ({
  Carousel: ({ children }: { children: React.ReactNode }) =>
    React.createElement('div', { 'data-testid': 'carousel' }, children),
  CarouselContent: ({ children }: { children: React.ReactNode }) =>
    React.createElement('div', null, children),
  CarouselNavigation: () => null,
  CarouselIndicator: () => null,
  CarouselItem: ({ children }: { children: React.ReactNode }) =>
    React.createElement('div', null, children),
  useCarousel: () => ({ index: 0 }),
}))

import { HighImpactHero } from '@/heros/HighImpact'

describe('HighImpactHero CTA URLs', () => {
  beforeEach(() => {
    cleanup()
  })

  it('wires cta1Url and cta2Url from hero slides to CTA links', () => {
    const slides = [
      {
        id: 'slide-1',
        title: 'Ladakh Adventure',
        subtitle: 'Ride High',
        image: {
          id: 1,
          url: '/api/media/file/slide-1.webp',
          alt: 'Ladakh slide',
          updatedAt: '2026-01-01',
          createdAt: '2026-01-01',
        },
        offerUrl: '/offers/ladakh',
        cta1Text: 'View Tours',
        cta1Url: '/bike-tours',
        cta2Text: 'Enquire Now',
        cta2Url: '/contact',
      },
    ] as Page['hero']['slides']

    render(React.createElement(HighImpactHero, { type: 'highImpact', slides }))

    const cta1Link = screen.getByRole('link', { name: 'View Tours' })
    const cta2Link = screen.getByRole('link', { name: 'Enquire Now' })

    expect(cta1Link.getAttribute('href')).toBe('/bike-tours')
    expect(cta2Link.getAttribute('href')).toBe('/contact')
  })

  it('falls back to /home when cta1Url or cta2Url is empty', () => {
    const slides = [
      {
        id: 'slide-2',
        title: 'Zanskar Expedition',
        subtitle: 'Explore',
        image: {
          id: 2,
          url: '/api/media/file/slide-2.webp',
          alt: 'Zanskar slide',
          updatedAt: '2026-01-01',
          createdAt: '2026-01-01',
        },
        cta1Text: 'Explore',
        cta1Url: '',
        cta2Text: 'Book Now',
        cta2Url: null,
      },
    ] as Page['hero']['slides']

    render(React.createElement(HighImpactHero, { type: 'highImpact', slides }))

    expect(screen.getByRole('link', { name: 'Explore' }).getAttribute('href')).toBe('/home')
    expect(screen.getByRole('link', { name: 'Book Now' }).getAttribute('href')).toBe('/home')
  })
})
