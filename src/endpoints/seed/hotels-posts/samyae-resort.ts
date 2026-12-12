
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  mediaMap: Record<string, any>
  author: User
}

export const samyaeResort: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({ mediaMap, author }) => {
  return {
    name: "Samyae Resort",
    description: "Samyae Resort in Bumthang offers a comfortable stay surrounded by the scenic beauty of Bhutan's picturesque valley. Featuring traditionally inspired architecture, spacious rooms, beautiful mountain views, a multi-cuisine restaurant and bar, it combines modern comforts with authentic Bhutanese hospitality.",
    website: "https://share.google/spA3zbTbi4kR6vk0D",
    starRating: "4",
    updatedAt: "2026-06-21T10:26:03.491Z",
    createdAt: "2026-06-21T10:26:03.491Z",
    gallery: [
      {
        image: mediaMap['samyae-resort-image-1.webp'],
        caption: 'Samyae Resort 1',
      },
      {
        image: mediaMap['samyae-resort-image-2.webp'],
        caption: 'Samyae Resort 2',
      },
    ],
  }
}
