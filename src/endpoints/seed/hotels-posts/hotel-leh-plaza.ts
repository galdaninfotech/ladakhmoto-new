
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const hotelLehPlaza: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({ mediaMap, author }) => {
    return {
        name: "Hotel Leh Plaza",
        description: "Hotel Leh Plaza is a comfortable hotel located in the heart of Leh, offering convenient access to the town's main market and attractions. With well-appointed rooms, warm hospitality and essential modern amenities, it provides a pleasant and relaxing stay for travellers exploring Ladakh.",
        website: "https://share.google/CBUbY7pmZKWDcPscm",
        starRating: "4",
        updatedAt: "2026-06-21T10:26:03.491Z",
        createdAt: "2026-06-21T10:26:03.491Z",
        gallery: [
      {
        image: mediaMap['hotel-leh-plaza-image-1.webp'],
        caption: 'Hotel Leh Plaza 1',
      },
      {
        image: mediaMap['hotel-leh-plaza-image-2.webp'],
        caption: 'Hotel Leh Plaza 2',
      },
    ],
    }
}
