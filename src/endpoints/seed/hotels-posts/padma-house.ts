
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const padmaHouse: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({ mediaMap, author }) => {
    return {
        name: "Padma House",
        description: "Padma House in Hanle offers a warm and homely stay in the peaceful surroundings of Changthang Valley. With comfortable rooms and traditional local hospitality, it provides an authentic experience of village life while offering a wonderful setting to enjoy Hanle's breathtaking landscapes and stargazing opportunities.",
        website: "https://share.google/MfzbdLkEPXXRRho1w",
        starRating: "3",
        updatedAt: "2026-06-21T10:26:03.491Z",
        createdAt: "2026-06-21T10:26:03.491Z",
        gallery: [
      {
        image: mediaMap['padma-house-image-1.webp'],
        caption: 'Padma House 1',
      },
      {
        image: mediaMap['padma-house-image-2.webp'],
        caption: 'Padma House 2',
      },
    ],
    }
}
