
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const jakarDzong: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Jakar Dzong',
        slug: 'jakar-dzong',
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
                                text: 'A historic fortress overlooking the beautiful Bumthang Valley.',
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
                                text: 'Jakar Dzong, also known as the Castle of the White Bird, is a historic fortress monastery dating back to the 16th century. Perched on a ridge overlooking the Chamkhar Valley, it is renowned for its traditional Bhutanese architecture, historical significance and panoramic views of the surrounding mountains.',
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
                image: mediaMap['jakar-dzong-gallery-image-1.webp'],
                caption: 'Jakar Dzong Gallery Image 1',
            },
            {
                image: mediaMap['jakar-dzong-gallery-image-2.webp'],
                caption: 'Jakar Dzong Gallery Image 2',
            },
            {
                image: mediaMap['jakar-dzong-gallery-image-3.webp'],
                caption: 'Jakar Dzong Gallery Image 3',
            },
            {
                image: mediaMap['jakar-dzong-gallery-image-4.webp'],
                caption: 'Jakar Dzong Gallery Image 4',
            },
            {
                image: mediaMap['jakar-dzong-gallery-image-5.webp'],
                caption: 'Jakar Dzong Gallery Image 5',
            },
            {
                image: mediaMap['jakar-dzong-gallery-image-6.webp'],
                caption: 'Jakar Dzong Gallery Image 6',
            },
            {
                image: mediaMap['jakar-dzong-gallery-image-7.webp'],
                caption: 'Jakar Dzong Gallery Image 7',
            },
            {
                image: mediaMap['jakar-dzong-gallery-image-8.webp'],
                caption: 'Jakar Dzong Gallery Image 8',
            },
            {
                image: mediaMap['jakar-dzong-gallery-image-9.webp'],
                caption: 'Jakar Dzong Gallery Image 9',
            },
            {
                image: mediaMap['jakar-dzong-gallery-image-10.webp'],
                caption: 'Jakar Dzong Gallery Image 10',
            },
        ],
    }
}
