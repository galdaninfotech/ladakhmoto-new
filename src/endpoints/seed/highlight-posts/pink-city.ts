
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const pinkCity: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Pink City',
        slug: 'pink-city',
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
                                text: "India's iconic Pink City, renowned for its royal palaces, magnificent forts, vibrant markets and rich Rajasthani heritage.",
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
                                text: "Jaipur, the capital of Rajasthan, is famous for its distinctive pink-coloured architecture and royal heritage. Founded in 1727 by Maharaja Sawai Jai Singh II, the city is home to magnificent landmarks such as Hawa Mahal, City Palace and Amber Fort. With its colourful bazaars, traditional handicrafts and rich culture, Jaipur offers a fascinating glimpse into Rajasthan's royal past.",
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
                image: mediaMap['pink-city-gallery-image-1.webp'],
                caption: 'Pink City Gallery Image 1',
            },
            {
                image: mediaMap['pink-city-gallery-image-2.webp'],
                caption: 'Pink City Gallery Image 2',
            },
            {
                image: mediaMap['pink-city-gallery-image-3.webp'],
                caption: 'Pink City Gallery Image 3',
            },
            {
                image: mediaMap['pink-city-gallery-image-4.webp'],
                caption: 'Pink City Gallery Image 4',
            },
            {
                image: mediaMap['pink-city-gallery-image-5.webp'],
                caption: 'Pink City Gallery Image 5',
            },
            {
                image: mediaMap['pink-city-gallery-image-6.webp'],
                caption: 'Pink City Gallery Image 6',
            },
            {
                image: mediaMap['pink-city-gallery-image-7.webp'],
                caption: 'Pink City Gallery Image 7',
            },
            {
                image: mediaMap['pink-city-gallery-image-8.webp'],
                caption: 'Pink City Gallery Image 8',
            },
            {
                image: mediaMap['pink-city-gallery-image-9.webp'],
                caption: 'Pink City Gallery Image 9',
            },
            {
                image: mediaMap['pink-city-gallery-image-10.webp'],
                caption: 'Pink City Gallery Image 10',
            },
        ],
    }
}
