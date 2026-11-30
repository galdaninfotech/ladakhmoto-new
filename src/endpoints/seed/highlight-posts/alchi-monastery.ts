
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const alchiMonastery: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Alchi Monastery',
        slug: 'alchi-monastery',
        _status: 'published',
        intro: {
            root: {
                type: 'root',
                children: [
                    {
                        type: 'paragraph',
                        children: [
                            {
                                type: 'text',
                                text: 'Discover Alchi Monastery, famous for its ancient Buddhist art and heritage.',
                                version: 1,
                            },
                        ],
                        direction: 'ltr',
                        format: '',
                        indent: 0,
                        version: 1,
                    },
                ],
                direction: 'ltr',
                format: '',
                indent: 0,
                version: 1,
            },
        },
        description: {
            root: {
                type: 'root',
                children: [
                    {
                        type: 'paragraph',
                        children: [
                            {
                                type: 'text',
                                text: 'Visit the historic Alchi Monastery, renowned for its beautiful murals, ancient wall paintings, and unique Buddhist architecture. Explore its peaceful surroundings and experience the rich cultural and spiritual heritage of Ladakh.',
                                version: 1,
                            },
                        ],
                        direction: 'ltr',
                        format: '',
                        indent: 0,
                        version: 1,
                    },
                ],
                direction: 'ltr',
                format: '',
                indent: 0,
                version: 1,
            },
        },
        gallery: [
            {
                image: mediaMap['alchi-monastery-gallery-image-1.webp'],
                caption: 'Alchi Monastery Gallery Image 1',
            },
            {
                image: mediaMap['alchi-monastery-gallery-image-2.webp'],
                caption: 'Alchi Monastery Gallery Image 2',
            },
            {
                image: mediaMap['alchi-monastery-gallery-image-3.webp'],
                caption: 'Alchi Monastery Gallery Image 3',
            },
            {
                image: mediaMap['alchi-monastery-gallery-image-4.webp'],
                caption: 'Alchi Monastery Gallery Image 4',
            },
            {
                image: mediaMap['alchi-monastery-gallery-image-5.webp'],
                caption: 'Alchi Monastery Gallery Image 5',
            },
            {
                image: mediaMap['alchi-monastery-gallery-image-6.webp'],
                caption: 'Alchi Monastery Gallery Image 6',
            },
            {
                image: mediaMap['alchi-monastery-gallery-image-7.webp'],
                caption: 'Alchi Monastery Gallery Image 7',
            },
            {
                image: mediaMap['alchi-monastery-gallery-image-8.webp'],
                caption: 'Alchi Monastery Gallery Image 8',
            },
            {
                image: mediaMap['alchi-monastery-gallery-image-9.webp'],
                caption: 'Alchi Monastery Gallery Image 9',
            },
            {
                image: mediaMap['alchi-monastery-gallery-image-10.webp'],
                caption: 'Alchi Monastery Gallery Image 10',
            },
        ],
    }
}
