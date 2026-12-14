
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  mediaMap: Record<string, any>
  author: User
}

export const hotelMiddlePath: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({ mediaMap, author }) => {
  return {
    name: "Hotel Middle Path",
    description: "Hotel Middle Path in Pokhara offers luxurious accommodation, warm hospitality and stunning views of Phewa Lake. Featuring elegant rooms, a rooftop infinity swimming pool, spa facilities, a fitness centre and excellent dining options, it provides a relaxing and memorable stay.",
    website: "https://share.google/zBEQa5q1NVA4zCk0g",
    starRating: "4",
    updatedAt: "2026-06-21T10:26:03.491Z",
    createdAt: "2026-06-21T10:26:03.491Z",
    gallery: [
      {
        image: mediaMap['hotel-middle-path-image-1.webp'],
        caption: 'Hotel Middle Path 1',
      },
      {
        image: mediaMap['hotel-middle-path-image-2.webp'],
        caption: 'Hotel Middle Path 2',
      },
    ],
  }
}
