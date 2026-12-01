
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const amberFort: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Amber Fort',
        slug: 'amber-fort',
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
                                text: 'A magnificent hilltop fortress showcasing Jaipur\'s royal heritage.',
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
                                text: 'Amber Fort is a spectacular 16th-century fortress overlooking Maota Lake, renowned for its grand courtyards, ornate palaces, intricate mirror work and impressive Rajput architecture. Built by Raja Man Singh I, the fort offers a fascinating glimpse into Rajasthan\'s royal history and is one of Jaipur\'s most celebrated landmarks.',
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
                image: mediaMap['amber-fort-gallery-image-1.webp'],
                caption: 'Amber Fort Gallery Image 1',
            },
            {
                image: mediaMap['amber-fort-gallery-image-2.webp'],
                caption: 'Amber Fort Gallery Image 2',
            },
            {
                image: mediaMap['amber-fort-gallery-image-3.webp'],
                caption: 'Amber Fort Gallery Image 3',
            },
            {
                image: mediaMap['amber-fort-gallery-image-4.webp'],
                caption: 'Amber Fort Gallery Image 4',
            },
            {
                image: mediaMap['amber-fort-gallery-image-5.webp'],
                caption: 'Amber Fort Gallery Image 5',
            },
            {
                image: mediaMap['amber-fort-gallery-image-6.webp'],
                caption: 'Amber Fort Gallery Image 6',
            },
            {
                image: mediaMap['amber-fort-gallery-image-7.webp'],
                caption: 'Amber Fort Gallery Image 7',
            },
            {
                image: mediaMap['amber-fort-gallery-image-8.webp'],
                caption: 'Amber Fort Gallery Image 8',
            },
            {
                image: mediaMap['amber-fort-gallery-image-9.webp'],
                caption: 'Amber Fort Gallery Image 9',
            },
            {
                image: mediaMap['amber-fort-gallery-image-10.webp'],
                caption: 'Amber Fort Gallery Image 10',
            },
        ],
    }
}
