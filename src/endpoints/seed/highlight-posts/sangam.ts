
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const sangam: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Sangam',
        slug: 'sangam',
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
                                text: 'Witness the stunning confluence of the Indus and Zanskar Rivers.',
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
                                text: 'Visit the spectacular Sangam Point, where the Indus and Zanskar Rivers meet, creating a breathtaking natural sight. Admire the contrasting colours of the two rivers against the dramatic mountain landscape and capture unforgettable photographs.',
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
                image: mediaMap['sangam-gallery-image-1.webp'],
                caption: 'Sangam Gallery Image 1',
            },
            {
                image: mediaMap['sangam-gallery-image-2.webp'],
                caption: 'Sangam Gallery Image 2',
            },
            {
                image: mediaMap['sangam-gallery-image-3.webp'],
                caption: 'Sangam Gallery Image 3',
            },
            {
                image: mediaMap['sangam-gallery-image-4.webp'],
                caption: 'Sangam Gallery Image 4',
            },
            {
                image: mediaMap['sangam-gallery-image-5.webp'],
                caption: 'Sangam Gallery Image 5',
            },
            {
                image: mediaMap['sangam-gallery-image-6.webp'],
                caption: 'Sangam Gallery Image 6',
            },
            {
                image: mediaMap['sangam-gallery-image-7.webp'],
                caption: 'Sangam Gallery Image 7',
            },
            {
                image: mediaMap['sangam-gallery-image-8.webp'],
                caption: 'Sangam Gallery Image 8',
            },
            {
                image: mediaMap['sangam-gallery-image-9.webp'],
                caption: 'Sangam Gallery Image 9',
            },
            {
                image: mediaMap['sangam-gallery-image-10.webp'],
                caption: 'Sangam Gallery Image 10',
            },
        ],
    }
}
