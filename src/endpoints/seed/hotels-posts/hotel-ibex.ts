/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  mediaMap: Record<string, any>
  author: User
}

export const hotelIbex: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({
  mediaMap,
  author,
}) => {
  return {
    name: 'Hotel ibex',
    description:
      'Hotel Ibex in Jispa offers a comfortable stay along the scenic banks of the Bhaga River, surrounded by the majestic Himalayan mountains. With cosy accommodation, beautiful mountain views and warm hospitality, it provides a relaxing stopover for travellers exploring the Manali-Leh highway.',
    website: 'https://share.google/H3FjJDGgPufXkp4Og',
    starRating: '3',
    updatedAt: '2026-06-21T10:26:03.491Z',
    createdAt: '2026-06-21T10:26:03.491Z',
    gallery: [
      {
        image: mediaMap['hotel-ibex-image-1.webp'],
        caption: 'Hotel ibex 1',
      },
      {
        image: mediaMap['hotel-ibex-image-2.webp'],
        caption: 'Hotel ibex 2',
      },
    ],
  }
}
