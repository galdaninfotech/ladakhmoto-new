
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const phobjikhaValley: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Phobjikha Valley',
        slug: 'phobjikha-valley',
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
                                text: 'A peaceful glacial valley known for its natural beauty.',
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
                                text: 'Phobjikha Valley is one of Bhutan\'s most beautiful high-altitude valleys, surrounded by rolling hills, lush meadows and traditional villages. Famous as the winter home of the rare black-necked cranes, the valley offers spectacular landscapes, peaceful surroundings and a glimpse into Bhutan\'s rural lifestyle.',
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
                image: mediaMap['phobjikha-valley-gallery-image-1.webp'],
                caption: 'Phobjikha Valley Gallery Image 1',
            },
            {
                image: mediaMap['phobjikha-valley-gallery-image-2.webp'],
                caption: 'Phobjikha Valley Gallery Image 2',
            },
            {
                image: mediaMap['phobjikha-valley-gallery-image-3.webp'],
                caption: 'Phobjikha Valley Gallery Image 3',
            },
            {
                image: mediaMap['phobjikha-valley-gallery-image-4.webp'],
                caption: 'Phobjikha Valley Gallery Image 4',
            },
            {
                image: mediaMap['phobjikha-valley-gallery-image-5.webp'],
                caption: 'Phobjikha Valley Gallery Image 5',
            },
            {
                image: mediaMap['phobjikha-valley-gallery-image-6.webp'],
                caption: 'Phobjikha Valley Gallery Image 6',
            },
            {
                image: mediaMap['phobjikha-valley-gallery-image-7.webp'],
                caption: 'Phobjikha Valley Gallery Image 7',
            },
            {
                image: mediaMap['phobjikha-valley-gallery-image-8.webp'],
                caption: 'Phobjikha Valley Gallery Image 8',
            },
            {
                image: mediaMap['phobjikha-valley-gallery-image-9.webp'],
                caption: 'Phobjikha Valley Gallery Image 9',
            },
            {
                image: mediaMap['phobjikha-valley-gallery-image-10.webp'],
                caption: 'Phobjikha Valley Gallery Image 10',
            },
        ],
    }
}
