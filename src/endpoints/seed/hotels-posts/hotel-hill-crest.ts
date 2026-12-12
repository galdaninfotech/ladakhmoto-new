/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  mediaMap: Record<string, any>
  author: User
}

export const hotelHillCrest: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({
  mediaMap,
  author,
}) => {
  return {
    name: 'Hotel Hill Crest',
    description:
      'Hotel Hill Crest in Nubra Valley offers a comfortable stay amidst the beautiful Himalayan surroundings. With cosy rooms, warm hospitality and scenic mountain views, the hotel provides a relaxing retreat for travellers exploring the attractions of Nubra Valley.',
    website: 'https://share.google/a3caKgfIPY2nDhsaA',
    starRating: '3',
    updatedAt: '2026-06-21T10:26:03.491Z',
    createdAt: '2026-06-21T10:26:03.491Z',
    gallery: [
      {
        image: mediaMap['hotel-hill-crest-image-1.webp'],
        caption: 'Hotel Hill Crest 1',
      },
      {
        image: mediaMap['hotel-hill-crest-image-2.webp'],
        caption: 'Hotel Hill Crest 2',
      },
    ],
  }
}
