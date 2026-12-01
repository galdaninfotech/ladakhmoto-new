
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const fatehpurSikri: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Fatehpur Sikri',
        slug: 'fatehpur-sikri',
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
                                text: 'A magnificent Mughal-era city frozen in history.',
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
                                text: 'Fatehpur Sikri is a UNESCO World Heritage Site built by Mughal Emperor Akbar in the 16th century. Once the capital of the Mughal Empire, this historic fortified city is renowned for its grand palaces, impressive gateways, elegant courtyards and remarkable red sandstone architecture, offering a fascinating glimpse into India\'s Mughal heritage.',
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
                image: mediaMap['fatehpur-sikri-gallery-image-1.webp'],
                caption: 'Fatehpur Sikri Gallery Image 1',
            },
            {
                image: mediaMap['fatehpur-sikri-gallery-image-2.webp'],
                caption: 'Fatehpur Sikri Gallery Image 2',
            },
            {
                image: mediaMap['fatehpur-sikri-gallery-image-3.webp'],
                caption: 'Fatehpur Sikri Gallery Image 3',
            },
            {
                image: mediaMap['fatehpur-sikri-gallery-image-4.webp'],
                caption: 'Fatehpur Sikri Gallery Image 4',
            },
            {
                image: mediaMap['fatehpur-sikri-gallery-image-5.webp'],
                caption: 'Fatehpur Sikri Gallery Image 5',
            },
            {
                image: mediaMap['fatehpur-sikri-gallery-image-6.webp'],
                caption: 'Fatehpur Sikri Gallery Image 6',
            },
            {
                image: mediaMap['fatehpur-sikri-gallery-image-7.webp'],
                caption: 'Fatehpur Sikri Gallery Image 7',
            },
            {
                image: mediaMap['fatehpur-sikri-gallery-image-8.webp'],
                caption: 'Fatehpur Sikri Gallery Image 8',
            },
            {
                image: mediaMap['fatehpur-sikri-gallery-image-9.webp'],
                caption: 'Fatehpur Sikri Gallery Image 9',
            },
            {
                image: mediaMap['fatehpur-sikri-gallery-image-10.webp'],
                caption: 'Fatehpur Sikri Gallery Image 10',
            },
        ],
    }
}
