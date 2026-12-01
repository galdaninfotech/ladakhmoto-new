
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const chamjeGorge: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Chamje Gorge',
        slug: 'chamje-gorge',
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
                                text: 'A dramatic Himalayan gorge carved through rugged mountain terrain.',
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
                                text: 'Chamje Gorge is a spectacular stretch along the Marsyangdi River Valley, characterised by steep rocky cliffs, cascading waterfalls and narrow mountain passages. Surrounded by rugged Himalayan landscapes, this scenic section of the Annapurna region offers an exciting riding experience and a glimpse of Nepal\'s raw natural beauty.',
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
                image: mediaMap['chamje-gorge-gallery-image-1.webp'],
                caption: 'Chamje Gorge Gallery Image 1',
            },
            {
                image: mediaMap['chamje-gorge-gallery-image-2.webp'],
                caption: 'Chamje Gorge Gallery Image 2',
            },
            {
                image: mediaMap['chamje-gorge-gallery-image-3.webp'],
                caption: 'Chamje Gorge Gallery Image 3',
            },
            {
                image: mediaMap['chamje-gorge-gallery-image-4.webp'],
                caption: 'Chamje Gorge Gallery Image 4',
            },
            {
                image: mediaMap['chamje-gorge-gallery-image-5.webp'],
                caption: 'Chamje Gorge Gallery Image 5',
            },
            {
                image: mediaMap['chamje-gorge-gallery-image-6.webp'],
                caption: 'Chamje Gorge Gallery Image 6',
            },
            {
                image: mediaMap['chamje-gorge-gallery-image-7.webp'],
                caption: 'Chamje Gorge Gallery Image 7',
            },
            {
                image: mediaMap['chamje-gorge-gallery-image-8.webp'],
                caption: 'Chamje Gorge Gallery Image 8',
            },
            {
                image: mediaMap['chamje-gorge-gallery-image-9.webp'],
                caption: 'Chamje Gorge Gallery Image 9',
            },
            {
                image: mediaMap['chamje-gorge-gallery-image-10.webp'],
                caption: 'Chamje Gorge Gallery Image 10',
            },
        ],
    }
}
