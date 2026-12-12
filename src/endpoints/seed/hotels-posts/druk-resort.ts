
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  mediaMap: Record<string, any>
  author: User
}

export const drukResort: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({ mediaMap, author }) => {
  return {
    name: "Druk Resort",
    description: "Druk Resort Tsokar Lake offers a peaceful stay amidst the breathtaking landscapes of Ladakh. With comfortable accommodation and stunning views of the surrounding mountains and lake, the resort provides a relaxing experience in the serene beauty of the Changthang region.",
    website: "https://share.google/xRR5Yhtvp3S1yv4WA",
    starRating: "3",
    updatedAt: "2026-06-21T10:26:03.491Z",
    createdAt: "2026-06-21T10:26:03.491Z",
    gallery: [
      {
        image: mediaMap['druk-resort-image-1.webp'],
        caption: 'Druk Resort 1',
      },
      {
        image: mediaMap['druk-resort-image-2.webp'],
        caption: 'Druk Resort 2',
      },
    ],
  }
}
