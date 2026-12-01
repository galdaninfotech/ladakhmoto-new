
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const aravalliRange: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Aravalli Range',
        slug: 'aravalli-range',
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
                                text: 'One of the world\'s oldest mountain ranges.',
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
                                text: 'The Aravalli Range stretches across Rajasthan, featuring ancient rocky hills, rugged ridgelines, forested slopes and scenic valleys. Dating back billions of years, this remarkable mountain range offers a striking contrast to Rajasthan\'s desert landscapes, with winding roads and beautiful viewpoints making it a memorable part of the journey.',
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
                image: mediaMap['aravalli-range-gallery-image-1.webp'],
                caption: 'Aravalli Range Gallery Image 1',
            },
            {
                image: mediaMap['aravalli-range-gallery-image-2.webp'],
                caption: 'Aravalli Range Gallery Image 2',
            },
            {
                image: mediaMap['aravalli-range-gallery-image-3.webp'],
                caption: 'Aravalli Range Gallery Image 3',
            },
            {
                image: mediaMap['aravalli-range-gallery-image-4.webp'],
                caption: 'Aravalli Range Gallery Image 4',
            },
            {
                image: mediaMap['aravalli-range-gallery-image-5.webp'],
                caption: 'Aravalli Range Gallery Image 5',
            },
            {
                image: mediaMap['aravalli-range-gallery-image-6.webp'],
                caption: 'Aravalli Range Gallery Image 6',
            },
            {
                image: mediaMap['aravalli-range-gallery-image-7.webp'],
                caption: 'Aravalli Range Gallery Image 7',
            },
            {
                image: mediaMap['aravalli-range-gallery-image-8.webp'],
                caption: 'Aravalli Range Gallery Image 8',
            },
            {
                image: mediaMap['aravalli-range-gallery-image-9.webp'],
                caption: 'Aravalli Range Gallery Image 9',
            },
            {
                image: mediaMap['aravalli-range-gallery-image-10.webp'],
                caption: 'Aravalli Range Gallery Image 10',
            },
        ],
    }
}
