
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const kyichuLhakhang: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Kyichu Lhakhang',
        slug: 'kyichu-lhakhang',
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
                                text: 'One of Bhutan\'s oldest and most sacred Buddhist temples.',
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
                                text: 'Kyichu Lhakhang is a historic 7th-century Buddhist temple built by Tibetan King Songtsen Gampo. Known for its spiritual significance, traditional architecture and peaceful surroundings, it is one of Bhutan\'s most revered religious sites and an important centre of Buddhist heritage.',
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
                image: mediaMap['kyichu-lhakhang-gallery-image-1.webp'],
                caption: 'Kyichu Lhakhang Gallery Image 1',
            },
            {
                image: mediaMap['kyichu-lhakhang-gallery-image-2.webp'],
                caption: 'Kyichu Lhakhang Gallery Image 2',
            },
            {
                image: mediaMap['kyichu-lhakhang-gallery-image-3.webp'],
                caption: 'Kyichu Lhakhang Gallery Image 3',
            },
            {
                image: mediaMap['kyichu-lhakhang-gallery-image-4.webp'],
                caption: 'Kyichu Lhakhang Gallery Image 4',
            },
            {
                image: mediaMap['kyichu-lhakhang-gallery-image-5.webp'],
                caption: 'Kyichu Lhakhang Gallery Image 5',
            },
            {
                image: mediaMap['kyichu-lhakhang-gallery-image-6.webp'],
                caption: 'Kyichu Lhakhang Gallery Image 6',
            },
            {
                image: mediaMap['kyichu-lhakhang-gallery-image-7.webp'],
                caption: 'Kyichu Lhakhang Gallery Image 7',
            },
            {
                image: mediaMap['kyichu-lhakhang-gallery-image-8.webp'],
                caption: 'Kyichu Lhakhang Gallery Image 8',
            },
            {
                image: mediaMap['kyichu-lhakhang-gallery-image-9.webp'],
                caption: 'Kyichu Lhakhang Gallery Image 9',
            },
            {
                image: mediaMap['kyichu-lhakhang-gallery-image-10.webp'],
                caption: 'Kyichu Lhakhang Gallery Image 10',
            },
        ],
    }
}
