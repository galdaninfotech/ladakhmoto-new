
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const hotelPotala: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({ mediaMap, author }) => {
    return {
        name: "Hotel Potala",
        description: "Hotel POTALA, located in the middle of Padum town ; the headquarter of Zanskar provides A Home away from Home; with all in room conveniences makes you feel a home in the midst of Himalaya is first of Its kind in the newly explored town of Padum Zanskar. ",
        website: "https://share.google/oZTOQRNygXmT7SedW",
        starRating: "3",
        updatedAt: "2026-06-21T10:26:03.491Z",
        createdAt: "2026-06-21T10:26:03.491Z",
        gallery: [
      {
        image: mediaMap['hotel-potala-image-1.webp'],
        caption: 'Hotel Potala 1',
      },
      {
        image: mediaMap['hotel-potala-image-2.webp'],
        caption: 'Hotel Potala 2',
      },
    ],
    }
}
