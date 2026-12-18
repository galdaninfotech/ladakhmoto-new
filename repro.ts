import { RegionalAdventures } from './src/components/RegionalAdventures/RegionalAdventures.js'
import { getCachedFeaturedAdventures } from './src/utilities/getFeaturedAdventures.js'

async function test() {
  try {
    console.log('Fetching adventures...')
    const featuredAdventures = await getCachedFeaturedAdventures()
    console.log('Executing RegionalAdventures render function...')
    const result = RegionalAdventures({ bikingAdventureData: featuredAdventures })
    console.log('Render executed successfully.')
  } catch (error) {
    console.error('Error:', error)
  }
  process.exit(0)
}

test()
