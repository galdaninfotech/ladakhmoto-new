
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  mediaMap: Record<string, any>
  author: User
}

export const lallujiLuxe: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({ mediaMap, author }) => {
  return {
    name: "Lalluji Luxe",
    description: "Lalluji Luxe in Jaipur offers a stylish boutique stay combining contemporary design with comfort and warm hospitality. Featuring beautifully designed suites, modern amenities, cosy interiors and personalised service, it provides a relaxing home-like experience in the heart of Jaipur.",
    website: "https://share.google/dT1NCTAzdu2dWvXz0",
    starRating: "4",
    updatedAt: "2026-06-21T10:26:03.491Z",
    createdAt: "2026-06-21T10:26:03.491Z",
    gallery: [
      {
        image: mediaMap['lalluji-luxe-image-1.webp'],
        caption: 'Lalluji Luxe 1',
      },
      {
        image: mediaMap['lalluji-luxe-image-2.webp'],
        caption: 'Lalluji Luxe 2',
      },
    ],
  }
}
