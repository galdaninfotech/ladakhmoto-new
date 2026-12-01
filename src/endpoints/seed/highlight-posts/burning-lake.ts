
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const burningLake: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Burning Lake',
        slug: 'burning-lake',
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
                image: mediaMap['burning-lake-gallery-image-1.webp'],
                caption: 'Burning Lake Gallery Image 1',
            },
            {
                image: mediaMap['burning-lake-gallery-image-2.webp'],
                caption: 'Burning Lake Gallery Image 2',
            },
            {
                image: mediaMap['burning-lake-gallery-image-3.webp'],
                caption: 'Burning Lake Gallery Image 3',
            },
            {
                image: mediaMap['burning-lake-gallery-image-4.webp'],
                caption: 'Burning Lake Gallery Image 4',
            },
            {
                image: mediaMap['burning-lake-gallery-image-5.webp'],
                caption: 'Burning Lake Gallery Image 5',
            },
            {
                image: mediaMap['burning-lake-gallery-image-6.webp'],
                caption: 'Burning Lake Gallery Image 6',
            },
            {
                image: mediaMap['burning-lake-gallery-image-7.webp'],
                caption: 'Burning Lake Gallery Image 7',
            },
            {
                image: mediaMap['burning-lake-gallery-image-8.webp'],
                caption: 'Burning Lake Gallery Image 8',
            },
            {
                image: mediaMap['burning-lake-gallery-image-9.webp'],
                caption: 'Burning Lake Gallery Image 9',
            },
            {
                image: mediaMap['burning-lake-gallery-image-10.webp'],
                caption: 'Burning Lake Gallery Image 10',
            },
        ],
    }
}
