
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  mediaMap: Record<string, any>
  author: User
}

export const cavalryVillaBikaner: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({ mediaMap, author }) => {
  return {
    name: "Cavalry Villa Bikaner",
    description: "Cavalry Villa in Bikaner is an elegant heritage homestay blending traditional Rajasthani charm with modern comforts. Featuring beautifully designed rooms, a landscaped courtyard, a restaurant serving local cuisine and warm hospitality, it offers a unique cultural experience.",
    website: "https://www.google.com/travel/hotels/s/5d1F6NHrpasFPmuy5",
    starRating: "4",
    updatedAt: "2026-06-21T10:26:03.491Z",
    createdAt: "2026-06-21T10:26:03.491Z",
    gallery: [
      {
        image: mediaMap['cavalry-villa-bikaner-image-1.webp'],
        caption: 'Cavalry Villa Bikaner 1',
      },
      {
        image: mediaMap['cavalry-villa-bikaner-image-2.webp'],
        caption: 'Cavalry Villa Bikaner 2',
      },
    ],
  }
}
