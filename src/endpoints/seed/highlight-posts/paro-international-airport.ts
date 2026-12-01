
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const paroInternationalAirport: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Paro International Airport',
        slug: 'paro-international-airport',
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
                                text: 'One of the world\'s most spectacular airports, nestled in the heart of the Himalayas.',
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
                                text: 'Paro International Airport is Bhutan\'s only international airport, located in a deep valley surrounded by towering Himalayan peaks. Famous for its dramatic mountain approach and challenging landing, it offers travellers a breathtaking first glimpse of Bhutan\'s natural beauty.',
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
                image: mediaMap['paro-international-airport-gallery-image-1.webp'],
                caption: 'Paro International Airport Image 1',
            },
            {
                image: mediaMap['paro-international-airport-gallery-image-2.webp'],
                caption: 'Paro International Airport Image 2',
            },
            {
                image: mediaMap['paro-international-airport-gallery-image-3.webp'],
                caption: 'Paro International Airport Image 3',
            },
            {
                image: mediaMap['paro-international-airport-gallery-image-4.webp'],
                caption: 'Paro International Airport Image 4',
            },
            {
                image: mediaMap['paro-international-airport-gallery-image-5.webp'],
                caption: 'Paro International Airport Image 5',
            },
            {
                image: mediaMap['paro-international-airport-gallery-image-6.webp'],
                caption: 'Paro International Airport Image 6',
            },
            {
                image: mediaMap['paro-international-airport-gallery-image-7.webp'],
                caption: 'Paro International Airport Image 7',
            },
            {
                image: mediaMap['paro-international-airport-gallery-image-8.webp'],
                caption: 'Paro International Airport Image 8',
            },
            {
                image: mediaMap['paro-international-airport-gallery-image-9.webp'],
                caption: 'Paro International Airport Image 9',
            },
            {
                image: mediaMap['paro-international-airport-gallery-image-10.webp'],
                caption: 'Paro International Airport Image 10',
            },
        ],
    }
}
