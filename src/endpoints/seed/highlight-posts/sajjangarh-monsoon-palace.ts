
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const sajjangarhMonsoonPalace: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Sajjangarh Monsoon Palace',
        slug: 'sajjangarh-monsoon-palace',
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
                                text: 'A hilltop palace offering breathtaking panoramic views of Udaipur.',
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
                                text: 'Sajjangarh Monsoon Palace is a majestic hilltop palace perched high above Udaipur on the Aravalli Hills. Originally built by Maharana Sajjan Singh to observe monsoon clouds, the palace is renowned for its panoramic views of Lake Pichola, the surrounding countryside and the city below, particularly beautiful during sunset.',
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
                image: mediaMap['sajjangarh-monsoon-palace-gallery-image-1.webp'],
                caption: 'Sajjangarh Monsoon Palace Gallery Image 1',
            },
            {
                image: mediaMap['sajjangarh-monsoon-palace-gallery-image-2.webp'],
                caption: 'Sajjangarh Monsoon Palace Gallery Image 2',
            },
            {
                image: mediaMap['sajjangarh-monsoon-palace-gallery-image-3.webp'],
                caption: 'Sajjangarh Monsoon Palace Gallery Image 3',
            },
            {
                image: mediaMap['sajjangarh-monsoon-palace-gallery-image-4.webp'],
                caption: 'Sajjangarh Monsoon Palace Gallery Image 4',
            },
            {
                image: mediaMap['sajjangarh-monsoon-palace-gallery-image-5.webp'],
                caption: 'Sajjangarh Monsoon Palace Gallery Image 5',
            },
            {
                image: mediaMap['sajjangarh-monsoon-palace-gallery-image-6.webp'],
                caption: 'Sajjangarh Monsoon Palace Gallery Image 6',
            },
            {
                image: mediaMap['sajjangarh-monsoon-palace-gallery-image-7.webp'],
                caption: 'Sajjangarh Monsoon Palace Gallery Image 7',
            },
            {
                image: mediaMap['sajjangarh-monsoon-palace-gallery-image-8.webp'],
                caption: 'Sajjangarh Monsoon Palace Gallery Image 8',
            },
            {
                image: mediaMap['sajjangarh-monsoon-palace-gallery-image-9.webp'],
                caption: 'Sajjangarh Monsoon Palace Gallery Image 9',
            },
            {
                image: mediaMap['sajjangarh-monsoon-palace-gallery-image-10.webp'],
                caption: 'Sajjangarh Monsoon Palace Gallery Image 10',
            },
        ],
    }
}
