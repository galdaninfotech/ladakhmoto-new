
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  mediaMap: Record<string, any>
  author: User
}

export const hotelMandawaVilas: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({ mediaMap, author }) => {
  return {
    name: "Hotel Mandawa Vilas",
    description: "Hotel Mandawa Vilas in Mandawa offers a charming heritage stay reflecting the rich culture and architecture of Rajasthan. Featuring traditionally decorated rooms, beautiful interiors, a swimming pool, a restaurant and warm hospitality, it provides an authentic Shekhawati experience.",
    website: "https://www.google.com/travel/hotels/s/ikAh5sKiZsk3WAog7",
    starRating: "4",
    updatedAt: "2026-06-21T10:26:03.491Z",
    createdAt: "2026-06-21T10:26:03.491Z",
    gallery: [
      {
        image: mediaMap['hotel-mandawa-vilas-image-1.webp'],
        caption: 'Hotel Mandawa Vilas 1',
      },
      {
        image: mediaMap['hotel-mandawa-vilas-image-2.webp'],
        caption: 'Hotel Mandawa Vilas 2',
      },
    ],
  }
}
