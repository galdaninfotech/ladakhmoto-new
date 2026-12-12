
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  mediaMap: Record<string, any>
  author: User
}

export const zhideychenBoutiqueHotel: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({ mediaMap, author }) => {
  return {
    name: "Zhideychen Boutique Hotel",
    description: "Zhideychen Boutique Hotel in Paro offers a charming stay combining traditional Bhutanese architecture with modern comforts. Featuring beautifully designed rooms, elegant interiors, a restaurant serving local and international cuisine, and warm Bhutanese hospitality, it provides a comfortable base for exploring Paro Valley.",
    website: "https://share.google/U0nHdxKxqweRoDD0H",
    starRating: "4",
    updatedAt: "2026-06-21T10:26:03.491Z",
    createdAt: "2026-06-21T10:26:03.491Z",
    gallery: [
      {
        image: mediaMap['zhideychen-boutique-hotel-image-1.webp'],
        caption: 'Zhideychen Boutique Hotel 1',
      },
      {
        image: mediaMap['zhideychen-boutique-hotel-image-2.webp'],
        caption: 'Zhideychen Boutique Hotel 2',
      },
    ],
  }
}
