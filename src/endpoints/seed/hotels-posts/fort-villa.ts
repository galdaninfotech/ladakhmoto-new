
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  mediaMap: Record<string, any>
  author: User
}

export const fortVilla: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({ mediaMap, author }) => {
  return {
    name: "Fort Villa",
    description: "Fort Villa in Jaisalmer is a charming heritage boutique hotel nestled within the historic Jaisalmer Fort. Featuring beautifully restored traditional architecture, elegantly decorated rooms, private rooftop terraces and warm hospitality, it offers an authentic royal Rajasthani experience.",
    website: "https://share.google/9MNJwWksuV495PvNd",
    starRating: "4",
    updatedAt: "2026-06-21T10:26:03.491Z",
    createdAt: "2026-06-21T10:26:03.491Z",
    gallery: [
      {
        image: mediaMap['fort-villa-image-1.webp'],
        caption: 'Fort Villa 1',
      },
      {
        image: mediaMap['fort-villa-image-2.webp'],
        caption: 'Fort Villa 2',
      },
    ],
  }
}
