import React from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { Dates } from '@/components/TourNavBar/Dates'

describe('TourNavBar Dates component', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-06-15T10:00:00.000Z'))
  })

  afterEach(() => {
    cleanup()
    vi.useRealTimers()
  })

  it('opens the current month accordion when dates exist for the current month', () => {
    render(
      React.createElement(Dates, {
        dates: [
          {
            id: '1',
            start: '2026-05-10T00:00:00.000Z',
            end: '2026-05-20T00:00:00.000Z',
            status: 'open',
          },
          {
            id: '2',
            start: '2026-06-12T00:00:00.000Z',
            end: '2026-06-22T00:00:00.000Z',
            status: 'open',
          },
        ],
      }),
    )

    const mayTrigger = screen.getByRole('button', { name: 'May 2026' })
    const juneTrigger = screen.getByRole('button', { name: 'June 2026' })

    expect(mayTrigger.getAttribute('data-state')).toBe('closed')
    expect(juneTrigger.getAttribute('data-state')).toBe('open')
  })

  it('opens the first accordion by default when no dates exist for the current month', () => {
    render(
      React.createElement(Dates, {
        dates: [
          {
            id: '1',
            start: '2026-07-10T00:00:00.000Z',
            end: '2026-07-20T00:00:00.000Z',
            status: 'open',
          },
          {
            id: '2',
            start: '2026-08-12T00:00:00.000Z',
            end: '2026-08-22T00:00:00.000Z',
            status: 'open',
          },
        ],
      }),
    )

    const julyTrigger = screen.getByRole('button', { name: 'July 2026' })
    const augustTrigger = screen.getByRole('button', { name: 'August 2026' })

    expect(julyTrigger.getAttribute('data-state')).toBe('open')
    expect(augustTrigger.getAttribute('data-state')).toBe('closed')
  })

  it('renders no accordion triggers when dates are empty', () => {
    render(React.createElement(Dates, { dates: [] }))
    expect(screen.queryAllByRole('button')).toHaveLength(0)
  })
})
