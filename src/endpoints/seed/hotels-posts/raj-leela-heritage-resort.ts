
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  mediaMap: Record<string, any>
  author: User
}

export const rajLeelaHeritageResort: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({ mediaMap, author }) => {
  return {
    name: "Raj Leela Heritage Resort",
    description: "Raj Leela Heritage Resort by Estherea in Ghanerao, Rajasthan, offers a luxurious heritage-inspired stay amidst the scenic Aravalli hills. Featuring elegant rooms, beautifully landscaped gardens, a swimming pool, multi-cuisine restaurant and warm hospitality, it provides a relaxing royal retreat.",
    website: "https://share.google/h7hSOwD1EaXvcNCRf",
    starRating: "4",
    updatedAt: "2026-06-21T10:26:03.491Z",
    createdAt: "2026-06-21T10:26:03.491Z",
    gallery: [
      {
        image: mediaMap['raj-leela-heritage-resort-image-1.webp'],
        caption: 'Raj Leela Heritage Resort 1',
      },
      {
        image: mediaMap['raj-leela-heritage-resort-image-2.webp'],
        caption: 'Raj Leela Heritage Resort 2',
      },
    ],
  }
}
