/**
 * BhutanAdventures Server Block (`blockType: 'bhutanAdventures'`)
 *
 * Delegates to `RegionalAdventureBlock` (`region="bhutan"`), which:
 * 1. Short-circuits (`null`) if disabled in the CMS (`enabled === false`).
 * 2. Fetches all featured `bikingAdventures` with `location.slug === 'bhutan'` (`limit: 0`).
 * 3. Renders `RegionalAdventures`, choosing `SingleTourLayout` (1), `TwoColumnTourLayout` (2),
 *    or `CarouselTourLayout` (3+) automatically.
 *
 * Where to edit:
 * - Regional copy / server logic:      `src/components/RegionalAdventures/RegionalAdventureBlock.tsx`
 * - Card / carousel UI & breakpoints:  `src/components/RegionalAdventures/`
 * - Query / sort / selected fields:    `src/utilities/getFeaturedAdventures.ts`
 * - Block CMS fields:                  `src/components/RegionalAdventures/blockConfig.ts`
 */
import React from 'react'
import { RegionalAdventureBlock } from '@/components/RegionalAdventures/RegionalAdventureBlock'

async function BhutanAdventuresComponent({
  enabled,
  title,
  description,
}: {
  enabled?: boolean | null
  title?: string | null
  description?: string | null
}) {
  return (
    <RegionalAdventureBlock
      region="bhutan"
      enabled={enabled}
      title={title}
      description={description}
    />
  )
}

export default BhutanAdventuresComponent
