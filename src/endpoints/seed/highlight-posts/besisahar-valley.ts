
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const besisaharValley: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Besisahar Valley',
        slug: 'besisahar-valley',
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
                                text: 'iiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiii',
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
                                text: 'dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd',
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
                image: mediaMap['besisahar-valley-gallery-image-1.webp'],
                caption: 'Besisahar Valley Gallery Image 1',
            },
            {
                image: mediaMap['besisahar-valley-gallery-image-2.webp'],
                caption: 'Besisahar Valley Gallery Image 2',
            },
            {
                image: mediaMap['besisahar-valley-gallery-image-3.webp'],
                caption: 'Besisahar Valley Gallery Image 3',
            },
            {
                image: mediaMap['besisahar-valley-gallery-image-4.webp'],
                caption: 'Besisahar Valley Gallery Image 4',
            },
            {
                image: mediaMap['besisahar-valley-gallery-image-5.webp'],
                caption: 'Besisahar Valley Gallery Image 5',
            },
            {
                image: mediaMap['besisahar-valley-gallery-image-6.webp'],
                caption: 'Besisahar Valley Gallery Image 6',
            },
            {
                image: mediaMap['besisahar-valley-gallery-image-7.webp'],
                caption: 'Besisahar Valley Gallery Image 7',
            },
            {
                image: mediaMap['besisahar-valley-gallery-image-8.webp'],
                caption: 'Besisahar Valley Gallery Image 8',
            },
            {
                image: mediaMap['besisahar-valley-gallery-image-9.webp'],
                caption: 'Besisahar Valley Gallery Image 9',
            },
            {
                image: mediaMap['besisahar-valley-gallery-image-10.webp'],
                caption: 'Besisahar Valley Gallery Image 10',
            },
        ],
    }
}
