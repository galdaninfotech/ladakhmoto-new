
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const suruValley: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Suru Valley',
        slug: 'suru-valley',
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
                                text: 'Discover Suru Valley, famous for its breathtaking landscapes and majestic mountain views.',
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
                                text: 'Explore the beautiful Suru Valley, surrounded by lush green fields, charming villages, flowing rivers, and snow-capped peaks. Enjoy its peaceful atmosphere and stunning views of the majestic Nun-Kun mountain range while experiencing the natural beauty of Ladakh.',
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
                image: mediaMap['suru-valley-gallery-image-1.webp'],
                caption: 'Suru Valley Gallery Image 1',
            },
            {
                image: mediaMap['suru-valley-gallery-image-2.webp'],
                caption: 'Suru Valley Gallery Image 2',
            },
            {
                image: mediaMap['suru-valley-gallery-image-3.webp'],
                caption: 'Suru Valley Gallery Image 3',
            },
            {
                image: mediaMap['suru-valley-gallery-image-4.webp'],
                caption: 'Suru Valley Gallery Image 4',
            },
            {
                image: mediaMap['suru-valley-gallery-image-5.webp'],
                caption: 'Suru Valley Gallery Image 5',
            },
            {
                image: mediaMap['suru-valley-gallery-image-6.webp'],
                caption: 'Suru Valley Gallery Image 6',
            },
            {
                image: mediaMap['suru-valley-gallery-image-7.webp'],
                caption: 'Suru Valley Gallery Image 7',
            },
            {
                image: mediaMap['suru-valley-gallery-image-8.webp'],
                caption: 'Suru Valley Gallery Image 8',
            },
            {
                image: mediaMap['suru-valley-gallery-image-9.webp'],
                caption: 'Suru Valley Gallery Image 9',
            },
            {
                image: mediaMap['suru-valley-gallery-image-10.webp'],
                caption: 'Suru Valley Gallery Image 10',
            },
        ],
    }
}
