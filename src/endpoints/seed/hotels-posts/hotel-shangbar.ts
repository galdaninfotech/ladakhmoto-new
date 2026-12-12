
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const hotelShangbar: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({ mediaMap, author }) => {
    return {
        name: "Hotel Shangbar",
        description: "Hotel Shangbar offers a comfortable and welcoming stay with cosy rooms and warm hospitality. Surrounded by the beautiful Himalayan landscapes, it provides a relaxing retreat for travellers looking to enjoy the natural beauty and local charm of the region.",
        website: "https://share.google/9RhHG2ypc5LfsCXPL",
        starRating: "3",
        updatedAt: "2026-06-21T10:26:03.491Z",
        createdAt: "2026-06-21T10:26:03.491Z",
        gallery: [
      {
        image: mediaMap['hotel-shangbar-image-1.webp'],
        caption: 'Hotel Shangbar 1',
      },
      {
        image: mediaMap['hotel-shangbar-image-2.webp'],
        caption: 'Hotel Shangbar 2',
      },
    ],
    }
}
