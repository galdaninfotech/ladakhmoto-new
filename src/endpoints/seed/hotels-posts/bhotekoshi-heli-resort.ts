
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  mediaMap: Record<string, any>
  author: User
}

export const bhotekoshiHeliResort: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({ mediaMap, author }) => {
  return {
    name: "Bhotekoshi Heli Resort",
    description: "Bhotekoshi Heli Resort & Spa in Sindhupalchowk offers a luxurious stay amidst beautiful mountain scenery along the Bhotekoshi River. Featuring elegant rooms, a swimming pool, spa, restaurant and bar, it is an excellent retreat for relaxation and adventure.",
    website: "https://share.google/mwuW2JzSq9OSNQAVz",
    starRating: "4",
    updatedAt: "2026-06-21T10:26:03.491Z",
    createdAt: "2026-06-21T10:26:03.491Z",
    gallery: [
      {
        image: mediaMap['bhotekoshi-heli-resort-image-1.webp'],
        caption: 'Bhotekoshi Heli Resort 1',
      },
      {
        image: mediaMap['bhotekoshi-heli-resort-image-2.webp'],
        caption: 'Bhotekoshi Heli Resort 2',
      },
    ],
  }
}
