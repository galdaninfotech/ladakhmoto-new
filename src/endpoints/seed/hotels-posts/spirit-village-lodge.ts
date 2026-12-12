
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  mediaMap: Record<string, any>
  author: User
}

export const spiritVillageLodge: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({ mediaMap, author }) => {
  return {
    name: "Spirit Village Lodge",
    description: "Spirit Village Lodge in Punakha offers a peaceful stay surrounded by Bhutan's beautiful countryside. Featuring elegantly designed rooms with traditional Bhutanese craftsmanship, stunning views of Punakha Dzong, a restaurant, bar, spa and hot stone bath, it combines comfort with authentic local charm.",
    website: "https://share.google/uYSdQrnEyieZHd1LC",
    starRating: "4",
    updatedAt: "2026-06-21T10:26:03.491Z",
    createdAt: "2026-06-21T10:26:03.491Z",
    gallery: [
      {
        image: mediaMap['spirit-village-lodge-image-1.webp'],
        caption: 'Spirit Village Lodge 1',
      },
      {
        image: mediaMap['spirit-village-lodge-image-2.webp'],
        caption: 'Spirit Village Lodge 2',
      },
    ],
  }
}
