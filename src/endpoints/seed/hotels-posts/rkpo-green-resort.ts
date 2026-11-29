
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  mediaMap: Record<string, any>
  author: User
}

export const rkpoGreenResort: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({ mediaMap, author }) => {
  return {
    name: "Rkpo Green Resort",
    description: "RKPO Green Resort in Punakha offers a peaceful retreat surrounded by lush pine forests and beautiful valley views. Featuring elegant rooms, traditional Bhutanese architecture, a restaurant, open-sky bar and spa, it combines natural beauty, comfort and warm Bhutanese hospitality.",
    website: "https://share.google/kzLup1pZXxOaqfH5U",
    starRating: "4",
    updatedAt: "2026-06-21T10:26:03.491Z",
    createdAt: "2026-06-21T10:26:03.491Z",
    image: [
      mediaMap['rkpo-green-resort-image-1.webp'], 
      mediaMap['rkpo-green-resort-image-2.webp']
    ],
  }
}
