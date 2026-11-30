
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const drangDrungGlacier: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Drang Drung Glacier',
        slug: 'drang-drung-glacier',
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
                                text: 'Drang-Drung Glacier is one of the largest glaciers in Ladakh, renowned for its spectacular ice formations and stunning Himalayan surroundings.',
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
                                text: 'Drang-Drung Glacier is one of the most spectacular natural wonders of Zanskar, stretching across the rugged Himalayan landscape near Pensi La. Surrounded by towering snow-covered peaks, this magnificent glacier offers breathtaking views and is one of the highlights of any journey through the region.',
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
                image: mediaMap['drang-drung-glacier-gallery-image-1.webp'],
                caption: 'Drang Drung Glacier Gallery Image 1',
            },
            {
                image: mediaMap['drang-drung-glacier-gallery-image-2.webp'],
                caption: 'Drang Drung Glacier Gallery Image 2',
            },
            {
                image: mediaMap['drang-drung-glacier-gallery-image-3.webp'],
                caption: 'Drang Drung Glacier Gallery Image 3',
            },
            {
                image: mediaMap['drang-drung-glacier-gallery-image-4.webp'],
                caption: 'Drang Drung Glacier Gallery Image 4',
            },
            {
                image: mediaMap['drang-drung-glacier-gallery-image-5.webp'],
                caption: 'Drang Drung Glacier Gallery Image 5',
            },
            {
                image: mediaMap['drang-drung-glacier-gallery-image-6.webp'],
                caption: 'Drang Drung Glacier Gallery Image 6',
            },
            {
                image: mediaMap['drang-drung-glacier-gallery-image-7.webp'],
                caption: 'Drang Drung Glacier Gallery Image 7',
            },
            {
                image: mediaMap['drang-drung-glacier-gallery-image-8.webp'],
                caption: 'Drang Drung Glacier Gallery Image 8',
            },
            {
                image: mediaMap['drang-drung-glacier-gallery-image-9.webp'],
                caption: 'Drang Drung Glacier Gallery Image 9',
            },
            {
                image: mediaMap['drang-drung-glacier-gallery-image-10.webp'],
                caption: 'Drang Drung Glacier Gallery Image 10',
            },
        ],
    }
}
