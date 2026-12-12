
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  mediaMap: Record<string, any>
  author: User
}

export const hotelNamra: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({ mediaMap, author }) => {
  return {
    name: "Hotel Namra",
    description: "Hotel Namra Temisgham offers a comfortable stay amidst the beautiful landscapes of Ladakh. With cosy accommodation, warm hospitality and scenic mountain views, the hotel provides a relaxing experience for guests exploring the serene beauty of the region.",
    website: "https://share.google/Nq0ue8oxcDwRWoPMj",
    starRating: "3",
    updatedAt: "2026-06-21T10:26:03.491Z",
    createdAt: "2026-06-21T10:26:03.491Z",
    gallery: [
      {
        image: mediaMap['hotel-namra-image-1.webp'],
        caption: 'Hotel Namra 1',
      },
      {
        image: mediaMap['hotel-namra-image-2.webp'],
        caption: 'Hotel Namra 2',
      },
    ],
  }
}
