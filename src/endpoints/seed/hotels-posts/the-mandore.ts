
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  mediaMap: Record<string, any>
  author: User
}

export const theMandore: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({ mediaMap, author }) => {
  return {
    name: "The Mandore",
    description: "The Mandore in Jodhpur is a charming garden resort offering a peaceful escape amidst lush greenery. Featuring cottage-style rooms, beautifully landscaped gardens, a swimming pool and a vegetarian restaurant, it combines traditional Rajasthani charm with homely comfort and warm hospitality.",
    website: "https://share.google/HZ0MIaAOUVKfQAZRu",
    starRating: "4",
    updatedAt: "2026-06-21T10:26:03.491Z",
    createdAt: "2026-06-21T10:26:03.491Z",
    gallery: [
      {
        image: mediaMap['the-mandore-image-1.webp'],
        caption: 'The Mandore 1',
      },
      {
        image: mediaMap['the-mandore-image-2.webp'],
        caption: 'The Mandore 2',
      },
    ],
  }
}
