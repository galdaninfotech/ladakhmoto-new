
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const lakePichola: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Lake Pichola',
        slug: 'lake-pichola',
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
                                text: 'The sparkling jewel of Udaipur\'s romantic lake city.',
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
                                text: 'Lake Pichola is a picturesque artificial freshwater lake surrounded by grand palaces, historic havelis, temples and scenic hills. Famous for its beautiful boat rides, stunning sunset views and the iconic Lake Palace rising from its waters, the lake offers one of the most enchanting experiences in Rajasthan.',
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
                image: mediaMap['lake-pichola-gallery-image-1.webp'],
                caption: 'Lake Pichola Gallery Image 1',
            },
            {
                image: mediaMap['lake-pichola-gallery-image-2.webp'],
                caption: 'Lake Pichola Gallery Image 2',
            },
            {
                image: mediaMap['lake-pichola-gallery-image-3.webp'],
                caption: 'Lake Pichola Gallery Image 3',
            },
            {
                image: mediaMap['lake-pichola-gallery-image-4.webp'],
                caption: 'Lake Pichola Gallery Image 4',
            },
            {
                image: mediaMap['lake-pichola-gallery-image-5.webp'],
                caption: 'Lake Pichola Gallery Image 5',
            },
            {
                image: mediaMap['lake-pichola-gallery-image-6.webp'],
                caption: 'Lake Pichola Gallery Image 6',
            },
            {
                image: mediaMap['lake-pichola-gallery-image-7.webp'],
                caption: 'Lake Pichola Gallery Image 7',
            },
            {
                image: mediaMap['lake-pichola-gallery-image-8.webp'],
                caption: 'Lake Pichola Gallery Image 8',
            },
            {
                image: mediaMap['lake-pichola-gallery-image-9.webp'],
                caption: 'Lake Pichola Gallery Image 9',
            },
            {
                image: mediaMap['lake-pichola-gallery-image-10.webp'],
                caption: 'Lake Pichola Gallery Image 10',
            },
        ],
    }
}
