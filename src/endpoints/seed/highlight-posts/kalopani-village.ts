
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const kalopaniVillage: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Kalopani Village',
        slug: 'kalopani-village',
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
                                text: 'A peaceful Himalayan village nestled between towering mountain ranges.',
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
                                text: 'Kalopani Village is a charming mountain settlement along the Kali Gandaki Valley, surrounded by spectacular views of the Annapurna and Dhaulagiri ranges. Known for its peaceful atmosphere, traditional mountain lifestyle and dramatic landscapes, the village offers a wonderful glimpse into rural life in Nepal\'s Himalayan region.',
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
                image: mediaMap['kalopani-village-gallery-image-1.webp'],
                caption: 'Kalopani Village Gallery Image 1',
            },
            {
                image: mediaMap['kalopani-village-gallery-image-2.webp'],
                caption: 'Kalopani Village Gallery Image 2',
            },
            {
                image: mediaMap['kalopani-village-gallery-image-3.webp'],
                caption: 'Kalopani Village Gallery Image 3',
            },
            {
                image: mediaMap['kalopani-village-gallery-image-4.webp'],
                caption: 'Kalopani Village Gallery Image 4',
            },
            {
                image: mediaMap['kalopani-village-gallery-image-5.webp'],
                caption: 'Kalopani Village Gallery Image 5',
            },
            {
                image: mediaMap['kalopani-village-gallery-image-6.webp'],
                caption: 'Kalopani Village Gallery Image 6',
            },
            {
                image: mediaMap['kalopani-village-gallery-image-7.webp'],
                caption: 'Kalopani Village Gallery Image 7',
            },
            {
                image: mediaMap['kalopani-village-gallery-image-8.webp'],
                caption: 'Kalopani Village Gallery Image 8',
            },
            {
                image: mediaMap['kalopani-village-gallery-image-9.webp'],
                caption: 'Kalopani Village Gallery Image 9',
            },
            {
                image: mediaMap['kalopani-village-gallery-image-10.webp'],
                caption: 'Kalopani Village Gallery Image 10',
            },
        ],
    }
}
