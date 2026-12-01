
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const mehrangarhFort: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Mehrangarh Fort',
        slug: 'mehrangarh-fort',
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
                                text: 'One of India\'s most magnificent hilltop forts.',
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
                                text: 'Mehrangarh Fort is an imposing 15th-century fortress rising above the Blue City of Jodhpur. Perched on a rocky hill, it is renowned for its massive walls, grand palaces, intricate carvings and impressive museum showcasing the royal heritage of Rajasthan. The fort offers spectacular panoramic views of Jodhpur\'s blue-painted houses and surrounding landscape.',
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
                image: mediaMap['mehrangarh-fort-gallery-image-1.webp'],
                caption: 'Mehrangarh Fort Gallery Image 1',
            },
            {
                image: mediaMap['mehrangarh-fort-gallery-image-2.webp'],
                caption: 'Mehrangarh Fort Gallery Image 2',
            },
            {
                image: mediaMap['mehrangarh-fort-gallery-image-3.webp'],
                caption: 'Mehrangarh Fort Gallery Image 3',
            },
            {
                image: mediaMap['mehrangarh-fort-gallery-image-4.webp'],
                caption: 'Mehrangarh Fort Gallery Image 4',
            },
            {
                image: mediaMap['mehrangarh-fort-gallery-image-5.webp'],
                caption: 'Mehrangarh Fort Gallery Image 5',
            },
            {
                image: mediaMap['mehrangarh-fort-gallery-image-6.webp'],
                caption: 'Mehrangarh Fort Gallery Image 6',
            },
            {
                image: mediaMap['mehrangarh-fort-gallery-image-7.webp'],
                caption: 'Mehrangarh Fort Gallery Image 7',
            },
            {
                image: mediaMap['mehrangarh-fort-gallery-image-8.webp'],
                caption: 'Mehrangarh Fort Gallery Image 8',
            },
            {
                image: mediaMap['mehrangarh-fort-gallery-image-9.webp'],
                caption: 'Mehrangarh Fort Gallery Image 9',
            },
            {
                image: mediaMap['mehrangarh-fort-gallery-image-10.webp'],
                caption: 'Mehrangarh Fort Gallery Image 10',
            },
        ],
    }
}
