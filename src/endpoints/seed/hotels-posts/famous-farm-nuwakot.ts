
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  mediaMap: Record<string, any>
  author: User
}

export const famousFarmNuwakot: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({ mediaMap, author }) => {
  return {
    name: "Famous Farm Nuwakot",
    description: "The Famous Farm in Nuwakot is a charming heritage retreat set in a beautifully restored traditional Newari manor house. Surrounded by lush gardens and scenic hills, it offers characterful rooms, authentic Nepali cuisine and warm hospitality for a peaceful countryside experience.",
    website: "https://share.google/KZ8hhkA1ME4D3oH2S",
    starRating: "4",
    updatedAt: "2026-06-21T10:26:03.491Z",
    createdAt: "2026-06-21T10:26:03.491Z",
    gallery: [
      {
        image: mediaMap['famous-farm-nuwakot-image-1.webp'],
        caption: 'Famous Farm Nuwakot 1',
      },
      {
        image: mediaMap['famous-farm-nuwakot-image-2.webp'],
        caption: 'Famous Farm Nuwakot 2',
      },
    ],
  }
}
