
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const goldenCity: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Golden City',
        slug: 'golden-city',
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
                                text: 'The Golden City rising from the heart of the Thar Desert.',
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
                                text: 'Jaisalmer, famously known as the Golden City, is renowned for its honey-golden sandstone architecture, magnificent forts and beautifully carved havelis. Rising from the Thar Desert, the city offers a fascinating blend of royal history, desert landscapes, vibrant markets and traditional Rajasthani culture.',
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
                image: mediaMap['golden-city-gallery-image-1.webp'],
                caption: 'Golden City Gallery Image 1',
            },
            {
                image: mediaMap['golden-city-gallery-image-2.webp'],
                caption: 'Golden City Gallery Image 2',
            },
            {
                image: mediaMap['golden-city-gallery-image-3.webp'],
                caption: 'Golden City Gallery Image 3',
            },
            {
                image: mediaMap['golden-city-gallery-image-4.webp'],
                caption: 'Golden City Gallery Image 4',
            },
            {
                image: mediaMap['golden-city-gallery-image-5.webp'],
                caption: 'Golden City Gallery Image 5',
            },
            {
                image: mediaMap['golden-city-gallery-image-6.webp'],
                caption: 'Golden City Gallery Image 6',
            },
            {
                image: mediaMap['golden-city-gallery-image-7.webp'],
                caption: 'Golden City Gallery Image 7',
            },
            {
                image: mediaMap['golden-city-gallery-image-8.webp'],
                caption: 'Golden City Gallery Image 8',
            },
            {
                image: mediaMap['golden-city-gallery-image-9.webp'],
                caption: 'Golden City Gallery Image 9',
            },
            {
                image: mediaMap['golden-city-gallery-image-10.webp'],
                caption: 'Golden City Gallery Image 10',
            },
        ],
    }
}
