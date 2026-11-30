
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const nomadicVillageKorzok: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Nomadic Village Korzok',
        slug: 'nomadic-village-korzok',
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
                                text: 'Discover Korzok Village, a charming nomadic settlement on the banks of Tso Moriri Lake.',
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
                                text: 'Explore the picturesque Korzok Village, home to the Changpa nomadic community, known for its traditional lifestyle and rich cultural heritage. Surrounded by majestic mountains and the stunning Tso Moriri Lake, the village offers a unique glimpse into Ladakh’s nomadic life and natural beauty.',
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
                image: mediaMap['nomadic-village-korzok-gallery-image-1.webp'],
                caption: 'Nomadic Village Korzok Gallery Image 1',
            },
            {
                image: mediaMap['nomadic-village-korzok-gallery-image-2.webp'],
                caption: 'Nomadic Village Korzok Gallery Image 2',
            },
            {
                image: mediaMap['nomadic-village-korzok-gallery-image-3.webp'],
                caption: 'Nomadic Village Korzok Gallery Image 3',
            },
            {
                image: mediaMap['nomadic-village-korzok-gallery-image-4.webp'],
                caption: 'Nomadic Village Korzok Gallery Image 4',
            },
            {
                image: mediaMap['nomadic-village-korzok-gallery-image-5.webp'],
                caption: 'Nomadic Village Korzok Gallery Image 5',
            },
            {
                image: mediaMap['nomadic-village-korzok-gallery-image-6.webp'],
                caption: 'Nomadic Village Korzok Gallery Image 6',
            },
            {
                image: mediaMap['nomadic-village-korzok-gallery-image-7.webp'],
                caption: 'Nomadic Village Korzok Gallery Image 7',
            },
            {
                image: mediaMap['nomadic-village-korzok-gallery-image-8.webp'],
                caption: 'Nomadic Village Korzok Gallery Image 8',
            },
            {
                image: mediaMap['nomadic-village-korzok-gallery-image-9.webp'],
                caption: 'Nomadic Village Korzok Gallery Image 9',
            },
            {
                image: mediaMap['nomadic-village-korzok-gallery-image-10.webp'],
                caption: 'Nomadic Village Korzok Gallery Image 10',
            },
        ],
    }
}
