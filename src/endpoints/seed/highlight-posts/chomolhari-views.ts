
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const chomolhariViews: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Chomolhari Views',
        slug: 'chomolhari-views',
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
                                text: "Breathtaking views of Mount Jomolhari, one of Bhutan's most majestic Himalayan peaks, surrounded by pristine mountain landscapes.",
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
                                text: "Rising to approximately 7,326 metres, Mount Jomolhari lies along the Bhutan-Tibet border and is considered one of Bhutan's most sacred mountains. Its snow-covered summit, dramatic valleys and untouched alpine surroundings create spectacular scenery. The region offers unforgettable views and is a highlight for travellers exploring Bhutan's Himalayan landscapes.",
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
                image: mediaMap['chomolhari-views-gallery-image-1.webp'],
                caption: 'Chomolhari Views Gallery Image 1',
            },
            {
                image: mediaMap['chomolhari-views-gallery-image-2.webp'],
                caption: 'Chomolhari Views Gallery Image 2',
            },
            {
                image: mediaMap['chomolhari-views-gallery-image-3.webp'],
                caption: 'Chomolhari Views Gallery Image 3',
            },
            {
                image: mediaMap['chomolhari-views-gallery-image-4.webp'],
                caption: 'Chomolhari Views Gallery Image 4',
            },
            {
                image: mediaMap['chomolhari-views-gallery-image-5.webp'],
                caption: 'Chomolhari Views Gallery Image 5',
            },
            {
                image: mediaMap['chomolhari-views-gallery-image-6.webp'],
                caption: 'Chomolhari Views Gallery Image 6',
            },
            {
                image: mediaMap['chomolhari-views-gallery-image-7.webp'],
                caption: 'Chomolhari Views Gallery Image 7',
            },
            {
                image: mediaMap['chomolhari-views-gallery-image-8.webp'],
                caption: 'Chomolhari Views Gallery Image 8',
            },
            {
                image: mediaMap['chomolhari-views-gallery-image-9.webp'],
                caption: 'Chomolhari Views Gallery Image 9',
            },
            {
                image: mediaMap['chomolhari-views-gallery-image-10.webp'],
                caption: 'Chomolhari Views Gallery Image 10',
            },
        ],
    }
}
