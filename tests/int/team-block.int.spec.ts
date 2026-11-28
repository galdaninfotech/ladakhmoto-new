import React from 'react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import type { TeamBlock } from '@/payload-types'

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

vi.mock('@/blocks/Team/TeamCarousel', () => ({
  TeamCarousel: ({ members }: { members: unknown[] }) =>
    React.createElement('div', {
      'data-testid': 'team-carousel',
      'data-count': members.length,
    }),
}))

import TeamComponent from '@/blocks/Team/Component'

describe('TeamComponent', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    findMock.mockResolvedValue({
      docs: [{ id: 1, name: 'Rigzin', designation: 'Tour Leader', bio: 'Guide' }],
    })
  })

  it.each([
    { label: 'false', enabled: false },
    { label: 'null', enabled: null },
    { label: 'undefined', enabled: undefined },
  ])('returns null without querying users when enabled is $label', async ({ enabled }) => {
    const props = { blockType: 'team', enabled } as TeamBlock
    const result = await TeamComponent(props)

    expect(result).toBeNull()
    expect(getPayloadMock).not.toHaveBeenCalled()
    expect(findMock).not.toHaveBeenCalled()
  })

  it('fetches users and renders the team block when enabled is true', async () => {
    const props = { blockType: 'team', enabled: true } as TeamBlock
    const element = await TeamComponent(props)

    expect(element).not.toBeNull()
    expect(getPayloadMock).toHaveBeenCalledTimes(1)
    expect(findMock).toHaveBeenCalledWith(
      expect.objectContaining({
        collection: 'users',
      }),
    )

    render(element)
    expect(screen.getByText('Ladakh Moto Team')).toBeTruthy()
    expect(screen.getByTestId('team-carousel').getAttribute('data-count')).toBe('1')
  })
})
