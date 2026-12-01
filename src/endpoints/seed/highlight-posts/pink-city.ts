
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const pinkCity: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Pink City',
        slug: 'pink-city',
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
                image: mediaMap['pink-city-gallery-image-1.webp'],
                caption: 'Pink City Gallery Image 1',
            },
            {
                image: mediaMap['pink-city-gallery-image-2.webp'],
                caption: 'Pink City Gallery Image 2',
            },
            {
                image: mediaMap['pink-city-gallery-image-3.webp'],
                caption: 'Pink City Gallery Image 3',
            },
            {
                image: mediaMap['pink-city-gallery-image-4.webp'],
                caption: 'Pink City Gallery Image 4',
            },
            {
                image: mediaMap['pink-city-gallery-image-5.webp'],
                caption: 'Pink City Gallery Image 5',
            },
            {
                image: mediaMap['pink-city-gallery-image-6.webp'],
                caption: 'Pink City Gallery Image 6',
            },
            {
                image: mediaMap['pink-city-gallery-image-7.webp'],
                caption: 'Pink City Gallery Image 7',
            },
            {
                image: mediaMap['pink-city-gallery-image-8.webp'],
                caption: 'Pink City Gallery Image 8',
            },
            {
                image: mediaMap['pink-city-gallery-image-9.webp'],
                caption: 'Pink City Gallery Image 9',
            },
            {
                image: mediaMap['pink-city-gallery-image-10.webp'],
                caption: 'Pink City Gallery Image 10',
            },
        ],
    }
}
