
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const nuwakotFort: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Nuwakot Fort',
        slug: 'nuwakot-fort',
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
                image: mediaMap['nuwakot-fort-gallery-image-1.webp'],
                caption: 'Nuwakot Fort Gallery Image 1',
            },
            {
                image: mediaMap['nuwakot-fort-gallery-image-2.webp'],
                caption: 'Nuwakot Fort Gallery Image 2',
            },
            {
                image: mediaMap['nuwakot-fort-gallery-image-3.webp'],
                caption: 'Nuwakot Fort Gallery Image 3',
            },
            {
                image: mediaMap['nuwakot-fort-gallery-image-4.webp'],
                caption: 'Nuwakot Fort Gallery Image 4',
            },
            {
                image: mediaMap['nuwakot-fort-gallery-image-5.webp'],
                caption: 'Nuwakot Fort Gallery Image 5',
            },
            {
                image: mediaMap['nuwakot-fort-gallery-image-6.webp'],
                caption: 'Nuwakot Fort Gallery Image 6',
            },
            {
                image: mediaMap['nuwakot-fort-gallery-image-7.webp'],
                caption: 'Nuwakot Fort Gallery Image 7',
            },
            {
                image: mediaMap['nuwakot-fort-gallery-image-8.webp'],
                caption: 'Nuwakot Fort Gallery Image 8',
            },
            {
                image: mediaMap['nuwakot-fort-gallery-image-9.webp'],
                caption: 'Nuwakot Fort Gallery Image 9',
            },
            {
                image: mediaMap['nuwakot-fort-gallery-image-10.webp'],
                caption: 'Nuwakot Fort Gallery Image 10',
            },
        ],
    }
}
