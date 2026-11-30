
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const shinkulaPass: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Shinkula Pass',
        slug: 'shinkula-pass',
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
                                text: 'Experience Shinkula Pass, a breathtaking high-altitude mountain pass.',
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
                                text: 'Visit the spectacular Shinkula Pass, surrounded by towering snow-covered mountains and dramatic landscapes. Enjoy breathtaking panoramic views, winding mountain roads, and the thrill of crossing one of the most scenic high-altitude passes connecting Ladakh with Himachal Pradesh.',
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
                image: mediaMap['shinkula-pass-gallery-image-1.webp'],
                caption: 'Shinkula Pass Gallery Image 1',
            },
            {
                image: mediaMap['shinkula-pass-gallery-image-2.webp'],
                caption: 'Shinkula Pass Gallery Image 2',
            },
            {
                image: mediaMap['shinkula-pass-gallery-image-3.webp'],
                caption: 'Shinkula Pass Gallery Image 3',
            },
            {
                image: mediaMap['shinkula-pass-gallery-image-4.webp'],
                caption: 'Shinkula Pass Gallery Image 4',
            },
            {
                image: mediaMap['shinkula-pass-gallery-image-5.webp'],
                caption: 'Shinkula Pass Gallery Image 5',
            },
            {
                image: mediaMap['shinkula-pass-gallery-image-6.webp'],
                caption: 'Shinkula Pass Gallery Image 6',
            },
            {
                image: mediaMap['shinkula-pass-gallery-image-7.webp'],
                caption: 'Shinkula Pass Gallery Image 7',
            },
            {
                image: mediaMap['shinkula-pass-gallery-image-8.webp'],
                caption: 'Shinkula Pass Gallery Image 8',
            },
            {
                image: mediaMap['shinkula-pass-gallery-image-9.webp'],
                caption: 'Shinkula Pass Gallery Image 9',
            },
            {
                image: mediaMap['shinkula-pass-gallery-image-10.webp'],
                caption: 'Shinkula Pass Gallery Image 10',
            },
        ],
    }
}
