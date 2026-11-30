
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const nerak: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Nerak',
        slug: 'nerak',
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
                                text: 'Nerak is a remote village in Zanskar, famous for its frozen waterfalls and traditional Himalayan lifestyle.',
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
                                text: 'Nerak is a small, remote village nestled deep in the Zanskar Valley, known for its traditional stone houses, rugged surroundings and beautiful winter landscapes. Located along the frozen Zanskar River, it is one of the major highlights of the famous Chadar Trek, offering a glimpse into the region\'s unique culture and way of life.',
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
                image: mediaMap['nerak-gallery-image-1.webp'],
                caption: 'Nerak Gallery Image 1',
            },
            {
                image: mediaMap['nerak-gallery-image-2.webp'],
                caption: 'Nerak Gallery Image 2',
            },
            {
                image: mediaMap['nerak-gallery-image-3.webp'],
                caption: 'Nerak Gallery Image 3',
            },
            {
                image: mediaMap['nerak-gallery-image-4.webp'],
                caption: 'Nerak Gallery Image 4',
            },
            {
                image: mediaMap['nerak-gallery-image-5.webp'],
                caption: 'Nerak Gallery Image 5',
            },
            {
                image: mediaMap['nerak-gallery-image-6.webp'],
                caption: 'Nerak Gallery Image 6',
            },
            {
                image: mediaMap['nerak-gallery-image-7.webp'],
                caption: 'Nerak Gallery Image 7',
            },
            {
                image: mediaMap['nerak-gallery-image-8.webp'],
                caption: 'Nerak Gallery Image 8',
            },
            {
                image: mediaMap['nerak-gallery-image-9.webp'],
                caption: 'Nerak Gallery Image 9',
            },
            {
                image: mediaMap['nerak-gallery-image-10.webp'],
                caption: 'Nerak Gallery Image 10',
            },
        ],
    }
}
