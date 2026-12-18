import React from 'react'
import { RegionalAdventures } from './RegionalAdventures'
import { getFeaturedAdventuresByLocation } from '@/utilities/getFeaturedAdventures'

export type RegionKey = 'ladakh' | 'bhutan' | 'nepal' | 'rajasthan'

const REGION_CONFIGS: Record<
  RegionKey,
  {
    defaultTitle: string
    defaultDescription: string
    exploreTitle: string
    exploreUrl: string
  }
> = {
  ladakh: {
    defaultTitle: 'Ladakh Adventure 2026',
    defaultDescription:
      'Explore below the ultimate motorbiking journeys across the high-altitude passes of Ladakh. Browse through our handpicked selection of extreme tours, off-road expeditions, and cultural road trips designed for passionate riders.',
    exploreTitle: 'Explore All Adventure Rides',
    exploreUrl: '/bike-tours',
  },
  bhutan: {
    defaultTitle: 'Bhutan Adventures 2026',
    defaultDescription:
      'Discover Bhutan on two wheels, riding through scenic mountain roads, charming villages, and breathtaking Himalayan landscapes.',
    exploreTitle: 'Explore All Bhutan Adventures',
    exploreUrl: '/bike-tours',
  },
  nepal: {
    defaultTitle: 'Nepal Adventures 2026',
    defaultDescription:
      'Explore Nepal on two wheels, riding through majestic Himalayan landscapes, mountain passes, and culturally rich villages.',
    exploreTitle: 'Explore All Nepal Adventures',
    exploreUrl: '/bike-tours',
  },
  rajasthan: {
    defaultTitle: 'Rajasthan Adventures 2026',
    defaultDescription:
      'Explore Rajasthan on two wheels, riding through royal cities, historic forts, desert landscapes, and vibrant villages.',
    exploreTitle: 'Explore All Rajasthan Adventures',
    exploreUrl: '/bike-tours',
  },
}

/**
 * Shared server block renderer for all regional adventure blocks.
 * Short-circuits when `enabled === false`, queries featured tours for `region`,
 * and renders `RegionalAdventures` with adaptive 1 / 2 / 3+ tour layouts.
 */
export async function RegionalAdventureBlock({
  region,
  enabled,
  title,
  description,
}: {
  region: RegionKey
  enabled?: boolean | null
  title?: string | null
  description?: string | null
}) {
  if (enabled === false) return null

  const config = REGION_CONFIGS[region]
  const featuredAdventures = await getFeaturedAdventuresByLocation(region)

  return (
    <RegionalAdventures
      bikingAdventureData={featuredAdventures}
      title={title || config.defaultTitle}
      description={description || config.defaultDescription}
      exploreTitle={config.exploreTitle}
      exploreUrl={config.exploreUrl}
    />
  )
}
