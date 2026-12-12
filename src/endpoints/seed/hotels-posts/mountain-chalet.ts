
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  mediaMap: Record<string, any>
  author: User
}

export const mountainChalet: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({ mediaMap, author }) => {
  return {
    name: "Mountain Chalet",
    description: "Mountain Chalet offers a cosy and comfortable stay amidst the breathtaking landscapes of Ladakh. Surrounded by majestic mountains and natural beauty, it provides a peaceful retreat with warm hospitality, making it an ideal choice for travellers exploring the region.",
    website: "https://share.google/QxNMRj8jINzdRmpJn",
    starRating: "3",
    updatedAt: "2026-06-21T10:26:03.491Z",
    createdAt: "2026-06-21T10:26:03.491Z",
    gallery: [
      {
        image: mediaMap['mountain-chalet-image-1.webp'],
        caption: 'Mountain Chalet 1',
      },
      {
        image: mediaMap['mountain-chalet-image-2.webp'],
        caption: 'Mountain Chalet 2',
      },
    ],
  }
}
