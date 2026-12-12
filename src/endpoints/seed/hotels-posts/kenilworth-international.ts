
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  mediaMap: Record<string, any>
  author: User
}

export const kenilworthInternational: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({ mediaMap, author }) => {
  return {
    name: "kenilworthInternational",
    description: "Hotel Kelinwood in Manali offers a comfortable and relaxing stay amidst the beautiful Himalayan surroundings. With cosy rooms, modern amenities and warm hospitality, it provides a pleasant base for travellers exploring the scenic attractions of Manali.",
    website: "https://share.google/8ilFWskzVgO12114k",
    starRating: "3",
    updatedAt: "2026-06-21T10:26:03.491Z",
    createdAt: "2026-06-21T10:26:03.491Z",
    gallery: [
      {
        image: mediaMap['kenilworth-international-image-1.webp'],
        caption: 'kenilworthInternational 1',
      },
      {
        image: mediaMap['kenilworth-international-image-2.webp'],
        caption: 'kenilworthInternational 2',
      },
    ],
  }
}
