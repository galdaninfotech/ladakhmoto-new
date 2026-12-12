
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const nuwakotFort: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Nuwakot Fort',
        slug: 'nuwakot-fort',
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
                                text: 'A historic hilltop fortress showcasing Nepal\'s royal heritage, traditional architecture and unification history.',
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
                                text: 'Nuwakot Fort is a historic landmark where King Prithvi Narayan Shah established a strategic base during Nepal\'s unification in the 18th century. Famous for its seven-storey Nuwakot Durbar, traditional Newari architecture and ancient temples, the fort offers a fascinating glimpse into Nepal\'s rich history and culture.',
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
                image: mediaMap['nuwakot-fort-gallery-image-1.webp'],
                caption: 'Nuwakot Fort Gallery Image 1',
            },
            {
                image: mediaMap['nuwakot-fort-gallery-image-2.webp'],
                caption: 'Nuwakot Fort Gallery Image 2',
            },
            {
                image: mediaMap['nuwakot-fort-gallery-image-3.webp'],
                caption: 'Nuwakot Fort Gallery Image 3',
            },
            {
                image: mediaMap['nuwakot-fort-gallery-image-4.webp'],
                caption: 'Nuwakot Fort Gallery Image 4',
            },
            {
                image: mediaMap['nuwakot-fort-gallery-image-5.webp'],
                caption: 'Nuwakot Fort Gallery Image 5',
            },
            {
                image: mediaMap['nuwakot-fort-gallery-image-6.webp'],
                caption: 'Nuwakot Fort Gallery Image 6',
            },
            {
                image: mediaMap['nuwakot-fort-gallery-image-7.webp'],
                caption: 'Nuwakot Fort Gallery Image 7',
            },
            {
                image: mediaMap['nuwakot-fort-gallery-image-8.webp'],
                caption: 'Nuwakot Fort Gallery Image 8',
            },
            {
                image: mediaMap['nuwakot-fort-gallery-image-9.webp'],
                caption: 'Nuwakot Fort Gallery Image 9',
            },
            {
                image: mediaMap['nuwakot-fort-gallery-image-10.webp'],
                caption: 'Nuwakot Fort Gallery Image 10',
            },
        ],
    }
}
