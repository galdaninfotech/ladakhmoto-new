
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const punakhaValley: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Punakha Valley',
        slug: 'punakha-valley',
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
                                text: 'A lush subtropical valley rich in natural and cultural beauty.',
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
                                text: 'Punakha Valley is one of Bhutan\'s most picturesque regions, known for its fertile rice fields, traditional villages, riverside landscapes and pleasant climate. Home to the magnificent Punakha Dzong, the valley offers a beautiful blend of natural scenery, Buddhist heritage and authentic Bhutanese rural life.',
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
                image: mediaMap['punakha-valley-gallery-image-1.webp'],
                caption: 'Punakha Valley Gallery Image 1',
            },
            {
                image: mediaMap['punakha-valley-gallery-image-2.webp'],
                caption: 'Punakha Valley Gallery Image 2',
            },
            {
                image: mediaMap['punakha-valley-gallery-image-3.webp'],
                caption: 'Punakha Valley Gallery Image 3',
            },
            {
                image: mediaMap['punakha-valley-gallery-image-4.webp'],
                caption: 'Punakha Valley Gallery Image 4',
            },
            {
                image: mediaMap['punakha-valley-gallery-image-5.webp'],
                caption: 'Punakha Valley Gallery Image 5',
            },
            {
                image: mediaMap['punakha-valley-gallery-image-6.webp'],
                caption: 'Punakha Valley Gallery Image 6',
            },
            {
                image: mediaMap['punakha-valley-gallery-image-7.webp'],
                caption: 'Punakha Valley Gallery Image 7',
            },
            {
                image: mediaMap['punakha-valley-gallery-image-8.webp'],
                caption: 'Punakha Valley Gallery Image 8',
            },
            {
                image: mediaMap['punakha-valley-gallery-image-9.webp'],
                caption: 'Punakha Valley Gallery Image 9',
            },
            {
                image: mediaMap['punakha-valley-gallery-image-10.webp'],
                caption: 'Punakha Valley Gallery Image 10',
            },
        ],
    }
}
