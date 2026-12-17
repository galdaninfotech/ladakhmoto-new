import { LadakhAdventures } from './src/blocks/LadakhAdventures/Component.client.js'
import { getCachedFeaturedAdventures } from './src/utilities/getFeaturedAdventures.js'

async function test() {
  try {
    console.log('Fetching adventures...')
    const featuredAdventures = await getCachedFeaturedAdventures()
    console.log('Executing LadakhAdventures render function...')
    const result = LadakhAdventures({ bikingAdventureData: featuredAdventures })
    console.log('Render executed successfully.')
  } catch (error) {
    console.error('Error:', error)
  }
  process.exit(0)
}

test()
