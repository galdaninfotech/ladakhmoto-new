
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  mediaMap: Record<string, any>
  author: User
}

export const barPeepalResort: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({ mediaMap, author }) => {
  return {
    name: "Bar Peepal Resort",
    description: "Bar Peepal Resort in Pokhara offers luxurious accommodation, warm hospitality and stunning views of Phewa Lake. Featuring elegant rooms, a rooftop infinity swimming pool, spa facilities, a fitness centre and excellent dining options, it provides a relaxing and memorable stay.",
    website: "https://share.google/zBEQa5q1NVA4zCk0g",
    starRating: "4",
    updatedAt: "2026-06-21T10:26:03.491Z",
    createdAt: "2026-06-21T10:26:03.491Z",
    gallery: [
      {
        image: mediaMap['bar-peepal-resort-image-1.webp'],
        caption: 'Bar Peepal Resort 1',
      },
      {
        image: mediaMap['bar-peepal-resort-image-2.webp'],
        caption: 'Bar Peepal Resort 2',
      },
    ],
  }
}
