
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const drukgyelDzongRuins: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Drukgyel Dzong Ruins',
        slug: 'drukgyel-dzong-ruins',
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
                                text: 'Historic fortress ruins set against a spectacular Himalayan backdrop.',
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
                                text: 'Drukgyel Dzong is a historic fortress built in the 17th century to commemorate Bhutan\'s victory over Tibetan invasions. Though largely destroyed by fire in 1951, its restored ruins stand as an important historical landmark, offering beautiful views of the surrounding valley and, on clear days, the majestic Mount Jomolhari.',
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
                image: mediaMap['drukgyel-dzong-ruins-gallery-image-1.webp'],
                caption: 'Drukgyel Dzong Ruins Gallery Image 1',
            },
            {
                image: mediaMap['drukgyel-dzong-ruins-gallery-image-2.webp'],
                caption: 'Drukgyel Dzong Ruins Gallery Image 2',
            },
            {
                image: mediaMap['drukgyel-dzong-ruins-gallery-image-3.webp'],
                caption: 'Drukgyel Dzong Ruins Gallery Image 3',
            },
            {
                image: mediaMap['drukgyel-dzong-ruins-gallery-image-4.webp'],
                caption: 'Drukgyel Dzong Ruins Gallery Image 4',
            },
            {
                image: mediaMap['drukgyel-dzong-ruins-gallery-image-5.webp'],
                caption: 'Drukgyel Dzong Ruins Gallery Image 5',
            },
            {
                image: mediaMap['drukgyel-dzong-ruins-gallery-image-6.webp'],
                caption: 'Drukgyel Dzong Ruins Gallery Image 6',
            },
            {
                image: mediaMap['drukgyel-dzong-ruins-gallery-image-7.webp'],
                caption: 'Drukgyel Dzong Ruins Gallery Image 7',
            },
            {
                image: mediaMap['drukgyel-dzong-ruins-gallery-image-8.webp'],
                caption: 'Drukgyel Dzong Ruins Gallery Image 8',
            },
            {
                image: mediaMap['drukgyel-dzong-ruins-gallery-image-9.webp'],
                caption: 'Drukgyel Dzong Ruins Gallery Image 9',
            },
            {
                image: mediaMap['drukgyel-dzong-ruins-gallery-image-10.webp'],
                caption: 'Drukgyel Dzong Ruins Gallery Image 10',
            },
        ],
    }
}
