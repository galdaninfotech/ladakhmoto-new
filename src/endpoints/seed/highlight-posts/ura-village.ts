
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const uravVillage: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Ura Village',
        slug: 'ura-village',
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
                                text: 'A charming traditional village nestled in the mountains of Bhutan.',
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
                                text: 'Ura Village is a picturesque traditional village in the eastern part of Bumthang, known for its clustered houses, cobbled pathways and beautiful alpine surroundings. Offering a glimpse into Bhutan\'s rural lifestyle and rich cultural traditions, the village is particularly charming for its peaceful atmosphere and scenic mountain landscapes.',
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
                image: mediaMap['ura-village-gallery-image-1.webp'],
                caption: 'Ura Village Gallery Image 1',
            },
            {
                image: mediaMap['ura-village-gallery-image-2.webp'],
                caption: 'Ura Village Gallery Image 2',
            },
            {
                image: mediaMap['ura-village-gallery-image-3.webp'],
                caption: 'Ura Village Gallery Image 3',
            },
            {
                image: mediaMap['ura-village-gallery-image-4.webp'],
                caption: 'Ura Village Gallery Image 4',
            },
            {
                image: mediaMap['ura-village-gallery-image-5.webp'],
                caption: 'Ura Village Gallery Image 5',
            },
            {
                image: mediaMap['ura-village-gallery-image-6.webp'],
                caption: 'Ura Village Gallery Image 6',
            },
            {
                image: mediaMap['ura-village-gallery-image-7.webp'],
                caption: 'Ura Village Gallery Image 7',
            },
            {
                image: mediaMap['ura-village-gallery-image-8.webp'],
                caption: 'Ura Village Gallery Image 8',
            },
            {
                image: mediaMap['ura-village-gallery-image-9.webp'],
                caption: 'Ura Village Gallery Image 9',
            },
            {
                image: mediaMap['ura-village-gallery-image-10.webp'],
                caption: 'Ura Village Gallery Image 10',
            },
        ],
    }
}
