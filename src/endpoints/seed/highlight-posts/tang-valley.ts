
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const tangValley: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Tang Valley',
        slug: 'tang-valley',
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
                                text: 'A secluded valley rich in natural beauty and Bhutanese heritage.',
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
                                text: 'Tang Valley is one of the most peaceful and remote valleys of Bumthang, known for its traditional villages, rolling hills, scenic farmlands and untouched landscapes. Offering a glimpse into authentic rural Bhutanese life, the valley is also home to historic monasteries and important cultural landmarks.',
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
                image: mediaMap['tang-valley-gallery-image-1.webp'],
                caption: 'Tang Valley Gallery Image 1',
            },
            {
                image: mediaMap['tang-valley-gallery-image-2.webp'],
                caption: 'Tang Valley Gallery Image 2',
            },
            {
                image: mediaMap['tang-valley-gallery-image-3.webp'],
                caption: 'Tang Valley Gallery Image 3',
            },
            {
                image: mediaMap['tang-valley-gallery-image-4.webp'],
                caption: 'Tang Valley Gallery Image 4',
            },
            {
                image: mediaMap['tang-valley-gallery-image-5.webp'],
                caption: 'Tang Valley Gallery Image 5',
            },
            {
                image: mediaMap['tang-valley-gallery-image-6.webp'],
                caption: 'Tang Valley Gallery Image 6',
            },
            {
                image: mediaMap['tang-valley-gallery-image-7.webp'],
                caption: 'Tang Valley Gallery Image 7',
            },
            {
                image: mediaMap['tang-valley-gallery-image-8.webp'],
                caption: 'Tang Valley Gallery Image 8',
            },
            {
                image: mediaMap['tang-valley-gallery-image-9.webp'],
                caption: 'Tang Valley Gallery Image 9',
            },
            {
                image: mediaMap['tang-valley-gallery-image-10.webp'],
                caption: 'Tang Valley Gallery Image 10',
            },
        ],
    }
}
