
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const trongsa: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Trongsa',
        slug: 'trongsa',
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
                                text: 'A historic mountain town at the heart of Bhutan.',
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
                                text: 'Trongsa is a charming mountain town situated in central Bhutan, known for its rich history, traditional architecture and spectacular valley views. Dominated by the magnificent Trongsa Dzong, the town once served as an important strategic centre connecting eastern and western Bhutan and remains deeply significant to the country\'s royal heritage.',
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
                image: mediaMap['trongsa-gallery-image-1.webp'],
                caption: 'Trongsa Gallery Image 1',
            },
            {
                image: mediaMap['trongsa-gallery-image-2.webp'],
                caption: 'Trongsa Gallery Image 2',
            },
            {
                image: mediaMap['trongsa-gallery-image-3.webp'],
                caption: 'Trongsa Gallery Image 3',
            },
            {
                image: mediaMap['trongsa-gallery-image-4.webp'],
                caption: 'Trongsa Gallery Image 4',
            },
            {
                image: mediaMap['trongsa-gallery-image-5.webp'],
                caption: 'Trongsa Gallery Image 5',
            },
            {
                image: mediaMap['trongsa-gallery-image-6.webp'],
                caption: 'Trongsa Gallery Image 6',
            },
            {
                image: mediaMap['trongsa-gallery-image-7.webp'],
                caption: 'Trongsa Gallery Image 7',
            },
            {
                image: mediaMap['trongsa-gallery-image-8.webp'],
                caption: 'Trongsa Gallery Image 8',
            },
            {
                image: mediaMap['trongsa-gallery-image-9.webp'],
                caption: 'Trongsa Gallery Image 9',
            },
            {
                image: mediaMap['trongsa-gallery-image-10.webp'],
                caption: 'Trongsa Gallery Image 10',
            },
        ],
    }
}
