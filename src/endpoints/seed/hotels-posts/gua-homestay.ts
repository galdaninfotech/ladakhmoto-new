
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  mediaMap: Record<string, any>
  author: User
}

export const guaHomestay: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({ mediaMap, author }) => {
  return {
    name: "Gua Homestay",
    description: "Gua Homestay offers a cosy and homely stay amidst the beautiful mountain landscapes of Ladakh. With simple yet comfortable accommodation and warm local hospitality, it provides an opportunity to experience the region's traditional lifestyle and peaceful surroundings.",
    website: "https://share.google/qewqm8VWZgI5iwig3",
    starRating: "3",
    updatedAt: "2026-06-21T10:26:03.491Z",
    createdAt: "2026-06-21T10:26:03.491Z",
    gallery: [
      {
        image: mediaMap['gua-homestay-image-1.webp'],
        caption: 'Gua Homestay 1',
      },
      {
        image: mediaMap['gua-homestay-image-2.webp'],
        caption: 'Gua Homestay 2',
      },
    ],
  }
}
