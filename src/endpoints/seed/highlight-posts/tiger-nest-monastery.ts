
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const tigerNestMonastery: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Tiger Nest Monastery',
        slug: 'tiger-nest-monastery',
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
                                text: 'Bhutan\'s most iconic monastery, perched dramatically on a cliffside.',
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
                                text: 'Paro Taktsang, popularly known as Tiger\'s Nest Monastery, is one of Bhutan\'s most sacred Buddhist landmarks. Perched on a cliff approximately 3,120 metres above sea level, the monastery offers breathtaking views of the Paro Valley and a rewarding hiking experience through beautiful pine forests.',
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
                image: mediaMap['tiger-nest-monastery-gallery-image-1.webp'],
                caption: 'Tiger Nest Monastery Gallery Image 1',
            },
            {
                image: mediaMap['tiger-nest-monastery-gallery-image-2.webp'],
                caption: 'Tiger Nest Monastery Gallery Image 2',
            },
            {
                image: mediaMap['tiger-nest-monastery-gallery-image-3.webp'],
                caption: 'Tiger Nest Monastery Gallery Image 3',
            },
            {
                image: mediaMap['tiger-nest-monastery-gallery-image-4.webp'],
                caption: 'Tiger Nest Monastery Gallery Image 4',
            },
            {
                image: mediaMap['tiger-nest-monastery-gallery-image-5.webp'],
                caption: 'Tiger Nest Monastery Gallery Image 5',
            },
            {
                image: mediaMap['tiger-nest-monastery-gallery-image-6.webp'],
                caption: 'Tiger Nest Monastery Gallery Image 6',
            },
            {
                image: mediaMap['tiger-nest-monastery-gallery-image-7.webp'],
                caption: 'Tiger Nest Monastery Gallery Image 7',
            },
            {
                image: mediaMap['tiger-nest-monastery-gallery-image-8.webp'],
                caption: 'Tiger Nest Monastery Gallery Image 8',
            },
            {
                image: mediaMap['tiger-nest-monastery-gallery-image-9.webp'],
                caption: 'Tiger Nest Monastery Gallery Image 9',
            },
            {
                image: mediaMap['tiger-nest-monastery-gallery-image-10.webp'],
                caption: 'Tiger Nest Monastery Gallery Image 10',
            },
        ],
    }
}
