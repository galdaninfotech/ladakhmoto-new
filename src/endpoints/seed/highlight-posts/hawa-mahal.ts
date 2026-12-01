
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const hawaMahal: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Hawa Mahal',
        slug: 'hawa-mahal',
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
                                text: 'The iconic Palace of Winds, a symbol of Jaipur.',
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
                                text: 'Hawa Mahal is one of Jaipur\'s most recognisable landmarks, famous for its stunning pink sandstone façade featuring 953 intricately designed windows. Built in 1799 by Maharaja Sawai Pratap Singh, the five-storey palace allowed royal women to observe everyday street life while remaining unseen, showcasing the brilliance of Rajput architecture.',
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
                image: mediaMap['hawa-mahal-gallery-image-1.webp'],
                caption: 'Hawa Mahal Gallery Image 1',
            },
            {
                image: mediaMap['hawa-mahal-gallery-image-2.webp'],
                caption: 'Hawa Mahal Gallery Image 2',
            },
            {
                image: mediaMap['hawa-mahal-gallery-image-3.webp'],
                caption: 'Hawa Mahal Gallery Image 3',
            },
            {
                image: mediaMap['hawa-mahal-gallery-image-4.webp'],
                caption: 'Hawa Mahal Gallery Image 4',
            },
            {
                image: mediaMap['hawa-mahal-gallery-image-5.webp'],
                caption: 'Hawa Mahal Gallery Image 5',
            },
            {
                image: mediaMap['hawa-mahal-gallery-image-6.webp'],
                caption: 'Hawa Mahal Gallery Image 6',
            },
            {
                image: mediaMap['hawa-mahal-gallery-image-7.webp'],
                caption: 'Hawa Mahal Gallery Image 7',
            },
            {
                image: mediaMap['hawa-mahal-gallery-image-8.webp'],
                caption: 'Hawa Mahal Gallery Image 8',
            },
            {
                image: mediaMap['hawa-mahal-gallery-image-9.webp'],
                caption: 'Hawa Mahal Gallery Image 9',
            },
            {
                image: mediaMap['hawa-mahal-gallery-image-10.webp'],
                caption: 'Hawa Mahal Gallery Image 10',
            },
        ],
    }
}
