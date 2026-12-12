
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const pCPalace: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({ mediaMap, author }) => {
    return {
        name: "PC Palace",
        description: "PC Palace in Kargil offers a comfortable stay with well-maintained rooms and warm hospitality. Conveniently located for travellers exploring the region, the hotel provides a relaxing stopover while discovering the scenic landscapes and cultural heritage of Kargil.",
        website: "https://share.google/XR5yd93X1j60JzuoA",
        starRating: "3",
        updatedAt: "2026-06-21T10:26:03.491Z",
        createdAt: "2026-06-21T10:26:03.491Z",
        gallery: [
      {
        image: mediaMap['pc-palace-image-1.webp'],
        caption: 'PC Palace 1',
      },
      {
        image: mediaMap['pc-palace-image-2.webp'],
        caption: 'PC Palace 2',
      },
    ],
    }
}
