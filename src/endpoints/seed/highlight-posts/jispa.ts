
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const jispa: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Jispa',
        slug: 'jispa',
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
                                text: 'Discover Jispa, a peaceful Himalayan village nestled along the Bhaga River.',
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
                                text: 'Explore the scenic village of Jispa, surrounded by majestic mountains, lush landscapes, and the flowing Bhaga River. Enjoy its tranquil atmosphere, breathtaking views, and charming natural beauty, making it a perfect stopover in the Himalayas.',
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
                image: mediaMap['jispa-gallery-image-1.webp'],
                caption: 'Jispa Gallery Image 1',
            },
            {
                image: mediaMap['jispa-gallery-image-2.webp'],
                caption: 'Jispa Gallery Image 2',
            },
            {
                image: mediaMap['jispa-gallery-image-3.webp'],
                caption: 'Jispa Gallery Image 3',
            },
            {
                image: mediaMap['jispa-gallery-image-4.webp'],
                caption: 'Jispa Gallery Image 4',
            },
            {
                image: mediaMap['jispa-gallery-image-5.webp'],
                caption: 'Jispa Gallery Image 5',
            },
            {
                image: mediaMap['jispa-gallery-image-6.webp'],
                caption: 'Jispa Gallery Image 6',
            },
            {
                image: mediaMap['jispa-gallery-image-7.webp'],
                caption: 'Jispa Gallery Image 7',
            },
            {
                image: mediaMap['jispa-gallery-image-8.webp'],
                caption: 'Jispa Gallery Image 8',
            },
            {
                image: mediaMap['jispa-gallery-image-9.webp'],
                caption: 'Jispa Gallery Image 9',
            },
            {
                image: mediaMap['jispa-gallery-image-10.webp'],
                caption: 'Jispa Gallery Image 10',
            },
        ],
    }
}
