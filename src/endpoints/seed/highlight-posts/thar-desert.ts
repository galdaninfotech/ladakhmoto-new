
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const tharDesert: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Thar Desert',
        slug: 'thar-desert',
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
                                text: 'A vast golden desert of dunes and endless horizons.',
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
                                text: 'The Thar Desert, also known as the Great Indian Desert, stretches across western Rajasthan, offering a landscape of golden sand dunes, rugged terrain and traditional desert villages. Famous for its camel safaris, vibrant culture, spectacular sunsets and star-filled night skies, the desert provides an unforgettable experience of Rajasthan\'s unique natural beauty and rural heritage.',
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
                image: mediaMap['thar-desert-gallery-image-1.webp'],
                caption: 'Thar Desert Gallery Image 1',
            },
            {
                image: mediaMap['thar-desert-gallery-image-2.webp'],
                caption: 'Thar Desert Gallery Image 2',
            },
            {
                image: mediaMap['thar-desert-gallery-image-3.webp'],
                caption: 'Thar Desert Gallery Image 3',
            },
            {
                image: mediaMap['thar-desert-gallery-image-4.webp'],
                caption: 'Thar Desert Gallery Image 4',
            },
            {
                image: mediaMap['thar-desert-gallery-image-5.webp'],
                caption: 'Thar Desert Gallery Image 5',
            },
            {
                image: mediaMap['thar-desert-gallery-image-6.webp'],
                caption: 'Thar Desert Gallery Image 6',
            },
            {
                image: mediaMap['thar-desert-gallery-image-7.webp'],
                caption: 'Thar Desert Gallery Image 7',
            },
            {
                image: mediaMap['thar-desert-gallery-image-8.webp'],
                caption: 'Thar Desert Gallery Image 8',
            },
            {
                image: mediaMap['thar-desert-gallery-image-9.webp'],
                caption: 'Thar Desert Gallery Image 9',
            },
            {
                image: mediaMap['thar-desert-gallery-image-10.webp'],
                caption: 'Thar Desert Gallery Image 10',
            },
        ],
    }
}
