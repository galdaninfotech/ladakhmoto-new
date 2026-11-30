
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const farewellDinner: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Farewell Dinner',
        slug: 'farewell-dinner',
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
                                text: 'Enjoy a special farewell dinner with the LadakhMoto team, celebrating the incredible biking journey, thrilling mountain rides, and unforgettable memories made along the way. Relive the highlights, share experiences, and bid goodbye to fellow riders with wonderful memories of Ladakh.',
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
                                text: 'Drass is a charming mountain town situated along the Srinagar-Leh Highway and is famously known as the second coldest inhabited place in the world. Surrounded by rugged mountains and beautiful valleys, it serves as an important gateway to Ladakh and offers a unique glimpse into life in one of the harshest climates on Earth.',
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
                image: mediaMap['farewell-dinner-gallery-image-1.webp'],
                caption: 'Farewell Dinner Gallery Image 1',
            },
            {
                image: mediaMap['farewell-dinner-gallery-image-2.webp'],
                caption: 'Farewell Dinner Gallery Image 2',
            },
            {
                image: mediaMap['farewell-dinner-gallery-image-3.webp'],
                caption: 'Farewell Dinner Gallery Image 3',
            },
            {
                image: mediaMap['farewell-dinner-gallery-image-4.webp'],
                caption: 'Farewell Dinner Gallery Image 4',
            },
            {
                image: mediaMap['farewell-dinner-gallery-image-5.webp'],
                caption: 'Farewell Dinner Gallery Image 5',
            },
            {
                image: mediaMap['farewell-dinner-gallery-image-6.webp'],
                caption: 'Farewell Dinner Gallery Image 6',
            },
            {
                image: mediaMap['farewell-dinner-gallery-image-7.webp'],
                caption: 'Farewell Dinner Gallery Image 7',
            },
            {
                image: mediaMap['farewell-dinner-gallery-image-8.webp'],
                caption: 'Farewell Dinner Gallery Image 8',
            },
            {
                image: mediaMap['farewell-dinner-gallery-image-9.webp'],
                caption: 'Farewell Dinner Gallery Image 9',
            },
            {
                image: mediaMap['farewell-dinner-gallery-image-10.webp'],
                caption: 'Farewell Dinner Gallery Image 10',
            },
        ],
    }
}
