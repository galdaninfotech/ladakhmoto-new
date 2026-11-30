
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const gonboRangjon: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Gonbo Rangjon',
        slug: 'gonbo-rangjon',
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
                                text: 'Gonbo Rangjon is a sacred mountain in Zanskar, renowned for its striking shape and majestic presence.',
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
                                text: 'Gonbo Rangjon is one of Zanskar\'s most iconic and sacred mountains, rising dramatically from the vast valley floor. Its unique shape, rugged surroundings and peaceful atmosphere make it a truly special place to visit. Revered by locals, the mountain offers a beautiful glimpse into the spiritual and natural charm of Zanskar.',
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
                image: mediaMap['gonbo-rangjon-gallery-image-1.webp'],
                caption: 'Gonbo Rangjon Gallery Image 1',
            },
            {
                image: mediaMap['gonbo-rangjon-gallery-image-2.webp'],
                caption: 'Gonbo Rangjon Gallery Image 2',
            },
            {
                image: mediaMap['gonbo-rangjon-gallery-image-3.webp'],
                caption: 'Gonbo Rangjon Gallery Image 3',
            },
            {
                image: mediaMap['gonbo-rangjon-gallery-image-4.webp'],
                caption: 'Gonbo Rangjon Gallery Image 4',
            },
            {
                image: mediaMap['gonbo-rangjon-gallery-image-5.webp'],
                caption: 'Gonbo Rangjon Gallery Image 5',
            },
            {
                image: mediaMap['gonbo-rangjon-gallery-image-6.webp'],
                caption: 'Gonbo Rangjon Gallery Image 6',
            },
            {
                image: mediaMap['gonbo-rangjon-gallery-image-7.webp'],
                caption: 'Gonbo Rangjon Gallery Image 7',
            },
            {
                image: mediaMap['gonbo-rangjon-gallery-image-8.webp'],
                caption: 'Gonbo Rangjon Gallery Image 8',
            },
            {
                image: mediaMap['gonbo-rangjon-gallery-image-9.webp'],
                caption: 'Gonbo Rangjon Gallery Image 9',
            },
            {
                image: mediaMap['gonbo-rangjon-gallery-image-10.webp'],
                caption: 'Gonbo Rangjon Gallery Image 10',
            },
        ],
    }
}
