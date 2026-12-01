
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const memorialChortens: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Memorial Chortens',
        slug: 'memorial-chortens',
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
                                text: 'A sacred monument honouring Bhutan\'s third king.',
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
                                text: 'The National Memorial Chorten is one of Thimphu\'s most prominent religious landmarks, built in memory of Bhutan\'s third king, Jigme Dorji Wangchuck. Adorned with intricate Buddhist artwork, paintings and statues, the chorten is an important place of worship where locals gather daily for prayers and circumambulation.',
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
                image: mediaMap['memorial-chortens-gallery-image-1.webp'],
                caption: 'Memorial Chortens Gallery Image 1',
            },
            {
                image: mediaMap['memorial-chortens-gallery-image-2.webp'],
                caption: 'Memorial Chortens Gallery Image 2',
            },
            {
                image: mediaMap['memorial-chortens-gallery-image-3.webp'],
                caption: 'Memorial Chortens Gallery Image 3',
            },
            {
                image: mediaMap['memorial-chortens-gallery-image-4.webp'],
                caption: 'Memorial Chortens Gallery Image 4',
            },
            {
                image: mediaMap['memorial-chortens-gallery-image-5.webp'],
                caption: 'Memorial Chortens Gallery Image 5',
            },
            {
                image: mediaMap['memorial-chortens-gallery-image-6.webp'],
                caption: 'Memorial Chortens Gallery Image 6',
            },
            {
                image: mediaMap['memorial-chortens-gallery-image-7.webp'],
                caption: 'Memorial Chortens Gallery Image 7',
            },
            {
                image: mediaMap['memorial-chortens-gallery-image-8.webp'],
                caption: 'Memorial Chortens Gallery Image 8',
            },
            {
                image: mediaMap['memorial-chortens-gallery-image-9.webp'],
                caption: 'Memorial Chortens Gallery Image 9',
            },
            {
                image: mediaMap['memorial-chortens-gallery-image-10.webp'],
                caption: 'Memorial Chortens Gallery Image 10',
            },
        ],
    }
}
