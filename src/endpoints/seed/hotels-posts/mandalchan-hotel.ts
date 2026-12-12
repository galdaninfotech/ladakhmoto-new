
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  mediaMap: Record<string, any>
  author: User
}

export const mandalchanHotel: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({ mediaMap, author }) => {
  return {
    name: "Mandalchan Hotel",
    description: "Hotel Mandalchan in Leh offers a comfortable and welcoming stay with cosy rooms and warm local hospitality. Set against the beautiful backdrop of the Ladakhi mountains, the hotel provides a relaxing atmosphere and a convenient base for travellers exploring Leh and its surrounding attractions.",
    website: "https://share.google/k6Voy71Y2OZU3RX7L",
    starRating: "3",
    updatedAt: "2026-06-21T10:26:03.491Z",
    createdAt: "2026-06-21T10:26:03.491Z",
    gallery: [
      {
        image: mediaMap['mandalchan-hotel-image-1.webp'],
        caption: 'Mandalchan Hotel 1',
      },
      {
        image: mediaMap['mandalchan-hotel-image-2.webp'],
        caption: 'Mandalchan Hotel 2',
      },
    ],
  }
}
