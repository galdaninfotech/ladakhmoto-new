
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const cityPalace: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'City Palace',
        slug: 'city-palace',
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
                                text: 'A magnificent royal palace showcasing Rajasthan\'s regal heritage.',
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
                                text: 'City Palace is one of Rajasthan\'s most impressive palace complexes, overlooking the beautiful Lake Pichola in Udaipur. Built over several centuries by the Mewar royal family, it features grand courtyards, ornate balconies, intricate mirror work and beautifully decorated halls, offering a fascinating insight into the region\'s royal history and architectural brilliance.',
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
                image: mediaMap['city-palace-gallery-image-1.webp'],
                caption: 'City Palace Gallery Image 1',
            },
            {
                image: mediaMap['city-palace-gallery-image-2.webp'],
                caption: 'City Palace Gallery Image 2',
            },
            {
                image: mediaMap['city-palace-gallery-image-3.webp'],
                caption: 'City Palace Gallery Image 3',
            },
            {
                image: mediaMap['city-palace-gallery-image-4.webp'],
                caption: 'City Palace Gallery Image 4',
            },
            {
                image: mediaMap['city-palace-gallery-image-5.webp'],
                caption: 'City Palace Gallery Image 5',
            },
            {
                image: mediaMap['city-palace-gallery-image-6.webp'],
                caption: 'City Palace Gallery Image 6',
            },
            {
                image: mediaMap['city-palace-gallery-image-7.webp'],
                caption: 'City Palace Gallery Image 7',
            },
            {
                image: mediaMap['city-palace-gallery-image-8.webp'],
                caption: 'City Palace Gallery Image 8',
            },
            {
                image: mediaMap['city-palace-gallery-image-9.webp'],
                caption: 'City Palace Gallery Image 9',
            },
            {
                image: mediaMap['city-palace-gallery-image-10.webp'],
                caption: 'City Palace Gallery Image 10',
            },
        ],
    }
}
