
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const junagarhFort: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Junagarh Fort',
        slug: 'junagarh-fort',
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
                                text: 'A magnificent royal fortress showcasing Rajasthan\'s architectural grandeur.',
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
                                text: 'Junagarh Fort is a spectacular 16th-century fortress in Bikaner, renowned for its impressive architecture, intricately decorated palaces, ornate balconies and beautifully carved courtyards. Unlike many Rajasthan forts, it was built on the plains rather than a hilltop, offering a fascinating glimpse into the royal history and grandeur of the Bikaner kingdom.',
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
                image: mediaMap['junagarh-fort-gallery-image-1.webp'],
                caption: 'Junagarh Fort Gallery Image 1',
            },
            {
                image: mediaMap['junagarh-fort-gallery-image-2.webp'],
                caption: 'Junagarh Fort Gallery Image 2',
            },
            {
                image: mediaMap['junagarh-fort-gallery-image-3.webp'],
                caption: 'Junagarh Fort Gallery Image 3',
            },
            {
                image: mediaMap['junagarh-fort-gallery-image-4.webp'],
                caption: 'Junagarh Fort Gallery Image 4',
            },
            {
                image: mediaMap['junagarh-fort-gallery-image-5.webp'],
                caption: 'Junagarh Fort Gallery Image 5',
            },
            {
                image: mediaMap['junagarh-fort-gallery-image-6.webp'],
                caption: 'Junagarh Fort Gallery Image 6',
            },
            {
                image: mediaMap['junagarh-fort-gallery-image-7.webp'],
                caption: 'Junagarh Fort Gallery Image 7',
            },
            {
                image: mediaMap['junagarh-fort-gallery-image-8.webp'],
                caption: 'Junagarh Fort Gallery Image 8',
            },
            {
                image: mediaMap['junagarh-fort-gallery-image-9.webp'],
                caption: 'Junagarh Fort Gallery Image 9',
            },
            {
                image: mediaMap['junagarh-fort-gallery-image-10.webp'],
                caption: 'Junagarh Fort Gallery Image 10',
            },
        ],
    }
}
