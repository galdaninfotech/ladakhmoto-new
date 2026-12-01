
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const yotongLaPass: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Yotong La Pass',
        slug: 'yotong-la-pass',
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
                                text: 'A scenic high-altitude pass in central Bhutan.',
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
                                text: 'Yotong La Pass sits at an altitude of approximately 3,425 metres, connecting Trongsa with the beautiful Bumthang Valley. Surrounded by dense forests, rolling mountains and colourful prayer flags, the pass offers spectacular Himalayan scenery and an enjoyable stretch of winding mountain roads for riders.',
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
                image: mediaMap['yotong-la-pass-gallery-image-1.webp'],
                caption: 'Yotong La Pass Gallery Image 1',
            },
            {
                image: mediaMap['yotong-la-pass-gallery-image-2.webp'],
                caption: 'Yotong La Pass Gallery Image 2',
            },
            {
                image: mediaMap['yotong-la-pass-gallery-image-3.webp'],
                caption: 'Yotong La Pass Gallery Image 3',
            },
            {
                image: mediaMap['yotong-la-pass-gallery-image-4.webp'],
                caption: 'Yotong La Pass Gallery Image 4',
            },
            {
                image: mediaMap['yotong-la-pass-gallery-image-5.webp'],
                caption: 'Yotong La Pass Gallery Image 5',
            },
            {
                image: mediaMap['yotong-la-pass-gallery-image-6.webp'],
                caption: 'Yotong La Pass Gallery Image 6',
            },
            {
                image: mediaMap['yotong-la-pass-gallery-image-7.webp'],
                caption: 'Yotong La Pass Gallery Image 7',
            },
            {
                image: mediaMap['yotong-la-pass-gallery-image-8.webp'],
                caption: 'Yotong La Pass Gallery Image 8',
            },
            {
                image: mediaMap['yotong-la-pass-gallery-image-9.webp'],
                caption: 'Yotong La Pass Gallery Image 9',
            },
            {
                image: mediaMap['yotong-la-pass-gallery-image-10.webp'],
                caption: 'Yotong La Pass Gallery Image 10',
            },
        ],
    }
}
