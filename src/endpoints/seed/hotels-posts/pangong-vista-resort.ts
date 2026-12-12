
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const pangongVistaResort: (args: PostArgs) => RequiredDataFromCollectionSlug<'hotels'> = ({ mediaMap, author }) => {
    return {
        name: "Pangong Vista Resort",
        description: "Pangong Vista Resort offers a comfortable stay near the stunning Pangong Lake, surrounded by the majestic mountains of Ladakh. With cosy accommodation and beautiful views of the surrounding landscapes, the resort provides a relaxing experience in one of Ladakh's most picturesque destinations.",
        website: "https://share.google/eeAHTbsPrNvzzygra",
        starRating: "3",
        updatedAt: "2026-06-21T10:26:03.491Z",
        createdAt: "2026-06-21T10:26:03.491Z",
        gallery: [
      {
        image: mediaMap['pangong-vista-resort-image-1.webp'],
        caption: 'Pangong Vista Resort 1',
      },
      {
        image: mediaMap['pangong-vista-resort-image-2.webp'],
        caption: 'Pangong Vista Resort 2',
      },
    ],
    }
}
