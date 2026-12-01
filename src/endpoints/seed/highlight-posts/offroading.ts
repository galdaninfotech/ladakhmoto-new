
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const offroading: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Offroading',
        slug: 'offroading',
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
                                text: 'An exciting ride through rugged Himalayan terrain.',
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
                                text: 'Experience the thrill of off-roading along Nepal\'s challenging mountain trails, navigating rocky tracks, uneven surfaces, river crossings and remote Himalayan landscapes. This adventurous stretch tests your riding skills while offering spectacular scenery and an unforgettable taste of adventure in the mountains.',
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
                image: mediaMap['offroading-gallery-image-1.webp'],
                caption: 'Offroading Gallery Image 1',
            },
            {
                image: mediaMap['offroading-gallery-image-2.webp'],
                caption: 'Offroading Gallery Image 2',
            },
            {
                image: mediaMap['offroading-gallery-image-3.webp'],
                caption: 'Offroading Gallery Image 3',
            },
            {
                image: mediaMap['offroading-gallery-image-4.webp'],
                caption: 'Offroading Gallery Image 4',
            },
            {
                image: mediaMap['offroading-gallery-image-5.webp'],
                caption: 'Offroading Gallery Image 5',
            },
            {
                image: mediaMap['offroading-gallery-image-6.webp'],
                caption: 'Offroading Gallery Image 6',
            },
            {
                image: mediaMap['offroading-gallery-image-7.webp'],
                caption: 'Offroading Gallery Image 7',
            },
            {
                image: mediaMap['offroading-gallery-image-8.webp'],
                caption: 'Offroading Gallery Image 8',
            },
            {
                image: mediaMap['offroading-gallery-image-9.webp'],
                caption: 'Offroading Gallery Image 9',
            },
            {
                image: mediaMap['offroading-gallery-image-10.webp'],
                caption: 'Offroading Gallery Image 10',
            },
        ],
    }
}
