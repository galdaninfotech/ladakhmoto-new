
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  mediaMap: Record<string, any>
  author: User
}

export const regentaResort: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({ mediaMap, author }) => {
  return {
    name: "Regenta Resort",
    description: "Regenta Resort in Chitwan offers a relaxing stay surrounded by the natural beauty of Nepal's Terai region. Featuring comfortable rooms, a swimming pool, restaurant, bar and modern amenities, it provides a pleasant base for exploring Chitwan National Park and enjoying wildlife experiences.",
    website: "https://share.google/mh7xZjSASTG0kZ6ye",
    starRating: "4",
    updatedAt: "2026-06-21T10:26:03.491Z",
    createdAt: "2026-06-21T10:26:03.491Z",
    gallery: [
      {
        image: mediaMap['regenta-resort-image-1.webp'],
        caption: 'Regenta Resort 1',
      },
      {
        image: mediaMap['regenta-resort-image-2.webp'],
        caption: 'Regenta Resort 2',
      },
    ],
  }
}
