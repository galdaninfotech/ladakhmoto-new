import React from 'react'
import { LadakhAdventures } from '@/blocks/LadakhAdventures/Component.client'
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
    <LadakhAdventures
      bikingAdventureData={featuredAdventures}
      title={title || 'Rajasthan Adventures 2026'}
      description="Explore Rajasthan on two wheels, riding through royal cities, historic forts, desert landscapes, and vibrant villages."
      exploreTitle="Explore All Rajasthan Adventures"
      exploreUrl="/bike-tours"
    />
  )
}

export default RajasthanAdventuresComponent
