
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  mediaMap: Record<string, any>
  author: User
}

export const theSierra: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({ mediaMap, author }) => {
  return {
    name: "The Sierra",
    description: "The Sierra in Udaipur offers a stylish and comfortable stay with contemporary interiors and warm hospitality. Featuring well-appointed rooms, a rooftop swimming pool, multi-cuisine restaurant and beautiful city views, it provides a relaxing retreat while exploring the charm of Udaipur.",
    website: "https://share.google/8gEf5i8hkAyJHG4UP",
    starRating: "4",
    updatedAt: "2026-06-21T10:26:03.491Z",
    createdAt: "2026-06-21T10:26:03.491Z",
    gallery: [
      {
        image: mediaMap['the-sierra-image-1.webp'],
        caption: 'The Sierra 1',
      },
      {
        image: mediaMap['the-sierra-image-2.webp'],
        caption: 'The Sierra 2',
      },
    ],
  }
}
