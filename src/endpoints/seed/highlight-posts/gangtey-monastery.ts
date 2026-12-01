
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const gangteyMonastery: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Gangtey Monastery',
        slug: 'gangtey-monastery',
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
                                text: 'A historic monastery overlooking the beautiful Phobjikha Valley.',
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
                                text: 'Gangtey Monastery is one of Bhutan\'s most important Buddhist monasteries, dating back to the 17th century. Perched on a hilltop overlooking the stunning Phobjikha Valley, it is renowned for its traditional architecture, spiritual significance and peaceful atmosphere, offering panoramic views of the surrounding Himalayan landscape.',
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
                image: mediaMap['gangtey-monastery-gallery-image-1.webp'],
                caption: 'Gangtey Monastery Gallery Image 1',
            },
            {
                image: mediaMap['gangtey-monastery-gallery-image-2.webp'],
                caption: 'Gangtey Monastery Gallery Image 2',
            },
            {
                image: mediaMap['gangtey-monastery-gallery-image-3.webp'],
                caption: 'Gangtey Monastery Gallery Image 3',
            },
            {
                image: mediaMap['gangtey-monastery-gallery-image-4.webp'],
                caption: 'Gangtey Monastery Gallery Image 4',
            },
            {
                image: mediaMap['gangtey-monastery-gallery-image-5.webp'],
                caption: 'Gangtey Monastery Gallery Image 5',
            },
            {
                image: mediaMap['gangtey-monastery-gallery-image-6.webp'],
                caption: 'Gangtey Monastery Gallery Image 6',
            },
            {
                image: mediaMap['gangtey-monastery-gallery-image-7.webp'],
                caption: 'Gangtey Monastery Gallery Image 7',
            },
            {
                image: mediaMap['gangtey-monastery-gallery-image-8.webp'],
                caption: 'Gangtey Monastery Gallery Image 8',
            },
            {
                image: mediaMap['gangtey-monastery-gallery-image-9.webp'],
                caption: 'Gangtey Monastery Gallery Image 9',
            },
            {
                image: mediaMap['gangtey-monastery-gallery-image-10.webp'],
                caption: 'Gangtey Monastery Gallery Image 10',
            },
        ],
    }
}
