
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  mediaMap: Record<string, any>
  author: User
}

export const royalGasho: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({ mediaMap, author }) => {
  return {
    name: "royal Gasho",
    description: "Hotel Royal Gasho Kargil offers comfortable accommodation, warm hospitality, and modern amenities amidst the stunning landscapes of Kargil. It provides a relaxing stay for tourists and travelers.",
    website: "https://share.google/6x1UOVZTkjvFbvDnb",
    starRating: "3",
    updatedAt: "2026-06-21T10:26:03.491Z",
    createdAt: "2026-06-21T10:26:03.491Z",
    gallery: [
      {
        image: mediaMap['royal-gasho-image-1.webp'],
        caption: 'royal Gasho 1',
      },
      {
        image: mediaMap['royal-gasho-image-2.webp'],
        caption: 'royal Gasho 2',
      },
    ],
  }
}
