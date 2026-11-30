
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const aryanValley: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Aryan Valley',
        slug: 'aryan-valley',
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
                                text: 'Discover Aryan Valley, known for its unique culture and traditional heritage.',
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
                                text: 'Explore the beautiful Aryan Valley, home to the Brokpa community, known for its distinctive traditions, colourful attire, and rich cultural heritage. Surrounded by lush greenery, apricot orchards, and scenic mountains, the valley offers a unique cultural experience in Ladakh.',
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
                image: mediaMap['aryan-valley-gallery-image-1.webp'],
                caption: 'Aryan Valley Gallery Image 1',
            },
            {
                image: mediaMap['aryan-valley-gallery-image-2.webp'],
                caption: 'Aryan Valley Gallery Image 2',
            },
            {
                image: mediaMap['aryan-valley-gallery-image-3.webp'],
                caption: 'Aryan Valley Gallery Image 3',
            },
            {
                image: mediaMap['aryan-valley-gallery-image-4.webp'],
                caption: 'Aryan Valley Gallery Image 4',
            },
            {
                image: mediaMap['aryan-valley-gallery-image-5.webp'],
                caption: 'Aryan Valley Gallery Image 5',
            },
            {
                image: mediaMap['aryan-valley-gallery-image-6.webp'],
                caption: 'Aryan Valley Gallery Image 6',
            },
            {
                image: mediaMap['aryan-valley-gallery-image-7.webp'],
                caption: 'Aryan Valley Gallery Image 7',
            },
            {
                image: mediaMap['aryan-valley-gallery-image-8.webp'],
                caption: 'Aryan Valley Gallery Image 8',
            },
            {
                image: mediaMap['aryan-valley-gallery-image-9.webp'],
                caption: 'Aryan Valley Gallery Image 9',
            },
            {
                image: mediaMap['aryan-valley-gallery-image-10.webp'],
                caption: 'Aryan Valley Gallery Image 10',
            },
        ],
    }
}
