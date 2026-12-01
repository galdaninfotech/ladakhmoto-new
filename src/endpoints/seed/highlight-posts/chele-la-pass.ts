
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const cheleLaPass: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Chele La Pass',
        slug: 'chele-la-pass',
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
                                text: 'One of Bhutan\'s highest and most scenic mountain passes.',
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
                                text: 'Chele La Pass sits at an altitude of approximately 3,988 metres, connecting the Paro and Haa valleys. Surrounded by snow-capped Himalayan peaks, fluttering prayer flags and dense forests, the pass offers spectacular mountain views and an unforgettable riding experience.',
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
                image: mediaMap['chele-la-pass-gallery-image-1.webp'],
                caption: 'Chele La Pass Gallery Image 1',
            },
            {
                image: mediaMap['chele-la-pass-gallery-image-2.webp'],
                caption: 'Chele La Pass Gallery Image 2',
            },
            {
                image: mediaMap['chele-la-pass-gallery-image-3.webp'],
                caption: 'Chele La Pass Gallery Image 3',
            },
            {
                image: mediaMap['chele-la-pass-gallery-image-4.webp'],
                caption: 'Chele La Pass Gallery Image 4',
            },
            {
                image: mediaMap['chele-la-pass-gallery-image-5.webp'],
                caption: 'Chele La Pass Gallery Image 5',
            },
            {
                image: mediaMap['chele-la-pass-gallery-image-6.webp'],
                caption: 'Chele La Pass Gallery Image 6',
            },
            {
                image: mediaMap['chele-la-pass-gallery-image-7.webp'],
                caption: 'Chele La Pass Gallery Image 7',
            },
            {
                image: mediaMap['chele-la-pass-gallery-image-8.webp'],
                caption: 'Chele La Pass Gallery Image 8',
            },
            {
                image: mediaMap['chele-la-pass-gallery-image-9.webp'],
                caption: 'Chele La Pass Gallery Image 9',
            },
            {
                image: mediaMap['chele-la-pass-gallery-image-10.webp'],
                caption: 'Chele La Pass Gallery Image 10',
            },
        ],
    }
}
