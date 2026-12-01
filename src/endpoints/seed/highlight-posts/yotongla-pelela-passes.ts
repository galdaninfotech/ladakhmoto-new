
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const yotonglaPelelaPasses: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Yotongla Pelela Passes',
        slug: 'yotongla-pelela-passes',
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
                                text: 'Two spectacular mountain passes through central Bhutan.',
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
                                text: 'The Yotong La and Pele La passes are two of central Bhutan\'s most scenic high-altitude crossings, connecting beautiful valleys and traditional mountain towns. Surrounded by dense forests, rolling hills, colourful prayer flags and panoramic Himalayan views, these winding mountain roads offer an unforgettable riding experience through Bhutan\'s breathtaking landscapes.',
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
                image: mediaMap['yotongla-pelela-passes-gallery-image-1.webp'],
                caption: 'Yotongla Pelela Passes Gallery Image 1',
            },
            {
                image: mediaMap['yotongla-pelela-passes-gallery-image-2.webp'],
                caption: 'Yotongla Pelela Passes Gallery Image 2',
            },
            {
                image: mediaMap['yotongla-pelela-passes-gallery-image-3.webp'],
                caption: 'Yotongla Pelela Passes Gallery Image 3',
            },
            {
                image: mediaMap['yotongla-pelela-passes-gallery-image-4.webp'],
                caption: 'Yotongla Pelela Passes Gallery Image 4',
            },
            {
                image: mediaMap['yotongla-pelela-passes-gallery-image-5.webp'],
                caption: 'Yotongla Pelela Passes Gallery Image 5',
            },
            {
                image: mediaMap['yotongla-pelela-passes-gallery-image-6.webp'],
                caption: 'Yotongla Pelela Passes Gallery Image 6',
            },
            {
                image: mediaMap['yotongla-pelela-passes-gallery-image-7.webp'],
                caption: 'Yotongla Pelela Passes Gallery Image 7',
            },
            {
                image: mediaMap['yotongla-pelela-passes-gallery-image-8.webp'],
                caption: 'Yotongla Pelela Passes Gallery Image 8',
            },
            {
                image: mediaMap['yotongla-pelela-passes-gallery-image-9.webp'],
                caption: 'Yotongla Pelela Passes Gallery Image 9',
            },
            {
                image: mediaMap['yotongla-pelela-passes-gallery-image-10.webp'],
                caption: 'Yotongla Pelela Passes Gallery Image 10',
            },
        ],
    }
}
