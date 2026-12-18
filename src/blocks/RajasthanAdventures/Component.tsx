/**
 * RajasthanAdventures Server Block (`blockType: 'rajasthanAdventures'`)
 *
 * How it works:
 * 1. Short-circuits (`null`) if disabled in the CMS (`enabled === false`).
 * 2. Fetches all featured `bikingAdventures` assigned to the `rajasthan` location
 *    (`location.slug === 'rajasthan'`, `limit: 0` via `getFeaturedAdventuresByLocation`).
 * 3. Delegates rendering to the shared `RegionalAdventures` client component in
 *    `src/components/RegionalAdventures/RegionalAdventures.tsx`, which automatically
 *    chooses the layout by tour count:
 *    - 1 tour  -> `SingleTourLayout` (full-width split card)
 *    - 2 tours -> `TwoColumnTourLayout` (2-column grid)
 *    - 3+ tours -> `CarouselTourLayout` (3-column carousel with controls)
 *
 * Where to edit:
 * - Card / carousel UI & breakpoints: `src/components/RegionalAdventures/`
 * - Query / sort / selected fields:    `src/utilities/getFeaturedAdventures.ts`
 * - Block CMS fields:                  `src/components/RegionalAdventures/blockConfig.ts`
 */
import React from 'react'
import { RegionalAdventures } from '@/components/RegionalAdventures/RegionalAdventures'
import { getFeaturedAdventuresByLocation } from '@/utilities/getFeaturedAdventures'

async function RajasthanAdventuresComponent({
  enabled,
  title,
}: {
  enabled?: boolean | null
  title?: string | null
}) {
  if (enabled === false) return null

  const featuredAdventures = await getFeaturedAdventuresByLocation('rajasthan')

  return (
    <RegionalAdventures
      bikingAdventureData={featuredAdventures}
      title={title || 'Rajasthan Adventures 2026'}
      description="Explore Rajasthan on two wheels, riding through royal cities, historic forts, desert landscapes, and vibrant villages."
      exploreTitle="Explore All Rajasthan Adventures"
      exploreUrl="/bike-tours"
    />
  )
}

export default RajasthanAdventuresComponent
