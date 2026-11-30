
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const stongdeyMonastery: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Stongdey Monastery',
        slug: 'stongdey-monastery',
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
                                text: 'Stongdey Monastery is one of the oldest and most beautiful Buddhist monasteries in Zanskar, perched on a hilltop overlooking the valley.',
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
                                text: 'Stongdey Monastery is a historic Buddhist monastery in Zanskar, dating back to the 11th century. Set on a hilltop, it offers beautiful views of the surrounding mountains and villages. Known for its traditional architecture, colourful murals and peaceful atmosphere, the monastery is an important part of Zanskar\'s Buddhist heritage.',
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
                image: mediaMap['stongdey-monastery-gallery-image-1.webp'],
                caption: 'Stongdey Monastery Gallery Image 1',
            },
            {
                image: mediaMap['stongdey-monastery-gallery-image-2.webp'],
                caption: 'Stongdey Monastery Gallery Image 2',
            },
            {
                image: mediaMap['stongdey-monastery-gallery-image-3.webp'],
                caption: 'Stongdey Monastery Gallery Image 3',
            },
            {
                image: mediaMap['stongdey-monastery-gallery-image-4.webp'],
                caption: 'Stongdey Monastery Gallery Image 4',
            },
            {
                image: mediaMap['stongdey-monastery-gallery-image-5.webp'],
                caption: 'Stongdey Monastery Gallery Image 5',
            },
            {
                image: mediaMap['stongdey-monastery-gallery-image-6.webp'],
                caption: 'Stongdey Monastery Gallery Image 6',
            },
            {
                image: mediaMap['stongdey-monastery-gallery-image-7.webp'],
                caption: 'Stongdey Monastery Gallery Image 7',
            },
            {
                image: mediaMap['stongdey-monastery-gallery-image-8.webp'],
                caption: 'Stongdey Monastery Gallery Image 8',
            },
            {
                image: mediaMap['stongdey-monastery-gallery-image-9.webp'],
                caption: 'Stongdey Monastery Gallery Image 9',
            },
            {
                image: mediaMap['stongdey-monastery-gallery-image-10.webp'],
                caption: 'Stongdey Monastery Gallery Image 10',
            },
        ],
    }
}
