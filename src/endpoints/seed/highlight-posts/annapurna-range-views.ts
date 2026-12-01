
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const annapurnaRangeViews: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Annapurna Range Views',
        slug: 'annapurna-range-views',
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
                                text: 'Breathtaking views of Nepal\'s magnificent Himalayan mountain range.',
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
                                text: 'The Annapurna Range is one of the most spectacular sections of the Himalayas, featuring towering snow-covered peaks, including Annapurna I, rising to 8,091 metres. Offering breathtaking panoramic views from around Pokhara, the range creates an unforgettable backdrop of dramatic mountains, deep valleys and pristine alpine landscapes.',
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
                image: mediaMap['annapurna-range-views-gallery-image-1.webp'],
                caption: 'Annapurna Range Views Gallery Image 1',
            },
            {
                image: mediaMap['annapurna-range-views-gallery-image-2.webp'],
                caption: 'Annapurna Range Views Gallery Image 2',
            },
            {
                image: mediaMap['annapurna-range-views-gallery-image-3.webp'],
                caption: 'Annapurna Range Views Gallery Image 3',
            },
            {
                image: mediaMap['annapurna-range-views-gallery-image-4.webp'],
                caption: 'Annapurna Range Views Gallery Image 4',
            },
            {
                image: mediaMap['annapurna-range-views-gallery-image-5.webp'],
                caption: 'Annapurna Range Views Gallery Image 5',
            },
            {
                image: mediaMap['annapurna-range-views-gallery-image-6.webp'],
                caption: 'Annapurna Range Views Gallery Image 6',
            },
            {
                image: mediaMap['annapurna-range-views-gallery-image-7.webp'],
                caption: 'Annapurna Range Views Gallery Image 7',
            },
            {
                image: mediaMap['annapurna-range-views-gallery-image-8.webp'],
                caption: 'Annapurna Range Views Gallery Image 8',
            },
            {
                image: mediaMap['annapurna-range-views-gallery-image-9.webp'],
                caption: 'Annapurna Range Views Gallery Image 9',
            },
            {
                image: mediaMap['annapurna-range-views-gallery-image-10.webp'],
                caption: 'Annapurna Range Views Gallery Image 10',
            },
        ],
    }
}
