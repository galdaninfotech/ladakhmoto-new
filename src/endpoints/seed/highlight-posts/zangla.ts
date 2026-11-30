
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const zangla: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Zangla',
        slug: 'zangla',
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
                                text: 'Zangla is a traditional village in Zanskar, known for its historic palace, remote setting and rich cultural heritage.',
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
                                text: 'Zangla is a charming village nestled in the remote landscapes of Zanskar Valley. Once home to a royal family, the village is known for the ruins of its historic palace and traditional Ladakhi homes. Surrounded by rugged mountains and beautiful open valleys, Zangla offers a glimpse into the region\'s simple lifestyle and rich cultural heritage.',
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
                image: mediaMap['zangla-gallery-image-1.webp'],
                caption: 'Zangla Gallery Image 1',
            },
            {
                image: mediaMap['zangla-gallery-image-2.webp'],
                caption: 'Zangla Gallery Image 2',
            },
            {
                image: mediaMap['zangla-gallery-image-3.webp'],
                caption: 'Zangla Gallery Image 3',
            },
            {
                image: mediaMap['zangla-gallery-image-4.webp'],
                caption: 'Zangla Gallery Image 4',
            },
            {
                image: mediaMap['zangla-gallery-image-5.webp'],
                caption: 'Zangla Gallery Image 5',
            },
            {
                image: mediaMap['zangla-gallery-image-6.webp'],
                caption: 'Zangla Gallery Image 6',
            },
            {
                image: mediaMap['zangla-gallery-image-7.webp'],
                caption: 'Zangla Gallery Image 7',
            },
            {
                image: mediaMap['zangla-gallery-image-8.webp'],
                caption: 'Zangla Gallery Image 8',
            },
            {
                image: mediaMap['zangla-gallery-image-9.webp'],
                caption: 'Zangla Gallery Image 9',
            },
            {
                image: mediaMap['zangla-gallery-image-10.webp'],
                caption: 'Zangla Gallery Image 10',
            },
        ],
    }
}
