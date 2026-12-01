
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const pushkarLake: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Pushkar Lake',
        slug: 'pushkar-lake',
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
                                text: 'A sacred lake at the heart of Rajasthan\'s spiritual town.',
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
                                text: 'Pushkar Lake is one of India\'s most sacred pilgrimage sites, surrounded by 52 bathing ghats and numerous ancient temples. Believed to have been created by Lord Brahma, the lake holds immense religious significance for Hindus. Its peaceful waters, colourful rituals and spiritual atmosphere make it one of Rajasthan\'s most distinctive cultural landmarks.',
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
                image: mediaMap['pushkar-lake-gallery-image-1.webp'],
                caption: 'Pushkar Lake Gallery Image 1',
            },
            {
                image: mediaMap['pushkar-lake-gallery-image-2.webp'],
                caption: 'Pushkar Lake Gallery Image 2',
            },
            {
                image: mediaMap['pushkar-lake-gallery-image-3.webp'],
                caption: 'Pushkar Lake Gallery Image 3',
            },
            {
                image: mediaMap['pushkar-lake-gallery-image-4.webp'],
                caption: 'Pushkar Lake Gallery Image 4',
            },
            {
                image: mediaMap['pushkar-lake-gallery-image-5.webp'],
                caption: 'Pushkar Lake Gallery Image 5',
            },
            {
                image: mediaMap['pushkar-lake-gallery-image-6.webp'],
                caption: 'Pushkar Lake Gallery Image 6',
            },
            {
                image: mediaMap['pushkar-lake-gallery-image-7.webp'],
                caption: 'Pushkar Lake Gallery Image 7',
            },
            {
                image: mediaMap['pushkar-lake-gallery-image-8.webp'],
                caption: 'Pushkar Lake Gallery Image 8',
            },
            {
                image: mediaMap['pushkar-lake-gallery-image-9.webp'],
                caption: 'Pushkar Lake Gallery Image 9',
            },
            {
                image: mediaMap['pushkar-lake-gallery-image-10.webp'],
                caption: 'Pushkar Lake Gallery Image 10',
            },
        ],
    }
}
