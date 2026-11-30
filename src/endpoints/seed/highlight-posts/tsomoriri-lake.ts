
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const tsomoririLake: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Tsomoriri Lake',
        slug: 'tsomoriri-lake',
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
                                text: 'Life thrives where the cold reigns.',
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
                                text: 'Located in the Changthang region of Ladakh, Tso Moriri is a breathtaking high-altitude lake surrounded by majestic mountains. Known for its crystal-clear blue waters, peaceful atmosphere, and stunning landscapes, it is a paradise for nature lovers and photographers. The lake is also home to diverse wildlife and migratory birds, offering an unforgettable experience in the heart of the Himalayas.',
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
                image: mediaMap['tsomoriri-lake-gallery-image-1.webp'],
                caption: 'Tsomoriri Lake Gallery Image 1',
            },
            {
                image: mediaMap['tsomoriri-lake-gallery-image-2.webp'],
                caption: 'Tsomoriri Lake Gallery Image 2',
            },
            {
                image: mediaMap['tsomoriri-lake-gallery-image-3.webp'],
                caption: 'Tsomoriri Lake Gallery Image 3',
            },
            {
                image: mediaMap['tsomoriri-lake-gallery-image-4.webp'],
                caption: 'Tsomoriri Lake Gallery Image 4',
            },
            {
                image: mediaMap['tsomoriri-lake-gallery-image-5.webp'],
                caption: 'Tsomoriri Lake Gallery Image 5',
            },
            {
                image: mediaMap['tsomoriri-lake-gallery-image-6.webp'],
                caption: 'Tsomoriri Lake Gallery Image 6',
            },
            {
                image: mediaMap['tsomoriri-lake-gallery-image-7.webp'],
                caption: 'Tsomoriri Lake Gallery Image 7',
            },
            {
                image: mediaMap['tsomoriri-lake-gallery-image-8.webp'],
                caption: 'Tsomoriri Lake Gallery Image 8',
            },
            {
                image: mediaMap['tsomoriri-lake-gallery-image-9.webp'],
                caption: 'Tsomoriri Lake Gallery Image 9',
            },
            {
                image: mediaMap['tsomoriri-lake-gallery-image-10.webp'],
                caption: 'Tsomoriri Lake Gallery Image 10',
            },
        ],
    }
}
