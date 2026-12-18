'use client'
import React from 'react'
import type { BikingAdventure } from '@/payload-types'

import { ExploreLink } from '@/components/ExploreLink'
import { SingleTourLayout } from './SingleTourLayout'
import { TwoColumnTourLayout } from './TwoColumnTourLayout'
import { CarouselTourLayout } from './CarouselTourLayout'

/**
 * Shared client presentation component for regional biking adventure blocks.
 * Adapts layout automatically based on the number of tours:
 * - 1 tour: full-width horizontal split card
 * - 2 tours: 2-column grid
 * - 3+ tours: 3-column carousel with navigation controls
 */
export const RegionalAdventures: React.FC<{
  bikingAdventureData: Partial<BikingAdventure> | Partial<BikingAdventure>[]
  title?: string | null
  description?: string | null
  exploreTitle?: string
  exploreUrl?: string
}> = ({ bikingAdventureData, title, description, exploreTitle, exploreUrl }) => {
  const displayTitle = title || 'Ladakh Adventure 2026'
  const displayDescription =
    description ||
    'Explore below the ultimate motorbiking journeys across the high-altitude passes of Ladakh. Browse through our handpicked selection of extreme tours, off-road expeditions, and cultural road trips designed for passionate riders.'
  const displayExploreTitle = exploreTitle || 'Explore All Adventure Rides'
  const displayExploreUrl = exploreUrl || '/bike-tours'

  const tours: Partial<BikingAdventure>[] = Array.isArray(bikingAdventureData)
    ? bikingAdventureData
    : bikingAdventureData
      ? [bikingAdventureData]
      : []

  if (tours.length === 0) {
    return null
  }

  return (
    <div className="container mx-auto mb-16 mt-24">
      <div className="intro flex flex-col items-center justify-center mb-16">
        <h2 className="font-oswald text-xl md:text-2xl uppercase text-foreground tracking-[0.2em] relative pb-3">
          {displayTitle}
          <span className="absolute bottom-2 w-full h-px bg-accent/50" />
        </h2>
      </div>

      <p className="text-muted-foreground text-xs font-sans font-light tracking-wide mx-auto -mt-12 mb-12">
        {displayDescription}
      </p>

      {tours.length === 1 && tours[0] && <SingleTourLayout tour={tours[0]} />}
      {tours.length === 2 && <TwoColumnTourLayout tours={tours} />}
      {tours.length >= 3 && <CarouselTourLayout tours={tours} />}

      <ExploreLink url={displayExploreUrl} title={displayExploreTitle} />
    </div>
  )
}
