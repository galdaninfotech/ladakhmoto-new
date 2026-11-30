
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const phuktalMonastery: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Phuktal Monastery',
        slug: 'phuktal-monastery',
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
                                text: 'Phuktal Monastery is a remote cliffside monastery known for its unique architecture and peaceful surroundings.',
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
                                text: 'Phuktal Monastery is one of the most fascinating and remote monasteries in Zanskar, built into the mouth of a natural cave on a steep mountainside. Overlooking the beautiful Lungnak River gorge, this centuries-old monastery is accessible only by foot and offers a glimpse into the region\'s deep Buddhist heritage, simple monastic life and peaceful surroundings.',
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
                image: mediaMap['phuktal-monastery-gallery-image-1.webp'],
                caption: 'Phuktal Monastery Gallery Image 1',
            },
            {
                image: mediaMap['phuktal-monastery-gallery-image-2.webp'],
                caption: 'Phuktal Monastery Gallery Image 2',
            },
            {
                image: mediaMap['phuktal-monastery-gallery-image-3.webp'],
                caption: 'Phuktal Monastery Gallery Image 3',
            },
            {
                image: mediaMap['phuktal-monastery-gallery-image-4.webp'],
                caption: 'Phuktal Monastery Gallery Image 4',
            },
            {
                image: mediaMap['phuktal-monastery-gallery-image-5.webp'],
                caption: 'Phuktal Monastery Gallery Image 5',
            },
            {
                image: mediaMap['phuktal-monastery-gallery-image-6.webp'],
                caption: 'Phuktal Monastery Gallery Image 6',
            },
            {
                image: mediaMap['phuktal-monastery-gallery-image-7.webp'],
                caption: 'Phuktal Monastery Gallery Image 7',
            },
            {
                image: mediaMap['phuktal-monastery-gallery-image-8.webp'],
                caption: 'Phuktal Monastery Gallery Image 8',
            },
            {
                image: mediaMap['phuktal-monastery-gallery-image-9.webp'],
                caption: 'Phuktal Monastery Gallery Image 9',
            },
            {
                image: mediaMap['phuktal-monastery-gallery-image-10.webp'],
                caption: 'Phuktal Monastery Gallery Image 10',
            },
        ],
    }
}
