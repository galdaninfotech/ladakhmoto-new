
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
                                text: "A UNESCO World Heritage Site renowned for its rich wildlife, lush forests and unforgettable jungle safari experiences.",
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
                                text: "Located in southern Nepal, Chitwan National Park is one of Asia’s finest wildlife destinations. Home to the endangered one-horned rhinoceros, Bengal tigers, elephants, crocodiles and hundreds of bird species, the park offers exciting jungle safaris, canoe rides and nature walks. Its diverse ecosystems and rich biodiversity make it a must-visit destination for wildlife and nature enthusiasts.",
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
