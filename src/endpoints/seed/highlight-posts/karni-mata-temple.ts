
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const karniMataTemple: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Karni Mata Temple',
        slug: 'karni-mata-temple',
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
                                text: "A unique and sacred temple in Rajasthan, famous for its thousands of revered rats and fascinating religious traditions.",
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
                                text: "Located in Deshnok, near Bikaner, Rajasthan, Karni Mata Temple is one of India's most unusual pilgrimage sites. Dedicated to Goddess Karni Mata, the temple is renowned for the thousands of rats, known as kabbas, that are considered sacred and worshipped by devotees. Its beautiful marble architecture, intricate silver doors and distinctive traditions make it a remarkable cultural attraction.",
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
                image: mediaMap['karni-mata-temple-gallery-image-1.webp'],
                caption: 'Karni Mata Temple Gallery Image 1',
            },
            {
                image: mediaMap['karni-mata-temple-gallery-image-2.webp'],
                caption: 'Karni Mata Temple Gallery Image 2',
            },
            {
                image: mediaMap['karni-mata-temple-gallery-image-3.webp'],
                caption: 'Karni Mata Temple Gallery Image 3',
            },
            {
                image: mediaMap['karni-mata-temple-gallery-image-4.webp'],
                caption: 'Karni Mata Temple Gallery Image 4',
            },
            {
                image: mediaMap['karni-mata-temple-gallery-image-5.webp'],
                caption: 'Karni Mata Temple Gallery Image 5',
            },
            {
                image: mediaMap['karni-mata-temple-gallery-image-6.webp'],
                caption: 'Karni Mata Temple Gallery Image 6',
            },
            {
                image: mediaMap['karni-mata-temple-gallery-image-7.webp'],
                caption: 'Karni Mata Temple Gallery Image 7',
            },
            {
                image: mediaMap['karni-mata-temple-gallery-image-8.webp'],
                caption: 'Karni Mata Temple Gallery Image 8',
            },
            {
                image: mediaMap['karni-mata-temple-gallery-image-9.webp'],
                caption: 'Karni Mata Temple Gallery Image 9',
            },
            {
                image: mediaMap['karni-mata-temple-gallery-image-10.webp'],
                caption: 'Karni Mata Temple Gallery Image 10',
            },
        ],
    }
}
