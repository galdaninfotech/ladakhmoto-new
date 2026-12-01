
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const ajmerGhats: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Ajmer Ghats',
        slug: 'ajmer-ghats',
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
                                text: 'A peaceful lakeside setting steeped in spiritual and cultural heritage.',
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
                                text: 'The Ajmer Ghats, located along the banks of Ana Sagar Lake, offer a scenic waterfront setting surrounded by historic architecture and the Aravalli Hills. Popular among locals and visitors, the ghats provide a peaceful place to relax, enjoy beautiful lake views and experience the cultural charm of Ajmer.',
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
                image: mediaMap['ajmer-ghats-gallery-image-1.webp'],
                caption: 'Ajmer Ghats Gallery Image 1',
            },
            {
                image: mediaMap['ajmer-ghats-gallery-image-2.webp'],
                caption: 'Ajmer Ghats Gallery Image 2',
            },
            {
                image: mediaMap['ajmer-ghats-gallery-image-3.webp'],
                caption: 'Ajmer Ghats Gallery Image 3',
            },
            {
                image: mediaMap['ajmer-ghats-gallery-image-4.webp'],
                caption: 'Ajmer Ghats Gallery Image 4',
            },
            {
                image: mediaMap['ajmer-ghats-gallery-image-5.webp'],
                caption: 'Ajmer Ghats Gallery Image 5',
            },
            {
                image: mediaMap['ajmer-ghats-gallery-image-6.webp'],
                caption: 'Ajmer Ghats Gallery Image 6',
            },
            {
                image: mediaMap['ajmer-ghats-gallery-image-7.webp'],
                caption: 'Ajmer Ghats Gallery Image 7',
            },
            {
                image: mediaMap['ajmer-ghats-gallery-image-8.webp'],
                caption: 'Ajmer Ghats Gallery Image 8',
            },
            {
                image: mediaMap['ajmer-ghats-gallery-image-9.webp'],
                caption: 'Ajmer Ghats Gallery Image 9',
            },
            {
                image: mediaMap['ajmer-ghats-gallery-image-10.webp'],
                caption: 'Ajmer Ghats Gallery Image 10',
            },
        ],
    }
}
