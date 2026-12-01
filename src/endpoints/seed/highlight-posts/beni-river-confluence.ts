
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const beniRiverConfluence: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Beni River Confluence',
        slug: 'beni-river-confluence',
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
                                text: 'A scenic meeting point of two Himalayan rivers.',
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
                                text: 'The Beni River Confluence is a picturesque natural landmark where the Kali Gandaki and Myagdi rivers meet near Beni in western Nepal. Surrounded by green hills, rugged riverbanks and traditional settlements, the confluence offers beautiful views and a peaceful stop along the journey through Nepal\'s Himalayan foothills.',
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
                image: mediaMap['beni-river-confluence-gallery-image-1.webp'],
                caption: 'Beni River Confluence Gallery Image 1',
            },
            {
                image: mediaMap['beni-river-confluence-gallery-image-2.webp'],
                caption: 'Beni River Confluence Gallery Image 2',
            },
            {
                image: mediaMap['beni-river-confluence-gallery-image-3.webp'],
                caption: 'Beni River Confluence Gallery Image 3',
            },
            {
                image: mediaMap['beni-river-confluence-gallery-image-4.webp'],
                caption: 'Beni River Confluence Gallery Image 4',
            },
            {
                image: mediaMap['beni-river-confluence-gallery-image-5.webp'],
                caption: 'Beni River Confluence Gallery Image 5',
            },
            {
                image: mediaMap['beni-river-confluence-gallery-image-6.webp'],
                caption: 'Beni River Confluence Gallery Image 6',
            },
            {
                image: mediaMap['beni-river-confluence-gallery-image-7.webp'],
                caption: 'Beni River Confluence Gallery Image 7',
            },
            {
                image: mediaMap['beni-river-confluence-gallery-image-8.webp'],
                caption: 'Beni River Confluence Gallery Image 8',
            },
            {
                image: mediaMap['beni-river-confluence-gallery-image-9.webp'],
                caption: 'Beni River Confluence Gallery Image 9',
            },
            {
                image: mediaMap['beni-river-confluence-gallery-image-10.webp'],
                caption: 'Beni River Confluence Gallery Image 10',
            },
        ],
    }
}
