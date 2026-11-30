
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const tsokarLake: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Tsokar Lake',
        slug: 'tsokar-lake',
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
                                text: 'Discover Tso Kar Lake, a stunning high-altitude saltwater lake in Ladakh.',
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
                                text: 'Visit the breathtaking Tso Kar Lake, surrounded by vast open landscapes, rugged mountains, and unique wildlife. Enjoy its peaceful surroundings, mesmerizing reflections, and the beauty of Ladakh\'s remote Changthang region.',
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
                image: mediaMap['tsokar-lake-gallery-image-1.webp'],
                caption: 'Tsokar Lake Gallery Image 1',
            },
            {
                image: mediaMap['tsokar-lake-gallery-image-2.webp'],
                caption: 'Tsokar Lake Gallery Image 2',
            },
            {
                image: mediaMap['tsokar-lake-gallery-image-3.webp'],
                caption: 'Tsokar Lake Gallery Image 3',
            },
            {
                image: mediaMap['tsokar-lake-gallery-image-4.webp'],
                caption: 'Tsokar Lake Gallery Image 4',
            },
            {
                image: mediaMap['tsokar-lake-gallery-image-5.webp'],
                caption: 'Tsokar Lake Gallery Image 5',
            },
            {
                image: mediaMap['tsokar-lake-gallery-image-6.webp'],
                caption: 'Tsokar Lake Gallery Image 6',
            },
            {
                image: mediaMap['tsokar-lake-gallery-image-7.webp'],
                caption: 'Tsokar Lake Gallery Image 7',
            },
            {
                image: mediaMap['tsokar-lake-gallery-image-8.webp'],
                caption: 'Tsokar Lake Gallery Image 8',
            },
            {
                image: mediaMap['tsokar-lake-gallery-image-9.webp'],
                caption: 'Tsokar Lake Gallery Image 9',
            },
            {
                image: mediaMap['tsokar-lake-gallery-image-10.webp'],
                caption: 'Tsokar Lake Gallery Image 10',
            },
        ],
    }
}
