
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const mandawaTownWalk: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Mandawa Town Walk',
        slug: 'mandawa-town-walk',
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
                                text: 'Discover the charm of Rajasthan\'s historic Shekhawati town.',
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
                                text: 'Explore the narrow lanes of Mandawa on a guided town walk, discovering beautifully painted havelis, ancient mansions, traditional courtyards and vibrant local markets. The walk offers a fascinating glimpse into the region\'s rich merchant history, traditional architecture and colourful Rajasthani culture.',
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
                image: mediaMap['mandawa-town-walk-gallery-image-1.webp'],
                caption: 'Mandawa Town Walk Gallery Image 1',
            },
            {
                image: mediaMap['mandawa-town-walk-gallery-image-2.webp'],
                caption: 'Mandawa Town Walk Gallery Image 2',
            },
            {
                image: mediaMap['mandawa-town-walk-gallery-image-3.webp'],
                caption: 'Mandawa Town Walk Gallery Image 3',
            },
            {
                image: mediaMap['mandawa-town-walk-gallery-image-4.webp'],
                caption: 'Mandawa Town Walk Gallery Image 4',
            },
            {
                image: mediaMap['mandawa-town-walk-gallery-image-5.webp'],
                caption: 'Mandawa Town Walk Gallery Image 5',
            },
            {
                image: mediaMap['mandawa-town-walk-gallery-image-6.webp'],
                caption: 'Mandawa Town Walk Gallery Image 6',
            },
            {
                image: mediaMap['mandawa-town-walk-gallery-image-7.webp'],
                caption: 'Mandawa Town Walk Gallery Image 7',
            },
            {
                image: mediaMap['mandawa-town-walk-gallery-image-8.webp'],
                caption: 'Mandawa Town Walk Gallery Image 8',
            },
            {
                image: mediaMap['mandawa-town-walk-gallery-image-9.webp'],
                caption: 'Mandawa Town Walk Gallery Image 9',
            },
            {
                image: mediaMap['mandawa-town-walk-gallery-image-10.webp'],
                caption: 'Mandawa Town Walk Gallery Image 10',
            },
        ],
    }
}
