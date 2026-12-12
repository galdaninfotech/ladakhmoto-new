
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const hotelCurios: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({ mediaMap, author }) => {
    return {
        name: "Hotel Curios",
        description: "Hotel Curio's in Srinagar offers a comfortable and welcoming stay, combining modern amenities with warm hospitality. Ideally suited for travellers exploring the beautiful city of Srinagar, the hotel provides a relaxing base to experience the region's scenic attractions and local culture.",
        website: "https://share.google/5757teF6Ln640yvbS",
        starRating: "3",
        updatedAt: "2026-06-21T10:26:03.491Z",
        createdAt: "2026-06-21T10:26:03.491Z",
        gallery: [
      {
        image: mediaMap['hotel-curios-image-1.webp'],
        caption: 'Hotel Curios 1',
      },
      {
        image: mediaMap['hotel-curios-image-2.webp'],
        caption: 'Hotel Curios 2',
      },
    ],
    }
}
