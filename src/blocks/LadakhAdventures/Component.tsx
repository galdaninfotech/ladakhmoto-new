import React from 'react'
import { LadakhAdventures } from './Component.client'
import { getFeaturedAdventuresByLocation } from '@/utilities/getFeaturedAdventures'

async function LadakhAdventuresComponent({
  enabled,
  title,
}: {
  enabled?: boolean | null
  title?: string | null
}) {
  if (enabled === false) return null

  const featuredAdventures = await getFeaturedAdventuresByLocation('ladakh')

  return <LadakhAdventures bikingAdventureData={featuredAdventures} title={title} />
}

export default LadakhAdventuresComponent