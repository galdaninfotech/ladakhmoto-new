
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const paroDzong: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Paro Dzong',
        slug: 'paro-dzong',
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
                                text: 'An iconic fortress monastery overlooking the Paro Valley.',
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
                                text: 'Paro Dzong, also known as Rinpung Dzong, is one of Bhutan\'s finest examples of traditional architecture. Dating back to the 17th century, this impressive fortress houses administrative offices and monastic quarters, offering a glimpse into Bhutan\'s rich history, culture and spiritual heritage.',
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
                image: mediaMap['paro-dzong-gallery-image-1.webp'],
                caption: 'Paro Dzong Gallery Image 1',
            },
            {
                image: mediaMap['paro-dzong-gallery-image-2.webp'],
                caption: 'Paro Dzong Gallery Image 2',
            },
            {
                image: mediaMap['paro-dzong-gallery-image-3.webp'],
                caption: 'Paro Dzong Gallery Image 3',
            },
            {
                image: mediaMap['paro-dzong-gallery-image-4.webp'],
                caption: 'Paro Dzong Gallery Image 4',
            },
            {
                image: mediaMap['paro-dzong-gallery-image-5.webp'],
                caption: 'Paro Dzong Gallery Image 5',
            },
            {
                image: mediaMap['paro-dzong-gallery-image-6.webp'],
                caption: 'Paro Dzong Gallery Image 6',
            },
            {
                image: mediaMap['paro-dzong-gallery-image-7.webp'],
                caption: 'Paro Dzong Gallery Image 7',
            },
            {
                image: mediaMap['paro-dzong-gallery-image-8.webp'],
                caption: 'Paro Dzong Gallery Image 8',
            },
            {
                image: mediaMap['paro-dzong-gallery-image-9.webp'],
                caption: 'Paro Dzong Gallery Image 9',
            },
            {
                image: mediaMap['paro-dzong-gallery-image-10.webp'],
                caption: 'Paro Dzong Gallery Image 10',
            },
        ],
    }
}
