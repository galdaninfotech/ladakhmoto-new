
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const kulekhaniReservoir: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Kulekhani Reservoir',
        slug: 'kulekhani-reservoir',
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
                                text: "A scenic mountain reservoir in Nepal, surrounded by lush green hills and offering peaceful lakeside views.",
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
                                text: "Located in the Makwanpur district of Nepal, Kulekhani Reservoir, also known as Indrasarovar Lake, is the country's largest artificial lake. Surrounded by forested hills and traditional villages, it offers beautiful landscapes, boating opportunities and a peaceful escape from busy city life. It is a popular stop for nature lovers and travellers exploring the countryside around Kathmandu.",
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
                image: mediaMap['kulekhani-reservoir-gallery-image-1.webp'],
                caption: 'Kulekhani Reservoir Gallery Image 1',
            },
            {
                image: mediaMap['kulekhani-reservoir-gallery-image-2.webp'],
                caption: 'Kulekhani Reservoir Gallery Image 2',
            },
            {
                image: mediaMap['kulekhani-reservoir-gallery-image-3.webp'],
                caption: 'Kulekhani Reservoir Gallery Image 3',
            },
            {
                image: mediaMap['kulekhani-reservoir-gallery-image-4.webp'],
                caption: 'Kulekhani Reservoir Gallery Image 4',
            },
            {
                image: mediaMap['kulekhani-reservoir-gallery-image-5.webp'],
                caption: 'Kulekhani Reservoir Gallery Image 5',
            },
            {
                image: mediaMap['kulekhani-reservoir-gallery-image-6.webp'],
                caption: 'Kulekhani Reservoir Gallery Image 6',
            },
            {
                image: mediaMap['kulekhani-reservoir-gallery-image-7.webp'],
                caption: 'Kulekhani Reservoir Gallery Image 7',
            },
            {
                image: mediaMap['kulekhani-reservoir-gallery-image-8.webp'],
                caption: 'Kulekhani Reservoir Gallery Image 8',
            },
            {
                image: mediaMap['kulekhani-reservoir-gallery-image-9.webp'],
                caption: 'Kulekhani Reservoir Gallery Image 9',
            },
            {
                image: mediaMap['kulekhani-reservoir-gallery-image-10.webp'],
                caption: 'Kulekhani Reservoir Gallery Image 10',
            },
        ],
    }
}
