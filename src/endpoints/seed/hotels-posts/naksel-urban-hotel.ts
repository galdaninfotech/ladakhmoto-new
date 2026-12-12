
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  mediaMap: Record<string, any>
  author: User
}

export const nakselUrbanHotel: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({ mediaMap, author }) => {
  return {
    name: "Naksel Urban Hotel",
    description: "Naksel Urban Hotel & Spa in Thimphu offers a stylish and comfortable stay with modern amenities and warm Bhutanese hospitality. Featuring well-appointed rooms with mountain views, a restaurant, bar, spa, sauna and fitness centre, it provides a relaxing stay in the heart of the city.",
    website: "https://share.google/pb1DdSDhFSdJqdVlC",
    starRating: "4",
    updatedAt: "2026-06-21T10:26:03.491Z",
    createdAt: "2026-06-21T10:26:03.491Z",
    gallery: [
      {
        image: mediaMap['naksel-urban-hotel-image-1.webp'],
        caption: 'Naksel Urban Hotel 1',
      },
      {
        image: mediaMap['naksel-urban-hotel-image-2.webp'],
        caption: 'Naksel Urban Hotel 2',
      },
    ],
  }
}
