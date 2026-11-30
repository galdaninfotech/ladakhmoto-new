
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const padum: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Padum',
        slug: 'padum',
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
                                text: 'Padum is the main town of Zanskar Valley, known for its remote Himalayan landscapes, traditional villages and rich Buddhist culture.',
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
                                text: 'Padum is the heart of the remote Zanskar Valley, surrounded by dramatic mountains, ancient monasteries and traditional Ladakhi villages. As the region\'s main town, it offers a glimpse into Zanskar\'s unique culture, peaceful lifestyle and breathtaking Himalayan landscapes.',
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
                image: mediaMap['padum-gallery-image-1.webp'],
                caption: 'Padum Gallery Image 1',
            },
            {
                image: mediaMap['padum-gallery-image-2.webp'],
                caption: 'Padum Gallery Image 2',
            },
            {
                image: mediaMap['padum-gallery-image-3.webp'],
                caption: 'Padum Gallery Image 3',
            },
            {
                image: mediaMap['padum-gallery-image-4.webp'],
                caption: 'Padum Gallery Image 4',
            },
            {
                image: mediaMap['padum-gallery-image-5.webp'],
                caption: 'Padum Gallery Image 5',
            },
            {
                image: mediaMap['padum-gallery-image-6.webp'],
                caption: 'Padum Gallery Image 6',
            },
            {
                image: mediaMap['padum-gallery-image-7.webp'],
                caption: 'Padum Gallery Image 7',
            },
            {
                image: mediaMap['padum-gallery-image-8.webp'],
                caption: 'Padum Gallery Image 8',
            },
            {
                image: mediaMap['padum-gallery-image-9.webp'],
                caption: 'Padum Gallery Image 9',
            },
            {
                image: mediaMap['padum-gallery-image-10.webp'],
                caption: 'Padum Gallery Image 10',
            },
        ],
    }
}
