
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const karshaMonastery: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Karsha Monastery',
        slug: 'karsha-monastery',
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
                                text: 'Karsha Monastery is the largest monastery in Zanskar, perched on a hillside overlooking the beautiful valley.',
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
                                text: 'Karsha Monastery is one of the most important Buddhist monasteries in Zanskar, dating back several centuries. Built along a mountainside, it offers beautiful views of the surrounding valley and traditional villages. Known for its ancient murals, prayer halls and peaceful atmosphere, it provides a wonderful glimpse into Zanskar\'s rich Buddhist heritage.',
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
                image: mediaMap['karsha-monastery-gallery-image-1.webp'],
                caption: 'Karsha Monastery Gallery Image 1',
            },
            {
                image: mediaMap['karsha-monastery-gallery-image-2.webp'],
                caption: 'Karsha Monastery Gallery Image 2',
            },
            {
                image: mediaMap['karsha-monastery-gallery-image-3.webp'],
                caption: 'Karsha Monastery Gallery Image 3',
            },
            {
                image: mediaMap['karsha-monastery-gallery-image-4.webp'],
                caption: 'Karsha Monastery Gallery Image 4',
            },
            {
                image: mediaMap['karsha-monastery-gallery-image-5.webp'],
                caption: 'Karsha Monastery Gallery Image 5',
            },
            {
                image: mediaMap['karsha-monastery-gallery-image-6.webp'],
                caption: 'Karsha Monastery Gallery Image 6',
            },
            {
                image: mediaMap['karsha-monastery-gallery-image-7.webp'],
                caption: 'Karsha Monastery Gallery Image 7',
            },
            {
                image: mediaMap['karsha-monastery-gallery-image-8.webp'],
                caption: 'Karsha Monastery Gallery Image 8',
            },
            {
                image: mediaMap['karsha-monastery-gallery-image-9.webp'],
                caption: 'Karsha Monastery Gallery Image 9',
            },
            {
                image: mediaMap['karsha-monastery-gallery-image-10.webp'],
                caption: 'Karsha Monastery Gallery Image 10',
            },
        ],
    }
}
