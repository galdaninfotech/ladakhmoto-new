
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const motithangTakinPreserve: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Motithang Takin Preserve',
        slug: 'motithang-takin-preserve',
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
                                text: 'A wildlife sanctuary dedicated to Bhutan\'s national animal.',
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
                                text: 'Motithang Takin Preserve is a nature reserve in Thimphu dedicated to protecting the takin, Bhutan\'s unique national animal. Set amidst peaceful forest surroundings, the preserve offers visitors an opportunity to observe these rare Himalayan animals up close while learning about Bhutan\'s wildlife conservation efforts.',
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
                image: mediaMap['motithang-takin-preserve-gallery-image-1.webp'],
                caption: 'Motithang Takin Preserve Gallery Image 1',
            },
            {
                image: mediaMap['motithang-takin-preserve-gallery-image-2.webp'],
                caption: 'Motithang Takin Preserve Gallery Image 2',
            },
            {
                image: mediaMap['motithang-takin-preserve-gallery-image-3.webp'],
                caption: 'Motithang Takin Preserve Gallery Image 3',
            },
            {
                image: mediaMap['motithang-takin-preserve-gallery-image-4.webp'],
                caption: 'Motithang Takin Preserve Gallery Image 4',
            },
            {
                image: mediaMap['motithang-takin-preserve-gallery-image-5.webp'],
                caption: 'Motithang Takin Preserve Gallery Image 5',
            },
            {
                image: mediaMap['motithang-takin-preserve-gallery-image-6.webp'],
                caption: 'Motithang Takin Preserve Gallery Image 6',
            },
            {
                image: mediaMap['motithang-takin-preserve-gallery-image-7.webp'],
                caption: 'Motithang Takin Preserve Gallery Image 7',
            },
            {
                image: mediaMap['motithang-takin-preserve-gallery-image-8.webp'],
                caption: 'Motithang Takin Preserve Gallery Image 8',
            },
            {
                image: mediaMap['motithang-takin-preserve-gallery-image-9.webp'],
                caption: 'Motithang Takin Preserve Gallery Image 9',
            },
            {
                image: mediaMap['motithang-takin-preserve-gallery-image-10.webp'],
                caption: 'Motithang Takin Preserve Gallery Image 10',
            },
        ],
    }
}
