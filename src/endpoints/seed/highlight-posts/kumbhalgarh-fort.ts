
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const kumbhalgarhFort: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Kumbhalgarh Fort',
        slug: 'kumbhalgarh-fort',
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
                                text: 'A majestic hilltop fortress famous for its massive defensive walls.',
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
                                text: 'Kumbhalgarh Fort is a magnificent 15th-century fortress built by Rana Kumbha in the Aravalli Hills. A UNESCO World Heritage Site, it is renowned for its enormous defensive wall stretching over 36 kilometres, often regarded as one of the longest continuous walls in the world. The fort offers spectacular views of the surrounding hills and a fascinating glimpse into Rajasthan\'s royal history.',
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
                image: mediaMap['kumbhalgarh-fort-gallery-image-1.webp'],
                caption: 'Kumbhalgarh Fort Gallery Image 1',
            },
            {
                image: mediaMap['kumbhalgarh-fort-gallery-image-2.webp'],
                caption: 'Kumbhalgarh Fort Gallery Image 2',
            },
            {
                image: mediaMap['kumbhalgarh-fort-gallery-image-3.webp'],
                caption: 'Kumbhalgarh Fort Gallery Image 3',
            },
            {
                image: mediaMap['kumbhalgarh-fort-gallery-image-4.webp'],
                caption: 'Kumbhalgarh Fort Gallery Image 4',
            },
            {
                image: mediaMap['kumbhalgarh-fort-gallery-image-5.webp'],
                caption: 'Kumbhalgarh Fort Gallery Image 5',
            },
            {
                image: mediaMap['kumbhalgarh-fort-gallery-image-6.webp'],
                caption: 'Kumbhalgarh Fort Gallery Image 6',
            },
            {
                image: mediaMap['kumbhalgarh-fort-gallery-image-7.webp'],
                caption: 'Kumbhalgarh Fort Gallery Image 7',
            },
            {
                image: mediaMap['kumbhalgarh-fort-gallery-image-8.webp'],
                caption: 'Kumbhalgarh Fort Gallery Image 8',
            },
            {
                image: mediaMap['kumbhalgarh-fort-gallery-image-9.webp'],
                caption: 'Kumbhalgarh Fort Gallery Image 9',
            },
            {
                image: mediaMap['kumbhalgarh-fort-gallery-image-10.webp'],
                caption: 'Kumbhalgarh Fort Gallery Image 10',
            },
        ],
    }
}
