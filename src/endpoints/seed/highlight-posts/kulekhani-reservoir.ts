
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const kulekhaniReservoir: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Kulekhani Reservoir',
        slug: 'kulekhani-reservoir',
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
                image: mediaMap['kulekhani-reservoir-gallery-image-1.webp'],
                caption: 'Kulekhani Reservoir Gallery Image 1',
            },
            {
                image: mediaMap['kulekhani-reservoir-gallery-image-2.webp'],
                caption: 'Kulekhani Reservoir Gallery Image 2',
            },
            {
                image: mediaMap['kulekhani-reservoir-gallery-image-3.webp'],
                caption: 'Kulekhani Reservoir Gallery Image 3',
            },
            {
                image: mediaMap['kulekhani-reservoir-gallery-image-4.webp'],
                caption: 'Kulekhani Reservoir Gallery Image 4',
            },
            {
                image: mediaMap['kulekhani-reservoir-gallery-image-5.webp'],
                caption: 'Kulekhani Reservoir Gallery Image 5',
            },
            {
                image: mediaMap['kulekhani-reservoir-gallery-image-6.webp'],
                caption: 'Kulekhani Reservoir Gallery Image 6',
            },
            {
                image: mediaMap['kulekhani-reservoir-gallery-image-7.webp'],
                caption: 'Kulekhani Reservoir Gallery Image 7',
            },
            {
                image: mediaMap['kulekhani-reservoir-gallery-image-8.webp'],
                caption: 'Kulekhani Reservoir Gallery Image 8',
            },
            {
                image: mediaMap['kulekhani-reservoir-gallery-image-9.webp'],
                caption: 'Kulekhani Reservoir Gallery Image 9',
            },
            {
                image: mediaMap['kulekhani-reservoir-gallery-image-10.webp'],
                caption: 'Kulekhani Reservoir Gallery Image 10',
            },
        ],
    }
}
