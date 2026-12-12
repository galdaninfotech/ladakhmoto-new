
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  mediaMap: Record<string, any>
  author: User
}

export const hotelThrive: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({ mediaMap, author }) => {
  return {
    name: "Hotel Thrive",
    description: "Hotel Thrive in Kathmandu offers a stylish and comfortable stay with a unique tropical courtyard ambience. Featuring spacious rooms, beautiful garden surroundings, a rooftop terrace, restaurant and bar, it provides a peaceful retreat within walking distance of Thamel's vibrant attractions.",
    website: "https://share.google/LEacu8XCi77tbhETZ",
    starRating: "4",
    updatedAt: "2026-06-21T10:26:03.491Z",
    createdAt: "2026-06-21T10:26:03.491Z",
    gallery: [
      {
        image: mediaMap['hotel-thrive-image-1.webp'],
        caption: 'Hotel Thrive 1',
      },
      {
        image: mediaMap['hotel-thrive-image-2.webp'],
        caption: 'Hotel Thrive 2',
      },
    ],
  }
}
