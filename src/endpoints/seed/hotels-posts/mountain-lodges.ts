
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  mediaMap: Record<string, any>
  author: User
}

export const mountainLodges: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({ mediaMap, author }) => {
  return {
    name: "Mountain Lodges",
    description: "Mountain Lodges of Nepal in Manang offers a comfortable mountain retreat surrounded by spectacular Himalayan scenery. Featuring cosy rooms, traditional Nepali hospitality, warm dining spaces and breathtaking views of the Annapurna range, it provides a memorable stay along the Annapurna Circuit.",
    website: "https://share.google/WROdJ1kYLB0IDGVCM",
    starRating: "4",
    updatedAt: "2026-06-21T10:26:03.491Z",
    createdAt: "2026-06-21T10:26:03.491Z",
    gallery: [
      {
        image: mediaMap['mountain-lodges-image-1.webp'],
        caption: 'Mountain Lodges 1',
      },
      {
        image: mediaMap['mountain-lodges-image-2.webp'],
        caption: 'Mountain Lodges 2',
      },
    ],
  }
}
