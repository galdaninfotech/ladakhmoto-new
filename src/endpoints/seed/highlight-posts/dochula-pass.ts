
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const dochulaPass: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Dochula Pass',
        slug: 'dochula-pass',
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
                                text: 'A breathtaking mountain pass adorned with 108 memorial stupas.',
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
                                text: 'Dochula Pass sits at an altitude of approximately 3,100 metres, connecting Thimphu and Punakha. Famous for its 108 Druk Wangyal Chortens, colourful prayer flags and spectacular views of the snow-capped Himalayan peaks, the pass is one of Bhutan\'s most beautiful and memorable scenic stops.',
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
                image: mediaMap['dochula-pass-gallery-image-1.webp'],
                caption: 'Dochula Pass Gallery Image 1',
            },
            {
                image: mediaMap['dochula-pass-gallery-image-2.webp'],
                caption: 'Dochula Pass Gallery Image 2',
            },
            {
                image: mediaMap['dochula-pass-gallery-image-3.webp'],
                caption: 'Dochula Pass Gallery Image 3',
            },
            {
                image: mediaMap['dochula-pass-gallery-image-4.webp'],
                caption: 'Dochula Pass Gallery Image 4',
            },
            {
                image: mediaMap['dochula-pass-gallery-image-5.webp'],
                caption: 'Dochula Pass Gallery Image 5',
            },
            {
                image: mediaMap['dochula-pass-gallery-image-6.webp'],
                caption: 'Dochula Pass Gallery Image 6',
            },
            {
                image: mediaMap['dochula-pass-gallery-image-7.webp'],
                caption: 'Dochula Pass Gallery Image 7',
            },
            {
                image: mediaMap['dochula-pass-gallery-image-8.webp'],
                caption: 'Dochula Pass Gallery Image 8',
            },
            {
                image: mediaMap['dochula-pass-gallery-image-9.webp'],
                caption: 'Dochula Pass Gallery Image 9',
            },
            {
                image: mediaMap['dochula-pass-gallery-image-10.webp'],
                caption: 'Dochula Pass Gallery Image 10',
            },
        ],
    }
}
