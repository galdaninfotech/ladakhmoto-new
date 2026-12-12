
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  mediaMap: Record<string, any>
  author: User
}

export const woodrockHotel: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({ mediaMap, author }) => {
  return {
    name: "Woodrock Hotel",
    description: "Woodrock Hotel in Manali offers a comfortable mountain retreat surrounded by beautiful Himalayan scenery. Featuring elegantly designed rooms, modern amenities, a multi-cuisine restaurant and warm hospitality, it provides a relaxing stay with convenient access to Manali's popular attractions.",
    website: "https://share.google/5QKNOtDO4kpZmT6o4",
    starRating: "4",
    updatedAt: "2026-06-21T10:26:03.491Z",
    createdAt: "2026-06-21T10:26:03.491Z",
    gallery: [
      {
        image: mediaMap['woodrock-hotel-image-1.webp'],
        caption: 'Woodrock Hotel 1',
      },
      {
        image: mediaMap['woodrock-hotel-image-2.webp'],
        caption: 'Woodrock Hotel 2',
      },
    ],
  }
}
