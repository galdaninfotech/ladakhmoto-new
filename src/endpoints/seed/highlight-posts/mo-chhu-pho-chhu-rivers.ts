
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const moChhuPhoChhuRivers: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Mo Chhu Pho Chhu Rivers',
        slug: 'mo-chhu-pho-chhu-rivers',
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
                                text: 'The beautiful confluence of two Himalayan rivers.',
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
                                text: 'The Mo Chhu and Pho Chhu are two scenic rivers that meet at Punakha, creating a picturesque confluence just below the magnificent Punakha Dzong. Surrounded by lush green landscapes and traditional suspension bridges, the meeting point offers beautiful views and a peaceful setting to experience Bhutan\'s natural beauty.',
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
                image: mediaMap['mo-chhu-pho-chhu-rivers-gallery-image-1.webp'],
                caption: 'Mo Chhu Pho Chhu Rivers Gallery Image 1',
            },
            {
                image: mediaMap['mo-chhu-pho-chhu-rivers-gallery-image-2.webp'],
                caption: 'Mo Chhu Pho Chhu Rivers Gallery Image 2',
            },
            {
                image: mediaMap['mo-chhu-pho-chhu-rivers-gallery-image-3.webp'],
                caption: 'Mo Chhu Pho Chhu Rivers Gallery Image 3',
            },
            {
                image: mediaMap['mo-chhu-pho-chhu-rivers-gallery-image-4.webp'],
                caption: 'Mo Chhu Pho Chhu Rivers Gallery Image 4',
            },
            {
                image: mediaMap['mo-chhu-pho-chhu-rivers-gallery-image-5.webp'],
                caption: 'Mo Chhu Pho Chhu Rivers Gallery Image 5',
            },
            {
                image: mediaMap['mo-chhu-pho-chhu-rivers-gallery-image-6.webp'],
                caption: 'Mo Chhu Pho Chhu Rivers Gallery Image 6',
            },
            {
                image: mediaMap['mo-chhu-pho-chhu-rivers-gallery-image-7.webp'],
                caption: 'Mo Chhu Pho Chhu Rivers Gallery Image 7',
            },
            {
                image: mediaMap['mo-chhu-pho-chhu-rivers-gallery-image-8.webp'],
                caption: 'Mo Chhu Pho Chhu Rivers Gallery Image 8',
            },
            {
                image: mediaMap['mo-chhu-pho-chhu-rivers-gallery-image-9.webp'],
                caption: 'Mo Chhu Pho Chhu Rivers Gallery Image 9',
            },
            {
                image: mediaMap['mo-chhu-pho-chhu-rivers-gallery-image-10.webp'],
                caption: 'Mo Chhu Pho Chhu Rivers Gallery Image 10',
            },
        ],
    }
}
