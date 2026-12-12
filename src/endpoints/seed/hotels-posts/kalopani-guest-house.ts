
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  mediaMap: Record<string, any>
  author: User
}

export const kalopaniGuestHouse: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({ mediaMap, author }) => {
  return {
    name: "Kalopani Guest House",
    description: "Kalopani Guest House offers a cosy mountain stay surrounded by the breathtaking landscapes of the Annapurna region. Featuring comfortable rooms, warm local hospitality and beautiful views of the Himalayan peaks, it provides a peaceful stopover for travellers exploring the Mustang region.",
    website: "https://share.google/sAX6iPeIxtTB7we68",
    starRating: "4",
    updatedAt: "2026-06-21T10:26:03.491Z",
    createdAt: "2026-06-21T10:26:03.491Z",
    gallery: [
      {
        image: mediaMap['kalopani-guest-house-image-1.webp'],
        caption: 'Kalopani Guest House 1',
      },
      {
        image: mediaMap['kalopani-guest-house-image-2.webp'],
        caption: 'Kalopani Guest House 2',
      },
    ],
  }
}
