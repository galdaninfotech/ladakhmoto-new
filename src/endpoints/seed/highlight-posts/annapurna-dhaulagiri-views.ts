
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const annapurnaDhaulagiriViews: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Annapurna Dhaulagiri Views',
        slug: 'annapurna-dhaulagiri-views',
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
                                text: 'Spectacular panoramic views of two iconic Himalayan mountain ranges.',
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
                                text: 'The Annapurna and Dhaulagiri ranges offer some of Nepal\'s most breathtaking mountain scenery, with towering snow-covered peaks rising dramatically above deep valleys and rugged landscapes. These magnificent Himalayan giants create unforgettable panoramic views, making this stretch of the journey a highlight for mountain lovers and motorcycle travellers.',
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
                image: mediaMap['annapurna-dhaulagiri-views-gallery-image-1.webp'],
                caption: 'Annapurna Dhaulagiri Views Gallery Image 1',
            },
            {
                image: mediaMap['annapurna-dhaulagiri-views-gallery-image-2.webp'],
                caption: 'Annapurna Dhaulagiri Views Gallery Image 2',
            },
            {
                image: mediaMap['annapurna-dhaulagiri-views-gallery-image-3.webp'],
                caption: 'Annapurna Dhaulagiri Views Gallery Image 3',
            },
            {
                image: mediaMap['annapurna-dhaulagiri-views-gallery-image-4.webp'],
                caption: 'Annapurna Dhaulagiri Views Gallery Image 4',
            },
            {
                image: mediaMap['annapurna-dhaulagiri-views-gallery-image-5.webp'],
                caption: 'Annapurna Dhaulagiri Views Gallery Image 5',
            },
            {
                image: mediaMap['annapurna-dhaulagiri-views-gallery-image-6.webp'],
                caption: 'Annapurna Dhaulagiri Views Gallery Image 6',
            },
            {
                image: mediaMap['annapurna-dhaulagiri-views-gallery-image-7.webp'],
                caption: 'Annapurna Dhaulagiri Views Gallery Image 7',
            },
            {
                image: mediaMap['annapurna-dhaulagiri-views-gallery-image-8.webp'],
                caption: 'Annapurna Dhaulagiri Views Gallery Image 8',
            },
            {
                image: mediaMap['annapurna-dhaulagiri-views-gallery-image-9.webp'],
                caption: 'Annapurna Dhaulagiri Views Gallery Image 9',
            },
            {
                image: mediaMap['annapurna-dhaulagiri-views-gallery-image-10.webp'],
                caption: 'Annapurna Dhaulagiri Views Gallery Image 10',
            },
        ],
    }
}
