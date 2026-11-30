
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const delhiSightseeing: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Delhi Sightseeing',
        slug: 'delhi-sightseeing',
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
                                text: 'Enjoy a brief Delhi sightseeing tour, exploring its iconic landmarks and vibrant culture upon arrival.',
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
                                text: 'Upon arrival in Delhi, complete the check-in formalities and freshen up before heading out for a short sightseeing tour of the capital city. Explore some of Delhi\'s famous attractions, historical landmarks, and vibrant surroundings, soaking in the city\'s rich culture and heritage. Return to the hotel for an overnight stay.',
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
                image: mediaMap['delhi-sightseeing-gallery-image-1.webp'],
                caption: 'Delhi sightseeing Gallery Image 1',
            },
            {
                image: mediaMap['delhi-sightseeing-gallery-image-2.webp'],
                caption: 'Delhi sightseeing Gallery Image 2',
            },
            {
                image: mediaMap['delhi-sightseeing-gallery-image-3.webp'],
                caption: 'Delhi sightseeing Gallery Image 3',
            },
            {
                image: mediaMap['delhi-sightseeing-gallery-image-4.webp'],
                caption: 'Delhi sightseeing Gallery Image 4',
            },
            {
                image: mediaMap['delhi-sightseeing-gallery-image-5.webp'],
                caption: 'Delhi sightseeing Gallery Image 5',
            },
            {
                image: mediaMap['delhi-sightseeing-gallery-image-6.webp'],
                caption: 'Delhi sightseeing Gallery Image 6',
            },
            {
                image: mediaMap['delhi-sightseeing-gallery-image-7.webp'],
                caption: 'Delhi sightseeing Gallery Image 7',
            },
            {
                image: mediaMap['delhi-sightseeing-gallery-image-8.webp'],
                caption: 'Delhi sightseeing Gallery Image 8',
            },
            {
                image: mediaMap['delhi-sightseeing-gallery-image-9.webp'],
                caption: 'Delhi sightseeing Gallery Image 9',
            },
            {
                image: mediaMap['delhi-sightseeing-gallery-image-10.webp'],
                caption: 'Delhi sightseeing Gallery Image 10',
            },
        ],
    }
}
