
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const rabsalchanGuestHouse: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({ mediaMap, author }) => {
    return {
        name: "Rabsalchan Guest House",
        description: "Rabsalchan Guest House in Zanskar offers a cosy and homely stay amidst the breathtaking landscapes of the Zanskar Valley. With simple yet comfortable accommodation and warm local hospitality, it provides an authentic experience of the region's traditional culture and peaceful mountain surroundings.",
        website: "https://www.google.com/travel/hotels/s/FD66wXsyqoN6JgAL6",
        starRating: "3",
        updatedAt: "2026-06-21T10:26:03.491Z",
        createdAt: "2026-06-21T10:26:03.491Z",
        gallery: [
      {
        image: mediaMap['rabsalchan-guest-house-image-1.webp'],
        caption: 'Rabsalchan Guest House 1',
      },
      {
        image: mediaMap['rabsalchan-guest-house-image-2.webp'],
        caption: 'Rabsalchan Guest House 2',
      },
    ],
    }
}
