
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const mangdeChhuGorgeViews: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Mangde Chhu Gorge Views',
        slug: 'mangde-chhu-gorge-views',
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
                                text: 'Spectacular views of a deep Himalayan river gorge.',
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
                                text: 'The Mangde Chhu Gorge offers breathtaking views of the Mangde Chhu River winding through a deep valley surrounded by forested mountains and rugged cliffs. Located near Trongsa, this scenic stretch provides a wonderful opportunity to admire Bhutan\'s dramatic landscapes and capture memorable photographs along the journey.',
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
                image: mediaMap['mangde-chhu-gorge-views-gallery-image-1.webp'],
                caption: 'Mangde Chhu Gorge Views Gallery Image 1',
            },
            {
                image: mediaMap['mangde-chhu-gorge-views-gallery-image-2.webp'],
                caption: 'Mangde Chhu Gorge Views Gallery Image 2',
            },
            {
                image: mediaMap['mangde-chhu-gorge-views-gallery-image-3.webp'],
                caption: 'Mangde Chhu Gorge Views Gallery Image 3',
            },
            {
                image: mediaMap['mangde-chhu-gorge-views-gallery-image-4.webp'],
                caption: 'Mangde Chhu Gorge Views Gallery Image 4',
            },
            {
                image: mediaMap['mangde-chhu-gorge-views-gallery-image-5.webp'],
                caption: 'Mangde Chhu Gorge Views Gallery Image 5',
            },
            {
                image: mediaMap['mangde-chhu-gorge-views-gallery-image-6.webp'],
                caption: 'Mangde Chhu Gorge Views Gallery Image 6',
            },
            {
                image: mediaMap['mangde-chhu-gorge-views-gallery-image-7.webp'],
                caption: 'Mangde Chhu Gorge Views Gallery Image 7',
            },
            {
                image: mediaMap['mangde-chhu-gorge-views-gallery-image-8.webp'],
                caption: 'Mangde Chhu Gorge Views Gallery Image 8',
            },
            {
                image: mediaMap['mangde-chhu-gorge-views-gallery-image-9.webp'],
                caption: 'Mangde Chhu Gorge Views Gallery Image 9',
            },
            {
                image: mediaMap['mangde-chhu-gorge-views-gallery-image-10.webp'],
                caption: 'Mangde Chhu Gorge Views Gallery Image 10',
            },
        ],
    }
}
