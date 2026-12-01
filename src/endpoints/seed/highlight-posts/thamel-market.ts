
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const thamelMarket: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Thamel Market',
        slug: 'thamel-market',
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
                                text: 'The vibrant heart of Kathmandu\'s tourist and shopping scene.',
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
                                text: 'Thamel Market is one of Kathmandu\'s most popular tourist districts, known for its lively streets, colourful shops, trekking stores, handicraft boutiques and vibrant nightlife. A great place to explore Nepalese culture, shop for souvenirs and enjoy local restaurants, cafés and the energetic atmosphere of the city.',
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
                image: mediaMap['thamel-market-gallery-image-1.webp'],
                caption: 'Thamel Market Gallery Image 1',
            },
            {
                image: mediaMap['thamel-market-gallery-image-2.webp'],
                caption: 'Thamel Market Gallery Image 2',
            },
            {
                image: mediaMap['thamel-market-gallery-image-3.webp'],
                caption: 'Thamel Market Gallery Image 3',
            },
            {
                image: mediaMap['thamel-market-gallery-image-4.webp'],
                caption: 'Thamel Market Gallery Image 4',
            },
            {
                image: mediaMap['thamel-market-gallery-image-5.webp'],
                caption: 'Thamel Market Gallery Image 5',
            },
            {
                image: mediaMap['thamel-market-gallery-image-6.webp'],
                caption: 'Thamel Market Gallery Image 6',
            },
            {
                image: mediaMap['thamel-market-gallery-image-7.webp'],
                caption: 'Thamel Market Gallery Image 7',
            },
            {
                image: mediaMap['thamel-market-gallery-image-8.webp'],
                caption: 'Thamel Market Gallery Image 8',
            },
            {
                image: mediaMap['thamel-market-gallery-image-9.webp'],
                caption: 'Thamel Market Gallery Image 9',
            },
            {
                image: mediaMap['thamel-market-gallery-image-10.webp'],
                caption: 'Thamel Market Gallery Image 10',
            },
        ],
    }
}
