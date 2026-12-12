
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  mediaMap: Record<string, any>
  author: User
}

export const barandaRestro: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({ mediaMap, author }) => {
  return {
    name: "Baranda Restro",
    description: "Baranda Restro and Events in Besisahar offers comfortable accommodation, warm hospitality and modern amenities. Featuring clean rooms, a welcoming restaurant serving delicious Nepali cuisine, a coffee shop and bar, it provides a pleasant and convenient stay for travellers.",
    website: "https://share.google/9yH9KVU8STk1Mvt1L",
    starRating: "4",
    updatedAt: "2026-06-21T10:26:03.491Z",
    createdAt: "2026-06-21T10:26:03.491Z",
    gallery: [
      {
        image: mediaMap['baranda-restro-image-1.webp'],
        caption: 'Baranda Restro 1',
      },
      {
        image: mediaMap['baranda-restro-image-2.webp'],
        caption: 'Baranda Restro 2',
      },
    ],
  }
}
