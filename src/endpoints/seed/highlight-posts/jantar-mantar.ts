
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const jantarMantar: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Jantar Mantar',
        slug: 'jantar-mantar',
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
                                text: 'An extraordinary astronomical observatory showcasing ancient scientific brilliance.',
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
                                text: 'Jantar Mantar is a UNESCO World Heritage Site built in the 18th century by Maharaja Sawai Jai Singh II. Featuring a remarkable collection of large astronomical instruments, the observatory was designed to measure time, track celestial movements and observe planetary positions, reflecting India\'s advanced scientific knowledge and architectural innovation.',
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
                image: mediaMap['jantar-mantar-gallery-image-1.webp'],
                caption: 'Jantar Mantar Gallery Image 1',
            },
            {
                image: mediaMap['jantar-mantar-gallery-image-2.webp'],
                caption: 'Jantar Mantar Gallery Image 2',
            },
            {
                image: mediaMap['jantar-mantar-gallery-image-3.webp'],
                caption: 'Jantar Mantar Gallery Image 3',
            },
            {
                image: mediaMap['jantar-mantar-gallery-image-4.webp'],
                caption: 'Jantar Mantar Gallery Image 4',
            },
            {
                image: mediaMap['jantar-mantar-gallery-image-5.webp'],
                caption: 'Jantar Mantar Gallery Image 5',
            },
            {
                image: mediaMap['jantar-mantar-gallery-image-6.webp'],
                caption: 'Jantar Mantar Gallery Image 6',
            },
            {
                image: mediaMap['jantar-mantar-gallery-image-7.webp'],
                caption: 'Jantar Mantar Gallery Image 7',
            },
            {
                image: mediaMap['jantar-mantar-gallery-image-8.webp'],
                caption: 'Jantar Mantar Gallery Image 8',
            },
            {
                image: mediaMap['jantar-mantar-gallery-image-9.webp'],
                caption: 'Jantar Mantar Gallery Image 9',
            },
            {
                image: mediaMap['jantar-mantar-gallery-image-10.webp'],
                caption: 'Jantar Mantar Gallery Image 10',
            },
        ],
    }
}
