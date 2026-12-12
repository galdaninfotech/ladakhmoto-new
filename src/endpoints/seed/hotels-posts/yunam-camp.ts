
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const yunamCamp: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({ mediaMap, author }) => {
    return {
        name: "Yunam camp",
        description: "Yunam Camp in Sarchu offers a comfortable camping experience amidst the rugged landscapes of the Himalayas. Surrounded by towering mountains and vast open valleys, it provides a peaceful stopover for travellers journeying along the scenic Manali-Leh highway.",
        website: "https://share.google/CGYJTVQ7sULkiHrdK",
        starRating: "3",
        updatedAt: "2026-06-21T10:26:03.491Z",
        createdAt: "2026-06-21T10:26:03.491Z",
        gallery: [
      {
        image: mediaMap['yunam-camp-image-1.webp'],
        caption: 'Yunam camp 1',
      },
      {
        image: mediaMap['yunam-camp-image-2.webp'],
        caption: 'Yunam camp 2',
      },
    ],
    }
}
