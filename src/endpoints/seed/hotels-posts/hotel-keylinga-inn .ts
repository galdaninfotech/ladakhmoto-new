/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  mediaMap: Record<string, any>
  author: User
}

export const hotelKeylingaInn: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({
  mediaMap,
  author,
}) => {
  return {
    name: 'Hotel Keylinga inn',
    description:
      'A cosy, family-run hotel in Prini, Manali, offering comfortable accommodation, warm hospitality and a rooftop restaurant with beautiful panoramic views of the surrounding Himalayan mountains and Kullu Valley.',
    website: 'https://share.google/MfzbdLkEPXXRRho1w',
    starRating: '3',
    updatedAt: '2026-06-21T10:26:03.491Z',
    createdAt: '2026-06-21T10:26:03.491Z',
    gallery: [
      {
        image: mediaMap['hotel-keylinga-inn-image-1.webp'],
        caption: 'Hotel Keylinga inn 1',
      },
      {
        image: mediaMap['hotel-keylinga-inn-image-2.webp'],
        caption: 'Hotel Keylinga inn 2',
      },
    ],
  }
}
