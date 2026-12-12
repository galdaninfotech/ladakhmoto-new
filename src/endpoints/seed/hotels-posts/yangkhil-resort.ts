
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  mediaMap: Record<string, any>
  author: User
}

export const yangkhilResort: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({ mediaMap, author }) => {
  return {
    name: "Yangkhil Resort",
    description: "Yangkhil Resort in Trongsa offers a peaceful stay overlooking the historic Trongsa Dzong and surrounding Himalayan landscapes. Featuring comfortable rooms, traditional Bhutanese architecture, a restaurant and warm local hospitality, it provides a pleasant base for exploring central Bhutan.",
    website: "https://share.google/mLMwgTlD7MKsEFUhK",
    starRating: "4",
    updatedAt: "2026-06-21T10:26:03.491Z",
    createdAt: "2026-06-21T10:26:03.491Z",
    gallery: [
      {
        image: mediaMap['yangkhil-resort-image-1.webp'],
        caption: 'Yangkhil Resort 1',
      },
      {
        image: mediaMap['yangkhil-resort-image-2.webp'],
        caption: 'Yangkhil Resort 2',
      },
    ],
  }
}
