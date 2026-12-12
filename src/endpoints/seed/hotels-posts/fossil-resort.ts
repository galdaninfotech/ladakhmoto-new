
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  mediaMap: Record<string, any>
  author: User
}

export const fossilResort: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({ mediaMap, author }) => {
  return {
    name: "Fossil Resort",
    description: "Fossil Premium Resort in Nubra Valley offers a comfortable and relaxing stay surrounded by the stunning Himalayan landscapes. Featuring well-appointed rooms, modern amenities and warm hospitality, the resort provides a peaceful retreat for travellers exploring the beautiful Nubra Valley.",
    website: "https://share.google/Iq2IODLXNW1CeN3h3",
    starRating: "3",
    updatedAt: "2026-06-21T10:26:03.491Z",
    createdAt: "2026-06-21T10:26:03.491Z",
    gallery: [
      {
        image: mediaMap['fossil-resort-image-1.webp'],
        caption: 'Fossil Resort 1',
      },
      {
        image: mediaMap['fossil-resort-image-2.webp'],
        caption: 'Fossil Resort 2',
      },
    ],
  }
}
