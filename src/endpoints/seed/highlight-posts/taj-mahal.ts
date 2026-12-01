
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const tajMahal: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Taj Mahal',
        slug: 'taj-mahal',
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
                                text: 'The timeless symbol of love and one of the world\'s greatest monuments',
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
                                text: 'Taj Mahal is a UNESCO World Heritage Site and one of the Seven Wonders of the World, built by Mughal Emperor Shah Jahan in memory of his wife Mumtaz Mahal. Crafted from white marble and adorned with intricate inlay work, this magnificent mausoleum is celebrated for its symmetrical architecture, beautiful gardens and timeless elegance.',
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
                image: mediaMap['taj-mahal-gallery-image-1.webp'],
                caption: 'Taj Mahal Gallery Image 1',
            },
            {
                image: mediaMap['taj-mahal-gallery-image-2.webp'],
                caption: 'Taj Mahal Gallery Image 2',
            },
            {
                image: mediaMap['taj-mahal-gallery-image-3.webp'],
                caption: 'Taj Mahal Gallery Image 3',
            },
            {
                image: mediaMap['taj-mahal-gallery-image-4.webp'],
                caption: 'Taj Mahal Gallery Image 4',
            },
            {
                image: mediaMap['taj-mahal-gallery-image-5.webp'],
                caption: 'Taj Mahal Gallery Image 5',
            },
            {
                image: mediaMap['taj-mahal-gallery-image-6.webp'],
                caption: 'Taj Mahal Gallery Image 6',
            },
            {
                image: mediaMap['taj-mahal-gallery-image-7.webp'],
                caption: 'Taj Mahal Gallery Image 7',
            },
            {
                image: mediaMap['taj-mahal-gallery-image-8.webp'],
                caption: 'Taj Mahal Gallery Image 8',
            },
            {
                image: mediaMap['taj-mahal-gallery-image-9.webp'],
                caption: 'Taj Mahal Gallery Image 9',
            },
            {
                image: mediaMap['taj-mahal-gallery-image-10.webp'],
                caption: 'Taj Mahal Gallery Image 10',
            },
        ],
    }
}
