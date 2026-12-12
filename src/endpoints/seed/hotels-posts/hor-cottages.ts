
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const horCottages: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({ mediaMap, author }) => {
    return {
        name: "Hor Cottages",
        description: "Hor Cottages in Hanle offer a peaceful stay amidst the remote and breathtaking landscapes of Changthang. Surrounded by vast open valleys and clear skies, the cottages provide a cosy and authentic experience, making them an ideal base for exploring Hanle and its famous stargazing opportunities.",
        website: "https://share.google/VUa0ss0vqwBN1FWos",
        starRating: "3",
        updatedAt: "2026-06-21T10:26:03.491Z",
        createdAt: "2026-06-21T10:26:03.491Z",
        gallery: [
      {
        image: mediaMap['hor-cottages-image-1.webp'],
        caption: 'Hor Cottages 1',
      },
      {
        image: mediaMap['hor-cottages-image-2.webp'],
        caption: 'Hor Cottages 2',
      },
    ],
    }
}
