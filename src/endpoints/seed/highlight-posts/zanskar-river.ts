
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const zanskarRiver: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Zanskar River',
        slug: 'zanskar-river',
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
                                text: 'The Zanskar River is a beautiful Himalayan river flowing through deep gorges and dramatic mountain landscapes.',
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
                                text: 'The Zanskar River flows through the heart of Zanskar Valley, carving its way through rugged mountains and deep gorges. Known for its crystal-clear waters and stunning surroundings, the river transforms into a frozen trail during winter, famously used for the Chadar Trek.',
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
                image: mediaMap['zanskar-river-gallery-image-1.webp'],
                caption: 'Zanskar River Gallery Image 1',
            },
            {
                image: mediaMap['zanskar-river-gallery-image-2.webp'],
                caption: 'Zanskar River Gallery Image 2',
            },
            {
                image: mediaMap['zanskar-river-gallery-image-3.webp'],
                caption: 'Zanskar River Gallery Image 3',
            },
            {
                image: mediaMap['zanskar-river-gallery-image-4.webp'],
                caption: 'Zanskar River Gallery Image 4',
            },
            {
                image: mediaMap['zanskar-river-gallery-image-5.webp'],
                caption: 'Zanskar River Gallery Image 5',
            },
            {
                image: mediaMap['zanskar-river-gallery-image-6.webp'],
                caption: 'Zanskar River Gallery Image 6',
            },
            {
                image: mediaMap['zanskar-river-gallery-image-7.webp'],
                caption: 'Zanskar River Gallery Image 7',
            },
            {
                image: mediaMap['zanskar-river-gallery-image-8.webp'],
                caption: 'Zanskar River Gallery Image 8',
            },
            {
                image: mediaMap['zanskar-river-gallery-image-9.webp'],
                caption: 'Zanskar River Gallery Image 9',
            },
            {
                image: mediaMap['zanskar-river-gallery-image-10.webp'],
                caption: 'Pensila Pass Gallery Image 10',
            },
        ],
    }
}
