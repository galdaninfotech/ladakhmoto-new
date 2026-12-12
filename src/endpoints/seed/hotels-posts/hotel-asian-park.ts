
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  mediaMap: Record<string, any>
  author: User
}

export const hotelAsianPark: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({ mediaMap, author }) => {
  return {
    name: "Hotel Asian Park",
    description: "Hotel Asian Park in Srinagar offers comfortable accommodation with modern amenities and warm Kashmiri hospitality. Featuring well-appointed rooms, a rooftop restaurant, fitness centre, garden and excellent dining options, it provides a convenient and relaxing stay close to Dal Lake.",
    website: "https://share.google/kJeoppuH73WvLf6NI",
    starRating: "4",
    updatedAt: "2026-06-21T10:26:03.491Z",
    createdAt: "2026-06-21T10:26:03.491Z",
    gallery: [
      {
        image: mediaMap['hotel-asian-park-image-1.webp'],
        caption: 'Hotel Asian Park 1',
      },
      {
        image: mediaMap['hotel-asian-park-image-2.webp'],
        caption: 'Hotel Asian Park 2',
      },
    ],
  }
}
