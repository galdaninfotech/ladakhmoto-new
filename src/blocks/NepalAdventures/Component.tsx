import React from 'react'
import { LadakhAdventures } from '@/blocks/LadakhAdventures/Component.client'
import { getFeaturedAdventuresByLocation } from '@/utilities/getFeaturedAdventures'

async function NepalAdventuresComponent({
  enabled,
  title,
}: {
  enabled?: boolean | null
  title?: string | null
}) {
  if (enabled === false) return null

  const featuredAdventures = await getFeaturedAdventuresByLocation('nepal')

  return (
    <LadakhAdventures
      bikingAdventureData={featuredAdventures}
      title={title || 'Nepal Adventures 2026'}
      description="Explore Nepal on two wheels, riding through majestic Himalayan landscapes, mountain passes, and culturally rich villages."
      exploreTitle="Explore All Nepal Adventures"
      exploreUrl="/bike-tours"
    />
  )
}

export default NepalAdventuresComponent
