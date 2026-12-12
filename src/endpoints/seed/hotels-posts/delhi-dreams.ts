
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  mediaMap: Record<string, any>
  author: User
}

export const delhiDreams: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({ mediaMap, author }) => {
  return {
    name: "Hotel Delhi Dreams",
    description: "Hotel Delhi Dreams offers a comfortable and welcoming stay with well-appointed rooms and essential amenities. With a relaxing ambience and convenient facilities, the hotel provides a pleasant experience for guests seeking a comfortable stay in Delhi.",
    website: "https://share.google/pEOuMldeJZUoMhZfV",
    starRating: "4",
    updatedAt: "2026-06-21T10:26:03.491Z",
    createdAt: "2026-06-21T10:26:03.491Z",
    gallery: [
      {
        image: mediaMap['delhi-dreams-image-1.webp'],
        caption: 'Hotel Delhi Dreams 1',
      },
      {
        image: mediaMap['delhi-dreams-image-2.webp'],
        caption: 'Hotel Delhi Dreams 2',
      },
    ],
  }
}
