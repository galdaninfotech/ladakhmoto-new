
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const sheyPalace: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Shey Palace',
        slug: 'shey-palace',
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
                                text: 'Life thrives where the cold reigns.',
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
                                text: 'Shey Palace, located near Leh in Ladakh, is a historic royal residence that once served as the summer palace of the Ladakhi kings. Perched on a hilltop, it offers stunning views of the surrounding mountains and Indus Valley. The palace is renowned for its ancient Buddhist heritage, beautiful murals, and a magnificent copper-gilded statue of Shakyamuni Buddha, making it a must-visit destination for history, culture, and architecture lovers.',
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
                image: mediaMap['shey-palace-gallery-image-1.webp'],
                caption: 'Shey Palace Gallery Image 1',
            },
            {
                image: mediaMap['shey-palace-gallery-image-2.webp'],
                caption: 'Shey Palace Gallery Image 2',
            },
            {
                image: mediaMap['shey-palace-gallery-image-3.webp'],
                caption: 'Shey Palace Gallery Image 3',
            },
            {
                image: mediaMap['shey-palace-gallery-image-4.webp'],
                caption: 'Shey Palace Gallery Image 4',
            },
            {
                image: mediaMap['shey-palace-gallery-image-5.webp'],
                caption: 'Shey Palace Gallery Image 5',
            },
            {
                image: mediaMap['shey-palace-gallery-image-6.webp'],
                caption: 'Shey Palace Gallery Image 6',
            },
            {
                image: mediaMap['shey-palace-gallery-image-7.webp'],
                caption: 'Shey Palace Gallery Image 7',
            },
            {
                image: mediaMap['shey-palace-gallery-image-8.webp'],
                caption: 'Shey Palace Gallery Image 8',
            },
            {
                image: mediaMap['shey-palace-gallery-image-9.webp'],
                caption: 'Shey Palace Gallery Image 9',
            },
            {
                image: mediaMap['shey-palace-gallery-image-10.webp'],
                caption: 'Shey Palace Gallery Image 10',
            },
        ],
    }
}
