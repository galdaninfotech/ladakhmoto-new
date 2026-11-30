
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const hemisMonastery: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Hemis Monastery',
        slug: 'hemis-monastery',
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
                                text: 'Explore Hemis Monastery, Ladakh’s largest and most famous Buddhist monastery',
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
                                text: 'Visit the beautiful Hemis Monastery, nestled amidst the scenic mountains of Ladakh. Discover its ancient Buddhist traditions, vibrant murals, prayer halls, and spiritual charm while experiencing the region\'s rich cultural heritage.',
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
                image: mediaMap['hemis-monastery-gallery-image-1.webp'],
                caption: 'Hemis Monastery Gallery Image 1',
            },
            {
                image: mediaMap['hemis-monastery-gallery-image-2.webp'],
                caption: 'Hemis Monastery Gallery Image 2',
            },
            {
                image: mediaMap['hemis-monastery-gallery-image-3.webp'],
                caption: 'Hemis Monastery Gallery Image 3',
            },
            {
                image: mediaMap['hemis-monastery-gallery-image-4.webp'],
                caption: 'Hemis Monastery Gallery Image 4',
            },
            {
                image: mediaMap['hemis-monastery-gallery-image-5.webp'],
                caption: 'Hemis Monastery Gallery Image 5',
            },
            {
                image: mediaMap['hemis-monastery-gallery-image-6.webp'],
                caption: 'Hemis Monastery Gallery Image 6',
            },
            {
                image: mediaMap['hemis-monastery-gallery-image-7.webp'],
                caption: 'Hemis Monastery Gallery Image 7',
            },
            {
                image: mediaMap['hemis-monastery-gallery-image-8.webp'],
                caption: 'Hemis Monastery Gallery Image 8',
            },
            {
                image: mediaMap['hemis-monastery-gallery-image-9.webp'],
                caption: 'Hemis Monastery Gallery Image 9',
            },
            {
                image: mediaMap['hemis-monastery-gallery-image-10.webp'],
                caption: 'Hemis Monastery Gallery Image 10',
            },
        ],
    }
}
