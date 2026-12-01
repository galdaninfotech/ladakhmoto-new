
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const bumthangCulturalValley: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Bumthang Cultural Valley',
        slug: 'bumthang-cultural-valley',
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
                                text: 'Bhutan’s spiritual and cultural heartland, Bumthang is a place where time slows down and ancient traditions live on. Nestled in the eastern Himalayas at an elevation of 2,600 meters, this serene valley is home to some of the oldest Buddhist temples, fluttering prayer flags, and villages where life moves at a gentle, unhurried pace.',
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
                                text: 'Bumthang Valley is one of Bhutan\'s most culturally significant regions, known for its ancient monasteries, traditional villages, beautiful farmlands and peaceful landscapes. Often regarded as the spiritual heart of Bhutan, the valley offers a wonderful blend of natural beauty, Buddhist heritage and authentic Bhutanese culture',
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
                image: mediaMap['bumthang-cultural-valley-gallery-image-1.webp'],
                caption: 'Bumthang Cultural Valley Gallery Image 1',
            },
            {
                image: mediaMap['bumthang-cultural-valley-gallery-image-2.webp'],
                caption: 'Bumthang Cultural Valley Gallery Image 2',
            },
            {
                image: mediaMap['bumthang-cultural-valley-gallery-image-3.webp'],
                caption: 'Bumthang Cultural Valley Gallery Image 3',
            },
            {
                image: mediaMap['bumthang-cultural-valley-gallery-image-4.webp'],
                caption: 'Bumthang Cultural Valley Gallery Image 4',
            },
            {
                image: mediaMap['bumthang-cultural-valley-gallery-image-5.webp'],
                caption: 'Bumthang Cultural Valley Gallery Image 5',
            },
            {
                image: mediaMap['bumthang-cultural-valley-gallery-image-6.webp'],
                caption: 'Bumthang Cultural Valley Gallery Image 6',
            },
            {
                image: mediaMap['bumthang-cultural-valley-gallery-image-7.webp'],
                caption: 'Bumthang Cultural Valley Gallery Image 7',
            },
            {
                image: mediaMap['bumthang-cultural-valley-gallery-image-8.webp'],
                caption: 'Bumthang Cultural Valley Gallery Image 8',
            },
            {
                image: mediaMap['bumthang-cultural-valley-gallery-image-9.webp'],
                caption: 'Bumthang Cultural Valley Gallery Image 9',
            },
            {
                image: mediaMap['bumthang-cultural-valley-gallery-image-10.webp'],
                caption: 'Bumthang Cultural Valley Gallery Image 10',
            },
        ],
    }
}
