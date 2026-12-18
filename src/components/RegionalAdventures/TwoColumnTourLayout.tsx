'use client'
import React from 'react'
import type { BikingAdventure } from '@/payload-types'

import { VerticalTourCard } from './TourCardShared'

/**
 * Two-column grid layout when exactly 2 tours are available.
 */
export const TwoColumnTourLayout: React.FC<{ tours: Partial<BikingAdventure>[] }> = ({ tours }) => {
  return (
    <div data-layout="two-column" className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {tours.map((tour, tourIndex) => (
        <VerticalTourCard
          key={tour.id || tour.slug || tourIndex}
          tour={tour}
          sizes="(max-width: 768px) 100vw, 50vw"
          priority
          imageClassName="h-72 w-full"
        />
      ))}
    </div>
  )
}
