import React from 'react'
import { LadakhAdventures } from './Component.client'
import { getCachedFeaturedAdventures } from '@/utilities/getFeaturedAdventures'

async function LadakhAdventuresComponent() {
  const featuredAdventures = await getCachedFeaturedAdventures()

  return <LadakhAdventures bikingAdventureData={featuredAdventures} />
}

export default LadakhAdventuresComponent