
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  mediaMap: Record<string, any>
  author: User
}

export const grandDolphin: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({ mediaMap, author }) => {
  return {
    name: "Grand Dolphin Hotel",
    description: "Grand Dolphin Tsomoriri Lake offers a comfortable stay amidst the stunning landscapes of Ladakh. With cosy accommodation and beautiful views of the surrounding mountains and pristine lake, the hotel provides a peaceful and relaxing experience in the heart of the Changthang region.",
    website: "https://share.google/9uBtG2KMHmJuaeZSh",
    starRating: "3",
    updatedAt: "2026-06-21T10:26:03.491Z",
    createdAt: "2026-06-21T10:26:03.491Z",
    gallery: [
      {
        image: mediaMap['grand-dolphin-image-1.webp'],
        caption: 'Grand Dolphin Hotel 1',
      },
      {
        image: mediaMap['grand-dolphin-image-2.webp'],
        caption: 'Grand Dolphin Hotel 2',
      },
    ],
  }
}
