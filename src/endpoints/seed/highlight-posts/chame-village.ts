
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const chameVillage: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Chame Village',
        slug: 'chame-village',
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
                                text: 'A charming Himalayan village in the heart of the Annapurna region.',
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
                                text: 'Chame Village is the administrative centre of Manang District, nestled along the Marsyangdi River and surrounded by towering Himalayan peaks. Known for its traditional mountain settlements, apple orchards, natural hot springs and spectacular views of Lamjung Himal, the village offers a peaceful stop along the Annapurna Circuit.',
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
                image: mediaMap['chame-village-gallery-image-1.webp'],
                caption: 'Chame Village Gallery Image 1',
            },
            {
                image: mediaMap['chame-village-gallery-image-2.webp'],
                caption: 'Chame Village Gallery Image 2',
            },
            {
                image: mediaMap['chame-village-gallery-image-3.webp'],
                caption: 'Chame Village Gallery Image 3',
            },
            {
                image: mediaMap['chame-village-gallery-image-4.webp'],
                caption: 'Chame Village Gallery Image 4',
            },
            {
                image: mediaMap['chame-village-gallery-image-5.webp'],
                caption: 'Chame Village Gallery Image 5',
            },
            {
                image: mediaMap['chame-village-gallery-image-6.webp'],
                caption: 'Chame Village Gallery Image 6',
            },
            {
                image: mediaMap['chame-village-gallery-image-7.webp'],
                caption: 'Chame Village Gallery Image 7',
            },
            {
                image: mediaMap['chame-village-gallery-image-8.webp'],
                caption: 'Chame Village Gallery Image 8',
            },
            {
                image: mediaMap['chame-village-gallery-image-9.webp'],
                caption: 'Chame Village Gallery Image 9',
            },
            {
                image: mediaMap['chame-village-gallery-image-10.webp'],
                caption: 'Chame Village Gallery Image 10',
            },
        ],
    }
}
