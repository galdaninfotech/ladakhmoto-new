
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const chitwanNationalPark: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Chitwan National Park',
        slug: 'chitwan-national-park',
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
                                text: 'iiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiii',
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
                                text: 'dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd',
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
                image: mediaMap['chitwan-national-park-gallery-image-1.webp'],
                caption: 'Chitwan National Park Gallery Image 1',
            },
            {
                image: mediaMap['chitwan-national-park-gallery-image-2.webp'],
                caption: 'Chitwan National Park Gallery Image 2',
            },
            {
                image: mediaMap['chitwan-national-park-gallery-image-3.webp'],
                caption: 'Chitwan National Park Gallery Image 3',
            },
            {
                image: mediaMap['chitwan-national-park-gallery-image-4.webp'],
                caption: 'Chitwan National Park Gallery Image 4',
            },
            {
                image: mediaMap['chitwan-national-park-gallery-image-5.webp'],
                caption: 'Chitwan National Park Gallery Image 5',
            },
            {
                image: mediaMap['chitwan-national-park-gallery-image-6.webp'],
                caption: 'Chitwan National Park Gallery Image 6',
            },
            {
                image: mediaMap['chitwan-national-park-gallery-image-7.webp'],
                caption: 'Chitwan National Park Gallery Image 7',
            },
            {
                image: mediaMap['chitwan-national-park-gallery-image-8.webp'],
                caption: 'Chitwan National Park Gallery Image 8',
            },
            {
                image: mediaMap['chitwan-national-park-gallery-image-9.webp'],
                caption: 'Chitwan National Park Gallery Image 9',
            },
            {
                image: mediaMap['chitwan-national-park-gallery-image-10.webp'],
                caption: 'Chitwan National Park Gallery Image 10',
            },
        ],
    }
}
