
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const trishuli: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Trishuli',
        slug: 'trishuli',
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
                                text: 'A spectacular Himalayan river flowing through Nepal\'s mountain valleys.',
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
                                text: 'The Trishuli River is one of Nepal\'s major rivers, flowing through dramatic gorges, lush green hills and picturesque valleys. Famous for its white-water rafting and scenic surroundings, the river accompanies sections of the Prithvi Highway, offering beautiful views and an exciting backdrop for a motorcycle journey through Nepal.',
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
                image: mediaMap['trishuli-gallery-image-1.webp'],
                caption: 'Trishuli Gallery Image 1',
            },
            {
                image: mediaMap['trishuli-gallery-image-2.webp'],
                caption: 'Trishuli Gallery Image 2',
            },
            {
                image: mediaMap['trishuli-gallery-image-3.webp'],
                caption: 'Trishuli Gallery Image 3',
            },
            {
                image: mediaMap['trishuli-gallery-image-4.webp'],
                caption: 'Trishuli Gallery Image 4',
            },
            {
                image: mediaMap['trishuli-gallery-image-5.webp'],
                caption: 'Trishuli Gallery Image 5',
            },
            {
                image: mediaMap['trishuli-gallery-image-6.webp'],
                caption: 'Trishuli Gallery Image 6',
            },
            {
                image: mediaMap['trishuli-gallery-image-7.webp'],
                caption: 'Trishuli Gallery Image 7',
            },
            {
                image: mediaMap['trishuli-gallery-image-8.webp'],
                caption: 'Trishuli Gallery Image 8',
            },
            {
                image: mediaMap['trishuli-gallery-image-9.webp'],
                caption: 'Trishuli Gallery Image 9',
            },
            {
                image: mediaMap['trishuli-gallery-image-10.webp'],
                caption: 'Trishuli Gallery Image 10',
            },
        ],
    }
}
