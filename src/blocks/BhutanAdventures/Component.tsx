import React from 'react'
import { LadakhAdventures } from '@/blocks/LadakhAdventures/Component.client'
import { getFeaturedAdventuresByLocation } from '@/utilities/getFeaturedAdventures'

async function BhutanAdventuresComponent({
  enabled,
  title,
}: {
  enabled?: boolean | null
  title?: string | null
}) {
  if (enabled === false) return null

  const featuredAdventures = await getFeaturedAdventuresByLocation('bhutan')

  return (
    <LadakhAdventures
      bikingAdventureData={featuredAdventures}
      title={title || 'Bhutan Adventures 2026'}
      description="Discover Bhutan on two wheels, riding through scenic mountain roads, charming villages, and breathtaking Himalayan landscapes."
      exploreTitle="Explore All Bhutan Adventures"
      exploreUrl="/bike-tours"
    />
  )
}

export default BhutanAdventuresComponent
