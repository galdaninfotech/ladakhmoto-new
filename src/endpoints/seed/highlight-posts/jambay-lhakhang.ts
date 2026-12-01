
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const jambayLhakhang: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Jambay Lhakhang',
        slug: 'jambay-lhakhang',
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
                                text: 'One of Bhutan\'s oldest and most revered Buddhist temples.',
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
                                text: 'Jambay Lhakhang is a historic 7th-century Buddhist temple built by Tibetan King Songtsen Gampo. One of Bhutan\'s most sacred religious sites, it is known for its ancient architecture, spiritual significance and vibrant annual Jambay Lhakhang Drup festival, which celebrates Bhutanese Buddhist traditions and culture.',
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
                image: mediaMap['jambay-lhakhang-gallery-image-1.webp'],
                caption: 'Jambay Lhakhang Gallery Image 1',
            },
            {
                image: mediaMap['jambay-lhakhang-gallery-image-2.webp'],
                caption: 'Jambay Lhakhang Gallery Image 2',
            },
            {
                image: mediaMap['jambay-lhakhang-gallery-image-3.webp'],
                caption: 'Jambay Lhakhang Gallery Image 3',
            },
            {
                image: mediaMap['jambay-lhakhang-gallery-image-4.webp'],
                caption: 'Jambay Lhakhang Gallery Image 4',
            },
            {
                image: mediaMap['jambay-lhakhang-gallery-image-5.webp'],
                caption: 'Jambay Lhakhang Gallery Image 5',
            },
            {
                image: mediaMap['jambay-lhakhang-gallery-image-6.webp'],
                caption: 'Jambay Lhakhang Gallery Image 6',
            },
            {
                image: mediaMap['jambay-lhakhang-gallery-image-7.webp'],
                caption: 'Jambay Lhakhang Gallery Image 7',
            },
            {
                image: mediaMap['jambay-lhakhang-gallery-image-8.webp'],
                caption: 'Jambay Lhakhang Gallery Image 8',
            },
            {
                image: mediaMap['jambay-lhakhang-gallery-image-9.webp'],
                caption: 'Jambay Lhakhang Gallery Image 9',
            },
            {
                image: mediaMap['jambay-lhakhang-gallery-image-10.webp'],
                caption: 'Jambay Lhakhang Gallery Image 10',
            },
        ],
    }
}
