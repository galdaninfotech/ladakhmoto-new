
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const mustangValley: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Mustang Valley',
        slug: 'mustang-valley',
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
                                text: 'A dramatic Himalayan valley known for its rugged landscapes and ancient culture.',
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
                                text: 'Mustang Valley is one of Nepal\'s most fascinating Himalayan regions, characterised by barren mountains, deep gorges, ancient monasteries and traditional Tibetan-influenced villages. Its unique landscapes, rich Buddhist heritage and remote mountain settlements offer an extraordinary experience for travellers exploring the hidden beauty of the Himalayas.',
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
                image: mediaMap['mustang-valley-gallery-image-1.webp'],
                caption: 'Mustang Valley Gallery Image 1',
            },
            {
                image: mediaMap['mustang-valley-gallery-image-2.webp'],
                caption: 'Mustang Valley Gallery Image 2',
            },
            {
                image: mediaMap['mustang-valley-gallery-image-3.webp'],
                caption: 'Mustang Valley Gallery Image 3',
            },
            {
                image: mediaMap['mustang-valley-gallery-image-4.webp'],
                caption: 'Mustang Valley Gallery Image 4',
            },
            {
                image: mediaMap['mustang-valley-gallery-image-5.webp'],
                caption: 'Mustang Valley Gallery Image 5',
            },
            {
                image: mediaMap['mustang-valley-gallery-image-6.webp'],
                caption: 'Mustang Valley Gallery Image 6',
            },
            {
                image: mediaMap['mustang-valley-gallery-image-7.webp'],
                caption: 'Mustang Valley Gallery Image 7',
            },
            {
                image: mediaMap['mustang-valley-gallery-image-8.webp'],
                caption: 'Mustang Valley Gallery Image 8',
            },
            {
                image: mediaMap['mustang-valley-gallery-image-9.webp'],
                caption: 'Mustang Valley Gallery Image 9',
            },
            {
                image: mediaMap['mustang-valley-gallery-image-10.webp'],
                caption: 'Mustang Valley Gallery Image 10',
            },
        ],
    }
}
