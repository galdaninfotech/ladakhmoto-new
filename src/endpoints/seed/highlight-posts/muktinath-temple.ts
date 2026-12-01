
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const muktinathTemple: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Muktinath Temple',
        slug: 'muktinath-temple',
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
                                text: 'A sacred Himalayan pilgrimage site revered by Hindus and Buddhists.',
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
                                text: 'Muktinath Temple is one of Nepal\'s most important pilgrimage destinations, situated at an altitude of approximately 3,800 metres in the Mustang region. Dedicated to Lord Vishnu, the temple is revered by both Hindus and Buddhists and is famous for its 108 water spouts and eternal flame, symbolising the harmony of nature and spirituality.',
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
                image: mediaMap['muktinath-temple-gallery-image-1.webp'],
                caption: 'Muktinath Temple Gallery Image 1',
            },
            {
                image: mediaMap['muktinath-temple-gallery-image-2.webp'],
                caption: 'Muktinath Temple Gallery Image 2',
            },
            {
                image: mediaMap['muktinath-temple-gallery-image-3.webp'],
                caption: 'Muktinath Temple Gallery Image 3',
            },
            {
                image: mediaMap['muktinath-temple-gallery-image-4.webp'],
                caption: 'Muktinath Temple Gallery Image 4',
            },
            {
                image: mediaMap['muktinath-temple-gallery-image-5.webp'],
                caption: 'Muktinath Temple Gallery Image 5',
            },
            {
                image: mediaMap['muktinath-temple-gallery-image-6.webp'],
                caption: 'Muktinath Temple Gallery Image 6',
            },
            {
                image: mediaMap['muktinath-temple-gallery-image-7.webp'],
                caption: 'Muktinath Temple Gallery Image 7',
            },
            {
                image: mediaMap['muktinath-temple-gallery-image-8.webp'],
                caption: 'Muktinath Temple Gallery Image 8',
            },
            {
                image: mediaMap['muktinath-temple-gallery-image-9.webp'],
                caption: 'Muktinath Temple Gallery Image 9',
            },
            {
                image: mediaMap['muktinath-temple-gallery-image-10.webp'],
                caption: 'Muktinath Temple Gallery Image 10',
            },
        ],
    }
}
