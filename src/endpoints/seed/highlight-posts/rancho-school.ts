
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const ranchoSchool: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Rancho School',
        slug: 'rancho-school',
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
                                text: 'Life thrives where the cold reigns.',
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
                                text: 'Located in Shey, Ladakh, Druk Padma Karpo School gained popularity after featuring in the famous Bollywood movie 3 Idiots. Known for its unique architecture, beautiful surroundings, and innovative educational approach, the school is a popular tourist attraction where visitors can explore the iconic Rancho\'s School setting and capture memorable photographs.',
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
                image: mediaMap['rancho-school-gallery-image-1.webp'],
                caption: 'Rancho School Gallery Image 1',
            },
            {
                image: mediaMap['rancho-school-gallery-image-2.webp'],
                caption: 'Rancho School Gallery Image 2',
            },
            {
                image: mediaMap['rancho-school-gallery-image-3.webp'],
                caption: 'Rancho School Gallery Image 3',
            },
            {
                image: mediaMap['rancho-school-gallery-image-4.webp'],
                caption: 'Rancho School Gallery Image 4',
            },
            {
                image: mediaMap['rancho-school-gallery-image-5.webp'],
                caption: 'Rancho School Gallery Image 5',
            },
            {
                image: mediaMap['rancho-school-gallery-image-6.webp'],
                caption: 'Rancho School Gallery Image 6',
            },
            {
                image: mediaMap['rancho-school-gallery-image-7.webp'],
                caption: 'Rancho School Gallery Image 7',
            },
            {
                image: mediaMap['rancho-school-gallery-image-8.webp'],
                caption: 'Rancho School Gallery Image 8',
            },
            {
                image: mediaMap['rancho-school-gallery-image-9.webp'],
                caption: 'Rancho School Gallery Image 9',
            },
            {
                image: mediaMap['rancho-school-gallery-image-10.webp'],
                caption: 'Rancho School Gallery Image 10',
            },
        ],
    }
}
