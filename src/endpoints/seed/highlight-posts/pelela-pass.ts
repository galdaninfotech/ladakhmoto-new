
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const pelelaPass: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Pelela Pass',
        slug: 'pelela-pass',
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
                                text: 'A picturesque mountain pass in central Bhutan.',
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
                                text: 'Pele La Pass sits at an altitude of approximately 3,420 metres, connecting the Wangdue Phodrang and Trongsa districts. Surrounded by rolling hills, alpine landscapes and colourful prayer flags, the pass offers beautiful views of the Himalayan ranges and a scenic stretch of mountain riding.',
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
                image: mediaMap['pelela-pass-gallery-image-1.webp'],
                caption: 'Pelela Pass Gallery Image 1',
            },
            {
                image: mediaMap['pelela-pass-gallery-image-2.webp'],
                caption: 'Pelela Pass Gallery Image 2',
            },
            {
                image: mediaMap['pelela-pass-gallery-image-3.webp'],
                caption: 'Pelela Pass Gallery Image 3',
            },
            {
                image: mediaMap['pelela-pass-gallery-image-4.webp'],
                caption: 'Pelela Pass Gallery Image 4',
            },
            {
                image: mediaMap['pelela-pass-gallery-image-5.webp'],
                caption: 'Pelela Pass Gallery Image 5',
            },
            {
                image: mediaMap['pelela-pass-gallery-image-6.webp'],
                caption: 'Pelela Pass Gallery Image 6',
            },
            {
                image: mediaMap['pelela-pass-gallery-image-7.webp'],
                caption: 'Pelela Pass Gallery Image 7',
            },
            {
                image: mediaMap['pelela-pass-gallery-image-8.webp'],
                caption: 'Pelela Pass Gallery Image 8',
            },
            {
                image: mediaMap['pelela-pass-gallery-image-9.webp'],
                caption: 'Pelela Pass Gallery Image 9',
            },
            {
                image: mediaMap['pelela-pass-gallery-image-10.webp'],
                caption: 'Pelela Pass Gallery Image 10',
            },
        ],
    }
}
