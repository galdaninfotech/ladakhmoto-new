
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const rinpungDzong: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Rinpung Dzong',
        slug: 'rinpung-dzong',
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
                                text: 'A magnificent fortress showcasing Bhutan\'s rich heritage.',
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
                                text: 'Rinpung Dzong, also known as Paro Dzong, is a historic fortress monastery dating back to the 17th century. Overlooking the Paro River, it is renowned for its traditional Bhutanese architecture, intricate woodwork and beautiful courtyards, offering a glimpse into the country\'s spiritual and cultural heritage.',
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
                image: mediaMap['rinpung-dzong-gallery-image-1.webp'],
                caption: 'Rinpung Dzong Gallery Image 1',
            },
            {
                image: mediaMap['rinpung-dzong-gallery-image-2.webp'],
                caption: 'Rinpung Dzong Gallery Image 2',
            },
            {
                image: mediaMap['rinpung-dzong-gallery-image-3.webp'],
                caption: 'Rinpung Dzong Gallery Image 3',
            },
            {
                image: mediaMap['rinpung-dzong-gallery-image-4.webp'],
                caption: 'Rinpung Dzong Gallery Image 4',
            },
            {
                image: mediaMap['rinpung-dzong-gallery-image-5.webp'],
                caption: 'Rinpung Dzong Gallery Image 5',
            },
            {
                image: mediaMap['rinpung-dzong-gallery-image-6.webp'],
                caption: 'Rinpung Dzong Gallery Image 6',
            },
            {
                image: mediaMap['rinpung-dzong-gallery-image-7.webp'],
                caption: 'Rinpung Dzong Gallery Image 7',
            },
            {
                image: mediaMap['rinpung-dzong-gallery-image-8.webp'],
                caption: 'Rinpung Dzong Gallery Image 8',
            },
            {
                image: mediaMap['rinpung-dzong-gallery-image-9.webp'],
                caption: 'Rinpung Dzong Gallery Image 9',
            },
            {
                image: mediaMap['rinpung-dzong-gallery-image-10.webp'],
                caption: 'Rinpung Dzong Gallery Image 10',
            },
        ],
    }
}
