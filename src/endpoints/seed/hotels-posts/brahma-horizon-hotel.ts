
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  mediaMap: Record<string, any>
  author: User
}

export const brahmaHorizonHotel: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({ mediaMap, author }) => {
  return {
    name: "Brahma Horizon Hotel",
    description: "Brahma Horizon Hotel in Pushkar offers a luxurious stay with elegant rooms, modern amenities and warm hospitality. Featuring a beautiful outdoor swimming pool, spa, lush gardens and a multi-cuisine restaurant, it provides a relaxing and comfortable retreat.",
    website: "https://share.google/FtJevtKS86B0DrUEY",
    starRating: "4",
    updatedAt: "2026-06-21T10:26:03.491Z",
    createdAt: "2026-06-21T10:26:03.491Z",
    gallery: [
      {
        image: mediaMap['brahma-horizon-hotel-image-1.webp'],
        caption: 'Brahma Horizon Hotel 1',
      },
      {
        image: mediaMap['brahma-horizon-hotel-image-2.webp'],
        caption: 'Brahma Horizon Hotel 2',
      },
    ],
  }
}
