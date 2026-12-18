import configPromise from '@payload-config'
import { getPayload } from 'payload'

/**
 * Queries all featured biking adventures belonging to the given location slug.
 */
export async function getFeaturedAdventuresByLocation(locationSlug: string) {
  const payload = await getPayload({ config: configPromise })

  const adventureRides = await payload.find({
    collection: 'bikingAdventures',
    depth: 1,
    limit: 0,
    overrideAccess: false,
    sort: 'order',
    where: {
      and: [
        {
          isFeatured: {
            equals: true,
          },
        },
        {
          'location.slug': {
            equals: locationSlug,
          },
        },
      ],
    },
    select: {
      slug: true,
      title: true,
      duration: true,
      distance: true,
      highestPeak: true,
      accommodation: true,
      meal: true,
      isFeatured: true,
      order: true,
      startEndCity: true,
      minCost: true,
      cutOutCost: true,
      heroImage: true,
      homeImage: true,
      meta: true,
      description: true,
      categories: true,
    },
  })

  return adventureRides.docs
}

export const getCachedFeaturedAdventures = async () => getFeaturedAdventuresByLocation('ladakh')
