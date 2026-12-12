
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  mediaMap: Record<string, any>
  author: User
}

export const holidayInnAgra: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({ mediaMap, author }) => {
  return {
    name: "Holiday Inn Agra",
    description: "Holiday Inn Agra offers a comfortable and modern stay with convenient access to the city's major attractions, including the Taj Mahal. Featuring well-appointed rooms, an outdoor swimming pool, fitness centre, spa and multiple dining options, it ensures a relaxing experience.",
    website: "https://share.google/gasMhR2uzCEAcjCzt",
    starRating: "4",
    updatedAt: "2026-06-21T10:26:03.491Z",
    createdAt: "2026-06-21T10:26:03.491Z",
    gallery: [
      {
        image: mediaMap['holiday-inn-agra-image-1.webp'],
        caption: 'Holiday Inn Agra 1',
      },
      {
        image: mediaMap['holiday-inn-agra-image-2.webp'],
        caption: 'Holiday Inn Agra 2',
      },
    ],
  }
}
