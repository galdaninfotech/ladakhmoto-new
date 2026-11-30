
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const temisghamVillage: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Temisgham Village',
        slug: 'temisgham-village',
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
                                text: 'Explore Temisgam Village, known for its scenic beauty and traditional Ladakhi charm.',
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
                                text: 'Visit the picturesque Temisgam Village, surrounded by beautiful mountains, lush green fields, and traditional Ladakhi homes. Experience the peaceful village lifestyle, local culture, and breathtaking landscapes of Ladakh.',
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
                image: mediaMap['temisgham-village-gallery-image-1.webp'],
                caption: 'Temisgham Village Gallery Image 1',
            },
            {
                image: mediaMap['temisgham-village-gallery-image-2.webp'],
                caption: 'Temisgham Village Gallery Image 2',
            },
            {
                image: mediaMap['temisgham-village-gallery-image-3.webp'],
                caption: 'Temisgham Village Gallery Image 3',
            },
            {
                image: mediaMap['temisgham-village-gallery-image-4.webp'],
                caption: 'Temisgham Village Gallery Image 4',
            },
            {
                image: mediaMap['temisgham-village-gallery-image-5.webp'],
                caption: 'Temisgham Village Gallery Image 5',
            },
            {
                image: mediaMap['temisgham-village-gallery-image-6.webp'],
                caption: 'Temisgham Village Gallery Image 6',
            },
            {
                image: mediaMap['temisgham-village-gallery-image-7.webp'],
                caption: 'Temisgham Village Gallery Image 7',
            },
            {
                image: mediaMap['temisgham-village-gallery-image-8.webp'],
                caption: 'Temisgham Village Gallery Image 8',
            },
            {
                image: mediaMap['temisgham-village-gallery-image-9.webp'],
                caption: 'Temisgham Village Gallery Image 9',
            },
            {
                image: mediaMap['temisgham-village-gallery-image-10.webp'],
                caption: 'Temisgham Village Gallery Image 10',
            },
        ],
    }
}
