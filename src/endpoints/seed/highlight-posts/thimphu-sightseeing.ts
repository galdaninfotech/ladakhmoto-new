
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const thimphuSightseeing: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Thimphu Sightseeing',
        slug: 'thimphu-sightseeing',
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
                                text: 'Discover the cultural heart and capital of Bhutan.',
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
                                text: 'Explore Thimphu, Bhutan\'s charming capital, where traditional Bhutanese culture blends with modern city life. Visit iconic landmarks, monasteries, museums and bustling local markets while experiencing the country\'s unique architecture, rich Buddhist heritage and warm hospitality.',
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
                image: mediaMap['thimphu-sightseeing-gallery-image-1.webp'],
                caption: 'Thimphu Sightseeing Gallery Image 1',
            },
            {
                image: mediaMap['thimphu-sightseeing-gallery-image-2.webp'],
                caption: 'Thimphu Sightseeing Gallery Image 2',
            },
            {
                image: mediaMap['thimphu-sightseeing-gallery-image-3.webp'],
                caption: 'Thimphu Sightseeing Gallery Image 3',
            },
            {
                image: mediaMap['thimphu-sightseeing-gallery-image-4.webp'],
                caption: 'Thimphu Sightseeing Gallery Image 4',
            },
            {
                image: mediaMap['thimphu-sightseeing-gallery-image-5.webp'],
                caption: 'Thimphu Sightseeing Gallery Image 5',
            },
            {
                image: mediaMap['thimphu-sightseeing-gallery-image-6.webp'],
                caption: 'Thimphu Sightseeing Gallery Image 6',
            },
            {
                image: mediaMap['thimphu-sightseeing-gallery-image-7.webp'],
                caption: 'Thimphu Sightseeing Gallery Image 7',
            },
            {
                image: mediaMap['thimphu-sightseeing-gallery-image-8.webp'],
                caption: 'Thimphu Sightseeing Gallery Image 8',
            },
            {
                image: mediaMap['thimphu-sightseeing-gallery-image-9.webp'],
                caption: 'Thimphu Sightseeing Gallery Image 9',
            },
            {
                image: mediaMap['thimphu-sightseeing-gallery-image-10.webp'],
                caption: 'Thimphu Sightseeing Gallery Image 10',
            },
        ],
    }
}
