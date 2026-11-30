
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const pensilaPass: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Pensila Pass',
        slug: 'pensila-pass',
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
                                text: 'Pensi La is a high mountain pass connecting Kargil with the remote Zanskar Valley, offering spectacular views of the Drang-Drung Glacier.',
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
                                text: 'Pensi La, situated at around 4,400 metres, is the gateway to the remote Zanskar Valley, connecting it with Kargil. The pass offers breathtaking views of the surrounding snow-covered peaks and the magnificent Drang-Drung Glacier, making it one of the most scenic highlights of the journey.',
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
                image: mediaMap['pensila-pass-gallery-image-1.webp'],
                caption: 'Pensila Pass Gallery Image 1',
            },
            {
                image: mediaMap['pensila-pass-gallery-image-2.webp'],
                caption: 'Pensila Pass Gallery Image 2',
            },
            {
                image: mediaMap['pensila-pass-gallery-image-3.webp'],
                caption: 'Pensila Pass Gallery Image 3',
            },
            {
                image: mediaMap['pensila-pass-gallery-image-4.webp'],
                caption: 'Pensila Pass Gallery Image 4',
            },
            {
                image: mediaMap['pensila-pass-gallery-image-5.webp'],
                caption: 'Pensila Pass Gallery Image 5',
            },
            {
                image: mediaMap['pensila-pass-gallery-image-6.webp'],
                caption: 'Pensila Pass Gallery Image 6',
            },
            {
                image: mediaMap['pensila-pass-gallery-image-7.webp'],
                caption: 'Pensila Pass Gallery Image 7',
            },
            {
                image: mediaMap['pensila-pass-gallery-image-8.webp'],
                caption: 'Pensila Pass Gallery Image 8',
            },
            {
                image: mediaMap['pensila-pass-gallery-image-9.webp'],
                caption: 'Pensila Pass Gallery Image 9',
            },
            {
                image: mediaMap['pensila-pass-gallery-image-10.webp'],
                caption: 'Pensila Pass Gallery Image 10',
            },
        ],
    }
}
