
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const lawalaPass: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Lawala Pass',
        slug: 'lawala-pass',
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
                                text: 'A scenic mountain pass surrounded by Himalayan landscapes.',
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
                                text: 'Lawa La Pass is a beautiful high-altitude mountain pass along Bhutan\'s winding Himalayan roads. Surrounded by dense forests, rolling hills and spectacular mountain scenery, the pass offers a memorable riding experience with breathtaking views of Bhutan\'s untouched landscapes.',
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
                image: mediaMap['lawala-pass-gallery-image-1.webp'],
                caption: 'Lawala Pass Gallery Image 1',
            },
            {
                image: mediaMap['lawala-pass-gallery-image-2.webp'],
                caption: 'Lawala Pass Gallery Image 2',
            },
            {
                image: mediaMap['lawala-pass-gallery-image-3.webp'],
                caption: 'Lawala Pass Gallery Image 3',
            },
            {
                image: mediaMap['lawala-pass-gallery-image-4.webp'],
                caption: 'Lawala Pass Gallery Image 4',
            },
            {
                image: mediaMap['lawala-pass-gallery-image-5.webp'],
                caption: 'Lawala Pass Gallery Image 5',
            },
            {
                image: mediaMap['lawala-pass-gallery-image-6.webp'],
                caption: 'Lawala Pass Gallery Image 6',
            },
            {
                image: mediaMap['lawala-pass-gallery-image-7.webp'],
                caption: 'Lawala Pass Gallery Image 7',
            },
            {
                image: mediaMap['lawala-pass-gallery-image-8.webp'],
                caption: 'Lawala Pass Gallery Image 8',
            },
            {
                image: mediaMap['lawala-pass-gallery-image-9.webp'],
                caption: 'Lawala Pass Gallery Image 9',
            },
            {
                image: mediaMap['lawala-pass-gallery-image-10.webp'],
                caption: 'Lawala Pass Gallery Image 10',
            },
        ],
    }
}
